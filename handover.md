# Luovutus: Autokorjaamo Hakolan verkkosivusto

Hei Pertti! Tässä yhteenveto siitä, mitä sivustolle tehtiin, mitä testaajat löysivät ja mitä on vielä jäljellä.

Sivusto: https://ruska-punkkari.github.io/web-course/

## Mikä muuttui suunnitelmasta

- **Ulkoasu.** Suunnitelmassa oli tavallinen vihreä-kerma-sinappi-sivu. Tein siitä 2000-luvun alun tyylisen (kiiltävät napit, ikkunamaiset laatikot), koska pieni perheyritys erottuu sillä ketjukorjaamojen samannäköisistä sivuista. Teidän värit ovat silti samat.
- **Huoltopyyntö siirtyi Ota yhteyttä -sivulle.** Suunnitelmassa lomake oli omalla sivullaan. Nyt lomake, yhteystiedot ja aukioloajat ovat samassa paikassa, ja tilalle tuli Meistä-sivu, jossa kerrotaan miten huoltoon pääsee.
- **Hinnasto tulee rajapinnasta.** Suunnitelmassa hinnat olivat kirjoitettu sivulle. Nyt palvelut, hinnat, kestot, osoite, aukioloajat ja suljetut päivät haetaan teidän tiedoista automaattisesti, joten niitä ei tarvitse päivittää sivulle käsin. Hinnastossa on haku, suodatus ja järjestäminen.
- **Lomake estää suljetut päivät.** Teidän muutospyynnön mukaan lomake ei hyväksy sunnuntaita eikä closed_dates-listan päiviä, ja suljetut päivät näkyvät valmiiksi kentän ohjeessa (commit [fa2a23b](https://github.com/ruska-punkkari/web-course/commit/fa2a23b)).
- **Lisäsin:** uutiset etusivulle (luettu-merkintä muistetaan), tumman tilan, Hakola FM -musiikkisoittimen ja 404-sivun. Sivu toimii myös ilman JavaScriptiä, jolloin näkyy viimeksi tallennettu hinnasto.

## Mitä käyttäjätesti näytti

Sivua testasi kolme kurssikaveria. Alla kaikki havainnot ja mitä niille tein.

- **Liikkuva tiedotenauha häiritsi lukemista, eikä sitä saanut pysäytettyä.** Testaaja oli oikeassa, ja tämä on myös saavutettavuusvaatimus. Nauhassa on nyt Pysäytä-nappi, ja se pysähtyy myös kun hiiri on sen päällä. Valinta muistetaan sivulta toiselle (commit [6fc8f97](https://github.com/ruska-punkkari/web-course/commit/6fc8f97)).
- **Mitä teemme -laatikot näyttivät klikattavilta, mutta eivät tehneet mitään.** Nyt ne ovat linkkejä, jotka vievät suoraan hinnastoon kyseisellä haulla (commit [6fc8f97](https://github.com/ruska-punkkari/web-course/commit/6fc8f97)).
- **Ikkunalaatikoiden _ □ × -kuvakkeet näyttävät napeilta.** Ei muutettu: ne ovat sivuston retroilmeen tunnusmerkki. Niihin ei pääse näppäimistöllä eikä ruudunlukija lue niitä, joten ne eivät haittaa sivun käyttöä.
- **Lomake ei estänyt suljettuja päiviä.** Yksi testaaja testasi vanhemman version, jossa 17.12. kelpasi vielä varauspäiväksi. Tämä oli jo korjattu teidän muutospyynnön myötä (commit [fa2a23b](https://github.com/ruska-punkkari/web-course/commit/fa2a23b)).
- **Hakola FM -soittimen tarkoitus jäi epäselväksi.** Ei poistettu: soitin ei koskaan käynnisty itsestään, se on pienempi kuin Tilaa huolto -nappi ja se kuuluu sivuston tunnelmaan. Jos se tuntuu teistä turhalta, sen voi poistaa helposti.
- Testaaja kehui, että puhelinnumero, osoite, aukioloajat ja Tilaa huolto löytyvät heti, ja kaikki testitehtävät onnistuivat alle puolessatoista minuutissa.

- Kolmannessa testissä kaikki tehtävät onnistuivat, eikä testaaja löytänyt ongelmia.

## Tunnetut ongelmat ja jatko

- **Lomake ei vielä lähetä sähköpostia.** Asiakas näkee yhteenvedon, mutta tieto ei tule teille. IT-kumppanin pitää kytkeä lomake sähköpostiin. Yhteenvedossa ei väitetä, että pyyntö olisi lähetetty.
- **Puhelinnumero ja sähköposti ovat esimerkkejä** (040 123 4567, info@hakola.example), koska niitä ei ole teidän tiedoissa. Lähettäkää oikeat, niin vaihdan ne.
- **Varahinnasto pitää päivittää käsin.** Jos tietoja ei saada haettua, sivu näyttää 5.12.2026 tallennetun hinnaston.
- **Kuvia ei ole.** Kuva korjaamosta ja teistä toisi sivulle lisää. Lähettäkää kuvia, niin lisään ne.
