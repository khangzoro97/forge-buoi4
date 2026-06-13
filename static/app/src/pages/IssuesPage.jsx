import { useMemo, useState } from 'react';
import { mockIssues } from '../data/mockData';

export default function IssuesPage() {
  const [sortDirection, setSortDirection] = useState('asc');

  const sortedIssues = useMemo(() => {
    const copy = [...mockIssues];
    copy.sort((a, b) => {
      const result = a.key.localeCompare(b.key, undefined, { numeric: true });
      return sortDirection === 'asc' ? result : -result;
    });
    return copy;
  }, [sortDirection]);

  const toggleSort = () => {
    setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
  };

  return (
    <div className="page">
      <h1 className="page-title">Issues</h1>
      <table className="issues-table">
        <thead>
          <tr>
            <th>
              <button type="button" className="sort-button" onClick={toggleSort}>
                Key {sortDirection === 'asc' ? '▲' : '▼'}
              </button>
            </th>
            <th>Summary</th>
            <th>Status</th>
            <th>Priority</th>
          </tr>
        </thead>
        <tbody>
          {sortedIssues.map((issue) => (
            <tr key={issue.key}>
              <td>{issue.key}</td>
              <td>{issue.summary}</td>
              <td>{issue.status}</td>
              <td>{issue.priority}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
