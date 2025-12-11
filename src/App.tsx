import React, { useState } from 'react';
import { SignupPage } from './pages/SignupPage';
import { LoginPage } from './pages/LoginPage';
import { QueuePage } from './pages/QueuePage';

type View = 'signup' | 'login' | 'queue';

const App: React.FC = () => {
  const [view, setView] = useState<View>('signup');

  return (
    <div>
      <nav
        style={{
          display: 'flex',
          gap: 8,
          padding: 8,
          borderBottom: '1px solid #ddd',
          marginBottom: 16,
        }}
      >
        <button onClick={() => setView('signup')}>Signup</button>
        <button onClick={() => setView('login')}>Login</button>
        <button onClick={() => setView('queue')}>Queue</button>
      </nav>

      {view === 'signup' && <SignupPage />}
      {view === 'login' && <LoginPage onLoggedIn={() => setView('queue')} />}
      {view === 'queue' && <QueuePage />}
    </div>
  );
};

export default App;
