export default function DashboardFooter() {
  return (
    <footer className="dashboard-footer">
      <div className="footer-info">
        <span className="footer-label">Year:</span>
        <span>2025</span>
        <span className="footer-divider">|</span>
        <button type="button" className="footer-current-year">2026</button>
        <span className="footer-divider">|</span>
        <span>2027</span>
        <span className="footer-branch"><strong>main Branch:</strong> VK</span>
        <span><strong className="footer-label">User:</strong> vk</span>
      </div>
      <span className="footer-company-name">Inventure Growth &amp; Securities Ltd.</span>
      <label className="footer-go-to">
        Go To No:
        <input aria-label="Go to number" />
      </label>
    </footer>
  );
}
