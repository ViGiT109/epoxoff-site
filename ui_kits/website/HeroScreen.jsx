// Плиточник — Screen: Hero

window.HeroScreen = () => {
  const { Btn, SectionLabel, Badge } = window;

  return React.createElement('section', {
    style: {
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      background: '#1C1410',
      backgroundImage: 'linear-gradient(#352D24 1px, transparent 1px), linear-gradient(90deg, #352D24 1px, transparent 1px)',
      backgroundSize: '48px 48px',
      padding: '120px 48px 80px',
      position: 'relative', overflow: 'hidden',
    }
  },
    // Accent square decorations
    React.createElement('div', { style: { position: 'absolute', top: 80, right: 80, width: 200, height: 200, border: '1px solid #4F4438', opacity: 0.4 } }),
    React.createElement('div', { style: { position: 'absolute', top: 104, right: 104, width: 200, height: 200, border: '1px solid #C4622D', opacity: 0.15 } }),
    React.createElement('div', { style: { position: 'absolute', bottom: -40, left: -40, width: 300, height: 300, background: '#C4622D', opacity: 0.04, borderRadius: 0 } }),

    React.createElement('div', { style: { maxWidth: 700, position: 'relative', zIndex: 1 } },
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 14, marginBottom: 36 } },
        React.createElement('div', { style: { width: 32, height: 2, background: '#C4622D' } }),
        React.createElement('span', { style: { fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8A7B6B' } }, 'Мастер по плитке · Более 6 лет'),
      ),

      React.createElement('h1', { style: { fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 300, color: '#FAFAF8', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: 12 } },
        'Укладка плитки',
        React.createElement('br'),
        React.createElement('span', { style: { color: '#C4622D' } }, 'любой сложности')
      ),

      React.createElement('p', { style: { fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: '#8A7B6B', lineHeight: 1.65, maxWidth: 520, marginBottom: 40, marginTop: 20 } },
        'Фартуки, санузлы, душевые поддоны, балконы. Запил под 45°. Демонтаж и подготовка поверхностей. Качество и надёжность гарантирую.'
      ),

      React.createElement('div', { style: { display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 56 } },
        React.createElement(Btn, { variant: 'primary', size: 'lg' }, 'Оставить заявку'),
        React.createElement(Btn, { variant: 'ghost', size: 'lg', style: { color: '#C8BFB1', borderColor: '#4F4438' } }, 'Смотреть работы')
      ),

      React.createElement('div', { style: { display: 'flex', gap: 0, borderTop: '1px solid #352D24', paddingTop: 32 } },
        [['6+', 'лет опыта'], ['45°', 'запил'], ['100%', 'гарантия']].map(([num, lbl], i) =>
          React.createElement('div', { key: i, style: { paddingRight: 32, marginRight: 32, borderRight: i < 2 ? '1px solid #352D24' : 'none' } },
            React.createElement('div', { style: { fontFamily: "'Cormorant Garamond', serif", fontSize: '2rem', fontWeight: 500, color: '#C4622D', lineHeight: 1 } }, num),
            React.createElement('div', { style: { fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: '#6B5E50', marginTop: 4, letterSpacing: '0.05em' } }, lbl)
          )
        )
      )
    )
  );
};
