/* ==================== LANGUAGE DATA ==================== */
const T = {
  ka:{
    nav_home:'მთავარი',nav_srv:'სერვისები',nav_proj:'პროექტები',
    nav_about:'ჩვენ შესახებ',nav_contact:'კონტაქტი',
    hero_badge:'პრემიუმ ზედაპირის ინჟინერია',
    hero_t1:'KIZO',hero_t2:'GROUP',
    hero_sub:'სიზუსტე \u00a0·\u00a0 გამძლეობა \u00a0·\u00a0 სუფთა შესრულება',
    hero_cta1:'სერვისები',hero_cta2:'პროექტები',
    scroll:'გადაახვიეთ',
    stat1_lbl:'წლიანი გამოცდილება',stat2_lbl:'დასრულებული პროექტი',
    stat3_lbl:'სპეციალისტი',stat4_lbl:'ქვეყანა',
    srv_label:'ჩვენი სერვისები',
    srv_title:'რას\nგთავაზობთ',
    srv_desc:'Kizo Group ასრულებს იატაკის მოჭიმვას, ბეტონის მოპრიალებას და ზედაპირის აღდგენას საცხოვრებელ, კომერციულ და ინდუსტრიულ ობიექტებზე.',
    srv_cta:'კონსულტაციის დაჯავშნა',
    gal_label:'ჩვენი პროექტები',
    gal_title:'შესრულებული\nსამუშაოები',
    ab_label:'Kizo Group-ის შესახებ',
    ab_title:'სიზუსტე ჩვენი\nსტანდარტია',
    ab_corner:'წლიანი გამოცდილება',
    ab_desc:'Kizo Group მუშაობს ხარისხის მკაცრი კონტროლით, დისციპლინირებული პროცესით და სუფთა ჩაბარების სტანდარტით. თანამედროვე ტექნიკას ვაერთიანებთ პრაქტიკულ გამოცდილებასთან, რომ მივიღოთ უფრო ძლიერი და ხანგრძლივი ზედაპირები.',
    cta_label:'კონტაქტი',
    cta_title:'განვაახლოთ\nთქვენი ზედაპირი',
    cta_desc:'სწრაფი კონსულტაცია და პროექტის შეფასება 24 საათში',
    cta_btn:'დაუკავშირდით Kizo Group-ს',
    cta_btn_fb:'ეწვიეთ Facebook გვერდს',
    cta_btn_phone:'დარეკეთ: +995 555 12 34 56',
    cc1_lbl:'მომსახურების ზონა',cc1_val:'თბილისი, საქართველო',
    cc2_lbl:'ტელეფონი',cc3_lbl:'ელ-ფოსტა',
    ft_desc:'იატაკის მოჭიმვა, ბეტონის მოპრიალება და ზედაპირის აღდგენა გრძელვადიანი შედეგისთვის.',
    ft_h1:'სერვისები',ft_h2:'კომპანია',ft_h3:'კონტაქტი',
    ft_about:'ჩვენ შესახებ',ft_proj:'პროექტები',
    ft_careers:'რატომ Kizo',ft_cert:'ხარისხის სტანდარტები',
    ft_addr:'თბილისი, საქართველო',ft_hours:'ორშ-შაბ: 09:00-19:00',
    ft_copy:'© 2026 KIZO GROUP. ყველა უფლება დაცულია.',
    ft_reg:'ზედაპირის ინჟინერიის განყოფილება',
    services:[
      {t:'იატაკის მოჭიმვა',d:'სტრუქტურული მოჭიმვა და გასწორება უფრო მყარი, სტაბილური და დატვირთვაგამძლე ბეტონის ბაზისთვის.',ico:'strengthen'},
      {t:'ბეტონის მოპრიალება',d:'მრავალსაფეხურიანი მოპრიალება სუფთა ვიზუალის, მარტივი მოვლის და პრემიუმ დასრულებისთვის.',ico:'floor'},
      {t:'ზედაპირის აღდგენა',d:'ძველი ან დაზიანებული ფილების აღდგენა თანამედროვე პროცესებითა და ზუსტი სამუშაოთი.',ico:'restore'},
      {t:'ბზარისა და ნაკერის შეკეთება',d:'ლოკალური შეკეთება ბზარის ზრდის შესაჩერებლად და ზედაპირის სიცოცხლის ციკლის გასაზრდელად.',ico:'crack'},
      {t:'ტენგან დაცვა',d:'დამცავი სისტემები ტენის შეღწევის შესამცირებლად და იატაკის სტაბილურობის შესანარჩუნებლად.',ico:'water'},
      {t:'ფუნდამენტის სტაბილიზაცია',d:'საყრდენი და გამაგრების გადაწყვეტილებები დასუსტებული კონსტრუქციული ზონებისთვის.',ico:'found'}
    ],
    gallery:[
      {t:'საწყობის იატაკის განახლება',sub:'თბილისი · 2025',tag:'ინდუსტრიული',c1:'#1a2540',c2:'#2d3a5f',img:'./assets/gallery/gallery-01.png'},
      {t:'კომერციული ზედაპირის დახვეწა',sub:'თბილისი · 2024',tag:'კომერციული',c1:'#0d2e35',c2:'#1a4a52',img:'./assets/gallery/gallery-02.png'},
      {t:'კერძო გარაჟის მოპრიალება',sub:'რუსთავი · 2025',tag:'საცხოვრებელი',c1:'#2a1a0d',c2:'#3d2810',img:'./assets/gallery/gallery-03.png'},
      {t:'შოურუმის იატაკის დასრულება',sub:'ბათუმი · 2024',tag:'რიტეილი',c1:'#1a1a22',c2:'#252530',img:'./assets/gallery/gallery-04.png'},
      {t:'ლოგისტიკური ჰაბის აღდგენა',sub:'ქუთაისი · 2025',tag:'ინდუსტრიული',c1:'#0d2018',c2:'#163320',img:'./assets/gallery/gallery-05.png'},
      {t:'ოფისის შესასვლელის განახლება',sub:'თბილისი · 2026',tag:'კომერციული',c1:'#1d1025',c2:'#2a1838',img:'./assets/gallery/gallery-01.png'},
      {t:'ობიექტზე ტექნიკის ლოგისტიკა',sub:'ბაკურიანი · 2026',tag:'ლოგისტიკა',c1:'#1f3f66',c2:'#2d6dad',img:'./assets/gallery/project-road-machinery.png'},
      {t:'კერძო სახლის გარე სამუშაოები',sub:'მცხეთა · 2026',tag:'საცხოვრებელი',c1:'#3a3d49',c2:'#676d7d',img:'./assets/gallery/project-house-aerial.png'},
      {t:'ბეტონის საფეხურების ჩამოსხმა',sub:'თბილისი · 2026',tag:'კონსტრუქციული',c1:'#4a4a4a',c2:'#7a7a7a',img:'./assets/gallery/project-steps-concrete.png'}
    ],
    features:[
      'ხარისხის მკაცრი კონტროლი ყველა ეტაპზე',
      'დისციპლინირებული შესრულება და სუფთა ჩაბარება',
      'პრემიუმ დასრულება მაღალი ვიზუალური ეფექტით',
      'გრძელვადიანი და დაბალი მოვლის შედეგი',
      'სწრაფი კონსულტაცია და გამჭვირვალე კომუნიკაცია'
    ]
  },
  ru:{
    nav_home:'Главная',nav_srv:'Услуги',nav_proj:'Проекты',
    nav_about:'О нас',nav_contact:'Контакты',
    hero_badge:'Премиальная инженерия поверхностей',
    hero_t1:'KIZO',hero_t2:'GROUP',
    hero_sub:'Точность \u00a0·\u00a0 Долговечность \u00a0·\u00a0 Чистая сдача',
    hero_cta1:'Услуги',hero_cta2:'Проекты',
    scroll:'Прокрутить',
    stat1_lbl:'лет опыта',stat2_lbl:'завершенных проектов',
    stat3_lbl:'специалистов',stat4_lbl:'страна',
    srv_label:'Наши услуги',
    srv_title:'Что мы\nделаем',
    srv_desc:'Kizo Group выполняет стяжку пола, полировку бетона и восстановление поверхностей для жилых, коммерческих и промышленных объектов.',
    srv_cta:'Записаться на консультацию',
    gal_label:'Наши проекты',
    gal_title:'Выполненные\nработы',
    ab_label:'О компании Kizo Group',
    ab_title:'Точность — наш\nстандарт',
    ab_corner:'лет опыта',
    ab_desc:'Kizo Group работает со строгим контролем качества, дисциплиной на объекте и чистой сдачей работ. Мы объединяем современное оборудование и практический опыт, чтобы создавать более прочные и долговечные поверхности.',
    cta_label:'Контакты',
    cta_title:'Обновим вашу\nповерхность',
    cta_desc:'Быстрая консультация и оценка проекта в течение 24 часов',
    cta_btn:'Связаться с Kizo Group',
    cta_btn_fb:'Открыть страницу Facebook',
    cta_btn_phone:'Позвонить: +995 555 12 34 56',
    cc1_lbl:'Зона обслуживания',cc1_val:'Тбилиси, Грузия',
    cc2_lbl:'Телефон',cc3_lbl:'Email',
    ft_desc:'Стяжка, полировка бетона и восстановление поверхностей для долгосрочной эксплуатации.',
    ft_h1:'Услуги',ft_h2:'Компания',ft_h3:'Контакты',
    ft_about:'О нас',ft_proj:'Проекты',
    ft_careers:'Почему Kizo',ft_cert:'Стандарты качества',
    ft_addr:'Тбилиси, Грузия',ft_hours:'Пн-Сб: 09:00-19:00',
    ft_copy:'© 2026 KIZO GROUP. Все права защищены.',
    ft_reg:'Отдел инженерии поверхностей',
    services:[
      {t:'Стяжка пола',d:'Структурная стяжка и выравнивание для плотного, стабильного и готового к нагрузкам бетонного основания.',ico:'strengthen'},
      {t:'Полировка бетона',d:'Многоэтапная полировка для чистого вида, легкого ухода и премиального финиша.',ico:'floor'},
      {t:'Восстановление поверхности',d:'Ремонт и восстановление изношенных или поврежденных плит современными методами.',ico:'restore'},
      {t:'Ремонт трещин и швов',d:'Точечный ремонт трещин и швов для предотвращения дальнейшего разрушения поверхности.',ico:'crack'},
      {t:'Защита от влаги',d:'Защитные системы, снижающие проникновение влаги и сохраняющие целостность пола.',ico:'water'},
      {t:'Стабилизация основания',d:'Усиление и стабилизация ослабленных конструктивных зон.',ico:'found'}
    ],
    gallery:[
      {t:'Обновление пола склада',sub:'Тбилиси · 2025',tag:'Промышленный',c1:'#1a2540',c2:'#2d3a5f',img:'./assets/gallery/gallery-01.png'},
      {t:'Доработка коммерческой поверхности',sub:'Тбилиси · 2024',tag:'Коммерческий',c1:'#0d2e35',c2:'#1a4a52',img:'./assets/gallery/gallery-02.png'},
      {t:'Полировка частного гаража',sub:'Рустави · 2025',tag:'Жилой',c1:'#2a1a0d',c2:'#3d2810',img:'./assets/gallery/gallery-03.png'},
      {t:'Финиш пола шоурума',sub:'Батуми · 2024',tag:'Ритейл',c1:'#1a1a22',c2:'#252530',img:'./assets/gallery/gallery-04.png'},
      {t:'Восстановление логистического хаба',sub:'Кутаиси · 2025',tag:'Промышленный',c1:'#0d2018',c2:'#163320',img:'./assets/gallery/gallery-05.png'},
      {t:'Обновление входной зоны офиса',sub:'Тбилиси · 2026',tag:'Коммерческий',c1:'#1d1025',c2:'#2a1838',img:'./assets/gallery/gallery-01.png'},
      {t:'Логистика техники на объект',sub:'Бакуриани · 2026',tag:'Логистика',c1:'#1f3f66',c2:'#2d6dad',img:'./assets/gallery/project-road-machinery.png'},
      {t:'Наружные работы частного дома',sub:'Мцхета · 2026',tag:'Жилой',c1:'#3a3d49',c2:'#676d7d',img:'./assets/gallery/project-house-aerial.png'},
      {t:'Заливка бетонных ступеней',sub:'Тбилиси · 2026',tag:'Конструктив',c1:'#4a4a4a',c2:'#7a7a7a',img:'./assets/gallery/project-steps-concrete.png'}
    ],
    features:[
      'Строгий контроль качества на каждом этапе',
      'Дисциплинированная работа и чистая сдача объекта',
      'Премиальный финиш с сильным визуальным эффектом',
      'Долговечный результат с низкими затратами на уход',
      'Быстрая консультация и прозрачная коммуникация'
    ]
  },
  en:{
    nav_home:'Home',nav_srv:'Services',nav_proj:'Projects',
    nav_about:'About',nav_contact:'Contact',
    hero_badge:'Premium Surface Engineering',
    hero_t1:'KIZO',hero_t2:'GROUP',
    hero_sub:'Precision \u00a0·\u00a0 Durability \u00a0·\u00a0 Clean Delivery',
    hero_cta1:'Services',hero_cta2:'Projects',
    scroll:'Scroll',
    stat1_lbl:'years experience',stat2_lbl:'completed projects',
    stat3_lbl:'specialists',stat4_lbl:'country served',
    srv_label:'Our Services',
    srv_title:'What We\nDeliver',
    srv_desc:'Kizo Group delivers cement tightening, concrete polishing, and surface restoration for residential, commercial, and industrial properties.',
    srv_cta:'Book Consultation',
    gal_label:'Our Projects',
    gal_title:'Completed\nWorks',
    ab_label:'About Kizo Group',
    ab_title:'Precision Is Our\nStandard',
    ab_corner:'years experience',
    ab_desc:'Kizo Group operates with strict quality control, disciplined execution, and clean site delivery. We combine modern equipment with field-tested methods to produce stronger, smoother, and longer-lasting concrete surfaces.',
    cta_label:'Contact',
    cta_title:'Let\'s Upgrade\nYour Surface',
    cta_desc:'Fast consultation and project estimate within 24 hours',
    cta_btn:'Contact Kizo Group',
    cta_btn_fb:'Visit Facebook Page',
    cta_btn_phone:'Call +995 555 12 34 56',
    cc1_lbl:'Service Area',cc1_val:'Tbilisi, Georgia',
    cc2_lbl:'Phone',cc3_lbl:'Email',
    ft_desc:'Cement tightening, concrete polishing, and surface restoration for premium long-term performance.',
    ft_h1:'Services',ft_h2:'Company',ft_h3:'Contact',
    ft_about:'About Us',ft_proj:'Projects',
    ft_careers:'Why Kizo',ft_cert:'Quality Standards',
    ft_addr:'Tbilisi, Georgia',ft_hours:'Mon-Sat: 09:00-19:00',
    ft_copy:'© 2026 KIZO GROUP. All rights reserved.',
    ft_reg:'Surface Engineering Division',
    services:[
      {t:'Cement Tightening',d:'Structural tightening and leveling for a dense, stable, load-ready concrete base.',ico:'strengthen'},
      {t:'Concrete Polishing',d:'Multi-stage polishing for a refined texture, cleaner appearance, and easier maintenance.',ico:'floor'},
      {t:'Surface Restoration',d:'Repair and restoration for aged or damaged slabs using modern treatment processes.',ico:'restore'},
      {t:'Crack & Joint Repair',d:'Targeted crack filling and joint correction to prevent progression and extend slab lifespan.',ico:'crack'},
      {t:'Moisture Protection',d:'Protective sealing systems that reduce moisture intrusion and preserve floor integrity.',ico:'water'},
      {t:'Foundation Stabilization',d:'Support and stabilization solutions for weakened structural floor zones.',ico:'found'}
    ],
    gallery:[
      {t:'Warehouse Floor Upgrade',sub:'Tbilisi · 2025',tag:'Industrial',c1:'#1a2540',c2:'#2d3a5f',img:'./assets/gallery/gallery-01.png'},
      {t:'Commercial Surface Refinement',sub:'Tbilisi · 2024',tag:'Commercial',c1:'#0d2e35',c2:'#1a4a52',img:'./assets/gallery/gallery-02.png'},
      {t:'Private Garage Polish',sub:'Rustavi · 2025',tag:'Residential',c1:'#2a1a0d',c2:'#3d2810',img:'./assets/gallery/gallery-03.png'},
      {t:'Retail Showroom Finish',sub:'Batumi · 2024',tag:'Retail',c1:'#1a1a22',c2:'#252530',img:'./assets/gallery/gallery-04.png'},
      {t:'Logistics Hub Restoration',sub:'Kutaisi · 2025',tag:'Industrial',c1:'#0d2018',c2:'#163320',img:'./assets/gallery/gallery-05.png'},
      {t:'Office Entry Renewal',sub:'Tbilisi · 2026',tag:'Commercial',c1:'#1d1025',c2:'#2a1838',img:'./assets/gallery/gallery-01.png'},
      {t:'On-Site Equipment Logistics',sub:'Bakuriani · 2026',tag:'Logistics',c1:'#1f3f66',c2:'#2d6dad',img:'./assets/gallery/project-road-machinery.png'},
      {t:'Private House Exterior Works',sub:'Mtskheta · 2026',tag:'Residential',c1:'#3a3d49',c2:'#676d7d',img:'./assets/gallery/project-house-aerial.png'},
      {t:'Concrete Stair Step Casting',sub:'Tbilisi · 2026',tag:'Structural',c1:'#4a4a4a',c2:'#7a7a7a',img:'./assets/gallery/project-steps-concrete.png'}
    ],
    features:[
      'Strict quality control on every project phase',
      'Disciplined execution with clean site delivery',
      'High-end finish quality for premium visual impact',
      'Durable low-maintenance outcomes for heavy-use spaces',
      'Fast consultation and clear project communication'
    ]
  }
};

const ICONS={
  strengthen:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 9h6M9 12h6M9 15h4"/><path d="M3 9h2M3 12h2M3 15h2"/></svg>`,
  crack:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 2L8 10l4 2-4 10"/><path d="M6 6l2 2M18 8l-2 2M5 16l3-1M19 16l-3-1"/></svg>`,
  water:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 2c0 0-7 7.5-7 12a7 7 0 0014 0C19 9.5 12 2 12 2z"/><path d="M9 16a3 3 0 006 0"/></svg>`,
  found:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="2" y="18" width="20" height="3" rx="1"/><path d="M6 18V8M12 18V5M18 18V8"/><path d="M4 8h16"/></svg>`,
  restore:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 8h10M7 12h6M7 16h8"/><path d="M16 14l3 3-3 3"/></svg>`,
  floor:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="2" y="14" width="20" height="6" rx="1"/><path d="M6 14V6M12 14V4M18 14V6"/><path d="M2 10h20"/></svg>`
};

let lang='en';

function setLang(l){
  lang=l;
  document.querySelectorAll('.lang-btn').forEach(b=>b.classList.toggle('active',b.textContent.trim().toLowerCase()===l||(l==='ka'&&b.textContent.trim()==='GE')));
  document.querySelectorAll('[data-i]').forEach(el=>{
    const k=el.getAttribute('data-i');
    if(T[l][k]!==undefined) el.textContent=T[l][k];
  });
  renderServices();renderGallery();renderFeatures();renderFooterLinks();
}

/* ====== SERVICES RENDER ====== */
function renderServices(){
  const g=document.getElementById('srvGrid');
  g.innerHTML='';
  T[lang].services.forEach((s,i)=>{
    const d=document.createElement('div');
    d.className='srv-card reveal';
    d.style.transitionDelay=(i*.1)+'s';
    d.innerHTML=`
      <div class="srv-ico">${ICONS[s.ico]}</div>
      <div class="srv-n">${String(i+1).padStart(2,'0')}</div>
      <div class="srv-t">${s.t}</div>
      <div class="srv-d">${s.d}</div>`;
    g.appendChild(d);
    setTimeout(()=>d.classList.add('vis'),50+i*80);
  });
}

/* ====== GALLERY ====== */
let galIdx=0,galDragging=false,galStartX=0,galDelta=0;
const gGRADS=[
  ['#1a2540','#2d3a5f','#4a5a8f'],
  ['#0d2e35','#1a4a52','#2a6070'],
  ['#2a1a0d','#3d2810','#5a3a15'],
  ['#1a1a22','#252530','#323240'],
  ['#0d2018','#163320','#205030'],
  ['#1d1025','#2a1838','#3d2550'],
  ['#1f3f66','#2d6dad','#4b94dc'],
  ['#3a3d49','#676d7d','#9aa3b8'],
  ['#4a4a4a','#7a7a7a','#a7a7a7']
];

function renderGallery(){
  const track=document.getElementById('galTrack');
  const dotsEl=document.getElementById('galDots');
  track.innerHTML='';dotsEl.innerHTML='';
  const items=T[lang].gallery;
  items.forEach((p,i)=>{
    const card=document.createElement('div');
    card.className='gal-card'+(i===galIdx?' active':'');
    card.dataset.idx=i;
    const g=gGRADS[i % gGRADS.length];
    const bgFallback = `background:linear-gradient(145deg,${g[0]} 0%,${g[1]} 50%,${g[2]} 100%)`;
    const media = p.img ? `<img class="gal-img-media" src="${p.img}" alt="${p.t}" loading="lazy">` : '';
    card.innerHTML=`
      <div class="gal-img" style="${bgFallback}">
        ${media}
        <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;opacity:.08">
          <svg width="120" height="120" viewBox="0 0 100 100" fill="none" stroke="white" stroke-width=".5">
            <line x1="0" y1="20" x2="100" y2="20"/><line x1="0" y1="40" x2="100" y2="40"/>
            <line x1="0" y1="60" x2="100" y2="60"/><line x1="0" y1="80" x2="100" y2="80"/>
            <line x1="20" y1="0" x2="20" y2="100"/><line x1="40" y1="0" x2="40" y2="100"/>
            <line x1="60" y1="0" x2="60" y2="100"/><line x1="80" y1="0" x2="80" y2="100"/>
          </svg>
        </div>
        <div class="gal-img-overlay"></div>
        <div style="position:absolute;bottom:1rem;left:1.4rem;z-index:2">
          <span class="gal-tag">${p.tag}</span>
        </div>
      </div>
      <div class="gal-info">
        <div>
          <div class="gal-t">${p.t}</div>
          <div class="gal-sub">${p.sub}</div>
        </div>
      </div>
      <div class="gal-border"></div>`;
    card.addEventListener('click',()=>{if(Math.abs(galDelta)<5)goGal(i)});
    track.appendChild(card);
    const dot=document.createElement('div');
    dot.className='gal-dot'+(i===galIdx?' active':'');
    dot.onclick=()=>goGal(i);
    dotsEl.appendChild(dot);
  });
  positionCards();
}

function positionCards(){
  const cards=document.querySelectorAll('.gal-card');
  const n=cards.length;
  cards.forEach((c,i)=>{
    const off=i-galIdx;
    const absOff=Math.abs(off);
    let tx=off*430,ry=-off*22,tz=-absOff*120,sc=1-absOff*0.1,op=1-absOff*0.22;
    if(absOff>2){tx=off>0?1400:-1400;op=0;sc=0.5}
    c.style.transform=`translateX(${tx}px) rotateY(${ry}deg) translateZ(${tz}px) scale(${sc})`;
    c.style.opacity=op;
    c.style.zIndex=10-absOff;
    c.classList.toggle('active',i===galIdx);
  });
  document.querySelectorAll('.gal-dot').forEach((d,i)=>d.classList.toggle('active',i===galIdx));
}

function goGal(idx){
  const n=T[lang].gallery.length;
  galIdx=(idx+n)%n;
  positionCards();
}

document.getElementById('galPrev').onclick=()=>goGal(galIdx-1);
document.getElementById('galNext').onclick=()=>goGal(galIdx+1);

/* Touch/drag */
const track=document.getElementById('galTrack');
track.addEventListener('mousedown',e=>{galDragging=true;galStartX=e.clientX;galDelta=0;e.preventDefault()});
track.addEventListener('mousemove',e=>{if(!galDragging)return;galDelta=e.clientX-galStartX});
track.addEventListener('mouseup',()=>{
  if(galDragging){if(galDelta<-60)goGal(galIdx+1);else if(galDelta>60)goGal(galIdx-1)}
  galDragging=false;galDelta=0
});
track.addEventListener('mouseleave',()=>{galDragging=false;galDelta=0});
track.addEventListener('touchstart',e=>{galStartX=e.touches[0].clientX;galDelta=0},{passive:true});
track.addEventListener('touchmove',e=>{galDelta=e.touches[0].clientX-galStartX},{passive:true});
track.addEventListener('touchend',()=>{if(galDelta<-50)goGal(galIdx+1);else if(galDelta>50)goGal(galIdx-1);galDelta=0});

/* Auto-play gallery */
let galTimer=setInterval(()=>goGal(galIdx+1),4200);
track.addEventListener('mouseenter',()=>clearInterval(galTimer));
track.addEventListener('mouseleave',()=>{galTimer=setInterval(()=>goGal(galIdx+1),4200)});

/* ====== FEATURES ====== */
function renderFeatures(){
  const ul=document.getElementById('featList');
  ul.innerHTML='';
  T[lang].features.forEach(f=>{
    const li=document.createElement('li');
    li.innerHTML=`<span class="feat-bullet"></span>${f}`;
    ul.appendChild(li);
  });
}

/* ====== FOOTER LINKS ====== */
function renderFooterLinks(){
  const ul=document.getElementById('ftLinks1');
  ul.innerHTML='';
  T[lang].services.forEach(s=>{
    const li=document.createElement('li');
    li.innerHTML=`<a href="#services">${s.t}</a>`;
    ul.appendChild(li);
  });
}

/* ====== ABOUT VISUAL ====== */
function renderAbout(){
  const el=document.getElementById('aboutVis');
  el.innerHTML=`
    <div style="width:100%;height:100%;position:relative;overflow:hidden;background:#0f0f15">
      <img src="./assets/gallery/gallery-05.png" alt="Kizo Group project surface finish"
        style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.65) contrast(1.05) saturate(1.02)">
      <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,5,8,.15),rgba(7,7,10,.75))"></div>
      <div style="position:absolute;left:1.6rem;right:1.6rem;bottom:1.7rem;z-index:2">
        <div style="font-family:'Bebas Neue',sans-serif;font-size:2.6rem;letter-spacing:.12em;color:rgba(240,184,64,.9);text-shadow:0 0 22px rgba(201,145,43,.45)">KIZO GROUP</div>
        <div style="font-size:.66rem;font-weight:600;letter-spacing:.22em;color:rgba(255,255,255,.7);text-transform:uppercase;margin-top:.2rem">Surface Engineering Projects</div>
      </div>
    </div>`;
}

/* ====== INTERACTION LIBRARY BACKGROUNDS (30 + 10) ====== */
function resolveFxContainer(target){
  if(!target) return document.body;
  if(target instanceof HTMLElement) return target;
  if(typeof target==='string'){
    const node=document.querySelector(target);
    if(node instanceof HTMLElement) return node;
  }
  return document.body;
}

function clampFx(value,min,max){
  return Math.min(max,Math.max(min,value));
}

function isFxInViewport(el,padding=180){
  if(!el) return false;
  const r=el.getBoundingClientRect();
  const vw=window.innerWidth||document.documentElement.clientWidth;
  const vh=window.innerHeight||document.documentElement.clientHeight;
  return r.bottom>=-padding && r.top<=vh+padding && r.right>=-padding && r.left<=vw+padding;
}

function createSiteCanvasFx(target,drawFrame,options={}){
  const container=resolveFxContainer(target);
  const pos=window.getComputedStyle(container).position;
  if(pos==='static') container.style.position='relative';

  const canvas=document.createElement('canvas');
  canvas.className='fx-canvas';
  container.appendChild(canvas);
  let ctx=null;
  try{
    ctx=canvas.getContext('2d',{alpha:true,desynchronized:true});
  }catch(_err){
    ctx=canvas.getContext('2d');
  }
  if(!ctx){
    canvas.remove();
    return {start(){},stop(){},destroy(){},setIntensity(){}};
  }

  const baseScale=clampFx(
    options.renderScale ?? (window.matchMedia('(max-width: 900px)').matches ? 0.52 : 0.64),
    0.35,
    1
  );
  const maxScale=clampFx(options.maxRenderScale ?? Math.min(1,baseScale+0.18),0.35,1);
  const minScale=clampFx(options.minRenderScale ?? Math.max(0.34,baseScale-0.16),0.3,maxScale);

  const state={
    cssWidth:0,cssHeight:0,renderWidth:0,renderHeight:0,dpr:1,
    renderScale:baseScale,
    intensity:options.intensity||1,
    running:false,destroyed:false,frameId:0,
    lastTs:0,lastDrawTs:0,
    targetFps:options.targetFps||30,
    minFrameMs:1000/(options.targetFps||30),
    frameBudgetMs:options.frameBudgetMs||14,
    adaptCooldown:0
  };

  function resize(){
    state.dpr=Math.min(window.devicePixelRatio||1,options.maxDpr||1);
    state.cssWidth=Math.max(1,Math.floor(container.clientWidth));
    state.cssHeight=Math.max(1,Math.floor(container.clientHeight));
    state.renderWidth=Math.max(1,Math.floor(state.cssWidth*state.renderScale));
    state.renderHeight=Math.max(1,Math.floor(state.cssHeight*state.renderScale));
    canvas.width=Math.floor(state.renderWidth*state.dpr);
    canvas.height=Math.floor(state.renderHeight*state.dpr);
    canvas.style.width=`${state.cssWidth}px`;
    canvas.style.height=`${state.cssHeight}px`;
    ctx.setTransform(state.dpr,0,0,state.dpr,0,0);
    ctx.imageSmoothingEnabled=true;
  }

  function setRenderScale(nextScale){
    const scaled=clampFx(nextScale,minScale,maxScale);
    if(Math.abs(scaled-state.renderScale)<0.01) return;
    state.renderScale=scaled;
    resize();
  }

  const ro=('ResizeObserver' in window)?new ResizeObserver(resize):null;
  if(ro) ro.observe(container); else window.addEventListener('resize',resize);
  resize();

  function frame(ts){
    if(!state.running||state.destroyed) return;
    if(state.lastDrawTs && (ts-state.lastDrawTs)<state.minFrameMs){
      state.frameId=requestAnimationFrame(frame);
      return;
    }
    state.lastDrawTs=ts;

    const now=ts*0.001;
    const dt=state.lastTs===0?0.016:Math.min(0.05,now-state.lastTs);
    state.lastTs=now;

    const drawStart=performance.now();
    drawFrame({
      ctx,
      width:state.renderWidth,
      height:state.renderHeight,
      time:now,
      dt,
      intensity:state.intensity
    });
    const drawCost=performance.now()-drawStart;

    if(options.autoQuality!==false){
      if(state.adaptCooldown>0){
        state.adaptCooldown-=1;
      }else if(drawCost>state.frameBudgetMs && state.renderScale>minScale+0.01){
        setRenderScale(state.renderScale-0.05);
        state.adaptCooldown=35;
      }else if(drawCost<state.frameBudgetMs*0.55 && state.renderScale<maxScale-0.01){
        setRenderScale(state.renderScale+0.03);
        state.adaptCooldown=70;
      }
    }

    state.frameId=requestAnimationFrame(frame);
  }

  return {
    start(){
      if(state.running||state.destroyed||document.hidden) return;
      state.running=true;
      state.lastTs=0;
      state.lastDrawTs=0;
      state.frameId=requestAnimationFrame(frame);
    },
    stop(){
      if(!state.running) return;
      state.running=false;
      cancelAnimationFrame(state.frameId);
    },
    destroy(){
      if(state.destroyed) return;
      this.stop();
      state.destroyed=true;
      if(ro) ro.disconnect(); else window.removeEventListener('resize',resize);
      canvas.remove();
    },
    setIntensity(value){
      state.intensity=Math.max(0.35,Math.min(2.4,value));
    },
    setQuality(value){
      setRenderScale(value);
    }
  };
}

function attachBackground10(target,options={}){
  const hashNoise=(x,y,t)=>{
    const n=Math.sin(x*13.13+y*79.71+t*22.7)*43758.5453;
    return n-Math.floor(n);
  };
  let phase=0;
  const speed=options.speed??0.68;
  const specks=[];
  let cacheWidth=0;
  let cacheHeight=0;
  let rowStep=3;
  let xStep=16;

  function rebuildCache(width,height){
    cacheWidth=width;
    cacheHeight=height;
    rowStep=height>520?8:6;
    xStep=width>900?34:26;
    const count=Math.max(20,Math.floor((width*height)/42000));
    specks.length=0;
    for(let i=0;i<count;i+=1){
      specks.push({
        x:Math.random()*width,
        y:Math.random()*height,
        size:Math.random()<0.86?1:2,
        phase:Math.random()*Math.PI*2,
        alpha:0.03+Math.random()*0.08
      });
    }
  }

  return createSiteCanvasFx(target,({ctx,width,height,time,dt,intensity})=>{
    phase+=dt*speed;
    if(width!==cacheWidth||height!==cacheHeight) rebuildCache(width,height);

    ctx.fillStyle='rgba(6,7,10,0.42)';
    ctx.fillRect(0,0,width,height);
    ctx.globalCompositeOperation='lighter';

    for(let y=0;y<height;y+=rowStep){
      const off=(hashNoise(0,y*0.04,phase*0.55)-0.5)*95+Math.sin(y*0.055+phase*1.05)*17*intensity;
      const hue=34+Math.sin(y*0.01+phase*0.55)*8;
      ctx.strokeStyle=`hsla(${hue}, 95%, 62%, 0.12)`;
      ctx.beginPath();
      ctx.moveTo(off,y);
      for(let x=0;x<=width+xStep;x+=xStep){
        const grain=(hashNoise(x*0.08,y*0.04,phase*0.9)-0.5)*9;
        const dy=Math.sin(phase*0.9+x*0.02+y*0.009)*3.4;
        ctx.lineTo(x+off+grain,y+dy);
      }
      ctx.stroke();
    }

    for(let i=0;i<specks.length;i+=1){
      const s=specks[i];
      const flicker=0.72+Math.sin(phase*1.5+s.phase)*0.28;
      ctx.fillStyle=`rgba(255,214,140,${s.alpha*flicker})`;
      ctx.fillRect(s.x,s.y,s.size,s.size);
    }
    ctx.globalCompositeOperation='source-over';
  },{
    renderScale:options.renderScale??0.9,
    maxRenderScale:options.maxRenderScale??1,
    minRenderScale:options.minRenderScale??0.62,
    maxDpr:window.matchMedia('(min-width: 1200px)').matches?1.2:1,
    targetFps:30,
    frameBudgetMs:13.5,
    ...options
  });
}

function attachBackground30(target,options={}){
  let phase=0;
  const speed=options.speed??0.74;
  return createSiteCanvasFx(target,({ctx,width,height,dt,intensity})=>{
    phase+=dt*speed;
    ctx.fillStyle='rgba(5,7,12,0.3)';
    ctx.fillRect(0,0,width,height);
    const cx=width*0.5;
    const cy=height*0.5;
    const maxR=Math.min(width,height)*0.58;
    ctx.globalCompositeOperation='lighter';

    const rings=Math.max(10,Math.floor(Math.min(16,width/34)));
    for(let i=0;i<rings;i+=1){
      const p=(i/rings+(phase*0.16*intensity))%1;
      const r=(1-p)*maxR;
      const wave=Math.sin(phase*4.2+i*0.35)*0.06+Math.cos(phase*2.2+i)*0.05;
      const scaleY=0.65+wave;
      const hue=38+i*1.2;
      ctx.strokeStyle=`hsla(${hue}, 100%, 70%, ${(1-p)*0.32})`;
      ctx.lineWidth=1+(1-p)*1.9;
      ctx.beginPath();
      ctx.ellipse(cx,cy,r,r*scaleY,phase*0.18,0,Math.PI*2);
      ctx.stroke();
    }
    ctx.globalCompositeOperation='source-over';
  },{
    renderScale:options.renderScale??0.95,
    maxRenderScale:options.maxRenderScale??1,
    minRenderScale:options.minRenderScale??0.7,
    maxDpr:window.matchMedia('(min-width: 1200px)').matches?1.2:1,
    targetFps:30,
    frameBudgetMs:13.5,
    ...options
  });
}

const pageBackgroundFx=[];
function initInteractionLibraryBackgrounds(){
  const heroTarget=document.getElementById('heroFx30');
  const ctaTarget=document.getElementById('ctaFx10');
  if(!heroTarget||!ctaTarget) return;

  const heroFx=attachBackground30('#heroFx30',{intensity:0.95});
  const ctaFx=attachBackground10('#ctaFx10',{intensity:0.75});
  pageBackgroundFx.push(heroFx,ctaFx);

  const bindings=[
    {fx:heroFx,el:heroTarget},
    {fx:ctaFx,el:ctaTarget}
  ];

  function syncFxByViewport(){
    bindings.forEach(({fx,el})=>{
      if(isFxInViewport(el,220)) fx.start();
      else fx.stop();
    });
  }

  if('IntersectionObserver' in window){
    bindings.forEach(({fx,el})=>{
      const obs=new IntersectionObserver((entries)=>{
        entries.forEach((entry)=>{
          if(document.hidden) return;
          if(entry.isIntersecting) fx.start();
          else fx.stop();
        });
      },{root:null,rootMargin:'220px 0px',threshold:0.01});
      obs.observe(el);
    });
    syncFxByViewport();
  }else{
    pageBackgroundFx.forEach(fx=>fx.start());
  }

  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){
      pageBackgroundFx.forEach((fx)=>fx.stop());
    }else{
      if('IntersectionObserver' in window) syncFxByViewport();
      else pageBackgroundFx.forEach((fx)=>fx.start());
    }
  });
  window.addEventListener('pagehide',()=>pageBackgroundFx.forEach((fx)=>fx.stop()));
}

/* ====== NAV SCROLL ====== */
window.addEventListener('scroll',()=>{
  document.getElementById('navbar').classList.toggle('scrolled',window.scrollY>60)
});

/* ====== STATS COUNTER ====== */
const STATS=[
  {id:'s1',end:15,suf:'+'},{id:'s2',end:300,suf:'+'},{id:'s3',end:20,suf:'+'},{id:'s4',end:1,suf:''}
];
function animCount(id,end,suf,dur=1800){
  const el=document.getElementById(id);
  const st=performance.now();
  function step(now){
    const p=Math.min((now-st)/dur,1);
    const ease=p<.5?2*p*p:(-.5*(2*p-3)*(2*p-1));
    el.textContent=Math.round(ease*end)+suf;
    if(p<1)requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
let statsTriggered=false;

/* ====== INTERSECTION OBSERVER ====== */
const io=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('vis');
      if(!statsTriggered&&e.target.closest('#stats')){
        statsTriggered=true;
        STATS.forEach((s,i)=>setTimeout(()=>animCount(s.id,s.end,s.suf),i*150));
      }
    }
  });
},{threshold:0.12});

document.querySelectorAll('.reveal,.reveal-l,.reveal-r,.stat-item,.srv-card').forEach(el=>io.observe(el));

/* ====== MOBILE NAV ====== */
function openMobile(){document.getElementById('mobileMenu').classList.add('open')}
function closeMobile(){document.getElementById('mobileMenu').classList.remove('open')}

/* ====== INIT ====== */
setLang('en');
renderAbout();
initInteractionLibraryBackgrounds();
