# 인증 및 내 프로필 API

성공한 JSON 응답은 `{ "data": ... }` 형식을 사용합니다. 오류 응답은 `{ "error": { "code", "message" } }` 형식입니다.

## 인증 API

| Method 및 경로 | 인증 | 기능 |
|---|---|---|
| `POST /api/auth/signup` | 불필요 | 계정을 만들고 로그인합니다. |
| `POST /api/auth/login` | 불필요 | 로그인합니다. |
| `POST /api/auth/refresh` | Refresh cookie | Refresh token을 교체하고 새 Access token을 발급합니다. |
| `POST /api/auth/logout` | Refresh cookie, 선택 | 현재 Refresh token을 폐기하고 `204`를 반환합니다. |

회원가입 JSON은 `{ "email", "password", "nickname" }`, 로그인 JSON은 `{ "email", "password" }`입니다. 비밀번호는 8자 이상이어야 하며 bcrypt 입력 제한에 따라 UTF-8 기준 72바이트를 넘을 수 없습니다. 로그아웃을 제외한 인증 경로는 IP별 15분 동안 최대 20회 요청으로 제한됩니다.

회원가입, 로그인, token 갱신은 다음 응답을 반환합니다.

```json
{
  "data": {
    "accessToken": "<짧은 유효기간의 JWT>",
    "accessTokenExpiresIn": 900,
    "user": {
      "userId": "<10진수 ID>",
      "email": "player@example.com",
      "role": "USER",
      "nickname": "Player",
      "introduction": null,
      "profileImageUrl": null
    }
  }
}
```

Access JWT 유효기간은 15분입니다. Frontend는 이 token을 React 메모리에 보관하고 `Authorization: Bearer <token>` 헤더로 보냅니다. Refresh JWT 유효기간은 7일이며 갱신 요청마다 교체됩니다. Refresh token 원문은 `playmate_refresh` HttpOnly cookie로만 전송하고, `REFRESH_TOKENS` 테이블에는 SHA-256 해시를 저장합니다. Cookie는 `SameSite=Lax`, `Path=/api/auth`를 사용하며 production에서는 `Secure`를 설정합니다.

## 내 프로필 API

| Method 및 경로 | 인증 | 기능 |
|---|---|---|
| `GET /api/users/me` | Access JWT | 인증된 사용자의 프로필을 조회합니다. |
| `PATCH /api/users/me` | Access JWT | `nickname` 및/또는 `introduction`을 수정합니다. |

PATCH 요청에는 한 개 이상의 수정 필드가 있어야 합니다. `nickname`은 공백을 정리한 뒤 1–50자여야 합니다. `introduction`은 `null`을 허용하고 최대 500자입니다. 사용자 ID와 역할은 검증된 JWT에서 가져오며 요청 JSON의 값은 신뢰하지 않습니다. 수정 성공 시 갱신된 프로필을 `data`에 담아 반환합니다.

## 오류 응답

- 입력 검증 실패: `400 VALIDATION_ERROR`
- 잘못된 로그인 정보: `401 INVALID_CREDENTIALS`
- Access token 누락 또는 유효하지 않음: `401`
- 중복 이메일 또는 닉네임: `409`
- 인증 요청 제한 초과: `429 RATE_LIMIT_EXCEEDED`

내부 데이터베이스 오류 내용은 응답에 포함하지 않습니다.

React에서 역할별 UI를 표시할 때 `data.user.role`을 사용할 수 있습니다. 이 값은 화면 표시용이며, 보호된 작업의 권한은 항상 Backend가 검증합니다. 이 API 계약에서는 Frontend가 JWT를 decode할 필요가 없습니다.
