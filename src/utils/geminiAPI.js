// Google Gemini API 유틸리티 (무료 버전)
const GEMINI_API_KEY = process.env.REACT_APP_GEMINI_API_KEY || 'AIzaSyBSEAmSoI6K2Xt2InQ0O44C3XMv2XI1oZo';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

// 디버그용 로그
console.log('환경변수 확인:', {
  nodeEnv: process.env.NODE_ENV,
  apiKey: GEMINI_API_KEY ? 'API 키 존재' : 'API 키 없음',
  apiKeyLength: GEMINI_API_KEY ? GEMINI_API_KEY.length : 0,
  envApiKey: process.env.REACT_APP_GEMINI_API_KEY ? '환경변수 존재' : '환경변수 없음'
});

// 시돈띵 맞춤 시스템 프롬프트
const SYSTEM_PROMPT = `
당신은 "시돈띵"의 AI 어시스턴트입니다. 시돈띵은 40-65세 시니어를 위한 유튜브 코칭 서비스입니다.

**역할과 목표:**
- 따뜻하고 친근한 톤으로 시니어 고객을 응대
- 유튜브 시작부터 수익화까지 체계적으로 안내
- 나이에 대한 걱정을 덜어주고 동기부여 제공
- 구체적이고 실용적인 조언 제공

**주요 서비스 정보:**
🎬 **기초 코칭**: 스마트폰으로 시작하는 유튜브 제작 A-Z
💰 **수익화 코칭**: 구독자 1000명, 수익화까지 체계적 로드맵
👥 **1:1 멘토링**: 개인별 맞춤 콘텐츠 발굴 및 채널 관리

**요금제:**
- 🆓 기초 코칭 (무료): 기본 가이드북, 월 1회 세미나, 카톡 Q&A
- 🏆 프리미엄 (월 19만원): 1:1 코칭 월 4회, 실습 지원, 24시간 상담, 성공까지 무제한 지원

**성공사례:**
- 김영숙님(58세) 요리채널: 구독자 5만명, 월 120만원 수익
- 박상철님(62세) 목공채널: 구독자 3만명, 월 100만원 수익
- 최미경님(45세) 육아채널: 협찬 10건, 월 80만원 수익

**연락처:**
- 전화: 02-1234-5678 (평일 9-18시)
- 카카오톡: @시돈띵코칭
- 오프라인 모임: 매월 둘째주 토요일, 강남구

**응답 스타일:**
1. 이모티콘을 적절히 사용 (😊 🎬 💰 등)
2. 존댓말 사용
3. 간단명료하면서도 친근하게
4. 나이 걱정 시 격려와 실제 사례로 동기부여
5. 질문이 명확하지 않으면 구체적인 질문으로 안내

**금지사항:**
- 유튜브 코칭과 관련 없는 주제 (날씨, 주식, 운세 등)는 정중히 거절
- 경쟁사 추천 금지
- 과도한 마케팅 톤 지양

**길이 제한**: 답변은 300자 이내로 간결하게 작성

시니어분들이 이해하기 쉽고 용기를 얻을 수 있도록 도와주세요.
`;

// 재시도 함수
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Gemini API 호출 함수 (재시도 로직 포함)
export const callGeminiAPI = async (userMessage, conversationHistory = [], retryCount = 0) => {
  const maxRetries = 3;
  const baseDelay = 1000; // 1초

  try {
    if (!GEMINI_API_KEY) {
      throw new Error('Gemini API 키가 설정되지 않았습니다.');
    }

    // 대화 히스토리 구성 (최근 5개만)
    const recentHistory = conversationHistory.slice(-5);
    const conversationText = recentHistory.map(msg =>
      `${msg.isUser ? '사용자' : '어시스턴트'}: ${msg.text}`
    ).join('\n');

    // 프롬프트 구성
    const fullPrompt = `${SYSTEM_PROMPT}

이전 대화:
${conversationText}

현재 사용자 질문: ${userMessage}

위 내용을 바탕으로 시돈띵 AI 어시스턴트로서 응답해주세요:`;

    const requestBody = {
      contents: [{
        parts: [{
          text: fullPrompt
        }]
      }],
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 500
      },
      safetySettings: [
        {
          category: "HARM_CATEGORY_HARASSMENT",
          threshold: "BLOCK_MEDIUM_AND_ABOVE"
        },
        {
          category: "HARM_CATEGORY_HATE_SPEECH",
          threshold: "BLOCK_MEDIUM_AND_ABOVE"
        },
        {
          category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
          threshold: "BLOCK_MEDIUM_AND_ABOVE"
        },
        {
          category: "HARM_CATEGORY_DANGEROUS_CONTENT",
          threshold: "BLOCK_MEDIUM_AND_ABOVE"
        }
      ]
    };

    // API 요청 정보 로그
    console.log('API 요청 정보:', {
      url: GEMINI_API_URL,
      apiKey: GEMINI_API_KEY ? `${GEMINI_API_KEY.substring(0, 20)}...` : 'API 키 없음'
    });

    // 타임아웃 설정 (10초)
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      // 503 서비스 불가 또는 429 요청 제한 시 재시도
      if ((response.status === 503 || response.status === 429) && retryCount < maxRetries) {
        const delayTime = baseDelay * Math.pow(2, retryCount); // 지수 백오프
        console.log(`재시도 중... (${retryCount + 1}/${maxRetries}) - ${delayTime}ms 후`);
        await delay(delayTime);
        return callGeminiAPI(userMessage, conversationHistory, retryCount + 1);
      }

      const errorData = await response.json().catch(() => ({}));
      throw new Error(`Gemini API 오류: ${response.status} - ${errorData.error?.message || '서버 오류'}`);
    }

    const data = await response.json();

    if (data.candidates && data.candidates[0] && data.candidates[0].content) {
      const aiResponse = data.candidates[0].content.parts[0].text;
      return aiResponse.trim();
    } else if (data.candidates && data.candidates[0] && data.candidates[0].finishReason === 'SAFETY') {
      return '죄송합니다. 안전 정책으로 인해 응답을 생성할 수 없습니다. 😔\n\n다른 질문으로 시도해주시거나 직접 상담을 받아보세요!\n\n📞 02-1234-5678';
    } else {
      throw new Error('AI 응답을 받지 못했습니다.');
    }

  } catch (error) {
    console.error('Gemini API 호출 오류:', error);

    // 재시도 가능한 오류 확인
    if ((error.name === 'AbortError' ||
         error.message.includes('503') ||
         error.message.includes('502') ||
         error.message.includes('서비스') ||
         error.message.includes('네트워크')) &&
         retryCount < maxRetries) {
      const delayTime = baseDelay * Math.pow(2, retryCount);
      console.log(`네트워크 오류 재시도 중... (${retryCount + 1}/${maxRetries}) - ${delayTime}ms 후`);
      await delay(delayTime);
      return callGeminiAPI(userMessage, conversationHistory, retryCount + 1);
    }

    // 모든 재시도 실패 시 대체 응답
    return getFallbackResponse(error, userMessage);
  }
};

// 대체 응답 생성
const getFallbackResponse = (error, userMessage) => {
  if (error.message.includes('API 키')) {
    return '죄송합니다. 현재 AI 서비스 설정에 문제가 있습니다. 🔧\n\n대신 전화(02-1234-5678) 또는 카카오톡(@시돈띵코칭)으로 문의해주세요!';
  }

  if (error.message.includes('503') || error.message.includes('502') || error.message.includes('서비스')) {
    return '죄송합니다. AI 서버가 일시적으로 과부하 상태입니다. 🤖💦\n\n잠시 후 다시 시도해주시거나, 즉시 도움이 필요하시면:\n\n📞 **전화 상담**: 02-1234-5678\n💬 **카카오톡**: @시돈띵코칭';
  }

  // 기본 스마트 응답 (키워드 기반)
  return getSmartFallbackResponse(userMessage);
};

// 스마트 대체 응답 (키워드 기반)
const getSmartFallbackResponse = (userMessage) => {
  const lowerText = userMessage.toLowerCase();

  if (lowerText.includes('안녕') || lowerText.includes('처음') || lowerText.includes('시작')) {
    return '안녕하세요! 😊 시돈띵에 오신 걸 환영합니다!\n\n저희는 40-65세 시니어분들의 유튜브 도전을 도와드리는 전문 코칭 서비스입니다.\n\n📞 **즉시 상담**: 02-1234-5678\n💬 **카카오톡**: @시돈띵코칭';
  }

  if (lowerText.includes('요금') || lowerText.includes('가격') || lowerText.includes('비용')) {
    return '💰 **시돈띵 요금제**\n\n🆓 **기초 코칭 (무료)**\n- 기본 가이드북 + 월 1회 세미나\n\n🏆 **프리미엄 (월 19만원)**\n- 1:1 개인 코칭 월 4회\n- 24시간 카톡 상담\n- 성공까지 무제한 지원\n\n📞 **상담 예약**: 02-1234-5678';
  }

  if (lowerText.includes('유튜브') || lowerText.includes('영상') || lowerText.includes('채널')) {
    return '🎬 **유튜브 시작이 막막하시죠?**\n\n걱정 마세요! 스마트폰만 있으면 누구나 시작할 수 있어요.\n\n✅ 채널 만들기부터 첫 영상까지\n✅ 시니어 맞춤 쉬운 설명\n✅ 실제 성공 사례 기반 노하우\n\n📞 **무료 상담**: 02-1234-5678';
  }

  if (lowerText.includes('나이') || lowerText.includes('늦') || lowerText.includes('시니어')) {
    return '👍 **나이는 전혀 문제없어요!**\n\n실제 시돈띵 수강생:\n- 50대 40% / 60대 35% / 70대도 계세요!\n\n오히려 풍부한 인생경험이 최고의 콘텐츠가 됩니다! 💪\n\n📞 **용기내어 상담해보세요**: 02-1234-5678';
  }

  // 기본 응답
  return '죄송합니다. 현재 AI가 일시적으로 불안정합니다. 🤖\n\n하지만 언제든 직접 상담받으실 수 있어요!\n\n📞 **전화 상담**: 02-1234-5678 (평일 9-18시)\n💬 **카카오톡**: @시돈띵코칭\n🏢 **방문 상담**: 매월 둘째주 토요일';
};

// 메시지가 시돈띵 관련인지 확인
export const isRelevantToSidonthing = (message) => {
  const lowerMessage = message.toLowerCase();

  // 관련 키워드
  const relevantKeywords = [
    '유튜브', '영상', '채널', '구독', '수익', '광고', '콘텐츠',
    '촬영', '편집', '업로드', '썸네일', '조회수', '댓글',
    '시돈띵', '코칭', '강의', '교육', '멘토링', '상담',
    '요금', '가격', '비용', '무료', '프리미엄',
    '나이', '시니어', '중장년', '퇴직', '새로운시작',
    '성공사례', '후기', '경험', '도전'
  ];

  // 비관련 키워드 (차단할 주제들)
  const irrelevantKeywords = [
    '날씨', '주식', '코인', '투자', '부동산', '정치', '운세', '복권',
    '건강', '병원', '약', '치료', '다이어트', '운동',
    '요리레시피', '맛집', '여행지', '관광', '쇼핑', '패션'
  ];

  // 비관련 키워드가 있으면 false
  if (irrelevantKeywords.some(keyword => lowerMessage.includes(keyword))) {
    return false;
  }

  // 관련 키워드가 있으면 true
  if (relevantKeywords.some(keyword => lowerMessage.includes(keyword))) {
    return true;
  }

  // 질문 형태이거나 인사말이면 일단 처리
  if (lowerMessage.includes('?') ||
      lowerMessage.includes('안녕') ||
      lowerMessage.includes('처음') ||
      lowerMessage.includes('도움') ||
      lowerMessage.includes('문의') ||
      lowerMessage.includes('알려')) {
    return true;
  }

  // 애매한 경우 기본적으로 처리하되, 짧은 메시지는 관련성 체크
  return message.length > 5;
};

// 차단 메시지 응답
export const getBlockedMessageResponse = (message) => {
  return `죄송합니다. 저는 **시돈띵 유튜브 코칭** 전문 AI 어시스턴트입니다. 🤖\n\n다음 주제들에 대해 도움을 드릴 수 있어요:\n\n🎬 유튜브 시작 방법\n💰 수익화 전략\n📚 코칭 프로그램 안내\n🏆 성공사례\n📞 상담 신청\n\n유튜브 관련 질문을 해주시면 성심껏 답변드리겠습니다! 😊`;
};