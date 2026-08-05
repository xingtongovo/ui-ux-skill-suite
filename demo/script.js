(() => {
  const body = document.body;
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = [...document.querySelectorAll('.primary-nav a')];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const isOpen = body.classList.toggle('menu-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => link.addEventListener('click', () => {
      body.classList.remove('menu-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }));
  }

  const revealItems = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -8% 0px' });
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  const chapterLinks = [...document.querySelectorAll('.progress-rail a')];
  const chapters = [...document.querySelectorAll('[data-chapter]')];
  const progressFill = document.querySelector('.progress-track span');
  const chapterMap = new Map(chapterLinks.map((link) => [link.getAttribute('href').slice(1), link]));

  if (chapters.length && 'IntersectionObserver' in window) {
    const chapterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        chapterLinks.forEach((link) => link.classList.remove('is-active'));
        chapterMap.get(entry.target.id)?.classList.add('is-active');
        const index = chapters.indexOf(entry.target);
        if (progressFill && index >= 0) progressFill.style.height = `${(index / Math.max(chapters.length - 1, 1)) * 100}%`;
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
    chapters.forEach((chapter) => chapterObserver.observe(chapter));
  }

  const methodTabs = [...document.querySelectorAll('.method-tab')];
  const methodPanels = [...document.querySelectorAll('.method-panel')];
  methodTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const step = tab.dataset.step;
      methodTabs.forEach((item) => {
        const active = item === tab;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-selected', String(active));
      });
      methodPanels.forEach((panel) => {
        const active = panel.dataset.panel === step;
        panel.hidden = !active;
        panel.classList.toggle('is-active', active);
      });
    });
  });

  const demo = document.querySelector('.workspace-demo');
  const demoTitle = document.querySelector('#demo-title');
  const demoCopy = document.querySelector('#demo-copy');
  const demoPrompt = document.querySelector('#demo-prompt-text');
  const demoStatus = document.querySelector('#demo-status');
  const demoActions = document.querySelectorAll('[data-demo-action]');
  const samples = [
    {
      title: '好工作很少从好句子开始。',
      copy: '从那个你无法停止思考的部分开始。Inkline 让你陪它多留一会儿，直到找到真正的表达。',
      prompt: '这里的张力是什么？',
      status: '原始笔记已恢复。'
    },
    {
      title: '简单不是更少步骤。',
      copy: '而是更少需要放在脑子里的事。先说清阻力，再让草稿自己赢得清晰度。',
      prompt: '让这个张力更锐利一点。',
      status: '更清晰的角度已出现在页面上。'
    },
    {
      title: '让观点容易被感受。',
      copy: '保留声音，去掉雾气，留给读者一句可以复述的话。',
      prompt: '把它变成一句信号句。',
      status: '信号句已成形。'
    }
  ];
  let sampleIndex = 0;

  const updateDemo = (nextIndex, statusText) => {
    if (!demo || !demoTitle || !demoCopy || !demoPrompt) return;
    const next = samples[nextIndex];
    demo.classList.add('is-refreshing');
    if (demoStatus) demoStatus.textContent = '正在重新阅读这段思路…';
    window.setTimeout(() => {
      demoTitle.textContent = next.title;
      demoCopy.textContent = next.copy;
      demoPrompt.textContent = next.prompt;
      demo.classList.remove('is-refreshing');
      if (demoStatus) demoStatus.textContent = statusText || next.status;
    }, reduceMotion ? 0 : 240);
  };

  demoActions.forEach((action) => {
    action.addEventListener('click', () => {
      if (action.dataset.demoAction === 'shape') {
        sampleIndex = (sampleIndex + 1) % samples.length;
        updateDemo(sampleIndex);
      } else {
        sampleIndex = 0;
        updateDemo(0, samples[0].status);
      }
    });
  });

  const signupForm = document.querySelector('#signup-form');
  const emailInput = document.querySelector('#email');
  const formStatus = document.querySelector('#form-status');
  signupForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = emailInput?.value.trim() || '';
    if (!email || !emailInput.checkValidity()) {
      formStatus.textContent = '请输入有效的工作邮箱，例如 you@company.com。';
      formStatus.className = 'form-status is-error';
      emailInput?.focus();
      return;
    }
    formStatus.textContent = '正在保存你的位置…';
    formStatus.className = 'form-status';
    window.setTimeout(() => {
      formStatus.textContent = '你已经在名单中。Inkline 准备好时，我们会发送一则有用的消息。';
      formStatus.className = 'form-status is-success';
      signupForm.reset();
    }, reduceMotion ? 0 : 450);
  });
})();
