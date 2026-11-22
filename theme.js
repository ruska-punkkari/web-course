(() => {
    const AVAIN = 'teema';
    const juuri = document.documentElement;
    const tummaKysely = matchMedia('(prefers-color-scheme: dark)');

    let tallennettu = null;
    try {
        tallennettu = localStorage.getItem(AVAIN);
    } catch {}
    if (tallennettu === 'tumma' || tallennettu === 'vaalea') {
        juuri.dataset.teema = tallennettu;
    }

    function nykyinen() {
        return juuri.dataset.teema || (tummaKysely.matches ? 'tumma' : 'vaalea');
    }

    function paivitaNappi(nappi) {
        const tumma = nykyinen() === 'tumma';
        nappi.textContent = tumma ? '☀ Vaalea tila' : '☾ Tumma tila';
        nappi.setAttribute('aria-label', tumma ? 'Vaihda vaaleaan tilaan' : 'Vaihda tummaan tilaan');
    }

    document.addEventListener('DOMContentLoaded', () => {
        const nappi = document.getElementById('teemanappi');
        if (!nappi) return;
        paivitaNappi(nappi);
        nappi.addEventListener('click', () => {
            const uusi = nykyinen() === 'tumma' ? 'vaalea' : 'tumma';
            juuri.dataset.teema = uusi;
            try {
                localStorage.setItem(AVAIN, uusi);
            } catch {}
            paivitaNappi(nappi);
        });
        tummaKysely.addEventListener('change', () => paivitaNappi(nappi));
    });
})();
