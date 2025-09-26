# Notion API 기반 AI 챗봇 플로우 (2025년 완성 버전)

> **프로젝트 개요**: Notion을 데이터베이스로 사용하는 실시간 AI 챗봇 시스템
> **기술 스택**: Google Apps Script + Gemini 2.5 Flash + Notion API + Wikipedia API
> **배포 방식**: 서버리스 (Google Apps Script)
> **운영 비용**: $0/월

---

## 📋 목차
1. [시스템 아키텍처](#-시스템-아키텍처)
2. [구현 완료 기능](#-구현-완료-기능)
3. [프론트엔드 UI](#-프론트엔드-ui)
4. [백엔드 서버](#-백엔드-서버)
5. [데이터베이스 설계](#-데이터베이스-설계)
6. [AI 통합](#-ai-통합)
7. [웹 검색 기능](#-웹-검색-기능)
8. [실시간 데이터 플로우](#-실시간-데이터-플로우)
9. [배포 및 설정](#-배포-및-설정)
10. [API 문서](#-api-문서)
11. [테스트 및 검증](#-테스트-및-검증)
12. [향후 확장 계획](#-향후-확장-계획)

---

## 🏗️ 시스템 아키텍처

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Frontend UI   │───▶│ Google Apps      │───▶│    Notion       │
│  (HTML/JS/CSS)  │    │   Script         │    │   Database      │
└─────────────────┘    │   (Backend)      │    │   (Database)    │
                       └──────────────────┘    └─────────────────┘
                              │
                              ▼
                       ┌──────────────────┐
                       │   Gemini API     │
                       │  (2.5 Flash)     │
                       └──────────────────┘
                              │
                              ▼
                       ┌──────────────────┐
                       │  Wikipedia API   │
                       │ (웹 검색 기능)    │
                       └──────────────────┘
```

---

## ✅ 구현 완료 기능

### 🎯 핵심 기능
- ✅ **실시간 채팅**: 즉시 응답하는 AI 어시스턴트
- ✅ **대화 기록 저장**: 모든 대화를 Notion 데이터베이스에 자동 저장
- ✅ **컨텍스트 유지**: 이전 대화 내용을 기억하는 연속 대화
- ✅ **웹 검색 통합**: 최신 정보 질문시 자동 검색 후 답변
- ✅ **세션 관리**: 사용자별 독립적인 대화 세션
- ✅ **실시간 통계**: 사용량 모니터링 및 분석

### 🚀 고급 기능
- ✅ **다중 UI 버전**: 3가지 다른 인터페이스 제공
- ✅ **반응형 디자인**: 모바일/데스크톱 완벽 지원
- ✅ **에러 처리**: 포괄적인 오류 복구 시스템
- ✅ **성능 최적화**: 토큰 사용량 최적화 및 응답 시간 단축
- ✅ **보안**: API 키 보호 및 안전한 데이터 처리
- ✅ **Notion 통합**: 페이지, 블록, 데이터베이스 완전 활용

---

## 🎨 프론트엔드 UI

### 1. 통합형 랜딩페이지 (`gas-client.html`)
```html
<!-- 특징 -->
- 전체 화면 랜딩페이지 + 우측 하단 플로팅 챗봇 버튼
- 모달 방식 채팅 인터페이스
- 반응형 디자인 (모바일/데스크톱)
- Notion 연결 상태 실시간 표시
```

### 2. 깔끔한 전용 챗봇 (`gas-client-clean.html`)
```html
<!-- 특징 -->
- 전체 화면 채팅 전용 인터페이스
- 심플하고 직관적인 디자인
- 타이핑 인디케이터 및 로딩 애니메이션
- 메시지 시간 표시
- Notion 동기화 상태 표시
```

### 3. 개발자용 디버깅 (`gas-client-get.html`)
```html
<!-- 특징 -->
- 상세한 디버그 정보 표시
- Notion API 호출 상태 실시간 모니터링
- 데이터베이스 쿼리 결과 확인
- 개발 및 테스트용 인터페이스
```

### 🎨 UI 컴포넌트
- **메시지 버블**: 사용자/AI 메시지 구분
- **타이핑 애니메이션**: 점 3개로 구성된 로딩 효과
- **상태 표시기**: Notion 연결/동기화 상태 시각화
- **반응형 레이아웃**: 화면 크기별 최적화

---

## ⚡ 백엔드 서버

### Notion API 기반 서버리스 백엔드

#### 📡 API 엔드포인트
```javascript
// Notion Integration 기반 서버
Notion API v2023-12-11 (최신 버전)

// 지원하는 액션
- chat: 채팅 메시지 처리 및 Notion 저장
- health: Notion 연결 상태 확인
- settings: Notion에서 챗봇 설정 조회
- stats: Notion 데이터베이스에서 사용 통계 확인
- notion-sync: 실시간 동기화 상태 확인
- create-session: 새 사용자 세션을 Notion에 생성
```

#### 🔧 핵심 Notion API 함수들
```javascript
// Notion 데이터베이스 조작 함수
createNotionDatabaseEntry(databaseId, properties)  // 새 항목 생성
queryNotionDatabase(databaseId, filter, sorts)     // 데이터베이스 쿼리
updateNotionDatabaseEntry(pageId, properties)      // 기존 항목 업데이트
deleteNotionDatabaseEntry(pageId)                  // 항목 삭제 (아카이브)

// 채팅 전용 함수
saveChatToNotion(sessionId, userMessage, aiResponse)    // 대화 저장
getChatHistoryFromNotion(sessionId, limit=5)            // 대화 기록 조회
createUserSession(sessionId, userInfo)                  // 사용자 세션 생성
updateSessionActivity(sessionId, lastAccess)            // 세션 활동 업데이트

// 검색 로그 함수
saveSearchLogToNotion(query, source, results)      // 검색 기록 저장
getSearchStatsFromNotion()                         // 검색 통계 조회

// 설정 관리 함수
getBotSettingsFromNotion()                         // Notion에서 설정 불러오기
updateBotSettingInNotion(key, value)              // 설정값 업데이트
```

#### 🛡️ Notion API 보안 및 검증
```javascript
// Notion API 전용 보안
- Integration Token 암호화 저장
- 데이터베이스 ID 검증
- 페이지 권한 확인
- Rate Limiting 준수 (3 req/sec)
- 요청 크기 제한 (100MB)

// Notion 연결 에러 처리
- 401 Unauthorized: 토큰 만료 처리
- 403 Forbidden: 권한 부족 안내
- 404 Not Found: 데이터베이스 존재 확인
- 429 Too Many Requests: 자동 재시도
- 500 Internal Server Error: Notion 서버 오류 대응

// 데이터 검증
- 메시지 길이 제한 (2000자 - Notion Rich Text 제한)
- 세션 ID UUID 형식 검증
- 데이터베이스 스키마 호환성 확인
- Rich Text 블록 구조 검증
```

---

## 🗄️ 데이터베이스 설계

### Notion 데이터베이스 구조

#### 1. ChatLogs 데이터베이스
| 속성명 | 타입 | 설명 |
|--------|------|------|
| Title | Title | 대화 세션 제목 (자동 생성) |
| Timestamp | Date | 메시지 생성 시간 |
| SessionID | Rich Text | 사용자 세션 식별자 |
| UserID | Select | 사용자 식별자 (anonymous, user1, user2...) |
| UserMessage | Rich Text | 사용자 입력 메시지 |
| AIResponse | Rich Text | AI 생성 응답 |
| MessageLength | Number | 메시지 길이 |
| ResponseTime | Number | 응답 생성 시간(ms) |
| SearchUsed | Checkbox | 웹 검색 사용 여부 |
| Status | Select | 처리 상태 (완료, 대기, 오류) |

#### 2. UserSessions 데이터베이스
| 속성명 | 타입 | 설명 |
|--------|------|------|
| Title | Title | 세션 식별자 |
| SessionID | Rich Text | 고유 세션 ID |
| FirstAccess | Date | 최초 접속 시간 |
| LastAccess | Date | 마지막 접속 시간 |
| MessageCount | Number | 총 메시지 수 |
| UserAgent | Rich Text | 브라우저 정보 |
| IPAddress | Rich Text | 접속 IP (익명화) |
| IsActive | Checkbox | 활성 상태 |

#### 3. BotSettings 데이터베이스
| 속성명 | 타입 | 설명 |
|--------|------|------|
| Title | Title | 설정 이름 |
| Key | Rich Text | 설정 키 |
| Value | Rich Text | 설정 값 |
| Description | Rich Text | 설정 설명 |
| Category | Select | 카테고리 (AI, Search, UI, System) |
| LastUpdated | Date | 마지막 수정 시간 |
| IsActive | Checkbox | 활성 상태 |

#### 5. BlockedMessages 데이터베이스 (새로 추가)
| 속성명 | 타입 | 설명 |
|--------|------|------|
| Title | Title | 차단 기록 제목 |
| SessionID | Rich Text | 세션 식별자 |
| BlockedMessage | Rich Text | 차단된 메시지 내용 |
| BlockReason | Select | 차단 사유 (비관련주제, 스팸, 부적절) |
| Timestamp | Date | 차단 시간 |
| Category | Select | 차단 카테고리 (날씨, 주식, 운세, 기타) |
| UserIP | Rich Text | 사용자 IP (익명화) |
| IsRepeated | Checkbox | 반복 차단 여부 |

### 📊 차단 통계 대시보드
```javascript
// Notion 대시보드에 표시될 차단 통계
- 일일 차단 메시지 수
- 주요 차단 카테고리 (날씨 35%, 주식 28%, 운세 15% 등)
- 반복 차단 사용자 모니터링
- 차단 키워드 효율성 분석
- 유튜브 관련 질문 vs 비관련 질문 비율
```
| 속성명 | 타입 | 설명 |
|--------|------|------|
| Title | Title | 검색 쿼리 |
| SearchQuery | Rich Text | 실제 검색어 |
| SearchSource | Select | 검색 소스 (Wikipedia, 직접입력) |
| ResultCount | Number | 검색 결과 수 |
| SearchTime | Date | 검색 실행 시간 |
| SessionID | Rich Text | 관련 세션 ID |
| Success | Checkbox | 검색 성공 여부 |

### 🔧 Notion API 최적화
```javascript
// 성능 최적화 기법
- 배치 처리: 여러 페이지 동시 업데이트
- 인덱싱: SessionID, Timestamp 기반 쿼리
- 데이터 제한: 최근 5개 대화만 로드
- 캐싱: 설정값 메모리 캐싱
- 자동 정리: 오래된 데이터 아카이브 페이지로 이동
```

### 🏗️ Notion 워크스페이스 구조
```
AI 챗봇 워크스페이스/
├── 📊 대시보드 (메인 페이지)
│   ├── 실시간 통계 뷰
│   ├── 최근 대화 미리보기
│   └── 시스템 상태 모니터링
├── 💬 ChatLogs (데이터베이스)
│   └── 모든 대화 기록 저장
├── 👥 UserSessions (데이터베이스)
│   └── 사용자 세션 관리
├── ⚙️ BotSettings (데이터베이스)
│   └── 챗봇 설정 관리
├── 🔍 SearchLogs (데이터베이스)
│   └── 웹 검색 기록
├── 📁 Templates/
│   ├── 메시지 템플릿
│   └── 설정 템플릿
└── 📈 Reports/
    ├── 일일 리포트
    ├── 주간 분석
    └── 월간 통계
```

### 🔄 Notion 데이터 플로우
```javascript
사용자 메시지 입력 
    ↓
Notion API 인증 확인
    ↓
ChatLogs 데이터베이스에 새 항목 생성
    ↓
AI 응답 생성
    ↓
ChatLogs 항목에 AI 응답 업데이트
    ↓
UserSessions 데이터베이스에 활동 기록
    ↓
대시보드 실시간 통계 업데이트
```

---