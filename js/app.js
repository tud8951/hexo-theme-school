/*!
 * School Theme - app.js
 * 原 suxingme.js 的轻量化重写：
 * 使用原生 JS + IntersectionObserver / requestAnimationFrame，
 * 仅保留 jQuery 用于 owl.carousel 初始化，减少阻塞与重排。
 */
(function () {
    'use strict';

    var cfg = window.SCHOOL_CONFIG || {};
    var root = cfg.root || '/';
    var d = document;
    var jq = window.jQuery;

    function ready(fn) {
        if (d.readyState !== 'loading') { fn(); }
        else { d.addEventListener('DOMContentLoaded', fn); }
    }

    function $(sel, ctx) { return (ctx || d).querySelector(sel); }
    function $$(sel, ctx) { return Array.prototype.slice.call((ctx || d).querySelectorAll(sel)); }

    function escapeHtml(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    function joinRoot(path) {
        return root.replace(/\/?$/, '/') + String(path == null ? '' : path).replace(/^\//, '');
    }

    /* 搜索数据里的图片可能是绝对 URL、协议相对 URL，或站内相对路径 */
    function assetUrl(url) {
        if (!url) { return ''; }
        if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(url)) { return url; }
        return joinRoot(url);
    }

    /* 分类优先使用 search.json 里的真实层级路径（如 categories/活动/考试/） */
    function searchCategories(item) {
        if (Array.isArray(item.categoryLinks) && item.categoryLinks.length) {
            return item.categoryLinks;
        }
        return (item.categories || []).map(function (name) {
            return { name: name, path: 'categories/' + name + '/' };
        });
    }

    function searchCategoryHref(link) {
        var path = String(link.path || ('categories/' + link.name + '/')).replace(/^\//, '');
        return joinRoot(encodeURI(path));
    }

    /* ---------- 首页轮播 ---------- */
    function initSlider() {
        var el = $('.top-slide-two');
        if (!el || !jq || !jq.fn || !jq.fn.owlCarousel) { return; }
        if (cfg.slideStyle === 'index_no_slide') { return; }

        jq(el).owlCarousel({
            items: 1,
            loop: true,
            animateOut: 'fadeOut',
            autoplay: true,
            autoplayTimeout: 3000,
            autoplayHoverPause: true,
            nav: true,
            navText: '',
            dots: true,
            smartSpeed: 500,
            responsive: {
                0: { items: 1, nav: false },
                768: { items: 1, nav: true }
            }
        });
    }

    /* ---------- 全屏搜索 ---------- */
    function initSearch() {
        var overlay = $('.search-form');
        if (!overlay) { return; }
        var input = overlay.querySelector('input');

        function open() {
            overlay.classList.add('is-visible');
            d.documentElement.classList.add('overflow-hidden');
            if (input) { setTimeout(function () { input.focus(); }, 320); }
        }
        function close() {
            overlay.classList.remove('is-visible');
            d.documentElement.classList.remove('overflow-hidden');
        }

        $$('.js-toggle-search').forEach(function (btn) {
            btn.addEventListener('click', open);
        });
        var closeBtn = $('.close-search');
        if (closeBtn) { closeBtn.addEventListener('click', close); }
        d.addEventListener('keydown', function (e) {
            if (e.keyCode === 27) { close(); }
        });
    }

    /* ---------- 顶部喇叭公告 ---------- */
    function initNotice() {
        var box = $('.js-toggle-message');
        if (!box) { return; }
        var btn = box.querySelector('button');
        if (!btn) { return; }

        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            box.classList.toggle('open');
        });
        d.addEventListener('click', function (e) {
            if (!box.contains(e.target)) { box.classList.remove('open'); }
        });
    }

    /* ---------- 移动端抽屉菜单 ---------- */
    function initMobileMenu() {
        var toggle = $('.navbar-toggle');
        var overlay = $('.body-overlay');
        if (!toggle) { return; }
        var html = d.documentElement;
        var header = $('.navbar-fixed-top');

        function open() {
            html.classList.add('out');
            d.body.classList.add('out');
            if (header) { header.classList.add('out'); }
            if (overlay) { overlay.classList.add('show-overlay'); }
        }
        function close() {
            html.classList.remove('out');
            d.body.classList.remove('out');
            if (header) { header.classList.remove('out'); }
            if (overlay) { overlay.classList.remove('show-overlay'); }
        }
        function isOpen() { return d.body.classList.contains('out'); }

        toggle.addEventListener('click', function () {
            isOpen() ? close() : open();
        });
        if (overlay) { overlay.addEventListener('click', close); }

        d.addEventListener('click', function (e) {
            if (!isOpen()) { return; }
            if (e.target.closest('.navbar-collapse') || e.target.closest('.navbar-toggle')) { return; }
            close();
        }, true);

        d.addEventListener('keyup', function (e) {
            if (e.keyCode === 27 && isOpen()) { close(); }
        });

        /* 二级菜单展开 */
        $$('.navbar-collapse .toggle-submenu').forEach(function (sp) {
            sp.addEventListener('click', function () {
                var ul = sp.parentNode.querySelector('.sub-menu');
                var li = sp.closest('li');
                if (!ul) { return; }
                var opened = ul.classList.contains('opened');
                if (opened) {
                    ul.classList.remove('opened');
                    if (li) { li.classList.remove('active'); }
                } else {
                    ul.classList.add('opened');
                    if (li) { li.classList.add('active'); }
                }
            });
        });
    }

    /* ---------- 深色 / 浅色主题 ---------- */
    function initThemeToggle() {
        var html = d.documentElement;
        var buttons = $$('.js-toggle-theme');
        if (!buttons.length) { return; }
        var storageKey = 'school-theme';
        var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

        function currentTheme() {
            return html.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        }

        function applyTheme(theme, persist) {
            var isDark = theme === 'dark';
            html.setAttribute('data-theme', isDark ? 'dark' : 'light');
            if (persist) {
                try { localStorage.setItem(storageKey, isDark ? 'dark' : 'light'); } catch (e) { /* 忽略存储不可用 */ }
            }
            var label = isDark ? '切换为浅色模式' : '切换为深色模式';
            buttons.forEach(function (btn) {
                btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
                btn.setAttribute('aria-label', label);
                btn.setAttribute('title', label);
            });
        }

        applyTheme(currentTheme(), false);
        buttons.forEach(function (btn) {
            btn.addEventListener('click', function () {
                applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
            });
        });

        if (media) {
            var onSystemChange = function (e) {
                var saved = null;
                try { saved = localStorage.getItem(storageKey); } catch (err) { /* 忽略 */ }
                if (saved !== 'dark' && saved !== 'light') {
                    applyTheme(e.matches ? 'dark' : 'light', false);
                }
            };
            if (media.addEventListener) { media.addEventListener('change', onSystemChange); }
            else if (media.addListener) { media.addListener(onSystemChange); }
        }
    }

    /* ---------- 回到顶部 ---------- */
    function initBackToTop() {
        if (cfg.backToTop === false) { return; }
        var btn = d.createElement('a');
        btn.className = 'to-top';
        btn.href = 'javascript:;';
        btn.setAttribute('aria-label', '回到顶部');
        btn.innerHTML = '<i class="icon-up-small"></i>';
        btn.style.display = 'none';
        d.body.appendChild(btn);

        var shown = false;
        var ticking = false;
        function update() {
            var y = window.pageYOffset || d.documentElement.scrollTop;
            if (y > 420) {
                if (!shown) { btn.style.display = 'inline-block'; shown = true; }
            } else if (shown) {
                btn.style.display = 'none'; shown = false;
            }
        }
        window.addEventListener('scroll', function () {
            if (ticking) { return; }
            ticking = true;
            requestAnimationFrame(function () { ticking = false; update(); });
        }, { passive: true });

        btn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ---------- 顶部导航自动隐藏 ---------- */
    function initHeaderHide() {
        var header = $('#header');
        if (!header) { return; }
        var last = 0;
        var ticking = false;
        var hidden = false;

        window.addEventListener('scroll', function () {
            if (ticking) { return; }
            ticking = true;
            requestAnimationFrame(function () {
                ticking = false;
                var y = window.pageYOffset || d.documentElement.scrollTop;
                if (d.documentElement.classList.contains('out')) { last = y; return; }
                if (y > last && y > 120) {
                    if (!hidden) { header.classList.add('navbar-hidden'); hidden = true; }
                } else if (y < last - 4) {
                    if (hidden) { header.classList.remove('navbar-hidden'); hidden = false; }
                }
                last = y;
            });
        }, { passive: true });
    }

    /* ---------- 文章打赏弹窗 ---------- */
    function initReward() {
        var modal = d.getElementById('wechat-modal');
        var openBtn = d.getElementById('show-wechat-modal');
        if (!modal || !openBtn) { return; }
        var closeBtn = d.getElementById('close-wechat-modal');

        function open() { modal.classList.add('is-open'); }
        function close() { modal.classList.remove('is-open'); }

        openBtn.addEventListener('click', function (e) {
            e.preventDefault();
            open();
        });
        if (closeBtn) { closeBtn.addEventListener('click', close); }
        modal.addEventListener('click', function (e) {
            if (e.target === modal) { close(); }
        });
        d.addEventListener('keydown', function (e) {
            if (e.keyCode === 27) { close(); }
        });
    }

    /* ---------- 搜索页 ---------- */
    function initSearchPage() {
        var box = $('#search-result-list');
        if (!box) { return; }
        var noResult = $('#no-result');
        var input = $('#search-keywords');
        var form = $('.search-form-box .sidebar-search');

        var data = [];
        try {
            var kw = new URLSearchParams(window.location.search).get('keywords') || '';
            if (input) { input.value = kw; }
        } catch (err) { /* 忽略 */ }

        function render(list) {
            if (!list.length) {
                box.innerHTML = '';
                if (noResult) { noResult.style.display = ''; }
                return;
            }
            if (noResult) { noResult.style.display = 'none'; }
            var html = '';
            list.forEach(function (item) {
                var links = searchCategories(item);
                var cats = links.map(function (c) {
                    return '<a href="' + escapeHtml(searchCategoryHref(c)) + '">' + escapeHtml(c.name) + '</a>';
                }).join('');
                var imageSrc = assetUrl(item.image);
                var img = imageSrc
                    ? '<p class="focus"><a href="' + item.url + '" class="thumbnail"><span class="item"><span class="thumb-span">' +
                      '<img src="' + escapeHtml(imageSrc) + '" class="thumb" alt="' + escapeHtml(item.title) + '" loading="lazy" decoding="async">' +
                      '</span></span></a></p>'
                    : '';
                html += '<div class="ajax-load-con content excerpt-one"><div class="content-box posts-image-box">' +
                    '<div class="posts-default-title">' +
                    (cats ? '<div class="post-entry-categories">' + cats + '</div>' : '') +
                    '<h2><a href="' + item.url + '" title="' + escapeHtml(item.title) + '">' + escapeHtml(item.title) + '</a></h2>' +
                    '</div>' + img +
                    '<div class="posts-default-content"><div class="posts-text">' + escapeHtml(item.excerpt) + '</div>' +
                    '<div class="posts-default-info"><ul>' +
                    (links.length
                        ? '<li class="ico-cat"><i class="icon-list-2"></i> <a href="' + escapeHtml(searchCategoryHref(links[0])) + '">' + escapeHtml(links[0].name) + '</a></li>'
                        : '') +
                    '<li class="ico-time"><i class="icon-clock-1"></i> ' + escapeHtml(item.date) + '</li>' +
                    '<li class="ico-like"><i class="icon-heart"></i> 999+</li>' +
                    '</ul></div></div></div></div>';
            });
            box.innerHTML = html;
        }

        function search(keyword) {
            keyword = (keyword || '').trim().toLowerCase();
            if (!keyword) { render(data); return; }
            render(data.filter(function (item) {
                return (item.title && item.title.toLowerCase().indexOf(keyword) > -1) ||
                    (item.excerpt && item.excerpt.toLowerCase().indexOf(keyword) > -1) ||
                    (item.categories && item.categories.some(function (c) { return c.toLowerCase().indexOf(keyword) > -1; })) ||
                    (item.tags && item.tags.some(function (t) { return t.toLowerCase().indexOf(keyword) > -1; })) ||
                    (item.date && item.date.indexOf(keyword) > -1);
            }));
        }

        if (form) {
            form.addEventListener('submit', function (e) {
                e.preventDefault();
                var kw = input ? input.value : '';
                history.replaceState(null, '', joinRoot('search/') + (kw ? '?keywords=' + encodeURIComponent(kw) : ''));
                search(kw);
            });
        }

        fetch(joinRoot('search.json'), { credentials: 'same-origin' })
            .then(function (r) { return r.json(); })
            .then(function (json) {
                data = Array.isArray(json) ? json : [];
                search(input ? input.value : '');
            })
            .catch(function () {
                box.innerHTML = '<div class="wait-tips">搜索数据加载失败，请刷新重试</div>';
            });
    }

    ready(function () {
        initSlider();
        initSearch();
        initNotice();
        initMobileMenu();
        initThemeToggle();
        initBackToTop();
        initHeaderHide();
        initReward();
        initSearchPage();
    });
})();
