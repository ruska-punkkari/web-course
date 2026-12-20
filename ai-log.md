# AI-loki

## Tekoäly teki
- Tekstisisällön sivuille
- Lomakkeen tarkistukset (script.js): virheilmoitukset kenttien alle, tunnistaa jos puhelinnumero on rekisterikentässä tai toisin päin, estää menneen päivän ja sunnuntain
- Lomakkeen yhteenvedon lähetyksen jälkeen
- Dark moden (light-dark() ja theme.js)
- Y2K-tyylin CSS:n
- Logon
- MP3-soittimen (player.js) ja taustamusiikin
- Moodboardin asettelu fiksummaksi/helppolukuisemmaksi
- Palveluiden haun, suodatuksen ja lajittelun (listing.js) ja statusrivin
- Popover-valikon (valikko.js)
- Lomakkeen siirron contact-sivulle ja uuden Meistä-sivun
- Asiakkaan muutospyynnön: lomake estää closed_dates-päivät (script.js)
- E4: rajapinnan haun (api.js), asiakastiedot sivuille (asiakas.js) ja palvelulistan rajapinnasta (listing.js): lataus-, tyhjä- ja virhetila, 429-uudelleenyritys, nullien käsittely ja Näytä lisää
- E5 osa 1: varahinnasto ilman JS:ää, napit piiloon ilman JS:ää, lomakkeen novalidate JS:ään, logon pienennys, popoverin CSS-ankkurointi, 15 s aikaraja rajapintakutsuille, CLS-korjaus (visibility: hidden) ja performance.md:n pohja
- E5 osa 2: otsikot ja kuvaukset joka sivulle, h1 kertoo mikä sivu on, Open Graph ja jakokuva, favicon-setti, robots.txt, sitemap.xml, 404.html ja JSON-LD (AutoRepair)
- Live-tehtävä: uutiset etusivulle /news-rajapinnasta, luettu-tila muistetaan localStorageen (uutiset.js)
- Lopullinen palautus: tiedotenauhan pysäytysnappi ja Mitä teemme -laatikot linkeiksi käyttäjätestin perusteella, live-tehtävän korjaus (3 tuoreinta uutista) ja handover.md:n pohja
- E6 korjaus: vertaisraportit uusiksi vaadituilla otsikoilla (Ensivilkaisu, Tehtävät, Löydökset, Mikä toimi) ja a11y.md tehty AI:n kanssa. Havainnot ja testit ovat omiani, AI auttoi muotoilussa ja tarkisti commit-viittaukset
- Lopputarkistus: AI ajoi axen 320 px leveydellä ja löysi, ettei vaakasuunnassa vieritettävään hinnastoon päässyt näppäimistöllä. Korjattu tabindex="0" ja role="region"
- E6: Claude auttoi muotoilemaan testiraportit ja selitti DevToolsin virheet (väärä perusosoite ja väärä asiakasnumero). Testauksen ja havainnot tein itse.


## Itse tein
- Sivujen rakenteen ja ensimmäisen version CSS:stä
- Valitsin että header tehdään Laulajan Autokorjaamon sivun mallin mukaan (laulajanautokorjaamo.fi)
- Päätin Y2K-tyylistä
- Pyysin logoon auton
- Keksin MP3-soittimen ja että sen saa helposti pois päältä
- Korjasin opettajan palautteen perusteella: värimuuttujat nimetty käyttötarkoituksen mukaan, lisätty dark mode ja moodboard
- Kävin läpi ja testasin tekoälyn tekemät jutut
- Korjasin E1-E3 palautteen perusteella: validaattorivirhe, 320 px leveys, axe-huomiot, lomake contact-sivulle, suodatus ja popover
- Mittasin ennen-luvut (Network ja Lighthouse) ja testasin sivut JavaScript pois päältä
- Huomasin Safarilla että lista jäi lataamaan ikuisesti ja Lighthousella että Performance putosi CLS:n takia

## Mitä opin
- display: none poistaa elementin asettelusta, visibility: hidden varaa sille paikan. Jos JS lisää jotain näkyviin myöhemmin, display: none aiheuttaa CLS:ää
- og:image tarvitsee täyden https-osoitteen, ja 404.html:ssä pitää käyttää täysiä osoitteita koska se näytetään missä polussa tahansa
- Ladataan-teksti HTML:ssä on huono, koska ilman JS:ää se ei lopu koskaan. Parempi laittaa oikea sisältö ja antaa JS:n korvata se
- fetch ei heitä virhettä 404:stä tai 500:sta, res.ok pitää tarkistaa itse
- Rajapinnan teksti laitetaan textContentilla, ei innerHTML:llä
- Flex on yhteen suuntaan, grid kahteen
- Muuttujat kannattaa nimetä sen mukaan mihin niitä käytetään, ei värin mukaan. Muuten pitää muuttaa joka paikkaan jos väri vaihtuu
- light-dark() valitsee värin color-scheme-asetuksen mukaan, niin jokainen väri pitää määritellä vain kerran

## Mitä vielä harjoitella
- JavaScriptiä, varsinkin lomakkeen tarkistusta
- Saavutettavuutta (aria-attribuutit)