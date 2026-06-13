import React, { useEffect, useState } from 'react';
import { view, requestJira, showFlag } from '@forge/bridge';
import DevBanner from './DevBanner';
import './App.css';

const { getContext } = view;

const formatDate = (dateString) => {
  if (!dateString) return '—';
  return new Date(dateString).toLocaleString();
};

const getAssigneeName = (assignee) => {
  if (!assignee) return 'Unassigned';
  return assignee.displayName || assignee.name || '—';
};

const contextToDebugRows = (context) => {
  if (!context) return [];

  const rows = [
    ['accountId', context.accountId ?? '—'],
    ['cloudId', context.cloudId ?? '—'],
    ['moduleKey', context.moduleKey ?? '—'],
    ['siteUrl', context.siteUrl ?? '—'],
    ['locale', context.locale ?? '—'],
    ['timezone', context.timezone ?? '—'],
    ['environmentType', context.environmentType ?? '—'],
    ['localId', context.localId ?? '—'],
  ];

  const issue = context.extension?.issue;
  if (issue) {
    rows.push(['issue.key', issue.key ?? '—']);
    rows.push(['issue.id', issue.id ?? '—']);
    rows.push(['issue.type', issue.type ?? '—']);
  }

  const project = context.extension?.project;
  if (project) {
    rows.push(['project.key', project.key ?? '—']);
    rows.push(['project.id', project.id ?? '—']);
  }

  return rows;
};

function App() {
  const [context, setContext] = useState(null);
  const [issue, setIssue] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        setLoading(true);
        setError(null);

        const ctx = await getContext();
        if (cancelled) return;
        setContext(ctx);

        const issueKey = ctx.extension?.issue?.key;
        if (!issueKey) {
          throw new Error('Issue key not found in context');
        }

        const response = await requestJira(
          `/rest/api/3/issue/${issueKey}?fields=summary,status,priority,assignee,created`,
        );

        if (!response.ok) {
          throw new Error(`Jira API error: ${response.status}`);
        }

        const data = await response.json();
        if (cancelled) return;

        const issueDetails = {
          key: data.key,
          summary: data.fields?.summary ?? '—',
          status: data.fields?.status?.name ?? '—',
          priority: data.fields?.priority?.name ?? '—',
          assignee: getAssigneeName(data.fields?.assignee),
          created: formatDate(data.fields?.created),
        };

        setIssue(issueDetails);

        showFlag({
          id: 'issue-loaded-flag',
          title: 'Issue loaded',
          description: `Issue loaded: ${issueDetails.key}`,
          type: 'success',
          isAutoDismiss: true,
        });
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Failed to load issue');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  const debugRows = contextToDebugRows(context);
  const issueRows = issue
    ? [
        ['Key', issue.key],
        ['Summary', issue.summary],
        ['Status', issue.status],
        ['Priority', issue.priority],
        ['Assignee', issue.assignee],
        ['Created', issue.created],
      ]
    : [];

  return (
    <div className="app-container">
      <DevBanner />
      <header className="app-header">
        <h2 className="app-title">Issue Panel</h2>
        <span className="app-subtitle">Custom UI · forge tunnel</span>
      </header>

      {loading && <p className="status-message">Loading...</p>}
      {error && <p className="error-message">{error}</p>}

      <section className="section">
        <h3 className="section-title">Debug Context</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Property</th>
              <th>Value</th>
            </tr>
          </thead>
          <tbody>
            {debugRows.length === 0 ? (
              <tr>
                <td colSpan={2}>No context loaded</td>
              </tr>
            ) : (
              debugRows.map(([label, value]) => (
                <tr key={label}>
                  <td>{label}</td>
                  <td>{value}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>

      {issue && (
        <section className="section">
          <h3 className="section-title">Issue Details</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Field</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              {issueRows.map(([label, value]) => (
                <tr key={label}>
                  <td>{label}</td>
                  <td>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}

export default App;
