/* ============================================================
   PlayMate Database
   File: 00_verify_core_tables.sql
   Description: 핵심 테이블 및 인덱스 생성 확인
   ============================================================ */


/* 1. 테이블 개수 확인 */

SELECT
    COUNT(*) AS TABLE_COUNT
FROM USER_TABLES;


/* 2. 테이블 목록 확인 */

SELECT
    TABLE_NAME
FROM USER_TABLES
ORDER BY TABLE_NAME;


/* 3. 인덱스 개수 확인 */

SELECT
    COUNT(*) AS INDEX_COUNT
FROM USER_INDEXES;


/* 4. 인덱스 목록 및 상태 확인 */

SELECT
    INDEX_NAME,
    TABLE_NAME,
    UNIQUENESS,
    STATUS
FROM USER_INDEXES
ORDER BY TABLE_NAME, INDEX_NAME;


/* 5. 제약조건 종류별 개수 확인 */

SELECT
    CONSTRAINT_TYPE,
    COUNT(*) AS CONSTRAINT_COUNT
FROM USER_CONSTRAINTS
GROUP BY CONSTRAINT_TYPE
ORDER BY CONSTRAINT_TYPE;


/* ============================================================
   End of Script
   ============================================================ */