# Suunnitelma – Toimeksianto 59, Autokorjaamo Hakola
## Asiakas
Pieni perheyritys Kauhavalla (isä ja poika). Huollot, jarrut, renkaat, katsastuskuntoon laitto ja yleiskorjaukset. Myös pakettiautot ja maatalousajoneuvot.

## Ongelma
Puhelut, joissa tiedot ovat puutteellisia. Asiakkaat ovat pyytäneet jo mennyttä päivää, ja yksi kirjoitti puhelinnumeron rekisterinumerokenttään.

## Tavoite
Asiakas lähettää huoltopyynnön verkossa. Lomake huomaa virheet ja kertoo selvästi, kun pyyntö on valmis. Korjaamo soittaa takaisin ja vahvistaa ajan. IT-kumppani yhdistää lomakkeen sähköpostiin myöhemmin.

## Sivut
| Tiedosto | Sisältö |
|---|---|
| index.html | Etusivu: kuka, mitä tehdään, miten huoltoon pääsee |
| listing.html | Palvelut ja suuntaa-antavat hinnat |
| about.html | Huoltopyyntölomake |
| contact.html | Yhteystiedot, aukioloajat, ajanvaraus |

## Lomakkeen kentät ja tarkistukset
| Kenttä | Pakollinen | Tarkistus |
|---|---|---|
| Rekisterinumero | kyllä | muoto ABC-123, huomaa jos kenttään on kirjoitettu puhelinnumero |
| Ajoneuvo | ei | henkilöauto / pakettiauto / maatalousajoneuvo |
| Vian kuvaus | kyllä | vähintään 10 merkkiä |
| Nimi | kyllä | ei tyhjä |
| Puhelinnumero | kyllä | suomalainen numero, huomaa jos kenttään on kirjoitettu rekisterinumero |
| Sähköposti | ei | oikea muoto, jos täytetty |
| Toivottu päivä | kyllä | ei mennyttä päivää, ei sunnuntaita, lauantaista muistutus |

Virheilmoitus näkyy kentän alla omin sanoin. Kun kaikki on kunnossa, lomake näyttää "Pyyntö on valmis lähetettäväksi". Lähetyksen jälkeen asiakas näkee yhteenvedon tiedoistaan ja voi korjata niitä.

## Ulkoasu
- Tummanvihreä #1f3a2c (header, otsikot)
- Kermanvalkoinen #f6f0e1 (tausta)
- Sinapinkeltainen #d4a321 (korostukset, napit, headerin alareuna)

## Tarkistettava asiakkaalta
- Osoite, puhelinnumero ja sähköposti (nyt esimerkkitiedot)
- Tarkat aukioloajat arkisin (briefissä vain "arkisin")
- Hinnat (nyt arvioita)
- Saako sivulle kuvia korjaamosta ja tekijöistä
