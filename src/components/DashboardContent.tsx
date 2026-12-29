export default function DashboardContent() {
  return (
    <main className="dash-content home-dashboard">
      <div className="home-left-grid">
        <section className="home-request-panel receipt-request-panel">
          <h2>Pending Receipt Request</h2>
          <table className="home-data-table">
            <thead>
              <tr><th>Company</th><th>Date</th><th>Account</th><th>Chqno</th><th>Amount</th></tr>
            </thead>
            <tbody/>
          </table>
        </section>
        <div className="home-lower-panels">
          <section className="home-request-panel payment-request-panel">
            <h2>Pending Payment Request</h2>
            <table className="home-data-table">
              <thead>
                <tr><th>Company</th><th>Date</th><th>Account</th><th>Amount</th></tr>
              </thead>
              <tbody/>
            </table>
            <div className="payment-total"><strong>Total:</strong><span>0.00</span></div>
          </section>
          <section className="settlement-panel">
            <h2>Open Settlement List</h2>
            <table className="home-data-table">
              <thead>
                <tr><th>Exchange</th><th>Settlement</th><th>Trade</th><th>Payin</th></tr>
              </thead>
              <tbody>
                <tr><td>BSE</td><td>2026480</td><td>24/12/2026</td><td>24/12/2026</td></tr>
                <tr><td>NSE</td><td>9926480</td><td>24/12/2026</td><td>24/12/2026</td></tr>
              </tbody>
            </table>
          </section>
        </div>
      </div>
      <aside className="company-info-panel">
        <div className="company-logo">
          <span className="company-logo-sun" aria-hidden="true">☀</span>
          <strong>INVENTURE</strong>
          <span className="company-logo-subtitle">GROWTH &amp; SECURITIES LTD.</span>
          <span className="company-logo-tagline">Enhancing Fortunes, Enriching Lives.</span>
        </div>
        <div className="company-info-lines">
          <p><strong>User :</strong> vk</p>
          <p><strong>Current Date :</strong> 25/12/2026</p>
          <p><strong>Data As On :</strong> 24/12/2026 22:01</p>
          <p><strong>Financial Year :</strong> 2026-2027</p>
        </div>
        <p className="financial-year-warning">
          * do not login in both Financial-Year at the same time, on same computer. It May Resulted in wrong reports
        </p>
      </aside>
    </main>
  );
}
