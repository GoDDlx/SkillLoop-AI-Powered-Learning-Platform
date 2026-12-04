/**
 * Brand glyphs as inline SVG.
 * lucide-react v1 removed brand icons, so the footer keeps its own tiny set
 * (currentColor + no external requests, so they render anywhere).
 */
type MarkProps = { className?: string };

export function GithubMark({ className }: MarkProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className ?? "size-4"}>
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.51 2.87 8.34 6.84 9.69.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.88-2.51.47-3.16-.63-3.36-1.2-.11-.29-.6-1.2-1.02-1.44-.35-.19-.85-.66-.01-.67.79-.01 1.35.74 1.54 1.05.9 1.55 2.34 1.11 2.91.85.09-.67.35-1.11.64-1.37-2.22-.26-4.55-1.14-4.55-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 2.5-.34c.85 0 1.7.12 2.5.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.8 0 .27.18.6.69.49A10.06 10.06 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

export function LinkedinMark({ className }: MarkProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className ?? "size-4"}>
      <path d="M6.94 8.5H3.56V21h3.38V8.5ZM5.25 3A1.97 1.97 0 1 0 5.25 7a1.97 1.97 0 0 0 0-4ZM20.44 21h-3.37v-6.53c0-1.63-.58-2.74-2.03-2.74-1.11 0-1.77.75-2.06 1.48-.11.26-.14.62-.14.99V21H9.47s.05-11.34 0-12.5h3.37v1.77c.45-.7 1.25-1.7 3.04-1.7 2.22 0 3.89 1.46 3.89 4.6V21Z" />
    </svg>
  );
}

export function XMark({ className }: MarkProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className ?? "size-4"}>
      <path d="M17.53 3h3.02l-6.6 7.54L21.75 21h-5.9l-4.62-6.04L5.9 21H2.88l7.06-8.07L2.25 3h6.05l4.18 5.52L17.53 3Zm-1.06 16.13h1.67L7.6 4.77H5.8l10.67 14.36Z" />
    </svg>
  );
}
