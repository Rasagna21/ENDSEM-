import React, { useState, useEffect } from 'react';
import './GlobalHeader.css';

export function GlobalHeader() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="global-header">
      <div className="global-header-brand">
        <div className="brand-logo">
          <div className="logo-orb"></div>
        </div>
        <span className="brand-text">NexusTask Workflow</span>
      </div>
      
      <div className="global-header-right">
        <div className="system-status">
          <span className="status-dot"></span>
          <span className="status-text">System Online</span>
        </div>
        <div className="live-clock">
          {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
        </div>
      </div>
    </header>
  );
}
