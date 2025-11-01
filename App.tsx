import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import AttendanceTracker from './components/AttendanceTracker';
import AdminView from './components/AdminView';

type View = 'login' | 'tracker' | 'admin';

const App: React.FC = () => {
  const [view, setView] = useState<View>('login');
  const [employeeName, setEmployeeName] = useState<string | null>(null);

  useEffect(() => {
    const lastUser = localStorage.getItem('lastUser');
    if (lastUser) {
      setEmployeeName(lastUser);
      setView('tracker');
    }
  }, []);

  const handleLogin = (name: string) => {
    setEmployeeName(name);
    localStorage.setItem('lastUser', name);
    setView('tracker');
  };

  const handleLogout = () => {
    localStorage.removeItem('lastUser');
    setEmployeeName(null);
    setView('login');
  };

  const showAdminView = () => {
    setView('admin');
  };

  const showLoginView = () => {
    setView('login');
  };

  const renderContent = () => {
    switch (view) {
      case 'admin':
        return <AdminView onBack={showLoginView} />;
      case 'tracker':
        if (employeeName) {
          return <AttendanceTracker employeeName={employeeName} onLogout={handleLogout} />;
        }
        // Fallback to login if no name
        setView('login');
        return <Login onLogin={handleLogin} onAdminView={showAdminView} />;
      case 'login':
      default:
        return <Login onLogin={handleLogin} onAdminView={showAdminView} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-4 bg-slate-100 dark:bg-slate-900 font-sans text-slate-800 dark:text-slate-200">
      <header className="w-full max-w-4xl text-center py-6 md:py-8">
        <h1 className="text-3xl md:text-4xl font-bold tracking-wider text-slate-800 dark:text-slate-100">DEZTHETICS ATTENDANCE SYSTEM</h1>
      </header>
      <main className="w-full flex-grow flex items-center justify-center">
        {renderContent()}
      </main>
      <footer className="text-center mt-8 text-slate-500 dark:text-slate-400 text-sm">
        <p>Built with React & Tailwind CSS.</p>
      </footer>
    </div>
  );
};

export default App;