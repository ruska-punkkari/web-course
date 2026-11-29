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
- E4: rajapinnan haun (api.js), asiakastiedot sivuille (asiakas.js) ja palvelulistan rajapinnasta (listing.js): lataus-, tyhjä- ja virhetila, 429-uudelleenyritys, nullien käsittely ja Näytä lisää

## Itse tein
- Sivujen rakenteen ja ensimmäisen version CSS:stä
- Valitsin että header tehdään Laulajan Autokorjaamon sivun mallin mukaan (laulajanautokorjaamo.fi)
- Päätin Y2K-tyylistä
- Pyysin logoon auton
- Keksin MP3-soittimen ja että sen saa helposti pois päältä
- Korjasin opettajan palautteen perusteella: värimuuttujat nimetty käyttötarkoituksen mukaan, lisätty dark mode ja moodboard
- Kävin läpi ja testasin tekoälyn tekemät jutut
- Korjasin E1-E3 palautteen perusteella: validaattorivirhe, 320 px leveys, axe-huomiot, lomake contact-sivulle, suodatus ja popover

## Mitä opin
- fetch ei heitä virhettä 404:stä tai 500:sta, res.ok pitää tarkistaa itse
- Rajapinnan teksti laitetaan textContentilla, ei innerHTML:llä
- Flex on yhteen suuntaan, grid kahteen
- Muuttujat kannattaa nimetä sen mukaan mihin niitä käytetään, ei värin mukaan. Muuten pitää muuttaa joka paikkaan jos väri vaihtuu
- light-dark() valitsee värin color-scheme-asetuksen mukaan, niin jokainen väri pitää määritellä vain kerran

## Mitä vielä harjoitella
- JavaScriptiä, varsinkin lomakkeen tarkistusta
- Saavutettavuutta (aria-attribuutit)
