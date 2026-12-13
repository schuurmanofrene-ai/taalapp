import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

const PANE = 'leerpaneel'
const TITLE = 'Les van de dag'

type Les = { thema: string; niveau: string; titel: string; kern: string; oefening: string }

// Per niveau drie rondes langs de vier thema's; daarna stijgt het niveau.
const LESSEN: Les[] = [
  {"thema": "Filosofie", "niveau": "MBO", "titel": "Socrates: weten dat je niet weet", "kern": "Wijsheid begint met erkennen wat je niet weet. Socrates stelde vragen in plaats van antwoorden te geven.", "oefening": "Stel vandaag in een gesprek drie open vragen voordat je zelf een mening geeft."},
  {"thema": "Lichaamstaal", "niveau": "MBO", "titel": "Clusters, geen losse signalen", "kern": "Een gekruiste arm zegt weinig. Lees altijd een cluster van minstens drie signalen, in context.", "oefening": "Observeer één gesprek en noteer drie signalen die samen één boodschap vormen."},
  {"thema": "Cognitief gedrag", "niveau": "MBO", "titel": "Het G-schema", "kern": "Gebeurtenis → Gedachte → Gevoel → Gedrag → Gevolg. Niet de gebeurtenis, maar je gedachte erover stuurt je gevoel.", "oefening": "Schrijf één ergernis van vandaag uit in de vijf G's."},
  {"thema": "Geloof", "niveau": "MBO", "titel": "Geloof, hoop en twijfel", "kern": "Veel gelovigen en denkers zien twijfel niet als tegendeel van geloof, maar als onderdeel ervan.", "oefening": "Schrijf op: wat geloof jij zonder het te kunnen bewijzen?"},
  {"thema": "Filosofie", "niveau": "MBO", "titel": "De Stoïcijnen: wat ligt binnen je macht?", "kern": "Epictetus maakte onderscheid tussen wat jij beïnvloedt (je oordeel, je handelen) en wat niet (anderen, de uitkomst). Rust ontstaat door je energie op het eerste te richten.", "oefening": "Maak twee kolommen bij een zorg van deze week: binnen mijn macht / buiten mijn macht."},
  {"thema": "Lichaamstaal", "niveau": "MBO", "titel": "Proxemiek: de zones rond je lichaam", "kern": "Edward Hall beschreef vier afstanden: intiem, persoonlijk, sociaal en publiek. Te dichtbij of te ver weg voelt ongemakkelijk, en de maat verschilt per cultuur.", "oefening": "Let in je volgende gesprek op de afstand die de ander kiest, en wat er gebeurt als je die iets verandert."},
  {"thema": "Cognitief gedrag", "niveau": "MBO", "titel": "Automatische gedachten", "kern": "Gedachten schieten razendsnel en ongevraagd door je hoofd. Ze voelen als feiten, maar het zijn interpretaties.", "oefening": "Noteer drie automatische gedachten van vandaag en zet achter elke: feit of interpretatie?"},
  {"thema": "Geloof", "niveau": "MBO", "titel": "Godsbeelden", "kern": "Theïsme ziet God als persoonlijk en betrokken, deïsme als schepper die niet ingrijpt, pantheïsme ziet God in alles. Elk beeld vraagt een andere houding.", "oefening": "Welk godsbeeld kwam je in je opvoeding tegen, en welk past nu het best bij jou?"},
  {"thema": "Filosofie", "niveau": "MBO", "titel": "Plato’s grot", "kern": "Mensen in een grot zien alleen schaduwen en houden die voor de werkelijkheid. Leren is je omdraaien naar het licht, en dat doet eerst pijn.", "oefening": "Welke \"schaduw\" hield jij lang voor waar, en wat liet je het licht zien?"},
  {"thema": "Lichaamstaal", "niveau": "MBO", "titel": "Oogcontact", "kern": "Oogcontact toont aandacht, maar de norm verschilt per cultuur en persoon. Het idee dat oogbewegingen naar links of rechts liegen verraden (NLP) is niet onderbouwd.", "oefening": "Let vandaag op hoe lang iemand je aankijkt tijdens luisteren versus praten."},
  {"thema": "Cognitief gedrag", "niveau": "MBO", "titel": "Gedragsactivatie", "kern": "Bij somberheid wacht je op motivatie, maar die komt vaak pas ná het doen. Kleine, waardevolle activiteiten doorbreken de neerwaartse spiraal.", "oefening": "Plan morgen één kleine activiteit die je vroeger plezier gaf, en voer hem uit, ongeacht je zin."},
  {"thema": "Geloof", "niveau": "MBO", "titel": "Rituelen en betekenis", "kern": "Rituelen (gebed, kerkgang, stilte, maaltijd) geven structuur, gemeenschap en een moment van bezinning, ook voor wie twijfelt.", "oefening": "Welk ritueel in jouw week geeft je rust of richting? Hoe zou je het bewuster kunnen maken?"},
  {"thema": "Filosofie", "niveau": "HBO", "titel": "Aristoteles: de deugd als midden", "kern": "Moed ligt tussen lafheid en roekeloosheid. Deugd is oefenen in het juiste midden, op het juiste moment.", "oefening": "Kies één eigenschap van jezelf en beschrijf het tekort, het teveel en het midden."},
  {"thema": "Lichaamstaal", "niveau": "HBO", "titel": "Baseline en afwijking", "kern": "Je leest pas iets als je iemands normale gedrag (baseline) kent. Juist de verandering is informatief.", "oefening": "Bepaal bij een klant de eerste vijf minuten de baseline en let daarna op afwijkingen bij lastige onderwerpen."},
  {"thema": "Cognitief gedrag", "niveau": "HBO", "titel": "Denkfouten herkennen", "kern": "Zwart-witdenken, gedachtenlezen en catastroferen vervormen de werkelijkheid. Benoemen haalt hun kracht weg.", "oefening": "Vang vandaag één eigen denkfout en geef er een naam aan."},
  {"thema": "Geloof", "niveau": "HBO", "titel": "Pascals weddenschap", "kern": "Pascal betoogde dat geloven in God een redelijke gok is gezien wat er op het spel staat. Critici vragen: welke God, en kun je geloof kiezen?", "oefening": "Noteer het sterkste argument vóór en het sterkste argument tegen deze redenering."},
  {"thema": "Filosofie", "niveau": "HBO", "titel": "Descartes: ik denk, dus ik ben", "kern": "Descartes twijfelde aan alles en vond één zekerheid: het twijfelen zelf bewijst dat er een denker is. Zo legde hij de basis van de moderne filosofie.", "oefening": "Waaraan kun jij écht niet twijfelen? Schrijf het op en toets het."},
  {"thema": "Lichaamstaal", "niveau": "HBO", "titel": "Spiegelen en rapport", "kern": "Mensen nemen onbewust elkaars houding en gebaren over (het kameleoneffect, Chartrand & Bargh). Dat versterkt sympathie, maar bewust nadoen valt snel op.", "oefening": "Merk in een gesprek op wanneer jullie houdingen samenvallen, zonder het te forceren."},
  {"thema": "Cognitief gedrag", "niveau": "HBO", "titel": "De socratische dialoog in CGT", "kern": "De therapeut overtuigt niet, maar stelt vragen waardoor de cliënt zelf bewijs voor en tegen een gedachte onderzoekt.", "oefening": "Oefen bij jezelf: \"Wat is het bewijs? Wat is een andere verklaring? Wat zou ik een vriend zeggen?\""},
  {"thema": "Geloof", "niveau": "HBO", "titel": "Het kosmologisch argument", "kern": "Alles wat begint te bestaan heeft een oorzaak; het universum begon; dus heeft het een oorzaak. Critici vragen of die oorzaak per se God is.", "oefening": "Formuleer de zwakste schakel in dit argument in één zin."},
  {"thema": "Filosofie", "niveau": "HBO", "titel": "Hume: het probleem van inductie", "kern": "Dat de zon elke dag opkwam, bewijst logisch niet dat hij morgen opkomt. Al ons leren uit ervaring rust op een aanname.", "oefening": "Welke \"het ging altijd goed\"-aanname zit in een contract waarmee jij werkt?"},
  {"thema": "Lichaamstaal", "niveau": "HBO", "titel": "Micro-expressies", "kern": "Ekman beschreef kortstondige gezichtsuitdrukkingen van basisemoties. Ze bestaan, maar het bewijs dat training je een betere leugendetector maakt is zwak.", "oefening": "Bekijk een interview zonder geluid en noteer emoties die je kort ziet flitsen."},
  {"thema": "Cognitief gedrag", "niveau": "HBO", "titel": "Schema’s", "kern": "Jeffrey Young beschreef diepe overtuigingen uit de jeugd, zoals \"ik ben niet goed genoeg\", die als een bril over nieuwe situaties liggen.", "oefening": "Welk thema keert steeds terug in je ergernissen? Welk schema zou eronder kunnen liggen?"},
  {"thema": "Geloof", "niveau": "HBO", "titel": "Het probleem van het kwaad", "kern": "Hoe kan een almachtige, goede God lijden toelaten? Leibniz zocht een antwoord (theodicee); anderen zien hier het sterkste argument tegen God.", "oefening": "Schrijf twee antwoorden op deze vraag: één van een gelovige, één van een scepticus."},
  {"thema": "Filosofie", "niveau": "WO", "titel": "Kant: de categorische imperatief", "kern": "Handel alleen naar een regel waarvan je kunt willen dat iedereen hem volgt, en behandel mensen nooit alleen als middel.", "oefening": "Toets een recente contractbeslissing aan beide formuleringen."},
  {"thema": "Lichaamstaal", "niveau": "WO", "titel": "De grenzen van leugendetectie", "kern": "Onderzoek (o.a. Vrij) laat zien dat mensen leugens nauwelijks beter dan toeval herkennen aan non-verbale signalen. Cognitieve belasting werkt beter.", "oefening": "Lees over de \"cognitive load\"-benadering en vergelijk die met wat je in de praktijk doet."},
  {"thema": "Cognitief gedrag", "niveau": "WO", "titel": "Derde generatie: ACT", "kern": "Acceptance and Commitment Therapy probeert gedachten niet te veranderen, maar de relatie ermee: defusie en waardengericht handelen.", "oefening": "Zeg een belastende gedachte hardop met \"Ik merk dat ik denk dat...\" ervoor. Wat verandert er?"},
  {"thema": "Geloof", "niveau": "WO", "titel": "Kierkegaard: de sprong", "kern": "Voor Kierkegaard is geloof geen conclusie van redeneringen maar een persoonlijke sprong, gedaan in vrees en beven.", "oefening": "Waar in je leven deed jij een sprong die de rede niet helemaal kon dragen?"},
  {"thema": "Filosofie", "niveau": "WO", "titel": "Nietzsche: God is dood", "kern": "Nietzsche bedoelde geen feit maar een cultuurdiagnose: het oude fundament van waarden valt weg. De mens moet zelf waarden scheppen of in nihilisme vervallen.", "oefening": "Op welke waarde bouw jij als niemand die meer garandeert?"},
  {"thema": "Lichaamstaal", "niveau": "WO", "titel": "Cultuur en display rules", "kern": "Basisemoties lijken universeel, maar culturen hebben regels over wanneer je ze mag tonen (Ekman & Friesen, Matsumoto). Wat je niet ziet, is niet afwezig.", "oefening": "Vergelijk hoe een klant uit een andere cultuur ongenoegen toont met hoe jij dat gewend bent."},
  {"thema": "Cognitief gedrag", "niveau": "WO", "titel": "Kahneman: Systeem 1 en 2", "kern": "Systeem 1 is snel en intuïtief, Systeem 2 langzaam en analytisch. Veel denkfouten komen doordat Systeem 1 antwoordt op een makkelijkere vraag dan gesteld.", "oefening": "Herken bij een snelle beslissing welke makkelijkere vraag je eigenlijk beantwoordde."},
  {"thema": "Geloof", "niveau": "WO", "titel": "Religieuze ervaring", "kern": "William James beschreef mystieke ervaringen als onzegbaar, kennisgevend, vluchtig en passief. Hij vroeg niet \"is het waar?\" maar \"wat doet het met een leven?\"", "oefening": "Beschrijf een moment van diepe verbondenheid of ontzag. Welke kenmerken van James herken je?"},
  {"thema": "Filosofie", "niveau": "WO", "titel": "Rawls: de sluier van onwetendheid", "kern": "Kies regels voor de samenleving zonder te weten welke positie jij krijgt. Dan kies je rechtvaardig, beschermend voor wie het slechtst af is.", "oefening": "Pas het toe op een contract: welke clausule zou je kiezen als je niet wist welke partij je bent?"},
  {"thema": "Lichaamstaal", "niveau": "WO", "titel": "De Mehrabian-mythe", "kern": "\"93% is non-verbaal\" klopt niet in het algemeen. Mehrabian mat alleen gevoelsboodschappen waarbij woorden en toon elkaar tegenspraken.", "oefening": "Leg in drie zinnen uit aan een collega wat de 7-38-55-regel wel en niet zegt."},
  {"thema": "Cognitief gedrag", "niveau": "WO", "titel": "Metacognitieve therapie", "kern": "Adrian Wells richt zich niet op de inhoud van piekergedachten maar op overtuigingen óver piekeren (\"piekeren helpt me\", \"ik kan het niet stoppen\").", "oefening": "Wat geloof jij over je eigen piekeren? Schrijf één positieve en één negatieve overtuiging op."},
  {"thema": "Geloof", "niveau": "WO", "titel": "Het ontologisch argument", "kern": "Anselmus: God is het hoogst denkbare wezen; bestaan is hoger dan niet-bestaan; dus bestaat God. Kant: bestaan is geen eigenschap die je kunt toevoegen.", "oefening": "Leg in eigen woorden uit waarom Kants kritiek het argument raakt, of juist niet."},
  {"thema": "Filosofie", "niveau": "Master", "titel": "Wittgenstein: taalspelen", "kern": "Betekenis is gebruik. Woorden krijgen betekenis binnen een praktijk, een \"levensvorm\". Ook in contracten.", "oefening": "Neem een begrip als \"redelijke termijn\" en beschrijf de taalspelen waarin het verschillend werkt."},
  {"thema": "Lichaamstaal", "niveau": "Master", "titel": "Embodied cognition", "kern": "Denken is belichaamd: houding en beweging beïnvloeden oordeel en emotie. Maar let op: veel \"power pose\"-effecten bleken niet repliceerbaar.", "oefening": "Zoek de replicatiediscussie rond power posing op en formuleer wat er wél overeind bleef."},
  {"thema": "Cognitief gedrag", "niveau": "Master", "titel": "Predictive processing", "kern": "Het brein voorspelt voortdurend en corrigeert op fouten. Angst kan gezien worden als een te sterke voorspelling van gevaar.", "oefening": "Beschrijf hoe exposure-therapie werkt in termen van voorspellingsfouten."},
  {"thema": "Geloof", "niveau": "Master", "titel": "Plantinga: geloof als basaal", "kern": "Plantinga stelt dat geloof in God \"properly basic\" kan zijn: redelijk zonder afgeleid te zijn uit bewijs, zoals geloof in andere geesten.", "oefening": "Vergelijk Plantinga met het evidentialisme van Clifford. Wie overtuigt jou, en waarom?"},
  {"thema": "Filosofie", "niveau": "Master", "titel": "Heidegger: Dasein en geworpenheid", "kern": "Wij zijn \"geworpen\" in een wereld die we niet kozen, en bestaan altijd al in betekenissen. Authentiek leven begint bij erkennen van je eindigheid.", "oefening": "Waar leef jij volgens \"men\" (wat men doet), en waar kies je echt zelf?"},
  {"thema": "Lichaamstaal", "niveau": "Master", "titel": "Gebaar en spraak als één systeem", "kern": "McNeill liet zien dat gebaren en spraak samen gepland worden: gebaren tonen vaak denkbeelden die woorden (nog) niet uitdrukken.", "oefening": "Let op gebaren die iets anders laten zien dan de woorden. Wat denkt de spreker misschien echt?"},
  {"thema": "Cognitief gedrag", "niveau": "Master", "titel": "De netwerkbenadering", "kern": "Borsboom ziet een stoornis niet als verborgen oorzaak, maar als een netwerk van symptomen die elkaar versterken (slecht slapen → piekeren → moe → somber).", "oefening": "Teken het netwerk van een patroon bij een cliënt. Welk symptoom is het knooppunt?"},
  {"thema": "Geloof", "niveau": "Master", "titel": "Het fijnafstemmingsargument", "kern": "Natuurconstanten lijken nauwkeurig afgestemd op leven. Sommigen zien ontwerp; anderen wijzen op het multiversum of het antropisch principe.", "oefening": "Weeg beide verklaringen: welke vooronderstellingen maakt elk?"},
  {"thema": "Filosofie", "niveau": "Master", "titel": "Habermas: communicatief handelen", "kern": "Echte overeenstemming ontstaat alleen als iedereen vrij kan spreken en het betere argument telt, niet macht. Strategisch handelen ondermijnt dat.", "oefening": "Analyseer een onderhandeling: waar was het communicatief, waar strategisch?"},
  {"thema": "Lichaamstaal", "niveau": "Master", "titel": "Hoe goed zijn we in leugens herkennen?", "kern": "Een meta-analyse van Bond & DePaulo (2006) vond gemiddeld zo’n 54% juiste oordelen: nauwelijks boven toeval. Ook experts scoren niet veel hoger.", "oefening": "Wat betekent dit voor hoe jij lichaamstaal in je adviezen presenteert? Formuleer een eerlijke disclaimer."},
  {"thema": "Cognitief gedrag", "niveau": "Master", "titel": "Procesgebaseerde therapie", "kern": "Hayes en Hofmann stellen voor niet per diagnose te behandelen, maar per veranderproces (zoals vermijding of zelfkritiek) dat bij déze persoon speelt.", "oefening": "Kies één cliëntcasus en benoem het kernproces in plaats van de diagnose."},
  {"thema": "Geloof", "niveau": "Master", "titel": "Negatieve theologie", "kern": "Pseudo-Dionysius en Meister Eckhart zeggen: over God kun je beter zeggen wat Hij niet is. Elk begrip schiet tekort; stilte komt het dichtst bij.", "oefening": "Wat verandert er in je geloof of twijfel als je God niet hoeft te definiëren?"},
]

const index = atom({ plugin: 'leerpaneel', key: 'index' } as const, 0, { shape: 'index-1' })
const les = (i: number): Les => LESSEN[((i % LESSEN.length) + LESSEN.length) % LESSEN.length] as Les

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'les', description: 'Toon de volgende les in het leerpaneel' })
    void $.ui.open({ id: PANE, title: TITLE })
    return next(e)
  })

  on('command.run', { command: 'les' }, async $ => {
    await update($, index, i => i + 1)
    await $.ui.open({ id: PANE, title: TITLE })
    const l = les(await read($, index))
    return { text: `Nieuwe les: ${l.thema} (${l.niveau}) — ${l.titel}` }
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Text, Button } = $.ui.resolve(e)
    const i = await read($, index)
    const l = les(i)
    const nr = (((i % LESSEN.length) + LESSEN.length) % LESSEN.length) + 1

    return (
      <Box flexDirection="column" gap={1}>
        <Text dimColor>{l.thema} · {l.niveau} · les {nr} van {LESSEN.length}</Text>
        <Text bold>{l.titel}</Text>
        <Text>{l.kern}</Text>
        <Text italic>Oefening: {l.oefening}</Text>
        <Box flexDirection="row" gap={1}>
          <Button key="vorige" onPress={() => update($, index, x => x - 1)}>Vorige</Button>
          <Button key="volgende" onPress={() => update($, index, x => x + 1)}>Volgende</Button>
          <Button key="verdiep" onPress={() => $.prompt.fill({
            text: `Verdiep de les "${l.titel}" (${l.thema}, niveau ${l.niveau}) met mij: leg het rustig uit, geef een voorbeeld uit contractmanagement of coaching, en stel me daarna één toetsvraag.`,
            mode: 'replace',
          })}>Verdiep met Claude</Button>
        </Box>
      </Box>
    )
  })
}
