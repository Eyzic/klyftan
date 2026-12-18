# Bidra till Klyftan

Rapportera en rättelse eller ny uppgift via [klyftan.nu](https://klyftan.nu/corrections.html), ett GitHub-ärende eller en pull request. Ange en kort förklaring och en offentlig källänk. Alla ändringar granskas före publicering.

## Källor och kontroll

- Använd endast offentligt tillgängliga källor.
- Hämta kvoter från originalrapporter, officiella inlämningar eller bolagets egen publiceringstjänst.
- Kontrollera siffra, period, enhet, personalomfattning och ersättningsdefinition.
- Kontrollera att täljare och nämnare har jämförbara ersättningskomponenter.
- Redovisa metodskillnader, osäkerhet och förändringar i beräkningsunderlaget.
- Ange rapporttitel, sida, källänk och faktiskt kontrolldatum.
- Källbelägg även ägarrelationer och varumärken.
- Gör inga egna uppskattningar av företagens kvoter.

AI får hjälpa till att hitta och tolka källor. Projektets ansvariga måste manuellt kontrollera originaluppgiften och godkänna varje ny eller ändrad kvot. En AI-kontroll är inte en manuell kontroll. En godkännandepost i koden är dokumentation, inte ett automatiskt bevis på att kontrollen har utförts.

De åtta aktuella mediankvoterna kontrollerades manuellt den 18 december 2026. Äldre jämförelsetal och den separat redovisade genomsnittskvoten väntar på egen manuell kontroll. Se [källgranskningen](SOURCE-REVIEW.md).

## Klassning och urval

- Färgklassa endast jämförbara, koncernövergripande mediankvoter.
- Visa bolagsredovisade genomsnitt i grått.
- Godta inte genomsnitt av dotterbolags kvoter som koncernkvot.
- Flagga oklar enhet eller definition; tillskriv inte bolaget ett motiv.
- Skilj på ej väsentlig uppgift, saknad uppgift och pågående granskning.
- Visa inte en förbättringspil när beräkningsmetoden ändrats.
- Skilj koncernens arbetsgivare från handlarägda och andra fristående verksamheter.
- Prioritera handelsbolag och relevanta koncerner över en miljard kronor i omsättning.

Storleksgränsen är 100 miljoner kronor i nettoomsättning eller 50 anställda. Mindre bolag med verifierad mediankvot kan inkluderas. Storlek påverkar inte färgklassningen. Granska koncernstorlek när det är relevant.

Skalan i `data.js` är: upp till 5× Jämlikt, över 5× till och med 10× Acceptabelt, över 10× till under 20× Gränsfall, 20× till under 50× Stor ojämlikhet och från 50× Extrem ojämlikhet.

## Integritet och rättelser

- Länka till rapporter; spara eller publicera inte rapportkopior.
- Lägg inte till personuppgifter, konfidentiella handlingar eller autentiseringsuppgifter.
- Spara endast fakta, källhänvisningar och faktisk kontrollmetadata.
- Dokumentera väsentliga rättelser i `correction-log.js`.
- Sök en alternativ offentlig källa om en länk försvinner.
- Dra tillbaka en aktuell klassning om underlaget inte längre kan styrkas.

GitHub-ärenden och pull requests är offentliga. Git-historik och kopior kan bevara raderat material. Vid behov av privat kontakt för integritets- eller juridiska frågor ska uppgifter inte publiceras i ett ärende.

## Utveckling

Webbplatsen är statisk, på svenska och engelska. Starta lokalt med:

```sh
python -m http.server 8000
```

Öppna http://localhost:8000.

Registret finns i `data.js`. Aktuella mediankvoter måste motsvara en manuell godkännandepost (period, kvot och källa). Synkronisera källregistret och kör kontrollerna före publicering:

```sh
node sync-sources.js
node validate-launch.js --publish
python -m unittest test_monitor.py
node build-site.js
node smoke-test.js
```

Webbläsartesterna kräver Chrome. Ange `CHROME_BIN` vid behov. Bygget bäddar in lokala skript så att HTML och data från olika versioner inte blandas.

## Publicering och uppföljning

- Kontrollera ändringar och källunderlag före commit.
- Lägg endast till granskade projektfiler.
- Publicera via GitHub Actions med `launchApproved: true` i `site-config.js`.
- Granska resultatet från **Publish Klyftan** innan ändringen betraktas som publicerad.

**Weekly public source check** körs på måndagar 06.17 UTC. Den upptäcker ändringar i kända källor och länkfel, inte alla nya rapporter. Endast metadata och kontrollsummor sparas. Rapportinnehåll arkiveras inte och kvoter uppdateras aldrig automatiskt. Granska rapportarkiv och kör vid behov arbetsflödet manuellt.

Bidrag omfattas av projektets [AGPL-3.0-licens](LICENSE) i den mån bidragsgivaren har rätt att licensiera dem. Tredje parts material omfattas inte.
