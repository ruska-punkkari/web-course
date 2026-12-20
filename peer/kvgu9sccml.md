# Vertaistestiraportti: Pohjan Piha -festivaali (kvgu9sccml)

Testattu 13.12.2026. Chrome, työpöytä ja DevToolsin puhelinnäkymä 375 px.

## Ensivilkaisu (First look)
Pohjan Piha on kesäfestivaali Alavudella. Sivut ovat hyvin yksinkertaiset, värit ovat ok ja teksti on helppo lukea. Sivuilla on helppo navigoida.

## Tehtävät (Tasks)
- **2 Käytännöt:** tehty, 30s. Liput ja yhteystiedot löytyivät helposti.
- **3 Valitse:** ei onnistunut, 1min. Esiintyjälistaa ei tullut ollenkaan, joten en voinut valita esiintyjää (löydös 1).
- **4 Kysy:** tehty, 15s. Täytin Liput & yhteystiedot -sivun lomakkeen (nimi, sähköposti, aihe Lippukysymykset) ja painoin Lähetä viesti. Sivu näytti "Kiitos! Viestisi on tarkistettu ja valmis lähetettäväksi."
- **5 Puhelimella:** tehty, 1-2min. Sivu toimii 375 px leveydellä, ja napit ovat tarpeeksi isoja painaa.

## Löydökset (Findings), vakavin ensin

### 1. Esiintyjät eivät lataudu
Esiintyjälistaa ei tule ollenkaan. Festivaalisivulla tämä on yksi tärkeimmistä asioista, joten se on heti iso miinus.
Syy löytyi DevToolsista: kaikki haut palauttavat 404, koska osoitteesta puuttuu /briefer/api/v1.

- Sivu hakee: `https://vectorsigma.org/items?limit=20&customer=3&lang=fi`
- Pitäisi olla: `https://vectorsigma.org/briefer/api/v1/items?limit=20&customer=3&lang=fi`

Sama koskee /customer-hakua, joten myös asiakkaan tiedot jäävät puuttumaan. Rajapinta itse toimii, eli vika on perusosoitteessa (script.js).
**Ehdotus:** korjaa perusosoite muotoon `https://vectorsigma.org/briefer/api/v1`. Yhden rivin korjaus.

### 2. Harhaanjohtava viesti, kun haku epäonnistuu
Sivulla lukee "Näytetään 0 / 0 esiintyjää" ja "Ei esiintyjiä valituilla hakuehdoilla", vaikka en ollut valinnut mitään hakuehtoja. Käyttäjä luulee että vika on suodattimissa ja alkaa säätää niitä turhaan, vaikka oikeasti haku epäonnistui. Myös hakukentät näkyvät, vaikka niillä ei ole mitään suodatettavaa. Virhe näkyy vain konsolissa.
**Ehdotus:** erota tyhjä tulos ja epäonnistunut haku. Jos haku epäonnistuu, kerro se suoraan, esim. "Esiintyjiä ei voitu ladata, yritä myöhemmin uudelleen".

### 3. Turhat uudelleenyritykset 404:n jälkeen
Sivu yrittää samaa hakua monta kertaa peräkkäin (näkyy konsolissa). 404 ei korjaannu uudella yrityksellä.
**Ehdotus:** yritä uudelleen vain kun vastaus on 429 tai 5xx.

## Mikä toimi
- Sivut ovat selkeät ja helppolukuiset, ja on helppo navigoida
- Värit ovat hyvät
- Tab-fokus näkyy hyvin jokaisessa napissa
- Sivu toimii 375 px leveydellä, ja napit ovat tarpeeksi isoja painaa
- Liput ja yhteystiedot löytyvät helposti ja toimivat ok
