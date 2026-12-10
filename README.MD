# Rekenreis

Een kleine rekengame in eenvoudige Nederlandse taal. De game gebruikt gewone HTML,
CSS en JavaScript. Er zijn geen extra pakketten of build-stappen nodig.

## Starten
Open deze map met VS Code Live Server. Of open een terminal in deze map en typ:

```text
python -m http.server 8000
```

Open daarna http://localhost:8000. Open `index.html` niet rechtstreeks. De game
werkt alleen via een lokale server.

## Het menu aanpassen
Open `js/menu.js`. Bovenaan staat `MENU_CONFIG`. Hier kun je de titel, uitleg,
knopnamen, kleuren en de plek van de knoppen aanpassen.

## De kaart aanpassen
Open `js/map.js`. Bovenaan staat `MAP_CONFIG`. Hier kun je teksten, knopnamen en
de plek van de kaart en levelknoppen aanpassen.

De namen en uitleg van de drie kaarten staan in `js/levels.js`, bij `maps`.
Pas `title`, `subtitle` en `learning` aan. `learning` is de korte uitleg op de kaart.

## Levels en vragen aanpassen
De opdrachten staan ook in `js/levels.js`. Elke kaart heeft vier levels. Elk level
heeft tien vragen. Pas per level de titel, uitleg, prijslijst en vragen aan.
De `explanation`-tekst wordt getoond voordat een level begint. Schrijf daar in
korte zinnen wat je gaat leren en hoe je de som maakt.

Elke vraag heeft een verhaal, een som en een goed antwoord. Bij fruit kun je ook
een plaatje kiezen: `apple`, `banana`, `orange` of `pear`. De plaatjes staan in
`assets/images/fruitbowl`. Na twee foute antwoorden krijgt de speler vier keuzes.

Een level opent als het level ervoor af is. De volgende kaart opent als alle
levels van de vorige kaart af zijn. Het vierde level op elke kaart is een examen.
Dan speelt een geluid en stelt een manager de vragen. De voortgang wordt in de
browser bewaard.

## Schermen
Elk scherm heeft een `render(ctx)` functie. Een scherm kan ook `enter(data)`,
`exit()`, `update(dt)` en `handleClick(x, y)` gebruiken. `dt` is tijd in seconden.
De coördinaten zijn pixels op het canvas.

## Snel testen
1. Open de pagina. Klik op **Rekenen**.
2. Klik op level 1. Lees de uitleg en klik op **Beginnen**.
3. Beantwoord de tien vragen met het toetsenbord op het scherm.
4. Vernieuw de pagina. Je voortgang blijft bewaard in deze browser.
