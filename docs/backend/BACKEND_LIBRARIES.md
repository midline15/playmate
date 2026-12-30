# Backend 라이브러리

## 설치 명령

저장소에 선언된 전체 의존성은 `backend/package.json`에 있으며 정확한 설치 결과는 `backend/package-lock.json`에 잠깁니다.

```powershell
cd backend
npm install
```

초기 구성에 사용한 명령은 다음과 같습니다.

```powershell
npm install express oracledb socket.io jsonwebtoken bcrypt multer zod dotenv cloudinary helmet cors express-rate-limit cookie-parser
npm install --save-dev nodemon
```

## 설치된 패키지

표의 선언 범위는 `package.json`, 잠긴 버전은 `package-lock.json` 기준입니다. “아직 연결 안 됨”은 패키지는 설치됐지만 현재 소스에서 기능 호출을 하지 않는다는 뜻입니다.

| 패키지 | 선언 범위 | lockfile 버전 | 설치 명령 | 역할 / PlayMate 사용 목적 | 사용 위치 / 규칙 | 공식 문서 |
|---|---:|---:|---|---|---|---|
| `express` | `^5.3.0` | `5.3.0` | `npm install express` | HTTP app, middleware와 route | `src/app.js`; route/controller/service 계층을 유지 | [Express 5 API](https://expressjs.com/en/5x/api/) |
| `oracledb` | `^26.2.0` | `26.2.0` | `npm install oracledb` | Oracle Database 21c 연결 및 connection pool | `src/config/database.js`; SQL은 Repository, bind variable 사용. server listen 전에 pool과 connection 확인 | [node-oracledb](https://node-oracledb.readthedocs.io/en/latest/) |
| `socket.io` | `^4.8.4` | `4.8.4` | `npm install socket.io` | 실시간 양방향 통신 | `src/server.js`에서 HTTP server에 붙임. 인증/이벤트는 아직 연결 안 됨 | [Socket.IO](https://socket.io/docs/v4/) |
| `jsonwebtoken` | `^9.0.3` | `9.0.3` | `npm install jsonwebtoken` | Access/Refresh JWT 발급 및 검증 | `src/services/auth.service.js`, `src/middlewares/auth.middleware.js`; HS256 allowlist, token type 및 만료 확인 | [node-jsonwebtoken](https://github.com/auth0/node-jsonwebtoken) |
| `bcrypt` | `^6.0.0` | `6.0.0` | `npm install bcrypt` | 비밀번호 hash 및 비교 | `src/services/auth.service.js`; cost 12, 입력은 최소 8자·최대 72 UTF-8 bytes | [node.bcrypt.js](https://github.com/kelektiv/node.bcrypt.js) |
| `multer` | `^2.5.0` | `2.5.0` | `npm install multer` | 향후 multipart upload parsing | 아직 route에 연결하지 않음. 파일 형식/크기 검증 필요 | [Multer](https://github.com/expressjs/multer) |
| `zod` | `^4.6.7` | `4.6.7` | `npm install zod` | schema 기반 입력값 검증 | `src/config/env.js`, `src/validators/`, `src/middlewares/validate-request.middleware.js` | [Zod](https://zod.dev/) |
| `dotenv` | `^18.0.10` | `18.0.10` | `npm install dotenv` | `.env`를 `process.env`에 로드 | `src/config/env.js`의 `dotenv/config`; `.env`는 Git 제외 | [dotenv](https://github.com/motdotla/dotenv) |
| `cloudinary` | `^2.12.1` | `2.12.1` | `npm install cloudinary` | 향후 이미지 업로드/삭제 연동 | 아직 소스에서 사용하지 않음. secret은 Backend 환경변수로만 관리 | [Cloudinary Node SDK](https://cloudinary.com/documentation/node_integration) |
| `helmet` | `^9.0.0` | `9.0.0` | `npm install helmet` | HTTP 보안 response header 설정 | `src/app.js`에서 `helmet()` 사용 | [Helmet](https://helmet.js.org/) |
| `cors` | `^2.8.6` | `2.8.6` | `npm install cors` | cross-origin 요청 정책 적용 | `src/app.js`; 허용 origin은 `CLIENT_URL`로 한정 | [cors middleware](https://github.com/expressjs/cors) |
| `express-rate-limit` | `^8.7.6` | `8.7.6` | `npm install express-rate-limit` | 인증 요청 폭주 제한 | `src/routes/auth.routes.js`; signup/login/refresh에 IP당 15분 20회 제한 | [express-rate-limit](https://express-rate-limit.mintlify.app/) |
| `cookie-parser` | `^1.4.7` | `1.4.7` | `npm install cookie-parser` | Refresh cookie 읽기 | `src/app.js`, `src/controllers/auth.controller.js`; Refresh JWT는 HttpOnly cookie로 전달 | [cookie-parser](https://github.com/expressjs/cookie-parser) |
| `nodemon` | `^3.1.15` (dev) | `3.1.15` | `npm install --save-dev nodemon` | 개발 중 파일 변경 시 서버 재시작 | `npm run dev`; production `npm start`는 Node를 직접 실행 | [nodemon](https://nodemon.io/) |

## Backend 런타임 및 Database

- Node.js 26.15.1 LTS, npm 11.21.3은 현재 개발 환경에서 확인한 버전이며 npm dependency가 아닙니다.
- Oracle Database 대상은 기존 문서에 기록된 21c입니다. node-oracledb 26.2.0 Thin mode의 실제 Oracle pool 연결은 2026-12-30에 확인했습니다.
- IGDB/RAWG client package는 설치하지 않았습니다. Provider가 정해지지 않았고 외부 연동 코드도 아직 없습니다.
- 설치 후 `bcrypt`와 `oracledb`의 npm install script 승인 및 rebuild가 완료되어 package.json의 `allowScripts`에 버전 pin이 기록되어 있습니다.

## 버전 및 문서 갱신

패키지를 추가·삭제·업데이트할 때 package.json과 lockfile을 같이 반영하고 이 표를 갱신합니다. 설치만 된 패키지를 실제 기능에서 사용 중이라고 설명하지 않습니다.
