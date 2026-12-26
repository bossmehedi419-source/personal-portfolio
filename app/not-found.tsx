import Link from "next/link";
export default function NotFound() {
  return <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, background: "var(--bg)", color: "var(--text)", textAlign: "center" }}><div><p style={{ fontSize: 64, fontWeight: 800, margin: 0 }}>404</p><p style={{ color: "var(--muted)" }}>This page could not be found.</p><Link href="/" style={{ color: "var(--accent2)" }}>Return to portfolio ↗</Link></div></main>;
}
