# 두산 AI Agent 구축 가이드

두산 9개 팀이 Copilot Studio(새 에이전트 경험)를 기반으로 구축하는 AI Agent의
핸즈온 빌드 가이드를 담은 Docusaurus 문서 사이트입니다.

`m365-study` 저장소의 스캐폴드(테마, 핸즈온 컴포넌트, 빌드 설정)를 기반으로 만들었으며,
기존 M365 학습 과정 콘텐츠는 모두 제거하고 새 프로젝트에 맞는 최소 구조로 다시 시작했습니다.

## 시작하기

```bash
npm install
npm start      # 로컬 개발 서버
npm run build  # 정적 빌드
```

## 구조

- `course/intro.mdx` — 가이드 홈
- `course/agents/` — 팀별 Agent 핸즈온 문서 (팀당 1개 문서)
- `course/_authoring/lab-template.mdx` — 핸즈온 문서 작성 시 참고하는 10개 구성요소 표준 템플릿
- `src/components/HandsOn/` — `LabHeader`, `Step`, `Shot` 등 핸즈온 전용 컴포넌트
