/* =========================================================
   JavaScript DOM Activity — Navbar Dropdown Menu + Page Interactions
   Vanilla JavaScript only (no libraries, no frameworks)
   Author: Merjohn Pagente
   =========================================================
   What this file does:
   1. Finds every .nav-dropdown in the page (desktop + mobile).
   2. Toggles its menu open/closed when the button is clicked.
   3. Closes it on outside click, on Escape, and on link click.
   4. Keeps ARIA attributes in sync for accessibility.
   5. Supports keyboard navigation (Arrow keys, Home, End, Tab).
   ========================================================= */

(function () {
    'use strict';

    // --- DOM selection -------------------------------------------------
    var dropdowns = document.querySelectorAll('.nav-dropdown');
    if (!dropdowns.length) return;

    var openDropdown = null; // tracks the currently open one

    // --- Helpers -------------------------------------------------------

    function getParts(dropdown) {
        return {
            root: dropdown,
            button: dropdown.querySelector('.nav-dropdown__toggle'),
            menu: dropdown.querySelector('.nav-dropdown__menu'),
            items: dropdown.querySelectorAll('.nav-dropdown__menu a')
        };
    }

    function openMenu(dropdown) {
        if (openDropdown && openDropdown !== dropdown) {
            closeMenu(openDropdown);
        }
        var p = getParts(dropdown);
        dropdown.classList.add('is-open');
        p.button.setAttribute('aria-expanded', 'true');
        openDropdown = dropdown;
    }

    function closeMenu(dropdown) {
        var p = getParts(dropdown);
        dropdown.classList.remove('is-open');
        p.button.setAttribute('aria-expanded', 'false');
        if (openDropdown === dropdown) openDropdown = null;
    }

    function toggleMenu(dropdown) {
        if (dropdown.classList.contains('is-open')) {
            closeMenu(dropdown);
        } else {
            openMenu(dropdown);
        }
    }

    function focusItem(items, index) {
        if (!items.length) return;
        if (index < 0) index = items.length - 1;
        if (index >= items.length) index = 0;
        items[index].focus();
    }

    // --- Wire up each dropdown ----------------------------------------

    Array.prototype.forEach.call(dropdowns, function (dropdown) {
        var p = getParts(dropdown);
        if (!p.button || !p.menu) return;

        // Click on the toggle button
        p.button.addEventListener('click', function (event) {
            event.preventDefault();
            event.stopPropagation();
            toggleMenu(dropdown);
        });

        // Keyboard on the toggle button
        p.button.addEventListener('keydown', function (event) {
            if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openMenu(dropdown);
                focusItem(p.items, 0);
            } else if (event.key === 'ArrowUp') {
                event.preventDefault();
                openMenu(dropdown);
                focusItem(p.items, p.items.length - 1);
            } else if (event.key === 'Escape') {
                closeMenu(dropdown);
            }
        });

        // Keyboard inside the menu
        p.menu.addEventListener('keydown', function (event) {
            var list = Array.prototype.slice.call(p.items);
            var current = list.indexOf(document.activeElement);

            switch (event.key) {
                case 'ArrowDown':
                    event.preventDefault();
                    focusItem(p.items, current + 1);
                    break;
                case 'ArrowUp':
                    event.preventDefault();
                    focusItem(p.items, current - 1);
                    break;
                case 'Home':
                    event.preventDefault();
                    focusItem(p.items, 0);
                    break;
                case 'End':
                    event.preventDefault();
                    focusItem(p.items, p.items.length - 1);
                    break;
                case 'Escape':
                    event.preventDefault();
                    closeMenu(dropdown);
                    p.button.focus();
                    break;
                case 'Tab':
                    closeMenu(dropdown);
                    break;
            }
        });

        // Clicking a menu link closes the dropdown (and the mobile menu)
        Array.prototype.forEach.call(p.items, function (link) {
            link.addEventListener('click', function () {
                closeMenu(dropdown);
                closeMobileMenu();
            });
        });
    });

    // --- Close the hamburger drawer on ANY link click inside it ------
    var mobileNavLinks = document.querySelectorAll('#mobileNav > a');
    Array.prototype.forEach.call(mobileNavLinks, function (link) {
        link.addEventListener('click', function () {
            closeMobileMenu();
        });
    });

    // --- Global listeners ----------------------------------------------

    // Click anywhere outside an open dropdown closes it
    document.addEventListener('click', function (event) {
        if (openDropdown && !openDropdown.contains(event.target)) {
            closeMenu(openDropdown);
        }
    });

    // Escape anywhere closes the open dropdown, then the hamburger menu
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            if (openDropdown) {
                var btn = openDropdown.querySelector('.nav-dropdown__toggle');
                closeMenu(openDropdown);
                if (btn) btn.focus();
            } else {
                closeMobileMenu();
            }
        }
    });

    // Close on resize so the desktop and mobile menus never get stuck open
    window.addEventListener('resize', function () {
        if (openDropdown) closeMenu(openDropdown);
        closeMobileMenu();
    });

    // --- Helper: close the hamburger drawer ---
    function closeMobileMenu() {
        var burger = document.getElementById('menuToggle');
        if (burger) burger.checked = false;
    }
})();


/* =========================================================
   Part 2 — Page interactions (vanilla JS)
   1. Project filter  (All / Web Apps / Websites / Design)
   2. Count-up animation for the stat numbers
   3. Active nav link while scrolling (scroll-spy)
   4. Placeholder "Source" links (href="#") no longer jump the page

   NOTE: React re-creates the page sections when you open a project
   page and come back, so nothing here is bound directly to those
   elements. Filter + placeholder links use event delegation on
   document, and the stats are re-scanned by a MutationObserver.
   ========================================================= */

(function () {
    'use strict';

    var reduceMotion = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // --- 1. Project filter ---------------------------------------------
    // The old CSS-only filter never worked because the radios live inside
    // .filter-bar while .work-grid is outside it (the ~ selector can't
    // reach). Here we read the checked radio and hide non-matching cards.

    function applyFilter(value) {
        var cards = document.querySelectorAll('.work-card');
        var shown = 0;

        Array.prototype.forEach.call(cards, function (card) {
            var match = value === 'all' || card.getAttribute('data-category') === value;
            card.hidden = !match;
            if (match) shown++;
        });

        showEmptyMessage(shown === 0, value);
    }

    function showEmptyMessage(isEmpty, value) {
        var grid = document.querySelector('.work-grid');
        if (!grid) return;

        var msg = document.getElementById('filterEmpty');

        if (isEmpty) {
            if (!msg) {
                msg = document.createElement('p');
                msg.id = 'filterEmpty';
                msg.className = 'filter-empty';
                msg.setAttribute('role', 'status');
                grid.parentNode.insertBefore(msg, grid.nextSibling);
            }
            msg.textContent = 'No ' + value + ' projects yet. Check back soon.';
        } else if (msg) {
            msg.parentNode.removeChild(msg);
        }
    }

    document.addEventListener('change', function (event) {
        var t = event.target;
        if (t && t.name === 'filter' && t.type === 'radio') {
            if (reduceMotion || !document.startViewTransition) {
                applyFilter(t.value);
                return;
            }
            // Name each card only for this transition so they glide to their new slots.
            var cards = document.querySelectorAll('.work-card');
            Array.prototype.forEach.call(cards, function (card, i) {
                card.style.viewTransitionName = 'card-' + i;
            });
            document.startViewTransition(function () { applyFilter(t.value); })
                .finished.finally(function () {
                    Array.prototype.forEach.call(cards, function (card) {
                        card.style.viewTransitionName = '';
                    });
                });
        }
    });

    // --- 2. Stat counters ------------------------------------------------
    var counterObserver = null;

    function animateCount(el) {
        // Reuse the existing text node so React keeps its reference.
        var node = el.firstChild;
        if (!node) return;

        var target = parseInt(node.nodeValue, 10);
        if (isNaN(target)) return;

        if (reduceMotion) return; // already shows the final value

        var duration = 1200;
        var start = null;
        node.nodeValue = '0';

        function step(ts) {
            if (start === null) start = ts;
            var progress = Math.min((ts - start) / duration, 1);
            var eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            node.nodeValue = String(Math.round(target * eased));
            if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
    }

    function initCounters() {
        var els = document.querySelectorAll('.stat-number:not([data-counted])');
        if (!els.length) return;

        if (!('IntersectionObserver' in window)) return; // keep static numbers

        if (!counterObserver) {
            counterObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    counterObserver.unobserve(entry.target);
                    animateCount(entry.target);
                });
            }, { threshold: 0.4 });
        }

        Array.prototype.forEach.call(els, function (el) {
            el.setAttribute('data-counted', 'true');
            counterObserver.observe(el);
        });
    }

    // --- 3. Scroll-spy: highlight the nav link of the section in view ----
    var SECTION_IDS = ['top', 'about', 'skills', 'services', 'stats', 'cases', 'work', 'education', 'connect'];
    // "stats" and "work" both live under the My Work dropdown
    var WORK_GROUP = { stats: true, work: true };
    var ticking = false;

    function getCurrentSection() {
        var line = window.innerHeight * 0.35; // reading line near the top third
        var current = null;

        SECTION_IDS.forEach(function (id) {
            var el = document.getElementById(id);
            if (el && el.getBoundingClientRect().top <= line) current = id;
        });
        return current;
    }

    function updateActiveNav() {
        ticking = false;

        var current = getCurrentSection();
        var onProjectPage = /^#\/project\//.test(window.location.hash);
        if (onProjectPage) current = 'work';

        var links = document.querySelectorAll('.site-nav > a, .mobile-nav > a');
        Array.prototype.forEach.call(links, function (a) {
            var id = (a.getAttribute('href') || '').replace('#', '');
            var active = id === current;
            a.classList.toggle('is-active', active);
            if (active) a.setAttribute('aria-current', 'true');
            else a.removeAttribute('aria-current');
        });

        var toggles = document.querySelectorAll('.nav-dropdown__toggle');
        Array.prototype.forEach.call(toggles, function (btn) {
            btn.classList.toggle('is-active', !!(current && WORK_GROUP[current]));
        });
    }

    function requestNavUpdate() {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(updateActiveNav);
        }
    }

    window.addEventListener('scroll', requestNavUpdate, { passive: true });
    window.addEventListener('hashchange', requestNavUpdate);
    window.addEventListener('resize', requestNavUpdate);

    // --- 4. Placeholder links -------------------------------------------
    document.addEventListener('click', function (event) {
        var link = event.target.closest ? event.target.closest('a[href="#"]') : null;
        if (!link) return;

        event.preventDefault();
        link.classList.add('is-disabled');
        link.setAttribute('aria-disabled', 'true');
        link.setAttribute('title', 'Not available yet');
    });

    // --- Init (and re-init when React swaps the page content) ----------
    function init() {
        initCounters();
        requestNavUpdate();
    }

    var root = document.getElementById('root');
    if (root && 'MutationObserver' in window) {
        var pending = false;
        new MutationObserver(function () {
            if (pending) return;
            pending = true;
            requestAnimationFrame(function () {
                pending = false;
                init();
            });
        }).observe(root, { childList: true, subtree: true });
    }

    init();
})();
