import { useEffect, useState } from "react";

type ApiStatus = "checking" | "online" | "offline";

const modules = [
  { icon: "◫", name: "Overview", active: true },
  { icon: "▤", name: "Sales", active: false },
  { icon: "▦", name: "Purchasing", active: false },
  { icon: "▣", name: "Inventory", active: false },
  { icon: "⌂", name: "Accounting", active: false },
  { icon: "♙", name: "People", active: false },
];

function App() {
  const [apiStatus, setApiStatus] = useState<ApiStatus>("checking");

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/health", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("API health check failed");
        return response.json();
      })
      .then((health: { status: string }) => {
        setApiStatus(health.status === "ok" ? "online" : "offline");
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === "AbortError") return;
        setApiStatus("offline");
      });

    return () => controller.abort();
  }, []);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="/" aria-label="OSERP home">
          <span className="brand-mark">o</span>
          <span>os<span className="brand-light">erp</span></span>
        </a>

        <div className="workspace-label">WORKSPACE</div>
        <button className="workspace-switcher">
          <span className="workspace-avatar">A</span>
          <span className="workspace-name">Acme Studio</span>
          <span className="chevron">⌄</span>
        </button>

        <div className="nav-label">WORKSPACE</div>
        <nav aria-label="Main navigation">
          {modules.map((item) => (
            <a
              className={`nav-item${item.active ? " active" : ""}`}
              href={item.active ? "/" : "#"}
              key={item.name}
              aria-current={item.active ? "page" : undefined}
            >
              <span className="nav-icon" aria-hidden="true">{item.icon}</span>
              {item.name}
              {item.name === "Sales" && <span className="nav-count">3</span>}
            </a>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <a className="nav-item" href="#">
            <span className="nav-icon" aria-hidden="true">⚙</span>
            Settings
          </a>
          <div className="profile">
            <div className="profile-avatar">JD</div>
            <div className="profile-copy">
              <strong>Jordan Davis</strong>
              <span>Admin</span>
            </div>
            <span className="more">···</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumbs"><span>Workspace</span><b>/</b> Overview</div>
          <div className="topbar-actions">
            <button className="icon-button" aria-label="Search">⌕</button>
            <button className="icon-button notification-button" aria-label="Notifications">♧<i /></button>
            <div className={`api-indicator ${apiStatus}`} title={`API ${apiStatus}`}>
              <span /> API {apiStatus}
            </div>
          </div>
        </header>

        <div className="page">
          <section className="welcome-row">
            <div>
              <div className="eyebrow">MONDAY, OCTOBER 21, 2024</div>
              <h1>Good morning, Jordan <span>✦</span></h1>
              <p>Here&apos;s what&apos;s happening with your business today.</p>
            </div>
            <button className="primary-button"><span>＋</span> Create new</button>
          </section>

          <section className="stats-grid" aria-label="Business summary">
            <article className="stat-card">
              <div className="stat-top"><span>Total revenue</span><span className="stat-icon violet">$</span></div>
              <div className="stat-value">$48,294<span className="decimal">.00</span></div>
              <div className="stat-foot"><span className="trend positive">↗ 12.8%</span><span>vs. last month</span></div>
              <div className="sparkline purple" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
            </article>
            <article className="stat-card">
              <div className="stat-top"><span>Open orders</span><span className="stat-icon blue">↗</span></div>
              <div className="stat-value">126</div>
              <div className="stat-foot"><span className="trend positive">↗ 8.2%</span><span>vs. last month</span></div>
              <div className="sparkline blue-line" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
            </article>
            <article className="stat-card">
              <div className="stat-top"><span>Inventory items</span><span className="stat-icon amber">▦</span></div>
              <div className="stat-value">1,842</div>
              <div className="stat-foot"><span className="trend neutral">→ 2.4%</span><span>vs. last month</span></div>
              <div className="sparkline orange-line" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
            </article>
            <article className="stat-card">
              <div className="stat-top"><span>Active customers</span><span className="stat-icon green">♙</span></div>
              <div className="stat-value">573</div>
              <div className="stat-foot"><span className="trend positive">↗ 4.6%</span><span>vs. last month</span></div>
              <div className="sparkline green-line" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
            </article>
          </section>

          <section className="content-grid">
            <article className="panel revenue-panel">
              <div className="panel-heading">
                <div><h2>Revenue overview</h2><p>Track how your business is performing</p></div>
                <button className="select-button">Last 7 days <span>⌄</span></button>
              </div>
              <div className="chart-summary"><strong>$12,486</strong><span className="trend positive">↗ 8.2%</span><span className="chart-period">vs. previous week</span></div>
              <div className="chart">
                <div className="y-labels"><span>$5k</span><span>$4k</span><span>$3k</span><span>$2k</span><span>$1k</span></div>
                <div className="chart-area">
                  <div className="grid-lines"><i /><i /><i /><i /><i /></div>
                  <svg viewBox="0 0 700 190" preserveAspectRatio="none" role="img" aria-label="Revenue trend rises through the week">
                    <defs><linearGradient id="fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#7968ee" stopOpacity=".18" /><stop offset="100%" stopColor="#7968ee" stopOpacity="0" /></linearGradient></defs>
                    <path d="M0 148 C35 142 47 128 78 132 S125 151 155 119 S202 112 233 123 S278 101 311 106 S354 123 388 93 S431 87 466 97 S510 72 544 77 S584 55 622 64 S667 30 700 35 L700 190 L0 190 Z" fill="url(#fill)" />
                    <path d="M0 148 C35 142 47 128 78 132 S125 151 155 119 S202 112 233 123 S278 101 311 106 S354 123 388 93 S431 87 466 97 S510 72 544 77 S584 55 622 64 S667 30 700 35" fill="none" stroke="#7665e8" strokeWidth="3" vectorEffect="non-scaling-stroke" />
                  </svg>
                  <div className="x-labels"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
                </div>
              </div>
            </article>

            <article className="panel activity-panel">
              <div className="panel-heading"><div><h2>Recent activity</h2><p>Latest updates across your workspace</p></div><button className="more-button" aria-label="More activity options">···</button></div>
              <div className="activity-list">
                <div className="activity-item"><div className="activity-symbol order">↗</div><div><strong>New order received</strong><p>Order <b>#ORD-2847</b> · $1,240.00</p><span>12 min ago</span></div></div>
                <div className="activity-item"><div className="activity-symbol customer">♙</div><div><strong>New customer added</strong><p>Olivia Martinez joined your workspace</p><span>48 min ago</span></div></div>
                <div className="activity-item"><div className="activity-symbol stock">▦</div><div><strong>Low stock alert</strong><p>Wireless Headphones · 4 units left</p><span>2 hours ago</span></div></div>
                <div className="activity-item"><div className="activity-symbol invoice">$</div><div><strong>Invoice paid</strong><p>Invoice <b>#INV-1089</b> · $860.00</p><span>3 hours ago</span></div></div>
              </div>
              <button className="view-all">View all activity <span>→</span></button>
            </article>
          </section>

          <section className="panel orders-panel">
            <div className="panel-heading orders-heading">
              <div><h2>Recent orders</h2><p>A quick look at your latest transactions</p></div>
              <button className="text-button">View all orders <span>→</span></button>
            </div>
            <div className="table-scroll">
              <table>
                <thead><tr><th>ORDER</th><th>CUSTOMER</th><th>DATE</th><th>AMOUNT</th><th>STATUS</th><th /></tr></thead>
                <tbody>
                  <tr><td className="order-id">#ORD-2847</td><td><span className="customer-cell"><i className="table-avatar lavender">OM</i> Olivia Martinez</span></td><td>Oct 21, 2024</td><td className="amount">$1,240.00</td><td><span className="status-badge processing">Processing</span></td><td className="row-more">···</td></tr>
                  <tr><td className="order-id">#ORD-2846</td><td><span className="customer-cell"><i className="table-avatar peach">LC</i> Liam Chen</span></td><td>Oct 21, 2024</td><td className="amount">$865.50</td><td><span className="status-badge shipped">Shipped</span></td><td className="row-more">···</td></tr>
                  <tr><td className="order-id">#ORD-2845</td><td><span className="customer-cell"><i className="table-avatar mint">SP</i> Sophia Patel</span></td><td>Oct 20, 2024</td><td className="amount">$2,100.00</td><td><span className="status-badge delivered">Delivered</span></td><td className="row-more">···</td></tr>
                </tbody>
              </table>
            </div>
          </section>
          <footer className="footer">OSERP <span>·</span> Open-source business management, built for everyone.</footer>
        </div>
      </main>
    </div>
  );
}

export default App;
