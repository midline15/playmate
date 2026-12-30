-- =========================================================
-- PlayMate Database
-- Oracle Database 21c
-- 01. Initial Data
-- =========================================================

-- =========================================================
-- 1. HASHTAGS
-- 기본 시스템 해시태그 등록
-- =========================================================

MERGE INTO HASHTAGS TARGET
USING (
    SELECT '게임친구' AS TAG_NAME FROM DUAL
    UNION ALL
    SELECT '파티모집' AS TAG_NAME FROM DUAL
    UNION ALL
    SELECT '게임추천' AS TAG_NAME FROM DUAL
    UNION ALL
    SELECT '게임일상' AS TAG_NAME FROM DUAL
    UNION ALL
    SELECT '게임공략' AS TAG_NAME FROM DUAL
    UNION ALL
    SELECT 'PlayMate' AS TAG_NAME FROM DUAL
) SOURCE
ON (TARGET.TAG_NAME = SOURCE.TAG_NAME)

WHEN NOT MATCHED THEN
    INSERT (
        TAG_NAME
    )
    VALUES (
        SOURCE.TAG_NAME
    );


-- =========================================================
-- END OF 01_initial_data.sql
-- =========================================================