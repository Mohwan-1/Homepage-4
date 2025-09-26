import React, { useState, useEffect, useRef } from 'react';
import { callGeminiAPI } from '../utils/geminiAPI';
import './Chatbot.css';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "안녕하세요! 👋 시돈띵 AI 어시스턴트입니다.\n\n유튜브 코칭에 대해 궁금한 점이 있으시면 언제든 물어보세요!",
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // 자동 스크롤
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // 챗봇 열기
  const openChat = () => {
    setIsOpen(true);
    setIsMinimized(false);
    // 열릴 때 입력 필드에 포커스
    setTimeout(() => {
      inputRef.current?.focus();
    }, 300);
  };

  // 챗봇 닫기
  const closeChat = () => {
    setIsOpen(false);
    setIsMinimized(false);
  };

  // 최소화/복원
  const toggleMinimize = () => {
    setIsMinimized(!isMinimized);
    if (isMinimized) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 300);
    }
  };

  // 메시지 전송
  const sendMessage = async (e) => {
    e.preventDefault();
    if (!inputText.trim() || isTyping) return;

    const userMessage = {
      id: Date.now(),
      text: inputText.trim(),
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputText.trim();
    setInputText('');
    setIsTyping(true);

    try {
      // 직접 Gemini API 호출
      const aiResponse = await callGeminiAPI(currentInput, messages);

      // AI 응답 추가
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: aiResponse,
        isUser: false,
        timestamp: new Date()
      }]);

    } catch (error) {
      console.error('메시지 전송 오류:', error);
      // 오류 시 기본 응답
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: '죄송합니다. 일시적인 오류가 발생했습니다. 🛠️\n\n다시 시도해주시거나 전화 상담(02-1234-5678)을 이용해주세요!',
        isUser: false,
        timestamp: new Date()
      }]);
    }

    setIsTyping(false);
  };


  // 빠른 질문 버튼들
  const quickQuestions = [
    { id: 1, text: "유튜브 시작 방법", icon: "🎬" },
    { id: 2, text: "요금제 안내", icon: "💰" },
    { id: 3, text: "성공사례 보기", icon: "🏆" },
    { id: 4, text: "상담 신청하기", icon: "📞" }
  ];

  const handleQuickQuestion = (question) => {
    setInputText(question);
    // 자동으로 전송
    const syntheticEvent = {
      preventDefault: () => {},
      target: { value: question }
    };
    setTimeout(() => {
      sendMessage(syntheticEvent);
    }, 100);
  };

  return (
    <div className="chatbot-container">
      {/* 플로팅 버튼 */}
      {!isOpen && (
        <button
          className="chatbot-float-button animate-pulse"
          onClick={openChat}
          aria-label="AI 상담 챗봇 열기"
        >
          <div className="float-button__icon">🤖</div>
          <div className="float-button__text">
            <span className="float-button__main">AI 상담</span>
            <span className="float-button__sub">24시간 지원</span>
          </div>
          <div className="float-button__badge">NEW</div>
        </button>
      )}

      {/* 챗봇 윈도우 */}
      {isOpen && (
        <div className={`chatbot-window ${isMinimized ? 'chatbot-window--minimized' : ''}`}>
          {/* 헤더 */}
          <div className="chatbot-header">
            <div className="header__info">
              <div className="header__avatar">🤖</div>
              <div className="header__details">
                <h3 className="header__title">시돈띵 AI 어시스턴트</h3>
                <span className="header__status">
                  <span className="status-dot"></span>
                  온라인 상담 중
                </span>
              </div>
            </div>
            <div className="header__controls">
              <button
                className="control-btn"
                onClick={toggleMinimize}
                aria-label={isMinimized ? "창 복원" : "창 최소화"}
              >
                {isMinimized ? "□" : "−"}
              </button>
              <button
                className="control-btn control-btn--close"
                onClick={closeChat}
                aria-label="챗봇 닫기"
              >
                ×
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* 메시지 영역 */}
              <div className="chatbot-messages">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`message ${message.isUser ? 'message--user' : 'message--ai'}`}
                  >
                    {!message.isUser && (
                      <div className="message__avatar">🤖</div>
                    )}
                    <div className="message__content">
                      <div className="message__bubble">
                        <pre className="message__text">{message.text}</pre>
                        <div className="message__timestamp">
                          {message.timestamp.toLocaleTimeString('ko-KR', {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* 타이핑 인디케이터 */}
                {isTyping && (
                  <div className="message message--ai">
                    <div className="message__avatar">🤖</div>
                    <div className="message__content">
                      <div className="message__bubble message__bubble--typing">
                        <div className="typing-indicator">
                          <span></span>
                          <span></span>
                          <span></span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* 빠른 질문 버튼들 */}
              {messages.length === 1 && !isTyping && (
                <div className="quick-questions">
                  <p className="quick-questions__title">자주 묻는 질문</p>
                  <div className="quick-questions__grid">
                    {quickQuestions.map((question) => (
                      <button
                        key={question.id}
                        className="quick-question-btn"
                        onClick={() => handleQuickQuestion(question.text)}
                      >
                        <span className="quick-question__icon">{question.icon}</span>
                        <span className="quick-question__text">{question.text}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* 입력 영역 */}
              <form className="chatbot-input" onSubmit={sendMessage}>
                <div className="input-container">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="궁금한 점을 입력해주세요..."
                    className="input-field"
                    disabled={isTyping}
                    maxLength={500}
                  />
                  <button
                    type="submit"
                    className={`send-button ${!inputText.trim() || isTyping ? 'send-button--disabled' : ''}`}
                    disabled={!inputText.trim() || isTyping}
                    aria-label="메시지 전송"
                  >
                    📤
                  </button>
                </div>
                <div className="input-footer">
                  <span className="input-counter">{inputText.length}/500</span>
                  <span className="input-notice">Enter로 전송</span>
                </div>
              </form>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default Chatbot;