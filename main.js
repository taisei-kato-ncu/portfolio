// 共通スクリプト：ナビ、ハンバーガーメニュー、スクロール表示、ヒーローの光

// スクロールしたらナビに背景をつける
const navbar = document.getElementById('navbar');
if (navbar) {
  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll);
  onScroll();
}

// スマホ用ハンバーガーメニュー
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });
}

// マウスについてくる光（トップのヒーローのみ）
const heroGlow = document.getElementById('heroGlow');
const hero = document.getElementById('hero');
if (heroGlow && hero) {
  hero.addEventListener('mousemove', e => {
    const rect = hero.getBoundingClientRect();
    heroGlow.style.left = (e.clientX - rect.left) + 'px';
    heroGlow.style.top = (e.clientY - rect.top) + 'px';
  });
}

// スクロールで要素をふわっと表示
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// 作品の絞り込み（トップの Works のみ）
const filterBtns = document.querySelectorAll('.filter-btn');
const workCards = document.querySelectorAll('.work-card[data-category]');
const worksCount = document.getElementById('works-count');
if (worksCount) worksCount.textContent = workCards.length;
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach(b => {
      b.classList.toggle('active', b === btn);
      b.setAttribute('aria-pressed', b === btn);
    });
    workCards.forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
      if (!card.hidden) card.classList.add('visible');
    });
  });
});

// 世界一周チャレンジの貯金バー（data-current / data-target から計算）
const tripGoal = document.getElementById('tripGoal');
if (tripGoal) {
  const current = Number(tripGoal.dataset.current);
  const target = Number(tripGoal.dataset.target);
  const percent = Math.min(100, Math.round(current / target * 100));
  const yen = n => n.toLocaleString('ja-JP');
  document.getElementById('goalCurrent').textContent = yen(current);
  document.getElementById('goalTarget').textContent = yen(target);
  document.getElementById('goalRemain').textContent = yen(Math.max(0, target - current));
  document.getElementById('goalPercent').textContent = percent + '%';
  tripGoal.querySelector('.goal-bar').setAttribute('aria-valuenow', percent);
  // 画面に入ったらバーを伸ばす
  new IntersectionObserver((entries, obs) => {
    if (entries[0].isIntersecting) {
      document.getElementById('goalFill').style.width = percent + '%';
      obs.disconnect();
    }
  }, { threshold: 0.4 }).observe(tripGoal);
}
