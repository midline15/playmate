
# Backend 개발 지침

## 1. 기술 환경
- Node.js 최신 LTS
- Express 최신 안정 버전
- JavaScript ES Modules
- Oracle Database 21c
- node-oracledb
- Socket.IO
- JWT, bcrypt
- Multer, Zod
- dotenv
- Cloudinary

## 2. 아키텍처

기본 구조:

Routes → Controllers → Services → Repositories → Database

- Routes: URL 및 HTTP 메서드, 미들웨어 연결
- Controllers: 요청값 처리, Service 호출, 응답 반환
- Services: 비즈니스 로직 및 트랜잭션 처리
- Repositories: SQL 및 데이터베이스 접근
- Middlewares: 인증, 권한, 오류 처리
- Integrations: 외부 API 연동

각 계층의 책임을 혼합하지 않는다.

## 3. Express 개발
- async/await 사용
- ES Modules import/export 사용
- Controller는 얇게 유지
- 비즈니스 로직은 Service에서 처리
- SQL은 Repository에서 처리
- 공통 오류 처리 미들웨어 사용
- 요청 데이터는 Zod로 검증
- 적절한 HTTP 상태 코드 반환
- 일관된 JSON 응답 구조 유지
- 민감한 오류 정보는 클라이언트에 노출하지 않는다.

## 4. Oracle 및 node-oracledb
- Oracle Database 21c 문법 사용
- MySQL 전용 문법 사용 금지
- Bind Variable 필수 사용
- 사용자 입력값을 SQL 문자열에 직접 삽입하지 않는다.
- Connection Pool 사용
- Connection은 사용 후 반드시 반환
- 트랜잭션은 명시적으로 commit/rollback
- 오류 발생 시 rollback
- finally에서 Connection 반환
- 다중 SQL 작업은 트랜잭션 범위를 명확히 관리
- SQL은 Repository에서 관리

데이터 타입:
- ID: NUMBER(19)
- 문자열: VARCHAR2
- 긴 텍스트: CLOB
- 날짜: TIMESTAMP
- Boolean: NUMBER(1) + CHECK
- 자동 증가: IDENTITY 또는 SEQUENCE

## 5. 환경변수
- dotenv로 .env 로드
- 환경변수는 서버 시작 시 초기화
- DB, JWT, 외부 API 및 Cloudinary 인증 정보는 환경변수 사용
- .env Git 업로드 금지
- .env.example 제공
- 필수 환경변수 누락 시 서버 시작 중단
- 민감 정보 로그 출력 금지

## 6. 인증 및 보안
- JWT Access Token / Refresh Token 사용
- 비밀번호 bcrypt 해싱
- Refresh Token은 HttpOnly Cookie 사용
- Refresh Token 저장 시 안전한 방식으로 관리
- 인증 미들웨어에서 토큰 검증
- 권한 검증은 서버에서 수행
- 관리자 API는 관리자 권한 확인 필수
- CORS 허용 Origin 제한
- Helmet 및 Rate Limit 적용
- SQL Injection, XSS, CSRF 방어
- 요청 데이터 검증
- 비밀번호 및 인증 정보 응답 금지

## 7. Socket.IO
- 연결 시 JWT 인증
- 사용자별 Socket 연결 관리
- 채팅방 참여 권한 확인
- 서버에서 인증된 사용자 ID를 발신자로 사용
- 클라이언트가 전달한 senderId 신뢰 금지
- 메시지는 DB 저장 성공 후 전송
- 채팅방 권한을 매 요청마다 검증
- 연결 해제 시 접속 상태 갱신
- 읽음 및 타이핑 이벤트 처리
- 다중 서버 확장 시 Redis Adapter 고려

## 8. 게임 API
- IGDB 또는 RAWG 연동
- API Key는 서버에서만 관리
- integrations/games에서 외부 API 관리
- 외부 API 응답은 내부 데이터 구조로 변환
- DB 우선 조회 후 외부 API 조회
- 캐싱 적용 고려
- 외부 API 오류 및 요청 제한 처리
- Controller나 Repository에서 외부 API를 직접 호출하지 않는다.

## 9. Cloudinary 이미지
- Multer로 업로드 처리
- 파일 크기 및 MIME 타입 검증
- Cloudinary 인증 정보는 환경변수 사용
- DB에 image URL과 Public ID 저장
- DB 저장 실패 시 업로드 이미지 보상 삭제
- 기존 이미지는 DB 변경 성공 후 삭제
- 이미지 삭제는 Public ID 기준
- 업로드 파일을 무조건 신뢰하지 않는다.

## 10. 데이터 및 동시성
- FK 및 UNIQUE 제약조건 활용
- 중복 요청 방지
- 트랜잭션이 필요한 작업은 하나의 트랜잭션으로 처리
- 파티 모집 인원 초과 방지
- 친구 요청 및 채팅방 중복 생성 방지
- 동시 요청이 발생할 수 있는 데이터는 DB 잠금 및 제약조건 고려
- 삭제 및 상태 변경 시 관련 데이터 정합성 확인

## 11. 코드 관리
- 기존 프로젝트 구조와 코딩 스타일 유지
- 불필요한 라이브러리 추가 금지
- SQL과 비즈니스 로직 분리
- 공통 기능은 재사용
- 변수와 함수 이름은 역할이 명확하도록 작성
- 에러 처리를 누락하지 않는다.
- 임의로 API 명세나 DB 컬럼을 만들지 않는다.
- 기존 코드 확인 후 최소한으로 수정

## 12. 작업 시 주의사항
- 실제 Oracle 테이블 및 컬럼 확인 후 SQL 작성
- 기존 API 요청 및 응답 구조 확인
- 공식 문서 기준으로 라이브러리 사용
- DB 연결과 트랜잭션 흐름 확인
- 오류 원인을 로그와 실행 결과로 분석
- 요청하지 않은 기능 추가 금지
- 수정한 파일과 변경 이유 설명
- 실행 가능한 완성된 코드 제공
- 불확실한 내용은 추측으로 단정하지 않는다.
