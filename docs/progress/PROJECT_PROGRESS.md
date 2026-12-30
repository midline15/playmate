# PlayMate 프로젝트 진행 상황

최종 확인: 2026-12-30

## 상태 표기

- `[x]` 확인된 완료
- `[/]` 진행 중
- `[!]` 추가 확인 필요
- `[ ]` 미착수
- `[-]` 보류 또는 정책 미결정

상태는 실제 파일과 실행/검증 결과를 기준으로 갱신합니다. 계획 문서에 있다는 이유만으로 기능을 완료 처리하지 않습니다.

## Phase 1. 기획 및 기본 설계

- [x] 서비스 방향과 주요 기능 요구사항을 프로젝트 계획에 기록
- [x] Backend/Frontend 개발 지침 및 기술 스택 제약 기록
- [x] 기본 저장소 구조와 계층 책임을 문서화
- [x] 프로젝트/아키텍처/환경/라이브러리 문서 구성
- [-] 게임 API Provider: IGDB와 RAWG 중 미결정

## Phase 2. Database

- [x] Oracle Database 21c Express Edition 로컬 접속 확인
- [x] `PLAY_MATE` 스키마 접속 확인 (`SELECT USER FROM DUAL`)
- [x] node-oracledb Thin mode에서 pool 생성, connection 획득, query, 종료 확인
- [x] 기존 DDL, seed와 데이터베이스 문서 보존
- [!] 실제 테이블/인덱스/제약조건 수와 invalid object 전체 목록은 이번 진행 기록에서 재검증하지 않음

## Phase 3. 개발 환경과 초기 구성

### Frontend

- [x] React 19.3.1 + Vite 8.4.6 JavaScript 프로젝트 구성
- [x] React Router, TanStack Query, MUI, Emotion 설치
- [x] source directory structure 및 기본 App 구성
- [x] MUI theme 및 app providers 설정
- [x] `frontend/.env`에 `VITE_API_BASE_URL=http://localhost:5000` 설정
- [x] Vite build 및 dev server/module 응답 확인
- [x] `frontend/.env.example`에 로컬 API base URL 예시 기록
- [ ] 실제 인증 및 제품 route/page 구현

### Backend

- [x] Node.js 26.15.1 LTS / npm 11.21.3 개발 환경 확인
- [x] Express, Oracle driver, Socket.IO 및 명시된 Backend dependencies 설치
- [x] ES Modules와 `dev`/`start` scripts 설정
- [x] Express app, error middleware, Zod env 검증, Oracle pool 모듈 구성
- [x] `backend/.env` 구성. 실제 값은 Git에서 제외
- [x] `npm start`와 기본 HTTP 응답 확인
- [x] Oracle pool과 실제 connection이 확인된 뒤 HTTP listener 시작
- [x] Oracle pool 연결 성공 후 listener 시작, 연결 실패 fail-fast 확인
- [!] SIGINT/SIGTERM 종료 handler는 구현했지만 pool 종료 완료 telemetry는 별도 검증 필요
- [x] 공통 success/error envelope를 Backend와 Frontend helper에 반영
- [ ] 인증, 업무 API, Socket.IO 인증/이벤트 구현

### 문서

- [x] stack, library, architecture, directory, API, environment 문서 작성
- [x] 실제 Oracle 연결 확인 결과 기록
- [x] 진행 checklist/log/next task 문서 작성

## Phase 4. Backend 제품 기능

- [x] 공통 API success/error envelope 확정 및 기본 경로 적용
- [x] JWT access/refresh signup/login/rotation/logout 흐름
- [x] Access JWT 인증 middleware 및 Backend role claim 검증
- [x] 사용자 본인 프로필 GET/PATCH API
- [ ] 피드, 게시글, 댓글, 좋아요 API
- [ ] 팔로우 및 친구 API
- [ ] 게임 및 게임별 피드 API
- [ ] 파티 모집/참여 API
- [ ] 메시지/알림/신고 API
- [ ] 이미지 업로드 흐름
- [ ] 게임 Provider 선택 및 연동

## Phase 5. Frontend 제품 기능

- [ ] 제품 route와 공통 layout
- [x] 인증 Context 기반 세션 복구 및 메모리 Access JWT 상태
- [ ] 인증 화면 및 protected route UI
- [ ] 소셜 홈 피드와 게시글 상호작용
- [ ] 프로필, 게임 커뮤니티, 파티, 채팅, 알림, 설정 화면
- [ ] API 계약에 따른 Query 및 mutation 구성

## Phase 6. Realtime

- [ ] Socket.IO JWT 연결 인증
- [ ] 방 참여/전송 권한 검사
- [ ] 메시지 DB 저장 후 broadcast
- [ ] 읽음, typing, 접속 상태 및 실시간 알림

## Phase 7. 통합 검증 및 배포

- [ ] automated test suite 구성
- [ ] Frontend/Backend 제품 API 통합 검증
- [ ] 권한, 트랜잭션, 동시성, upload, Socket 테스트
- [ ] 반응형 및 접근성 검증
- [ ] 배포 환경과 운영 secrets 구성
- [ ] 운영 환경 최종 점검

## 이번 단계에서 확인된 검증

- `frontend`: `npm run build` 성공. Vite dev server가 시작되고 `src/services/api.js` 변환 결과에 Backend base URL이 포함됨.
- `backend`: `npm start` 성공, `GET /`가 기본 JSON 응답 반환.
- Oracle: `PLAY_MATE`로 접속하여 pool에서 `SELECT USER FROM DUAL` 실행 성공. DB version은 Oracle Database 21c Express Edition `21.0.0.0.0`.
- `backend`: 잘못된 DB endpoint로 `npm start`를 실행했을 때 `NJS-503`으로 종료되고 listener가 열리지 않음.
- API: root success envelope와 unknown route 404 error envelope 확인.
- SIGINT로 Backend dev process가 종료됨. pool close 완료 로그는 터미널에서 확인하지 못해 종료 lifecycle을 추가 검증 대상으로 남김.
- 자동화된 application test suite는 아직 없으며 이번 작업에서 실행하지 않음.

## 인증 구현 상태

- JWT lifetimes: Access 900초, Refresh 604800초. Refresh는 회전되며 DB에는 SHA-256 hash만 저장.
- Refresh는 HttpOnly cookie로 전달. Access JWT는 Frontend AuthContext memory에 보관.
- `GET/PATCH /api/users/me`는 Access JWT가 필요하며 사용자 ID는 token에서 가져옴.
- Frontend role 표시 값은 API user object의 `role`. 서버가 항상 인증/인가를 수행하며 `jwt-decode`는 추가하지 않음.
- Auth API 전체 계약은 `docs/api/AUTH_API.md` 참고.
- Frontend auth 화면과 자동화 테스트는 구현하지 않음.
