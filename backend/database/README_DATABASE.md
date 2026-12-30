
# PlayMate Database Documentation

## 1. Database Overview

PlayMate는 게임 기반 SNS 및 게임 친구 찾기 플랫폼입니다.

사용자, 프로필, 게임 취향, 팔로우, 친구 관계, 게시글, 댓글, 좋아요, 해시태그, 파티 모집, 채팅, 알림 및 신고 기능을 지원하기 위해 Oracle Database 21c를 사용합니다.

PlayMate는 SNS를 중심으로 사용자 간 소셜 활동을 제공하며, 게임 정보는 사용자 간 공통 관심사와 파티 모집을 연결하는 역할을 합니다.

### Database Information

| 항목 | 내용 |
|---|---|
| Database | Oracle Database 21c |
| Schema | PLAY_MATE |
| Database Driver | node-oracledb |
| Primary Key | NUMBER(19) |
| String | VARCHAR2 |
| Long Text | CLOB |
| Date / Time | TIMESTAMP |
| Boolean | NUMBER(1) + CHECK |
| Auto Increment | IDENTITY 또는 SEQUENCE |
| Naming Convention | UPPER_SNAKE_CASE |

---

## 2. Directory Structure

```text
backend/
└── database/
    ├── README_DATABASE.md
    │
    ├── ddl/
    │   ├── 01_core_tables.sql
    │   ├── 02_party_tables.sql
    │   ├── 03_chat_tables.sql
    │   ├── 04_notification_report_tables.sql
    │   └── 05_constraints_indexes.sql
    │
    └── seed/
        └── 01_initial_data.sql
```

### 2-1. DDL

테이블, 제약조건, 인덱스를 생성하는 SQL 파일입니다.

| 파일명 | 설명 |
|---|---|
| 01_core_tables.sql | 사용자, 게임, 소셜 및 게시글 핵심 테이블 |
| 02_party_tables.sql | 파티 모집 및 참여 관리 테이블 |
| 03_chat_tables.sql | 채팅방 및 메시지 관리 테이블 |
| 04_notification_report_tables.sql | 알림 및 신고 관리 테이블 |
| 05_constraints_indexes.sql | 추가 제약조건 및 인덱스 |

### 2-2. Seed

서비스에서 기본적으로 사용할 초기 데이터를 등록하는 SQL 파일입니다.

| 파일명 | 설명 |
|---|---|
| 01_initial_data.sql | 기본 해시태그 데이터 등록 |

---

## 3. Table Overview

총 25개의 테이블로 구성됩니다.

### 3-1. User Tables

| Table | Description |
|---|---|
| USERS | 사용자 계정 및 인증 정보 |
| USER_PROFILES | 사용자 프로필 정보 |
| REFRESH_TOKENS | Refresh Token 저장 및 관리 |
| USER_SETTINGS | 사용자 환경설정 |

### 3-2. Game Tables

| Table | Description |
|---|---|
| GAMES | 게임 기본 정보 |
| USER_GAMES | 사용자가 등록한 게임 및 게임 취향 |

### 3-3. Social Tables

| Table | Description |
|---|---|
| FOLLOWS | 사용자 팔로우 관계 |
| FRIEND_REQUESTS | 친구 요청 |
| FRIENDSHIPS | 수락된 친구 관계 |
| USER_BLOCKS | 사용자 차단 관계 |

### 3-4. Post Tables

| Table | Description |
|---|---|
| POSTS | 게시글 |
| POST_IMAGES | 게시글 이미지 |
| COMMENTS | 댓글 및 대댓글 |
| POST_LIKES | 게시글 좋아요 |
| COMMENT_LIKES | 댓글 좋아요 |
| HASHTAGS | 해시태그 |
| POST_HASHTAGS | 게시글과 해시태그 연결 |

### 3-5. Party Tables

| Table | Description |
|---|---|
| PARTIES | 파티 모집 정보 |
| PARTY_APPLICATIONS | 파티 참가 신청 |
| PARTY_MEMBERS | 파티 참여자 |

### 3-6. Chat Tables

| Table | Description |
|---|---|
| CHAT_ROOMS | 채팅방 |
| CHAT_ROOM_MEMBERS | 채팅방 참여자 및 읽음 상태 |
| CHAT_MESSAGES | 채팅 메시지 |

### 3-7. Notification and Report Tables

| Table | Description |
|---|---|
| NOTIFICATIONS | 사용자 알림 |
| REPORTS | 사용자 및 콘텐츠 신고 |

---

## 4. Database Relationship Overview

### 4-1. User Relationships

- USERS와 USER_PROFILES는 1:1 관계입니다.
- USERS와 USER_SETTINGS는 1:1 관계입니다.
- USERS와 REFRESH_TOKENS는 1:N 관계입니다.
- USERS는 FOLLOWS를 통해 다른 사용자를 팔로우합니다.
- FRIEND_REQUESTS는 친구 요청 상태를 관리합니다.
- FRIENDSHIPS는 수락된 친구 관계를 관리합니다.
- USER_BLOCKS는 사용자 차단 관계를 관리합니다.

### 4-2. Game Relationships

- GAMES는 서비스에서 제공하는 게임 정보를 관리합니다.
- USER_GAMES는 사용자와 게임의 N:M 관계를 관리합니다.
- 한 사용자는 여러 게임을 등록할 수 있습니다.
- 하나의 게임은 여러 사용자가 등록할 수 있습니다.
- PARTIES는 모집 대상 게임을 참조합니다.

### 4-3. Post Relationships

- USERS는 여러 POSTS를 작성할 수 있습니다.
- POSTS는 여러 POST_IMAGES를 가질 수 있습니다.
- POSTS는 여러 COMMENTS를 가질 수 있습니다.
- COMMENTS는 부모 댓글을 참조하여 대댓글을 구성할 수 있습니다.
- POSTS와 HASHTAGS는 POST_HASHTAGS를 통해 연결됩니다.
- POST_LIKES와 COMMENT_LIKES는 좋아요 관계를 관리합니다.

### 4-4. Party Relationships

- POSTS와 PARTIES는 1:1 관계입니다.
- PARTIES는 GAMES를 참조합니다.
- PARTY_APPLICATIONS는 파티 참가 신청을 관리합니다.
- PARTY_MEMBERS는 실제 파티 참여자를 관리합니다.
- 파티장은 PARTY_MEMBERS에서 LEADER 역할로 관리합니다.
- 파티 참여 인원은 파티장을 포함합니다.

### 4-5. Chat Relationships

- CHAT_ROOMS는 여러 CHAT_ROOM_MEMBERS를 가집니다.
- CHAT_ROOMS는 여러 CHAT_MESSAGES를 가집니다.
- CHAT_ROOM_MEMBERS는 사용자별 채팅방 참여 및 읽음 상태를 관리합니다.
- CHAT_MESSAGES는 발신자와 채팅방을 참조합니다.
- CHAT_ROOM_MEMBERS의 LAST_READ_MESSAGE_ID는 마지막으로 읽은 메시지를 참조합니다.

### 4-6. Notification and Report Relationships

- NOTIFICATIONS는 알림을 받는 사용자와 알림 발생자를 참조합니다.
- REPORTS는 신고자와 처리 관리자를 참조합니다.
- 신고 대상은 TARGET_TYPE과 TARGET_ID로 구분합니다.

---

## 5. SQL Execution Order

SQL 파일은 다음 순서대로 실행합니다.

| Order | File | Description |
|---|---|---|
| 1 | 01_core_tables.sql | 핵심 테이블 생성 |
| 2 | 02_party_tables.sql | 파티 테이블 생성 |
| 3 | 03_chat_tables.sql | 채팅 테이블 생성 |
| 4 | 04_notification_report_tables.sql | 알림 및 신고 테이블 생성 |
| 5 | 05_constraints_indexes.sql | 추가 제약조건 및 인덱스 생성 |
| 6 | 01_initial_data.sql | 초기 데이터 등록 |

### Execution Notes

1. Oracle Database 21c 실행 상태를 확인합니다.
2. PLAY_MATE 사용자로 접속합니다.
3. 올바른 PDB(XEPDB1)에 접속했는지 확인합니다.
4. DDL 폴더의 SQL 파일을 순서대로 실행합니다.
5. 모든 테이블과 제약조건이 정상적으로 생성되었는지 확인합니다.
6. Seed 폴더의 초기 데이터 SQL을 실행합니다.
7. 테이블, 인덱스 및 제약조건 상태를 최종 확인합니다.

주의사항:

- 기존 테이블이 존재하는 환경에서 무작정 재실행하지 않습니다.
- DDL 실행 중 오류가 발생하면 이후 파일 실행 전에 원인을 확인합니다.
- FK가 참조하는 테이블이 먼저 생성되어 있어야 합니다.
- 05_constraints_indexes.sql은 앞선 DDL 실행이 완료된 후 실행합니다.
- 01_initial_data.sql은 기본 해시태그를 등록합니다.
- SYSTEM 계정이 아닌 PLAY_MATE 전용 스키마에서 실행합니다.

---

## 6. Important Database Rules

### 6-1. ID Rules

- 기본 ID는 NUMBER(19)를 사용합니다.
- 자동 증가 ID는 IDENTITY 또는 SEQUENCE를 사용합니다.
- 외부 API ID와 내부 DB ID를 구분합니다.
- 기본키는 테이블별 고유 식별자로 사용합니다.

### 6-2. Naming Rules

- 테이블명과 컬럼명은 대문자 SNAKE_CASE를 사용합니다.
- PK는 식별 가능한 이름에 _ID를 붙입니다.
- FK는 참조 대상의 식별 컬럼명을 사용합니다.
- 제약조건 및 인덱스는 IDX_, PK_, FK_, CK_, UK_ 등의 접두사를 사용합니다.

### 6-3. Data Integrity

- 모든 테이블에 Primary Key를 설정합니다.
- 테이블 관계에 Foreign Key를 적용합니다.
- 중복 데이터 방지를 위해 UNIQUE를 적용합니다.
- 상태값 및 Boolean 값에 CHECK를 적용합니다.
- 필수 데이터에 NOT NULL을 적용합니다.
- 관계형 데이터의 무결성은 DB 제약조건으로 보장합니다.
- 여러 테이블에 걸친 비즈니스 규칙은 Service 계층에서 검증합니다.

### 6-4. Index Rules

검색 및 조회 성능을 위해 다음 항목에 인덱스를 적용합니다.

- 사용자 및 게임 검색
- 게시글 및 댓글 조회
- 친구 요청 및 관계 조회
- 파티 모집 및 참여 정보 조회
- 채팅방 및 메시지 조회
- 알림 및 신고 상태 조회

불필요한 인덱스 중복을 방지하고 실제 조회 패턴에 따라 인덱스를 관리합니다.

### 6-5. SQL Security

- SQL Injection 방지를 위해 Bind Variable을 사용합니다.
- 사용자 입력값을 SQL 문자열에 직접 연결하지 않습니다.
- 비밀번호는 평문으로 저장하지 않고 bcrypt로 해싱합니다.
- Refresh Token은 안전하게 저장하고 관리합니다.
- 민감한 인증 정보는 환경변수로 관리합니다.

### 6-6. Transaction Management

여러 테이블을 함께 변경하는 작업은 하나의 트랜잭션으로 처리합니다.

주요 트랜잭션 대상:

- 회원가입 및 사용자 기본 데이터 생성
- 친구 요청 수락 및 친구 관계 생성
- 파티 생성 및 파티장 등록
- 파티 참가 승인 및 참여 인원 변경
- 게시글 및 해시태그 연결
- 게시글 및 이미지 메타데이터 저장
- 채팅 메시지 저장

트랜잭션 처리 규칙:

1. Connection 획득
2. 필요한 SQL 실행
3. 모든 작업 성공 시 COMMIT
4. 오류 발생 시 ROLLBACK
5. finally에서 Connection 반환

---

## 7. Business Logic Considerations

일부 비즈니스 규칙은 데이터베이스 제약조건만으로 완전히 검증할 수 없으므로 Backend Service 계층에서 처리합니다.

### 7-1. Friend

- 팔로우는 단방향 관계로 관리합니다.
- 친구 관계는 요청 및 수락 절차를 통해 생성합니다.
- 친구 요청 상태를 검증한 후 친구 관계를 생성합니다.
- 이미 친구인 사용자와 차단한 사용자는 친구 추천 및 요청 대상에서 제외합니다.
- 중복 친구 요청 및 관계 생성은 방지해야 합니다.

### 7-2. Party

- 파티 생성 시 파티장을 PARTY_MEMBERS에 LEADER로 등록합니다.
- CURRENT_MEMBERS는 파티장을 포함합니다.
- 참가 승인 시 정원과 모집 상태를 확인합니다.
- 동시 신청 및 승인 처리는 트랜잭션과 SELECT FOR UPDATE를 활용합니다.
- 파티 정원 초과를 방지합니다.
- POSTS.POST_TYPE과 PARTIES의 연결은 Service에서 검증합니다.

### 7-3. Chat

- 채팅방 접근 권한은 서버에서 검증합니다.
- 메시지는 DB 저장 성공 후 Socket.IO로 전송합니다.
- 메시지 발신자는 인증된 사용자 정보를 사용합니다.
- 클라이언트에서 전달한 senderId를 신뢰하지 않습니다.
- LAST_READ_MESSAGE_ID가 같은 채팅방의 메시지를 가리키는지 Service에서 검증합니다.
- 1:1 채팅방 중복 생성 방지 로직을 Backend에서 처리합니다.

### 7-4. Notification

- 알림은 대상 사용자 기준으로 저장합니다.
- 알림 읽음 처리는 IS_READ와 READ_AT을 갱신합니다.
- 실시간 알림은 Socket.IO를 통해 전달합니다.
- 알림 생성 대상과 권한은 Backend에서 검증합니다.

### 7-5. Report

- 신고 대상과 신고자는 서버에서 검증합니다.
- 신고 상태 변경 및 관리자 권한은 Backend에서 확인합니다.
- 관리자 처리 정보는 PROCESSED_BY와 PROCESSED_AT에 기록합니다.
- 신고 처리 이력은 필요한 경우 별도 구조로 확장할 수 있습니다.

---

## 8. Backend Integration

Backend는 다음 계층 구조를 사용합니다.

```text
Routes
  ↓
Controllers
  ↓
Services
  ↓
Repositories
  ↓
Oracle Database
```

### Layer Responsibilities

| Layer | Responsibility |
|---|---|
| Routes | URL 및 HTTP 메서드 정의 |
| Controllers | 요청 및 응답 처리 |
| Services | 비즈니스 로직 및 트랜잭션 |
| Repositories | SQL 실행 및 데이터 접근 |
| Database | 데이터 저장 및 무결성 관리 |

### Database Connection

- node-oracledb Connection Pool을 사용합니다.
- Connection을 필요한 시점에 획득하고 사용 후 반환합니다.
- SQL 실행 시 Bind Variable을 사용합니다.
- 트랜잭션은 명시적으로 COMMIT 및 ROLLBACK 처리합니다.
- finally에서 Connection을 반환하여 Connection 누수를 방지합니다.
- SQL은 Repository 계층에서 관리합니다.

---

## 9. External Game API

PlayMate는 IGDB 또는 RAWG API를 통해 게임 정보를 가져올 예정입니다.

현재 외부 게임 API Provider는 확정되지 않았습니다.

### Integration Rules

- 외부 API Key는 Backend에서만 관리합니다.
- 외부 API 응답을 내부 GAMES 구조에 맞게 변환합니다.
- 외부 게임 ID와 내부 GAME_ID를 구분합니다.
- 게임 정보는 내부 DB를 우선 조회합니다.
- API 응답 캐싱을 고려합니다.
- Provider 변경 시 Service 계층의 수정이 최소화되도록 구성합니다.

### Planned Provider Structure

```text
backend/
└── integrations/
    └── games/
        ├── game.provider.js
        ├── igdb.provider.js
        └── rawg.provider.js
```

실제 Provider 파일 구성은 외부 API 선택 후 확정합니다.

---

## 10. Security Considerations

### 10-1. Authentication

- JWT Access Token과 Refresh Token을 분리합니다.
- Access Token은 인증 및 권한 검증에 사용합니다.
- Refresh Token은 HttpOnly Cookie를 통해 관리합니다.
- Refresh Token은 DB에 안전하게 저장합니다.
- 비밀번호는 bcrypt로 해싱합니다.

### 10-2. Authorization

- 사용자 인증 및 권한 검증은 Backend에서 처리합니다.
- 채팅방 참여 여부를 서버에서 검증합니다.
- 파티장 및 관리자 권한을 서버에서 검증합니다.
- 클라이언트에서 전달한 사용자 ID나 권한 정보를 신뢰하지 않습니다.

### 10-3. Data Protection

- SQL Injection 방지를 위해 Bind Variable을 사용합니다.
- XSS 및 CSRF 공격에 대비합니다.
- CORS 허용 도메인을 제한합니다.
- Helmet 및 Rate Limit을 적용합니다.
- DB 비밀번호, JWT Secret, 외부 API Key는 환경변수로 관리합니다.
- .env 파일은 Git에 업로드하지 않습니다.

---

## 11. Database Verification

Oracle Database 21c의 PLAY_MATE 스키마에서 전체 DDL 및 Seed 실행 후 최종 검증을 완료했습니다.

### 11-1. Final Verification Result

| 검증 항목 | 결과 |
|---|---:|
| Total Tables | 25 |
| Total Indexes | 82 |
| CHECK Constraints | 162 |
| Primary Keys | 25 |
| Foreign Keys | 40 |
| UNIQUE Constraints | 16 |
| Total Constraints | 243 |
| Valid Indexes | 82 |
| Invalid Indexes | 0 |
| Enabled Constraints | 243 |
| Disabled Constraints | 0 |
| Invalid DB Objects | 0 |
| Initial Hashtags | 6 |

### 11-2. Initial Hashtags

초기 데이터로 다음 6개의 해시태그를 등록했습니다.

| HASHTAG_ID | TAG_NAME |
|---:|---|
| 1 | 게임추천 |
| 2 | PlayMate |
| 3 | 게임친구 |
| 4 | 게임일상 |
| 5 | 파티모집 |
| 6 | 게임공략 |

해시태그의 # 기호는 DB에 저장하지 않고 화면에서 표시할 때 붙이는 방식으로 관리합니다.

### 11-3. Verification Status

- 전체 테이블 25개 정상 생성
- 전체 인덱스 82개 VALID
- 전체 제약조건 243개 ENABLED
- 무효 인덱스 없음
- 비활성 제약조건 없음
- 무효 DB 객체 없음
- 초기 해시태그 6개 등록 완료

**Database Schema Construction: COMPLETED**

---

## 12. Future Improvements

향후 서비스 확장에 따라 다음 항목을 검토합니다.

- 게임 API 데이터 동기화 및 캐싱
- 채팅 메시지 첨부파일 전용 테이블
- 알림 읽음 처리 최적화
- 신고 이력 및 관리자 처리 기록 확장
- 데이터 삭제 및 보관 정책
- 채팅방 중복 생성 방지
- 대용량 게시글 및 채팅 데이터 인덱스 최적화
- 통계 및 사용자 활동 데이터 관리
- 사용자 게임 취향 기반 친구 추천 및 매칭 기능

---

## 13. Notes

- 본 문서는 PlayMate 데이터베이스 설계 및 운영 기준 문서입니다.
- 실제 DB 구조 변경 시 DDL과 본 문서를 함께 수정합니다.
- 테이블 및 컬럼 변경은 Backend Repository와 Service 구현에도 반영해야 합니다.
- DB 비밀번호, JWT Secret, 외부 API Key 등 민감한 정보는 문서에 기록하지 않습니다.
- 새로운 제약조건 및 인덱스를 추가할 경우 기존 객체와의 중복 여부를 확인합니다.
- Oracle Database 21c 문법을 기준으로 SQL을 작성합니다.

---

**PlayMate Database Documentation**
