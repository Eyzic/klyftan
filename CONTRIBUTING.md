# Bidra till Klyftan

Rapportera en rättelse eller ny uppgift via [klyftan.nu](https://klyftan.nu/corrections.html), ett GitHub-ärende eller en pull request. Ange en kort förklaring och en offentlig källänk. Alla ändringar granskas före publicering.

## Källor och kontroll

- Använd endast offentligt tillgängliga källor.
- Hämta kvoter från originalrapporter, officiella inlämningar eller bolagets egen publiceringstjänst.
- För amerikanska börsbolag, prioritera originalinlämningen i [SEC EDGAR](https://www.sec.gov/edgar/search/), normalt den definitiva fullmaktsredogörelsen (DEF 14A), avsnittet CEO Pay Ratio. Länka direkt till inlämningen på sec.gov. Kontrollera räkenskapsår, beräkningsmetod, personalomfattning och eventuella undantag. Om en nyare inlämning saknas efter avnotering eller ägarbyte, märk uppgiften som historisk. Bolagets investerarsida kan användas som kompletterande källa.
- Kontrollera siffra, period, enhet, personalomfattning och ersättningsdefinition; skilj uppenbara noteringsfel från verklig metodavvikelse.
- Kontrollera att täljare och nämnare har jämförbara ersättningskomponenter.
- Skilj på redovisad, målsatt och realiserad ersättning, inklusive tilldelningsvärden och senare förverkade aktieprogram. Dokumentera heltids-/helårsjustering, personalomfattning och väsentliga undantag. Ersätt inte en rapporterad kvot med ett alternativt realiserat VD-mått.
- Redovisa metodskillnader, osäkerhet och förändringar i beräkningsunderlaget.
- Ange rapporttitel, sida, källänk och faktiskt kontrolldatum.
- Källbelägg även ägarrelationer och varumärken.
- Gör inga egna uppskattningar av företagens kvoter.

AI får hjälpa till att hitta och tolka källor. Projektets ansvariga måste manuellt kontrollera originaluppgiften och godkänna varje ny eller ändrad kvot. En AI-kontroll är inte en manuell kontroll. En godkännandepost i koden är dokumentation, inte ett automatiskt bevis på att kontrollen har utförts.

De ursprungliga åtta mediankvoterna, Dustin samt Inditex, Hornbach och Kesko kontrollerades manuellt den 18 december 2026. Tokmanni godkändes med redovisad metodreservation. Äldre jämförelsetal och den separat redovisade genomsnittskvoten väntar på egen manuell kontroll. Se [källgranskningen](SOURCE-REVIEW.md).

## Klassning och urval

- Färgklassa endast jämförbara, koncernövergripande mediankvoter. Redovisade mediankvoter med täljare och nämnare från olika räkenskapsår visas utan färgklassning.
- Visa bolagsredovisade genomsnitt i grått.
- Godta inte genomsnitt av dotterbolags kvoter som koncernkvot.
- Utgå från bolagets uttryckliga ESRS-definition och manuellt kontrollerade rapportering, om inte konkret underlag visar en väsentlig avvikelse. En uppenbart felaktig procentbeteckning för en i övrigt tydligt definierad kvot dokumenteras som en noteringsavvikelse, men är inte ensam skäl att avstå från färgklassning. Vid genuint oklar innebörd eller definition, utred vidare; tillskriv inte bolaget ett motiv.
- Vid väsentlig metodavvikelse kan verifierade alternativa eller exceptionella redovisningsmått visas som kompletterande uppgifter, utan numerisk huvudkvot, rangordning eller färgklassning. Tillämpa samma regel oavsett bolag.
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
python -m unittest test_monitor.py test_editorial.py test_companies.py
node build-site.js
node smoke-test.js
```

Webbläsartesterna kräver Chrome. Ange `CHROME_BIN` vid behov. Bygget bäddar in lokala skript så att HTML och data från olika versioner inte blandas.

## Publicering och uppföljning

- Kontrollera ändringar och källunderlag före commit.
- Lägg endast till granskade projektfiler.
- Publicera via GitHub Actions med `launchApproved: true` i `site-config.js`.
- Granska resultatet från **Publish Klyftan** innan ändringen betraktas som publicerad.

**Weekly public source check** körs på måndagar 06.17 UTC. Källkontrollen bevakar endast befintliga länkar. Upprepade 404/410-svar eller permanenta omdirigeringar skapar granskningsförslag; blockerade eller tillfälligt otillgängliga sidor stannar i körunderlaget. Inga innehållshashar jämförs. Rapportjobbet söker nyare perioder för redan bedömda bolag (median, ej väsentlig, ej redovisad), samt befintliga och nya rapporter för övriga bolag. PDF-filer textutvinns tillfälligt med Poppler. Sökningen omfattar både ursprungliga ESRS S1-16 (97 b) och reviderade ESRS S1-15 (41 b), samt oberoende sökord för ersättningskvot och median. Ingen av beteckningarna räcker ensam: S1-15 hade en annan betydelse i 2023 års standarder och S1-16 har en annan betydelse i 2026 års standarder. Kontrollera vilken version bolaget tillämpar. Endast sidnummer, sökord, närliggande tal och möjliga uppgifter om utebliven redovisning förs vidare; talträffar är inte verifierade kvoter. Oläsbara rapporter och uteblivna träffar stannar i körunderlaget och är inte bevis på att uppgifter saknas. Inga rapportkopior eller fullständiga textutdrag sparas. Högst 75 dokument per körning, fem per bolag. Rapportupptäckten använder kända officiella sidor och är inte heltäckande webbsökning. SCB-kandidater granskas separat. Inga publicerade data ändras automatiskt.

### Företagsupptäckt via SCB

Det separata arbetsflödet [SCB company discovery](https://github.com/Eyzic/klyftan/actions/workflows/scb-discovery.yml) körs årligen den 15 september kl. 06.17 UTC eller manuellt via Run workflow. Veckokontrollen gör inga SCB-anrop. Efter godkänd körmiljö görs en första genomgång manuellt; därefter räcker normalt den årliga kontrollen. En separat granskningsuppgift visar högst tolv nya prioriterade kandidater. Hela det filtrerade kandidaturvalet kan hämtas från körningens artefakt `companies-queue` i upp till 90 dagar. GitHub kan inaktivera schemalagda arbetsflöden i offentliga arkiv efter 60 dagars inaktivitet; kontrollera att schemat fortfarande är aktivt inför årskontrollen.

- Källa: SCB, egen bearbetning. SNI 47, juridisk form 49, verksamhetsstatus 1 samt anställdklass 6–16 eller omsättningsklass 8–12.
- Omsättningsklassen bygger på momsredovisning, inte verifierad nettoomsättning. Den begränsade listan saknar omsättningsår; omsättningsklassen anges utifrån det filtrerade anropet. Kontrollera urval och koncerntillhörighet manuellt. Primär SNI 47 är ett första urval och kan missa koncerner.
- API-nyckeln hämtas endast av företagsjobbet från GitHub Actions-hemligheten `SCB_API_KEY`. Ingen nyckel i kod, loggar eller ärenden.
- [OpenAPI-specifikationen](https://apiafr.scb.se/scalar/) har separata storleksfilter, inte kombinerad bransch/juridisk form. Skriptet använder endast begränsade listor med urval av variabler för omsättnings- och anställdaklass. Inga fullständiga registeruttag. Listorna kan även innehålla fysiska personer och adresser; sådana poster filtreras bort i minnet och sparas inte.
- Standardläget testar endast autentisering med ett antal-anrop. Aktivera listanrop med Actions-variabeln `SCB_SCAN_APPROVED=true` först när SCB:s villkor om nyckelhantering, personuppgiftsbehandling och internationell överföring har kontrollerats för körmiljön. Alternativt kör lokalt i godkänd miljö med samma miljövariabel och egen nyckel.
- Högst 1 000 rader per sida, minst en sekund mellan sidor, endast HTTPS till SCB. Rådata, adresser och kontaktuppgifter sparas inte. Reklamspärrar följer kandidaterna. Inga marknadsföringsutskick.
- Första riktiga API-körningen måste kontrolleras. Kandidater är granskningsförslag, inte publicerade företag eller ersättningskvoter. GitHub-ärenden är offentliga.

Bidrag omfattas av projektets [AGPL-3.0-licens](LICENSE) i den mån bidragsgivaren har rätt att licensiera dem. Tredje parts material omfattas inte.
