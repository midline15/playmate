# 환경변수

## Backend

실제 로컬 값은 `backend/.env`와 `frontend/.env`에 둡니다. 두 파일은 Git ignore 대상입니다. 공유 가능한 Backend key 목록과 기본값은 [`backend/.env.example`](../../backend/.env.example)에 있습니다. 실제 비밀번호, JWT secret, Cloudinary credential 또는 API key를 example이나 문서에 기록하지 않습니다.

`backend/src/config/env.js`가 Zod로 검증하는 변수:

| 변수 | 필수 여부 / 기본값 | 용도 |
|---|---|---|
| `NODE_ENV` | 선택, `development` | 실행 환경 (`development`, `test`, `production`) |
| `PORT` | 선택, `5000` | HTTP server port, 1–65535 |
| `DB_USER` | 필수 | Oracle 계정 |
| `DB_PASSWORD` | 필수 | Oracle 비밀번호 |
| `DB_CONNECT_STRING` | 필수 | Oracle connect descriptor/service |
| `DB_POOL_MIN` | 선택, `2` | node-oracledb pool minimum |
| `DB_POOL_MAX` | 선택, `10` | node-oracledb pool maximum |
| `DB_POOL_INCREMENT` | 선택, `1` | pool 증설 단위 |
| `JWT_ACCESS_SECRET` | 필수 | access token 서명/검증용 secret |
| `JWT_REFRESH_SECRET` | 필수 | refresh token 서명/검증용 secret |
| `JWT_ACCESS_TTL_SECONDS` | 선택, `900` | Access JWT 유효기간 (15분) |
| `JWT_REFRESH_TTL_SECONDS` | 선택, `604800` | Refresh JWT 유효기간 (7일) |
| `CLIENT_URL` | 선택, `http://localhost:5173` | CORS 및 Socket.IO의 허용 origin |
| `CLOUDINARY_CLOUD_NAME` | 선택 | Cloudinary 연동용 설정 |
| `CLOUDINARY_API_KEY` | 선택 | Cloudinary 연동용 설정 |
| `CLOUDINARY_API_SECRET` | 선택 | Cloudinary 연동용 secret |
| `GAME_API_PROVIDER` | 선택 | 추후 Provider 결정 시 사용할 설정 |
| `IGDB_CLIENT_ID` | 선택 | IGDB 선택 시 사용할 설정 |
| `IGDB_CLIENT_SECRET` | 선택 | IGDB 선택 시 사용할 secret |
| `RAWG_API_KEY` | 선택 | RAWG 선택 시 사용할 API key |

필수 변수 누락이나 형식 오류가 있으면 Backend가 시작을 중단합니다. 환경변수 검증 후 Oracle pool에서 실제 connection을 확인하고, 성공한 뒤 HTTP listener를 엽니다. DB 연결이 실패하면 server는 fail-fast로 시작하지 않습니다.

## Frontend

`frontend/src/services/api.js`는 `VITE_API_BASE_URL`을 읽습니다. `frontend/.env.example`을 설정 참고용으로 사용하고, 로컬 값은 `frontend/.env`에 둡니다. Vite는 `.env` 파일을 읽으며 값을 변경한 뒤에는 개발 서버를 다시 시작해야 합니다.

```dotenv
VITE_API_BASE_URL=http://localhost:5000
```

Vite는 `VITE_` 접두사 변수를 browser bundle에 노출합니다. 이 변수에는 공개 가능한 API base URL만 넣고, DB/JWT/Cloudinary/API secret은 넣지 않습니다. `.env` 파일은 Git에 커밋하지 않습니다.

## 환경설정 점검

1. `backend/.env.example`을 참고해 로컬 `backend/.env`를 준비합니다.
2. Backend 필수 변수와 JWT secret을 설정하고, 기본값을 바꾸려면 `CLIENT_URL` 또는 JWT TTL 변수를 설정합니다.
3. API Provider와 Cloudinary를 실제 연결하기 전에는 관련 key가 없더라도 해당 기능이 동작한다고 가정하지 않습니다.
4. 비밀값을 로그나 frontend 변수로 출력하지 않습니다. `.env` 파일은 커밋하지 않습니다.
