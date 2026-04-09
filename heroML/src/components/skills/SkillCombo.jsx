import React from 'react';

const SkillCombo = ({ comboData }) => {
  return (
    <div className="combo-box">
      <div className="combo-header">
        <h4>Skill Combo</h4>
      </div>
      <div className="combo-sub-section">
        <h5>TEAMFIGHT COMBOS</h5>
        <div className="combo-flow">
          {comboData.teamfight.map((icon, index) => (
            <React.Fragment key={`tf-${index}`}>
              <div className="combo-icon-wrapper">
                <img src={icon} alt="skill" />
              </div>
              {index < comboData.teamfight.length - 1 && <span className="combo-arrow">»</span>}
            </React.Fragment>
          ))}
        </div>
        <p className="combo-desc">In teamfights, Hayabusa should use his 2nd Skill...</p>
      </div>
      <div className="combo-sub-section">
        <h5>LANING COMBOS</h5>
        <div className="combo-flow">
          {comboData.laning.map((icon, index) => (
            <React.Fragment key={`ln-${index}`}>
              <div className="combo-icon-wrapper">
                <img src={icon} alt="skill" />
              </div>
              {index < comboData.laning.length - 1 && <span className="combo-arrow">»</span>}
            </React.Fragment>
          ))}
        </div>
        <p className="combo-desc">In the laning phase, use Hayabusa's 2nd Skill...</p>
      </div>
    </div>
  );
};

export default SkillCombo;
