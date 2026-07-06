import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  conceptsSidebar: [
    {
      type: 'html',
      value: '<div class="sidebarCourseTitle">1. 개념 파트</div><a class="sidebarCourseOverview" href="/docs/intro">전체 과정</a>',
      defaultStyle: false,
      className: 'sidebarCourseHeader',
    },
    {
      type: 'category',
      label: '1부 · 에이전트 이해',
      collapsed: false,
      items: [
        {type: 'doc', id: 'concepts/concept-what-is-agent', label: '1. AI Agent란?'},
        {type: 'doc', id: 'concepts/concept-design-questions', label: '2. 설계 전 7가지 질문'},
      ],
    },
    {
      type: 'category',
      label: '2부 · Copilot Studio 새 경험',
      collapsed: false,
      items: [
        {type: 'doc', id: 'concepts/concept-new-experience', label: '3. 새 경험 개요'},
        {type: 'doc', id: 'concepts/concept-skill-based-new-experience-guide', label: '4. Skill 기반 전체 가이드'},
        {type: 'doc', id: 'concepts/concept-classic-agent', label: '5. Classic과 무엇이 다른가'},
      ],
    },
    {
      type: 'category',
      label: '3부 · 구성요소 설계',
      collapsed: false,
      items: [
        {type: 'doc', id: 'concepts/concept-canonical-structure', label: '6. 정석 구조'},
        {type: 'doc', id: 'concepts/concept-skills', label: '7. Skills로 능력 확장'},
        {type: 'doc', id: 'concepts/concept-multi-agent', label: '8. 멀티에이전트'},
      ],
    },
    {
      type: 'category',
      label: '4부 · 운영 기준',
      collapsed: false,
      items: [
        {type: 'doc', id: 'concepts/concept-good-agent', label: '9. 좋은 에이전트의 기준'},
      ],
    },
  ],

  handsOnSidebar: [
    {
      type: 'html',
      value: '<div class="sidebarCourseTitle">2. HRD 에이전트 실습</div><a class="sidebarCourseOverview" href="/docs/intro">전체 과정</a>',
      defaultStyle: false,
      className: 'sidebarCourseHeader',
    },
    'agents/agents-overview',
    {
      type: 'category',
      label: 'HRD 교육운영',
      collapsed: false,
      link: {
        type: 'doc',
        id: 'agents/hrd-education-ops',
      },
      items: [
        {
          type: 'doc',
          id: 'agents/hrd-education-ops',
          label: '개요',
        },
        {
          type: 'doc',
          id: 'agents/hrd-education-ops/architecture',
          label: '1. 아키텍처',
        },
        {
          type: 'doc',
          id: 'agents/hrd-education-ops/design-decisions',
          label: '2. 설계 기준',
        },
        {
          type: 'category',
          label: '3. 단계별 실습',
          collapsed: false,
          items: [
            {
              type: 'doc',
              id: 'agents/hrd-education-ops/hands-on/prerequisites',
              label: '00. 준비물',
            },
            {
              type: 'doc',
              id: 'agents/hrd-education-ops/hands-on/create-orchestrator',
              label: '01. Agent 생성',
            },
            {
              type: 'doc',
              id: 'agents/hrd-education-ops/hands-on/write-instructions',
              label: '02. Instructions',
            },
            {
              type: 'doc',
              id: 'agents/hrd-education-ops/hands-on/upload-knowledge',
              label: '03. Knowledge',
            },
            {
              type: 'doc',
              id: 'agents/hrd-education-ops/hands-on/skill-overview',
              label: '04. Skill 구조',
            },
            {
              type: 'doc',
              id: 'agents/hrd-education-ops/hands-on/program-notice-skill',
              label: '05. 입과안내 Skill',
            },
            {
              type: 'doc',
              id: 'agents/hrd-education-ops/hands-on/announcement-mail-skill',
              label: '06. 안내메일 Skill',
            },
            {
              type: 'doc',
              id: 'agents/hrd-education-ops/hands-on/reminder-mail-skill',
              label: '07. 리마인더 Skill',
            },
            {
              type: 'doc',
              id: 'agents/hrd-education-ops/hands-on/instructor-log-skill',
              label: '08. 강사일지 Skill',
            },
            {
              type: 'doc',
              id: 'agents/hrd-education-ops/hands-on/create-group-agent',
              label: '09. 조 편성 Agent',
            },
            {
              type: 'doc',
              id: 'agents/hrd-education-ops/hands-on/group-agent-knowledge-validation',
              label: '10. Knowledge 검증',
            },
            {
              type: 'doc',
              id: 'agents/hrd-education-ops/hands-on/attendance-agent',
              label: '11. 출석부 Agent',
            },
            {
              type: 'doc',
              id: 'agents/hrd-education-ops/hands-on/connect-agents',
              label: '12. Agent 연결',
            },
            {
              type: 'doc',
              id: 'agents/hrd-education-ops/hands-on/sharepoint-tools',
              label: '13. SharePoint Tool',
            },
            {
              type: 'doc',
              id: 'agents/hrd-education-ops/hands-on/outlook-tools',
              label: '14. Outlook Tool',
            },
            {
              type: 'doc',
              id: 'agents/hrd-education-ops/hands-on/preview-test',
              label: '15. Preview 테스트',
            },
            {
              type: 'doc',
              id: 'agents/hrd-education-ops/hands-on/publish-demo',
              label: '16. Publish',
            },
          ],
        },
        {
          type: 'category',
          label: '부록',
          collapsed: true,
          items: [
            'agents/hrd-education-ops/appendix/instructions-source',
            'agents/hrd-education-ops/appendix/knowledge-files',
            'agents/hrd-education-ops/appendix/sample-outputs',
            'agents/hrd-education-ops/appendix/troubleshooting',
          ],
        },
      ],
    },
  ],

  businessFinanceSidebar: [
    {
      type: 'html',
      value: '<div class="sidebarCourseTitle">3. 커스텀 커넥터 실습</div><a class="sidebarCourseOverview" href="/docs/intro">전체 과정</a>',
      defaultStyle: false,
      className: 'sidebarCourseHeader',
    },
    {
      type: 'doc',
      id: 'business-finance-api',
      label: '개요 / 완성 흐름',
    },
    {
      type: 'category',
      label: '실습 1. OpenAPI 작성',
      collapsed: false,
      link: {
        type: 'doc',
        id: 'business-finance-api/openapi-authoring',
      },
      items: [
        {
          type: 'doc',
          id: 'business-finance-api/openapi-authoring',
          label: 'OpenAPI v2 JSON',
        },
      ],
    },
    {
      type: 'category',
      label: '실습 2. 커넥터 등록',
      collapsed: false,
      link: {
        type: 'doc',
        id: 'business-finance-api/register-rest-api',
      },
      items: [
        {
          type: 'doc',
          id: 'business-finance-api/register-rest-api',
          label: 'Tool 채택 검증',
        },
      ],
    },
    {
      type: 'doc',
      id: 'business-finance-api/opendart-finance-extension',
      label: '재무분석 확장',
    },
  ],

  patternsSidebar: [
    {
      type: 'html',
      value: '<div class="sidebarCourseTitle">4. 기능 패턴</div><a class="sidebarCourseOverview" href="/docs/intro">전체 과정</a>',
      defaultStyle: false,
      className: 'sidebarCourseHeader',
    },
    {
      type: 'doc',
      id: 'patterns/index',
      label: '개요 / 기능 패턴 맵',
    },
    {
      type: 'doc',
      id: 'patterns/new-experience-demo-agent',
      label: '공통 Demo Agent',
    },
    {
      type: 'category',
      label: '대표 실습',
      collapsed: false,
      items: [
        {
          type: 'doc',
          id: 'patterns/security-audit-retiree-check',
          label: '퇴직자 보안점검 Agent',
        },
      ],
    },
    {
      type: 'category',
      label: '12개 기능 패턴 핸즈온',
      collapsed: false,
      items: [
        {
          type: 'doc',
          id: 'patterns/knowledge-grounded-qa',
          label: '1. 지식 근거 답변',
        },
        {
          type: 'doc',
          id: 'patterns/document-report-generation',
          label: '2. 문서/보고서 생성',
        },
        {
          type: 'doc',
          id: 'patterns/external-monitoring',
          label: '3. 외부 정보 모니터링',
        },
        {
          type: 'doc',
          id: 'patterns/structured-intake-workflow',
          label: '4. 정형 입력 워크플로우',
        },
        {
          type: 'doc',
          id: 'patterns/review-approval-routing',
          label: '5. 검토/승인 라우팅',
        },
        {
          type: 'doc',
          id: 'patterns/condition-alerting',
          label: '6. 조건 기반 알림',
        },
        {
          type: 'doc',
          id: 'patterns/data-log-analysis',
          label: '7. 데이터/로그 분석',
        },
        {
          type: 'doc',
          id: 'patterns/system-api-reader',
          label: '8. 시스템/API 조회',
        },
        {
          type: 'doc',
          id: 'patterns/multi-source-orchestration',
          label: '9. 다중 소스 합성',
        },
        {
          type: 'doc',
          id: 'patterns/conversational-intake',
          label: '10. 대화형 입력 수집',
        },
        {
          type: 'doc',
          id: 'patterns/ocr-extraction',
          label: '11. OCR/추출',
        },
        {
          type: 'doc',
          id: 'patterns/human-approved-writeback',
          label: '12. 승인 후 시스템 쓰기',
        },
      ],
    },
  ],
};

export default sidebars;
