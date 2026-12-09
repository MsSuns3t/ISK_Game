# Rekenreis

Een kleine rekengame in eenvoudige Nederlandse taal. De game gebruikt gewone HTML,
CSS en JavaScript. Er zijn geen extra pakketten of build-stappen nodig.

## Run
Open the project folder using VS Code Live Server, or run `python -m http.server 8000` from this folder and visit http://localhost:8000. ES modules require an HTTP server rather than opening index.html directly.

## Levels aanpassen
De kaarten en voorbeeldsommen staan in `js/levels.js`. Elke kaart heeft vier levels
en elk level heeft tien vragen. Pas per level de titel, prijslijst en vragen aan.
Elke vraag heeft tekst, een som en het goede antwoord. Voeg bij vragen over fruit
ook de afbeelding toe, bijvoorbeeld `['banana']` of `['apple', 'banana']`. De
afbeeldingen staan in `assets/images`. Na twee foute antwoorden krijgt de speler
antwoordkeuzes. De voortgang wordt opgeslagen in de browser van de speler.

Een level opent als het level ervoor af is. De volgende kaart opent als alle vier
levels van de vorige kaart af zijn.

## Schermen
Elk scherm heeft een `render(ctx)` functie. Een scherm kan ook `enter(data)`,
`exit()`, `update(dt)` en `handleClick(x, y)` gebruiken. `dt` is tijd in seconden.
De coördinaten zijn pixels op het canvas.

## Testen
1. Open de pagina. Klik op **Rekenen**.
2. Klik op level 1 en beantwoord de tien vragen met het toetsenbord op het scherm.
3. Maak alle vier levels af. De middelste kaart gaat nu open.
4. Vernieuw de pagina. Je voortgang blijft bewaard in deze browser.
