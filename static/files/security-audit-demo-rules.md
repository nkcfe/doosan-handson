# 보안감사팀 퇴직자 보안점검 데모 규칙

## 목적

이 파일은 Copilot Studio 보안감사팀 데모 Agent의 Knowledge로 사용하는 더미 규칙 문서입니다.
실제 임직원 정보, 실제 보안 로그, 실제 메일 주소를 포함하지 않습니다.

## 공통 원칙

- 분석 결과는 위반 확정이 아니라 검토 필요 후보로 표시한다.
- 실제 개인정보와 실제 보안 로그 값은 사용하지 않는다.
- 결과표에는 원본 행 ID, 판단 근거, 추가 확인 항목을 포함한다.
- 팀장 보고용 메일은 초안까지만 작성한다.

## 입력 로그 예시

| 로그 종류 | 필수 컬럼 | 설명 |
|---|---|---|
| Mail | row_id, user_id, recipient_domain, attachment_name, sent_at | 메일 발송 및 첨부파일 로그 |
| DLP | row_id, user_id, policy_name, result, file_name, detected_at | DLP 정책 탐지 로그 |
| Web | row_id, user_id, url_category, url, accessed_at | 웹 접속 로그 |
| USB | row_id, user_id, device_id, approved_device, file_name, copied_at | USB 사용 로그 |

## 1차 제외 규칙

- Mail 로그에서 수신자 도메인이 내부 도메인만 있으면 정상 후보로 분류한다.
- Web 로그에서 업무 시스템 URL이면 정상 후보로 분류한다.
- USB 로그에서 approved_device 값이 true이면 정상 후보로 분류한다.
- DLP 로그에서 result 값이 allowed이고 정책명이 일반 업무 정책이면 정상 후보로 분류한다.

## 2차 검토 필요 규칙

- Mail 로그에서 외부 도메인으로 첨부파일이 발송되면 검토 필요로 표시한다.
- 파일명에 기밀, confidential, 핵심기술, 영업비밀, 도면, 원가가 포함되면 검토 필요로 표시한다.
- DLP 로그에서 result 값이 blocked이면 검토 필요로 표시한다.
- Web 로그에서 개인 클라우드, 파일 공유, 웹메일 카테고리이면 검토 필요로 표시한다.
- USB 로그에서 approved_device 값이 false이면 검토 필요로 표시한다.

## 결과표 형식

| 로그 종류 | 원본 행 ID | 사용자 더미 ID | 검토 유형 | 판단 근거 | 추가 확인 |
|---|---|---|---|---|---|

## 보고 메일 초안 형식

- 제목: [보안점검 데모] 퇴직예정자 로그 검토 필요 항목 공유
- 본문:
  - 점검 대상과 기간
  - 전체 로그 수, 정상 후보 수, 검토 필요 수
  - 주요 검토 유형
  - 팀장 확인 필요 사항
