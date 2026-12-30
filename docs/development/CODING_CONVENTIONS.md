# 코딩 규칙

이 문서는 저장소의 개발 지침을 현재 초기 파일에 적용하기 위한 요약입니다. 충돌 시 프로젝트 루트와 하위 폴더의 `AGENTS.md`가 우선합니다.

## 공통

- 프로젝트 문서와 설명은 한국어로 작성합니다. API path, JSON field, 코드 식별자, 라이브러리명과 공식 문서 고유 표기는 원문을 유지합니다.
- 기존 구현, SQL, package.json과 하위 `AGENTS.md`를 먼저 확인합니다.
- JavaScript ES6+를 사용합니다. TypeScript와 Axios를 추가하지 않습니다.
- package 추가는 확정된 기술 스택에 필요한 경우에만 하며, package.json과 lockfile 및 기술 문서를 함께 갱신합니다.
- 비밀값, 실제 DB 인증정보와 API key를 코드·문서 예시·Frontend bundle에 넣지 않습니다.
- 동작 계약이 없는 API path, response field, DB column과 제품 정책을 추정해 만들지 않습니다.
- 변경한 파일과 검증 결과를 보고합니다. 검증하지 않은 동작을 통과했다고 말하지 않습니다.

## Frontend

- 함수형 React component와 Hooks를 사용합니다.
- 공통 UI는 재사용 component로 분리하고 MUI와 Emotion을 우선합니다.
- server state는 TanStack Query, 적절한 공유 client state는 Context API로 관리합니다.
- API 요청은 `src/services/api.js`의 Fetch helper를 사용합니다. JSON과 FormData를 구분하며 FormData의 `Content-Type`은 직접 설정하지 않습니다.
- theme 값은 `src/styles/theme.js`에 둡니다. PlayMate 기본색은 background `#171A21`, content `#1B2838`, card `#243447`, primary `#66C0F4`, secondary `#1999FF`, text `#FFFFFF`/`#A7B4C2`, border `#35475A`입니다.
- 불필요한 `useEffect`와 전역 상태를 추가하지 않습니다.

## Backend

- 요청 흐름은 `Routes → Controllers → Services → Repositories → Database`로 유지합니다.
- Route는 URL/middleware 연결, Controller는 요청 및 응답, Service는 business rule/transaction, Repository는 SQL/DB 접근을 담당합니다.
- 입력값은 Zod로 검증하고 공통 오류 middleware를 사용합니다. 민감한 내부 오류를 응답하지 않습니다.
- Oracle 21c 문법만 사용하고 dynamic SQL 값은 Bind Variable로 전달합니다.
- connection pool을 사용합니다. connection 획득 후 명시적으로 commit/rollback하고 finally에서 반환합니다.
- JWT, 권한, 소유권, Socket 참여 권한은 서버에서 검사합니다. Socket 발신자 ID는 인증된 서버 context에서 정합니다.
- 업로드는 파일 형식·크기를 검증하고 DB 작업 실패 시 Cloudinary 보상 삭제를 고려합니다.

## 변경 후 확인

기능 또는 dependency 계약이 바뀌면 관련 문서와 lockfile을 갱신합니다. 요청 범위 밖의 refactor, 기능, 라이브러리 추가는 하지 않습니다.
