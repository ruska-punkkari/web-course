
document.addEventListener('DOMContentLoaded', () => {
    const lista = document.getElementById('uutislista');
    const tila = document.getElementById('uutiset-tila');
    const pohja = document.getElementById('uutispohja');
    const virhe = document.getElementById('uutiset-virhe');
    const uudelleen = document.getElementById('uutiset-uudelleen');
    if (!lista) return;

    const LUETUT_AVAIN = 'hakola-luetut-uutiset';
    const NAYTETTAVIA = 3;
    let uutiset = [];

    function lueLuetut() {
        try {
            const tallennettu = JSON.parse(localStorage.getItem(LUETUT_AVAIN));
            return new Set(Array.isArray(tallennettu) ? tallennettu : []);
        } catch {
            return new Set();
        }
    }

    function tallennaLuetut(luetut) {
        try {
            localStorage.setItem(LUETUT_AVAIN, JSON.stringify([...luetut]));
        } catch {}
    }

    function kerroTila() {
        const lukematta = lista.querySelectorAll('[data-read="false"]').length;
        if (uutiset.length === 0) {
            tila.textContent = 'Ei uutisia juuri nyt.';
        } else if (lukematta === 0) {
            tila.textContent = `${uutiset.length} uutista, kaikki luettu.`;
        } else {
            tila.textContent = `${uutiset.length} uutista, joista ${lukematta} lukematta.`;
        }
    }

    function asetaLuettu(kortti, luettu) {
        kortti.dataset.read = String(luettu);
        kortti.querySelector('.uutinen-nappi').textContent = luettu ? 'Merkitse lukemattomaksi' : 'Merkitse luetuksi';
    }

    function teeKortti(uutinen, luetut) {
        const kortti = pohja.content.firstElementChild.cloneNode(true);
        kortti.dataset.id = uutinen.id;

        const paikka = kortti.querySelector('.uutinen-paiva');
        if (muotoilePaiva(uutinen.date)) {
            const aika = document.createElement('time');
            aika.dateTime = uutinen.date;
            aika.textContent = new Date(uutinen.date + 'T12:00').toLocaleDateString('fi-FI');
            paikka.append(aika);
        } else {
            paikka.remove();
        }

        kortti.querySelector('.uutinen-otsikko').textContent = typeof uutinen.title === 'string' && uutinen.title.trim() ? uutinen.title : 'Uutinen';
        const teksti = kortti.querySelector('.uutinen-teksti');
        if (typeof uutinen.text === 'string' && uutinen.text.trim()) teksti.textContent = uutinen.text;
        else teksti.remove();

        asetaLuettu(kortti, luetut.has(uutinen.id));
        return kortti;
    }

    lista.addEventListener('click', (e) => {
        const nappi = e.target.closest('.uutinen-nappi');
        if (!nappi) return;
        const kortti = nappi.closest('.uutinen');
        const luetut = lueLuetut();
        const luettu = kortti.dataset.read !== 'true';
        if (luettu) luetut.add(kortti.dataset.id);
        else luetut.delete(kortti.dataset.id);
        tallennaLuetut(luetut);
        asetaLuettu(kortti, luettu);
        kerroTila();
    });

    async function lataa() {
        virhe.hidden = true;
        tila.textContent = 'Ladataan uutisia…';
        try {
            const vastaus = await haeUudelleenyrittaen(rakennaOsoite('/news'), {
                kunOdotetaan: (sekunnit) => {
                    tila.textContent = `Palvelin on kiireinen. Yritetään uudelleen ${sekunnit} sekunnin kuluttua…`;
                },
            });
            uutiset = (Array.isArray(vastaus.items) ? vastaus.items : []).filter((u) => u && u.id != null).slice(0, NAYTETTAVIA);
            const luetut = lueLuetut();
            lista.replaceChildren(...uutiset.map((u) => teeKortti(u, luetut)));
            kerroTila();
        } catch (err) {
            tila.textContent = err.name === 'TimeoutError' ? 'Uutispalvelin ei vastannut ajoissa.' : 'Uutisia ei voitu ladata juuri nyt.';
            virhe.hidden = false;
        }
    }

    uudelleen.addEventListener('click', lataa);
    lataa();
});
