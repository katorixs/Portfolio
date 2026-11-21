(() => {
  const root = document.querySelector('.project');
  if (!root) return;
  const asset = name => name.endsWith('.png')
    ? `../../assets/project1-${name.slice(0, -4)}.webp`
    : `../../assets/figma-${name}`;
  const image = (name, style = '', cls = '') => `<img class="${cls}" src="${asset(name)}" alt="" style="${style}">`;
  const at = (top, left, content, cls = '', extra = '') => `<section class="case129-block ${cls}" style="top:${top}px;left:${left}px;${extra}">${content}</section>`;
  const text = (title, body) => `<h2>${title}</h2><p>${body}</p>`;
  const chip = (title, body, top) => at(top, 130, `<h2 class="case129-chip">${title}</h2><p>${body}</p>`, 'case129-solution');
  const phone = (name, x, y, w = 282, h = 611) => image(name, `left:${x}px;top:${y}px;width:${w}px;height:${h}px`, 'case129-phone');
  const shot = (top, kind, content, extra = '') => at(top, 30, `<div class="case129-shot-inner">${content}</div>`, `case129-shot ${kind}`, extra);
  const decor = (name, x, y, w, h, transform = '') => `<img class="case129-decor" src="../../assets/project1-${name}.svg" alt="" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:${transform || 'none'}">`;
  const callout = (label, x, y, arrow, dx, dy, w, h, transform) => `<div class="case129-callout" style="left:${x}px;top:${y}px"><span class="case129-note">${label}</span><img class="case129-callout-arrow" src="../../assets/project1-${arrow}.svg" alt="" style="left:${dx}px;top:${dy}px;width:${w}px;height:${h}px;transform:${transform}"></div>`;
  const arrow = (name, x, y, boxW, boxH, w, h, transform) => `<span class="case129-figma-arrow" style="left:${x}px;top:${y}px;width:${boxW}px;height:${boxH}px"><img src="../../assets/project1-${name}.svg" alt="" style="width:${w}px;height:${h}px;transform:${transform}"></span>`;
  const label = (name, x, y) => `<span class="case129-figma-label case129-note" style="left:${x}px;top:${y}px">${name}</span>`;
  const notification = (heading, body, time, x, y) => `<div class="case129-notification" style="left:${x}px;top:${y}px"><img src="../../assets/project1-0a785.webp" alt=""><span><strong>${heading}</strong><small>${body}</small></span><time>${time}</time></div>`;
  const facts = [
    ['Задача', 'Спроектировать функцию «Совместный заказ» для Додо Пиццы, чтобы пользователи могли одновременно собирать корзину, добавлять свои блюда и удобно оплачивать заказ вместе'],
    ['Вводные', 'Сейчас заказ рассчитан на одного человека: при заказе на компанию приходится обсуждать блюда в переписке, вручную собирать общую корзину и отдельно договариваться об оплате'],
    ['Миссия пользователя', 'Упростить совместный заказ: дать каждому участнику возможность самостоятельно добавлять блюда в общую корзину, видеть выбор остальных и удобно оплачивать свою часть заказа'],
    ['Цель бизнеса', 'Повысить средний чек за счёт совместных заказов, привлечь новых пользователей через приглашения в общую корзину, увеличить удержание аудитории и её долгосрочную ценность для бизнеса']
  ];
  const survey = [
    ['47%', 'Неудобно ждать, пока все определятся', 47],
    ['77%', 'Хотят самостоятельно добавлять блюда', 77],
    ['61%', 'Хотят оплачивать только свою часть заказа', 61],
    ['72%', 'Считают общую корзину полезной', 72]
  ];
  root.className = 'project case129';
  root.style.height = '11520px';
  root.innerHTML = `
    <header class="case129-header"><a href="../../index.html" aria-label="Назад на главную"><span class="case129-back">‹</span> Назад</a><span>Екатерина Жиркова</span></header>
    ${at(180,130,`<div class="case129-title"><img src="${asset('0a785.png')}" alt=""><span><b>Додо Пицца</b><small>case study, 2026</small></span></div><h1>Совместный заказ</h1><p>Учебный проект по разработке фичи совместного заказа в приложении доставки еды Додо Пицца, которая позволяет создавать общую корзину, приглашать друзей, добавлять товары каждому участнику и выбирать удобный способ оплаты – за всех или каждый за себя</p><a class="case129-figma" target="_blank" rel="noopener noreferrer" href="https://www.figma.com/design/EmcM6BuNpGsSieiQiuiYVW/%D0%94%D0%BE%D0%B4%D0%BE-%D0%9F%D0%B8%D1%86%D1%86%D0%B0-%D0%9A%D0%B5%D0%B9%D1%81?node-id=1-12569&t=W89phi8FiZFuYzn0-1"><img class="case129-figma-symbol" src="../../assets/project1-figma-icon-new.svg" alt="">посмотреть в фигме</a>`,'case129-intro')}
    ${at(723,30,`<div class="case129-cover-glow"></div><img src="../../assets/project1-cover-phone-hi.webp" alt="Макет совместного заказа Додо Пиццы">`,'case129-cover')}
    ${at(1502,130,`<h2>О проекте</h2><div class="case129-facts">${facts.map(([title,body])=>`<div class="case129-fact"><h3>${title}</h3><p>${body}</p></div>`).join('')}</div>`,'case129-about')}
    ${at(2062,130,`<h2>Гипотезы и решения</h2><h3 class="case129-chip">Онбординг</h3><p>При запуске функции пользователям будут доступны истории, знакомящие с механикой совместного заказа. Также перед первым созданием общей корзины можно будет подробнее ознакомиться с правилами её использования</p>`,'case129-hypotheses')}
    ${shot(2366,'case129-soft',phone('86a1c.png',87,114)+phone('f5ac1.png',469,144)+phone('4d5c9.png',851,174))}
    ${shot(3136,'case129-orange',decor('bg-onboard2',-34,-35,1288,906,'rotate(180deg)')+phone('3bba2.png',278,144)+phone('d95d8.png',660,144))}
    ${chip('Точки входа','Пользователь может создать общую корзину с главного экрана приложения или из корзины. На этапе запуска функции на главном экране временно появятся истории и баннер, которые помогут познакомить пользователей с новой возможностью',3996)}
    ${shot(4196,'case129-orange',decor('bg-entry',-118,74,1455,1023)+phone('6e5a6.png',251,343,327,708)+phone('4da0b.png',668,144,282,611)+image('0ee6f.png','left:213px;top:380px;width:234px;height:289px','case129-overlay')+`<div class="case129-entry-banner"><div class="case129-entry-banner-copy"><strong>Заказывайте вместе!</strong><span>Создайте общую корзину и заказывайте вместе</span></div><img src="../../assets/project1-entry-basket.png" alt=""><span class="case129-entry-banner-close" aria-hidden="true">×</span></div>`)}
    ${chip('Создание корзины','При создании общей корзины пользователь выбирает способ оплаты и адрес доставки, а также может изменить её название и установить аватарку, чтобы сделать совместный заказ более персонализированным',5056)}
    ${shot(5232,'case129-orange',decor('bg-create',-120,-44,1455,1023)+phone('ba44e.png',87,114)+phone('e0cdb.png',469,144)+phone('c39dd.png',851,174))}
    ${chip('Приглашение','Участники заходят в общую корзину по ссылке или QR-коду<br>Если пользователь перейдёт по приглашению после оформления заказа, он увидит информационный экран с возможностью создать новый совместный заказ',6092)}
    ${shot(6292,'case129-soft',phone('6739b.png',278,144)+phone('5ca8f.png',660,144)+label('Активная ссылка',60,437)+arrow('invite2',103,322,148,135,78,134,'rotate(55.1deg) scaleY(-1)')+label('Неактивная ссылка',999,538)+arrow('invite3',959,449,126,99,56,116,'rotate(128.39deg) scaleY(.99) skewX(6.98deg)'))}
    ${chip('Общая корзина','В общей корзине отображается название, аватарка созданной группы, а также можно отслеживать статусы о готовности всех участников',7152)}
    ${shot(7304,'case129-soft',phone('57ea4.png',271,130,320,890)+phone('22f99.png',691,-280,257,1672)+callout('Скрытый список участников',60,494,'basket2',48,37,78,134,'rotate(-30deg)')+callout('Раскрытый список участников',919,444,'basket3',110,-117,56,116,'rotate(152deg) skewX(7deg)'))}
    ${chip('Дополнительный статус','При раздельной оплате появляется дополнительный статус ожидания оплаты участников. Выбранное создателем время доставки сохраняется в течение 10 минут. После оплаты всеми участниками заказ передаётся на кухню или его можно отменить',8164)}
    ${shot(8364,'case129-orange',decor('bg-additional',-118,-123,1455,1023,'rotate(180deg)')+phone('d5fe8.png',272,174)+phone('fb63d.png',658,114))}
    ${chip('Оплата создателем','Если заказ оплачивает создатель корзины, каждый участник должен подтвердить завершение выбора блюд кнопкой «Я готов». Если кто-то не подтвердил готовность, создатель может отправить напоминание или оформить заказ без этих участников',9224)}
    ${shot(9424,'case129-soft',phone('ee861.png',227,-96,350,758)+phone('a31f1.png',643,-97,350,759)+label('Участник',358,722)+arrow('payment2',115,574,243,217,120,219,'rotate(-56.16deg) scaleY(-1)')+label('Создатель',769,752)+arrow('payment3',867,597,216,216,103,214,'rotate(-121.51deg) scaleY(.99) skewX(6.98deg)'))}
    ${chip('Напоминания','Создатель общей корзины может напомнить участникам об оплате, чтобы сохранить выбранное время доставки',10284)}
    ${shot(10436,'case129-soft',phone('adb4a.png',475,-143,271,583)+phone('28428.png',475,460,271,580)+notification('Пора завершать заказ','Екатерина ждёт вас в совместном заказе','9:41 AM',409,623)+notification('Оплатите до 07:53 PM','Чтобы сохранить выбранное время доставки','07:43 PM',409,280)+label('Раздельная оплата',108,338)+arrow('reminder1',186,161,231,211,120,204,'rotate(55.1deg) scaleY(-1)')+label('Оплата создателем',929,662)+arrow('reminder2',812,517,198,155,87,176,'rotate(128.39deg) scaleY(.99) skewX(6.98deg)'))}
    ${at(11344,30,`<p>Буду рада стать частью вашей команды! <a href="mailto:zhirkovakatya190517@yandex.ru" aria-label="Написать Екатерине Жирковой по электронной почте"><img src="../../assets/home-96-footer-bubble.svg" alt=""></a></p>`,'case129-footer')}
  `;
  // The cover owns a scroll-length stage; following sections keep their original spacing.
  const baseHeight = 11520;
  const cover = root.querySelector('.case129-cover');
  const following = [...root.querySelectorAll('.case129-block')].filter(el => el !== cover && parseFloat(el.style.top) > 723);
  for (const el of following) el.dataset.baseTop = parseFloat(el.style.top);
  const stage = document.createElement('div');
  stage.className = 'case129-cover-stage';
  stage.setAttribute('aria-hidden', 'true');
  stage.innerHTML = `<div class="case129-cover-stage-glow"></div><img class="case129-cover-stage-image is-current" src="../../assets/project1-cover-phone-hi.webp" alt=""><img class="case129-cover-stage-image" src="../../assets/home-card-hover-1.png" alt=""><img class="case129-cover-stage-image" src="../../assets/home-card-hover-2.png" alt="">`;
  document.body.appendChild(stage);
  const stageImages = [...stage.querySelectorAll('.case129-cover-stage-image')];
  let stageStart = 0;
  let stageEnd = 0;
  let stageExtra = 0;
  let stageDesignHeight = baseHeight;
  let coverRectAtStart = null;
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const updateStage = () => {
    if (window.innerWidth <= 700 || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      stage.classList.remove('is-active');
      cover.style.visibility = '';
      return;
    }
    const y = window.scrollY;
    const active = y >= stageStart && y < stageEnd + innerHeight;
    stage.classList.toggle('is-active', active);
    cover.style.visibility = y >= stageStart ? 'hidden' : '';
    if (!active) return;
    const progress = clamp((y - stageStart) / stageExtra, 0, 1);
    const grow = clamp(progress / 0.24, 0, 1);
    const smooth = grow * grow * (3 - 2 * grow);
    const start = coverRectAtStart;
    const targetWidth = Math.min(innerWidth - 24, start.width * 1.03);
    const targetHeight = start.height * (targetWidth / start.width);
    const targetX = (innerWidth - targetWidth) / 2;
    const targetY = (innerHeight - targetHeight) / 2;
    const x = start.x + (targetX - start.x) * smooth;
    const top = start.y + (targetY - start.y) * smooth - Math.max(0, y - stageEnd);
    const width = start.width + (targetWidth - start.width) * smooth;
    const height = start.height + (targetHeight - start.height) * smooth;
    stage.style.left = `${x}px`;
    stage.style.top = `${top}px`;
    stage.style.width = `${width}px`;
    stage.style.height = `${height}px`;
    stage.style.borderRadius = `${20 + 2 * smooth}px`;
    const frame = progress < 0.38 ? 0 : progress < 0.68 ? 1 : 2;
    stageImages.forEach((img, i) => img.classList.toggle('is-current', i === frame));
    stage.style.opacity = '1';
  };
  const setupStage = () => {
    const enabled = innerWidth > 700 && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scale = innerWidth < 1280 ? innerWidth / 1280 : 1;
    stageExtra = enabled ? Math.round(innerHeight * 1.05) : 0;
    stageDesignHeight = baseHeight + stageExtra / scale;
    root.style.height = `${stageDesignHeight}px`;
    following.forEach(el => { el.style.top = `${Number(el.dataset.baseTop) + stageExtra / scale}px`; });
    const rect = cover.getBoundingClientRect();
    stageStart = Math.max(0, window.scrollY + rect.bottom - innerHeight);
    stageEnd = stageStart + stageExtra;
    coverRectAtStart = {x:rect.left,y:innerHeight - rect.height,width:rect.width,height:rect.height};
    updateStage();
  };
  setupStage();
  window.addEventListener('scroll', updateStage, {passive:true});
  const syncTabletHeight = () => {
    const app = document.querySelector('#app');
    const tablet = window.innerWidth > 700 && window.innerWidth < 1280;
    const scale = window.innerWidth / 1280;
    app.style.height = tablet ? `${stageDesignHeight * scale}px` : '';
    root.querySelector('.case129-footer').style.transform = tablet ? `scale(${1 / scale})` : '';
    root.querySelector('.case129-footer').style.transformOrigin = tablet ? 'top left' : '';
  };
  syncTabletHeight();
  window.addEventListener('resize', () => { setupStage(); syncTabletHeight(); });
  // Keep each shot's frame fixed while its contents ease through the scroll.
  const shotMotion = [...root.querySelectorAll('.case129-shot')].map(element => ({element, current:0}));
  let shotMotionFrame = 0;
  const renderShotMotion = () => {
    shotMotionFrame = 0;
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let moving = false;
    for (const item of shotMotion) {
      const rect = item.element.getBoundingClientRect();
      const visible = rect.bottom > 0 && rect.top < innerHeight;
      const progress = clamp((innerHeight - rect.top) / (innerHeight + rect.height), 0, 1);
      const target = !reduceMotion && innerWidth > 700 && visible ? (progress - 0.5) * 120 : 0;
      item.current += (target - item.current) * 0.18;
      if (Math.abs(target - item.current) < 0.1) item.current = target;
      else moving = true;
      item.element.style.setProperty('--shot-parallax-y', `${item.current.toFixed(2)}px`);
      item.element.style.setProperty('--shot-decor-y', `${(item.current * 0.32).toFixed(2)}px`);
    }
    if (moving) queueShotMotion();
  };
  const queueShotMotion = () => {
    if (!shotMotionFrame) shotMotionFrame = requestAnimationFrame(renderShotMotion);
  };
  window.addEventListener('scroll', queueShotMotion, {passive:true});
  window.addEventListener('resize', queueShotMotion);
  queueShotMotion();
})();
