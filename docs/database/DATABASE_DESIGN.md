# Database 설계 안내

## 기준 문서와 스키마

PlayMate 데이터베이스는 Oracle Database 21c와 `PLAY_MATE` 스키마를 대상으로 합니다. 기존 구조를 바꾸거나 다시 생성하지 않습니다. 현재 상세 설계와 실행 규칙의 기준 문서는 [backend/database/README_DATABASE.md](../../backend/database/README_DATABASE.md)입니다.

기존 DDL과 seed 위치:

| 파일 | 목적 |
|---|---|
| [`01_core_tables.sql`](../../backend/database/ddl/01_core_tables.sql) | 핵심 사용자, 게임, 소셜, 게시글 구조 |
| [`02_party_tables.sql`](../../backend/database/ddl/02_party_tables.sql) | 파티 모집 및 참여 구조 |
| [`03_chat_tables.sql`](../../backend/database/ddl/03_chat_tables.sql) | 채팅방 및 메시지 구조 |
| [`04_notification_report_tables.sql`](../../backend/database/ddl/04_notification_report_tables.sql) | 알림 및 신고 구조 |
| [`05_constraints_indexes.sql`](../../backend/database/ddl/05_constraints_indexes.sql) | 추가 제약조건과 인덱스 |
| [`01_initial_data.sql`](../../backend/database/seed/01_initial_data.sql) | 기본 seed 데이터 |
| [`00_verify_core_tables.sql`](../../backend/database/ddl/00_verify_core_tables.sql) | 핵심 테이블 검증 SQL |

동일 폴더의 `.md` 파일들은 SQL 내용을 설명하는 보조 문서입니다. SQL 파일과 보조 문서를 변경할 때는 기존 스키마를 먼저 확인하고 사용자의 작업 범위와 승인된 정책을 따릅니다.

## 확인된 데이터 규칙

- ID는 `NUMBER(19)`, 문자열은 `VARCHAR2`, 긴 텍스트는 `CLOB`, 날짜/시간은 `TIMESTAMP`를 사용합니다.
- Boolean 형태의 값은 `NUMBER(1)`과 `CHECK` 제약조건으로 표현합니다.
- ID 자동 생성은 기존 DDL에 정의된 `IDENTITY` 또는 `SEQUENCE` 방식을 따릅니다.
- 테이블과 컬럼 이름은 대문자 `SNAKE_CASE`입니다.
- 동적 SQL 값은 Bind Variable로 전달하고 Oracle `OFFSET ... FETCH` 페이징을 사용합니다.
- Connection Pool을 사용하고 획득한 connection은 오류 시 rollback, 모든 경우 finally에서 반환합니다.
- 여러 테이블 변경은 명시적인 transaction 경계와 동시성 제어를 둡니다.

## 구조 원칙

```text
Routes → Controllers → Services → Repositories → Oracle Database
```

Repository가 SQL과 DB 접근을 담당합니다. 서비스 정책을 Repository나 Controller에 넣지 않습니다. 팔로우/친구, 게시글/파티, 파티 정원 같은 관계는 승인된 스키마와 제품 정책을 따르며 임의로 통합하거나 새 규칙을 추가하지 않습니다.

## 연결 상태

`backend/src/config/database.js`에는 `oracledb` pool 생성과 종료 코드가 있습니다. 서버는 pool에서 connection을 획득해 DB 접속을 확인한 뒤 HTTP listener를 시작합니다. 접속정보는 `backend/.env`에서 설정하며, 해당 파일은 Git에 포함하지 않습니다.

### 로컬 연결 확인 (2026-12-30)

- `backend/.env`의 로컬 설정을 사용해 node-oracledb Thin mode로 연결했습니다.
- 실제 코드 경로인 `initializeDatabasePool()`로 pool을 만들고 connection을 획득했습니다.
- `SELECT USER FROM DUAL` 결과는 `PLAY_MATE`였습니다.
- Oracle version 조회 결과는 Oracle Database 21c Express Edition (`21.0.0.0.0`)이었습니다.
- 확인 후 connection과 pool을 닫았습니다. 비밀번호와 JWT secret은 이 문서에 기록하지 않습니다.

이 검증은 현재 `.env`에 설정된 로컬 Oracle 인스턴스에 한정됩니다. 서버 startup 경로에서도 pool initializer가 호출되며, DB 연결에 실패하면 HTTP listener가 열리지 않는 것을 확인했습니다.
