document.addEventListener('DOMContentLoaded', async () => {
    const kohteet = document.querySelectorAll('[data-asiakas]');
    if (kohteet.length === 0) return;

    let asiakas;
    try {
        asiakas = await haeAsiakas();
    } catch {
        return;
    }

    for (const kohde of kohteet) {
        const kentta = kohde.dataset.asiakas;
        const arvo = asiakas[kentta];

        if (kentta === 'closed_dates') {
            const paivat = (Array.isArray(arvo) ? arvo : [])
                .map((p) => muotoilePaiva(typeof p === 'string' ? p : p?.date))
                .filter(Boolean);
            if (paivat.length > 0) {
                kohde.querySelector('[data-paivat]').textContent = paivat.join(', ');
                kohde.hidden = false;
            }
            continue;
        }

        if (typeof arvo === 'string' && arvo.trim() !== '') {
            kohde.textContent = arvo;
            const rivi = kohde.closest('[data-asiakas-rivi]');
            if (rivi) rivi.hidden = false;
        }
    }
});
