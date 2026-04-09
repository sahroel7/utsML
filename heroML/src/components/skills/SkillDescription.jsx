import React from 'react';

const SkillDescription = ({ skill }) => {
  return (
    <div className="skill-description">
      <h3>
        {skill.name.toUpperCase()}
        {Array.isArray(skill.tag)
          ? skill.tag.map((t, i) => <span key={i} className="tag">{t}</span>)
          : <span className="tag">{skill.tag}</span>
        }
      </h3>
      <p className="skill-desc" dangerouslySetInnerHTML={{
        __html: skill.desc
          .replace(/\((\+\d+% Extra Physical Attack)\)/g, '<span class="extra-physical">($1)</span>')
          .replace(/Physical Damage/g, '<span class="physical-damage">Physical Damage</span>')
      }} />
      {skill.passive && (
        <p className="skill-desc" style={{ marginTop: '15px' }}>
          <strong>Passive:</strong> {skill.passive}
        </p>
      )}
      {skill.useAgain && (
        <p className="skill-desc" style={{ marginTop: '15px' }}>
          <strong>Use Again:</strong> {skill.useAgain}
        </p>
      )}
    </div>
  );
};

export default SkillDescription;
