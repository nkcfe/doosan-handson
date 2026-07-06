import type {ReactNode} from 'react';
import DocSidebarDesktop from '@theme/DocSidebar/Desktop';
import type {Props} from '@theme/DocSidebar';

/**
 * Always render the "desktop" sidebar markup, regardless of window size.
 * On mobile, custom.css turns `.theme-doc-sidebar-container` into a slide-in
 * drawer toggled from the navbar, so the menu content must always be present.
 */
export default function DocSidebar(props: Props): ReactNode {
  return <DocSidebarDesktop {...props} />;
}
