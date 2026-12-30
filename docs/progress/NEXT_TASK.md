# PlayMate 다음 작업

## 현재 단계

Phase 4 — Backend 제품 기능 및 Frontend 인증 기반

## 다음 작업

1. 인증과 프로필 API에 automated tests 추가: 성공 흐름, 중복 계정, 토큰 회전/폐기, 권한, 입력 검증
2. 인증 화면 및 protected route UI 구성
3. 프로젝트 계획에서 승인된 사용자 프로필/소셜 기능을 순서대로 구현

## 현재 구현 범위

- Backend signup, login, refresh rotation, logout 및 현재 사용자 프로필 조회/수정 API
- Frontend AuthContext의 access token memory 보관 및 refresh cookie 기반 세션 복구/갱신
- API 계약: [`docs/api/AUTH_API.md`](../api/AUTH_API.md)

## 후속 정책

- Auth 구현 전에 승인된 정책은 Access JWT 15분, Refresh JWT 7일 및 rotation, HttpOnly refresh cookie입니다.
- Frontend는 `user.role`을 UI 표시에만 사용합니다. 권한은 Backend가 매번 검증합니다.
- IGDB/RAWG Provider 및 이용 조건을 결정하기 전에는 provider-specific integration을 추가하지 않습니다.
- 배포 도메인이 정해지면 cookie `SameSite`/`Secure`, CORS origin 및 CSRF 방어를 재검토합니다.

## 작업 규칙

- 이 문서는 다음 업무를 안내하지만 사용자의 현재 요청보다 우선하지 않습니다.
- 사용자 요청 없이 다음 작업으로 자동 진행하지 않습니다.
- 완료 표시는 실제 구현 및 검증 결과를 확인한 뒤 갱신합니다.
- API, 개인정보 및 운영 정책이 미정이면 추정해 구현하지 말고 결정 사항으로 남깁니다.
