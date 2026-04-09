import React from 'react';
import { heroData } from '../../data/heroData';

const SkillIcons = ({ activeSkill, setActiveSkill }) => {
  return (
    <div className="skill-icons-group">
      {heroData.skills.map((skill) => (
        <div
          key={skill.id}
          className={`icon-wrapper ${activeSkill.id === skill.id ? 'active' : ''}`}
          onClick={() => setActiveSkill(skill)}
        >
          <img src={skill.icon} alt={skill.name} />
        </div>
      ))}
    </div>
  );
};

export default SkillIcons;
