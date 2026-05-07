export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700 }}>Org System</h1>
      <nav style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 12 }}>
        <a href="/" style={{ color: "#d1d5db", textDecoration: "none" }}>Dashboard</a>
        <a href="/positions" style={{ color: "#d1d5db", textDecoration: "none" }}>Positions</a>
      </nav>
    </aside>
  );
}
