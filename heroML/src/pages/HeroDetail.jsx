import React, { useState } from 'react';
import './HeroDetail.css';

const HeroDetail = () => {
  // State untuk navigasi Tab Utama (SKILLS, COUNTERS, GUIDES)
  const [activeTab, setActiveTab] = useState('SKILLS');
  
  const heroData = {
    name: "Hayabusa",
    role: "Assassin",
    portrait: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_63cb1f44bf906b71767a000e38d8ab14.png",
    skills: [
      {
        id: 0,
        name: "Ninjutsu: Trace of Shadow",
        tag: "Buff",
        icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_1255ed2b33be690a777dce8a797557c1.png",
        desc: "Hayabusa's attacks apply a stack of Shadow Mark on hit (up to 4 stacks). Each stack lasts 6s and increases Hayabusa's damage to the enemy by 5%."
      },
      {
        id: 1,
        name: "Ninjutsu: Phantom Shuriken",
        tag: "AoE | Slow Down",
        icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_2291f23ec06da9b9f312dd985bfd47a9.png",
        desc: "Hayabusa shoots 3 shurikens forward that spread out, dealing Physical Damage to enemies hit and slowing them by 35% for 2s."
      },
      {
        id: 2,
        name: "Ninjutsu: Quad Shadow",
        tag: "Blink | Burst",
        icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_76a4c1e8322ddec04759efa14a3ab3ff.png",
        desc: "Hayabusa dashes in a designated direction and releases 4 shadows in 4 directions. Hayabusa can teleport to these shadows."
      },
      {
        id: 3,
        name: "Ougi: Shadow Kill",
        tag: "Burst",
        icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_725ee5582eb697e37896e8a6b81442d9.png",
        desc: "Hayabusa blends into the shadows and launches 6 single-target attacks on enemies in th Extra Physical Attack) Physical Damage. The attacks prioritize enemies with Shadow Mark and each will consume a mark to deal extra Physical Damage."
      }
    ],
    // Data untuk Tab Counters
    counters: [
      { rank: 1, score: "3.01", icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_1255ed2b33be690a777dce8a797557c1.png" }, // Contoh icon
      { rank: 2, score: "2.49", icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_2291f23ec06da9b9f312dd985bfd47a9.png" },
      { rank: 3, score: "2.21", icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_76a4c1e8322ddec04759efa14a3ab3ff.png" },
      { rank: 4, score: "2.15", icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_725ee5582eb697e37896e8a6b81442d9.png" },
      { rank: 5, score: "2.02", icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_1255ed2b33be690a777dce8a797557c1.png" }
    ]
  };

  const comboData = {
    teamfight: [
      "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_76a4c1e8322ddec04759efa14a3ab3ff.png", 
      "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_2291f23ec06da9b9f312dd985bfd47a9.png", 
      "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_76a4c1e8322ddec04759efa14a3ab3ff.png", 
      "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_725ee5582eb697e37896e8a6b81442d9.png", 
      "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_2291f23ec06da9b9f312dd985bfd47a9.png", 
      "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_76a4c1e8322ddec04759efa14a3ab3ff.png", 
    ],
    laning: [
      "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_76a4c1e8322ddec04759efa14a3ab3ff.png",
      "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_2291f23ec06da9b9f312dd985bfd47a9.png",
      "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_76a4c1e8322ddec04759efa14a3ab3ff.png",
      "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_76a4c1e8322ddec04759efa14a3ab3ff.png",
      "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_76a4c1e8322ddec04759efa14a3ab3ff.png",
      "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_725ee5582eb697e37896e8a6b81442d9.png",
    ]
  };

  const [activeSkill, setActiveSkill] = useState(heroData.skills[0]);

  return (
    <div className="detail-container">
      {/* --- KOLOM KIRI (Sidebar) --- */}
      <aside className="sidebar-hero">
        <div className="card">
          <img src={heroData.portrait} alt={heroData.name} className="hero-img" />
          <div className="hero-info">
            <h2>{heroData.name.toUpperCase()}</h2>
            <p>{heroData.role.toUpperCase()}</p>
          </div>
        </div>
      </aside>

      {/* --- KOLOM KANAN --- */}
      <main className="content-main">
        {/* Navigasi Tab */}
        <nav className="tab-menu">
          <span className={activeTab === 'SKILLS' ? 'active' : ''} onClick={() => setActiveTab('SKILLS')}>SKILLS</span>
          <span className={activeTab === 'COUNTERS' ? 'active' : ''} onClick={() => setActiveTab('COUNTERS')}>COUNTERS</span>
          <span className={activeTab === 'GUIDES' ? 'active' : ''} onClick={() => setActiveTab('GUIDES')}>GUIDES</span>
        </nav>

        {/* --- KONTEN TAB SKILLS --- */}
        {activeTab === 'SKILLS' && (
          <div className="tab-content fade-in">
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

            <div className="skill-description">
              <h3>
                {activeSkill.name.toUpperCase()}
                <span className="tag">{activeSkill.tag}</span>
              </h3>
              <p className="skill-desc">{activeSkill.desc}</p>
            </div>

            <hr className="divider" />

            <div className="extra-section skill-priority">
              <h4>SKILL PRIORITY</h4>
              <p>Upgrade Skill 1 at Level 1 and prioritize upgrading Skill 1 with Skill 2 as backup. Upgrade the Ultimate whenever it is available.</p>
            </div>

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
          </div>
        )}

        {/* --- KONTEN TAB COUNTERS --- */}
        {activeTab === 'COUNTERS' && (
          <div className="tab-content fade-in counters-content">
            <h3>Counter Relationship</h3>
            <div className="counter-main-box">
              <div className="counter-nav-sub">
                <span className="active">Best Counters</span>
                <span>Most Countered by</span>
              </div>
              
              <div className="counter-flex-area">
                <div className="counter-visual">
                  <div className="vs-portrait hero-vs"><img src={heroData.portrait} alt="Hayabusa" /> <div className="win-rate">48.80% Winning</div></div>
                  <div className="vs-portrait enemy-vs"><img src="https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_9cc074562291a02644a0ddae28eeaa42.png" alt="Saber" /> <div className="win-rate">52.62% Winning</div></div>
                </div>
                
                <div className="counter-ranking-list">
                  <div className="rank-header"><span>Best Counters</span> <span>Counter Score</span></div>
                  {heroData.counters.map((item, idx) => (
                    <div className="rank-item" key={idx}>
                      <span className="num">{item.rank}</span>
                      <img src={item.icon} alt="hero" />
                      <span className="score">{item.score}</span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="footer-note">The following displays the hero's overall win rate in MLBB. The higher the Counter Score, the more the selected hero is countered.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default HeroDetail;