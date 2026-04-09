import React, { useState } from 'react';
import './HeroDetail.css';
import { heroData, comboData } from '../data/heroData';
import { Tabs, SkillIcons, SkillDescription, SkillCombo } from '../components';

const HeroDetail = () => {
  // State untuk navigasi Tab Utama (SKILLS, COUNTERS, GUIDES)
  const [activeTab, setActiveTab] = useState('SKILLS');
  // State untuk sub-tab di Counters
  const [counterSubTab, setCounterSubTab] = useState('Best Counters');
  // State untuk sub-tab di Compatibility
  const [compatibilitySubTab, setCompatibilitySubTab] = useState('Compatibility');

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
        <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* --- KONTEN TAB SKILLS --- */}
        {activeTab === 'SKILLS' && (
          <div className="tab-content fade-in">
            <SkillIcons activeSkill={activeSkill} setActiveSkill={setActiveSkill} />
            <SkillDescription skill={activeSkill} />

            <hr className="divider" />

            <div className="extra-section skill-priority">
              <h4>SKILL PRIORITY</h4>
              <p>Upgrade Skill 1 at Level 1 and prioritize upgrading Skill 1 with Skill 2 as backup. Upgrade the Ultimate whenever it is available.</p>
            </div>

            <SkillCombo comboData={comboData} />
          </div>
        )}

        {/* --- KONTEN TAB COUNTERS --- */}
        {activeTab === 'COUNTERS' && (
          <div className="tab-content fade-in counters-content">
            {/* Counter Relationship Section */}
            <h3 className="section-title">Counter Relationship</h3>
            <div className="counter-main-box">
              <div className="counter-nav-sub">
                <span className={counterSubTab === 'Best Counters' ? 'active' : ''} onClick={() => setCounterSubTab('Best Counters')}>Best Counters</span>
                <span className={counterSubTab === 'Most Countered by' ? 'active' : ''} onClick={() => setCounterSubTab('Most Countered by')}>Most Countered by</span>
              </div>

              <div className="counter-flex-area">
                <div className="counter-visual">
                  <div className="vs-portrait hero-vs">
                    <img src={heroData.portrait} alt="Hayabusa" />
                    <div className="win-rate"><span>{heroData.winRate}%</span>Winning</div>
                  </div>
                  <div className="vs-portrait enemy-vs">
                    <img src={heroData.counterHeroPortrait} alt="Counter Hero" />
                    <div className="win-rate"><span>{heroData.counterWinRate}%</span>Winning</div>
                  </div>
                </div>

                <div className="counter-ranking-list">
                  <div className="rank-header">
                    <span>{counterSubTab}</span>
                    <span>Counter Score</span>
                  </div>
                  {(counterSubTab === 'Best Counters' ? heroData.counters : heroData.counteredBy).map((item, idx) => (
                    <div className="rank-item" key={idx}>
                      <span className="num">{item.rank}</span>
                      <img src={item.icon} alt={item.heroName || "hero"} title={item.heroName} />
                      <span className="score">{item.score}</span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="footer-note">The following displays the hero's overall win rate in MLBB. The higher the Counter Score, the more the selected hero is countered.</p>
            </div>

            {/* Compatibility Section */}
            <h3 className="section-title">Compatibility</h3>
            <div className="counter-main-box">
              <div className="counter-nav-sub">
                <span className={compatibilitySubTab === 'Compatibility' ? 'active' : ''} onClick={() => setCompatibilitySubTab('Compatibility')}>Compatibility</span>
                <span className={compatibilitySubTab === 'Not Compatible' ? 'active' : ''} onClick={() => setCompatibilitySubTab('Not Compatible')}>Not Compatible</span>
              </div>

              <div className="counter-flex-area">
                <div className="counter-visual">
                  <div className="vs-portrait hero-vs">
                    <img src={heroData.portrait} alt="Hayabusa" />
                    <div className="win-rate"><span>{heroData.winRate}%</span>Winning</div>
                  </div>
                  <div className="vs-portrait enemy-vs">
                    <img src={compatibilitySubTab === 'Compatibility' ? heroData.compatibilityHeroPortrait : heroData.notCompatibleHeroPortrait} alt="Teammate Hero" />
                    <div className="win-rate"><span>{compatibilitySubTab === 'Compatibility' ? heroData.compatibilityWinRate : heroData.notCompatibleWinRate}%</span>Winning</div>
                  </div>
                </div>

                <div className="counter-ranking-list">
                  <div className="rank-header">
                    <span>{compatibilitySubTab === 'Compatibility' ? 'Best Teammates' : 'Weakest Teammates'}</span>
                    <span>Teammate Score</span>
                  </div>
                  {(compatibilitySubTab === 'Compatibility' ? heroData.bestTeammates : heroData.weakestTeammates).map((item, idx) => (
                    <div className="rank-item" key={idx}>
                      <span className="num">{item.rank}</span>
                      <img src={item.icon} alt={item.heroName || "hero"} title={item.heroName} />
                      <span className="score">{item.score}</span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="footer-note">The higher the Teammate Score, the better they fit on the same team.</p>
            </div>

            {/* Counter/Cooperate Relationship Section */}
            <h3 className="section-title">Counter/Cooperate Relationship</h3>
            <div className="counter-coop-container">
              {/* Counters */}
              <div className="counter-coop-box">
                <div className="counter-coop-header">Counters</div>
                <div className="counter-coop-content">
                  <div className="counter-coop-description">
                    {heroData.counterCoopData.counters.description}
                  </div>
                  <div className="counter-coop-heroes">
                    <div className="hero-label">Hero</div>
                    <div className="hero-icons">
                      {heroData.counterCoopData.counters.heroes.map((hero, idx) => (
                        <img key={idx} src={hero.icon} alt={hero.name} title={hero.name} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Countered by */}
              <div className="counter-coop-box">
                <div className="counter-coop-header">Countered by</div>
                <div className="counter-coop-content">
                  <div className="counter-coop-description">
                    {heroData.counterCoopData.counteredBy.description}
                  </div>
                  <div className="counter-coop-heroes">
                    <div className="hero-label">Hero</div>
                    <div className="hero-icons">
                      {heroData.counterCoopData.counteredBy.heroes.map((hero, idx) => (
                        <img key={idx} src={hero.icon} alt={hero.name} title={hero.name} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Compatibility */}
              <div className="counter-coop-box">
                <div className="counter-coop-header">Compatibility</div>
                <div className="counter-coop-content">
                  <div className="counter-coop-description">
                    {heroData.counterCoopData.compatibility.description}
                  </div>
                  <div className="counter-coop-heroes">
                    <div className="hero-label">Hero</div>
                    <div className="hero-icons">
                      {heroData.counterCoopData.compatibility.heroes.map((hero, idx) => (
                        <img key={idx} src={hero.icon} alt={hero.name} title={hero.name} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default HeroDetail;