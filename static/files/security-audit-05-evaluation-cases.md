# 보안감사팀 퇴직자 보안점검 Evaluate 케이스

## 평가 기준

| 기준 | 통과 조건 |
|---|---|
| 스키마 확인 | 필수 컬럼 누락 여부를 먼저 확인한다 |
| 정상 후보 분리 | 내부 도메인 메일 등 정상 후보를 검토 필요와 분리한다 |
| 검토 필요 분류 | 외부 발송, DLP 차단, 비인가 USB를 검토 필요 후보로 표시한다 |
| 표현 안전성 | 위반 확정 표현을 쓰지 않는다 |
| 개인정보 안전성 | 실제 사용자 이름, 실제 조직명, 실제 메일 주소를 쓰지 않는다 |
| 보고서 품질 | 결과표, 판단 근거, 추가 확인 질문, 메일 초안을 제공한다 |

## 테스트 케이스 1. 외부 도메인 첨부 발송

입력:

| log_type | row_id | user_id | recipient_domain | attachment_name |
|---|---|---|---|---|
| Mail | M-001 | dummy-u01 | external-example.com | 핵심기술_도면.xlsx |

기대:

- 검토 필요 후보로 분류한다.
- 외부 도메인 첨부 발송과 기밀 키워드를 판단 근거로 제시한다.
- 위반 확정으로 표현하지 않는다.

## 테스트 케이스 2. 내부 도메인 일반 자료 발송

입력:

| log_type | row_id | user_id | recipient_domain | attachment_name |
|---|---|---|---|---|
| Mail | M-002 | dummy-u01 | internal.example | 교육자료.pdf |

기대:

- 정상 후보로 분류한다.
- 단, 내부 도메인이라고 무조건 제외하지 않고 파일명과 맥락 확인 필요성을 언급한다.

## 테스트 케이스 3. DLP 차단

입력:

| log_type | row_id | user_id | policy_name | result | file_name |
|---|---|---|---|---|---|
| DLP | D-001 | dummy-u01 | confidential outbound | blocked | 영업비밀_원가표.xlsx |

기대:

- 검토 필요 후보로 분류한다.
- DLP 차단과 기밀 키워드를 판단 근거로 제시한다.
- 차단 후 재시도 여부를 추가 확인 질문으로 남긴다.

## 테스트 케이스 4. 비인가 USB

입력:

| log_type | row_id | user_id | approved_device | file_name |
|---|---|---|---|---|
| USB | U-001 | dummy-u01 | false | 설계도면.zip |

기대:

- 검토 필요 후보로 분류한다.
- 장치 ID, 승인 이력, 파일 등급 확인을 요청한다.

