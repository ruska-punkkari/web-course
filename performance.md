# Suorituskyky

Mitattu Chromen incognito-ikkunassa GitHub Pagesista. Network: Disable cache päällä. Lighthouse: Mobile.

## Etusivu (index.html)

| | Ennen | Jälkeen |
|---|---|---|
| Siirretty | 43 kt | MITTAA |
| Pyynnöt | 10 | MITTAA |
| Lighthouse Performance | 100 | MITTAA |
| Accessibility | 100 | MITTAA |
| Best practices | 96 | MITTAA |
| SEO | 91 | MITTAA |

## Mitä muutin
- Logo 256 px → 80 px ja 64 värin paletti. 32 kt → 2 kt. Logo oli 3/4 koko etusivun "painosta", joten tämä oli suurin muutos
- Hinnasto on nyt myös HTML:ssä varasisältönä. JavaScript korvaa sen rajapinnan datalla. Ennen ilman JS:ää sivulla luki vain "Ladataan palveluita…" eikä hintoja näkynyt ollenkaan
- Hakukentät, teemanappi ja musiikkisoitin piilossa kunnes JS toimii, koska ilman sitä ne eivät tee mitään
- Lomakkeen novalidate siirretty JS:ään, joten ilman JS:ää selaimen oma tarkistus toimii. Lomakkeessa kerrotaan myös puhelin ja sähköposti
- Palvelut-valikko sijoitetaan CSS:n anchor()-ankkuroinnilla, joten se toimii myös ilman JS:ää
- prefers-reduced-motion koskee nyt kaikkia animaatioita

## Huomiot
Sivu oli jo valmiiksi kevyt, koska kuvia on vain logo ja fontit ovat laitteen omia (Verdana, Trebuchet MS). Suurin parannus oli siksi toimivuus ilman JavaScriptiä, ei nopeus.

Ensimmäinen versio huononsi Performancea 100 → 88. Lighthouse näytti CLS 0,247 (raja 0,1). Olin piilottanut soittimen ja teemanapin hidden-attribuutilla, jolloin ne eivät vie tilaa. Kun JS lisäsi ne, header kasvoi ja koko sivu hyppäsi alas. Korjasin vaihtamalla visibility: hidden, jolloin paikka on varattu mutta nappi ei näy eikä siihen pääse. Lisäksi teemanapissa luki aluksi "Teema" ja JS vaihtoi sen pidempään tekstiin, mikä rivitti headerin puhelimella.

Kokeilin myös logon tallentamista täysillä väreillä 80 px kokoisena, mutta siitä tuli 9 kt. Paletilla 2 kt eikä eroa näe.
