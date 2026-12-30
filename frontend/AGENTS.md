
# Frontend 개발 지침

## 1. 기술 환경
- React 최신 안정 버전 + Vite
- JavaScript ES6+ 사용
- TypeScript 사용 금지
- React Router로 페이지 라우팅 관리
- Fetch API로 서버 통신 (Axios 사용 금지)
- TanStack Query로 서버 상태 관리
- Context API로 인증 및 전역 상태 관리
- CSS 사용

## 2. 컴포넌트 작성
- 함수형 컴포넌트 사용
- JSX 문법 사용
- 컴포넌트는 하나의 명확한 역할을 담당하도록 작성
- 반복되는 UI는 공통 컴포넌트로 분리
- Props를 활용해 컴포넌트 재사용성 확보
- 컴포넌트 내부에 불필요한 비즈니스 로직을 작성하지 않는다.
- 컴포넌트와 파일명은 PascalCase 사용

## 3. API 통신
- 모든 HTTP 요청은 기본 fetch() 사용
- 공통 API 함수는 services/api.js에서 관리
- 도메인별 API 함수는 별도 Service 파일로 분리
- async/await 사용
- HTTP 상태 코드와 네트워크 오류 구분
- JSON과 FormData 요청을 구분
- FormData 전송 시 Content-Type을 직접 설정하지 않는다.
- 인증이 필요한 요청은 credentials: "include" 적용
- API URL은 환경변수로 관리
- API 응답 데이터 구조를 확인한 후 사용
- 중복된 API 요청 로직 작성 금지

## 4. 상태 관리
- 서버 데이터는 TanStack Query 사용
- 인증 및 전역 상태는 Context API 사용
- 컴포넌트 내부 상태는 useState 사용
- 불필요한 전역 상태 생성 금지
- 데이터 변경 후 관련 Query Cache 갱신
- 불필요한 useEffect 사용 지양
- useEffect는 외부 시스템과의 동기화 등 필요한 경우에만 사용

## 5. 라우팅 및 인증
- React Router 사용
- 로그인 여부에 따른 페이지 접근 제어
- 관리자 페이지는 관리자 권한 확인
- 인증 여부만 프론트엔드에서 확인하고 실제 권한 검증은 반드시 Backend에서 수행
- 로그인 및 로그아웃 상태 변경 시 관련 캐시와 상태 갱신

## 6. UI/UX
- PlayMate 다크 네이비 디자인 유지
- 메인 배경 #171A21
- 콘텐츠 배경 #1B2838
- 카드 배경 #243447
- 포인트 컬러 #66C0F4
- 텍스트 #FFFFFF
- 보조 텍스트 #A7B4C2
- 공통 색상과 간격은 CSS 변수로 관리
- 재사용 가능한 버튼, 입력창, 모달, 카드 제작
- 로딩, 오류, 빈 데이터 상태 표현
- 데스크톱 우선으로 개발
- 기존 디자인을 임의로 변경하지 않는다.


## 7. UI/UX 및 MUI 개발 규칙

### MUI 사용
- UI 컴포넌트는 MUI(Material UI)를 우선 사용한다.
- `@mui/material`, `@mui/icons-material` 사용
- Emotion 기반 스타일링 사용
- Button, TextField, Dialog, Card, AppBar, Drawer, Menu, Select, Snackbar 등 MUI 컴포넌트 우선 활용
- 반복되는 UI는 공통 컴포넌트로 분리
- 동일한 기능의 UI를 불필요하게 직접 구현하지 않는다.

### 테마 및 디자인
- ThemeProvider와 createTheme으로 전역 테마 관리
- PlayMate 다크 네이비 디자인 유지
- 배경: #171A21
- 콘텐츠: #1B2838
- 카드: #243447
- Primary: #66C0F4
- Secondary: #1999FF
- 기본 텍스트: #FFFFFF
- 보조 텍스트: #A7B4C2
- 테두리: #35475A
- 색상, 타이포그래피, 버튼 및 공통 스타일은 테마에서 관리
- MUI 기본 테마를 PlayMate 디자인에 맞게 커스터마이징

### 스타일링
- MUI sx prop 우선 사용
- 반복 스타일은 styled 또는 공통 컴포넌트로 분리
- CSS는 페이지 레이아웃 및 추가적인 세부 스타일에 활용
- !important 사용 지양
- MUI 내부 스타일을 무분별하게 덮어쓰지 않는다.

### 개발 주의사항
- MUI와 유사한 UI 라이브러리 중복 사용 금지
- 기존 테마와 공통 컴포넌트 우선 확인
- 사용 중인 MUI 버전에 맞는 API 사용
- 공식 문서를 기준으로 개발
- 존재하지 않는 Props나 컴포넌트를 임의로 사용하지 않는다.


## 8. 작업 시 주의사항
- 실제 Backend API 명세를 확인하고 통신 코드 작성
- 존재하지 않는 API URL이나 응답 필드를 임의로 만들지 않는다.
- API 응답 구조가 불명확하면 먼저 확인한다.
- 기존 컴포넌트와 서비스 재사용 여부 확인
- 수정 범위를 최소화한다.
- 수정한 파일과 변경 이유를 설명한다.
- 실행 및 빌드 오류가 없는지 확인한다.
