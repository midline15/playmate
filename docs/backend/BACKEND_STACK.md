# Backend 기술 스택

## 구성

| 항목 | 선택 | 현재 위치/상태 |
|---|---|---|
| Runtime | Node.js 26.15.1 LTS, npm 11.21.3 | 개발환경에서 확인한 버전 |
| HTTP server | Express 5.3.0 | `src/app.js`, `src/server.js` |
| Module system | JavaScript ES Modules | `package.json`의 `type: module` |
| Database | Oracle Database 21c | 기존 `database/` SQL 문서와 스키마를 유지 |
| Oracle driver | node-oracledb 26.2.0 | `src/config/database.js`, Thin mode 준비 |
| Realtime | Socket.IO 4.8.4 | HTTP server에 초기화됨. 인증/이벤트는 미구현 |
| Validation | Zod 4.6.7 | `src/config/env.js`에서 환경변수 검사 |
| Security/utilities | Helmet, CORS, bcrypt, JWT, Multer 등 | 설치 여부와 사용 상태는 libraries 문서에 구분 |

## 실행 명령

```powershell
cd backend
npm install
npm run dev
npm start
```

- `npm run dev`: nodemon으로 `src/server.js` 실행
- `npm start`: Node.js로 `src/server.js` 실행
- 서버 시작 전에 `src/config/env.js`가 필수 DB 및 JWT 변수를 검사합니다.
- 기본 HTTP port는 5000이며 `PORT`로 설정합니다.

## 요청 처리 아키텍처

```text
Routes → Controllers → Services → Repositories → Oracle Database
```

각 계층의 책임과 SQL 규칙은 [코딩 규칙](../development/CODING_CONVENTIONS.md)을 따릅니다. 현재 route/controller/service/repository는 빈 구조이며 실제 제품 API는 아직 없습니다.

## Database 연결

`src/config/database.js`는 `oracledb.createPool()` 후 connection을 획득해 DB 접속 가능 여부를 확인하는 `initializeDatabasePool()`과 pool 종료 함수를 제공합니다. `server.js`는 pool 초기화가 끝난 뒤 HTTP listener를 엽니다. pool 초기화가 실패하면 server는 시작하지 않습니다. SIGINT/SIGTERM에서는 Socket.IO/HTTP server를 닫은 뒤 pool을 종료합니다.

게임 API Provider(IGDB/RAWG)는 미정입니다. `GAME_API_PROVIDER`는 설정 항목만 있으며 외부 연동은 설치·구현되지 않았습니다.
