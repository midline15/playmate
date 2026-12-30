# Frontend 라이브러리

## 설치 명령

저장소에 선언된 전체 의존성은 `frontend/package.json`에 있으며 정확한 설치 결과는 `frontend/package-lock.json`에 잠깁니다.

```powershell
cd frontend
npm install
```

초기 구성에 사용한 설치 명령은 다음과 같습니다.

```powershell
npm install react react-dom react-router-dom @tanstack/react-query @mui/material @mui/icons-material @emotion/react @emotion/styled
npm install --save-dev vite @vitejs/plugin-react
```

## 설치된 패키지

표의 선언 범위는 `package.json`, 잠긴 버전은 `package-lock.json` 기준입니다.

| 패키지 | 선언 범위 | lockfile 버전 | 설치 명령 | 역할 / PlayMate 사용 목적 | 사용 위치 / 규칙 | 공식 문서 |
|---|---:|---:|---|---|---|---|
| `react` | `^19.3.1` | `19.3.1` | `npm install react` | 컴포넌트와 화면 구성 | `src/App.jsx`, 함수형 component와 Hooks 사용 | [React](https://react.dev/learn) |
| `react-dom` | `^19.3.1` | `19.3.1` | `npm install react-dom` | 브라우저 DOM에 React 앱 렌더링 | `src/main.jsx`의 `createRoot` | [React DOM](https://react.dev/reference/react-dom/client) |
| `vite` | `^8.4.6` | `8.4.6` | `npm install --save-dev vite` | 개발 서버와 production build | `vite.config.js`; script는 `dev`, `build`, `preview` | [Vite Guide](https://vite.dev/guide/) |
| `@vitejs/plugin-react` | `^6.4.0` | `6.4.0` | `npm install --save-dev @vitejs/plugin-react` | Vite React/JSX plugin | `vite.config.js` | [Vite React plugin](https://github.com/vitejs/vite-plugin-react) |
| `react-router-dom` | `^7.18.8` | `7.18.8` | `npm install react-router-dom` | 브라우저 route navigation | `src/main.jsx`에 `BrowserRouter` 설정. 실제 route는 아직 없음 | [React Router](https://reactrouter.com/start/declarative/installation) |
| `@tanstack/react-query` | `^5.109.0` | `5.109.0` | `npm install @tanstack/react-query` | 서버 상태, query cache와 mutation 관리 | `src/main.jsx`의 `QueryClientProvider`; 실제 query는 아직 없음 | [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/overview) |
| `@mui/material` | `^9.6.0` | `9.6.0` | `npm install @mui/material` | 접근성 기반 UI component | `src/App.jsx`, theme은 `src/styles/theme.js`; MUI 우선 사용 | [Material UI](https://mui.com/material-ui/getting-started/) |
| `@mui/icons-material` | `^9.6.0` | `9.6.0` | `npm install @mui/icons-material` | MUI icon component | 필요한 UI에서 import. 현재 초기 화면에서는 아직 사용하지 않음 | [Material UI Icons](https://mui.com/material-ui/material-icons/) |
| `@emotion/react` | `^11.14.0` | `11.14.0` | `npm install @emotion/react` | MUI의 Emotion styling runtime | MUI peer styling engine; theme/provider와 함께 사용 | [Emotion](https://emotion.sh/docs/introduction) |
| `@emotion/styled` | `^11.14.1` | `11.14.1` | `npm install @emotion/styled` | Emotion 기반 styled component API | 반복 스타일에서 필요할 때 사용; 무분별한 MUI override 금지 | [Emotion styled](https://emotion.sh/docs/styled) |

## Browser 기능과 프로젝트 규칙

| 기능 | 설치 버전 | 역할 및 규칙 | 공식 문서 |
|---|---|---|---|
| Fetch API | 브라우저 기본 API | 모든 HTTP 요청은 `src/services/api.js`를 통해 `fetch()`로 보냅니다. Axios는 추가하지 않습니다. JSON과 FormData를 구분하고, FormData에 `Content-Type`을 직접 지정하지 않습니다. | [MDN Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API) |
| Context API | React 19.3.1에 포함 | 인증처럼 여러 화면에서 필요한 client state에 사용합니다. 서버 데이터 저장소로 사용하지 않습니다. | [React: Passing data deeply with context](https://react.dev/learn/passing-data-deeply-with-context) |
| CSS | 브라우저 기본 기능 | 페이지 layout 및 세부 스타일에 사용합니다. 반복 색상과 theme 값은 MUI theme에 둡니다. | [MDN CSS](https://developer.mozilla.org/en-US/docs/Web/CSS) |

## JWT와 Frontend decoding

`jwt-decode`는 설치하지 않았습니다. Backend 응답의 `user.role`을 AuthContext가 들고 있어 표시용 role UI는 JWT claim decode가 필요하지 않습니다. AuthContext는 Access JWT를 memory에 보관하고 Refresh JWT는 HttpOnly cookie로만 다룹니다. 만료 전 refresh 요청도 `accessTokenExpiresIn` 응답 필드로 예약합니다. Frontend role 값은 표시용이며 인증·인가 판정은 Backend가 수행합니다.

## 버전 및 문서 갱신

새 라이브러리를 추가하거나 버전을 변경할 때 package.json과 lockfile을 함께 갱신하고 이 문서의 선언 범위, 설치 버전, 설치 명령 및 용도를 수정합니다. TypeScript와 Axios는 프로젝트 금지 항목입니다.
