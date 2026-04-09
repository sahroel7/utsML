import React from 'react';
import SkillIcons from './skills/SkillIcons';
import SkillDescription from './skills/SkillDescription';
import SkillCombo from './skills/SkillCombo';

const Tabs = ({ activeTab, setActiveTab }) => {
  return (
    <nav className="tab-menu">
      <span className={activeTab === 'SKILLS' ? 'active' : ''} onClick={() => setActiveTab('SKILLS')}>SKILLS</span>
      <span className={activeTab === 'COUNTERS' ? 'active' : ''} onClick={() => setActiveTab('COUNTERS')}>COUNTERS</span>
      <span className={activeTab === 'GUIDES' ? 'active' : ''} onClick={() => setActiveTab('GUIDES')}>GUIDES</span>
    </nav>
  );
};

export default Tabs;
