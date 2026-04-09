export const heroData = {
  name: "Hayabusa",
  role: "Assassin",
  portrait: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_63cb1f44bf906b71767a000e38d8ab14.png",
  skills: [
    {
      id: 0,
      name: "Ninjutsu: Trace of Shadow",
      tag: "Buff",
      icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_1255ed2b33be690a777dce8a797557c1.png",
      desc: "Hayabusa's attacks apply a stack of Shadow Mark on hit (up to 4 stacks). Each stack lasts 6s and increases Hayabusa's damage to the enemy by 5%.",
      passive: ""
    },
    {
      id: 1,
      name: "Ninjutsu: Phantom Shuriken",
      tag: ["Damage", "Buff"],
      icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_2291f23ec06da9b9f312dd985bfd47a9.png",
      desc: "Hayabusa throws three returning shurikens in the target direction, each dealing 220 (+75% Extra Physical Attack) Physical Damage to enemies hit and slowing them by 35% for 2s. Enemies hit by multiple shurikens take 70% less damage after the first hit, and Creeps take 50% less damage after the first hit. Hayabusa restores 10 energy when hitting non-Minion enemies.",
      passive: "Hayabusa permanently gains 3% Spell Vamp."
    },
    {
      id: 2,
      name: "Ninjutsu: Quad Shadow",
      tag: ["Mobility", "Summon"],
      icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_76a4c1e8322ddec04759efa14a3ab3ff.png",
      desc: "Hayabusa dashes in the target direction and releases four phantoms that travel in separate directions. The phantoms will remain at the end of their paths or attach themselves to the first enemy hero hit, dealing 130 (+30% Extra Physical Attack) Physical Damage and slowing them by 40% for 2s. Hayabusa will immediately stop if he hits an enemy hero during the dash.",
      passive: "",
      useAgain: "Hayabusa teleports to a phantom's location and reduces the cooldown of Ninjutsu: Phantom Shuriken by 1s. If the phantom is attached to an enemy hero, he also deals 130 (+30% Extra Physical Attack) Physical Damage to the enemy."
    },
    {
      id: 3,
      name: "Ougi: Shadow Kill",
      tag: "Burst",
      icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_725ee5582eb697e37896e8a6b81442d9.png",
      desc: "Hayabusa blends into the shadows and launches 6 single-target attacks on enemies in the area, each dealing 140 (+32% Extra Physical Attack) Physical Damage. The attacks prioritize enemies with Shadow Mark and each will consume a mark to deal 90 (+40% Extra Physical Attack) extra Physical Damage. Shadow Kill does not apply Shadow Mark.",
      passive: ""
    }
  ],
  // Data untuk Tab Counters
  counters: [
    { rank: 1, score: "2.94", icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_1255ed2b33be690a777dce8a797557c1.png", heroName: "Kaja" },
    { rank: 2, score: "2.61", icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_2291f23ec06da9b9f312dd985bfd47a9.png", heroName: "Pharsa" },
    { rank: 3, score: "2.48", icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_76a4c1e8322ddec04759efa14a3ab3ff.png", heroName: "Khaleed" },
    { rank: 4, score: "2.25", icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_725ee5582eb697e37896e8a6b81442d9.png", heroName: "Lancelot" },
    { rank: 5, score: "1.77", icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_1255ed2b33be690a777dce8a797557c1.png", heroName: "Aurora" }
  ],
  counteredBy: [
    { rank: 1, score: "-3.08", icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_2291f23ec06da9b9f312dd985bfd47a9.png", heroName: "Saber" },
    { rank: 2, score: "-2.15", icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_76a4c1e8322ddec04759efa14a3ab3ff.png", heroName: "Natalia" },
    { rank: 3, score: "-1.91", icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_725ee5582eb697e37896e8a6b81442d9.png", heroName: "Helcurt" },
    { rank: 4, score: "-1.86", icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_1255ed2b33be690a777dce8a797557c1.png", heroName: "Fanny" },
    { rank: 5, score: "-1.83", icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_2291f23ec06da9b9f312dd985bfd47a9.png", heroName: "Ling" }
  ],
  winRate: "48.77",
  counterWinRate: "49.12",
  counterHeroPortrait: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_9cc074562291a02644a0ddae28eeaa42.png",
  // Data untuk Compatibility
  bestTeammates: [
    { rank: 1, score: "1.94", icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_1255ed2b33be690a777dce8a797557c1.png", heroName: "Tigreal" },
    { rank: 2, score: "1.10", icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_2291f23ec06da9b9f312dd985bfd47a9.png", heroName: "Franco" },
    { rank: 3, score: "0.88", icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_76a4c1e8322ddec04759efa14a3ab3ff.png", heroName: "Johnson" },
    { rank: 4, score: "0.72", icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_725ee5582eb697e37896e8a6b81442d9.png", heroName: "Atlas" },
    { rank: 5, score: "0.71", icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_1255ed2b33be690a777dce8a797557c1.png", heroName: "Khufra" }
  ],
  weakestTeammates: [
    { rank: 1, score: "-16.13", icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_2291f23ec06da9b9f312dd985bfd47a9.png", heroName: "Selena" },
    { rank: 2, score: "-12.56", icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_76a4c1e8322ddec04759efa14a3ab3ff.png", heroName: "Ling" },
    { rank: 3, score: "-9.53", icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_725ee5582eb697e37896e8a6b81442d9.png", heroName: "Lesley" },
    { rank: 4, score: "-8.33", icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_1255ed2b33be690a777dce8a797557c1.png", heroName: "Beatrix" },
    { rank: 5, score: "-7.02", icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_2291f23ec06da9b9f312dd985bfd47a9.png", heroName: "Wanwan" }
  ],
  compatibilityWinRate: "49.03",
  notCompatibleWinRate: "47.21",
  compatibilityHeroPortrait: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_76a4c1e8322ddec04759efa14a3ab3ff.png",
  notCompatibleHeroPortrait: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_1255ed2b33be690a777dce8a797557c1.png",
  // Data untuk Counter/Cooperate Relationship
  counterCoopData: {
    counters: {
      description: "Hayabusa counters squishy heroes that lack CC to shutdown the blinks from his 2nd Skill, and who are also easy targets for his Ultimate, such as Chang'e and Cecilion.",
      heroes: [
        { icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_2291f23ec06da9b9f312dd985bfd47a9.png", name: "Chang'e" },
        { icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_76a4c1e8322ddec04759efa14a3ab3ff.png", name: "Cecilion" }
      ]
    },
    counteredBy: {
      description: "Hayabusa is countered by heroes with targeted CC like Franco and Kaja who can lock him down before he can blink away.",
      heroes: [
        { icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_725ee5582eb697e37896e8a6b81442d9.png", name: "Franco" },
        { icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_1255ed2b33be690a777dce8a797557c1.png", name: "Kaja" }
      ]
    },
    compatibility: {
      description: "Hayabusa works best with Fighters like Lapu-Lapu and Alpha who can initiate with him to quickly focus down key targets.",
      heroes: [
        { icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_2291f23ec06da9b9f312dd985bfd47a9.png", name: "Lapu-Lapu" },
        { icon: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_76a4c1e8322ddec04759efa14a3ab3ff.png", name: "Alpha" }
      ]
    }
  }
};

export const comboData = {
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
