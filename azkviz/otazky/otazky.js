// ============================================================
//  AZ KVÍZ – OTÁZKY
//  Tenhle soubor si můžeš sama doplňovat a upravovat, Lenko. 🌿
//
//  Jak na to:
//  - Každá sada otázek je jeden blok mezi { a } v seznamu SADY.
//  - V sadě je "nazev" (ukáže se při výběru sady) a "otazky".
//  - Otázka se zapisuje takto:
//        "A": { otazka: "Text otázky?", odpoved: "Odpověď" },
//    Písmeno vlevo = políčko v pyramidě, odpověď by měla
//    začínat tímto písmenem. CH a Ž mají vlastní políčka.
//  - Když písmeno v sadě chybí, hra ho přeskočí / nechá prázdné.
//  - Novou sadu přidáš tak, že zkopíruješ celý blok jedné sady,
//    vložíš ho za poslední sadu (nezapomeň na čárku mezi sadami)
//    a přepíšeš název a otázky.
//  - Pozor na uvozovky a čárky: každá otázka končí čárkou,
//    text je vždy v uvozovkách. Když se stránka nenačte,
//    nejspíš někde chybí čárka nebo uvozovka.
// ============================================================

const SADY = [

  // ----------------------------------------------------------
  //  SADA 0 – Lenčina původní sada (pro starší děti)
  // ----------------------------------------------------------
  {
    nazev: "Lenčina sada pro starší",
    otazky: {
      "A":  { otazka: "Nejvodnatější řeka světa, protéká Jižní Amerikou.", odpoved: "Amazonka" },
      "B":  { otazka: "Zimní sport, při kterém se běží na lyžích a střílí z pušky.", odpoved: "Biatlon" },
      "C":  { otazka: "Město, kde se vaří pivo Budvar.", odpoved: "České Budějovice" },
      "D":  { otazka: "Druhá nejdelší řeka Evropy, protéká Vídní i Budapeští.", odpoved: "Dunaj" },
      "E":  { otazka: "Věž v Paříži postavená pro světovou výstavu v roce 1889.", odpoved: "Eiffelova věž" },
      "F":  { otazka: "Dechový nástroj, do kterého se fouká přes hranu náustku, nemá plátek.", odpoved: "Flétna" },
      "G":  { otazka: "Sport, při kterém se míček holí odpaluje do jamky.", odpoved: "Golf" },
      "H":  { otazka: "Pohoří, ve kterém leží Mount Everest.", odpoved: "Himaláje" },
      "CH": { otazka: "Chemický prvek se značkou Cl, kterým se dezinfikuje voda v bazénech.", odpoved: "Chlor" },
      "I":  { otazka: "Země, kterou protéká řeka Ganga.", odpoved: "Indie" },
      "J":  { otazka: "Největší planeta sluneční soustavy.", odpoved: "Jupiter" },
      "K":  { otazka: "Český král a římský císař, zakladatel pražské univerzity.", odpoved: "Karel IV." },
      "L":  { otazka: "Šelma s rezavým kožichem a huňatým ocasem, hrdinka mnoha bajek o chytrosti.", odpoved: "Liška" },
      "M":  { otazka: "Hlavní město Španělska.", odpoved: "Madrid" },
      "N":  { otazka: "Cena udělovaná za vědu, literaturu a mír, pojmenovaná po vynálezci dynamitu.", odpoved: "Nobelova cena" },
      "O":  { otazka: "Dravý pták, který je ve znaku mnoha států, například Německa i USA.", odpoved: "Orel" },
      "P":  { otazka: "Italské jídlo z kulatého těsta s rajčaty a sýrem, pečené v peci.", odpoved: "Pizza" },
      "Q":  { otazka: "Anglické slovo pro královnu, začíná písmenem Q.", odpoved: "Queen" },
      "R":  { otazka: "Velká řeka v Německu, protéká Kolínem nad Rýnem.", odpoved: "Rýn" },
      "S":  { otazka: "Planeta se slavnými prstenci z ledu a kamení.", odpoved: "Saturn" },
      "T":  { otazka: "Loď, která se potopila v roce 1912 po nárazu do ledovce.", odpoved: "Titanic" },
      "U":  { otazka: "Planeta, která se otáčí jakoby na boku, protože její osa je silně nakloněná.", odpoved: "Uran" },
      "V":  { otazka: "Český prezident v letech 1993–2003, předtím dramatik.", odpoved: "Václav Havel" },
      "W":  { otazka: "Poslední slovo ve zkratce WWW, tedy World Wide …", odpoved: "Web" },
      "X":  { otazka: "Hudební nástroj z dřevěných destiček, na které se hraje paličkami.", odpoved: "Xylofon" },
      "Y":  { otazka: "Sněžný muž z Himálaje, o kterém se vypráví, ale nikdo ho spolehlivě neviděl.", odpoved: "Yetti" },
      "Z":  { otazka: "Kůň s černobílými pruhy, žije v Africe.", odpoved: "Zebra" },
      "Ž":  { otazka: "Mořský dravec s několika řadami ostrých zubů, který většinou musí neustále plavat.", odpoved: "Žralok" }
    },
    anoNe: [
      ["Je Rusko největší stát světa?", "Ano"],
      ["Má včela pět očí?", "Ano"],
      ["Je Mount Everest v Himalájích?", "Ano"],
      ["Protéká Labe Německem?", "Ano"],
      ["Je voda chemicky H₂O?", "Ano"],
      ["Má kočka devět životů doopravdy?", "Ne"],
      ["Je Grónsko největší ostrov světa?", "Ano"],
      ["Umí velryba dýchat pod vodou jako ryba?", "Ne"],
      ["Je Jupiter větší než všechny ostatní planety dohromady?", "Ano"],
      ["Má člověk na jazyku chuťové pohárky?", "Ano"],
      ["Je ocel slitina železa a uhlíku?", "Ano"],
      ["Žili dinosauři zároveň s lidmi?", "Ne"],
      ["Je Tichý oceán větší než Atlantský?", "Ano"],
      ["Má netopýr peří?", "Ne"],
      ["Je blesk teplejší než povrch Slunce?", "Ano"]
    ]
  },

  // ----------------------------------------------------------
  //  SADA 1 – pro děti 8–13 let, lehčí
  // ----------------------------------------------------------
  {
    nazev: "Děti 8–13, lehčí",
    otazky: {
      "A":  { otazka: "Jak se jmenuje největší řeka Jižní Ameriky?", odpoved: "Amazonka" },
      "B":  { otazka: "Jaký hmyz má krovky a šest nohou, třeba slunéčko sedmitečné?", odpoved: "Brouk" },
      "C":  { otazka: "Jaký kyselý žlutý plod si dáváme do čaje?", odpoved: "Citron" },
      "D":  { otazka: "Jaký chytrý mořský savec skáče nad hladinu a píská?", odpoved: "Delfín" },
      "E":  { otazka: "Jaký velký nelétavý pták žije v Austrálii?", odpoved: "Emu" },
      "F":  { otazka: "Jak se jmenuje malá pouštní liška s obrovskýma ušima?", odpoved: "Fenek" },
      "G":  { otazka: "Jaké zvíře je nejrychlejší na souši?", odpoved: "Gepard" },
      "H":  { otazka: "Jak se jmenuje pohoří, ve kterém stojí Mount Everest?", odpoved: "Himaláje" },
      "CH": { otazka: "Jaké zvíře mění barvu podle okolí?", odpoved: "Chameleon" },
      "I":  { otazka: "Jak se jmenuje země, kde stojí Eiffelova věž? Ne, ta je ve Francii. Kde leží město Řím?", odpoved: "Itálie" },
      "J":  { otazka: "Jaké ovoce roste na stromě a říká se, že jedno denně udrží doktora dál?", odpoved: "Jablko" },
      "K":  { otazka: "Jaké zvíře má vak, ve kterém nosí mládě, a žije v Austrálii?", odpoved: "Klokan" },
      "L":  { otazka: "Jak se jmenuje král zvířat?", odpoved: "Lev" },
      "M":  { otazka: "Jaká planeta je nejblíž Slunci?", odpoved: "Merkur" },
      "N":  { otazka: "Jak se jmenuje nejdelší řeka Afriky?", odpoved: "Nil" },
      "O":  { otazka: "Jaký lidoop má oranžovou srst a žije v pralesích Bornea?", odpoved: "Orangutan" },
      "P":  { otazka: "Jaký pták má barevný zobák a žije v tropech, umí opakovat slova?", odpoved: "Papoušek" },
      "R":  { otazka: "Jaké zvíře žije ve vodě a dýchá žábrami?", odpoved: "Ryba" },
      "S":  { otazka: "Jaké zvíře má dlouhý chobot?", odpoved: "Slon" },
      "T":  { otazka: "Jaká velká kočka má pruhy?", odpoved: "Tygr" },
      "U":  { otazka: "Jaký nejedovatý had žije u českých rybníků a má žluté skvrny za hlavou?", odpoved: "Užovka" },
      "V":  { otazka: "Jaké zvíře vyje na měsíc a žije ve smečce?", odpoved: "Vlk" },
      "Z":  { otazka: "Jaké zvíře je černobíle pruhované jako kůň?", odpoved: "Zebra" },
      "Ž":  { otazka: "Jaké zvíře má nejdelší krk?", odpoved: "Žirafa" }
    }
  },

  // ----------------------------------------------------------
  //  SADA 2 – pro děti 8–13 let, těžší
  // ----------------------------------------------------------
  {
    nazev: "Děti 8–13, těžší",
    otazky: {
      "A":  { otazka: "Jak se jmenuje světadíl, na kterém leží Egypt?", odpoved: "Afrika" },
      "B":  { otazka: "Jak se jmenuje hlavní město Maďarska?", odpoved: "Budapešť" },
      "C":  { otazka: "Jaký kyselý žlutý plod roste na stromě v teplých krajích?", odpoved: "Citron" },
      "D":  { otazka: "Jaký mořský savec je chytrý a skáče nad hladinu?", odpoved: "Delfín" },
      "E":  { otazka: "Jak se jmenuje velký nelétavý pták z Austrálie?", odpoved: "Emu" },
      "F":  { otazka: "Jak se jmenuje malá pouštní liška s obrovskýma ušima?", odpoved: "Fenek" },
      "G":  { otazka: "Jaké zvíře je nejrychlejší suchozemský savec?", odpoved: "Gepard" },
      "H":  { otazka: "Jak se jmenuje pohoří, ve kterém stojí Mount Everest?", odpoved: "Himaláje" },
      "CH": { otazka: "Jaké zvíře chytá hmyz dlouhým lepkavým jazykem a mění barvu?", odpoved: "Chameleon" },
      "I":  { otazka: "V jaké zemi leží město Řím?", odpoved: "Itálie" },
      "J":  { otazka: "Jak se jmenuje země, kde kvetou sakury a hlavní město je Tokio?", odpoved: "Japonsko" },
      "K":  { otazka: "Jak se jmenuje pohoří, ve kterém stojí Sněžka?", odpoved: "Krkonoše" },
      "L":  { otazka: "Jak se jmenuje řeka, která začíná v Krkonoších a teče přes Děčín do Německa?", odpoved: "Labe" },
      "M":  { otazka: "Jaká planeta je rudá a říká se jí rudá planeta?", odpoved: "Mars" },
      "N":  { otazka: "Jak se jmenuje nejdelší řeka Afriky?", odpoved: "Nil" },
      "O":  { otazka: "Jaký lidoop má oranžovou srst a žije na Borneu?", odpoved: "Orangutan" },
      "P":  { otazka: "Jak se jmenuje hlavní město Francie?", odpoved: "Paříž" },
      "R":  { otazka: "Jak se jmenuje hlavní město Islandu?", odpoved: "Reykjavík" },
      "S":  { otazka: "Jak se jmenuje poušť v severní Africe, největší horká poušť světa?", odpoved: "Sahara" },
      "T":  { otazka: "Jak se jmenuje řeka, která protéká Londýnem?", odpoved: "Temže" },
      "U":  { otazka: "Jaký nejedovatý had žije u vody v Česku a má žluté skvrny za hlavou?", odpoved: "Užovka" },
      "V":  { otazka: "Jak se jmenuje řeka, která protéká Prahou?", odpoved: "Vltava" },
      "Z":  { otazka: "Jaká planeta je třetí od Slunce?", odpoved: "Země" },
      "Ž":  { otazka: "Jaké zvíře má nejdelší krk a skvrnitou srst?", odpoved: "Žirafa" }
    }
  },

  // ----------------------------------------------------------
  //  SADA 3 – Česko a svět
  // ----------------------------------------------------------
  {
    nazev: "Česko a svět",
    otazky: {
      "A":  { otazka: "Jak se jmenuje hlavní město Řecka?", odpoved: "Atény" },
      "B":  { otazka: "Jak se jmenuje druhé největší město České republiky?", odpoved: "Brno" },
      "C":  { otazka: "Jak se jmenuje krajské město jižních Čech na soutoku Vltavy a Malše?", odpoved: "České Budějovice" },
      "D":  { otazka: "Jak se jmenuje město u hranic s Německem, známé hradem a věží?", odpoved: "Domažlice" },
      "E":  { otazka: "Jak se jmenuje řeka v Německu, která pokračuje jako Labe?", odpoved: "Elbe, česky Labe" },
      "F":  { otazka: "V jaké zemi leží Paříž?", odpoved: "Francie" },
      "G":  { otazka: "Jak se jmenuje skalní výběžek na jihu Španělska u vstupu do Středozemního moře?", odpoved: "Gibraltar" },
      "H":  { otazka: "Jak se jmenuje město na jižní Moravě u řeky Moravy, známé lázněmi?", odpoved: "Hodonín" },
      "CH": { otazka: "V jaké zemi leží Záhřeb?", odpoved: "Chorvatsko" },
      "I":  { otazka: "Jak se jmenuje ostrovní země na severu Evropy s hlavním městem Reykjavík?", odpoved: "Island" },
      "J":  { otazka: "Jak se jmenuje město na Vysočině známé výrobou skla a zoologickou zahradou?", odpoved: "Jihlava" },
      "K":  { otazka: "Jak se jmenuje město v západních Čechách známé lázněmi a filmovým festivalem?", odpoved: "Karlovy Vary" },
      "L":  { otazka: "Jak se jmenuje řeka, která začíná v Krkonoších a teče do Německa?", odpoved: "Labe" },
      "M":  { otazka: "Jak se jmenuje řeka na Moravě, která protéká Olomoucí?", odpoved: "Morava" },
      "N":  { otazka: "Jak se jmenuje obec u Berounky, kde stojí dům s fotovoltaikou a kde žije Lenka?", odpoved: "Nižbor" },
      "O":  { otazka: "Jak se jmenuje město na Moravě známé tvarůžky a sloupem Nejsvětější Trojice?", odpoved: "Olomouc" },
      "P":  { otazka: "Jak se jmenuje hlavní město České republiky?", odpoved: "Praha" },
      "R":  { otazka: "Jak se jmenuje hlavní město Islandu?", odpoved: "Reykjavík" },
      "S":  { otazka: "Jak se jmenuje nejvyšší hora České republiky?", odpoved: "Sněžka" },
      "T":  { otazka: "Jak se jmenuje město v jižních Čechách s historickým centrem u rybníka Svět?", odpoved: "Třeboň" },
      "U":  { otazka: "Jak se jmenuje město na Labi známé hradem Střekov?", odpoved: "Ústí nad Labem" },
      "V":  { otazka: "Jak se jmenuje řeka, která protéká Prahou a Českým Krumlovem?", odpoved: "Vltava" },
      "Z":  { otazka: "Jak se jmenuje město na Moravě známé obuví Baťa?", odpoved: "Zlín" },
      "Ž":  { otazka: "Jak se jmenuje město na Vysočině známé zámkem UNESCO a barokní architekturou Santiniho?", odpoved: "Žďár nad Sázavou" }
    }
  }

];
