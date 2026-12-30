# PlayMate 기술 문서

이 디렉터리는 현재 저장소에 구성된 기술 스택, 코드 구조, 개발 규칙과 Oracle 설계를 설명합니다. 설치 버전은 각 workspace의 `package.json`과 `package-lock.json`을 기준으로 확인합니다. 패키지의 package.json 버전 범위와 lockfile에서 설치된 정확한 버전은 다를 수 있습니다.

## 문서 안내

| 문서 | 목적 |
|---|---|
| [프로젝트 아키텍처](architecture/PROJECT_ARCHITECTURE.md) | 서비스 방향과 Frontend/Backend 요청 흐름 |
| [디렉터리 구조](architecture/DIRECTORY_STRUCTURE.md) | 현재 저장소 폴더와 계층 책임 |
| [Frontend 스택](frontend/FRONTEND_STACK.md) | React/Vite 기반 구성 및 실행 방법 |
| [Frontend 라이브러리](frontend/FRONTEND_LIBRARIES.md) | 설치 버전, 역할, 사용 위치와 공식 문서 |
| [Backend 스택](backend/BACKEND_STACK.md) | Express/Oracle/Socket.IO 구성 및 실행 방법 |
| [Backend 라이브러리](backend/BACKEND_LIBRARIES.md) | 설치 버전, 역할, 사용 위치와 공식 문서 |
| [Database 설계](database/DATABASE_DESIGN.md) | Oracle 21c와 기존 DDL 문서 안내 |
| [코딩 규칙](development/CODING_CONVENTIONS.md) | 계층 책임, 명명, 보안 및 변경 규칙 |
| [API 규칙](development/API_CONVENTIONS.md) | Frontend Fetch와 Backend API 작성 규칙 |
| [인증 및 내 프로필 API](api/AUTH_API.md) | 인증 흐름, token/cookie 정책 및 현재 endpoint 계약 |
| [환경변수](development/ENVIRONMENT_VARIABLES.md) | Backend 및 Frontend 환경변수 설정 |
| [프로젝트 진행표](progress/PROJECT_PROGRESS.md) | 단계별 확인된 완료/미완료 상태 |
| [개발 기록](progress/DEVELOPMENT_LOG.md) | 의미 있는 작업, 검증과 남은 문제 |
| [다음 작업](progress/NEXT_TASK.md) | 이어서 진행할 업무와 미결정 사항 |

## 기존 기획 및 데이터베이스 문서

- [프로젝트 계획](planning/PLAYMATE_PROJECT_PLAN.md)
- [데이터베이스 문서](../backend/database/README_DATABASE.md)
- [초기 데이터베이스 설계 메모](database/초기%20설계.md)

## 문서 갱신 규칙

- 의존성을 추가·삭제·업데이트하면 해당 stack 및 libraries 문서와 lockfile을 함께 갱신합니다.
- 설치된 정확한 버전은 `package-lock.json`에서 확인합니다. `package.json`의 `^` 표기는 허용 버전 범위입니다.
- API endpoint, 응답 형식, 게임 Provider, 데이터베이스 정책은 승인된 코드·스키마·제품 결정에서 확인된 내용만 기록합니다.
- 구현되지 않은 기능은 계획 또는 미구현 상태라고 표시합니다.
