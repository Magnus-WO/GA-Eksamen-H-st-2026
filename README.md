# Filmklubben Rulletekst

## Hva dette er?

En nettapplikkasjon laget med Next.js og payload cms. Nettstedet lar besøkende finne og lese artikler og anmeldelser, i tillegg til å melde seg på filmkvelder.
Adminbrukere kan opprette, redigere og slette anmeldelser, artikler og filmkvelder. I tillegg kan de selv velge deler av layouten på forsiden og hver underside, ved hjelp av blokker i adminpanelet.

## ENV-fil

- Lagre en ny .env-fil, med de samme variabelnavnene som i .env.example.
- I den nye .env-fila fyller du ut de tomme variablene med dine egne verdier. OBS! Disse kan ikke endres i etterkant.

## Hvordan kjøre dette

- Last ned og pakk ut zip-fila.
- Naviger til mappen i terminalen, og kjører npm install for å laste ned nødvendige dependencies.
- Installer Docker
- I terminalen, kjør kommandoen docker compose up -d, dette starter backenden i docker
- I terminalen, kjør npm run dev, dette starter serveren i dev-mode

Når du er ferdig, trykker du control+c i terminalen for å stoppe serveren.
For å stoppe docker bruker du kommandoen docker compose down i terminalen.
