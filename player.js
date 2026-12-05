(() => {
    const AVAIN_VOLUME = 'soitin-volume';
    const AVAIN_SOI = 'soitin-soi';
    const AVAIN_KOHTA = 'soitin-kohta';

    function lue(avain, oletus) {
        try {
            const arvo = localStorage.getItem(avain);
            return arvo === null ? oletus : arvo;
        } catch {
            return oletus;
        }
    }

    function tallenna(avain, arvo) {
        try {
            localStorage.setItem(avain, arvo);
        } catch {}
    }

    document.addEventListener('DOMContentLoaded', () => {
        const soitin = document.querySelector('.soitin');
        const audio = document.getElementById('soitin-audio');
        const play = document.getElementById('soitin-play');
        const stop = document.getElementById('soitin-stop');
        const volume = document.getElementById('soitin-volume');
        if (!soitin || !audio) return;
        soitin.classList.remove('odottaa-js');

        audio.volume = Number(lue(AVAIN_VOLUME, '0.4'));
        volume.value = audio.volume;

        function paivita() {
            const soi = !audio.paused;
            play.textContent = soi ? '❚❚' : '▶';
            play.setAttribute('aria-label', soi ? 'Tauko' : 'Soita taustamusiikki');
            soitin.classList.toggle('soi', soi);
        }

        play.addEventListener('click', () => {
            if (audio.paused) {
                audio.play().catch(() => {});
                tallenna(AVAIN_SOI, '1');
            } else {
                audio.pause();
                tallenna(AVAIN_SOI, '0');
            }
        });

        stop.addEventListener('click', () => {
            audio.pause();
            audio.currentTime = 0;
            tallenna(AVAIN_SOI, '0');
            tallenna(AVAIN_KOHTA, '0');
        });

        volume.addEventListener('input', () => {
            audio.volume = Number(volume.value);
            tallenna(AVAIN_VOLUME, volume.value);
        });

        audio.addEventListener('play', paivita);
        audio.addEventListener('pause', paivita);

        window.addEventListener('pagehide', () => {
            tallenna(AVAIN_KOHTA, String(audio.currentTime));
        });

        if (lue(AVAIN_SOI, '0') === '1') {
            audio.addEventListener('loadedmetadata', () => {
                audio.currentTime = Number(lue(AVAIN_KOHTA, '0')) % audio.duration;
            }, { once: true });
            audio.play().catch(() => {});
        }

        paivita();
    });
})();
