// Re-mounts on every page change, so each page enters with a short rise.
export default function Template({ children }) {
  return <div className="enter">{children}</div>;
}
