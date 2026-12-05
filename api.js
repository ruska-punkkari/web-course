const API_OSOITE = 'https://vectorsigma.org/briefer/api/v1';
const ASIAKASNUMERO = 4;
const AIKARAJA_MS = 15000;

class HttpVirhe extends Error {
    constructor(status, odotusSekunteina) {
        super(`HTTP ${status}`);
        this.status = status;
        this.odotusSekunteina = odotusSekunteina;
    }
}

function odota(ms) {
    return new Promise((valmis) => setTimeout(valmis, ms));
}

function rakennaOsoite(polku, parametrit = {}) {
    const url = new URL(API_OSOITE + polku);
    url.searchParams.set('customer', ASIAKASNUMERO);
    url.searchParams.set('lang', 'fi');
    for (const [nimi, arvo] of Object.entries(parametrit)) {
        if (arvo != null && arvo !== '') url.searchParams.set(nimi, arvo);
    }
    return url;
}

async function haeJSON(url) {
    const vastaus = await fetch(url, { signal: AbortSignal.timeout(AIKARAJA_MS) });
    if (!vastaus.ok) {
        let sekunnit = Number(vastaus.headers.get('Retry-After'));
        if (!sekunnit) {
            try {
                sekunnit = Number((await vastaus.json()).retry_after);
            } catch {}
        }
        throw new HttpVirhe(vastaus.status, sekunnit || 3);
    }
    return vastaus.json();
}

async function haeUudelleenyrittaen(url, { yrityksia = 3, kunOdotetaan } = {}) {
    for (let yritys = 1; ; yritys++) {
        try {
            return await haeJSON(url);
        } catch (virhe) {
            if (virhe.status !== 429 || yritys === yrityksia) throw virhe;
            if (kunOdotetaan) kunOdotetaan(virhe.odotusSekunteina);
            await odota(virhe.odotusSekunteina * 1000);
        }
    }
}

const ASIAKAS_VARASTO = 'hakola-asiakas';
let asiakasLupaus = null;

function haeAsiakas() {
    if (asiakasLupaus) return asiakasLupaus;
    asiakasLupaus = (async () => {
        try {
            const tallennettu = sessionStorage.getItem(ASIAKAS_VARASTO);
            if (tallennettu) return JSON.parse(tallennettu);
        } catch {}
        const asiakas = await haeUudelleenyrittaen(rakennaOsoite('/customer'));
        try {
            sessionStorage.setItem(ASIAKAS_VARASTO, JSON.stringify(asiakas));
        } catch {}
        return asiakas;
    })();
    asiakasLupaus.catch(() => {
        asiakasLupaus = null;
    });
    return asiakasLupaus;
}

function muotoileHinta(luku) {
    return luku.toLocaleString('fi-FI', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0, maximumFractionDigits: 2 });
}

function muotoilePaiva(paiva) {
    if (typeof paiva !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(paiva)) return null;
    return new Date(paiva + 'T12:00').toLocaleDateString('fi-FI', { weekday: 'short', day: 'numeric', month: 'numeric', year: 'numeric' });
}
