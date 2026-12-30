# PlayMate 개발 작업 기록

의미 있는 작업 단위만 추가합니다. 비밀번호, JWT secret, API key 등 비밀값은 기록하지 않습니다. 테스트하지 않은 결과를 성공으로 기록하지 않습니다.

## 2026-12-30 — 초기 환경, Database 연결 및 기술 문서

### 완료

- Node.js 26.15.1 LTS와 npm 11.21.3을 준비했습니다.
- Frontend React/Vite workspace와 Router, Query, MUI, Emotion dependency를 구성했습니다.
- Backend ES Modules workspace와 Express, node-oracledb, Socket.IO 및 보안/유틸 dependency를 구성했습니다.
- `.env` files와 Vite API base URL을 구성했습니다. 실제 환경 파일과 JWT secret은 기록하지 않았습니다.
- Frontend MUI theme/provider, Fetch helper와 Backend app/server/env/error middleware/DB pool 모듈을 추가했습니다.
- Oracle Database 21c Express Edition에 node-oracledb pool로 연결했습니다. `SELECT USER FROM DUAL`이 `PLAY_MATE`를 반환했고 pool을 닫았습니다.
- 설치된 버전, architecture, directory, API, environment, database 및 progress 문서를 추가했습니다.

### 검증

- `frontend`: `npm run build` 성공.
- `frontend`: Vite dev server 실행, API service 모듈 변환 응답에서 `VITE_API_BASE_URL` 확인.
- `backend`: `npm start` 실행 및 기본 `GET /` 응답 확인.
- `backend`: 실제 `.env`로 환경변수 검사 통과.
- Oracle: Database version query에서 `21.0.0.0.0` 확인.
- `frontend/.env`, `backend/.env`가 Git ignore 규칙에 걸리는 것 확인.
- automated test suite는 없음. 이번 작업에서 실행하지 않음.

### 미완료/주의

- `server.js`는 startup 때 Oracle pool을 만들지 않습니다. 서버 기동 실패 정책과 graceful shutdown 시점에 pool lifecycle을 연결할 방법을 결정해야 합니다.
- Backend package 중 JWT, bcrypt, Multer, Cloudinary, rate limit 및 cookie parser는 설치됐지만 제품 기능에는 아직 연결되지 않았습니다.
- `jwt-decode`는 설치되지 않았습니다. Frontend token claim 처리 요구는 인증 흐름 설계 전입니다.
- Frontend `.env.example`은 아직 만들지 않았습니다. 실제 `frontend/.env`는 ignore 대상입니다.
- DDL object counts와 invalid object 전체 현황은 이번 작업에서 재조회하지 않았습니다.

### 변경 경로

- Frontend: `frontend/package.json`, `frontend/package-lock.json`, `frontend/index.html`, `frontend/vite.config.js`, `frontend/src/App.jsx`, `frontend/src/main.jsx`, `frontend/src/services/api.js`, `frontend/src/styles/theme.js`
- Backend: `backend/package.json`, `backend/package-lock.json`, `backend/src/app.js`, `backend/src/server.js`, `backend/src/config/env.js`, `backend/src/config/database.js`, `backend/src/middlewares/error.middleware.js`, `backend/.env.example`
- Docs: `docs/README.md`, `docs/architecture/`, `docs/frontend/`, `docs/backend/`, `docs/database/DATABASE_DESIGN.md`, `docs/development/`, `docs/progress/`
- 기존 Oracle DDL 및 seed 파일은 변경하지 않았습니다.

## Log 작성 규칙

- 날짜별로 완료 내용, 검증 결과, 미완료/주의사항, 주요 변경 경로를 기록합니다.
- trivial formatting이나 문서 오탈자 한 건마다 별도 기록을 만들지 않고 작업 단위로 묶습니다.
- 이후 변경은 기존 기록을 지우지 말고 새 날짜/작업 heading에 추가합니다.

## 2026-12-30 — Oracle startup lifecycle 및 API envelope

### 완료

- `frontend/.env.example`에 `VITE_API_BASE_URL=http://localhost:5000`을 기록했습니다.
- `initializeDatabasePool()`은 pool 생성 뒤 connection을 획득/반환해 접속을 확인하고, probe 실패 시 pool을 정리합니다.
- Backend는 Oracle pool 초기화 성공 후에만 HTTP listener를 엽니다. pool startup 실패는 fail-fast로 처리하고, SIGINT/SIGTERM에서는 Socket.IO/HTTP server와 pool을 종료합니다.
- 성공 JSON은 `{ "data": ... }`, 오류 JSON은 `{ "error": { "code", "message" } }` 형식으로 통일했습니다. 5xx 응답은 내부 오류 상세를 감춥니다.
- Frontend `apiRequest()`는 204, 성공 envelope, error envelope를 처리하고 `ApiError`의 status/code/message를 제공합니다.

### 검증

- Frontend `npm run build` 성공.
- Backend 주요 파일 `node --check` 성공.
- 실제 Oracle pool으로 `npm start`가 성공하고 `GET /`가 success envelope를 반환함.
- unknown route가 HTTP 404와 `ROUTE_NOT_FOUND` error envelope를 반환함.
- 임시로 연결 불가 endpoint를 지정하자 Backend가 `NJS-503`으로 종료되고 listener를 열지 않음.
- `npm run dev`는 DB pool 초기화 후 시작했고 Ctrl-C 뒤 process가 종료됨. terminal session에서 pool close 완료 로그를 확인하지 못해 SIGINT/SIGTERM의 pool 종료 완료는 추가 검증 대상으로 남김.
- 자동화 test suite는 추가하거나 실행하지 않음.

### 변경 경로

- `frontend/.env.example`, `frontend/src/services/api.js`
- `backend/src/config/database.js`, `backend/src/server.js`, `backend/src/app.js`, `backend/src/middlewares/error.middleware.js`
- `docs/development/API_CONVENTIONS.md`, `docs/backend/BACKEND_STACK.md`, `docs/database/DATABASE_DESIGN.md`, `docs/architecture/PROJECT_ARCHITECTURE.md`, `docs/architecture/DIRECTORY_STRUCTURE.md`, `docs/progress/`

### 미결정

- Auth response에서 `user.role`을 전달하고 AuthContext가 보관하면 역할별 UI에 `jwt-decode`는 필요하지 않다는 안을 다음 작업으로 제안합니다.
- Access/refresh token 유효기간과 refresh rotation 정책은 아직 결정되지 않았으며 Auth 구현 전에 정해야 합니다.

## 2026-12-30 — JWT 인증 및 본인 프로필 API 기반

### 완료

- Access JWT 15분, Refresh JWT 7일 및 refresh rotation 정책을 적용했습니다. Refresh 원문은 HttpOnly cookie로 전달하고 Oracle에는 SHA-256 hash를 저장합니다.
- Signup/login/logout/refresh와 `GET/PATCH /api/users/me`를 Routes → Controllers → Services → Repositories 흐름으로 구성했습니다.
- bcrypt cost 12, Zod 입력 검증, 인증 endpoint rate limit, access-token middleware 및 표준 error envelope를 연결했습니다.
- Frontend AuthContext에서 access token을 메모리에 보관하고 초기 session refresh 및 만료 1분 전 갱신을 처리합니다. API helper가 Bearer header를 지원합니다.
- Auth API 계약과 실제 라이브러리 사용 위치를 문서에 반영했습니다. 실제 `.env`에 TTL 값만 추가했으며 값이나 secret은 기록하지 않았습니다.

### 확인 및 남은 검증

- 기존 DDL을 읽어 USERS, USER_PROFILES, REFRESH_TOKENS 컬럼에 맞춰 구현했습니다. SQL 파일은 수정하지 않았습니다.
- Frontend production build와 Backend JavaScript `node --check`가 통과했습니다.
- 기존 Oracle pool으로 Backend가 시작됐고 root 200, cookie 없는 refresh 401, 빈 signup 400, access token 없는 profile 401 및 표준 JSON error envelope를 확인했습니다.
- 실제 signup/login으로 계정을 만들지 않아 정상 인증, DB transaction, refresh rotation, logout revoke 및 프로필 수정은 end-to-end 검증되지 않았습니다. 자동화 테스트도 추가/실행하지 않았습니다.
- Production cross-site cookie/CSRF 정책은 배포 origin이 정해진 뒤 재검토해야 합니다.

### 주요 변경 경로

- Backend: `src/controllers/`, `src/routes/`, `src/services/`, `src/repositories/`, `src/middlewares/`, `src/validators/`, `src/config/env.js`, `.env.example`
- Frontend: `src/contexts/AuthContext.jsx`, `src/services/api.js`, `src/main.jsx`
- Docs: `docs/api/AUTH_API.md`, `docs/backend/BACKEND_LIBRARIES.md`, `docs/development/`, `docs/progress/`
