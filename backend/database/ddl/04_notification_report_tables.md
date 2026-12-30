## **설계 설명**

### **1. NOTIFICATIONS — 사용자 알림**

사용자에게 발생한 소셜 활동과 서비스 알림을 저장하는 테이블이야.

| 컬럼                | 역할           |
| ----------------- | ------------ |
| USER_ID           | 알림을 받는 사용자   |
| ACTOR_ID          | 알림을 발생시킨 사용자 |
| NOTIFICATION_TYPE | 알림 종류        |
| TARGET_TYPE       | 알림 대상 종류     |
| TARGET_ID         | 알림 대상 ID     |
| IS_READ           | 읽음 여부        |
| READ_AT           | 알림을 읽은 시각    |

**알림 종류**

| 값                 | 설명       |
| ----------------- | -------- |
| FOLLOW            | 새로운 팔로우  |
| FRIEND_REQUEST    | 친구 요청    |
| FRIEND_ACCEPT     | 친구 요청 수락 |
| POST_LIKE         | 게시글 좋아요  |
| COMMENT           | 댓글 작성    |
| COMMENT_LIKE      | 댓글 좋아요   |
| PARTY_APPLICATION | 파티 참가 신청 |
| PARTY_APPROVED    | 파티 참가 승인 |
| PARTY_REJECTED    | 파티 참가 거절 |
| PARTY_CANCELED    | 파티 참가 취소 |
| SYSTEM            | 시스템 알림   |

`ACTOR_ID`는 시스템에서 발생한 알림이라면 NULL로 저장할 수 있어.

### **2. REPORTS — 신고 정보**

사용자가 부적절한 사용자나 콘텐츠를 신고하면 기록하는 테이블이야.

| 컬럼              | 역할        |
| --------------- | --------- |
| REPORTER_ID     | 신고한 사용자   |
| TARGET_TYPE     | 신고 대상 종류  |
| TARGET_ID       | 신고 대상 ID  |
| REASON          | 신고 사유     |
| DESCRIPTION     | 상세 신고 내용  |
| STATUS          | 신고 처리 상태  |
| PROCESSED_BY    | 처리한 관리자   |
| PROCESSED_AT    | 처리 시각     |
| PROCESSING_NOTE | 관리자 처리 메모 |

**신고 대상**

- `USER`: 사용자 신고
- `POST`: 게시글 신고
- `COMMENT`: 댓글 신고

**신고 처리 상태**

- `PENDING`: 처리 대기
- `REVIEWED`: 검토 중
- `RESOLVED`: 처리 완료
- `REJECTED`: 신고 반려

### **3. 인덱스 설계**

- `IDX_NOTIFICATIONS_USER`: 사용자별 알림 조회 및 읽음 여부 필터링
- `IDX_NOTIFICATIONS_TARGET`: 특정 게시글이나 댓글에 연결된 알림 조회
- `IDX_REPORTS_STATUS`: 관리자 신고 처리 목록 조회
- `IDX_REPORTS_REPORTER`: 사용자가 제출한 신고 내역 조회
- `IDX_REPORTS_TARGET`: 특정 대상에 접수된 신고 조회

### **4. 구현 시 주의사항**

**① TARGET_TYPE과 TARGET_ID**

Oracle 외래 키는 여러 테이블을 선택적으로 참조하는 다형성 관계를 직접 지원하지 않아.

따라서 `TARGET_TYPE`과 `TARGET_ID` 조합은 Service에서 실제 대상 데이터가 존재하는지 확인해야 해.

**② 알림 읽음 처리**

알림을 읽으면 다음과 같이 갱신하면 돼.

```sql
UPDATE NOTIFICATIONS
SET
    IS_READ = 1,
    READ_AT = SYSTIMESTAMP
WHERE NOTIFICATION_ID = :notificationId
  AND USER_ID = :userId;
```

**③ 관리자 권한 확인**

신고 처리 시 `PROCESSED_BY`에 관리자의 ID를 기록해야 해. 단, 관리자 권한은 반드시 서버에서 확인해야 해.

**④ 실시간 알림**

알림 데이터는 DB에 먼저 저장하고, 저장 성공 후 Socket.IO로 사용자에게 전달하는 방식으로 구현하면 돼.