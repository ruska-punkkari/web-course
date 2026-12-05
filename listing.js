document.addEventListener('DOMContentLoaded', () => {
    const haku = document.getElementById('haku');
    const sisaltaa = document.getElementById('sisaltaa');
    const jarjestys = document.getElementById('jarjestys');
    const tilanne = document.getElementById('tilanne');
    const taulukko = document.getElementById('taulukko');
    const tbody = document.getElementById('palvelut');
    const pohja = document.getElementById('rivipohja');
    const virhetoiminnot = document.getElementById('virhetoiminnot');
    const yritaUudelleen = document.getElementById('yrita-uudelleen');
    const lisaaRivi = document.getElementById('lisaa-rivi');
    const naytaLisaa = document.getElementById('nayta-lisaa');
    const suodattimet = document.querySelector('.suodattimet');
    if (!tbody) return;

    let palvelut = [];
    let yhteensa = 0;
    let seuraava = null;
    let ladataan = false;
    let ladattu = false;

    const parametrit = new URLSearchParams(location.search);
    haku.value = parametrit.get('haku') ?? '';

    function kerro(teksti, { virhe = false } = {}) {
        tilanne.textContent = teksti;
        tilanne.classList.toggle('tilanne-virhe', virhe);
    }

    function nimi(palvelu) {
        return palvelu.name?.trim() || 'Palvelu (nimi puuttuu)';
    }

    function sisalto(palvelu) {
        return Array.isArray(palvelu.includes) ? palvelu.includes.filter((s) => typeof s === 'string' && s.trim()) : [];
    }

    function hinta(palvelu) {
        return typeof palvelu.price_from === 'number' ? palvelu.price_from : null;
    }

    function kesto(palvelu) {
        return typeof palvelu.duration_h === 'number' ? palvelu.duration_h : null;
    }

    function teeRivi(palvelu) {
        const rivi = pohja.content.firstElementChild.cloneNode(true);
        rivi.querySelector('.palvelu-nimi').textContent = nimi(palvelu);

        const lista = sisalto(palvelu);
        const sisaltaaKohta = rivi.querySelector('.palvelu-sisaltaa');
        if (lista.length > 0) sisaltaaKohta.textContent = `Sisältää: ${lista.join(', ')}`;
        else sisaltaaKohta.remove();

        const h = kesto(palvelu);
        rivi.querySelector('.palvelu-kesto').textContent = h === null ? 'Arvioidaan' : `${h.toLocaleString('fi-FI')} h`;

        const e = hinta(palvelu);
        rivi.querySelector('.palvelu-hinta').textContent = e === null ? 'Kysy hinta' : muotoileHinta(e);
        return rivi;
    }

    function paivitaSisaltoValinta() {
        const valittu = sisaltaa.value || parametrit.get('sisaltaa') || '';
        const kaikki = [...new Set(palvelut.flatMap(sisalto))].sort((a, b) => a.localeCompare(b, 'fi'));
        sisaltaa.replaceChildren(new Option('Kaikki palvelut', ''));
        for (const kohta of kaikki) {
            sisaltaa.append(new Option(kohta.charAt(0).toLocaleUpperCase('fi') + kohta.slice(1), kohta));
        }
        sisaltaa.value = kaikki.includes(valittu) ? valittu : '';
    }

    function jarjesta(lista) {
        const kopio = [...lista];
        const loppuun = (arvo, suunta) => (arvo === null ? Infinity : arvo * suunta);
        if (jarjestys.value === 'halvin') kopio.sort((a, b) => loppuun(hinta(a), 1) - loppuun(hinta(b), 1));
        if (jarjestys.value === 'kallein') kopio.sort((a, b) => loppuun(hinta(a), -1) - loppuun(hinta(b), -1));
        if (jarjestys.value === 'lyhin') kopio.sort((a, b) => loppuun(kesto(a), 1) - loppuun(kesto(b), 1));
        if (jarjestys.value === 'nimi') kopio.sort((a, b) => nimi(a).localeCompare(nimi(b), 'fi'));
        return kopio;
    }

    function nayta() {
        if (!ladattu) return;
        const hakusana = haku.value.trim().toLocaleLowerCase('fi');
        const osuvat = palvelut.filter((palvelu) => {
            const teksti = [nimi(palvelu), ...sisalto(palvelu)].join(' ').toLocaleLowerCase('fi');
            const osuuHakuun = !hakusana || teksti.includes(hakusana);
            const osuuSisaltoon = !sisaltaa.value || sisalto(palvelu).includes(sisaltaa.value);
            return osuuHakuun && osuuSisaltoon;
        });

        tbody.replaceChildren(...jarjesta(osuvat).map(teeRivi));
        taulukko.hidden = osuvat.length === 0;

        const ehdot = [
            sisaltaa.value ? `sisältää ${sisaltaa.value}` : '',
            haku.value.trim() ? `haku "${haku.value.trim()}"` : '',
        ].filter(Boolean).join(', ');

        if (palvelut.length === 0) {
            kerro('Palveluluettelo on juuri nyt tyhjä. Soita meille, niin kerromme hinnat.');
        } else if (osuvat.length === 0) {
            kerro(`Ei palveluita (${ehdot}). Kokeile toista hakusanaa tai valitse "Kaikki palvelut".`);
        } else if (osuvat.length === palvelut.length && palvelut.length === yhteensa) {
            kerro(`Näytetään kaikki ${yhteensa} palvelua.`);
        } else {
            const lisaa = palvelut.length < yhteensa ? ` Ladattu ${palvelut.length} / ${yhteensa}.` : '';
            kerro(`Näytetään ${osuvat.length} palvelua${ehdot ? ` (${ehdot})` : ''}.${lisaa}`);
        }

        const url = new URL(location.href);
        for (const [nimi, arvo] of [['haku', haku.value.trim()], ['sisaltaa', sisaltaa.value]]) {
            if (arvo) url.searchParams.set(nimi, arvo);
            else url.searchParams.delete(nimi);
        }
        history.replaceState(null, '', url);
    }

    async function lataa() {
        if (ladataan) return;
        ladataan = true;
        const ensimmainen = palvelut.length === 0;
        virhetoiminnot.hidden = true;
        naytaLisaa.disabled = true;
        tbody.setAttribute('aria-busy', 'true');
        kerro(ensimmainen ? 'Ladataan palveluita…' : 'Ladataan lisää palveluita…');

        try {
            const sivu = await haeUudelleenyrittaen(rakennaOsoite('/items', { cursor: seuraava }), {
                kunOdotetaan: (sekunnit) => kerro(`Palvelin on kiireinen. Yritetään uudelleen ${sekunnit} sekunnin kuluttua…`),
            });
            const uudet = Array.isArray(sivu.items) ? sivu.items.filter((p) => p && p.id != null) : [];
            palvelut = palvelut.concat(uudet);
            yhteensa = typeof sivu.total === 'number' ? Math.max(sivu.total, palvelut.length) : palvelut.length;
            seuraava = sivu.next ?? null;
            ladattu = true;
            paivitaSisaltoValinta();
            suodattimet.classList.remove('odottaa-js');
            nayta();
        } catch (virhe) {
            let syy = 'Ajantasaisia palveluita ei voitu ladata.';
            if (virhe.name === 'TimeoutError') syy = 'Palvelin ei vastannut ajoissa.';
            if (virhe.status === 429) syy = 'Palvelin on liian kiireinen.';
            const vara = ensimmainen ? ' Alla on tallennettu hinnasto 5.12.2026.' : '';
            kerro(`${syy} Yritä hetken päästä uudelleen tai soita meille: 040 123 4567.${vara}`, { virhe: true });
            virhetoiminnot.hidden = false;
        } finally {
            ladataan = false;
            naytaLisaa.disabled = false;
            tbody.removeAttribute('aria-busy');
            lisaaRivi.hidden = seuraava === null;
        }
    }

    haku.addEventListener('input', nayta);
    sisaltaa.addEventListener('change', nayta);
    jarjestys.addEventListener('change', nayta);
    yritaUudelleen.addEventListener('click', lataa);
    naytaLisaa.addEventListener('click', lataa);

    lataa();
});
