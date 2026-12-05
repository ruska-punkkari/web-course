document.addEventListener('DOMContentLoaded', () => {
    const valikko = document.getElementById('palveluvalikko');
    const nappi = document.querySelector('[popovertarget="palveluvalikko"]');
    if (!valikko || !nappi) return;

    const linkit = [...valikko.querySelectorAll('a')];

    function onAuki() {
        return valikko.matches(':popover-open');
    }

    function sijoita() {
        if (CSS.supports('anchor-name: --a')) return;
        const paikka = nappi.getBoundingClientRect();
        const vasen = Math.min(paikka.left, window.innerWidth - valikko.offsetWidth - 8);
        valikko.style.top = `${paikka.bottom + 4}px`;
        valikko.style.left = `${Math.max(8, vasen)}px`;
    }

    function sulje() {
        if (onAuki()) valikko.hidePopover();
    }

    valikko.addEventListener('beforetoggle', (e) => {
        if (e.newState === 'open') requestAnimationFrame(sijoita);
    });

    nappi.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowDown') return;
        e.preventDefault();
        if (!onAuki()) valikko.showPopover();
        sijoita();
        linkit[0].focus();
    });

    valikko.addEventListener('keydown', (e) => {
        const nyt = linkit.indexOf(document.activeElement);
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            linkit[(nyt + 1) % linkit.length].focus();
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            linkit[(nyt - 1 + linkit.length) % linkit.length].focus();
        }
    });

    window.addEventListener('resize', sulje);
    window.addEventListener('scroll', sulje, { passive: true });
});
