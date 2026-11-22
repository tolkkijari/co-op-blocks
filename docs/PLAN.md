# Suunnitelma: kaksinpelattava yhteistyö-palikkapeli (selain, canvas)

## Konteksti
Tehdään selaimessa toimiva blocks-tyyppinen yhteistyöpeli kahdelle pelaajalle, jotka pelaavat samalla näppäimistöllä. Pelaajilla on yhteinen, alkuperäistä isompi kenttä. Kummallakin on oma putoava palikka, ja palikat voivat törmätä toisiinsa ja työntää toisiaan.

Tekniset vaatimukset:
- Peli piirretään canvasiin.
- Pelilogiikka jaetaan lyhyisiin ja luettaviin funktioihin, joilla on yksikkötestit.
- Lähdekoodi jaetaan selkeisiin tiedostoihin ja hakemistoihin. Build kokoaa sen yhdeksi JS-tiedostoksi, joka ladataan HTML-sivulle.

Valinnat:
- Kieli on TypeScript, ja kaikki on englanniksi (koodi, kommentit ja käyttöliittymä).
- Työkaluina ovat Node.js, Vitest (testit) ja esbuild (yhden tiedoston build).
- Kentän koko on 16 × 22. Koko on yksi vakio (`src/config.ts`), jota on helppo muuttaa koeajojen perusteella.
- Työntö toimii sivuttain ja alaspäin. Myös pehmeä ja kova pudotus työntävät alla olevaa palikkaa. Kierto ei työnnä.
- Ensimmäisessä versiossa ovat kova pudotus, seuraavan palikan esikatselu sekä tasot ja nopeutuminen.

## Hakemistorakenne
```
├── index.html              # canvas + <script src="dist/blocks.js">
├── package.json            # scripts: dev, build, test, typecheck, lint
├── tsconfig.json           # strict
├── eslint.config.js        # max-lines-per-function: 40 (yläraja, ei tavoite)
├── src/
│   ├── config.ts           # kentän koko, nopeudet, ajastukset, värit
│   ├── types.ts            # yhteiset tyypit
│   ├── core/               # puhdas logiikka: muodot, palikka, kenttä, rivit, törmäys, työntö, kierto, arvonta, pisteet
│   ├── game/               # pelitila ja sen päivitys: tila, syntyminen, toiminnot, painovoima, lukitus, update
│   ├── input/              # näppäinkartta ja näppäimistön tila (DAS/ARR)
│   ├── render/             # asettelu ja canvas-piirto
│   └── main.ts             # requestAnimationFrame-silmukka
├── tests/                  # vastaa src-rakennetta
└── dist/blocks.js          # build-tulos (IIFE)
```

`core/` ja `game/` ovat puhtaita funktioita, jotka saavat tilan ja palauttavat uuden tilan. Ne eivät käytä DOMia, kelloa tai globaalia satunnaisuutta, joten niiden testaaminen on helppoa. DOMia käyttävät vain `input/keyboard.ts`, `render/` ja `main.ts`.

## Pelimekaniikka
**Ohjaimet** (`KeyboardEvent.code`, joten näppäinasettelu ei vaikuta):

| Toiminto | Vasen | Oikea |
|---|---|---|
| Vasemmalle / oikealle | A / D | J / L |
| Kierto | W | I |
| Pehmeä pudotus | S | K |
| Kova pudotus | Q | U |
| Aloitus / uusi peli | Enter | Enter |

**Syntyminen:** vasemman pelaajan palikka syntyy kentän vasemmalle neljännekselle ja oikean pelaajan oikealle. Kummallakin on oma 7-bag-arvonta ja oma next-esikatselu.
- Jos syntypaikalla on toisen pelaajan aktiivinen palikka, syntyminen odottaa.
- Jos syntypaikalla on lukittuja soluja, peli päättyy.

**Törmäys ja työntö:**
- Liikkujan uusi sijainti ei saa osua seinään, lattiaan tai lukittuihin soluihin.
- Jos uusi sijainti menee toisen palikan päälle, toista palikkaa siirretään samaan suuntaan, jos se mahtuu.
- Painovoima ei työnnä: palikka jää lepäämään toisen palikan päälle eikä lukitu.

**Lukitus:** palikka lukittuu vasta, kun kenttä (lattia tai lukitut solut) estää sitä liikkumasta alas ja lukitusviive on kulunut. Liike nollaa viiveen rajatun määrän kertoja.

**Kova pudotus:** pudottaa palikan niin alas kuin se pääsee, työntäen toista palikkaa.
- Jos esteenä on kenttä, palikka lukittuu heti.
- Jos esteenä on toisen pelaajan palikka, pudottaja jää lepäämään sen päälle.

**Kierto:** seinäpotkuja kokeillaan järjestyksessä 0, −1, +1, −2, +2 vaakasuunnassa ja −1 ylöspäin. Kierto ei työnnä.

**Rivit:** täydet rivit poistuvat. Jos toisen pelaajan palikka jää tämän jälkeen lukittujen solujen päälle, sitä nostetaan ylöspäin.

**Pisteet ja tasot:**
- Rivien poistosta saa 100, 300, 500 tai 800 pistettä × taso. Pudotuksista saa pienen bonuksen.
- Taso on `floor(lines / 10) + 1`.
- Putoamisväli on `max(min, base × factor^(level-1))`.

## Versionhallinta
- Käytetään vain `master`-haaraa. Muita haaroja ei tehdä, ja commitit tehdään suoraan `master`iin.
- Commit-viesteissä on lyhyt yhteenvetorivi. Sen jälkeen kerrotaan tarvittaessa, mitä muuttui ja miksi. Yksi kokonaisuus per commit.

## Varmistus
- `npm test`, `npm run typecheck` ja `npm run lint` menevät läpi.
- `npm run build` tuottaa yhden tiedoston `dist/blocks.js`.
- `index.html` avataan selaimessa ja pelin toiminta tarkistetaan käsin.
