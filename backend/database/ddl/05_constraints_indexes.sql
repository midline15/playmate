
-- =========================================================
-- PlayMate Database
-- Oracle Database 21c
-- 05. Additional Constraints and Indexes
-- =========================================================


-- =========================================================
-- 1. FOREIGN KEY CONSTRAINTS
-- 추가 외래 키 제약조건
-- =========================================================


-- 1-1. CHAT_ROOM_MEMBERS
-- 마지막으로 읽은 메시지 참조

ALTER TABLE CHAT_ROOM_MEMBERS
ADD CONSTRAINT FK_CHAT_ROOM_MEMBERS_LAST_READ
    FOREIGN KEY (LAST_READ_MESSAGE_ID)
    REFERENCES CHAT_MESSAGES(MESSAGE_ID);


-- =========================================================
-- 2. CHECK CONSTRAINTS
-- 추가 데이터 유효성 검증
-- =========================================================


-- 2-1. PARTY_MEMBERS
-- 탈퇴 시각은 참여 시각보다 빠를 수 없음

ALTER TABLE PARTY_MEMBERS
ADD CONSTRAINT CK_PARTY_MEMBERS_LEFT_AT
    CHECK (
        LEFT_AT IS NULL
        OR LEFT_AT >= JOINED_AT
    );


-- 2-2. CHAT_ROOM_MEMBERS
-- 채팅방 퇴장 시각은 입장 시각보다 빠를 수 없음

ALTER TABLE CHAT_ROOM_MEMBERS
ADD CONSTRAINT CK_CHAT_ROOM_MEMBERS_LEFT_AT
    CHECK (
        LEFT_AT IS NULL
        OR LEFT_AT >= JOINED_AT
    );


-- =========================================================
-- 3. ADDITIONAL INDEXES
-- 기존 파일에 없는 추가 인덱스
-- =========================================================


-- 3-1. GAMES
-- 게임 이름 검색

CREATE INDEX IDX_GAMES_NAME
    ON GAMES(GAME_NAME);


-- 3-2. FRIEND_REQUESTS
-- 내가 보낸 친구 요청 조회

CREATE INDEX IDX_FRIEND_REQUESTS_REQUESTER
    ON FRIEND_REQUESTS(REQUESTER_ID, STATUS);


-- 3-3. CHAT_ROOMS
-- 파티별 채팅방 조회

CREATE INDEX IDX_CHAT_ROOMS_PARTY
    ON CHAT_ROOMS(PARTY_ID);


-- =========================================================
-- END OF 05_CONSTRAINTS_INDEXES.SQL
-- =========================================================
