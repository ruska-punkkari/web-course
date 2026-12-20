# Vertaistestiraportti: Antikvariaatti (uwg850i7vz)

Testattu 13.12.2026. Chrome, työpöytä ja DevToolsin puhelinnäkymä 375 px. Lisätarkistus 20.12.2026: logo ja Lighthouse.

## Ensivilkaisu (First look)
Antikvariaatin sivu. Hyvät värit ja teksti on helppo lukea. Info-tekstistä näkee heti, missä kauppa sijaitsee.

## Tehtävät (Tasks)
- **2 Käytännöt:** tehty, noin 30s. Kaupan sijainti löytyi heti info-tekstistä.
- **3 Valitse:** tehty, noin 20-40s. Kirjavalikoima toimii, ja kirjat löytyvät haulla.
- **4 Kysy:** tehty, 10-15s. Täytin ja lähetin kirjatoiveen. Lomake huomasi väärän sähköpostin ja tyhjät kirjakentät.
- **5 Puhelimella:** tehty, 1min. Puhelimella sivut toimivat ilman moitteita.

## Löydökset (Findings), vakavin ensin

### 1. Logo erottuu huonosti taustasta
Logo on tummanvihreä tummanvihreällä taustalla. Logon tekstiä "Vanha Sivu" on tosi vaikea lukea, ja logo melkein katoaa. Lighthouse ei huomaa tätä, koska logo on kuva, joten Accessibility on silti 100.
**Ehdotus:** vaaleampi versio logosta tummalle taustalle, tai vaalea tausta logon taakse.

### 2. Lisätiedot-kenttä on eri kohdassa kuin muut
Kirjatoive-sivulla "Lisätiedot (vapaaehtoinen)" -teksti on tekstikentän alareunan tasalla vasemmalla, kun muiden kenttien tekstit ovat kentän vieressä. Osuu heti silmään. Puhelimella sama kohta on oikein, eli vika on vain työpöydän asettelussa.
**Ehdotus:** laita Lisätiedot-teksti samaan kohtaan kuin muissa kentissä, esim. tekstikentän yläpuolelle.

### 3. Sivulta puuttuu meta description
Lighthouse (SEO 58) ilmoitti "Document does not have a meta description". Ilman kuvausta Google näyttää hakutuloksessa jonkun pätkän sivun tekstistä eikä lyhyttä esittelyä kaupasta. SEO-pisteitä laskee myös "Page is blocked from indexing", mutta se tulee kurssialustan noindexistä, ei sivun tekijältä.
**Ehdotus:** jokaiselle sivulle oma `<meta name="description">`, esim. etusivulle "Antikvariaatti Vanha Sivu Ähtärissä. Tuhansia käytettyjä kirjoja, hae kirjavalikoimasta tai jätä kirjatoive."

### 4. Sivuilla ei ole kuvia
Sivut ovat tosi yksinkertaiset ja pelkkää tekstiä. Se ei sinänsä haittaa, mutta kuva kaupasta auttaisi tunnistamaan paikan kun tulee käymään, ja kirjojen kansikuvat tekisivät kirjavalikoimasta kiinnostavamman.
**Ehdotus:** kuva kaupasta etusivulle ja kansikuvat kirjavalikoimaan.

## Mikä toimi
- Hyvät värit ja teksti on helppo lukea
- Info-sivut ovat pelkkää tekstiä, mutta mielestäni ne eivät tarvitse enempää
- Tab valitsee palkit oikein ja Enter toimii niissä
- Kirjavalikoima toimii, ja kirjat löytyvät haulla
- Puhelimella sivut toimivat ilman moitteita
- Lomakkeen tarkistukset toimivat: lomake huomaa sähköpostin ilman @-merkkiä ja kertoo, jos sekä kirjan nimi että kirjailija ovat tyhjiä
- Kun toiveen tarkistaa uudelleen, uusi yhteenveto korvaa vanhan
- Kirjatoiveen yhteenveto kertoo rehellisesti, ettei sähköpostia ole vielä lähetetty. Hyvä, ettei lomake esitä lähettävänsä
