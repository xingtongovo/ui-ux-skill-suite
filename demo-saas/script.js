(() => {
  const root = document.documentElement;
  const body = document.body;
  const sidebar = document.querySelector('#sidebar');
  const mobileMenu = document.querySelector('.mobile-menu');
  const backdrop = document.querySelector('.mobile-backdrop');
  const toast = document.querySelector('#toast');
  const toastMessage = document.querySelector('#toast-message');
  let toastTimer;

  const showToast = (message) => {
    window.clearTimeout(toastTimer);
    toastMessage.textContent = message;
    toast.classList.add('is-visible');
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
  };

  const closeMobileNav = () => {
    body.classList.remove('nav-open');
    mobileMenu?.setAttribute('aria-expanded', 'false');
  };

  mobileMenu?.addEventListener('click', () => {
    const open = body.classList.toggle('nav-open');
    mobileMenu.setAttribute('aria-expanded', String(open));
  });
  backdrop?.addEventListener('click', closeMobileNav);

  document.querySelectorAll('.nav-item').forEach((item) => {
    item.addEventListener('click', (event) => {
      event.preventDefault();
      document.querySelectorAll('.nav-item').forEach((navItem) => navItem.classList.remove('is-active'));
      item.classList.add('is-active');
      const title = item.dataset.viewTitle;
      const subtitle = item.dataset.viewSubtitle;
      if (title) document.querySelector('#page-title').textContent = title;
      if (subtitle) document.querySelector('#page-subtitle').textContent = subtitle;
      showToast(`${item.querySelector('span:nth-child(2)')?.textContent || '页面'}已加载`);
      closeMobileNav();
    });
  });

  document.querySelector('[data-action="theme"]')?.addEventListener('click', (event) => {
    const isDim = root.dataset.theme === 'dim';
    root.dataset.theme = isDim ? 'light' : 'dim';
    event.currentTarget.setAttribute('aria-pressed', String(!isDim));
    showToast(isDim ? '浅色工作区已恢复' : '深色工作区已启用');
  });

  const notificationButton = document.querySelector('[data-action="notifications"]');
  const notificationPopover = document.querySelector('.notification-popover');
  notificationButton?.addEventListener('click', (event) => {
    if (event.currentTarget.classList.contains('popover-link')) {
      notificationPopover.hidden = true;
      document.querySelector('.topbar-icon.has-alert')?.setAttribute('aria-expanded', 'false');
      showToast('所有通知均已读');
      return;
    }
    const open = notificationPopover.hidden;
    notificationPopover.hidden = !open;
    document.querySelector('.topbar-icon.has-alert')?.setAttribute('aria-expanded', String(open));
  });

  const filterButton = document.querySelector('[data-action="filter"]');
  const filterPopover = document.querySelector('.filter-popover');
  filterButton?.addEventListener('click', () => {
    const open = filterPopover.hidden;
    filterPopover.hidden = !open;
    filterButton.setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('.filter-option').forEach((option) => {
    option.addEventListener('click', () => {
      document.querySelectorAll('.filter-option').forEach((item) => item.classList.remove('is-selected'));
      option.classList.add('is-selected');
      filterPopover.hidden = true;
      filterButton?.setAttribute('aria-expanded', 'false');
      showToast(`${option.textContent.trim().replace('✓', '').trim()}筛选已应用`);
    });
  });

  const chartSets = {
    '7d': {
      total: '$52.6k',
      labels: ['7月 29 日', '7月 30 日', '7月 31 日', '8月 01 日', '8月 02 日', '8月 03 日', '8月 04 日'],
      points: [[0, 188], [126, 160], [253, 172], [380, 124], [506, 142], [633, 78], [760, 54]]
    },
    '30d': {
      total: '$184.2k',
      labels: ['7月 06 日', '7月 13 日', '7月 20 日', '7月 27 日', '8月 03 日'],
      points: [[0, 182], [95, 188], [190, 156], [285, 166], [380, 120], [475, 137], [570, 86], [665, 92], [760, 45]]
    },
    '90d': {
      total: '$492.8k',
      labels: ['5月 06 日', '5月 27 日', '6月 17 日', '7月 08 日', '8月 03 日'],
      points: [[0, 216], [95, 205], [190, 194], [285, 175], [380, 160], [475, 142], [570, 114], [665, 86], [760, 47]]
    }
  };
  const chartLine = document.querySelector('#chart-line');
  const chartArea = document.querySelector('#chart-area');
  const chartPoints = document.querySelector('#chart-points');
  const chartLabels = document.querySelector('#chart-labels');
  const chartTotal = document.querySelector('#chart-total');

  const updateChart = (range) => {
    const data = chartSets[range];
    const pointString = data.points.map(([x, y]) => `${x},${y}`).join(' ');
    chartLine?.setAttribute('points', pointString);
    if (chartArea) {
      chartArea.setAttribute('d', `M0 220 L${data.points.map(([x, y]) => `${x} ${y}`).join(' L')} L760 220Z`);
    }
    if (chartPoints) {
      const last = data.points[data.points.length - 1];
      chartPoints.innerHTML = `<circle cx="${last[0]}" cy="${last[1]}" r="5" />`;
    }
    if (chartLabels) chartLabels.innerHTML = data.labels.map((label) => `<span>${label}</span>`).join('');
    if (chartTotal) chartTotal.textContent = data.total;
  };

  document.querySelectorAll('.range-button').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.range-button').forEach((item) => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-selected', String(active));
      });
      updateChart(button.dataset.range);
      showToast(`${button.textContent}收入时间范围已切换`);
    });
  });

  document.querySelectorAll('.focus-item input').forEach((input) => {
    input.addEventListener('change', () => {
      const completed = [...document.querySelectorAll('.focus-item input')].filter((item) => item.checked).length;
      const total = 7;
      document.querySelector('.focus-count').textContent = `${completed} / ${total}`;
      document.querySelector('.focus-progress span').style.width = `${Math.min((completed / total) * 100, 100)}%`;
      showToast(input.checked ? '重点事项已完成' : '重点事项已重新打开');
    });
  });

  document.querySelector('#global-search')?.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    const query = event.currentTarget.value.trim();
    showToast(query ? `正在搜索“${query}”` : '输入姓名、账户或备注进行搜索');
  });

  document.querySelectorAll('[data-action]').forEach((control) => {
    const action = control.dataset.action;
    if (['theme', 'notifications', 'filter'].includes(action)) return;
    control.addEventListener('click', () => {
      const messages = {
        export: '报告已准备好，可以下载',
        upgrade: '方案控制已打开',
        profile: '个人资料菜单已打开',
        'chart-details': '收入详情视图已打开',
        'health-details': '健康报告已打开',
        'activity-details': '完整动态流已打开',
        'view-accounts': '全部账户视图已打开',
        'add-task': '新的重点事项已准备好',
      };
      showToast(messages[action] || '操作已完成');
    });
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.notification-wrap') && notificationPopover && !notificationPopover.hidden) {
      notificationPopover.hidden = true;
      document.querySelector('.topbar-icon.has-alert')?.setAttribute('aria-expanded', 'false');
    }
    if (!event.target.closest('.filter-wrap') && filterPopover && !filterPopover.hidden) {
      filterPopover.hidden = true;
      filterButton?.setAttribute('aria-expanded', 'false');
    }
  });
})();
