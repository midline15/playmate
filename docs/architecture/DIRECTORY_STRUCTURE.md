# 디렉터리 구조

아래는 현재 저장소의 주요 소스 및 문서 경로입니다. `node_modules`, `dist` 및 `.gitkeep` 표시는 생략했습니다.

```text
PlayMate/
├── .gitignore
├── AGENTS.md
├── README.md
├── docs/
│   ├── README.md
│   ├── api/AUTH_API.md
│   ├── architecture/
│   ├── backend/
│   ├── database/                  (초기 설계 및 기술 문서)
│   ├── design/                    (비어 있음)
│   ├── development/
│   ├── frontend/
│   ├── progress/
│   └── planning/
├── frontend/
│   ├── .env.example
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/{common,layout,ui}/
│   │   ├── pages/{auth,home,profile,community,party,chat,settings}/
│   │   ├── contexts/
│   │   ├── hooks/
│   │   ├── services/{api,auth,profile}.service.js
│   │   ├── contexts/AuthContext.jsx
│   │   ├── styles/theme.js
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
└── backend/
    ├── .gitignore
    ├── .env.example
    ├── database/
    │   ├── ddl/
    │   └── seed/
    ├── src/
    │   ├── config/{database.js,env.js}
    │   ├── controllers/
    │   ├── integrations/games/
│   ├── middlewares/{auth,error,validate-request}.middleware.js
│   ├── controllers/{auth,profile}.controller.js
│   ├── routes/{auth,profile}.routes.js
│   ├── services/{auth,profile}.service.js
    │   ├── repositories/
    │   ├── routes/
    │   ├── services/
    │   ├── sockets/
    │   ├── utils/
    │   ├── validators/
    │   ├── app.js
    │   └── server.js
    ├── package.json
    └── package-lock.json
```

## Frontend

- `components/`: 여러 페이지에서 재사용하는 공통 UI
- `pages/`: route 단위 화면
- `contexts/`: 꼭 필요한 앱 전역 클라이언트 상태
- `hooks/`: 재사용 React Hooks
- `services/`: API 통신 함수. 공통 Fetch 요청은 `src/services/api.js`
- `styles/`: MUI theme 및 전역 스타일
- `assets/`, `utils/`: 정적 리소스와 공통 유틸리티

## Backend

- `config/`: Zod 환경설정과 Oracle pool 구성
- `routes/`, `controllers/`, `services/`, `repositories/`: HTTP와 DB 처리 계층
- `middlewares/`: 인증, 공통 처리, 오류 응답
- `sockets/`: Socket.IO 연결 및 이벤트 handler
- `integrations/games/`: 선택된 게임 Provider 연동
- `validators/`, `utils/`: 입력 스키마와 공통 유틸리티
- `database/`: 기존 Oracle DDL, seed, 데이터베이스 설명

현재 기능 구현 전인 디렉터리는 `.gitkeep`으로 유지합니다. 디렉터리는 필요에 따라 새 파일을 추가하되 기존 저장소 구조와 SQL 위치를 임의로 바꾸지 않습니다.
