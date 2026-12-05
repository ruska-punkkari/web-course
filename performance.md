## Etusivu (index.html)

| | Ennen | Jälkeen |
|---|---|---|
| Siirretty | 43 kt | 14 kt |
| Pyynnöt | 10 | 9 |
| Lighthouse Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best practices | 96 | 100 |
| SEO | 91 | 100 |

## Mitä muutin
- Logo 256 px → 80 px ja 64 värin paletti. 32 kt → 2 kt
- mp3-soittimen preload metadata → none. Ensimmäisessä jälkeen-mittauksessa siirtoa oli 80 kt, koska Chrome latasi preload="metadata":lla 65 kt musiikkia etukäteen. Nyt tiedosto latautuu vasta kun painaa play
- Hinnasto on nyt myös HTML:ssä varasisältönä. JavaScript korvaa sen rajapinnan datalla. Ennen ilman JS:ää sivulla luki vain "Ladataan palveluita…" eikä hintoja näkynyt ollenkaan
- Hakukentät, teemanappi ja musiikkisoitin piilossa kunnes JS toimii, koska ilman sitä ne eivät tee mitään
- Lomakkeen novalidate siirretty JS:ään, joten ilman JS:ää selaimen oma tarkistus toimii. Lomakkeessa kerrotaan myös puhelin ja sähköposti
- Palvelut-valikko sijoitetaan CSS:n anchor()-ankkuroinnilla, joten se toimii myös ilman JS:ää
- Rajapintakutsuille 15 s aikaraja. Kun rajapinta oli alhaalla, sivu jäi Safarissa lataamaan ikuisesti
- prefers-reduced-motion koskee nyt kaikkia animaatioita
- Best practices ja SEO nousivat E5 osa 2:n muutoksilla (meta-kuvaukset, favicon)

## Huomiot
Sivu oli jo valmiiksi kevyt, koska kuvia on vain logo ja fontit ovat laitteen omia (Verdana, Trebuchet MS). Suurin parannus oli siksi toimivuus ilman JavaScriptiä, ei nopeus.

Ensimmäinen versio huononsi Performancea 100 → 88. Lighthouse näytti CLS 0,247 (raja 0,1). Olin piilottanut soittimen ja teemanapin hidden-attribuutilla, jolloin ne eivät vie tilaa. Kun JS lisäsi ne, header kasvoi ja koko sivu hyppäsi alas. Korjasin vaihtamalla visibility: hidden, jolloin paikka on varattu mutta nappi ei näy eikä siihen pääse. Lisäksi teemanapissa luki aluksi "Teema" ja JS vaihtoi sen pidempään tekstiin, mikä rivitti headerin puhelimella.

Kokeilin myös logon tallentamista täysillä väreillä 80 px kokoisena, mutta siitä tuli 9 kt. Paletilla 2 kt eikä eroa näe.

"Use efficient cache lifetimes" -huomautukselle ei voi tehdä mitään, koska GitHub Pages päättää välimuistin ajan itse (10 min).