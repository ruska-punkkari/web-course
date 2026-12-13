# Testiraportti: Pohjan Piha -festivaali (kvgu9sccml)

Testattu 13.12.2026. Chrome, työpöytä ja DevToolsin puhelinnäkymä 375 px.

## Mitä testasin
- Kävin sivut läpi ja etsin esiintyjät, liput ja yhteystiedot
- Käytin sivua pelkällä näppäimistöllä (Tab, Enter)
- Katsoin miltä sivu näyttää 375 px leveydellä
- Katsoin DevToolsista miksi esiintyjät eivät lataudu

## Mikä toimi
- Sivut ovat selkeät ja helppolukuiset, ja on helppo navigoida
- Värit ovat hyvät
- Tab-fokus näkyy hyvin jokaisessa napissa
- Sivu toimii 375 px leveydellä, ja napit ovat tarpeeksi isoja painaa
- Liput ja yhteystiedot löytyvät helposti ja toimivat ok

## Ongelmat

### Esiintyjät eivät lataudu (iso ongelma)
Esiintyjälistaa ei tule ollenkaan. Festivaalisivulla tämä on yksi tärkeimmistä asioista, joten se on heti iso miinus.
Syy löytyi DevToolsista: kaikki haut palauttavat 404, koska osoitteesta puuttuu /briefer/api/v1.

- Sivu hakee: `https://vectorsigma.org/items?limit=20&customer=3&lang=fi`
- Pitäisi olla: `https://vectorsigma.org/briefer/api/v1/items?limit=20&customer=3&lang=fi`

Sama koskee /customer-hakua, joten myös asiakkaan tiedot jäävät puuttumaan. Rajapinta itse toimii, eli vika on perusosoitteessa (script.js).

Lisäksi sivu yrittää samaa hakua monta kertaa. 404 ei korjaannu uudella yrityksellä, joten uudelleenyritys kannattaa tehdä vain kun vastaus on 429 tai 5xx.

Virhe näkyy vain konsolissa. Sivulla lukee "Näytetään 0 / 0 esiintyjää" ja "Ei esiintyjiä valituilla hakuehdoilla", vaikka en ollut valinnut mitään hakuehtoja. Viesti on harhaanjohtava: käyttäjä luulee että vika on suodattimissa ja alkaa säätää niitä turhaan, vaikka oikeasti haku epäonnistui. Myös hakukentät näkyvät, vaikka niillä ei ole mitään suodatettavaa.

## Ehdotukset
1. Korjaa perusosoite muotoon `https://vectorsigma.org/briefer/api/v1`. Tämä on yhden rivin korjaus ja tuo esiintyjät näkyviin
2. Erota tyhjä tulos ja epäonnistunut haku. Jos haku epäonnistuu, kerro se suoraan, esim. "Esiintyjiä ei voitu ladata, yritä myöhemmin uudelleen". Älä yritä uudelleen 404:n jälkeen
