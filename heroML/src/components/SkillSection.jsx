import React from 'react';

const SkillSection = ({ skills, activeSkill, setActiveSkill }) => {
  const currentSkill = skills[activeSkill];

  return (
    <section className="content-section fade-in">
      <div className="skill-icons-group">
        {skills.map((skill, index) => (
          <div 
            key={index} 
            className={`icon-wrapper ${activeSkill === index ? 'active' : ''}`}
            onClick={() => setActiveSkill(index)}
          >
            <img src={skill.icon} alt={skill.name} />
          </div>
        ))}
      </div>

      <div className="skill-description">
        <h3>{currentSkill.name} <span className="tag">{currentSkill.type}</span></h3>
        <p className="skill-desc">{currentSkill.description}</p>
      </div>
    </section>
  );
};

export default SkillSection;