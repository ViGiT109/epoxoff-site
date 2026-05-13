// Плиточник — Website UI Kit
// Shared components: Nav, Footer, Buttons, Cards, Badges, Section labels

Object.assign(window, {

  // ── Logo mark ──────────────────────────────────────────────
  LogoMark: ({ size = 40, dark = false }) => {
    const bg = dark ? '#C4622D' : '#C4622D';
    return React.createElement('div', {
      style: { width: size, height: size, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }
    }, React.createElement('svg', { width: size * 0.54, height: size * 0.54, viewBox: '0 0 24 24', fill: 'none', stroke: 'white', strokeWidth: 2, strokeLinecap: 'square' },
      React.createElement('rect', { x: 2, y: 2, width: 9, height: 9 }),
      React.createElement('rect', { x: 13, y: 2, width: 9, height: 9 }),
      React.createElement('rect', { x: 2, y: 13, width: 9, height: 9 }),
      React.createElement('rect', { x: 13, y: 13, width: 9, height: 9 }),
    ));
  },

  // ── Logo ───────────────────────────────────────────────────
  Logo: ({ dark = false }) => {
    const fg = dark ? '#FAFAF8' : '#1C1410';
    const sub = dark ? '#8A7B6B' : '#8A7B6B';
    return React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' } },
      React.createElement(window.LogoMark, { size: 36, dark }),
      React.createElement('div', { style: { width: 1, height: 32, background: dark ? '#4F4438' : '#E0D9CE' } }),
      React.createElement('div', null,
        React.createElement('div', { style: { fontFamily: "'Cormorant Garamond', serif", fontSize: '1.25rem', fontWeight: 300, color: fg, lineHeight: 1, letterSpacing: '0.02em' } }, 'Плиточник'),
        React.createElement('div', { style: { fontFamily: "'DM Sans', sans-serif", fontSize: 9, fontWeight: 400, color: sub, letterSpacing: '0.18em', textTransform: 'uppercase', marginTop: 3 } }, 'Профессиональная укладка')
      )
    );
  },

  // ── Nav ────────────────────────────────────────────────────
  Nav: ({ activePage, onNav }) => {
    const [scrolled, setScrolled] = React.useState(false);
    React.useEffect(() => {
      const el = document.querySelector('.site-scroll') || window;
      const handler = () => setScrolled((el.scrollTop || el.scrollY || 0) > 20);
      el.addEventListener('scroll', handler);
      return () => el.removeEventListener('scroll', handler);
    }, []);

    const links = [
      { id: 'services', label: 'Услуги' },
      { id: 'about', label: 'О мастере' },
      { id: 'work', label: 'Работы' },
      { id: 'contact', label: 'Контакты' },
    ];

    const navStyle = {
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? 'rgba(28,20,16,0.97)' : 'transparent',
      borderBottom: scrolled ? '1px solid #4F4438' : '1px solid transparent',
      transition: 'background 0.3s ease, border-color 0.3s ease',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 48px', height: 64,
    };

    return React.createElement('nav', { style: navStyle },
      React.createElement(window.Logo, { dark: true }),
      React.createElement('div', { style: { display: 'flex', gap: 32, alignItems: 'center' } },
        ...links.map(l => React.createElement('a', {
          key: l.id, href: '#',
          onClick: e => { e.preventDefault(); onNav && onNav(l.id); },
          style: {
            fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 400,
            color: activePage === l.id ? '#C4622D' : '#C8BFB1',
            textDecoration: 'none', letterSpacing: '0.05em',
            transition: 'color 0.15s', cursor: 'pointer',
          }
        }, l.label)),
        React.createElement('button', {
          onClick: () => onNav && onNav('contact'),
          style: {
            fontFamily: "'DM Sans', sans-serif", fontSize: 12, fontWeight: 500,
            background: '#C4622D', color: 'white', border: 'none',
            padding: '9px 20px', cursor: 'pointer', letterSpacing: '0.05em',
            borderRadius: 2, transition: 'background 0.15s',
          }
        }, 'Оставить заявку')
      )
    );
  },

  // ── Btn ────────────────────────────────────────────────────
  Btn: ({ children, variant = 'primary', size = 'md', onClick, style: s }) => {
    const [hov, setHov] = React.useState(false);
    const base = { fontFamily: "'DM Sans', sans-serif", fontWeight: 500, letterSpacing: '0.04em', border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6, borderRadius: 2, transition: 'background 0.15s, color 0.15s', ...s };
    const sizes = { lg: { padding: '14px 28px', fontSize: 15 }, md: { padding: '10px 20px', fontSize: 13 }, sm: { padding: '7px 14px', fontSize: 11 } };
    const variants = {
      primary:   { background: hov ? '#A64E22' : '#C4622D', color: 'white' },
      secondary: { background: hov ? '#352D24' : '#1C1410', color: '#FAFAF8' },
      outline:   { background: hov ? '#F7E6DC' : 'transparent', color: '#C4622D', border: '1.5px solid #C4622D' },
      ghost:     { background: hov ? '#F5F1EB' : 'transparent', color: '#4F4438', border: '1.5px solid #E0D9CE' },
    };
    return React.createElement('button', { onClick, onMouseEnter: () => setHov(true), onMouseLeave: () => setHov(false), style: { ...base, ...sizes[size], ...variants[variant] } }, children);
  },

  // ── Badge ──────────────────────────────────────────────────
  Badge: ({ children, variant = 'stone' }) => {
    const variants = {
      stone:   { background: '#EDE8DF', color: '#6B5E50' },
      terra:   { background: '#F7E6DC', color: '#A64E22' },
      dark:    { background: '#1C1410', color: '#C8BFB1' },
      success: { background: '#E8F4EC', color: '#4A7C59' },
    };
    return React.createElement('span', {
      style: { display: 'inline-block', padding: '3px 10px', fontFamily: "'DM Sans', sans-serif", fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', borderRadius: 3, ...variants[variant] }
    }, children);
  },

  // ── SectionLabel ───────────────────────────────────────────
  SectionLabel: ({ children, dark = false }) => React.createElement('div', {
    style: { display: 'flex', alignItems: 'center', gap: 14, marginBottom: 40 }
  },
    React.createElement('div', { style: { width: 32, height: 2, background: '#C4622D' } }),
    React.createElement('span', { style: { fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: dark ? '#8A7B6B' : '#8A7B6B' } }, children)
  ),

  // ── ServiceCard ────────────────────────────────────────────
  ServiceCard: ({ icon, title, desc, badge }) => {
    const [hov, setHov] = React.useState(false);
    return React.createElement('div', {
      onMouseEnter: () => setHov(true), onMouseLeave: () => setHov(false),
      style: { background: 'white', border: `1px solid ${hov ? '#C4622D' : '#E0D9CE'}`, borderRadius: 2, padding: '28px 26px', transition: 'border-color 0.2s', cursor: 'default' }
    },
      badge && React.createElement(window.Badge, { variant: 'terra', style: { marginBottom: 14 } }, badge),
      React.createElement('div', { style: { marginBottom: 14 } }, icon),
      React.createElement('h3', { style: { fontFamily: "'DM Sans', sans-serif", fontSize: 16, fontWeight: 600, color: '#1C1410', marginBottom: 8 } }, title),
      React.createElement('p', { style: { fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#4F4438', lineHeight: 1.6, margin: 0 } }, desc)
    );
  },

  // ── Footer ─────────────────────────────────────────────────
  Footer: ({ onNav }) => React.createElement('footer', {
    style: {
      background: '#1C1410',
      backgroundImage: 'linear-gradient(#352D24 1px, transparent 1px), linear-gradient(90deg, #352D24 1px, transparent 1px)',
      backgroundSize: '48px 48px',
      padding: '48px', borderTop: '1px solid #4F4438',
      display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 32, flexWrap: 'wrap',
    }
  },
    React.createElement(window.Logo, { dark: true }),
    React.createElement('div', { style: { display: 'flex', gap: 48 } },
      React.createElement('div', null,
        React.createElement('div', { style: { fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#6B5E50', marginBottom: 12 } }, 'Услуги'),
        ['Укладка плитки', 'Затирка швов', 'Удаление эпоксида', 'Демонтаж'].map(s => React.createElement('div', { key: s, style: { fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#8A7B6B', marginBottom: 8, cursor: 'pointer' } }, s))
      ),
      React.createElement('div', null,
        React.createElement('div', { style: { fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#6B5E50', marginBottom: 12 } }, 'Контакты'),
        React.createElement('div', { style: { fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#8A7B6B', marginBottom: 8 } }, '+7 (___) ___-__-__'),
        React.createElement('div', { style: { fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#8A7B6B' } }, 'WhatsApp / Telegram')
      )
    ),
    React.createElement('div', { style: { width: '100%', borderTop: '1px solid #352D24', paddingTop: 24, fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: '#4F4438', display: 'flex', justifyContent: 'space-between' } },
      React.createElement('span', null, '© 2024 Плиточник'),
      React.createElement('span', null, 'Опыт более 6 лет')
    )
  ),
});
