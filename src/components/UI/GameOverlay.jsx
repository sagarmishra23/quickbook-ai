import React from 'react';
import { Menu, X } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { portfolioData } from '../../data/portfolioData';
import './GameOverlay.css';

function DistrictTooltip({ district, mode }) {
  return (
    <section className={`district-tooltip glass-shell ${mode === 'focus' ? 'is-focus' : ''}`}>
      <div className="district-tooltip__eyebrow">
        <span className="district-tooltip__dot" style={{ background: district.theme }} />
        {mode === 'focus' ? 'Nearby district' : 'Hovered district'}
      </div>
      <h2>{district.name}</h2>
      <p>{district.subtitle}</p>
      <ul>
        {district.sections[0].items.slice(0, 2).map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

function GuidePanel() {
  const guideTopic = useStore((state) => state.guideTopic);
  const setGuideTopic = useStore((state) => state.setGuideTopic);
  const currentTopic = portfolioData.guideBot.topics.find((topic) => topic.id === guideTopic) ?? portfolioData.guideBot.topics[0];

  return (
    <section className="guide-panel glass-shell">
      <div className="guide-panel__header">
        <div>
          <span className="guide-panel__kicker">{portfolioData.guideBot.title}</span>
          <h2>{portfolioData.guideBot.name}</h2>
        </div>
        <span className="guide-panel__badge">BOT</span>
      </div>

      <p className="guide-panel__greeting">{portfolioData.guideBot.greeting}</p>

      <div className="guide-panel__topics">
        {portfolioData.guideBot.topics.map((topic) => (
          <button
            key={topic.id}
            type="button"
            className={`guide-panel__topic ${topic.id === currentTopic.id ? 'is-active' : ''}`}
            onClick={() => setGuideTopic(topic.id)}
          >
            {topic.label}
          </button>
        ))}
      </div>

      <p className="guide-panel__summary">{currentTopic.summary}</p>
    </section>
  );
}

function MenuDrawer() {
  const visitedObjects = useStore((state) => state.visitedObjects);
  const setMenuOpen = useStore((state) => state.setMenuOpen);

  return (
    <aside className="menu-drawer glass-shell">
      <div className="menu-drawer__header">
        <div>
          <span className="menu-drawer__kicker">World Menu</span>
          <h2>Quick Guide</h2>
        </div>
        <button type="button" className="icon-button" onClick={() => setMenuOpen(false)}>
          <X size={18} />
        </button>
      </div>

      <div className="menu-drawer__section">
        <span className="menu-drawer__label">Controls</span>
        <ul>
          {portfolioData.controls.map((control) => (
            <li key={control}>{control}</li>
          ))}
        </ul>
      </div>

      <div className="menu-drawer__section">
        <span className="menu-drawer__label">Places</span>
        <div className="menu-drawer__chips">
          {portfolioData.districts.map((district) => (
            <div key={district.id} className={`menu-chip ${visitedObjects.includes(district.id) ? 'is-visited' : ''}`}>
              <span className="menu-chip__dot" style={{ background: district.theme }} />
              {district.name}
            </div>
          ))}
        </div>
      </div>

      <div className="menu-drawer__section">
        <span className="menu-drawer__label">Guide</span>
        <p>Find Vermilior near the start area for a simple explanation of each place.</p>
      </div>
    </aside>
  );
}

function BasketballPanel() {
  const basketballScore = useStore((state) => state.basketballScore);

  return (
    <section className="basketball-panel glass-shell">
      <div className="basketball-panel__kicker">Mini Game</div>
      <h2>Skycourt</h2>
      <p>Vermilior has transformed into a basketball. Click or press Space to shoot at the glowing hoop.</p>
      <div className="basketball-panel__score">Score: {basketballScore}</div>
    </section>
  );
}

export function GameOverlay() {
  const focusedObject = useStore((state) => state.focusedObject);
  const hoveredObject = useStore((state) => state.hoveredObject);
  const gameState = useStore((state) => state.gameState);
  const menuOpen = useStore((state) => state.menuOpen);
  const basketballActive = useStore((state) => state.basketballActive);
  const setMenuOpen = useStore((state) => state.setMenuOpen);

  const activeDistrictId = hoveredObject === 'vermilior' ? focusedObject : (focusedObject || hoveredObject);
  const activeDistrict = portfolioData.districts.find((district) => district.id === activeDistrictId);
  const tooltipMode = focusedObject ? 'focus' : 'hover';
  const showGuide = hoveredObject === 'vermilior' && !basketballActive;

  return (
    <div className="game-ui">
      {gameState === 'isekai' && (
        <>
          <aside className="player-badge glass-shell">
            <span className="player-badge__kicker">Adventurer</span>
            <h1>{portfolioData.identity.name}</h1>
            <div className="player-badge__meta">
              <span>Age {portfolioData.identity.age}</span>
              <span>{portfolioData.identity.location}</span>
            </div>
          </aside>

          <button type="button" className="icon-button icon-button--menu" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          {menuOpen && <MenuDrawer />}

          {activeDistrict && <DistrictTooltip district={activeDistrict} mode={tooltipMode} />}
          {showGuide && <GuidePanel />}
          {basketballActive && <BasketballPanel />}
        </>
      )}
    </div>
  );
}
