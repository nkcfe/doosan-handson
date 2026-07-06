import type {ReactNode} from 'react';
import styles from './styles.module.css';

interface StepProps {
  n: number | string;
  title: string;
  children?: ReactNode;
}

/**
 * 따라하기 한 단계 단위.
 * 문서형 소제목 + 본문(스크린샷, 설명, 확인 포인트)을 일관된 형태로 렌더링합니다.
 */
export function Step({n, title, children}: StepProps): ReactNode {
  return (
    <section className={styles.step}>
      <h3 className={styles.stepTitle} aria-label={`${n}. ${title}`}>
        <span className={styles.stepNum}>{n}.</span>
        <span>{title}</span>
      </h3>
      {children}
    </section>
  );
}

interface ShotProps {
  /** 실제 이미지 경로(예: /img/handson/cowork-weekly/01-open.png). 없으면 플레이스홀더를 보여줍니다. */
  src?: string;
  alt: string;
  caption?: string;
  /** 캡처해서 넣어야 할 파일 경로(static 기준). 플레이스홀더에 표시됩니다. */
  path?: string;
}

/**
 * 실습 스크린샷.
 * - src가 있으면 클릭 시 원본을 새 탭에서 여는 이미지로 렌더링합니다.
 * - src가 없으면 "캡처 필요" 플레이스홀더로 렌더링해, 어디에 어떤 이미지를 넣을지 알려줍니다.
 */
export function Shot({src, alt, caption, path}: ShotProps): ReactNode {
  return (
    <figure className={styles.shotFigure}>
      {src ? (
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.shotLink}>
          <img src={src} alt={alt} className={styles.shotImg} loading="lazy" />
        </a>
      ) : (
        <div className={styles.placeholder} role="img" aria-label={alt}>
          <span className={styles.placeholderIcon} aria-hidden="true">
            IMG
          </span>
          <span className={styles.placeholderLabel}>스크린샷 필요</span>
          {path && <code className={styles.placeholderPath}>static/{path}</code>}
          <span className={styles.placeholderAlt}>{alt}</span>
        </div>
      )}
      {caption && <figcaption className={styles.shotCaption}>{caption}</figcaption>}
    </figure>
  );
}

/** 실습 배지 정의. Copilot Studio 심화 과정처럼 단계 구분이 필요한 곳에서 씁니다. */
const AUDIENCE = {
  beginner: {label: '🟢 현업 직접 실습', tone: 'beginner'},
  dev: {label: '🔧 개발자 심화', tone: 'dev'},
  observe: {label: '👀 데모 관찰', tone: 'observe'},
} as const;

type AudienceKey = keyof typeof AUDIENCE;

interface BadgeProps {
  /** beginner | dev | observe | level | time | 임의 문자열(중립 배지) */
  tone?: AudienceKey | 'level' | 'time' | 'neutral';
  children?: ReactNode;
}

/**
 * 작은 배지(pill). 대상/난이도/시간 등을 라벨링합니다.
 * children이 없고 tone이 대상 키(beginner/dev/observe)면 사전 정의된 라벨을 씁니다.
 */
export function Badge({tone = 'neutral', children}: BadgeProps): ReactNode {
  const audience = (AUDIENCE as Record<string, {label: string; tone: string}>)[tone];
  const label = children ?? audience?.label ?? '';
  const toneClass = audience ? audience.tone : tone;
  return (
    <span className={`${styles.badge} ${styles[`badge_${toneClass}`] ?? ''}`}>
      {label}
    </span>
  );
}

interface LabHeaderProps {
  /** 선택 배지. 지정하지 않으면 범용 교안용 메타만 보여줍니다. */
  audience?: AudienceKey[];
  /** 난이도: 입문 / 기본 / 심화 */
  level: string;
  /** 예상 소요 시간(예: "20분") */
  time: string;
  /** 이 실습에서 만드는 것 한 줄 */
  build: string;
}

/**
 * 실습 페이지 표준 헤더.
 * (난이도 · 소요시간 · 만드는 것) 메타를 일관된 형태로 렌더링합니다.
 * 모든 핸즈온 페이지 제목 바로 아래에 배치합니다.
 */
export function LabHeader({
  audience,
  level,
  time,
  build,
}: LabHeaderProps): ReactNode {
  return (
    <div className={styles.labHeader}>
      {audience && audience.length > 0 && (
        <div className={styles.labBadges}>
          {audience.map((key) => (
            <Badge key={key} tone={key} />
          ))}
        </div>
      )}
      <dl className={styles.labMeta}>
        <div>
          <dt>난이도</dt>
          <dd>{level}</dd>
        </div>
        <div>
          <dt>소요 시간</dt>
          <dd>{time}</dd>
        </div>
        <div>
          <dt>만드는 것</dt>
          <dd>{build}</dd>
        </div>
      </dl>
    </div>
  );
}

interface CoachNoteProps {
  /** 상단 라벨(기본: "진행 노트") */
  title?: string;
  children?: ReactNode;
}

/**
 * 진행 노트.
 * 실습 중 자주 놓치는 배경·함정·설명 팁을 담는 별도 콜아웃입니다.
 */
export function CoachNote({title = '진행 노트', children}: CoachNoteProps): ReactNode {
  return (
    <aside className={styles.coachNote} role="note">
      <p className={styles.coachNoteLabel}>
        <span aria-hidden="true">🔧</span> {title}
      </p>
      <div className={styles.coachNoteBody}>{children}</div>
    </aside>
  );
}
