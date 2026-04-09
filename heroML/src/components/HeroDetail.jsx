import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import SkillSection from '../components/SkillSection';
import './HeroDetail.css';

const HeroDetail = () => {
  const [activeTab, setActiveTab] = useState('SKILLS');
  const [activeSkill, setActiveSkill] = useState(0);

  // Data dummy (nanti bisa dari API/Props)
  const heroData = {
    name: "HAYABUSA",
    role: "ASSASSIN",
    image: "https://target-url-gambar-hero.jpg",
    skills: [
      { name: "Ninjutsu: Quad Shadow", type: "Blink", icon: "https://url-skill1.png", description: "Hayabusa berpindah ke arah bayangan..." },
      { name: "Ougi: Shadow Kill", type: "Burst", icon: "https://url-skill2.png", description: "Hayabusa menjadi bayangan dan menyerang lawan..." }
    ]
  };

  return (
    <div className="detail-container">
      <Sidebar 
        heroName={heroData.name} 
        role={heroData.role} 
        image={heroData.image} 
      />

      <main className="content-main">
        <nav className="tab-menu">
          <span 
            className={activeTab === 'SKILLS' ? 'active' : ''} 
            onClick={() => setActiveTab('SKILLS')}
          >SKILLS</span>
          <span 
            className={activeTab === 'COUNTERS' ? 'active' : ''} 
            onClick={() => setActiveTab('COUNTERS')}
          >COUNTERS</span>
        </nav>

        {activeTab === 'SKILLS' && (
          <SkillSection 
            skills={heroData.skills} 
            activeSkill={activeSkill} 
            setActiveSkill={setActiveSkill} 
          />
        )}
        
        {activeTab === 'COUNTERS' && (
          <div className="fade-in" style={{color: '#fff'}}>Konten Counter akan muncul di sini.</div>
        )}
      </main>
    </div>
  );
};

export default HeroDetail;