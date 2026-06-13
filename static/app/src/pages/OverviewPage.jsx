import { sprintInfo } from '../data/mockData';

const formatDate = (value) =>
  new Date(value).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

export default function OverviewPage() {
  return (
    <div className="page">
      <h1 className="page-title">Overview</h1>
      <div className="stat-grid">
        <div className="stat-card">
          <span className="stat-label">Sprint name</span>
          <span className="stat-value">{sprintInfo.name}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Start date</span>
          <span className="stat-value">{formatDate(sprintInfo.startDate)}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">End date</span>
          <span className="stat-value">{formatDate(sprintInfo.endDate)}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Total issues</span>
          <span className="stat-value">{sprintInfo.totalIssues}</span>
        </div>
      </div>
    </div>
  );
}
