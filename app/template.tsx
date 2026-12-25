/**
 * Soft fade/slide-in on every route change (pure CSS, see .page-enter in globals.css).
 * A template - unlike a layout - re-mounts on navigation, so the animation replays per page.
 * Being CSS-only it needs no JavaScript and can never leave the page hidden.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
