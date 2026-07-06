import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import Link from "@docusaurus/Link";
import { useLocation } from "@docusaurus/router";
import { useColorMode } from "@docusaurus/theme-common";

type IconProps = {
  className?: string;
};

function SunIcon({ className }: IconProps): ReactNode {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon({ className }: IconProps): ReactNode {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 14.5A7.5 7.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" />
    </svg>
  );
}

function MenuIcon({ className }: IconProps): ReactNode {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  );
}

function CloseIcon({ className }: IconProps): ReactNode {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

function ThemeModeButton(): ReactNode {
  const { colorMode, setColorMode } = useColorMode();
  const isDark = colorMode === "dark";
  const nextMode = isDark ? "light" : "dark";
  const label = isDark ? "Dark" : "Light";
  const nextLabel = isDark ? "Light" : "Dark";

  return (
    <button
      className="workspaceThemeButton"
      type="button"
      onClick={() => setColorMode(nextMode)}
      aria-label={`Switch to ${nextLabel} mode`}
      title={`Switch to ${nextLabel}`}
    >
      {isDark ? (
        <MoonIcon className="workspaceInlineIcon" />
      ) : (
        <SunIcon className="workspaceInlineIcon" />
      )}
      <span>{label}</span>
    </button>
  );
}

export default function Navbar(): ReactNode {
  // Mobile: slide-in drawer. Desktop: collapse the sidebar column.
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const { pathname } = useLocation();
  const normalizedPathname = pathname.replace(/\/+$/, "") || "/";
  const isIntroPage =
    normalizedPathname === "/docs" || normalizedPathname === "/docs/intro";

  // Reflect the mobile drawer state on <body> so CSS can reveal it.
  useEffect(() => {
    const { body } = document;
    body.classList.toggle("mobileSidebarOpen", mobileOpen);
    return () => body.classList.remove("mobileSidebarOpen");
  }, [mobileOpen]);

  // Reflect the desktop collapsed state on <body>.
  useEffect(() => {
    const { body } = document;
    body.classList.toggle("sidebarCollapsed", collapsed);
    return () => body.classList.remove("sidebarCollapsed");
  }, [collapsed]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 997px)");
    const findScrollableSidebarElement = (
      target: Element,
      sidebar: HTMLElement,
    ) => {
      let element: Element | null = target;
      while (element && sidebar.contains(element)) {
        const { overflowY } = window.getComputedStyle(element);
        const canScroll =
          (overflowY === "auto" || overflowY === "scroll") &&
          element.scrollHeight > element.clientHeight;
        if (canScroll) {
          return element as HTMLElement;
        }
        if (element === sidebar) {
          break;
        }
        element = element.parentElement;
      }
      return null;
    };

    const handleSidebarWheel = (event: WheelEvent) => {
      if (
        !mediaQuery.matches ||
        document.body.classList.contains("sidebarCollapsed")
      ) {
        return;
      }

      const target = event.target instanceof Element ? event.target : null;
      if (!target) {
        return;
      }

      const sidebar = target.closest(
        ".theme-doc-sidebar-container",
      ) as HTMLElement | null;
      if (!sidebar) {
        return;
      }

      const scrollableElement = findScrollableSidebarElement(target, sidebar);
      if (!scrollableElement) {
        event.preventDefault();
        return;
      }

      const maxScroll =
        scrollableElement.scrollHeight - scrollableElement.clientHeight;
      const scrollingPastTop =
        scrollableElement.scrollTop <= 0 && event.deltaY < 0;
      const scrollingPastBottom =
        scrollableElement.scrollTop >= maxScroll && event.deltaY > 0;
      if (maxScroll <= 0 || scrollingPastTop || scrollingPastBottom) {
        event.preventDefault();
      }
    };

    document.addEventListener("wheel", handleSidebarWheel, { passive: false });
    return () => document.removeEventListener("wheel", handleSidebarWheel);
  }, []);

  // Close drawers on route changes, and clear sidebar state on the intro page.
  useEffect(() => {
    setMobileOpen(false);
    if (isIntroPage) {
      document.body.classList.remove(
        "sidebarOpening",
        "sidebarClosing",
        "sidebarCollapsed",
      );
      setCollapsed(false);
    }
  }, [isIntroPage, pathname]);

  // One button: collapse the column on desktop, open the drawer on mobile.
  const handleToggle = () => {
    const isDesktop =
      typeof window !== "undefined" &&
      window.matchMedia("(min-width: 997px)").matches;
    if (isDesktop) {
      const { body } = document;
      const isCollapsed = body.classList.contains("sidebarCollapsed");
      setCollapsed(!isCollapsed);
    } else {
      setMobileOpen((open) => !open);
    }
  };

  return (
    <header className="navbar workspaceChrome">
      <div className="workspaceChromeTop">
        <div className="workspaceLeading">
          {!isIntroPage && (
            <button
              className="workspaceMenuButton"
              type="button"
              aria-label={
                mobileOpen
                  ? "메뉴 닫기"
                  : collapsed
                    ? "사이드바 펼치기"
                    : "사이드바 접기"
              }
              aria-expanded={mobileOpen}
              onClick={handleToggle}
            >
              {mobileOpen ? (
                <CloseIcon className="workspaceInlineIcon" />
              ) : (
                <MenuIcon className="workspaceInlineIcon" />
              )}
            </button>
          )}
          <Link
            className="workspaceBrand"
            to="/docs/intro"
            aria-label="두산 AI Agent 구축 가이드"
          >
            <img
              className="brandLogo brandLogoDoosan"
              src="/img/doosan_logo.png"
              alt="Doosan"
            />
            <span className="brandDivider" aria-hidden="true">
              ×
            </span>
            <img
              className="brandLogo brandLogoCopilot"
              src="/img/copilot.png"
              alt="Microsoft Copilot"
            />
            <strong className="brandWordmark">두산 AI Agent 구축 가이드</strong>
          </Link>
        </div>
        <div className="workspaceUtility">
          <ThemeModeButton />
        </div>
      </div>
      {mobileOpen && (
        <button
          className="mobileSidebarBackdrop"
          type="button"
          aria-label="메뉴 닫기"
          tabIndex={-1}
          onClick={() => setMobileOpen(false)}
        />
      )}
    </header>
  );
}
