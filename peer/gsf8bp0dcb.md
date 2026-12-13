# Testiraportti: Antikvariaatti (gsf8bp0dcb)

Testattu 13.12.2026. Chrome, työpöytä ja DevToolsin puhelinnäkymä 375 px.

## Mitä testasin
- Kävin etusivun ja Tietoa meistä -sivun läpi
- Yritin selata kirjaluetteloa
- Täytin ja lähetin kirjatoiveen lomakkeen, myös väärällä sähköpostilla ja tyhjillä kirjakentillä
- Käytin sivua pelkällä näppäimistöllä (Tab, Enter)
- Katsoin miltä sivu näyttää 375 px leveydellä

## Mikä toimi
- Sininen teema, ja Tabilla liikkuminen toimii niin kuin pitää
- Sivut skaalautuvat oikein 375 px leveydellä, ja kaikki on ok puhelinnäkymässä
- Sähköpostin tarkistus toimii, ja virheviesti on selkeä: "Sähköpostiosoite ei näytä oikealta. Kokeile muotoa nimi@esimerkki.fi." Viesti kertoo myös miten korjata
- Jos kirjan nimi ja kirjailija ovat tyhjiä, lomake sanoo "Kirjoita kirjan nimi tai kirjailija"
- Toiveen lähettäminen toimii
- Kun kirjaluettelo ei lataudu, sivu näyttää virheviestin ja Yritä uudelleen -napin, eikä jää tyhjäksi

## Ongelmat

### 1. Kirjaluettelo ei lataudu (iso ongelma)
Kirjaluettelossa lukee "Kirjoja ei voitu ladata. Tarkista verkkoyhteytesi ja yritä uudelleen." Kirjaluettelo on antikvariaatin tärkein sivu, joten tämä on iso miinus.
Syy löytyi DevToolsista: haku palauttaa 404, koska asiakasnumero on väärä.

- Sivu hakee: `https://vectorsigma.org/briefer/api/v1/items?customer=40&lang=fi`

Kurssin rajapinnassa asiakasnumerot ovat 1–10, joten asiakasta 40 ei ole. Osoite on muuten oikein, eli kyseessä on luultavasti kirjoitusvirhe app.js:ssä.

Lisäksi sivu yrittää samaa hakua seitsemän kertaa. 404 ei korjaannu uudella yrityksellä, joten uudelleenyritys kannattaa tehdä vain kun vastaus on 429 tai 5xx.

### 2. Lorem ipsumia etusivulla ja Tietoa meistä -sivulla
Etusivulla ja Tietoa meistä -sivulla on vielä lorem ipsum -täyteteksti oikean tekstin sijaan. Myös Löydä meidät -kohdassa lukee "Lorem ipsum dolor sit amet, Ähtäri", joten kaupan osoitetta ei löydy. Asiakas, joka haluaa tulla käymään, ei tiedä minne mennä.

## Ehdotukset
1. Tarkista asiakasnumero toimeksiannosta ja korjaa se app.js:ään. Tämä on yhden luvun korjaus ja tuo kirjaluettelon näkyviin. Älä yritä uudelleen 404:n jälkeen
2. Virheviesti pyytää tarkistamaan verkkoyhteyden, vaikka vika ei ole käyttäjän verkossa. Parempi viesti olisi esim. "Kirjoja ei voitu ladata juuri nyt. Yritä hetken päästä uudelleen tai soita meille."
3. Vaihda lorem ipsum oikeaan tekstiin: lyhyt esittely antikvariaatista ja kaupan oikea osoite ja aukioloajat. Lorem ipsum on myös kurssin lopullisen palautuksen tarkistuslistalla
