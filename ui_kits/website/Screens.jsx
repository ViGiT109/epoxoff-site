// Плиточник — Screen: Services + About + Contact

window.ServicesScreen = () => {
  const { SectionLabel, ServiceCard } = window;

  const TileIcon = (paths) => React.createElement('svg', { width: 28, height: 28, viewBox: '0 0 24 24', fill: 'none', stroke: '#C4622D', strokeWidth: 1.5, strokeLinecap: 'square' }, ...paths);

  const services = [
    {
      icon: TileIcon([React.createElement('rect', { key: 'a', x: 2, y: 2, width: 9, height: 9 }), React.createElement('rect', { key: 'b', x: 13, y: 2, width: 9, height: 9 }), React.createElement('rect', { key: 'c', x: 2, y: 13, width: 9, height: 9 }), React.createElement('rect', { key: 'd', x: 13, y: 13, width: 9, height: 9 })]),
      title: 'Укладка плитки',
      desc: 'Фартуки, санузлы, душевые поддоны, балконы. Запил под 45°. Любая сложность.',
      badge: 'Популярно',
    },
    {
      icon: TileIcon([React.createElement('path', { key: 'a', d: 'M4 12h16M12 4v16' }), React.createElement('circle', { key: 'b', cx: 12, cy: 12, r: 9 })]),
      title: 'Затирка швов',
      desc: 'Цементная и эпоксидная затирка. Шов в одну плоскость с плиткой. Гладкие ровные швы без изъянов.',
    },
    {
      icon: TileIcon([React.createElement('path', { key: 'a', d: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5' })]),
      title: 'Подготовка поверхностей',
      desc: 'Демонтаж старой плитки, выравнивание, грунтовка. Идеальное основание — залог результата.',
    },
    {
      icon: TileIcon([React.createElement('path', { key: 'a', d: 'M9 12l2 2 4-4' }), React.createElement('path', { key: 'b', d: 'M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z' })]),
      title: 'Удаление эпоксида',
      desc: 'Профессиональное удаление свежих (12–24ч) и застарелых (>24ч) эпоксидных остатков. Без царапин.',
    },
    {
      icon: TileIcon([React.createElement('path', { key: 'a', d: 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z' }), React.createElement('polyline', { key: 'b', points: '9 22 9 12 15 12 15 22' })]),
      title: 'Реставрация плитки',
      desc: 'Восстановление швов, очистка покрытий, устранение дефектов. Результат выглядит максимально качественно.',
    },
    {
      icon: TileIcon([React.createElement('line', { key: 'a', x1: 5, y1: 19, x2: 19, y2: 5 }), React.createElement('path', { key: 'b', d: 'M3 21l4-4' }), React.createElement('path', { key: 'c', d: 'M17 3l4 4' })]),
      title: 'Запил под 45°',
      desc: 'Точный запил плитки под углом 45° для идеальных углов, стыков и декоративных рамок.',
    },
  ];

  return React.createElement('section', {
    style: { background: '#F5F1EB', padding: '96px 48px' }
  },
    React.createElement('div', { style: { maxWidth: 1100, margin: '0 auto' } },
      React.createElement(SectionLabel, null, 'Услуги'),
      React.createElement('h2', { style: { fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300, color: '#1C1410', marginBottom: 48, maxWidth: 500, lineHeight: 1.2 } },
        'Всё для идеального результата'
      ),
      React.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 } },
        ...services.map((s, i) => React.createElement(ServiceCard, { key: i, ...s }))
      )
    )
  );
};

window.AboutScreen = () => {
  const { SectionLabel, Badge, Btn } = window;
  return React.createElement('section', {
    style: { background: '#FAFAF8', padding: '96px 48px', borderTop: '1px solid #E0D9CE' }
  },
    React.createElement('div', { style: { maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' } },
      React.createElement('div', null,
        React.createElement(SectionLabel, null, 'О мастере'),
        React.createElement('h2', { style: { fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 300, color: '#1C1410', marginBottom: 24, lineHeight: 1.2 } },
          'Опытный русский мастер'
        ),
        React.createElement('p', { style: { fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: '#4F4438', lineHeight: 1.7, marginBottom: 16 } },
          'Работаю с цементной и эпоксидной затиркой. Реставрация и затирка швов под ваши требования. Чисто и без разводов.'
        ),
        React.createElement('p', { style: { fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: '#4F4438', lineHeight: 1.7, marginBottom: 32 } },
          'Возможна затирка в одну плоскость с плиткой, без углубления. Гладкие и ровные швы без изъянов. Результат выглядит максимально качественно и дорого.'
        ),
        React.createElement('div', { style: { display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 32 } },
          ['Более 6 лет', 'Эпоксид', 'Запил 45°', 'Гарантия', 'Аккуратно'].map(t =>
            React.createElement(Badge, { key: t, variant: 'stone' }, t)
          )
        ),
        React.createElement(Btn, { variant: 'primary' }, 'Оставить заявку')
      ),
      React.createElement('div', { style: { position: 'relative' } },
        React.createElement('div', { style: { width: '100%', aspectRatio: '4/5', background: '#EDE8DF', border: '1px solid #E0D9CE', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' } },
          React.createElement('div', { style: { position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(#E0D9CE 1px, transparent 1px), linear-gradient(90deg, #E0D9CE 1px, transparent 1px)', backgroundSize: '32px 32px', opacity: 0.5 } }),
          React.createElement('div', { style: { textAlign: 'center', position: 'relative', zIndex: 1 } },
            React.createElement('div', { style: { fontFamily: "'Cormorant Garamond', serif", fontSize: '4rem', fontWeight: 300, color: '#C8BFB1', lineHeight: 1 } }, '📷'),
            React.createElement('div', { style: { fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: '#AA9D8E', marginTop: 8, letterSpacing: '0.1em' } }, 'Фото мастера')
          )
        ),
        React.createElement('div', { style: { position: 'absolute', bottom: -16, right: -16, background: '#C4622D', padding: '16px 20px', boxShadow: '0 4px 16px rgba(196,98,45,0.3)' } },
          React.createElement('div', { style: { fontFamily: "'Cormorant Garamond', serif", fontSize: '2rem', fontWeight: 500, color: 'white', lineHeight: 1 } }, '6+'),
          React.createElement('div', { style: { fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: 'rgba(255,255,255,0.7)', letterSpacing: '0.1em' } }, 'лет опыта')
        )
      )
    )
  );
};

window.ContactScreen = () => {
  const { SectionLabel, Btn } = window;
  const [form, setForm] = React.useState({ name: '', phone: '', message: '' });

  const inputStyle = {
    fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: '#1C1410',
    background: 'white', border: '1.5px solid #E0D9CE', borderRadius: 2,
    padding: '11px 14px', width: '100%', outline: 'none', boxSizing: 'border-box',
    transition: 'border-color 0.15s',
  };

  return React.createElement('section', {
    style: { background: '#1C1410', backgroundImage: 'linear-gradient(#352D24 1px, transparent 1px), linear-gradient(90deg, #352D24 1px, transparent 1px)', backgroundSize: '48px 48px', padding: '96px 48px' }
  },
    React.createElement('div', { style: { maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'start' } },
      React.createElement('div', null,
        React.createElement(SectionLabel, { dark: true }, 'Контакты'),
        React.createElement('h2', { style: { fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 300, color: '#FAFAF8', marginBottom: 24, lineHeight: 1.2 } },
          'Оставьте заявку — перезвоню'
        ),
        React.createElement('p', { style: { fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: '#8A7B6B', lineHeight: 1.7, marginBottom: 40 } },
          'Выезд на объект и оценка работ бесплатно. Работаю в Москве и области. Доступен в WhatsApp и Telegram.'
        ),
        React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 16 } },
          [['Телефон', '+7 (___) ___-__-__'], ['WhatsApp / Telegram', '@username'], ['Время работы', 'Пн–Вс, 8:00–20:00']].map(([k, v]) =>
            React.createElement('div', { key: k, style: { display: 'flex', gap: 16, alignItems: 'center', paddingBottom: 16, borderBottom: '1px solid #352D24' } },
              React.createElement('div', { style: { fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#6B5E50', width: 140, flexShrink: 0 } }, k),
              React.createElement('div', { style: { fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: '#C8BFB1' } }, v)
            )
          )
        )
      ),
      React.createElement('div', { style: { background: 'white', padding: 40, borderRadius: 2 } },
        React.createElement('h3', { style: { fontFamily: "'Cormorant Garamond', serif", fontSize: '1.5rem', fontWeight: 500, color: '#1C1410', marginBottom: 24 } }, 'Оставить заявку'),
        React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 14 } },
          React.createElement('input', { style: inputStyle, placeholder: 'Ваше имя', value: form.name, onChange: e => setForm({ ...form, name: e.target.value }) }),
          React.createElement('input', { style: inputStyle, placeholder: 'Телефон или мессенджер', value: form.phone, onChange: e => setForm({ ...form, phone: e.target.value }) }),
          React.createElement('textarea', { style: { ...inputStyle, minHeight: 100, resize: 'vertical' }, placeholder: 'Опишите задачу: тип плитки, площадь, особенности...', value: form.message, onChange: e => setForm({ ...form, message: e.target.value }) }),
          React.createElement(Btn, { variant: 'primary', size: 'lg', style: { width: '100%', justifyContent: 'center' } }, 'Отправить заявку'),
          React.createElement('p', { style: { fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: '#AA9D8E', textAlign: 'center', marginTop: 4 } }, 'Перезвоню в течение 30 минут')
        )
      )
    )
  );
};
