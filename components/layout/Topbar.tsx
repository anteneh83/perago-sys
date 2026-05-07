export default function Topbar() {
  return (
    <header className="topbar">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <p style={{ margin: 0, color: "#6b7280", fontSize: 14 }}>Enterprise dashboard</p>
          <h2 style={{ margin: "6px 0 0", fontSize: 20 }}>Organization hierarchy</h2>
        </div>
      </div>
    </header>
  );
}
