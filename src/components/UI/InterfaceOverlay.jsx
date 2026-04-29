import React from 'react';
import { useStore } from '../../store/useStore';
import { Shield, Sparkles, Box, X } from 'lucide-react';

const WeaponShopUI = () => (
  <div className="glass-panel animate-enter" style={{ width: '800px', maxWidth: '90%', display: 'flex', overflow: 'hidden' }}>
    <div style={{ flex: 1, padding: '2rem', borderRight: '1px solid var(--outline-variant)' }}>
      <h2 style={{ fontSize: '1.5rem', color: 'var(--primary)' }}>Weapon Shop</h2>
      <p className="label" style={{ marginBottom: '2rem' }}>Skills Armory // Lvl 99</p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {['React_Rapier.exe', 'Python_Phantasm.sh', 'ThreeJS_Tome.js'].map((skill, i) => (
          <div key={i} style={{ 
            padding: '1rem', 
            background: 'var(--surface-container-high)', 
            borderRadius: '8px',
            borderLeft: '2px solid var(--primary)',
            cursor: 'pointer'
          }}>
            <h4 style={{ fontFamily: 'var(--font-label)' }}>{skill}</h4>
            <div style={{ height: '4px', background: 'var(--surface-container)', marginTop: '8px', borderRadius: '2px' }}>
              <div style={{ height: '100%', background: 'var(--primary)', width: `${80 + i * 5}%`, borderRadius: '2px' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
    <div style={{ flex: 1, padding: '2rem', background: 'var(--surface-container-low)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
      <Shield size={64} color="var(--primary)" style={{ marginBottom: '1rem', filter: 'drop-shadow(0 0 10px var(--primary))' }} />
      <h3 style={{ marginBottom: '1rem' }}>React Rapier</h3>
      <p style={{ color: 'var(--on-surface-variant)', textAlign: 'center', marginBottom: '2rem' }}>
        A legendary frontend weapon with unparalleled responsiveness. Deals high critical damage to DOM latency.
      </p>
      <button className="btn-primary" style={{ width: '100%' }}>EQUIP_SKILL</button>
    </div>
  </div>
);

const MerchantShopUI = () => (
  <div className="glass-panel animate-enter" style={{ width: '600px', maxWidth: '90%', padding: '2rem' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
      <div>
        <h2 style={{ fontSize: '1.5rem', color: 'var(--secondary)' }}>Merchant Shop</h2>
        <p className="label">Freelance Services // Goods</p>
      </div>
      <Sparkles color="var(--secondary)" />
    </div>
    <div style={{ padding: '1.5rem', background: 'var(--surface-container-high)', borderRadius: '12px', marginBottom: '1.5rem' }}>
      <h3 style={{ marginBottom: '0.5rem' }}>Web Application Scroll</h3>
      <p style={{ color: 'var(--on-surface-variant)' }}>Full-stack web application development including UI layer spellcasting, database sigils, and server-side incantations.</p>
    </div>
    <div style={{ display: 'flex', gap: '1rem' }}>
      <button className="btn-primary" style={{ flex: 1, borderColor: 'var(--secondary)', color: 'var(--secondary)', boxShadow: '0 0 20px rgba(255, 171, 243, 0.2)' }}>PURCHASE</button>
      <button className="btn-primary" style={{ background: 'transparent', borderColor: 'var(--outline-variant)', color: 'var(--on-surface)' }}>INSPECT</button>
    </div>
  </div>
);

const MuseumUI = () => (
  <div className="glass-panel animate-enter" style={{ width: '800px', maxWidth: '90%', padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <div>
          <h2 style={{ fontSize: '2rem', color: 'var(--tertiary)' }}>PY_CHRONOS_V3</h2>
          <p className="label">Temporal Data Manipulation Engine</p>
        </div>
        <Box size={40} color="var(--tertiary)" />
      </div>
      
      <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem' }}>
        <div style={{ flex: 1 }}>
           <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=500" alt="Artifact" style={{ width: '100%', borderRadius: '8px', opacity: 0.8 }} />
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <span className="label" style={{ color: 'var(--tertiary)' }}>Efficiency</span>
            <div style={{ height: '8px', background: 'var(--surface-container)', marginTop: '4px', borderRadius: '4px' }}>
              <div style={{ height: '100%', background: 'var(--tertiary)', width: '98%', borderRadius: '4px', boxShadow: '0 0 10px var(--tertiary)' }} />
            </div>
          </div>
          <div>
            <span className="label" style={{ color: 'var(--tertiary)' }}>Scalability</span>
            <div style={{ height: '8px', background: 'var(--surface-container)', marginTop: '4px', borderRadius: '4px' }}>
              <div style={{ height: '100%', background: 'var(--tertiary)', width: '95%', borderRadius: '4px', boxShadow: '0 0 10px var(--tertiary)' }} />
            </div>
          </div>
          <p style={{ color: 'var(--on-surface-variant)', fontSize: '0.9rem', marginTop: '1rem' }}>
            A legendary artifact forged in the fires of Silicon Valley, capable of bending time and data to its will.
          </p>
        </div>
      </div>
      
      <button className="btn-primary" style={{ width: '100%', padding: '16px', borderColor: 'var(--tertiary)', color: 'var(--tertiary)', boxShadow: '0 0 20px rgba(105, 253, 93, 0.2)' }}>
        [ ACTIVATE_ARTIFACT ]
      </button>
  </div>
);

const LandingPortal = () => {
  const { setActiveUI } = useStore();
  return (
    <div className="glass-panel animate-enter" style={{ padding: '3rem', textAlign: 'center', background: 'rgba(13, 13, 22, 0.8)' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--primary)', textShadow: '0 0 20px var(--primary-container)' }}>Aether UI Portal</h1>
      <p style={{ marginBottom: '3rem', color: 'var(--on-surface-variant)' }}>Immersive JRPG Developer Portfolio</p>
      <button className="btn-primary" onClick={() => setActiveUI(null)} style={{ fontSize: '1.2rem', padding: '16px 32px' }}>
        ENTER_PORTAL
      </button>
    </div>
  )
}

export const InterfaceOverlay = () => {
  const { activeUI, setActiveUI, hoveredObject } = useStore();

  return (
    <div className="ui-layer">
      
      {/* 3D Object Hover Tooltip (follows center for now or fixed pos) */}
      {hoveredObject && !activeUI && (
        <div style={{ position: 'absolute', bottom: '20%', left: '50%', transform: 'translateX(-50%)', pointerEvents: 'none' }}>
           <div className="glass-panel" style={{ padding: '12px 24px' }}>
              <span className="label" style={{ color: 'var(--primary)' }}>TARGET: </span> {hoveredObject}
           </div>
        </div>
      )}

      {/* Close Button if UI is active */}
      {hoveredObject && activeUI && (
         <div style={{ position: 'absolute' }}></div> // Nullify hover text if modal is open
      )}

      {activeUI && activeUI !== 'landing' && (
        <button 
          onClick={() => setActiveUI(null)}
          style={{ position: 'absolute', top: '2rem', right: '2rem', background: 'transparent', border: 'none', color: 'var(--on-surface)', cursor: 'pointer' }}
        >
          <X size={32} />
        </button>
      )}

      {activeUI === 'landing' && <LandingPortal />}
      {activeUI === 'weapon' && <WeaponShopUI />}
      {activeUI === 'merchant' && <MerchantShopUI />}
      {activeUI === 'museum' && <MuseumUI />}
    </div>
  );
};
