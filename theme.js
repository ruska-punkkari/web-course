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
    }

    document.addEventListener('DOMContentLoaded', () => {
        const tiedote = document.querySelector('.tiedote');
        const tiedoteNappi = document.getElementById('tiedote-nappi');
        if (tiedote && tiedoteNappi) {
            let pysaytetty = false;
            try {
                pysaytetty = localStorage.getItem('tiedote-pysaytetty') === '1';
            } catch {}
            const paivitaTiedote = () => {
                tiedote.classList.toggle('pysaytetty', pysaytetty);
                tiedoteNappi.textContent = pysaytetty ? 'Jatka' : 'Pysäytä';
            };
            tiedoteNappi.addEventListener('click', () => {
                pysaytetty = !pysaytetty;
                try {
                    localStorage.setItem('tiedote-pysaytetty', pysaytetty ? '1' : '0');
                } catch {}
                paivitaTiedote();
            });
            paivitaTiedote();
            tiedoteNappi.classList.remove('odottaa-js');
        }

        const nappi = document.getElementById('teemanappi');
        if (!nappi) return;
        nappi.classList.remove('odottaa-js');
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
