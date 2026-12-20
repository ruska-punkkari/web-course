# Vertaistestiraportti: Antikvariaatti (gsf8bp0dcb)

Testattu 13.12.2026. Chrome, työpöytä ja DevToolsin puhelinnäkymä 375 px.

## Ensivilkaisu (First look)
Antikvariaatin sivu Ähtärissä, sininen teema. Etusivulla on vielä lorem ipsumia, joten heti ei selviä mikä kauppa on kyseessä.

## Tehtävät (Tasks)
- **2 Käytännöt:** ei onnistunut, noin 20s. Löydä meidät -kohdassa lukee "Lorem ipsum dolor sit amet, Ähtäri", joten kaupan osoitetta ei löytynyt (löydös 2).
- **3 Valitse:** ei onnistunut, noin 10s. Kirjaluettelo ei latautunut (löydös 1).
- **4 Kysy:** tehty, noin 10s. Kirjatoiveen lähettäminen toimii. Lomake huomasi väärän sähköpostin ja tyhjät kirjakentät selkeillä viesteillä.
- **5 Puhelimella:** tehty, noin 2min. Sivut skaalautuvat oikein 375 px leveydellä.

## Löydökset (Findings), vakavin ensin

### 1. Kirjaluettelo ei lataudu
Kirjaluettelossa lukee "Kirjoja ei voitu ladata. Tarkista verkkoyhteytesi ja yritä uudelleen." Kirjaluettelo on antikvariaatin tärkein sivu, joten tämä on iso miinus.
Syy löytyi DevToolsista: haku palauttaa 404, koska asiakasnumero on väärä.

- Sivu hakee: `https://vectorsigma.org/briefer/api/v1/items?customer=40&lang=fi`

Kurssin rajapinnassa asiakasnumerot ovat 1–10, joten asiakasta 40 ei ole. Osoite on muuten oikein, eli kyseessä on luultavasti kirjoitusvirhe app.js:ssä.
**Ehdotus:** tarkista asiakasnumero toimeksiannosta ja korjaa se app.js:ään. Yhden luvun korjaus.

### 2. Lorem ipsumia etusivulla ja Tietoa meistä -sivulla
Etusivulla ja Tietoa meistä -sivulla on vielä lorem ipsum -täyteteksti oikean tekstin sijaan. Myös Löydä meidät -kohdassa lukee "Lorem ipsum dolor sit amet, Ähtäri", joten kaupan osoitetta ei löydy. Asiakas, joka haluaa tulla käymään, ei tiedä minne mennä.
**Ehdotus:** vaihda lorem ipsum oikeaan tekstiin: lyhyt esittely antikvariaatista ja kaupan oikea osoite ja aukioloajat. Lorem ipsum on myös kurssin lopullisen palautuksen tarkistuslistalla.

### 3. Virheviesti ohjaa etsimään vikaa väärästä paikasta
Kun kirjaluettelo ei lataudu, viesti pyytää tarkistamaan verkkoyhteyden, vaikka vika ei ole käyttäjän verkossa (muu sivu latautuu normaalisti).
**Ehdotus:** esim. "Kirjoja ei voitu ladata juuri nyt. Yritä hetken päästä uudelleen tai ota yhteyttä."

### 4. Turhat uudelleenyritykset 404:n jälkeen
Sivu yrittää samaa hakua seitsemän kertaa (näkyy konsolissa). 404 ei korjaannu uudella yrityksellä.
**Ehdotus:** yritä uudelleen vain kun vastaus on 429 tai 5xx.

## Mikä toimi
- Sininen teema, ja Tabilla liikkuminen toimii niin kuin pitää
- Sivut skaalautuvat oikein 375 px leveydellä, ja kaikki on ok puhelinnäkymässä
- Sähköpostin tarkistus toimii, ja virheviesti on selkeä: "Sähköpostiosoite ei näytä oikealta. Kokeile muotoa nimi@esimerkki.fi." Viesti kertoo myös miten korjata
- Jos kirjan nimi ja kirjailija ovat tyhjiä, lomake sanoo "Kirjoita kirjan nimi tai kirjailija"
- Toiveen lähettäminen toimii
- Kun kirjaluettelo ei lataudu, sivu näyttää virheviestin ja Yritä uudelleen -napin, eikä jää tyhjäksi
