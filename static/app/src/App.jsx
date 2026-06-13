import React, { useEffect, useRef, useState } from 'react';
import { view } from '@forge/bridge';
import { Router, Route, Routes } from 'react-router';
import Sidebar from './components/Sidebar';
import OverviewPage from './pages/OverviewPage';
import BurndownPage from './pages/BurndownPage';
import IssuesPage from './pages/IssuesPage';
import './App.css';

function AppLayout() {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<OverviewPage />} />
          <Route path="/overview" element={<OverviewPage />} />
          <Route path="/burndown" element={<BurndownPage />} />
          <Route path="/issues" element={<IssuesPage />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  const [historyState, setHistoryState] = useState(null);
  const [navigator, setNavigator] = useState(null);
  const historyCleanupRef = useRef(null);

  useEffect(() => {
    (async () => {
      const history = await view.createHistory();
      setNavigator(history);
      setHistoryState({
        action: history.action,
        location: history.location,
      });

      const unsubscribe = history.listen((location, action) => {
        setHistoryState({
          action,
          location,
        });
      });

      historyCleanupRef.current = unsubscribe;
    })();
  }, []);

  useEffect(() => {
    const handleUnload = () => {
      if (historyCleanupRef.current) {
        historyCleanupRef.current();
      }
    };

    window.addEventListener('unload', handleUnload);
    return () => window.removeEventListener('unload', handleUnload);
  }, []);

  if (!navigator || !historyState) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <Router
      navigator={navigator}
      navigationType={historyState.action}
      location={historyState.location}
    >
      <AppLayout />
    </Router>
  );
}

export default App;
