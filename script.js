const lomake = document.getElementById('lomake');
const vahvistus = document.getElementById('vahvistus');
const yhteenveto = document.getElementById('yhteenveto');
const paivaKentta = document.getElementById('paiva');
const paivaOhje = document.getElementById('paiva-ohje');
const kosketut = new Set();

const OHJE_PERUS = 'Arkipäivä. Lauantai sopimuksen mukaan, sunnuntaisin suljettu.';
let ohje = OHJE_PERUS;
let suljetutPaivat = new Set();

function tanaan() {
    const nyt = new Date();
    const kk = String(nyt.getMonth() + 1).padStart(2, '0');
    const pv = String(nyt.getDate()).padStart(2, '0');
    return `${nyt.getFullYear()}-${kk}-${pv}`;
}

function vainNumerot(arvo) {
    return arvo.replace(/[\s\-()]/g, '');
}

function nayttaaPuhelimelta(arvo) {
    return /^\+?\d{6,}$/.test(vainNumerot(arvo));
}

function nayttaaRekisterilta(arvo) {
    return /^[A-ZÅÄÖ]{1,3}-?\d{1,3}$/i.test(arvo.trim().replace(/\s+/g, ''));
}

const tarkistukset = {
    rekisteri(kentta) {
        const arvo = kentta.value.trim();
        if (!arvo) return 'Kirjoita auton rekisterinumero.';
        if (nayttaaPuhelimelta(arvo)) return 'Tämä näyttää puhelinnumerolta. Kirjoita tähän auton rekisterinumero (esim. ABC-123) ja puhelinnumero sille varattuun kenttään.';
        if (!nayttaaRekisterilta(arvo)) return 'Rekisterinumero on muotoa ABC-123.';
        return '';
    },
    vika(kentta) {
        const arvo = kentta.value.trim();
        if (!arvo) return 'Kerro lyhyesti, mikä autossa on vialla.';
        if (arvo.length < 10) return 'Kerro viasta vähän tarkemmin (vähintään 10 merkkiä).';
        return '';
    },
    nimi(kentta) {
        return kentta.value.trim() ? '' : 'Kirjoita nimesi.';
    },
    puhelin(kentta) {
        const arvo = kentta.value.trim();
        if (!arvo) return 'Kirjoita puhelinnumero, niin voimme soittaa sinulle.';
        if (nayttaaRekisterilta(arvo)) return 'Tämä näyttää rekisterinumerolta. Kirjoita tähän puhelinnumerosi.';
        if (!/^(\+358|0)\d{6,12}$/.test(vainNumerot(arvo))) return 'Tarkista puhelinnumero, esim. 040 123 4567 tai +358 40 123 4567.';
        return '';
    },
    sahkoposti(kentta) {
        kentta.setCustomValidity('');
        return kentta.validity.typeMismatch ? 'Tarkista sähköpostiosoite, esim. nimi@esimerkki.fi.' : '';
    },
    paiva(kentta) {
        paivaOhje.textContent = ohje;
        const arvo = kentta.value;
        if (!arvo) return kentta.validity.badInput ? 'Päivämäärä on virheellinen.' : 'Valitse toivottu päivä.';
        if (arvo < tanaan()) return 'Tämä päivä on jo mennyt. Valitse tänään tai myöhemmin oleva päivä.';
        const viikonpaiva = new Date(arvo + 'T12:00').getDay();
        if (viikonpaiva === 0) return 'Olemme sunnuntaisin suljettu. Valitse toinen päivä.';
        if (suljetutPaivat.has(arvo)) return `Korjaamo on suljettu ${muotoilePaiva(arvo)}. Valitse toinen päivä.`;
        if (viikonpaiva === 6) paivaOhje.textContent = 'Lauantai käy sopimuksen mukaan. Vahvistamme sen puhelimessa.';
        return '';
    }
};

function tarkista(kentta, nayta) {
    const tarkistus = tarkistukset[kentta.name];
    if (!tarkistus) return true;
    const viesti = tarkistus(kentta);
    kentta.setCustomValidity(viesti);
    if (nayta) {
        document.getElementById(`${kentta.name}-virhe`).textContent = viesti;
        kentta.setAttribute('aria-invalid', viesti ? 'true' : 'false');
    }
    return !viesti;
}

function tarkistaKaikki(nayta) {
    let ensimmainenVirhe = null;
    for (const nimi of Object.keys(tarkistukset)) {
        const kentta = lomake.elements[nimi];
        if (!tarkista(kentta, nayta) && !ensimmainenVirhe) ensimmainenVirhe = kentta;
    }
    return ensimmainenVirhe;
}

function rekisteriSiistiksi(arvo) {
    const puhdas = arvo.trim().replace(/\s+/g, '').toUpperCase();
    return puhdas.includes('-') ? puhdas : puhdas.replace(/^([A-ZÅÄÖ]+)(\d+)$/, '$1-$2');
}

function naytaYhteenveto(pyynto) {
    const rivit = [
        ['Rekisterinumero', pyynto.rekisteri],
        ['Ajoneuvo', pyynto.ajoneuvo],
        ['Vika', pyynto.vika],
        ['Nimi', pyynto.nimi],
        ['Puhelin', pyynto.puhelin],
        ['Sähköposti', pyynto.sahkoposti || '–'],
        ['Toivottu päivä', new Date(pyynto.paiva + 'T12:00').toLocaleDateString('fi-FI', { weekday: 'long', day: 'numeric', month: 'numeric', year: 'numeric' })]
    ];
    yhteenveto.replaceChildren();
    for (const [otsikko, arvo] of rivit) {
        const dt = document.createElement('dt');
        const dd = document.createElement('dd');
        dt.textContent = otsikko;
        dd.textContent = arvo;
        yhteenveto.append(dt, dd);
    }
}

lomake.noValidate = true;
paivaKentta.min = tanaan();

haeAsiakas()
    .then((asiakas) => {
        const paivat = (Array.isArray(asiakas.closed_dates) ? asiakas.closed_dates : [])
            .map((p) => (typeof p === 'string' ? p : p?.date))
            .filter((p) => muotoilePaiva(p) !== null);
        suljetutPaivat = new Set(paivat);
        const tulevat = paivat.filter((p) => p >= tanaan()).sort();
        if (tulevat.length > 0) {
            ohje = `${OHJE_PERUS} Lisäksi suljettu: ${tulevat.map(muotoilePaiva).join(', ')}.`;
        }
    })
    .catch(() => {
        ohje = `${OHJE_PERUS} Poikkeuksellisia suljettuja päiviä ei saatu ladattua, joten vahvistamme päivän puhelimessa.`;
    })
    .finally(() => {
        tarkista(paivaKentta, kosketut.has('paiva'));
    });
tarkistaKaikki(false);

lomake.addEventListener('input', (e) => {
    tarkista(e.target, kosketut.has(e.target.name));
});

lomake.addEventListener('focusout', (e) => {
    if (!tarkistukset[e.target.name]) return;
    if (e.target.value.trim()) kosketut.add(e.target.name);
    tarkista(e.target, kosketut.has(e.target.name));
});

lomake.addEventListener('submit', (e) => {
    e.preventDefault();
    Object.keys(tarkistukset).forEach((nimi) => kosketut.add(nimi));
    const virheellinen = tarkistaKaikki(true);
    if (virheellinen) {
        virheellinen.focus();
        return;
    }
    lomake.elements.rekisteri.value = rekisteriSiistiksi(lomake.elements.rekisteri.value);
    const pyynto = Object.fromEntries(new FormData(lomake));
    naytaYhteenveto(pyynto);
    lomake.hidden = true;
    vahvistus.hidden = false;
    vahvistus.focus();
});

document.getElementById('muokkaa').addEventListener('click', () => {
    vahvistus.hidden = true;
    lomake.hidden = false;
    lomake.elements.rekisteri.focus();
});
