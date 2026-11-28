// Embedded by the build. Chapter links and the expanded contents also work without JavaScript.
(() => {
    const nav = document.querySelector('.book-nav');
    const toggle = nav.querySelector('.contents-toggle');
    const contents = document.getElementById('contents');
    const links = Array.from(nav.querySelectorAll('.chapter-list a'));
    const chapters = links.map(link => document.getElementById(link.hash.slice(1)));
    const compact = window.matchMedia('(max-width: 52rem)');

    function setExpanded(expanded) {
        contents.hidden = !expanded;
        toggle.setAttribute('aria-expanded', String(expanded));
    }

    function syncLayout() {
        toggle.hidden = !compact.matches;
        setExpanded(!compact.matches);
        updateChapter();
    }

    let active = -1;
    function updateChapter() {
        const start = (compact.matches ? nav.getBoundingClientRect().height : 0) + 32;
        let index = 0;
        for (let i = 1; i < chapters.length; i++) {
            if (chapters[i].getBoundingClientRect().top > start) break;
            index = i;
        }
        if (index === active) return;
        if (active >= 0) links[active].removeAttribute('aria-current');
        links[index].setAttribute('aria-current','location');
        active = index;
    }

    toggle.addEventListener('click', () => setExpanded(contents.hidden));
    nav.addEventListener('click', event => {
        const link = event.target.closest('a');
        if (!compact.matches || !link) return;
        setExpanded(false);
        if (link.hash) document.getElementById(link.hash.slice(1))?.focus({preventScroll:true});
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && compact.matches && !contents.hidden) {
            setExpanded(false);
            toggle.focus();
        }
    });
    document.addEventListener('focusin', event => {
        if (compact.matches && !nav.contains(event.target)) setExpanded(false);
    });
    document.addEventListener('click', event => {
        if (compact.matches && !nav.contains(event.target)) setExpanded(false);
    });
    let scheduled = false;
    function scheduleUpdate() {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(() => { scheduled = false; updateChapter(); });
    }
    window.addEventListener('scroll', scheduleUpdate, {passive:true});
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('pageshow', scheduleUpdate);
    compact.addEventListener('change', syncLayout);
    document.documentElement.classList.add('reader-ready');
    syncLayout();
})();
