// TopBar — breadcrumbs + advisor user menu

import React from 'react';

export const TopBar = ({ crumbs = [], advisor }) => (
  <header className="topbar">
    <nav className="crumbs">
      {crumbs.map((c, i) => {
        const isLast = i === crumbs.length - 1;
        return (
          <React.Fragment key={i}>
            {isLast ? (
              <span className="current">{c.label}</span>
            ) : (
              <button onClick={c.onClick}>{c.label}</button>
            )}
            {!isLast && <span className="sep">›</span>}
          </React.Fragment>
        );
      })}
    </nav>
    <div className="topbar-spacer" />
    <div className="topbar-user">
      <div className="meta">
        <div className="name">{advisor.name}</div>
        <div className="role">{advisor.role}</div>
      </div>
      <div className="avatar">{advisor.initials}</div>
    </div>
  </header>
);
