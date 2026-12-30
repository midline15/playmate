# Frontend 기술 스택

## 구성

| 항목 | 선택 | 저장소 설정 |
|---|---|---|
| Runtime | Node.js 26 LTS | 현재 개발 환경 버전이며 Frontend runtime 의존성은 아님 |
| UI | React 19.3.1 | `react`, `react-dom` |
| Build/dev server | Vite 8.4.6 | `vite`, `@vitejs/plugin-react` |
| Language | JavaScript ES modules + JSX | TypeScript 사용 안 함 |
| Navigation | React Router 7.18.8 | `BrowserRouter`가 `main.jsx`에 설정됨 |
| Server state | TanStack Query 5.109.0 | `QueryClientProvider`가 `main.jsx`에 설정됨 |
| Shared client state | Context API | 전역 상태가 실제 필요할 때 사용 |
| UI | MUI 9.6.0 | `@mui/material`, `@mui/icons-material` |
| Styling | Emotion 11.14.x, CSS | MUI theme은 `src/styles/theme.js` |
| HTTP | Browser Fetch API | 공통 함수는 `src/services/api.js` |

정확한 package.json 범위와 lockfile 버전은 [라이브러리 목록](FRONTEND_LIBRARIES.md)을 확인합니다.

## 실행 및 빌드

```powershell
cd frontend
npm install
npm run dev
npm run build
npm run preview
```

`npm install`은 `package-lock.json`에 잠긴 버전을 사용합니다. 개발 서버 기본 주소는 `http://localhost:5173`입니다.

## 앱 시작 순서

`src/main.jsx`는 React root를 생성하고 `ThemeProvider`, `CssBaseline`, `QueryClientProvider`, `BrowserRouter`를 설치합니다. `src/App.jsx`는 초기 PlayMate 화면입니다.

## 내부 규칙

- 함수형 React component와 Hooks를 사용합니다.
- API 요청은 Fetch 기반 `src/services/api.js`를 통해 보냅니다. Axios는 사용하지 않습니다.
- 서버 상태는 TanStack Query, 필요한 전역 클라이언트 상태는 Context API, 단일 component 상태는 local state로 관리합니다.
- MUI component와 `sx`를 우선하고, PlayMate theme 값은 `src/styles/theme.js`에서 공유합니다.
- `VITE_*` 환경변수만 브라우저 bundle에 포함될 수 있으므로 비밀정보를 두지 않습니다.
- React Router와 TanStack Query provider는 이미 설정되어 있지만, route와 실제 query는 아직 추가되지 않았습니다.
