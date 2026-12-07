/* =========================================================
   장사연금스쿨 랜딩페이지 인터랙션
   1. 헤더 스크롤 상태 / 모바일 메뉴
   2. 스크롤 등장 애니메이션
   3. 히어로 통장 그래픽 등장
   4. 숫자 카운트업
   5. 섹션 위치에 따른 메뉴 활성화
   6. 강의 업종 필터
   7. 후기 슬라이더
   8. 노후 계획표 신청 폼
   9. 모바일 하단 고정 CTA
   ========================================================= */
(function () {
  'use strict';

  document.documentElement.classList.remove('no-js');

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------------------------------------------
     폼 연동 설정
     이메일 수집 도구(스티비, 메일침프, 구글 앱스스크립트, 노코드 웹훅 등)의
     수신 URL을 아래에 넣으면 실제로 전송됩니다.
     비워 두면 화면상 완료 메시지만 표시됩니다.
  --------------------------------------------- */
  var PLANNER_FORM_ENDPOINT = '';

  /* 1. 헤더 / 모바일 메뉴 -------------------------------- */
  var header = $('[data-header]');
  var nav = $('[data-nav]');
  var toggle = $('[data-menu-toggle]');

  function onScrollHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }

  function setMenu(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    $('.ms', toggle).textContent = open ? 'close' : 'menu';
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    $$('a', nav).forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
  }

  /* 2. 스크롤 등장 ----------------------------------------- */
  var revealEls = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealIO.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
    revealEls.forEach(function (el) { revealIO.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* 3. 히어로 통장 그래픽 --------------------------------- */
  var heroArt = $('[data-hero-art]');
  if (heroArt) {
    requestAnimationFrame(function () {
      setTimeout(function () { heroArt.classList.add('is-ready'); }, reduceMotion ? 0 : 120);
    });

    // 등장 후 '4월 정산 예정' 줄이 '입금'으로 바뀌는 연출
    if (!reduceMotion) {
      var pendingRow = $('.row.pending', heroArt);
      if (pendingRow) {
        setTimeout(function () {
          pendingRow.classList.remove('pending');
          pendingRow.classList.add('is-new');
          var icon = $('.ms', pendingRow);
          icon.classList.remove('spin-slow');
          icon.classList.add('tx-blue');
          icon.textContent = 'check_circle';
          var label = $('.row-label', pendingRow);
          label.lastChild.textContent = '4월 정산 입금';
        }, 3400);
      }
    }
  }

  /* 4. 숫자 카운트업 -------------------------------------- */
  var counters = $$('[data-count]');
  function countUp(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (isNaN(target) || reduceMotion) { el.textContent = target; return; }
    var start = null;
    var duration = 1200;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    el.textContent = '0';
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var countIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { countUp(entry.target); countIO.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { countIO.observe(el); });
  }

  /* 5. 메뉴 활성화 (스크롤 위치) ---------------------------- */
  var spyLinks = $$('[data-spy]');
  var spyTargets = spyLinks.map(function (a) { return document.getElementById(a.getAttribute('data-spy')); }).filter(Boolean);
  function onScrollSpy() {
    var pos = window.scrollY + window.innerHeight * 0.35;
    var current = null;
    spyTargets.forEach(function (sec) {
      if (sec.offsetTop <= pos) current = sec.id;
    });
    spyLinks.forEach(function (a) {
      var on = a.getAttribute('data-spy') === current;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }

  /* 6. 강의 업종 필터 -------------------------------------- */
  var filterWrap = $('[data-filters]');
  var courseCards = $$('[data-course-grid] .course-card');
  var emptyMsg = $('[data-empty]');
  if (filterWrap) {
    filterWrap.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-filter]');
      if (!btn) return;
      var key = btn.getAttribute('data-filter');
      $$('[data-filter]', filterWrap).forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      var shown = 0;
      courseCards.forEach(function (card) {
        var match = key === 'all' || card.getAttribute('data-cat') === key;
        card.classList.toggle('is-hidden', !match);
        card.classList.remove('is-entering');
        if (match) {
          shown++;
          void card.offsetWidth; // 애니메이션 재시작
          card.classList.add('is-entering');
        }
      });
      // 준비 중 카드만 남은 경우 안내 문구 표시
      var realShown = courseCards.filter(function (c) {
        return !c.classList.contains('is-hidden') && !c.classList.contains('placeholder');
      }).length;
      if (emptyMsg) emptyMsg.hidden = !(shown === 0 || realShown === 0);
    });
  }

  /* 7. 후기 슬라이더 --------------------------------------- */
  var track = $('[data-review-track]');
  var prev = $('[data-review-prev]');
  var next = $('[data-review-next]');
  function updateArrows() {
    if (!track || !prev || !next) return;
    var max = track.scrollWidth - track.clientWidth - 2;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max;
  }
  function slide(dir) {
    var card = $('.review-card', track);
    if (!card) return;
    var gap = parseFloat(getComputedStyle(track).columnGap) || 16;
    track.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: reduceMotion ? 'auto' : 'smooth' });
  }
  if (track) {
    prev && prev.addEventListener('click', function () { slide(-1); });
    next && next.addEventListener('click', function () { slide(1); });
    track.addEventListener('scroll', function () { window.requestAnimationFrame(updateArrows); }, { passive: true });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); slide(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); slide(-1); }
    });
    window.addEventListener('resize', updateArrows);
    updateArrows();
  }

  /* 8. 노후 계획표 신청 폼 ---------------------------------- */
  var form = $('[data-planner-form]');
  var msg = $('[data-form-msg]');
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function showMsg(text, isError) {
    if (!msg) return;
    msg.textContent = text;
    msg.classList.toggle('is-error', !!isError);
  }
  if (form) {
    var input = $('input[type="email"]', form);
    var submitBtn = $('button[type="submit"]', form);
    input.addEventListener('input', function () {
      input.removeAttribute('aria-invalid');
      showMsg('');
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = input.value.trim();
      if (!EMAIL_RE.test(email)) {
        input.setAttribute('aria-invalid', 'true');
        showMsg('이메일 주소를 다시 확인해 주세요.', true);
        input.focus();
        return;
      }
      submitBtn.disabled = true;
      submitBtn.textContent = '보내는 중';

      var done = function () {
        form.closest('.cta-box').classList.add('is-done');
        showMsg('신청이 완료됐어요. 노후 계획표를 ' + email + ' 으로 보내드릴게요.');
      };
      var fail = function () {
        submitBtn.disabled = false;
        submitBtn.textContent = '계획표 받기';
        showMsg('잠시 후 다시 시도해 주세요. 문제가 계속되면 카카오 채널로 문의해 주세요.', true);
      };

      if (!PLANNER_FORM_ENDPOINT) {
        // TODO: 수집 도구 연결 전까지는 화면 표시만 진행
        setTimeout(done, 500);
        return;
      }
      fetch(PLANNER_FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email, source: 'landing_planner', page: location.pathname, ts: new Date().toISOString() })
      }).then(function (res) { if (res.ok) done(); else fail(); }).catch(fail);
    });
  }

  /* 9. 모바일 하단 고정 CTA --------------------------------- */
  var mobileCta = $('[data-mobile-cta]');
  var heroSec = $('#top');
  var plannerSec = $('#planner');
  function onScrollMobileCta() {
    if (!mobileCta || !heroSec) return;
    var y = window.scrollY;
    var pastHero = y > heroSec.offsetTop + heroSec.offsetHeight - 80;
    var nearPlanner = plannerSec && (y + window.innerHeight) > plannerSec.offsetTop + 80;
    var show = pastHero && !nearPlanner;
    mobileCta.classList.toggle('is-show', show);
    mobileCta.setAttribute('aria-hidden', String(!show));
    var link = $('a', mobileCta);
    if (link) link.tabIndex = show ? 0 : -1;
  }

  /* 스크롤 이벤트 묶음 */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      onScrollHeader();
      onScrollSpy();
      onScrollMobileCta();
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
})();
