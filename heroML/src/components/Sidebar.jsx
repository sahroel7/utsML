import React from 'react';

const Sidebar = ({ heroName, role, image }) => {
  return (
    <aside className="sidebar-hero">
      <div className="card">
        <img src={image} alt={heroName} className="hero-img" />
        <div className="hero-info">
          <h2>{heroName}</h2>
          <p>{role}</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;