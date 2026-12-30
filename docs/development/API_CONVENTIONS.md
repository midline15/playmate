# API 작성 규칙

제품 API는 공통 response envelope와 error handling을 사용합니다. 인증과 내 프로필 endpoint의 구체적인 계약은 [인증 API 문서](../api/AUTH_API.md)에 기록합니다.

## 공통 응답 계약

성공한 JSON 응답은 `data`를 포함합니다.

```json
{
  "data": {
    "example": "resource"
  }
}
```

오류 응답은 `error.code`와 `error.message`를 포함합니다.

```json
{
  "error": {
    "code": "ROUTE_NOT_FOUND",
    "message": "Route not found"
  }
}
```

- 삭제 등 body가 없는 정상 응답은 HTTP `204`를 사용하며 Frontend helper는 `null`을 반환합니다.
- 4xx 오류는 구체적인 code/message를 반환합니다.
- 5xx 오류는 내부 exception, SQL, stack trace를 노출하지 않고 `INTERNAL_SERVER_ERROR`와 일반 메시지를 반환합니다.
- Pagination 및 validation detail field는 실제 endpoint 설계에서 필요한 schema를 정하고 문서화합니다. 지금 임의로 공통 필드를 추가하지 않습니다.

## Frontend 요청

- 기본 Fetch API만 사용합니다. 공통 요청 처리는 `frontend/src/services/api.js`에 둡니다.
- domain별 요청 함수는 별도 service 파일에 둡니다.
- 인증 요청은 공통 helper의 `credentials: 'include'` 정책을 유지합니다.
- JSON body는 helper에서 직렬화하고, FormData는 그대로 전달합니다. FormData에 `Content-Type`을 직접 넣지 않습니다.
- 성공 JSON에는 `data` envelope를 사용합니다. `204`는 body 없이 `null`입니다.
- Backend error envelope를 `ApiError` (`status`, `code`, `message`)로 전달합니다. network 오류는 fetch rejection으로 전달됩니다.
- server state는 TanStack Query로 처리합니다. mutation 이후 관련 query cache를 갱신합니다.

## Backend 요청 흐름

```text
Route → Controller → Service → Repository → Oracle
```

1. Route에서 URL, method 및 필요한 middleware를 연결합니다.
2. Controller는 검증된 요청값을 Service에 전달하고 HTTP 응답을 반환합니다. SQL을 작성하지 않습니다.
3. Service는 업무 규칙, 권한, 동시성 및 transaction 경계를 처리합니다.
4. Repository는 Oracle SQL과 bind 변수를 사용해 데이터에 접근합니다. 업무 규칙을 소유하지 않습니다.
5. 외부 서비스 요청은 `integrations/` 계층에서 처리합니다.

요청 schema는 Zod로 검증하고 공통 error middleware에서 오류 응답을 정리합니다. HTTP 상태코드는 작업 결과에 맞게 고릅니다. 인증·소유권 검증은 client 입력을 신뢰하지 않고 서버에서 수행합니다.

## Oracle 및 실시간 이벤트

- Oracle 페이징은 `OFFSET ... FETCH`를 사용합니다. MySQL 문법을 사용하지 않습니다.
- 여러 SQL 변경은 명시적으로 commit/rollback합니다. connection은 finally에서 반환합니다.
- Socket 메시지는 room 참여와 전송 권한을 확인하고 DB 저장에 성공한 뒤 broadcast합니다.
- 메시지 발신자 ID와 알림 대상은 인증 및 업무 규칙을 바탕으로 서버가 결정합니다.

## 현재 적용 위치

`backend/src/app.js`의 root response는 `data` envelope를 사용합니다. 매칭되는 route가 없으면 `ROUTE_NOT_FOUND` error envelope를 반환하고, `backend/src/middlewares/error.middleware.js`가 공통 처리합니다. `frontend/src/services/api.js`는 success envelope와 `ApiError`를 처리합니다.

새 API를 추가하면 endpoint, HTTP method, 인증 조건, request/response schema, 오류 상태 및 권한 규칙을 함께 문서화합니다.

현재 구현된 인증 및 내 프로필 endpoint 계약은 [인증 API 문서](../api/AUTH_API.md)에 기록합니다. Frontend는 Access JWT를 React Context 메모리에 보관하고, Refresh JWT는 HttpOnly cookie로만 전송합니다. role은 응답의 `user.role`로 UI에 표시하고 Backend는 매 요청에서 Access JWT를 검증합니다.
