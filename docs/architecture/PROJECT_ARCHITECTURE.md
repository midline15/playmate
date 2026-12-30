# PlayMate 프로젝트 아키텍처

## 제품 방향

PlayMate는 소셜 피드를 중심으로 게임 경험과 관심사를 연결하는 게임 기반 소셜 네트워크입니다. 사용자는 게시글, 댓글, 좋아요, 팔로우와 프로필을 통해 소통하고, 파티 모집은 소셜 게시글에 연결되는 구조화된 기능입니다. 홈을 파티 목록 중심으로 설계하지 않습니다.

팔로우는 단방향 관계이며 친구 관계는 요청과 수락으로 형성되는 별도 관계입니다. 두 관계를 하나의 테이블이나 상태로 합치지 않습니다. 상세 정책은 [프로젝트 계획](../planning/PLAYMATE_PROJECT_PLAN.md)과 승인된 데이터베이스 스키마를 따릅니다.

## 기술 경계

```text
Browser
  └─ React application
       ├─ React Router: client-side navigation
       ├─ TanStack Query: server state
       ├─ Context API: appropriate shared client state
       └─ services/api.js: Fetch API boundary
            └─ HTTP API
                 └─ Express application
                      Routes → Controllers → Services → Repositories → Oracle 21c

Socket.IO clients ── Socket.IO server (same HTTP server)
```

Frontend와 Backend는 별도 npm workspace입니다. Frontend는 Vite 개발 서버에서 실행되고 Backend는 Node.js HTTP 서버에서 실행됩니다. 로컬 기본 포트는 각각 5173과 5000입니다.

## Backend 계층 책임

| 계층 | 책임 |
|---|---|
| Routes | URL, HTTP method 및 미들웨어 연결 |
| Controllers | 요청값 전달, Service 호출, HTTP 응답 반환 |
| Services | 비즈니스 규칙과 트랜잭션 조정 |
| Repositories | Oracle SQL 및 데이터 접근 |
| Integrations | 게임 Provider 등 외부 서비스 통신 |

Controller에 SQL이나 비즈니스 규칙을 넣지 않습니다. Repository는 비즈니스 정책을 판단하지 않습니다. SQL은 Bind Variable을 사용하고 Oracle `OFFSET ... FETCH` 문법을 따릅니다.

## 현재 구현 범위

현재 코드는 기본 React 화면과 provider 구성, 공통 Fetch 함수, Express/Socket.IO 서버, 환경변수 검사, Oracle pool lifecycle, 공통 response/error envelope까지 구성되어 있습니다. 실제 인증, 소셜 기능, domain API endpoint, Socket.IO 이벤트, 외부 게임 API 연동은 아직 구현되지 않았습니다.

`server.js`는 Oracle pool과 초기 connection이 정상 확인된 뒤 HTTP listener를 엽니다. DB 연결 실패 시 fail-fast로 시작을 중단합니다. 종료 신호에서는 Socket.IO/HTTP server를 닫고 pool을 종료합니다. Socket.IO event handler와 JWT 인증은 아직 등록되지 않았습니다.

성공 JSON 응답은 `{ "data": ... }`, API 오류는 `{ "error": { "code": ..., "message": ... } }` 형식입니다. 5xx 오류는 내부 오류 내용을 외부에 노출하지 않습니다. 자세한 규칙은 [API conventions](../development/API_CONVENTIONS.md)을 따릅니다.

게임 Provider는 IGDB 또는 RAWG 중 아직 결정되지 않았습니다. Provider 선택과 API 이용 조건을 확인하기 전에는 provider-specific 구현을 추가하지 않습니다.
