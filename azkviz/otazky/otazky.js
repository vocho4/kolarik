// ============================================================
//  AZ KVÍZ – OTÁZKY
//  Tenhle soubor si můžeš sama doplňovat a upravovat, Lenko. 🌿
//
//  Jak na to:
//  - Každá sada otázek je jeden blok mezi { a } v seznamu SADY.
//  - Sada má "tema" (skupina na úvodní obrazovce), "nazev"
//    a "otazky".
//  - Otázka se zapisuje takto:
//        "A": { otazka: "Text otázky?", odpoved: "Odpověď" },
//    Písmeno vlevo = políčko v pyramidě, odpověď by měla
//    začínat tímto písmenem. CH a Ž mají vlastní políčka.
//  - U vlajek může být navíc vlajka: "cz" (kód státu),
//    obrázek vlajky se pak ukáže u otázky.
//  - U hádání her může být navíc obrazek: "https://..."
//    s adresou obrázku, který se ukáže u otázky.
//  - Sada může mít místo "otazky" zásobník "zasobnik": [...]
//    se seznamem otázek; před každou hrou se z něj náhodně
//    vylosují otázky na políčka pyramidy.
//  - **slovo** v textu otázky se ukáže tučně a podtrženě.
//  - Když písmeno v sadě chybí, hra ukáže bonusové pole zdarma.
//  - Novou sadu přidáš zkopírováním celého bloku jedné sady
//    (nezapomeň na čárku mezi sadami) a přepsáním textů.
//  - Pozor na uvozovky a čárky: každá otázka končí čárkou,
//    text je vždy v uvozovkách.
// ============================================================

const SADY = [
  {
    "nazev": "Česko a svět",
    "otazky": {
      "A": {
        "otazka": "Jak se jmenuje hlavní město Řecka?",
        "odpoved": "Atény"
      },
      "B": {
        "otazka": "Jak se jmenuje druhé největší město České republiky?",
        "odpoved": "Brno"
      },
      "C": {
        "otazka": "Jak se jmenuje krajské město jižních Čech na soutoku Vltavy a Malše?",
        "odpoved": "České Budějovice"
      },
      "D": {
        "otazka": "Jak se jmenuje město u hranic s Německem, známé hradem a věží?",
        "odpoved": "Domažlice"
      },
      "E": {
        "otazka": "Jak se jmenuje řeka v Německu, která pokračuje jako Labe?",
        "odpoved": "Elbe, česky Labe"
      },
      "F": {
        "otazka": "V jaké zemi leží Paříž?",
        "odpoved": "Francie"
      },
      "G": {
        "otazka": "Jak se jmenuje skalní výběžek na jihu Španělska u vstupu do Středozemního moře?",
        "odpoved": "Gibraltar"
      },
      "H": {
        "otazka": "Jak se jmenuje město na jižní Moravě u řeky Moravy, známé lázněmi?",
        "odpoved": "Hodonín"
      },
      "CH": {
        "otazka": "V jaké zemi leží Záhřeb?",
        "odpoved": "Chorvatsko"
      },
      "I": {
        "otazka": "Jak se jmenuje ostrovní země na severu Evropy s hlavním městem Reykjavík?",
        "odpoved": "Island"
      },
      "J": {
        "otazka": "Jak se jmenuje město na Vysočině známé výrobou skla a zoologickou zahradou?",
        "odpoved": "Jihlava"
      },
      "K": {
        "otazka": "Jak se jmenuje město v západních Čechách známé lázněmi a filmovým festivalem?",
        "odpoved": "Karlovy Vary"
      },
      "L": {
        "otazka": "Jak se jmenuje řeka, která začíná v Krkonoších a teče do Německa?",
        "odpoved": "Labe"
      },
      "M": {
        "otazka": "Jak se jmenuje řeka na Moravě, která protéká Olomoucí?",
        "odpoved": "Morava"
      },
      "N": {
        "otazka": "Jak se jmenuje obec u Berounky, kde stojí dům s fotovoltaikou a kde žije Lenka?",
        "odpoved": "Nižbor"
      },
      "O": {
        "otazka": "Jak se jmenuje město na Moravě známé tvarůžky a sloupem Nejsvětější Trojice?",
        "odpoved": "Olomouc"
      },
      "P": {
        "otazka": "Jak se jmenuje hlavní město České republiky?",
        "odpoved": "Praha"
      },
      "R": {
        "otazka": "Jak se jmenuje hlavní město Islandu?",
        "odpoved": "Reykjavík"
      },
      "S": {
        "otazka": "Jak se jmenuje nejvyšší hora České republiky?",
        "odpoved": "Sněžka"
      },
      "T": {
        "otazka": "Jak se jmenuje město v jižních Čechách s historickým centrem u rybníka Svět?",
        "odpoved": "Třeboň"
      },
      "U": {
        "otazka": "Jak se jmenuje město na Labi známé hradem Střekov?",
        "odpoved": "Ústí nad Labem"
      },
      "V": {
        "otazka": "Jak se jmenuje řeka, která protéká Prahou a Českým Krumlovem?",
        "odpoved": "Vltava"
      },
      "Z": {
        "otazka": "Jak se jmenuje město na Moravě známé obuví Baťa?",
        "odpoved": "Zlín"
      },
      "Ž": {
        "otazka": "Jak se jmenuje město na Vysočině známé zámkem UNESCO a barokní architekturou Santiniho?",
        "odpoved": "Žďár nad Sázavou"
      }
    },
    "tema": "Základní sady"
  },
  {
    "nazev": "Děti 8–13, lehčí",
    "otazky": {
      "A": {
        "otazka": "Jak se jmenuje největší řeka Jižní Ameriky?",
        "odpoved": "Amazonka"
      },
      "B": {
        "otazka": "Jaký hmyz má krovky a šest nohou, třeba slunéčko sedmitečné?",
        "odpoved": "Brouk"
      },
      "C": {
        "otazka": "Jaký kyselý žlutý plod si dáváme do čaje?",
        "odpoved": "Citron"
      },
      "D": {
        "otazka": "Jaký chytrý mořský savec skáče nad hladinu a píská?",
        "odpoved": "Delfín"
      },
      "E": {
        "otazka": "Jaký velký nelétavý pták žije v Austrálii?",
        "odpoved": "Emu"
      },
      "F": {
        "otazka": "Jak se jmenuje malá pouštní liška s obrovskýma ušima?",
        "odpoved": "Fenek"
      },
      "G": {
        "otazka": "Jaké zvíře je nejrychlejší na souši?",
        "odpoved": "Gepard"
      },
      "H": {
        "otazka": "Jak se jmenuje pohoří, ve kterém stojí Mount Everest?",
        "odpoved": "Himaláje"
      },
      "CH": {
        "otazka": "Jaké zvíře mění barvu podle okolí?",
        "odpoved": "Chameleon"
      },
      "I": {
        "otazka": "Jak se jmenuje země, kde stojí Eiffelova věž? Ne, ta je ve Francii. Kde leží město Řím?",
        "odpoved": "Itálie"
      },
      "J": {
        "otazka": "Jaké ovoce roste na stromě a říká se, že jedno denně udrží doktora dál?",
        "odpoved": "Jablko"
      },
      "K": {
        "otazka": "Jaké zvíře má vak, ve kterém nosí mládě, a žije v Austrálii?",
        "odpoved": "Klokan"
      },
      "L": {
        "otazka": "Jak se jmenuje král zvířat?",
        "odpoved": "Lev"
      },
      "M": {
        "otazka": "Jaká planeta je nejblíž Slunci?",
        "odpoved": "Merkur"
      },
      "N": {
        "otazka": "Jak se jmenuje nejdelší řeka Afriky?",
        "odpoved": "Nil"
      },
      "O": {
        "otazka": "Jaký lidoop má oranžovou srst a žije v pralesích Bornea?",
        "odpoved": "Orangutan"
      },
      "P": {
        "otazka": "Jaký pták má barevný zobák a žije v tropech, umí opakovat slova?",
        "odpoved": "Papoušek"
      },
      "R": {
        "otazka": "Jaké zvíře žije ve vodě a dýchá žábrami?",
        "odpoved": "Ryba"
      },
      "S": {
        "otazka": "Jaké zvíře má dlouhý chobot?",
        "odpoved": "Slon"
      },
      "T": {
        "otazka": "Jaká velká kočka má pruhy?",
        "odpoved": "Tygr"
      },
      "U": {
        "otazka": "Jaký nejedovatý had žije u českých rybníků a má žluté skvrny za hlavou?",
        "odpoved": "Užovka"
      },
      "V": {
        "otazka": "Jaké zvíře vyje na měsíc a žije ve smečce?",
        "odpoved": "Vlk"
      },
      "Z": {
        "otazka": "Jaké zvíře je černobíle pruhované jako kůň?",
        "odpoved": "Zebra"
      },
      "Ž": {
        "otazka": "Jaké zvíře má nejdelší krk?",
        "odpoved": "Žirafa"
      }
    },
    "tema": "Základní sady"
  },
  {
    "nazev": "Děti 8–13, těžší",
    "otazky": {
      "A": {
        "otazka": "Jak se jmenuje světadíl, na kterém leží Egypt?",
        "odpoved": "Afrika"
      },
      "B": {
        "otazka": "Jak se jmenuje hlavní město Maďarska?",
        "odpoved": "Budapešť"
      },
      "C": {
        "otazka": "Jaký kyselý žlutý plod roste na stromě v teplých krajích?",
        "odpoved": "Citron"
      },
      "D": {
        "otazka": "Jaký mořský savec je chytrý a skáče nad hladinu?",
        "odpoved": "Delfín"
      },
      "E": {
        "otazka": "Jak se jmenuje velký nelétavý pták z Austrálie?",
        "odpoved": "Emu"
      },
      "F": {
        "otazka": "Jak se jmenuje malá pouštní liška s obrovskýma ušima?",
        "odpoved": "Fenek"
      },
      "G": {
        "otazka": "Jaké zvíře je nejrychlejší suchozemský savec?",
        "odpoved": "Gepard"
      },
      "H": {
        "otazka": "Jak se jmenuje pohoří, ve kterém stojí Mount Everest?",
        "odpoved": "Himaláje"
      },
      "CH": {
        "otazka": "Jaké zvíře chytá hmyz dlouhým lepkavým jazykem a mění barvu?",
        "odpoved": "Chameleon"
      },
      "I": {
        "otazka": "V jaké zemi leží město Řím?",
        "odpoved": "Itálie"
      },
      "J": {
        "otazka": "Jak se jmenuje země, kde kvetou sakury a hlavní město je Tokio?",
        "odpoved": "Japonsko"
      },
      "K": {
        "otazka": "Jak se jmenuje pohoří, ve kterém stojí Sněžka?",
        "odpoved": "Krkonoše"
      },
      "L": {
        "otazka": "Jak se jmenuje řeka, která začíná v Krkonoších a teče přes Děčín do Německa?",
        "odpoved": "Labe"
      },
      "M": {
        "otazka": "Jaká planeta je rudá a říká se jí rudá planeta?",
        "odpoved": "Mars"
      },
      "N": {
        "otazka": "Jak se jmenuje nejdelší řeka Afriky?",
        "odpoved": "Nil"
      },
      "O": {
        "otazka": "Jaký lidoop má oranžovou srst a žije na Borneu?",
        "odpoved": "Orangutan"
      },
      "P": {
        "otazka": "Jak se jmenuje hlavní město Francie?",
        "odpoved": "Paříž"
      },
      "R": {
        "otazka": "Jak se jmenuje hlavní město Islandu?",
        "odpoved": "Reykjavík"
      },
      "S": {
        "otazka": "Jak se jmenuje poušť v severní Africe, největší horká poušť světa?",
        "odpoved": "Sahara"
      },
      "T": {
        "otazka": "Jak se jmenuje řeka, která protéká Londýnem?",
        "odpoved": "Temže"
      },
      "U": {
        "otazka": "Jaký nejedovatý had žije u vody v Česku a má žluté skvrny za hlavou?",
        "odpoved": "Užovka"
      },
      "V": {
        "otazka": "Jak se jmenuje řeka, která protéká Prahou?",
        "odpoved": "Vltava"
      },
      "Z": {
        "otazka": "Jaká planeta je třetí od Slunce?",
        "odpoved": "Země"
      },
      "Ž": {
        "otazka": "Jaké zvíře má nejdelší krk a skvrnitou srst?",
        "odpoved": "Žirafa"
      }
    },
    "tema": "Základní sady"
  },
  {
    "nazev": "Lenčina sada pro starší",
    "otazky": {
      "A": {
        "otazka": "Nejvodnatější řeka světa, protéká Jižní Amerikou.",
        "odpoved": "Amazonka"
      },
      "B": {
        "otazka": "Zimní sport, při kterém se běží na lyžích a střílí z pušky.",
        "odpoved": "Biatlon"
      },
      "C": {
        "otazka": "Město, kde se vaří pivo Budvar.",
        "odpoved": "České Budějovice"
      },
      "D": {
        "otazka": "Druhá nejdelší řeka Evropy, protéká Vídní i Budapeští.",
        "odpoved": "Dunaj"
      },
      "E": {
        "otazka": "Věž v Paříži postavená pro světovou výstavu v roce 1889.",
        "odpoved": "Eiffelova věž"
      },
      "F": {
        "otazka": "Dechový nástroj, do kterého se fouká přes hranu náustku, nemá plátek.",
        "odpoved": "Flétna"
      },
      "G": {
        "otazka": "Sport, při kterém se míček holí odpaluje do jamky.",
        "odpoved": "Golf"
      },
      "H": {
        "otazka": "Pohoří, ve kterém leží Mount Everest.",
        "odpoved": "Himaláje"
      },
      "CH": {
        "otazka": "Chemický prvek se značkou Cl, kterým se dezinfikuje voda v bazénech.",
        "odpoved": "Chlor"
      },
      "I": {
        "otazka": "Země, kterou protéká řeka Ganga.",
        "odpoved": "Indie"
      },
      "J": {
        "otazka": "Největší planeta sluneční soustavy.",
        "odpoved": "Jupiter"
      },
      "K": {
        "otazka": "Český král a římský císař, zakladatel pražské univerzity.",
        "odpoved": "Karel IV."
      },
      "L": {
        "otazka": "Šelma s rezavým kožichem a huňatým ocasem, hrdinka mnoha bajek o chytrosti.",
        "odpoved": "Liška"
      },
      "M": {
        "otazka": "Hlavní město Španělska.",
        "odpoved": "Madrid"
      },
      "N": {
        "otazka": "Cena udělovaná za vědu, literaturu a mír, pojmenovaná po vynálezci dynamitu.",
        "odpoved": "Nobelova cena"
      },
      "O": {
        "otazka": "Dravý pták, který je ve znaku mnoha států, například Německa i USA.",
        "odpoved": "Orel"
      },
      "P": {
        "otazka": "Italské jídlo z kulatého těsta s rajčaty a sýrem, pečené v peci.",
        "odpoved": "Pizza"
      },
      "Q": {
        "otazka": "Anglické slovo pro královnu, začíná písmenem Q.",
        "odpoved": "Queen"
      },
      "R": {
        "otazka": "Velká řeka v Německu, protéká Kolínem nad Rýnem.",
        "odpoved": "Rýn"
      },
      "S": {
        "otazka": "Planeta se slavnými prstenci z ledu a kamení.",
        "odpoved": "Saturn"
      },
      "T": {
        "otazka": "Loď, která se potopila v roce 1912 po nárazu do ledovce.",
        "odpoved": "Titanic"
      },
      "U": {
        "otazka": "Planeta, která se otáčí jakoby na boku, protože její osa je silně nakloněná.",
        "odpoved": "Uran"
      },
      "V": {
        "otazka": "Český prezident v letech 1993–2003, předtím dramatik.",
        "odpoved": "Václav Havel"
      },
      "W": {
        "otazka": "Poslední slovo ve zkratce WWW, tedy World Wide …",
        "odpoved": "Web"
      },
      "X": {
        "otazka": "Hudební nástroj z dřevěných destiček, na které se hraje paličkami.",
        "odpoved": "Xylofon"
      },
      "Y": {
        "otazka": "Sněžný muž z Himálaje, o kterém se vypráví, ale nikdo ho spolehlivě neviděl.",
        "odpoved": "Yetti"
      },
      "Z": {
        "otazka": "Kůň s černobílými pruhy, žije v Africe.",
        "odpoved": "Zebra"
      },
      "Ž": {
        "otazka": "Mořský dravec s několika řadami ostrých zubů, který většinou musí neustále plavat.",
        "odpoved": "Žralok"
      }
    },
    "anoNe": [
      [
        "Je Rusko největší stát světa?",
        "Ano"
      ],
      [
        "Má včela pět očí?",
        "Ano"
      ],
      [
        "Je Mount Everest v Himalájích?",
        "Ano"
      ],
      [
        "Protéká Labe Německem?",
        "Ano"
      ],
      [
        "Je voda chemicky H₂O?",
        "Ano"
      ],
      [
        "Má kočka devět životů doopravdy?",
        "Ne"
      ],
      [
        "Je Grónsko největší ostrov světa?",
        "Ano"
      ],
      [
        "Umí velryba dýchat pod vodou jako ryba?",
        "Ne"
      ],
      [
        "Je Jupiter větší než všechny ostatní planety dohromady?",
        "Ano"
      ],
      [
        "Má člověk na jazyku chuťové pohárky?",
        "Ano"
      ],
      [
        "Je ocel slitina železa a uhlíku?",
        "Ano"
      ],
      [
        "Žili dinosauři zároveň s lidmi?",
        "Ne"
      ],
      [
        "Je Tichý oceán větší než Atlantský?",
        "Ano"
      ],
      [
        "Má netopýr peří?",
        "Ne"
      ],
      [
        "Je blesk teplejší než povrch Slunce?",
        "Ano"
      ]
    ],
    "tema": "Základní sady"
  },
  {
    "tema": "Základní sady",
    "nazev": "Jídlo a pití",
    "zasobnik": [
      {
        "otazka": "Značka zmrzlin s logem ve tvaru srdce",
        "odpoved": "Algida"
      },
      {
        "otazka": "Tvrdé ovocné bonbony v sáčku",
        "odpoved": "Bon Pari"
      },
      {
        "otazka": "Černá sladká limonáda v červené plechovce",
        "odpoved": "Coca-Cola"
      },
      {
        "otazka": "Značka jogurtů Activia",
        "odpoved": "Danone"
      },
      {
        "otazka": "Česká značka müsli a ovesných kaší",
        "odpoved": "Emco"
      },
      {
        "otazka": "Pomerančová limonáda od Coca-Coly",
        "odpoved": "Fanta"
      },
      {
        "otazka": "Kakao na přípravu teplého mléčného nápoje",
        "odpoved": "Granko"
      },
      {
        "otazka": "Značka gumových medvídků",
        "odpoved": "Haribo"
      },
      {
        "otazka": "Značka lízátek na špejli",
        "odpoved": "Chupa Chups"
      },
      {
        "otazka": "Anglický název ledového čaje",
        "odpoved": "Ice Tea"
      },
      {
        "otazka": "Dětský ovocný nápoj v malé lahvičce",
        "odpoved": "Jupík"
      },
      {
        "otazka": "Česká tmavá limonáda s bylinkami",
        "odpoved": "Kofola"
      },
      {
        "otazka": "Barevné čokoládové bonbony",
        "odpoved": "Lentilky"
      },
      {
        "otazka": "Fialová značka čokolády s krávou",
        "odpoved": "Milka"
      },
      {
        "otazka": "Čokoládovo-oříšková pomazánka",
        "odpoved": "Nutella"
      },
      {
        "otazka": "Černé sušenky s bílou náplní",
        "odpoved": "Oreo"
      },
      {
        "otazka": "Smetanový dezert v kelímku",
        "odpoved": "Pribináček"
      },
      {
        "otazka": "Drobné semínko vařené jako příloha",
        "odpoved": "Quinoa"
      },
      {
        "otazka": "Slovenská pramenitá voda v lahvi",
        "odpoved": "Rajec"
      },
      {
        "otazka": "Čirá citronovo-limetková limonáda",
        "odpoved": "Sprite"
      },
      {
        "otazka": "Slovenská oplatka v barevném obalu",
        "odpoved": "Tatranka"
      },
      {
        "otazka": "Sýr s kouřovou chutí",
        "odpoved": "Uzený sýr"
      },
      {
        "otazka": "Hroznová limonáda ze Slovenska",
        "odpoved": "Vinea"
      },
      {
        "otazka": "Značka křehkých chlebů knäckebrot",
        "odpoved": "Wasa"
      },
      {
        "otazka": "Značka jogurtů s květinou v logu",
        "odpoved": "Yoplait"
      },
      {
        "otazka": "Značka dezertů Monte",
        "odpoved": "Zott"
      },
      {
        "otazka": "Sladkost, kterou žvýkáš a nepolykáš",
        "odpoved": "Žvýkačky"
      },
      {
        "otazka": "Malý jogurtový nápoj v lahvičce",
        "odpoved": "Actimel"
      },
      {
        "otazka": "Snídaňové sušenky od Opavie",
        "odpoved": "Bebe"
      },
      {
        "otazka": "Ovocný nápoj ve stříbrném sáčku s brčkem",
        "odpoved": "Capri-Sun"
      },
      {
        "otazka": "Čokoládová oplatka od Orionu",
        "odpoved": "Deli"
      },
      {
        "otazka": "Polotvrdý sýr, často na toast",
        "odpoved": "Eidam"
      },
      {
        "otazka": "Kulatá oplatka obalená čokoládou",
        "odpoved": "Fidorka"
      },
      {
        "otazka": "Holandský polotvrdý sýr",
        "odpoved": "Gouda"
      },
      {
        "otazka": "Oplatka s arašídovou náplní",
        "odpoved": "Horalka"
      },
      {
        "otazka": "Značka brambůrků a snacků",
        "odpoved": "Chio"
      },
      {
        "otazka": "Nápoj pro sportovce s minerály",
        "odpoved": "Iontový nápoj"
      },
      {
        "otazka": "Zakysaný mléčný výrobek v kelímku",
        "odpoved": "Jogurt"
      },
      {
        "otazka": "Čokoládové tyčinky lámací na prsty",
        "odpoved": "KitKat"
      },
      {
        "otazka": "Měkký tvarohový sýr na mazání",
        "odpoved": "Lučina"
      },
      {
        "otazka": "Zmrzlina na špejli obalená čokoládou",
        "odpoved": "Magnum"
      },
      {
        "otazka": "Kakao s králíkem na obalu",
        "odpoved": "Nesquik"
      },
      {
        "otazka": "Značka žvýkaček bez cukru",
        "odpoved": "Orbit"
      },
      {
        "otazka": "Bramborové chipsy ve vysoké tubě",
        "odpoved": "Pringles"
      },
      {
        "otazka": "Mexická tortilla zapečená se sýrem",
        "odpoved": "Quesadilla"
      },
      {
        "otazka": "Bílé kokosové kuličky s mandlí",
        "odpoved": "Raffaello"
      },
      {
        "otazka": "Tyčinka s karamelem, arašídy a čokoládou",
        "odpoved": "Snickers"
      },
      {
        "otazka": "Trojúhelníková čokoláda ze Švýcarska",
        "odpoved": "Toblerone"
      },
      {
        "otazka": "Růžová ryba s kouřovou chutí",
        "odpoved": "Uzený losos"
      },
      {
        "otazka": "Značka polévek v sáčku",
        "odpoved": "Vitana"
      },
      {
        "otazka": "Karamelové bonbony ve zlatém obalu",
        "odpoved": "Werther's Original"
      },
      {
        "otazka": "Malý probiotický nápoj v lahvičce",
        "odpoved": "Yakult"
      },
      {
        "otazka": "Mražená sladkost na špejli i v kornoutu",
        "odpoved": "Zmrzlina"
      },
      {
        "otazka": "Měkké barevné bonbony, například medvídci",
        "odpoved": "Želé bonbony"
      },
      {
        "otazka": "Tropické ovoce s tvrdou slupkou a chocholem",
        "odpoved": "Ananas"
      },
      {
        "otazka": "Piškotový medvídek s náplní",
        "odpoved": "Brumík"
      },
      {
        "otazka": "Skořicové cereálie do mléka",
        "odpoved": "Cini Minis"
      },
      {
        "otazka": "Kulatá smažená sladkost s dírou",
        "odpoved": "Donut"
      },
      {
        "otazka": "Sýr s velkými dírami",
        "odpoved": "Ementál"
      },
      {
        "otazka": "Značka kyselých želé bonbonů",
        "odpoved": "Fini"
      },
      {
        "otazka": "Gumové bonbony ve tvaru medvídků",
        "odpoved": "Gumídci"
      },
      {
        "otazka": "Houska s masovou plackou a zeleninou",
        "odpoved": "Hamburger"
      },
      {
        "otazka": "Hamburger se sýrem",
        "odpoved": "Cheeseburger"
      },
      {
        "otazka": "Nudle zalévané horkou vodou",
        "odpoved": "Instantní nudle"
      },
      {
        "otazka": "Nápoj z vylisovaných jablek",
        "odpoved": "Jablečný džus"
      },
      {
        "otazka": "Oplatka s mléčno-oříškovou náplní",
        "odpoved": "Kinder Bueno"
      },
      {
        "otazka": "Značka brambůrků v sáčku",
        "odpoved": "Lay's"
      },
      {
        "otazka": "Známá česká minerální voda",
        "odpoved": "Mattoni"
      },
      {
        "otazka": "Zmrzlina na dřívku",
        "odpoved": "Nanuk"
      },
      {
        "otazka": "Čaj z kousků ovoce, například jahodový",
        "odpoved": "Ovocný čaj"
      },
      {
        "otazka": "Tmavá limonáda v modré plechovce",
        "odpoved": "Pepsi"
      },
      {
        "otazka": "Slaný koláč s vejci a sýrem",
        "odpoved": "Quiche"
      },
      {
        "otazka": "Sušené hrozny v müsli",
        "odpoved": "Rozinky"
      },
      {
        "otazka": "Hustý nápoj z rozmixovaného ovoce",
        "odpoved": "Smoothie"
      },
      {
        "otazka": "Dvě sušenky s karamelem v čokoládě",
        "odpoved": "Twix"
      },
      {
        "otazka": "Salám nebo klobása obecně jedním slovem",
        "odpoved": "Uzenina"
      },
      {
        "otazka": "Zmrzlina s chutí vanilky",
        "odpoved": "Vanilková zmrzlina"
      },
      {
        "otazka": "Nudle na smažení v hluboké pánvi",
        "odpoved": "Wok nudle"
      },
      {
        "otazka": "Značka instantních nudlí v barevném sáčku",
        "odpoved": "Yum Yum"
      },
      {
        "otazka": "Oplatky od Opavie, například oříškové",
        "odpoved": "Zlaté oplatky"
      },
      {
        "otazka": "Tmavý chléb z žitné mouky",
        "odpoved": "Žitný chléb"
      },
      {
        "otazka": "Zelené ovoce s velkou peckou",
        "odpoved": "Avokádo"
      },
      {
        "otazka": "Značka českých brambůrků",
        "odpoved": "Bohemia"
      },
      {
        "otazka": "Sladkost z kakaových bobů",
        "odpoved": "Čokoláda"
      },
      {
        "otazka": "Ovocná šťáva v krabici",
        "odpoved": "Džus"
      },
      {
        "otazka": "Bonbony na osvěžení dechu a krku",
        "odpoved": "Eukalyptové bonbony"
      },
      {
        "otazka": "Ovesná tyčinka s medem nebo sirupem",
        "odpoved": "Flapjack"
      },
      {
        "otazka": "Křupavé müsli pečené v troubě",
        "odpoved": "Granola"
      },
      {
        "otazka": "Bílý plísňový sýr podobný camembertu",
        "odpoved": "Hermelín"
      },
      {
        "otazka": "Tenké smažené plátky brambor",
        "odpoved": "Chipsy"
      },
      {
        "otazka": "Červený čaj z květů ibišku",
        "odpoved": "Ibiškový čaj"
      },
      {
        "otazka": "Sirup na ředění vodou",
        "odpoved": "Jupí"
      },
      {
        "otazka": "Oplatka s mléčnou a oříškovou náplní",
        "odpoved": "Knoppers"
      },
      {
        "otazka": "Švýcarská značka čokolády",
        "odpoved": "Lindt"
      },
      {
        "otazka": "Tyčinka s karamelem a nugátem",
        "odpoved": "Mars"
      },
      {
        "otazka": "Těstoviny do polévky i na smažení",
        "odpoved": "Nudle"
      },
      {
        "otazka": "Silně vonící sýr z Olomouce",
        "odpoved": "Olomoucké tvarůžky"
      },
      {
        "otazka": "Kulaté těsto se sýrem a rajčaty",
        "odpoved": "Pizza"
      },
      {
        "otazka": "Salát z drobných semínek a zeleniny",
        "odpoved": "Quinoa salát"
      },
      {
        "otazka": "Kaše z rýže a mléka",
        "odpoved": "Rýžová kaše"
      },
      {
        "otazka": "Uzenina krájená na chléb",
        "odpoved": "Salám"
      },
      {
        "otazka": "Tenká mexická placka",
        "odpoved": "Tortilla"
      },
      {
        "otazka": "Nakládané špekáčky s cibulí",
        "odpoved": "Utopenci"
      },
      {
        "otazka": "Sladké pečivo s mřížkovým vzorem",
        "odpoved": "Vafle"
      },
      {
        "otazka": "Zelená pálivá pasta k sushi",
        "odpoved": "Wasabi"
      },
      {
        "otazka": "Limonáda z japonského citrusu",
        "odpoved": "Yuzu limonáda"
      },
      {
        "otazka": "Hřejivý čaj z pálivého kořene",
        "odpoved": "Zázvorový čaj"
      },
      {
        "otazka": "Bílé houby pěstované na pizzu",
        "odpoved": "Žampiony"
      }
    ]
  },
  {
    "tema": "Český jazyk",
    "nazev": "Podstatná jména – rod a vzor",
    "zasobnik": [
      {
        "otazka": "Urči rod a vzor podstatného jména: král",
        "odpoved": "rod mužský životný, vzor pán"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: doktor",
        "odpoved": "rod mužský životný, vzor pán"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: soused",
        "odpoved": "rod mužský životný, vzor pán"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: kamarád",
        "odpoved": "rod mužský životný, vzor pán"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: dědeček",
        "odpoved": "rod mužský životný, vzor pán"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: vnuk",
        "odpoved": "rod mužský životný, vzor pán"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: inženýr",
        "odpoved": "rod mužský životný, vzor pán"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: kapitán",
        "odpoved": "rod mužský životný, vzor pán"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: generál",
        "odpoved": "rod mužský životný, vzor pán"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: prezident",
        "odpoved": "rod mužský životný, vzor pán"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: ministr",
        "odpoved": "rod mužský životný, vzor pán"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: student",
        "odpoved": "rod mužský životný, vzor pán"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: pacient",
        "odpoved": "rod mužský životný, vzor pán"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: klient",
        "odpoved": "rod mužský životný, vzor pán"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: kluk",
        "odpoved": "rod mužský životný, vzor pán"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: muž",
        "odpoved": "rod mužský životný, vzor muž"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: učitel",
        "odpoved": "rod mužský životný, vzor muž"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: ředitel",
        "odpoved": "rod mužský životný, vzor muž"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: spisovatel",
        "odpoved": "rod mužský životný, vzor muž"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: malíř",
        "odpoved": "rod mužský životný, vzor muž"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: lékař",
        "odpoved": "rod mužský životný, vzor muž"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: kovář",
        "odpoved": "rod mužský životný, vzor muž"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: pekař",
        "odpoved": "rod mužský životný, vzor muž"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: řidič",
        "odpoved": "rod mužský životný, vzor muž"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: hráč",
        "odpoved": "rod mužský životný, vzor muž"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: lovec",
        "odpoved": "rod mužský životný, vzor muž"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: chlapec",
        "odpoved": "rod mužský životný, vzor muž"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: otec",
        "odpoved": "rod mužský životný, vzor muž"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: strýc",
        "odpoved": "rod mužský životný, vzor muž"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: zajíc",
        "odpoved": "rod mužský životný, vzor muž"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: předseda",
        "odpoved": "rod mužský životný, vzor předseda"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: turista",
        "odpoved": "rod mužský životný, vzor předseda"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: hrdina",
        "odpoved": "rod mužský životný, vzor předseda"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: děda",
        "odpoved": "rod mužský životný, vzor předseda"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: táta",
        "odpoved": "rod mužský životný, vzor předseda"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: kolega",
        "odpoved": "rod mužský životný, vzor předseda"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: policista",
        "odpoved": "rod mužský životný, vzor předseda"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: fotbalista",
        "odpoved": "rod mužský životný, vzor předseda"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: houslista",
        "odpoved": "rod mužský životný, vzor předseda"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: klavírista",
        "odpoved": "rod mužský životný, vzor předseda"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: cyklista",
        "odpoved": "rod mužský životný, vzor předseda"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: sluha",
        "odpoved": "rod mužský životný, vzor předseda"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: starosta",
        "odpoved": "rod mužský životný, vzor předseda"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: vévoda",
        "odpoved": "rod mužský životný, vzor předseda"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: bača",
        "odpoved": "rod mužský životný, vzor předseda"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: soudce",
        "odpoved": "rod mužský životný, vzor soudce"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: rádce",
        "odpoved": "rod mužský životný, vzor soudce"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: zástupce",
        "odpoved": "rod mužský životný, vzor soudce"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: správce",
        "odpoved": "rod mužský životný, vzor soudce"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: průvodce",
        "odpoved": "rod mužský životný, vzor soudce"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: obhájce",
        "odpoved": "rod mužský životný, vzor soudce"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: žalobce",
        "odpoved": "rod mužský životný, vzor soudce"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: strážce",
        "odpoved": "rod mužský životný, vzor soudce"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: tvůrce",
        "odpoved": "rod mužský životný, vzor soudce"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: vůdce",
        "odpoved": "rod mužský životný, vzor soudce"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: ochránce",
        "odpoved": "rod mužský životný, vzor soudce"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: zachránce",
        "odpoved": "rod mužský životný, vzor soudce"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: plátce",
        "odpoved": "rod mužský životný, vzor soudce"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: příjemce",
        "odpoved": "rod mužský životný, vzor soudce"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: výrobce",
        "odpoved": "rod mužský životný, vzor soudce"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: hrad",
        "odpoved": "rod mužský neživotný, vzor hrad"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: strom",
        "odpoved": "rod mužský neživotný, vzor hrad"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: dům",
        "odpoved": "rod mužský neživotný, vzor hrad"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: stůl",
        "odpoved": "rod mužský neživotný, vzor hrad"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: obraz",
        "odpoved": "rod mužský neživotný, vzor hrad"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: vlak",
        "odpoved": "rod mužský neživotný, vzor hrad"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: most",
        "odpoved": "rod mužský neživotný, vzor hrad"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: les",
        "odpoved": "rod mužský neživotný, vzor hrad"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: rybník",
        "odpoved": "rod mužský neživotný, vzor hrad"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: zámek",
        "odpoved": "rod mužský neživotný, vzor hrad"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: kostel",
        "odpoved": "rod mužský neživotný, vzor hrad"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: obchod",
        "odpoved": "rod mužský neživotný, vzor hrad"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: sešit",
        "odpoved": "rod mužský neživotný, vzor hrad"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: úkol",
        "odpoved": "rod mužský neživotný, vzor hrad"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: stroj",
        "odpoved": "rod mužský neživotný, vzor stroj"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: pokoj",
        "odpoved": "rod mužský neživotný, vzor stroj"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: klíč",
        "odpoved": "rod mužský neživotný, vzor stroj"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: míč",
        "odpoved": "rod mužský neživotný, vzor stroj"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: plášť",
        "odpoved": "rod mužský neživotný, vzor stroj"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: koš",
        "odpoved": "rod mužský neživotný, vzor stroj"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: nůž",
        "odpoved": "rod mužský neživotný, vzor stroj"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: talíř",
        "odpoved": "rod mužský neživotný, vzor stroj"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: cíl",
        "odpoved": "rod mužský neživotný, vzor stroj"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: pytel",
        "odpoved": "rod mužský neživotný, vzor stroj"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: olej",
        "odpoved": "rod mužský neživotný, vzor stroj"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: čaj",
        "odpoved": "rod mužský neživotný, vzor stroj"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: počítač",
        "odpoved": "rod mužský neživotný, vzor stroj"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: vysavač",
        "odpoved": "rod mužský neživotný, vzor stroj"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: žena",
        "odpoved": "rod ženský, vzor žena"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: škola",
        "odpoved": "rod ženský, vzor žena"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: kniha",
        "odpoved": "rod ženský, vzor žena"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: ruka",
        "odpoved": "rod ženský, vzor žena"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: noha",
        "odpoved": "rod ženský, vzor žena"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: hlava",
        "odpoved": "rod ženský, vzor žena"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: voda",
        "odpoved": "rod ženský, vzor žena"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: hora",
        "odpoved": "rod ženský, vzor žena"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: řeka",
        "odpoved": "rod ženský, vzor žena"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: louka",
        "odpoved": "rod ženský, vzor žena"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: zahrada",
        "odpoved": "rod ženský, vzor žena"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: třída",
        "odpoved": "rod ženský, vzor žena"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: tužka",
        "odpoved": "rod ženský, vzor žena"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: kočka",
        "odpoved": "rod ženský, vzor žena"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: růže",
        "odpoved": "rod ženský, vzor růže"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: ulice",
        "odpoved": "rod ženský, vzor růže"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: lavice",
        "odpoved": "rod ženský, vzor růže"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: kuchyně",
        "odpoved": "rod ženský, vzor růže"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: židle",
        "odpoved": "rod ženský, vzor růže"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: košile",
        "odpoved": "rod ženský, vzor růže"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: neděle",
        "odpoved": "rod ženský, vzor růže"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: práce",
        "odpoved": "rod ženský, vzor růže"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: země",
        "odpoved": "rod ženský, vzor růže"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: tabule",
        "odpoved": "rod ženský, vzor růže"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: svíce",
        "odpoved": "rod ženský, vzor růže"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: chvíle",
        "odpoved": "rod ženský, vzor růže"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: bouře",
        "odpoved": "rod ženský, vzor růže"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: kůže",
        "odpoved": "rod ženský, vzor růže"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: píseň",
        "odpoved": "rod ženský, vzor píseň"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: báseň",
        "odpoved": "rod ženský, vzor píseň"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: skříň",
        "odpoved": "rod ženský, vzor píseň"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: věž",
        "odpoved": "rod ženský, vzor píseň"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: loď",
        "odpoved": "rod ženský, vzor píseň"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: chuť",
        "odpoved": "rod ženský, vzor píseň"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: řeč",
        "odpoved": "rod ženský, vzor píseň"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: dlaň",
        "odpoved": "rod ženský, vzor píseň"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: postel",
        "odpoved": "rod ženský, vzor píseň"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: koupel",
        "odpoved": "rod ženský, vzor píseň"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: láhev",
        "odpoved": "rod ženský, vzor píseň"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: žízeň",
        "odpoved": "rod ženský, vzor píseň"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: kázeň",
        "odpoved": "rod ženský, vzor píseň"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: úroveň",
        "odpoved": "rod ženský, vzor píseň"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: kost",
        "odpoved": "rod ženský, vzor kost"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: noc",
        "odpoved": "rod ženský, vzor kost"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: radost",
        "odpoved": "rod ženský, vzor kost"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: bolest",
        "odpoved": "rod ženský, vzor kost"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: starost",
        "odpoved": "rod ženský, vzor kost"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: rychlost",
        "odpoved": "rod ženský, vzor kost"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: možnost",
        "odpoved": "rod ženský, vzor kost"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: společnost",
        "odpoved": "rod ženský, vzor kost"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: pozornost",
        "odpoved": "rod ženský, vzor kost"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: místnost",
        "odpoved": "rod ženský, vzor kost"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: povinnost",
        "odpoved": "rod ženský, vzor kost"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: zkušenost",
        "odpoved": "rod ženský, vzor kost"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: vlastnost",
        "odpoved": "rod ženský, vzor kost"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: zeď",
        "odpoved": "rod ženský, vzor kost"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: město",
        "odpoved": "rod střední, vzor město"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: auto",
        "odpoved": "rod střední, vzor město"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: kolo",
        "odpoved": "rod střední, vzor město"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: okno",
        "odpoved": "rod střední, vzor město"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: jablko",
        "odpoved": "rod střední, vzor město"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: divadlo",
        "odpoved": "rod střední, vzor město"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: kino",
        "odpoved": "rod střední, vzor město"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: maso",
        "odpoved": "rod střední, vzor město"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: těsto",
        "odpoved": "rod střední, vzor město"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: zlato",
        "odpoved": "rod střední, vzor město"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: stříbro",
        "odpoved": "rod střední, vzor město"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: železo",
        "odpoved": "rod střední, vzor město"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: dřevo",
        "odpoved": "rod střední, vzor město"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: seno",
        "odpoved": "rod střední, vzor město"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: moře",
        "odpoved": "rod střední, vzor moře"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: pole",
        "odpoved": "rod střední, vzor moře"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: srdce",
        "odpoved": "rod střední, vzor moře"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: slunce",
        "odpoved": "rod střední, vzor moře"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: vejce",
        "odpoved": "rod střední, vzor moře"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: nebe",
        "odpoved": "rod střední, vzor moře"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: ovoce",
        "odpoved": "rod střední, vzor moře"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: hřiště",
        "odpoved": "rod střední, vzor moře"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: jeviště",
        "odpoved": "rod střední, vzor moře"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: schodiště",
        "odpoved": "rod střední, vzor moře"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: pracoviště",
        "odpoved": "rod střední, vzor moře"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: parkoviště",
        "odpoved": "rod střední, vzor moře"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: letiště",
        "odpoved": "rod střední, vzor moře"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: bojiště",
        "odpoved": "rod střední, vzor moře"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: kuře",
        "odpoved": "rod střední, vzor kuře"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: kotě",
        "odpoved": "rod střední, vzor kuře"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: štěně",
        "odpoved": "rod střední, vzor kuře"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: dítě",
        "odpoved": "rod střední, vzor kuře"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: zvíře",
        "odpoved": "rod střední, vzor kuře"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: děvče",
        "odpoved": "rod střední, vzor kuře"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: hříbě",
        "odpoved": "rod střední, vzor kuře"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: jehně",
        "odpoved": "rod střední, vzor kuře"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: tele",
        "odpoved": "rod střední, vzor kuře"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: prase",
        "odpoved": "rod střední, vzor kuře"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: kůzle",
        "odpoved": "rod střední, vzor kuře"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: house",
        "odpoved": "rod střední, vzor kuře"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: ptáče",
        "odpoved": "rod střední, vzor kuře"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: vnouče",
        "odpoved": "rod střední, vzor kuře"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: stavení",
        "odpoved": "rod střední, vzor stavení"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: nádraží",
        "odpoved": "rod střední, vzor stavení"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: počasí",
        "odpoved": "rod střední, vzor stavení"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: náměstí",
        "odpoved": "rod střední, vzor stavení"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: cvičení",
        "odpoved": "rod střední, vzor stavení"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: čtení",
        "odpoved": "rod střední, vzor stavení"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: psaní",
        "odpoved": "rod střední, vzor stavení"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: zdraví",
        "odpoved": "rod střední, vzor stavení"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: štěstí",
        "odpoved": "rod střední, vzor stavení"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: přátelství",
        "odpoved": "rod střední, vzor stavení"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: umění",
        "odpoved": "rod střední, vzor stavení"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: obilí",
        "odpoved": "rod střední, vzor stavení"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: uhlí",
        "odpoved": "rod střední, vzor stavení"
      },
      {
        "otazka": "Urči rod a vzor podstatného jména: zelí",
        "odpoved": "rod střední, vzor stavení"
      }
    ]
  },
  {
    "tema": "Český jazyk",
    "nazev": "Přídavná jména – vzory",
    "zasobnik": [
      {
        "otazka": "Urči vzor přídavného jména: mladý",
        "odpoved": "vzor mladý"
      },
      {
        "otazka": "Urči vzor přídavného jména: starý",
        "odpoved": "vzor mladý"
      },
      {
        "otazka": "Urči vzor přídavného jména: nový",
        "odpoved": "vzor mladý"
      },
      {
        "otazka": "Urči vzor přídavného jména: velký",
        "odpoved": "vzor mladý"
      },
      {
        "otazka": "Urči vzor přídavného jména: malý",
        "odpoved": "vzor mladý"
      },
      {
        "otazka": "Urči vzor přídavného jména: dobrý",
        "odpoved": "vzor mladý"
      },
      {
        "otazka": "Urči vzor přídavného jména: špatný",
        "odpoved": "vzor mladý"
      },
      {
        "otazka": "Urči vzor přídavného jména: krásný",
        "odpoved": "vzor mladý"
      },
      {
        "otazka": "Urči vzor přídavného jména: rychlý",
        "odpoved": "vzor mladý"
      },
      {
        "otazka": "Urči vzor přídavného jména: pomalý",
        "odpoved": "vzor mladý"
      },
      {
        "otazka": "Urči vzor přídavného jména: silný",
        "odpoved": "vzor mladý"
      },
      {
        "otazka": "Urči vzor přídavného jména: slabý",
        "odpoved": "vzor mladý"
      },
      {
        "otazka": "Urči vzor přídavného jména: vysoký",
        "odpoved": "vzor mladý"
      },
      {
        "otazka": "Urči vzor přídavného jména: nízký",
        "odpoved": "vzor mladý"
      },
      {
        "otazka": "Urči vzor přídavného jména: dlouhý",
        "odpoved": "vzor mladý"
      },
      {
        "otazka": "Urči vzor přídavného jména: krátký",
        "odpoved": "vzor mladý"
      },
      {
        "otazka": "Urči vzor přídavného jména: teplý",
        "odpoved": "vzor mladý"
      },
      {
        "otazka": "Urči vzor přídavného jména: studený",
        "odpoved": "vzor mladý"
      },
      {
        "otazka": "Urči vzor přídavného jména: tvrdý",
        "odpoved": "vzor mladý"
      },
      {
        "otazka": "Urči vzor přídavného jména: měkký",
        "odpoved": "vzor mladý"
      },
      {
        "otazka": "Urči vzor přídavného jména: čistý",
        "odpoved": "vzor mladý"
      },
      {
        "otazka": "Urči vzor přídavného jména: špinavý",
        "odpoved": "vzor mladý"
      },
      {
        "otazka": "Urči vzor přídavného jména: veselý",
        "odpoved": "vzor mladý"
      },
      {
        "otazka": "Urči vzor přídavného jména: smutný",
        "odpoved": "vzor mladý"
      },
      {
        "otazka": "Urči vzor přídavného jména: chytrý",
        "odpoved": "vzor mladý"
      },
      {
        "otazka": "Urči vzor přídavného jména: jarní",
        "odpoved": "vzor jarní"
      },
      {
        "otazka": "Urči vzor přídavného jména: letní",
        "odpoved": "vzor jarní"
      },
      {
        "otazka": "Urči vzor přídavného jména: podzimní",
        "odpoved": "vzor jarní"
      },
      {
        "otazka": "Urči vzor přídavného jména: zimní",
        "odpoved": "vzor jarní"
      },
      {
        "otazka": "Urči vzor přídavného jména: ranní",
        "odpoved": "vzor jarní"
      },
      {
        "otazka": "Urči vzor přídavného jména: večerní",
        "odpoved": "vzor jarní"
      },
      {
        "otazka": "Urči vzor přídavného jména: domácí",
        "odpoved": "vzor jarní"
      },
      {
        "otazka": "Urči vzor přídavného jména: cizí",
        "odpoved": "vzor jarní"
      },
      {
        "otazka": "Urči vzor přídavného jména: vlastní",
        "odpoved": "vzor jarní"
      },
      {
        "otazka": "Urči vzor přídavného jména: hlavní",
        "odpoved": "vzor jarní"
      },
      {
        "otazka": "Urči vzor přídavného jména: poslední",
        "odpoved": "vzor jarní"
      },
      {
        "otazka": "Urči vzor přídavného jména: další",
        "odpoved": "vzor jarní"
      },
      {
        "otazka": "Urči vzor přídavného jména: horní",
        "odpoved": "vzor jarní"
      },
      {
        "otazka": "Urči vzor přídavného jména: dolní",
        "odpoved": "vzor jarní"
      },
      {
        "otazka": "Urči vzor přídavného jména: přední",
        "odpoved": "vzor jarní"
      },
      {
        "otazka": "Urči vzor přídavného jména: zadní",
        "odpoved": "vzor jarní"
      },
      {
        "otazka": "Urči vzor přídavného jména: vnitřní",
        "odpoved": "vzor jarní"
      },
      {
        "otazka": "Urči vzor přídavného jména: vnější",
        "odpoved": "vzor jarní"
      },
      {
        "otazka": "Urči vzor přídavného jména: noční",
        "odpoved": "vzor jarní"
      },
      {
        "otazka": "Urči vzor přídavného jména: denní",
        "odpoved": "vzor jarní"
      },
      {
        "otazka": "Urči vzor přídavného jména: týdenní",
        "odpoved": "vzor jarní"
      },
      {
        "otazka": "Urči vzor přídavného jména: měsíční",
        "odpoved": "vzor jarní"
      },
      {
        "otazka": "Urči vzor přídavného jména: roční",
        "odpoved": "vzor jarní"
      },
      {
        "otazka": "Urči vzor přídavného jména: školní",
        "odpoved": "vzor jarní"
      },
      {
        "otazka": "Urči vzor přídavného jména: obecní",
        "odpoved": "vzor jarní"
      },
      {
        "otazka": "Urči vzor přídavného jména: otcův",
        "odpoved": "vzor otcův"
      },
      {
        "otazka": "Urči vzor přídavného jména: bratrův",
        "odpoved": "vzor otcův"
      },
      {
        "otazka": "Urči vzor přídavného jména: dědův",
        "odpoved": "vzor otcův"
      },
      {
        "otazka": "Urči vzor přídavného jména: strýcův",
        "odpoved": "vzor otcův"
      },
      {
        "otazka": "Urči vzor přídavného jména: sousedův",
        "odpoved": "vzor otcův"
      },
      {
        "otazka": "Urči vzor přídavného jména: králův",
        "odpoved": "vzor otcův"
      },
      {
        "otazka": "Urči vzor přídavného jména: učitelův",
        "odpoved": "vzor otcův"
      },
      {
        "otazka": "Urči vzor přídavného jména: lékařův",
        "odpoved": "vzor otcův"
      },
      {
        "otazka": "Urči vzor přídavného jména: malířův",
        "odpoved": "vzor otcův"
      },
      {
        "otazka": "Urči vzor přídavného jména: kovářův",
        "odpoved": "vzor otcův"
      },
      {
        "otazka": "Urči vzor přídavného jména: ředitelův",
        "odpoved": "vzor otcův"
      },
      {
        "otazka": "Urči vzor přídavného jména: prezidentův",
        "odpoved": "vzor otcův"
      },
      {
        "otazka": "Urči vzor přídavného jména: kapitánův",
        "odpoved": "vzor otcův"
      },
      {
        "otazka": "Urči vzor přídavného jména: generálův",
        "odpoved": "vzor otcův"
      },
      {
        "otazka": "Urči vzor přídavného jména: kamarádův",
        "odpoved": "vzor otcův"
      },
      {
        "otazka": "Urči vzor přídavného jména: synův",
        "odpoved": "vzor otcův"
      },
      {
        "otazka": "Urči vzor přídavného jména: vnukův",
        "odpoved": "vzor otcův"
      },
      {
        "otazka": "Urči vzor přídavného jména: manželův",
        "odpoved": "vzor otcův"
      },
      {
        "otazka": "Urči vzor přídavného jména: přítelův",
        "odpoved": "vzor otcův"
      },
      {
        "otazka": "Urči vzor přídavného jména: spisovatelův",
        "odpoved": "vzor otcův"
      },
      {
        "otazka": "Urči vzor přídavného jména: pekařův",
        "odpoved": "vzor otcův"
      },
      {
        "otazka": "Urči vzor přídavného jména: řidičův",
        "odpoved": "vzor otcův"
      },
      {
        "otazka": "Urči vzor přídavného jména: hráčův",
        "odpoved": "vzor otcův"
      },
      {
        "otazka": "Urči vzor přídavného jména: lovcův",
        "odpoved": "vzor otcův"
      },
      {
        "otazka": "Urči vzor přídavného jména: soudcův",
        "odpoved": "vzor otcův"
      },
      {
        "otazka": "Urči vzor přídavného jména: matčin",
        "odpoved": "vzor matčin"
      },
      {
        "otazka": "Urči vzor přídavného jména: sestřin",
        "odpoved": "vzor matčin"
      },
      {
        "otazka": "Urči vzor přídavného jména: babiččin",
        "odpoved": "vzor matčin"
      },
      {
        "otazka": "Urči vzor přídavného jména: tetin",
        "odpoved": "vzor matčin"
      },
      {
        "otazka": "Urči vzor přídavného jména: sousedčin",
        "odpoved": "vzor matčin"
      },
      {
        "otazka": "Urči vzor přídavného jména: královnin",
        "odpoved": "vzor matčin"
      },
      {
        "otazka": "Urči vzor přídavného jména: učitelčin",
        "odpoved": "vzor matčin"
      },
      {
        "otazka": "Urči vzor přídavného jména: lékařčin",
        "odpoved": "vzor matčin"
      },
      {
        "otazka": "Urči vzor přídavného jména: malířčin",
        "odpoved": "vzor matčin"
      },
      {
        "otazka": "Urči vzor přídavného jména: kuchařčin",
        "odpoved": "vzor matčin"
      },
      {
        "otazka": "Urči vzor přídavného jména: ředitelčin",
        "odpoved": "vzor matčin"
      },
      {
        "otazka": "Urči vzor přídavného jména: prezidentčin",
        "odpoved": "vzor matčin"
      },
      {
        "otazka": "Urči vzor přídavného jména: kamarádčin",
        "odpoved": "vzor matčin"
      },
      {
        "otazka": "Urči vzor přídavného jména: dceřin",
        "odpoved": "vzor matčin"
      },
      {
        "otazka": "Urči vzor přídavného jména: vnuččin",
        "odpoved": "vzor matčin"
      },
      {
        "otazka": "Urči vzor přídavného jména: manželčin",
        "odpoved": "vzor matčin"
      },
      {
        "otazka": "Urči vzor přídavného jména: přítelkynin",
        "odpoved": "vzor matčin"
      },
      {
        "otazka": "Urči vzor přídavného jména: spisovatelčin",
        "odpoved": "vzor matčin"
      },
      {
        "otazka": "Urči vzor přídavného jména: pekařčin",
        "odpoved": "vzor matčin"
      },
      {
        "otazka": "Urči vzor přídavného jména: řidiččin",
        "odpoved": "vzor matčin"
      },
      {
        "otazka": "Urči vzor přídavného jména: hráččin",
        "odpoved": "vzor matčin"
      },
      {
        "otazka": "Urči vzor přídavného jména: lovkynin",
        "odpoved": "vzor matčin"
      },
      {
        "otazka": "Urči vzor přídavného jména: soudkynin",
        "odpoved": "vzor matčin"
      },
      {
        "otazka": "Urči vzor přídavného jména: princeznin",
        "odpoved": "vzor matčin"
      },
      {
        "otazka": "Urči vzor přídavného jména: sestřenčin",
        "odpoved": "vzor matčin"
      }
    ]
  },
  {
    "tema": "Český jazyk",
    "nazev": "Shoda přísudku s podmětem i/y",
    "zasobnik": [
      {
        "otazka": "Doplň i/y: Chlapci byl_.",
        "odpoved": "i (byli)"
      },
      {
        "otazka": "Doplň i/y: Učitelé byl_.",
        "odpoved": "i (byli)"
      },
      {
        "otazka": "Doplň i/y: Psi byl_.",
        "odpoved": "i (byli)"
      },
      {
        "otazka": "Doplň i/y: Koně byl_.",
        "odpoved": "i (byli)"
      },
      {
        "otazka": "Doplň i/y: Ptáci byl_.",
        "odpoved": "i (byli)"
      },
      {
        "otazka": "Doplň i/y: Studenti byl_.",
        "odpoved": "i (byli)"
      },
      {
        "otazka": "Doplň i/y: Kamarádi byl_.",
        "odpoved": "i (byli)"
      },
      {
        "otazka": "Doplň i/y: Bratři byl_.",
        "odpoved": "i (byli)"
      },
      {
        "otazka": "Doplň i/y: Sousedé byl_.",
        "odpoved": "i (byli)"
      },
      {
        "otazka": "Doplň i/y: Hráči byl_.",
        "odpoved": "i (byli)"
      },
      {
        "otazka": "Doplň i/y: Lékaři byl_.",
        "odpoved": "i (byli)"
      },
      {
        "otazka": "Doplň i/y: Dědečkové byl_.",
        "odpoved": "i (byli)"
      },
      {
        "otazka": "Doplň i/y: Králové byl_.",
        "odpoved": "i (byli)"
      },
      {
        "otazka": "Doplň i/y: Vlci byl_.",
        "odpoved": "i (byli)"
      },
      {
        "otazka": "Doplň i/y: Medvědi byl_.",
        "odpoved": "i (byli)"
      },
      {
        "otazka": "Doplň i/y: Zajíci byl_.",
        "odpoved": "i (byli)"
      },
      {
        "otazka": "Doplň i/y: Kohouti byl_.",
        "odpoved": "i (byli)"
      },
      {
        "otazka": "Doplň i/y: Holubi byl_.",
        "odpoved": "i (byli)"
      },
      {
        "otazka": "Doplň i/y: Lvi byl_.",
        "odpoved": "i (byli)"
      },
      {
        "otazka": "Doplň i/y: Býci byl_.",
        "odpoved": "i (byli)"
      },
      {
        "otazka": "Doplň i/y: Děti byl_.",
        "odpoved": "i (byli)"
      },
      {
        "otazka": "Doplň i/y: Lidé byl_.",
        "odpoved": "i (byli)"
      },
      {
        "otazka": "Doplň i/y: Rodiče byl_.",
        "odpoved": "i (byli)"
      },
      {
        "otazka": "Doplň i/y: Stromy byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Domy byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Vlaky byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Hrady byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Obrazy byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Stoly byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Mosty byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Lesy byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Zámky byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Kostely byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Obchody byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Sešity byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Úkoly byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Klíče byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Míče byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Pokoje byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Stroje byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Talíře byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Cíle byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Počítače byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Dny byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Dívky byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Ženy byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Kočky byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Knihy byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Školy byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Řeky byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Hory byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Louky byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Zahrady byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Ulice byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Židle byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Růže byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Písně byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Věže byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Lodě byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Noci byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Kosti byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Myši byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Postele byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Lahve byl_.",
        "odpoved": "y (byly)"
      },
      {
        "otazka": "Doplň i/y: Města byl_.",
        "odpoved": "a (byla)"
      },
      {
        "otazka": "Doplň i/y: Auta byl_.",
        "odpoved": "a (byla)"
      },
      {
        "otazka": "Doplň i/y: Kola byl_.",
        "odpoved": "a (byla)"
      },
      {
        "otazka": "Doplň i/y: Okna byl_.",
        "odpoved": "a (byla)"
      },
      {
        "otazka": "Doplň i/y: Jablka byl_.",
        "odpoved": "a (byla)"
      },
      {
        "otazka": "Doplň i/y: Divadla byl_.",
        "odpoved": "a (byla)"
      },
      {
        "otazka": "Doplň i/y: Kina byl_.",
        "odpoved": "a (byla)"
      },
      {
        "otazka": "Doplň i/y: Pole byl_.",
        "odpoved": "a (byla)"
      },
      {
        "otazka": "Doplň i/y: Srdce byl_.",
        "odpoved": "a (byla)"
      },
      {
        "otazka": "Doplň i/y: Vejce byl_.",
        "odpoved": "a (byla)"
      },
      {
        "otazka": "Doplň i/y: Kuřata byl_.",
        "odpoved": "a (byla)"
      },
      {
        "otazka": "Doplň i/y: Koťata byl_.",
        "odpoved": "a (byla)"
      },
      {
        "otazka": "Doplň i/y: Štěňata byl_.",
        "odpoved": "a (byla)"
      },
      {
        "otazka": "Doplň i/y: Zvířata byl_.",
        "odpoved": "a (byla)"
      },
      {
        "otazka": "Doplň i/y: Děvčata byl_.",
        "odpoved": "a (byla)"
      },
      {
        "otazka": "Doplň i/y: Chlapci zůstal_ doma.",
        "odpoved": "i (zůstali)"
      },
      {
        "otazka": "Doplň i/y: Učitelé zůstal_ doma.",
        "odpoved": "i (zůstali)"
      },
      {
        "otazka": "Doplň i/y: Psi zůstal_ doma.",
        "odpoved": "i (zůstali)"
      },
      {
        "otazka": "Doplň i/y: Koně zůstal_ doma.",
        "odpoved": "i (zůstali)"
      },
      {
        "otazka": "Doplň i/y: Ptáci zůstal_ doma.",
        "odpoved": "i (zůstali)"
      },
      {
        "otazka": "Doplň i/y: Studenti zůstal_ doma.",
        "odpoved": "i (zůstali)"
      },
      {
        "otazka": "Doplň i/y: Kamarádi zůstal_ doma.",
        "odpoved": "i (zůstali)"
      },
      {
        "otazka": "Doplň i/y: Bratři zůstal_ doma.",
        "odpoved": "i (zůstali)"
      },
      {
        "otazka": "Doplň i/y: Sousedé zůstal_ doma.",
        "odpoved": "i (zůstali)"
      },
      {
        "otazka": "Doplň i/y: Hráči zůstal_ doma.",
        "odpoved": "i (zůstali)"
      },
      {
        "otazka": "Doplň i/y: Lékaři zůstal_ doma.",
        "odpoved": "i (zůstali)"
      },
      {
        "otazka": "Doplň i/y: Dědečkové zůstal_ doma.",
        "odpoved": "i (zůstali)"
      },
      {
        "otazka": "Doplň i/y: Králové zůstal_ doma.",
        "odpoved": "i (zůstali)"
      },
      {
        "otazka": "Doplň i/y: Vlci zůstal_ doma.",
        "odpoved": "i (zůstali)"
      },
      {
        "otazka": "Doplň i/y: Medvědi zůstal_ doma.",
        "odpoved": "i (zůstali)"
      },
      {
        "otazka": "Doplň i/y: Zajíci zůstal_ doma.",
        "odpoved": "i (zůstali)"
      },
      {
        "otazka": "Doplň i/y: Kohouti zůstal_ doma.",
        "odpoved": "i (zůstali)"
      },
      {
        "otazka": "Doplň i/y: Holubi zůstal_ doma.",
        "odpoved": "i (zůstali)"
      },
      {
        "otazka": "Doplň i/y: Lvi zůstal_ doma.",
        "odpoved": "i (zůstali)"
      },
      {
        "otazka": "Doplň i/y: Býci zůstal_ doma.",
        "odpoved": "i (zůstali)"
      },
      {
        "otazka": "Doplň i/y: Děti zůstal_ doma.",
        "odpoved": "i (zůstali)"
      },
      {
        "otazka": "Doplň i/y: Lidé zůstal_ doma.",
        "odpoved": "i (zůstali)"
      },
      {
        "otazka": "Doplň i/y: Rodiče zůstal_ doma.",
        "odpoved": "i (zůstali)"
      },
      {
        "otazka": "Doplň i/y: Stromy zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Domy zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Vlaky zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Hrady zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Obrazy zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Stoly zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Mosty zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Lesy zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Zámky zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Kostely zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Obchody zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Sešity zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Úkoly zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Klíče zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Míče zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Pokoje zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Stroje zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Talíře zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Cíle zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Počítače zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Dny zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Dívky zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Ženy zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Kočky zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Knihy zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Školy zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Řeky zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Hory zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Louky zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Zahrady zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Ulice zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Židle zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Růže zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Písně zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Věže zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Lodě zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Noci zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Kosti zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Myši zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Postele zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Lahve zůstal_ doma.",
        "odpoved": "y (zůstaly)"
      },
      {
        "otazka": "Doplň i/y: Města zůstal_ doma.",
        "odpoved": "a (zůstala)"
      },
      {
        "otazka": "Doplň i/y: Auta zůstal_ doma.",
        "odpoved": "a (zůstala)"
      },
      {
        "otazka": "Doplň i/y: Kola zůstal_ doma.",
        "odpoved": "a (zůstala)"
      },
      {
        "otazka": "Doplň i/y: Okna zůstal_ doma.",
        "odpoved": "a (zůstala)"
      },
      {
        "otazka": "Doplň i/y: Jablka zůstal_ doma.",
        "odpoved": "a (zůstala)"
      },
      {
        "otazka": "Doplň i/y: Divadla zůstal_ doma.",
        "odpoved": "a (zůstala)"
      },
      {
        "otazka": "Doplň i/y: Kina zůstal_ doma.",
        "odpoved": "a (zůstala)"
      },
      {
        "otazka": "Doplň i/y: Pole zůstal_ doma.",
        "odpoved": "a (zůstala)"
      },
      {
        "otazka": "Doplň i/y: Srdce zůstal_ doma.",
        "odpoved": "a (zůstala)"
      },
      {
        "otazka": "Doplň i/y: Vejce zůstal_ doma.",
        "odpoved": "a (zůstala)"
      },
      {
        "otazka": "Doplň i/y: Kuřata zůstal_ doma.",
        "odpoved": "a (zůstala)"
      },
      {
        "otazka": "Doplň i/y: Koťata zůstal_ doma.",
        "odpoved": "a (zůstala)"
      },
      {
        "otazka": "Doplň i/y: Štěňata zůstal_ doma.",
        "odpoved": "a (zůstala)"
      },
      {
        "otazka": "Doplň i/y: Zvířata zůstal_ doma.",
        "odpoved": "a (zůstala)"
      },
      {
        "otazka": "Doplň i/y: Děvčata zůstal_ doma.",
        "odpoved": "a (zůstala)"
      },
      {
        "otazka": "Doplň i/y: Chlapci vypadal_ dobře.",
        "odpoved": "i (vypadali)"
      },
      {
        "otazka": "Doplň i/y: Učitelé vypadal_ dobře.",
        "odpoved": "i (vypadali)"
      },
      {
        "otazka": "Doplň i/y: Psi vypadal_ dobře.",
        "odpoved": "i (vypadali)"
      },
      {
        "otazka": "Doplň i/y: Koně vypadal_ dobře.",
        "odpoved": "i (vypadali)"
      },
      {
        "otazka": "Doplň i/y: Ptáci vypadal_ dobře.",
        "odpoved": "i (vypadali)"
      },
      {
        "otazka": "Doplň i/y: Studenti vypadal_ dobře.",
        "odpoved": "i (vypadali)"
      },
      {
        "otazka": "Doplň i/y: Kamarádi vypadal_ dobře.",
        "odpoved": "i (vypadali)"
      },
      {
        "otazka": "Doplň i/y: Bratři vypadal_ dobře.",
        "odpoved": "i (vypadali)"
      },
      {
        "otazka": "Doplň i/y: Sousedé vypadal_ dobře.",
        "odpoved": "i (vypadali)"
      },
      {
        "otazka": "Doplň i/y: Hráči vypadal_ dobře.",
        "odpoved": "i (vypadali)"
      },
      {
        "otazka": "Doplň i/y: Lékaři vypadal_ dobře.",
        "odpoved": "i (vypadali)"
      },
      {
        "otazka": "Doplň i/y: Dědečkové vypadal_ dobře.",
        "odpoved": "i (vypadali)"
      },
      {
        "otazka": "Doplň i/y: Králové vypadal_ dobře.",
        "odpoved": "i (vypadali)"
      },
      {
        "otazka": "Doplň i/y: Vlci vypadal_ dobře.",
        "odpoved": "i (vypadali)"
      },
      {
        "otazka": "Doplň i/y: Medvědi vypadal_ dobře.",
        "odpoved": "i (vypadali)"
      },
      {
        "otazka": "Doplň i/y: Zajíci vypadal_ dobře.",
        "odpoved": "i (vypadali)"
      },
      {
        "otazka": "Doplň i/y: Kohouti vypadal_ dobře.",
        "odpoved": "i (vypadali)"
      },
      {
        "otazka": "Doplň i/y: Holubi vypadal_ dobře.",
        "odpoved": "i (vypadali)"
      },
      {
        "otazka": "Doplň i/y: Lvi vypadal_ dobře.",
        "odpoved": "i (vypadali)"
      },
      {
        "otazka": "Doplň i/y: Býci vypadal_ dobře.",
        "odpoved": "i (vypadali)"
      },
      {
        "otazka": "Doplň i/y: Děti vypadal_ dobře.",
        "odpoved": "i (vypadali)"
      },
      {
        "otazka": "Doplň i/y: Lidé vypadal_ dobře.",
        "odpoved": "i (vypadali)"
      },
      {
        "otazka": "Doplň i/y: Rodiče vypadal_ dobře.",
        "odpoved": "i (vypadali)"
      },
      {
        "otazka": "Doplň i/y: Stromy vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Domy vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Vlaky vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Hrady vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Obrazy vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Stoly vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Mosty vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Lesy vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Zámky vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Kostely vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Obchody vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Sešity vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Úkoly vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Klíče vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Míče vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Pokoje vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Stroje vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Talíře vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Cíle vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Počítače vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Dny vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Dívky vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Ženy vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Kočky vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Knihy vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Školy vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Řeky vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Hory vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Louky vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Zahrady vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Ulice vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Židle vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Růže vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Písně vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Věže vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Lodě vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Noci vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Kosti vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Myši vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Postele vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Lahve vypadal_ dobře.",
        "odpoved": "y (vypadaly)"
      },
      {
        "otazka": "Doplň i/y: Města vypadal_ dobře.",
        "odpoved": "a (vypadala)"
      },
      {
        "otazka": "Doplň i/y: Auta vypadal_ dobře.",
        "odpoved": "a (vypadala)"
      },
      {
        "otazka": "Doplň i/y: Kola vypadal_ dobře.",
        "odpoved": "a (vypadala)"
      },
      {
        "otazka": "Doplň i/y: Okna vypadal_ dobře.",
        "odpoved": "a (vypadala)"
      },
      {
        "otazka": "Doplň i/y: Jablka vypadal_ dobře.",
        "odpoved": "a (vypadala)"
      },
      {
        "otazka": "Doplň i/y: Divadla vypadal_ dobře.",
        "odpoved": "a (vypadala)"
      },
      {
        "otazka": "Doplň i/y: Kina vypadal_ dobře.",
        "odpoved": "a (vypadala)"
      },
      {
        "otazka": "Doplň i/y: Pole vypadal_ dobře.",
        "odpoved": "a (vypadala)"
      },
      {
        "otazka": "Doplň i/y: Srdce vypadal_ dobře.",
        "odpoved": "a (vypadala)"
      },
      {
        "otazka": "Doplň i/y: Vejce vypadal_ dobře.",
        "odpoved": "a (vypadala)"
      },
      {
        "otazka": "Doplň i/y: Kuřata vypadal_ dobře.",
        "odpoved": "a (vypadala)"
      },
      {
        "otazka": "Doplň i/y: Koťata vypadal_ dobře.",
        "odpoved": "a (vypadala)"
      },
      {
        "otazka": "Doplň i/y: Štěňata vypadal_ dobře.",
        "odpoved": "a (vypadala)"
      },
      {
        "otazka": "Doplň i/y: Zvířata vypadal_ dobře.",
        "odpoved": "a (vypadala)"
      },
      {
        "otazka": "Doplň i/y: Děvčata vypadal_ dobře.",
        "odpoved": "a (vypadala)"
      },
      {
        "otazka": "Doplň i/y: Chlapci ležel_ na zemi.",
        "odpoved": "i (leželi)"
      },
      {
        "otazka": "Doplň i/y: Učitelé ležel_ na zemi.",
        "odpoved": "i (leželi)"
      },
      {
        "otazka": "Doplň i/y: Psi ležel_ na zemi.",
        "odpoved": "i (leželi)"
      },
      {
        "otazka": "Doplň i/y: Koně ležel_ na zemi.",
        "odpoved": "i (leželi)"
      },
      {
        "otazka": "Doplň i/y: Ptáci ležel_ na zemi.",
        "odpoved": "i (leželi)"
      },
      {
        "otazka": "Doplň i/y: Studenti ležel_ na zemi.",
        "odpoved": "i (leželi)"
      },
      {
        "otazka": "Doplň i/y: Kamarádi ležel_ na zemi.",
        "odpoved": "i (leželi)"
      },
      {
        "otazka": "Doplň i/y: Bratři ležel_ na zemi.",
        "odpoved": "i (leželi)"
      },
      {
        "otazka": "Doplň i/y: Sousedé ležel_ na zemi.",
        "odpoved": "i (leželi)"
      },
      {
        "otazka": "Doplň i/y: Hráči ležel_ na zemi.",
        "odpoved": "i (leželi)"
      },
      {
        "otazka": "Doplň i/y: Lékaři ležel_ na zemi.",
        "odpoved": "i (leželi)"
      },
      {
        "otazka": "Doplň i/y: Dědečkové ležel_ na zemi.",
        "odpoved": "i (leželi)"
      },
      {
        "otazka": "Doplň i/y: Králové ležel_ na zemi.",
        "odpoved": "i (leželi)"
      }
    ]
  },
  {
    "tema": "Český jazyk",
    "nazev": "Slovní druhy",
    "zasobnik": [
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **kniha**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Líbí se mi **pes**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **škola**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Líbí se mi **dům**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **strom**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Líbí se mi **auto**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **řeka**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Líbí se mi **hora**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **město**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Líbí se mi **dítě**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **učitel**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Líbí se mi **kočka**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **zahrada**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Líbí se mi **ulice**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **okno**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Líbí se mi **stůl**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **židle**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Líbí se mi **tužka**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **sešit**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Líbí se mi **míč**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **kolo**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Líbí se mi **vlak**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **les**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Líbí se mi **louka**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **pole**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Líbí se mi **moře**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **srdce**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Líbí se mi **ruka**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **hlava**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Líbí se mi **voda**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **chléb**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Líbí se mi **mléko**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **jablko**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Líbí se mi **hruška**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **květina**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Líbí se mi **pták**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **kůň**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Líbí se mi **ryba**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **slunce**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Líbí se mi **měsíc**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **hvězda**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Líbí se mi **oblak**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **déšť**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Líbí se mi **sníh**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **vítr**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Líbí se mi **oheň**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **země**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Líbí se mi **nebe**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **cesta**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Líbí se mi **most**.",
        "odpoved": "podstatné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **velký** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **malý** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **nový** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **starý** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **krásný** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **rychlý** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **pomalý** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **silný** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **slabý** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **vysoký** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **nízký** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **dlouhý** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **krátký** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **teplý** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **studený** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **tvrdý** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **měkký** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **čistý** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **veselý** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **smutný** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **chytrý** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **mladý** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **dobrý** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **špatný** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **špinavý** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **jarní** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **letní** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **zimní** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **ranní** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **večerní** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **domácí** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **cizí** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **vlastní** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **hlavní** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **horní** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **dolní** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **přední** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **zadní** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **noční** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **denní** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **školní** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **červený** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **modrý** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **zelený** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **žlutý** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **bílý** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **černý** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **kulatý** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **hranatý** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **sladký** dům.",
        "odpoved": "přídavné jméno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Já** jdu domů.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Ty** jsi můj kamarád.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **On** čte knihu.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Ona** zpívá hezky.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **My** hrajeme fotbal.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Vy** jdete ven?",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Oni** běží rychle.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **můj** sešit.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **tvůj** míč.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **jeho** kolo.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **její** kniha.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **náš** dům.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **váš** pes.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je **jejich** zahrada.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Kdo** to přišel?",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Co** to je?",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Který** den je dnes?",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Jaký** je ten film?",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Čí** je ta tužka?",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Někdo** zvoní u dveří.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Něco** se hýbe.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Nikdo** tu není.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Nic** nevidím.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Každý** to umí.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Všichni** přišli včas.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Sám** to nezvládne.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vidím **ho** každý den.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Dám **mu** knihu.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Jdu s **ním** ven.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mluvím o **ní**.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: To je pro **tebe**.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Přijdu k **vám**.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Tento** dům je nový.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Tato** kniha je moje.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Toto** auto je rychlé.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Tamten** strom je vysoký.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Nějaký** pán se ptá.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Žádný** problém tu není.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Všechen** čas utekl.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Sebe** se nebojím.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Umyl **se** rychle.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Dívám se na **sebe** do zrcadla.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Která** barva se ti líbí?",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Jaká** je odpověď?",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Čí** jsou ty boty?",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Někdo** mi volal.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Cokoli** si vyber.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Kdokoliv** může přijít.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Můj** bratr je starší.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Její** sestra zpívá.",
        "odpoved": "zájmeno"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **jeden** jablek.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **dva** jablek.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **tři** jablek.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **čtyři** jablek.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **pět** jablek.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **šest** jablek.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **sedm** jablek.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **osm** jablek.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **devět** jablek.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **deset** jablek.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **jedenáct** jablek.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **dvanáct** jablek.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **třináct** jablek.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **čtrnáct** jablek.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **patnáct** jablek.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **šestnáct** jablek.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **sedmnáct** jablek.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **osmnáct** jablek.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **devatenáct** jablek.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **dvacet** jablek.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **třicet** jablek.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **čtyřicet** jablek.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **padesát** jablek.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **šedesát** jablek.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **sedmdesát** jablek.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **osmdesát** jablek.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **devadesát** jablek.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **sto** jablek.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **tisíc** jablek.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Je to **první** den.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Je to **druhý** den.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Je to **třetí** den.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Je to **čtvrtý** den.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Je to **pátý** den.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Je to **šestý** den.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Je to **sedmý** den.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Je to **osmý** den.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Je to **devátý** den.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Je to **desátý** den.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **dvojí** boty.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **trojí** boty.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **čtvery** boty.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **několikerý** boty.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **mnoho** bot.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **málo** bot.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **několik** bot.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **tolik** bot.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **kolik** bot.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **pár** bot.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mám **oba** bratry.",
        "odpoved": "číslovka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **běží** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **čte** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **píše** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **kreslí** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **zpívá** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **hraje** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **skáče** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **plave** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **vaří** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **uklízí** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **pracuje** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **učí** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **dívá** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **poslouchá** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **mluví** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **chodí** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **jezdí** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **letí** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **sedí** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **stojí** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **leží** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **spí** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **jí** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **pije** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **smí** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **pláče** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **pomáhá** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **hledá** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **nachází** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **ztrácí** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **kupuje** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **prodává** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **otevírá** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **zavírá** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **začíná** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **končí** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **čeká** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **volá** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **posílá** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **dostává** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **bere** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **dává** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **vidí** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **slyší** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **cítí** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **myslí** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **ví** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **chce** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **může** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Děti **musí** venku.",
        "odpoved": "sloveso"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **rychle**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **pomalu**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **hezky**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **špatně**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **dobře**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **tiše**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **hlasitě**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **daleko**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **blízko**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **vysoko**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **nízko**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **doma**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **venku**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **uvnitř**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **ven**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **dovnitř**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **nahoru**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **dolů**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **včera**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **dnes**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **zítra**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **ráno**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **večer**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **nyní**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **potom**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **předtím**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **často**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **někdy**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **nikdy**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **vždy**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **už**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **ještě**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **také**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **velmi**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **málo**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **hodně**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **trochu**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **docela**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **úplně**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **skoro**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **právě**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **teď**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **brzy**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **pozdě**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **včas**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **najednou**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **společně**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **zvlášť**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **vzhůru**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **sem**.",
        "odpoved": "příslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Kniha leží **na** stole.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Jdu **do** školy.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Přijdu **z** práce.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Sedím **u** stolu.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Stojím **před** domem.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Auto je **za** domem.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Kočka je **pod** stolem.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Obraz visí **nad** stolem.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Jdu **k** babičce.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mluvím **o** knize.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Jedu **s** kamarádem.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Píšu **bez** chyby.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Dárek je **pro** tebe.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Čekám **od** rána.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Pracuju **do** večera.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Jdu **přes** most.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Sedím **mezi** kamarády.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Stojím **vedle** dveří.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Bydlím **blízko** školy.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Jdu **kolem** parku.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Kniha je **v** tašce.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Přijdu **po** obědě.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Vstanu **před** sedmou.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Jedu **na** kole.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Dívám se **z** okna.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Stojím **proti** větru.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Jdu **naproti** kamarádovi.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Sedím **naproti** tobě.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Auto jede **po** silnici.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Píšu **na** papír.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Jdu **za** roh.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Čekám **před** školou.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Bydlím **v** Praze.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Jedu **do** Brna.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Přijel **z** Ostravy.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Sedí **u** okna.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Stojí **za** dveřmi.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Leží **pod** dekou.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Visí **nad** postelí.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Jde **k** lékaři.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Mluví **o** filmu.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Hraje **s** míčem.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Jí **bez** příboru.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Květiny jsou **pro** maminku.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Pracuje **od** pondělí.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Učí se **do** noci.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Běží **přes** louku.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Sedí **mezi** stromy.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Stojí **vedle** auta.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Jde **kolem** řeky.",
        "odpoved": "předložka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Přišel Petr **a** Pavel.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Chceš čaj **nebo** kávu?",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Jsem unavený, **ale** jdu ven.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Zůstanu doma, **protože** prší.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Když** přijdeš, zavolej.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Jestli** bude hezky, půjdeme ven.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Učím se, **abych** uměl.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Přišel, **aby** pomohl.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Ačkoli** pršelo, šli jsme ven.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Přestože** byl unavený, pracoval.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Čekal jsem, **dokud** nepřišel.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Než** odejdeš, zavři dveře.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Jakmile** přijdu, zavolám.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Zatímco** vaříš, uklízím.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Nevím, **zda** přijde.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Řekl, **že** přijde.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Ptám se, **jestli** to víš.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Je to hezké, **i** když drahé.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Nepřišel, **ani** nezavolal.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Buď přijdeš, **nebo** zavoláš.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Je chytrý **i** hodný.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Přišel pozdě, **takže** jsme čekali.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Pršelo, **proto** jsme zůstali doma.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Protože** jsem nemocný, ležím.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Kdyby** svítilo slunce, šli bychom ven.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Abych** nezapomněl, píšu si to.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Dokud** žiju, budu se učit.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Než** začneš, přemýšlej.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Jak** se máš?",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Nevím, **jak** to udělat.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Řekni mi, **kdy** přijdeš.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Nevím, **kde** bydlí.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Ptám se, **proč** nepřišel.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Je to tak, **jak** říkáš.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Přišel Petr **i** Pavel.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Chci jablko **a** hrušku.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Je to malé, **ale** šikovné.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Zůstanu, **když** chceš.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Jestliže** prší, nechoď ven.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Učí se, **aby** uspěl.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Ač** byl malý, byl silný.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Čekej, **až** přijdu.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Sotva** přišel, odešel.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Zatímco** spíš, pracuju.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Neví, **zda** to stihne.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Slyšel jsem, **že** přijede.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Je unavený, **ale** šťastný.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Půjdu ven, **i** když prší.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Nepřišel **ani** Petr.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: Buď ticho, **nebo** odejdi.",
        "odpoved": "spojka"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Asi** přijde zítra.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Možná** to stihneme.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Snad** bude hezky.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Ať** žije král!",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Nechť** se tak stane.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Kéž** by pršelo.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Prý** je nemocný.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Vždyť** jsem to říkal.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Přece** to víš.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Jen** pojď dál.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Teprve** teď to chápu.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Už** je pozdě.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Ještě** chvíli počkej.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Dokonce** i on přišel.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Hlavně** nezapomeň.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Zejména** děti se radovaly.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Především** buď opatrný.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Rozhodně** přijdu.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Určitě** to zvládneš.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Sotva** to stihne.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Stěží** to unese.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Leda** by pršelo.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Nejspíš** přijde pozdě.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Pravděpodobně** ano.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Zřejmě** je unavený.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Patrně** to neví.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Údajně** je to pravda.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Prý** se stěhuje.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Však** uvidíš.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Tedy** pojďme.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Tak** tedy dobře.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **No** tak pojď.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Inu** co se dá dělat.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Nuže** začněme.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Copak** to nevíš?",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Že** by to byla pravda?",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Zdalipak** přijde?",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Bodejť** by ne.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Ba** i on přišel.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Ano**, přijdu.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Ne**, nepřijdu.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Ovšem** že ano.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Jistě** to zvládneš.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Samozřejmě** pomůžu.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Naopak** je to hezké.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Spíše** zůstanu doma.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Raději** půjdu pěšky.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Klidně** si sedni.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Prostě** to udělej.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Zkrátka** je to hotové.",
        "odpoved": "částice"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Au**, to bolí!",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Jé**, to je hezké!",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Hurá**, vyhráli jsme!",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Brr**, je zima.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Fuj**, to smrdí.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Mňam**, to je dobré.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Haf**, štěká pes.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Mňau**, mňouká kočka.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Bú**, bučí kráva.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Mé**, mečí koza.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Kikirikí**, kokrhá kohout.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Kvá**, kváká žába.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Cink**, zvoní zvonek.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Buch**, spadlo to.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Prásk**, prasklo to.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Šup**, a je tam.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Hop**, skočil přes plot.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Pst**, buď tiše.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Hej**, pojď sem!",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Ahoj**, jak se máš?",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Čau**, uvidíme se zítra.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Nashledanou**, děkuji.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Prosím**, posaďte se.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Děkuji** mnohokrát.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Promiňte**, spěchám.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Bé**, bečí ovce.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Íha**, hýká osel.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Vrú**, vrčí pes.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Píp**, pípá ptáče.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Krá**, kráká vrána.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Hú**, houká sova.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Bzum**, bzučí včela.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Tik tak**, tikají hodiny.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Ding dong**, zvoní zvon.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Tralala**, zpívá si.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Olé**, volali diváci.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Bravo**, tleskali všichni.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Fíha**, to je velké!",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Jejda**, to jsem nechtěl.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Ouha**, pozor!",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Hm**, přemýšlím.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Ehm**, promiňte.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Ach**, to je škoda.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Och**, to je krása.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Uf**, konečně hotovo.",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Juchů**, jedeme na výlet!",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Sláva**, podařilo se!",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Pozor**, auto jede!",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Stůj**, nehýbej se!",
        "odpoved": "citoslovce"
      },
      {
        "otazka": "Urči slovní druh zvýrazněného slova: **Pojď**, jdeme domů.",
        "odpoved": "citoslovce"
      }
    ]
  },
  {
    "tema": "Český jazyk",
    "nazev": "Vyjmenovaná slova",
    "zasobnik": [
      {
        "otazka": "Doplň i/í/y/ý: ab_ (spojka, např. ve větě „Přišel, … pomohl“)",
        "odpoved": "aby"
      },
      {
        "otazka": "Doplň i/í/y/ý: b_t (existovat)",
        "odpoved": "být"
      },
      {
        "otazka": "Doplň i/í/y/ý: cv_čit (sportovat nebo procvičovat učivo)",
        "odpoved": "cvičit"
      },
      {
        "otazka": "Doplň i/í/y/ý: dob_tek (hospodářská zvířata, např. krávy)",
        "odpoved": "dobytek"
      },
      {
        "otazka": "Doplň i/í/y/ý: ep_zoda (jeden díl seriálu)",
        "odpoved": "epizoda"
      },
      {
        "otazka": "Doplň i/í/y/ý: fialov_ (barva jako fialka)",
        "odpoved": "fialový"
      },
      {
        "otazka": "Doplň i/í/y/ý: gumov_ (vyrobený z gumy)",
        "odpoved": "gumový"
      },
      {
        "otazka": "Doplň i/í/y/ý: hl_na (zemina na zahradě)",
        "odpoved": "hlína"
      },
      {
        "otazka": "Doplň i/í/y/ý: chv_le (krátký čas)",
        "odpoved": "chvíle"
      },
      {
        "otazka": "Doplň i/í/y/ý: intel_gentní (chytrý)",
        "odpoved": "inteligentní"
      },
      {
        "otazka": "Doplň i/í/y/ý: jaz_k (mluvíme jím a ochutnáváme)",
        "odpoved": "jazyk"
      },
      {
        "otazka": "Doplň i/í/y/ý: kob_la (samice koně)",
        "odpoved": "kobyla"
      },
      {
        "otazka": "Doplň i/í/y/ý: l_pa (strom s voňavými květy)",
        "odpoved": "lípa"
      },
      {
        "otazka": "Doplň i/í/y/ý: m_č (kulatá hračka na sport)",
        "odpoved": "míč"
      },
      {
        "otazka": "Doplň i/í/y/ý: nádob_ (talíře a hrnce)",
        "odpoved": "nádobí"
      },
      {
        "otazka": "Doplň i/í/y/ý: op_ce (zvíře, které šplhá po stromech)",
        "odpoved": "opice"
      },
      {
        "otazka": "Doplň i/í/y/ý: p_seň (skladba ke zpívání)",
        "odpoved": "píseň"
      },
      {
        "otazka": "Doplň i/í/y/ý: ryb_z (drobné červené nebo černé plody)",
        "odpoved": "rybíz"
      },
      {
        "otazka": "Doplň i/í/y/ý: s_la (schopnost zvednout něco těžkého)",
        "odpoved": "síla"
      },
      {
        "otazka": "Doplň i/í/y/ý: tul_pán (jarní květina)",
        "odpoved": "tulipán"
      },
      {
        "otazka": "Doplň i/í/y/ý: ul_ce (cesta mezi domy ve městě)",
        "odpoved": "ulice"
      },
      {
        "otazka": "Doplň i/í/y/ý: v_tr (fouká a ohýbá stromy)",
        "odpoved": "vítr"
      },
      {
        "otazka": "Doplň i/í/y/ý: webov_ (týkající se webu)",
        "odpoved": "webový"
      },
      {
        "otazka": "Doplň i/í/y/ý: yps_lon (název písmena Y)",
        "odpoved": "ypsilon"
      },
      {
        "otazka": "Doplň i/í/y/ý: z_ma (nejchladnější roční období)",
        "odpoved": "zima"
      },
      {
        "otazka": "Doplň i/í/y/ý: žv_kačka (žvýká se, ale nepolyká)",
        "odpoved": "žvýkačka"
      },
      {
        "otazka": "Doplň i/í/y/ý: as_ (pravděpodobně; možná)",
        "odpoved": "asi"
      },
      {
        "otazka": "Doplň i/í/y/ý: b_t (místo, kde někdo bydlí)",
        "odpoved": "byt"
      },
      {
        "otazka": "Doplň i/í/y/ý: čip_ (malé elektronické součástky v počítači)",
        "odpoved": "čipy"
      },
      {
        "otazka": "Doplň i/í/y/ý: dv_řka (malé dveře)",
        "odpoved": "dvířka"
      },
      {
        "otazka": "Doplň i/í/y/ý: el_xír (kouzelný nápoj)",
        "odpoved": "elixír"
      },
      {
        "otazka": "Doplň i/í/y/ý: fyz_ka (věda zkoumající přírodu a pohyb)",
        "odpoved": "fyzika"
      },
      {
        "otazka": "Doplň i/í/y/ý: gólov_ (týkající se gólu)",
        "odpoved": "gólový"
      },
      {
        "otazka": "Doplň i/í/y/ý: hm_z (např. moucha, včela a mravenec)",
        "odpoved": "hmyz"
      },
      {
        "otazka": "Doplň i/í/y/ý: chvál_t (říkat, že je někdo nebo něco dobré)",
        "odpoved": "chválit"
      },
      {
        "otazka": "Doplň i/í/y/ý: insp_race (nápad, který někoho podnítí k tvorbě)",
        "odpoved": "inspirace"
      },
      {
        "otazka": "Doplň i/í/y/ý: jabl_čko (malé jablko)",
        "odpoved": "jablíčko"
      },
      {
        "otazka": "Doplň i/í/y/ý: kv_tko (malý květ)",
        "odpoved": "kvítko"
      },
      {
        "otazka": "Doplň i/í/y/ý: l_že (jezdí se na nich po sněhu)",
        "odpoved": "lyže"
      },
      {
        "otazka": "Doplň i/í/y/ý: m_š (malé zvíře s dlouhým ocasem)",
        "odpoved": "myš"
      },
      {
        "otazka": "Doplň i/í/y/ý: náb_tek (stůl, skříň a postel)",
        "odpoved": "nábytek"
      },
      {
        "otazka": "Doplň i/í/y/ý: ol_va (plod olivovníku)",
        "odpoved": "oliva"
      },
      {
        "otazka": "Doplň i/í/y/ý: p_tel (velký vak na brambory)",
        "odpoved": "pytel"
      },
      {
        "otazka": "Doplň i/í/y/ý: rychl_ (opak pomalého)",
        "odpoved": "rychlý"
      },
      {
        "otazka": "Doplň i/í/y/ý: s_r (výrobek z mléka)",
        "odpoved": "sýr"
      },
      {
        "otazka": "Doplň i/í/y/ý: telev_ze (přístroj na sledování pořadů)",
        "odpoved": "televize"
      },
      {
        "otazka": "Doplň i/í/y/ý: um_t (očistit vodou, např. ruce)",
        "odpoved": "umýt"
      },
      {
        "otazka": "Doplň i/í/y/ý: v_dra (zvíře žijící u řek)",
        "odpoved": "vydra"
      },
      {
        "otazka": "Doplň i/í/y/ý: westernov_ (jako ve filmu z Divokého západu)",
        "odpoved": "westernový"
      },
      {
        "otazka": "Doplň i/í/y/ý: yps_lon (písmeno, které píšeme např. ve slově myš)",
        "odpoved": "ypsilon"
      },
      {
        "otazka": "Doplň i/í/y/ý: z_tra (den po dnešku)",
        "odpoved": "zítra"
      },
      {
        "otazka": "Doplň i/í/y/ý: žaluz_e (zakrývá okno a reguluje světlo)",
        "odpoved": "žaluzie"
      },
      {
        "otazka": "Doplň i/í/y/ý: atomov_ (týkající se atomu)",
        "odpoved": "atomový"
      },
      {
        "otazka": "Doplň i/í/y/ý: b_lina (léčivá rostlina)",
        "odpoved": "bylina"
      },
      {
        "otazka": "Doplň i/í/y/ý: citl_vý (jemný; snadno se ho něco dotkne)",
        "odpoved": "citlivý"
      },
      {
        "otazka": "Doplň i/í/y/ý: dospěl_ (člověk, který už není dítě)",
        "odpoved": "dospělý"
      },
      {
        "otazka": "Doplň i/í/y/ý: ep_demie (rychlé šíření nemoci)",
        "odpoved": "epidemie"
      },
      {
        "otazka": "Doplň i/í/y/ý: fantaz_e (představivost)",
        "odpoved": "fantazie"
      },
      {
        "otazka": "Doplň i/í/y/ý: gazel_ (patřící gazele)",
        "odpoved": "gazelí"
      },
      {
        "otazka": "Doplň i/í/y/ý: hb_tý (rychlý a obratný)",
        "odpoved": "hbitý"
      },
      {
        "otazka": "Doplň i/í/y/ý: chl_vek (malý chlév pro zvířata)",
        "odpoved": "chlívek"
      },
      {
        "otazka": "Doplň i/í/y/ý: iniciál_ (počáteční písmena jména)",
        "odpoved": "iniciály"
      },
      {
        "otazka": "Doplň i/í/y/ý: jev_ště (místo v divadle, kde hrají herci)",
        "odpoved": "jeviště"
      },
      {
        "otazka": "Doplň i/í/y/ý: kop_to (tvrdé zakončení nohy koně)",
        "odpoved": "kopyto"
      },
      {
        "otazka": "Doplň i/í/y/ý: l_ška (rezavé zvíře s huňatým ocasem)",
        "odpoved": "liška"
      },
      {
        "otazka": "Doplň i/í/y/ý: m_dlo (používá se při mytí rukou)",
        "odpoved": "mýdlo"
      },
      {
        "otazka": "Doplň i/í/y/ý: netop_r (létající savec, aktivní hlavně v noci)",
        "odpoved": "netopýr"
      },
      {
        "otazka": "Doplň i/í/y/ý: ob_vatel (člověk, který někde bydlí)",
        "odpoved": "obyvatel"
      },
      {
        "otazka": "Doplň i/í/y/ý: p_l (žlutý prášek z květů, který přenášejí včely)",
        "odpoved": "pyl"
      },
      {
        "otazka": "Doplň i/í/y/ý: rozb_tý (poškozený rozbitím)",
        "odpoved": "rozbitý"
      },
      {
        "otazka": "Doplň i/í/y/ý: s_n (chlapec svých rodičů)",
        "odpoved": "syn"
      },
      {
        "otazka": "Doplň i/í/y/ý: tělocv_k (školní předmět se sportem)",
        "odpoved": "tělocvik"
      },
      {
        "otazka": "Doplň i/í/y/ý: ub_tování (místo, kde se na cestách přespává)",
        "odpoved": "ubytování"
      },
      {
        "otazka": "Doplň i/í/y/ý: v_soký (opak nízkého)",
        "odpoved": "vysoký"
      },
      {
        "otazka": "Doplň i/í/y/ý: wattov_ (týkající se wattu, jednotky výkonu)",
        "odpoved": "wattový"
      },
      {
        "otazka": "Doplň i/í/y/ý: yps_lon (název písmena, které je ve slově „syn“)",
        "odpoved": "ypsilon"
      },
      {
        "otazka": "Doplň i/í/y/ý: zv_ře (např. pes, kočka nebo kůň)",
        "odpoved": "zvíře"
      },
      {
        "otazka": "Doplň i/í/y/ý: životop_s (text o životě člověka)",
        "odpoved": "životopis"
      },
      {
        "otazka": "Doplň i/í/y/ý: az_l (útočiště pro člověka v nebezpečí)",
        "odpoved": "azyl"
      },
      {
        "otazka": "Doplň i/í/y/ý: b_strý (chytrý a pohotový)",
        "odpoved": "bystrý"
      },
      {
        "otazka": "Doplň i/í/y/ý: civ_lní (nevojenský; obyčejný)",
        "odpoved": "civilní"
      },
      {
        "otazka": "Doplň i/í/y/ý: dřív_ (dřevo na topení)",
        "odpoved": "dříví"
      },
      {
        "otazka": "Doplň i/í/y/ý: ekonom_cký (týkající se hospodářství a peněz)",
        "odpoved": "ekonomický"
      },
      {
        "otazka": "Doplň i/í/y/ý: fyz_k (vědec zkoumající přírodu a pohyb)",
        "odpoved": "fyzik"
      },
      {
        "otazka": "Doplň i/í/y/ý: gymnáz_um (střední škola)",
        "odpoved": "gymnázium"
      },
      {
        "otazka": "Doplň i/í/y/ý: hlem_žď (šnek s ulitou)",
        "odpoved": "hlemýžď"
      },
      {
        "otazka": "Doplň i/í/y/ý: chm_ří (jemné peříčko nebo chloupky)",
        "odpoved": "chmýří"
      },
      {
        "otazka": "Doplň i/í/y/ý: im_tovat (napodobovat)",
        "odpoved": "imitovat"
      },
      {
        "otazka": "Doplň i/í/y/ý: jel_kož (protože)",
        "odpoved": "jelikož"
      },
      {
        "otazka": "Doplň i/í/y/ý: klop_tat (zakopávat při chůzi)",
        "odpoved": "klopýtat"
      },
      {
        "otazka": "Doplň i/í/y/ý: l_ko (vláknitá část pod kůrou stromu)",
        "odpoved": "lýko"
      },
      {
        "otazka": "Doplň i/í/y/ý: m_slet (přemýšlet)",
        "odpoved": "myslet"
      },
      {
        "otazka": "Doplň i/í/y/ý: naz_vat se (jmenovat se)",
        "odpoved": "nazývat se"
      },
      {
        "otazka": "Doplň i/í/y/ý: ob_čej (zvyk)",
        "odpoved": "obyčej"
      },
      {
        "otazka": "Doplň i/í/y/ý: p_cha (přílišná hrdost)",
        "odpoved": "pýcha"
      },
      {
        "otazka": "Doplň i/í/y/ý: rostl_na (např. květina, keř nebo strom)",
        "odpoved": "rostlina"
      },
      {
        "otazka": "Doplň i/í/y/ý: sl_šet (vnímat ušima)",
        "odpoved": "slyšet"
      },
      {
        "otazka": "Doplň i/í/y/ý: trampol_na (pružná plocha na skákání)",
        "odpoved": "trampolína"
      },
      {
        "otazka": "Doplň i/í/y/ý: us_chat (stávat se suchým)",
        "odpoved": "usychat"
      },
      {
        "otazka": "Doplň i/í/y/ý: v_r (velká sova s „oušky“)",
        "odpoved": "výr"
      },
      {
        "otazka": "Doplň i/í/y/ý: wrestl_ng (zápasnický sport)",
        "odpoved": "wrestling"
      },
      {
        "otazka": "Doplň i/í/y/ý: xyl_tol (sladidlo, např. v některých žvýkačkách)",
        "odpoved": "xylitol"
      },
      {
        "otazka": "Doplň i/í/y/ý: yps_lon (řecké písmeno pro hlásku y)",
        "odpoved": "ypsilon"
      },
      {
        "otazka": "Doplň i/í/y/ý: zb_tek (to, co zbude)",
        "odpoved": "zbytek"
      },
      {
        "otazka": "Doplň i/í/y/ý: žv_kat (rozmělňovat potravu v ústech)",
        "odpoved": "žvýkat"
      }
    ]
  },
  {
    "tema": "Angličtina",
    "nazev": "Humorná slova",
    "zasobnik": [
      {
        "otazka": "Zelené ovoce s velkou peckou uprostřed. Anglicky zní jako zaklínadlo na A.",
        "odpoved": "avocado (avokádo)"
      },
      {
        "otazka": "Žluté ovoce, které loupou opice i děti. Anglicky se to říká dvakrát stejně vesele.",
        "odpoved": "banana (banán)"
      },
      {
        "otazka": "Malý dortíček v papírovém košíčku s krémem navrchu. Anglicky je to hrníček a dort v jednom.",
        "odpoved": "cupcake (muffin/dortíček)"
      },
      {
        "otazka": "Kulatá kobliha s dírou uprostřed a polevou navrchu. Anglicky zní jako do-nut.",
        "odpoved": "donut (kobliha)"
      },
      {
        "otazka": "Největší zvíře na souši s chobotem a velkýma ušima. Anglicky zní jako slon v cirkuse.",
        "odpoved": "elephant (slon)"
      },
      {
        "otazka": "Růžový pták, co stojí na jedné noze ve vodě. Anglicky zní jako tanec flamenco.",
        "odpoved": "flamingo (plameňák)"
      },
      {
        "otazka": "Tiché chichotání, když tě něco moc rozesměje. Anglicky to zní přesně jako chichotání.",
        "odpoved": "giggle (chichotat se)"
      },
      {
        "otazka": "Houska s masem, sýrem a zeleninou, co se sotva vejde do pusy. Anglicky zní jako město Hamburk.",
        "odpoved": "hamburger (hamburger)"
      },
      {
        "otazka": "Žlutá dobrota z mléka na pizzu i do sendviče. Anglicky začíná na ch a zní jako úsměv na fotce.",
        "odpoved": "cheese (sýr)"
      },
      {
        "otazka": "Studená sladká dobrota v kornoutu, co v létě kape. Anglicky je to ledový krém.",
        "odpoved": "ice cream (zmrzlina)"
      },
      {
        "otazka": "Průhledné mořské zvířátko jako deštník, co umí žahnout. Anglicky je to želé-ryba.",
        "odpoved": "jellyfish (medúza)"
      },
      {
        "otazka": "Australské zvíře, co skáče na velkých nohách a nosí mládě v kapse. Anglicky zní jako klokan s K.",
        "odpoved": "kangaroo (klokan)"
      },
      {
        "otazka": "Zvíře s dlouhým krkem z hor, co někdy plive. Anglicky se píše se dvěma L a zní jako lama.",
        "odpoved": "llama (lama)"
      },
      {
        "otazka": "Zvíře, co skáče po stromech a miluje banány. Anglicky zní jako opičí chechtání.",
        "odpoved": "monkey (opice)"
      },
      {
        "otazka": "Dlouhá tenká nudle v polévce, co se namotává na vidličku. Anglicky zní jako nudle, co se vlní.",
        "odpoved": "noodle (nudle)"
      },
      {
        "otazka": "Mořské zvíře s osmi chapadly a přísavkami. Anglicky zní jako osm nohou v jednom slově.",
        "odpoved": "octopus (chobotnice)"
      },
      {
        "otazka": "Kyselá okurka ve sklenici, co křupe mezi zuby. Anglicky zní jako okurka, co se směje.",
        "odpoved": "pickle (kyselá okurka)"
      },
      {
        "otazka": "Zvuk, který dělá kachna. Anglicky začíná na Q a zní přesně jako kvák.",
        "odpoved": "quack (kvák)"
      },
      {
        "otazka": "Barevný oblouk na obloze po dešti. Anglicky je to dešťový luk.",
        "odpoved": "rainbow (duha)"
      },
      {
        "otazka": "Dlouhé tenké těstoviny s rajčatovou omáčkou. Anglicky zní skoro jako česky.",
        "odpoved": "spaghetti (špagety)"
      },
      {
        "otazka": "Zvíře s krunýřem, co chodí pomalu a žije dlouho. Anglicky zní jako želva v závodě.",
        "odpoved": "turtle (želva)"
      },
      {
        "otazka": "Kouzelný kůň s jedním rohem na čele a duhovou hřívou. Anglicky zní jako jednorožec z pohádky.",
        "odpoved": "unicorn (jednorožec)"
      },
      {
        "otazka": "Pohádkový pán s tesáky, co se bojí česneku a slunce. Anglicky zní skoro jako česky.",
        "odpoved": "vampire (upír)"
      },
      {
        "otazka": "Kolébat se ze strany na stranu jako želé na talíři. Anglicky to zní přesně jako kolébání.",
        "odpoved": "wobble (kolébat se)"
      },
      {
        "otazka": "Hudební nástroj z barevných dřívek, na které se ťuká paličkami. Anglicky začíná na X, ale čte se jako Z.",
        "odpoved": "xylophone (xylofon)"
      },
      {
        "otazka": "Bílý kyselý mléčný výrobek, třeba s jahodami. Anglicky zní skoro jako česky, jen s Y.",
        "odpoved": "yogurt (jogurt)"
      },
      {
        "otazka": "Černobíle pruhované zvíře podobné koni. Anglicky zní skoro jako česky.",
        "odpoved": "zebra (zebra)"
      },
      {
        "otazka": "Velký zubatý plaz z amerických bažin. Jeho anglické jméno hrčí jako dlouhý vlak.",
        "odpoved": "alligator (aligátor)"
      },
      {
        "otazka": "Kulatá průhledná kulička z mýdla, která praskne, když se jí dotkneš. Anglicky zní jako bublání.",
        "odpoved": "bubble (bublina)"
      },
      {
        "otazka": "Dlouhá zelená zelenina do salátu. Anglicky zní jako zaklínadlo, které se těžko vyslovuje.",
        "odpoved": "cucumber (okurka)"
      },
      {
        "otazka": "Chytrý mořský savec, co skáče nad hladinou a píská. Anglicky zní skoro jako česky.",
        "odpoved": "dolphin (delfín)"
      },
      {
        "otazka": "Fialová zelenina ve tvaru hrušky. Anglicky je to vajíčko a rostlina v jednom slově.",
        "odpoved": "eggplant (lilek)"
      },
      {
        "otazka": "Zelené zvířátko, co skáče a kváká u rybníka. Anglicky zní jako jedno krátké kváknutí.",
        "odpoved": "frog (žába)"
      },
      {
        "otazka": "Nejvyšší zvíře s dlouhým krkem a skvrnami. Anglicky zní jako žirafa s G na začátku.",
        "odpoved": "giraffe (žirafa)"
      },
      {
        "otazka": "Malé zvířátko s bodlinami, co se stočí do klubíčka. Anglicky je to prasátko z živého plotu.",
        "odpoved": "hedgehog (ježek)"
      },
      {
        "otazka": "Pták, co snáší vajíčka a kdáká na dvoře. Anglicky začíná na ch a zní vesele.",
        "odpoved": "chicken (kuře/slepice)"
      },
      {
        "otazka": "Domeček ze sněhových kostek, kde bydlí Eskymáci. Anglicky zní jako iglú s o navíc.",
        "odpoved": "igloo (iglú)"
      },
      {
        "otazka": "Sladký nápoj z ovoce v krabičce s brčkem. Anglicky zní jako džus bez D.",
        "odpoved": "juice (džus)"
      },
      {
        "otazka": "Šedé australské zvířátko, co objímá strom a jí listy. Anglicky zní skoro jako česky.",
        "odpoved": "koala (koala)"
      },
      {
        "otazka": "Žluté kyselé ovoce do čaje, po kterém se šklebíš. Anglicky zní jako citron s L.",
        "odpoved": "lemon (citron)"
      },
      {
        "otazka": "Houba z lesa, co roste po dešti a sbírá se do košíku. Anglicky zní jako měkký polštářek.",
        "odpoved": "mushroom (houba)"
      },
      {
        "otazka": "Část obličeje, kterou čicháš a někdy kýcháš. Anglicky zní jako nos s dlouhým o.",
        "odpoved": "nose (nos)"
      },
      {
        "otazka": "Oranžové kulaté ovoce, co se loupe a voní. Anglicky znamená i oranžovou barvu.",
        "odpoved": "orange (pomeranč)"
      },
      {
        "otazka": "Černobílý pták, co nelétá, ale plave a klouže po ledu. Anglicky zní skoro jako česky.",
        "odpoved": "penguin (tučňák)"
      },
      {
        "otazka": "Paní s korunou, co vládne království. Anglicky začíná na Q a zní vznešeně.",
        "odpoved": "queen (královna)"
      },
      {
        "otazka": "Dlouhoušaté zvíře, co skáče a jí mrkev. Anglicky zní jako králík, co poskakuje.",
        "odpoved": "rabbit (králík)"
      },
      {
        "otazka": "Zrzavé zvíře s huňatým ocasem, co sbírá oříšky. Anglicky jeho jméno šustí jako ocas.",
        "odpoved": "squirrel (veverka)"
      },
      {
        "otazka": "Červené kulaté ovoce do salátu, i když si myslíš, že je to zelenina. Anglicky zní skoro jako česky.",
        "odpoved": "tomato (rajče)"
      },
      {
        "otazka": "Věc, co roztáhneš nad hlavou, když prší. Anglicky zní jako deštník, co se otevírá.",
        "odpoved": "umbrella (deštník)"
      },
      {
        "otazka": "Hora, co chrlí lávu a kouř. Anglicky zní jako sopka, co bublá.",
        "odpoved": "volcano (sopka)"
      },
      {
        "otazka": "Velký zelený meloun s červenou dužinou a černými semínky. Anglicky je to vodní meloun.",
        "odpoved": "watermelon (meloun)"
      },
      {
        "otazka": "Fotka kostí, kterou ti udělá doktor, když si zlomíš ruku. Anglicky začíná na X.",
        "odpoved": "x-ray (rentgen)"
      },
      {
        "otazka": "Barva slunce, banánu a citronu. Anglicky zní jako žlutá, co svítí.",
        "odpoved": "yellow (žlutá)"
      },
      {
        "otazka": "Strašidelná postava z filmu, co chodí pomalu a vrčí. Anglicky zní skoro jako česky.",
        "odpoved": "zombie (zombie)"
      },
      {
        "otazka": "Zvíře v brnění, které se umí stočit do kuličky. Anglicky zní skoro jako malá armáda.",
        "odpoved": "armadillo (pásovec)"
      },
      {
        "otazka": "Velká chlupatá včela, co bzučí mezi květy. Anglicky její jméno přímo bzučí a poskakuje.",
        "odpoved": "bumblebee (čmelák)"
      },
      {
        "otazka": "Zubatý plaz s dlouhým čenichem, příbuzný aligátora. Anglicky zní skoro jako česky, jen s C na začátku.",
        "odpoved": "crocodile (krokodýl)"
      },
      {
        "otazka": "Obrovské pravěké zvíře, které už nežije, ale v muzeu má kostru. Anglicky zní jako česky s D.",
        "odpoved": "dinosaur (dinosaurus)"
      },
      {
        "otazka": "Dlouhý růžový červ, co žije v hlíně a pomáhá zahradě. Anglicky je to zemní červ.",
        "odpoved": "earthworm (žížala)"
      },
      {
        "otazka": "Dlouhé smažené bramborové tyčinky k hamburgeru. Anglicky jsou to francouzské smažené.",
        "odpoved": "french fries (hranolky)"
      },
      {
        "otazka": "Velká silná opice, co si buší do hrudi. Anglicky zní skoro jako česky.",
        "odpoved": "gorilla (gorila)"
      },
      {
        "otazka": "Obrovské zvíře z afrických řek s velkou tlamou. Jeho dlouhé anglické jméno je jazykolam.",
        "odpoved": "hippopotamus (hroch)"
      },
      {
        "otazka": "Sladká hnědá dobrota z kakaa, co se rozpouští na jazyku. Anglicky začíná na ch.",
        "odpoved": "chocolate (čokoláda)"
      },
      {
        "otazka": "Malý brouček se šesti nohama, třeba mravenec nebo moucha. Anglicky zní skoro jako česky.",
        "odpoved": "insect (hmyz)"
      },
      {
        "otazka": "Hustý prales plný opic, hadů a lián. Anglicky zní skoro jako česky.",
        "odpoved": "jungle (džungle)"
      },
      {
        "otazka": "Malé hnědé chlupaté ovoce se zelenou dužinou, nebo pták z Nového Zélandu. Anglicky stejně.",
        "odpoved": "kiwi (kiwi)"
      },
      {
        "otazka": "Sladké lízátko na tyčince. Anglicky jeho jméno poskakuje jako lízátko na jazyku.",
        "odpoved": "lollipop (lízátko)"
      },
      {
        "otazka": "Bílá měkká sladkost, co se opéká nad ohněm. Anglicky zní jako bažinný květ.",
        "odpoved": "marshmallow (marshmallow)"
      },
      {
        "otazka": "Tvrdý plod v skořápce, co louská veverka. Anglicky zní jako jedno krátké křupnutí.",
        "odpoved": "nut (ořech)"
      },
      {
        "otazka": "Zelenina, při jejímž krájení pláčeš. Anglicky zní jako cibule, co tě rozpláče.",
        "odpoved": "onion (cibule)"
      },
      {
        "otazka": "Měkká placatá dobrota s javorovým sirupem na snídani. Anglicky je to dort z pánve.",
        "odpoved": "pancake (palačinka)"
      },
      {
        "otazka": "Hra s otázkami a odpověďmi, jako tahle. Anglicky začíná na Q.",
        "odpoved": "quiz (kvíz)"
      },
      {
        "otazka": "Kovový pomocník s tlačítky, co mluví pípavě. Anglicky zní skoro jako česky.",
        "odpoved": "robot (robot)"
      },
      {
        "otazka": "Dva plátky chleba a mezi nimi sýr, šunka a zelenina. Anglicky zní skoro jako česky.",
        "odpoved": "sandwich (sendvič)"
      },
      {
        "otazka": "Kartáček, kterým si ráno a večer čistíš zuby. Anglicky je to zubní kartáč.",
        "odpoved": "toothbrush (kartáček na zuby)"
      },
      {
        "otazka": "Spodní prádlo, o kterém se mluví potichu a směje se nahlas. Anglicky jsou to spodní kalhoty.",
        "odpoved": "underpants (spodky)"
      },
      {
        "otazka": "Mrkev, okurka, paprika a další zdravé dobroty ze zahrady. Anglicky je to jedno dlouhé slovo.",
        "odpoved": "vegetable (zelenina)"
      },
      {
        "otazka": "Mřížkovaná sladká placička se šlehačkou. Anglicky zní jako vafle s W.",
        "odpoved": "waffle (vafle)"
      },
      {
        "otazka": "Zkrácený anglický název pro Vánoce, co se píše na přáníčka. Začíná na X.",
        "odpoved": "Xmas (Vánoce)"
      },
      {
        "otazka": "Hračka na provázku, co jezdí dolů a nahoru. Anglicky se říká dvakrát stejně.",
        "odpoved": "yo-yo (jojo)"
      },
      {
        "otazka": "Místo, kde žijí lvi, sloni a opice a chodí se tam na výlet. Anglicky zní jako zoo.",
        "odpoved": "zoo (zoo)"
      },
      {
        "otazka": "Malé oranžové ovoce, menší sestřička broskve. Anglicky začíná na A a zní sladce.",
        "odpoved": "apricot (meruňka)"
      },
      {
        "otazka": "Zelená zelenina, co vypadá jako malý stromek. Anglicky zní jako jméno italského kuchaře.",
        "odpoved": "broccoli (brokolice)"
      },
      {
        "otazka": "Velký hnědý ořech s bílým mlékem uvnitř, roste na palmě. Anglicky zní jako kokos s o navíc.",
        "odpoved": "coconut (kokos)"
      },
      {
        "otazka": "Létající pohádkové zvíře, co chrlí oheň. Anglicky zní jako dráček z pohádky.",
        "odpoved": "dragon (drak)"
      },
      {
        "otazka": "Místo, kde se ohýbá ruka, když chceš ukázat svaly. Anglicky zní jako loket, co se směje.",
        "odpoved": "elbow (loket)"
      },
      {
        "otazka": "Boty, co plácají o patu při chůzi a nosí se k moři. Anglicky jejich jméno plácá dvakrát.",
        "odpoved": "flip-flops (žabky)"
      },
      {
        "otazka": "Bílý pálivý poklad do polévky, po kterém ti voní dech. Anglicky zní jako česnek pro upíry.",
        "odpoved": "garlic (česnek)"
      },
      {
        "otazka": "Sladká zlatá dobrota od včel do čaje. Anglicky zní jako medové pohlazení.",
        "odpoved": "honey (med)"
      },
      {
        "otazka": "Malá pruhovaná veverka s nafouknutými tvářemi plnými oříšků. Anglicky začíná na ch.",
        "odpoved": "chipmunk (čipmank)"
      },
      {
        "otazka": "Kus země uprostřed moře, kde roste palma. Anglicky zní jako ostrov z pirátské mapy.",
        "odpoved": "island (ostrov)"
      },
      {
        "otazka": "Sladká ovocná marmeláda na chleba. Anglicky zní jako jedno krátké mlasknutí.",
        "odpoved": "jam (džem)"
      },
      {
        "otazka": "Červená rajčatová omáčka na hranolky. Anglicky zní skoro jako česky, jen s K.",
        "odpoved": "ketchup (kečup)"
      },
      {
        "otazka": "Červený brouček s černými tečkami pro štěstí. Anglicky je to dámský brouček.",
        "odpoved": "ladybug (beruška)"
      },
      {
        "otazka": "Chlupy nad horním rtem, co nosí někteří pánové i kočky. Anglicky zní jako myší ocásek.",
        "odpoved": "moustache (knír)"
      },
      {
        "otazka": "Mořský jednorožec s dlouhým rohem na hlavě. Anglicky zní jako kouzelná velryba.",
        "odpoved": "narwhal (narval)"
      },
      {
        "otazka": "Největší pták, co neumí létat, ale rychle běhá a schovává hlavu. Anglicky zní jako pštros s O.",
        "odpoved": "ostrich (pštros)"
      },
      {
        "otazka": "Velké tropické ovoce s korunou z listů. Anglicky je to borovicové jablko.",
        "odpoved": "pineapple (ananas)"
      },
      {
        "otazka": "Malý kulatý ptáček, co snáší malinká vajíčka. Anglicky začíná na Q a zní roztomile.",
        "odpoved": "quail (křepelka)"
      },
      {
        "otazka": "Červené sladké ovoce z keře, menší než jahoda. Anglicky zní jako malina s R.",
        "odpoved": "raspberry (malina)"
      },
      {
        "otazka": "Postava ze sněhu s mrkví místo nosu. Anglicky je to sněhový muž.",
        "odpoved": "snowman (sněhulák)"
      },
      {
        "otazka": "Velká pruhovaná kočka z džungle. Anglicky zní jako tygr s T.",
        "odpoved": "tiger (tygr)"
      },
      {
        "otazka": "Malá kytara se čtyřmi strunami z Havaje. Anglicky zní jako veselá písnička.",
        "odpoved": "ukulele (ukulele)"
      },
      {
        "otazka": "Hudební nástroj se strunami a smyčcem, menší než violoncello. Anglicky zní jako housle s V.",
        "odpoved": "violin (housle)"
      },
      {
        "otazka": "Vrtět se a kroutit, když nemůžeš vydržet v klidu. Anglicky to zní jako vrtění.",
        "odpoved": "wiggle (vrtět se)"
      },
      {
        "otazka": "Vzácný plyn, co svítí v některých lampách. Anglicky začíná na X a zní jako z vesmíru.",
        "odpoved": "xenon (xenon)"
      },
      {
        "otazka": "Velké chlupaté zvíře z hor s rohy, příbuzné krávy. Anglicky zní jako jedno krátké zabučení.",
        "odpoved": "yak (jak)"
      },
      {
        "otazka": "Cikcak čára, co se láme sem a tam jako blesk. Anglicky zní jako cikcak se Z.",
        "odpoved": "zigzag (cikcak)"
      },
      {
        "otazka": "Člověk, který létá raketou do vesmíru. Anglicky zní skoro jako česky, jen začíná na A.",
        "odpoved": "astronaut (astronaut)"
      },
      {
        "otazka": "Nafukovací kulatá věc na provázku, co uletí do nebe. Anglicky zní jako balón s dvojitým L.",
        "odpoved": "balloon (balónek)"
      },
      {
        "otazka": "Kovboj z divokého západu s kloboukem a lasem. Anglicky je to kluk od krav.",
        "odpoved": "cowboy (kovboj)"
      },
      {
        "otazka": "Měkká kulatá dobrota k omáčce nebo s ovocem uvnitř. Anglicky zní jako malý knedlíček, co poskakuje.",
        "odpoved": "dumpling (knedlík)"
      },
      {
        "otazka": "Chlupatý oblouček nad okem. Anglicky je to oko a oblouček v jednom slově.",
        "odpoved": "eyebrow (obočí)"
      },
      {
        "otazka": "Malý brouček, co v noci svítí jako létající lampička. Anglicky je to ohnivá muška.",
        "odpoved": "firefly (světluška)"
      },
      {
        "otazka": "Velký bílý pták, co kejhá a někdy honí lidi po dvoře. Anglicky zní jako husa s dlouhým krkem.",
        "odpoved": "goose (husa)"
      },
      {
        "otazka": "Párek v rohlíku s kečupem, co se jí na pouti. Anglicky je to horký pes, ale pes to není.",
        "odpoved": "hot dog (párek v rohlíku)"
      },
      {
        "otazka": "Malé červené ovoce na stopce, co se věší za ucho jako náušnice. Anglicky začíná na ch.",
        "odpoved": "cherry (třešeň)"
      },
      {
        "otazka": "Velký zelený ještěr, co se vyhřívá na slunci. Anglicky zní jako leguán bez L.",
        "odpoved": "iguana (leguán)"
      },
      {
        "otazka": "Velká kočka se skvrnami z amerického pralesa. Anglicky zní skoro jako česky.",
        "odpoved": "jaguar (jaguár)"
      },
      {
        "otazka": "Bojové umění z Japonska s pásky a údery. Anglicky zní stejně jako česky.",
        "odpoved": "karate (karate)"
      },
      {
        "otazka": "Velký mořský rak s klepety. Anglicky zní jako humr v restauraci.",
        "odpoved": "lobster (humr)"
      },
      {
        "otazka": "Malý kulatý koláček, třeba s borůvkami. Anglicky zní jako muffin s dvojitým F.",
        "odpoved": "muffin (muffin)"
      },
      {
        "otazka": "Malý smažený kousek kuřete, co se namáčí do omáčky. Anglicky zní jako malý nugát, ale slaný.",
        "odpoved": "nugget (kuřecí nugget)"
      },
      {
        "otazka": "Noční pták s velkýma očima, co houká. Anglicky zní jako jedno houknutí.",
        "odpoved": "owl (sova)"
      },
      {
        "otazka": "Bílé nadýchané kuličky z kukuřice do kina. Anglicky je to pukající kukuřice.",
        "odpoved": "popcorn (popcorn)"
      },
      {
        "otazka": "Věta, na kterou čekáš odpověď, třeba tahle. Anglicky začíná na Q a je dlouhá.",
        "odpoved": "question (otázka)"
      },
      {
        "otazka": "Zvíře s maskou přes oči, co v noci hledá jídlo. Anglicky zní jako mýval zlodějíček.",
        "odpoved": "raccoon (mýval)"
      },
      {
        "otazka": "Dlouhá masová dobrota, co se opéká na ohni. Anglicky zní jako párek, co prská.",
        "odpoved": "sausage (párek/klobása)"
      },
      {
        "otazka": "Když tě někdo lechtá a ty se směješ a kroutíš. Anglicky to zní jako lechtání.",
        "odpoved": "tickle (lechtat)"
      },
      {
        "otazka": "Stejnokroj, třeba pro policisty nebo kuchaře. Anglicky zní skoro jako česky.",
        "odpoved": "uniform (uniforma)"
      },
      {
        "otazka": "Sladká vůně a chuť do zmrzliny, z dlouhého černého lusku. Anglicky zní skoro jako česky.",
        "odpoved": "vanilla (vanilka)"
      },
      {
        "otazka": "Velké mořské zvíře s kly a knírem, co žije na ledu. Anglicky zní jako mrož s W.",
        "odpoved": "walrus (mrož)"
      },
      {
        "otazka": "Slovo, které řekneš, když ti něco moc chutná. Anglicky zní jako mňam mňam.",
        "odpoved": "yummy (mňam)"
      },
      {
        "otazka": "Zapínání na bundě, co se táhne nahoru a dolů. Anglicky zní jako zip, co sviští.",
        "odpoved": "zipper (zip)"
      }
    ]
  },
  {
    "tema": "Angličtina",
    "nazev": "Nepravidelná slovesa",
    "zasobnik": [
      {
        "otazka": "Minulý čas od arise (vzniknout)?",
        "odpoved": "arose"
      },
      {
        "otazka": "Minulý čas od begin (začít)?",
        "odpoved": "began"
      },
      {
        "otazka": "Minulý čas od come (přijít)?",
        "odpoved": "came"
      },
      {
        "otazka": "Minulý čas od do (dělat)?",
        "odpoved": "did"
      },
      {
        "otazka": "Minulý čas od eat (jíst)?",
        "odpoved": "ate"
      },
      {
        "otazka": "Minulý čas od fly (létat)?",
        "odpoved": "flew"
      },
      {
        "otazka": "Minulý čas od go (jít)?",
        "odpoved": "went"
      },
      {
        "otazka": "Minulý čas od have (mít)?",
        "odpoved": "had"
      },
      {
        "otazka": "Minulý čas od know (vědět, znát)?",
        "odpoved": "knew"
      },
      {
        "otazka": "Minulý čas od leave (odejít, opustit)?",
        "odpoved": "left"
      },
      {
        "otazka": "Minulý čas od make (vyrobit, udělat)?",
        "odpoved": "made"
      },
      {
        "otazka": "Minulý čas od overcome (překonat)?",
        "odpoved": "overcame"
      },
      {
        "otazka": "Minulý čas od pay (platit)?",
        "odpoved": "paid"
      },
      {
        "otazka": "Minulý čas od run (běžet)?",
        "odpoved": "ran"
      },
      {
        "otazka": "Minulý čas od see (vidět)?",
        "odpoved": "saw"
      },
      {
        "otazka": "Minulý čas od take (vzít)?",
        "odpoved": "took"
      },
      {
        "otazka": "Minulý čas od understand (rozumět)?",
        "odpoved": "understood"
      },
      {
        "otazka": "Minulý čas od write (psát)?",
        "odpoved": "wrote"
      },
      {
        "otazka": "Minulý čas od awake (probudit se)?",
        "odpoved": "awoke"
      },
      {
        "otazka": "Past participle (3. tvar) od break (rozbít)?",
        "odpoved": "broken"
      },
      {
        "otazka": "Minulý čas od choose (vybrat)?",
        "odpoved": "chose"
      },
      {
        "otazka": "Past participle (3. tvar) od drink (pít)?",
        "odpoved": "drunk"
      },
      {
        "otazka": "Past participle (3. tvar) od eat (jíst)?",
        "odpoved": "eaten"
      },
      {
        "otazka": "Minulý čas od forget (zapomenout)?",
        "odpoved": "forgot"
      },
      {
        "otazka": "Past participle (3. tvar) od give (dát)?",
        "odpoved": "given"
      },
      {
        "otazka": "Minulý čas od hear (slyšet)?",
        "odpoved": "heard"
      },
      {
        "otazka": "Minulý čas od keep (držet, uchovat)?",
        "odpoved": "kept"
      },
      {
        "otazka": "Minulý čas od lose (ztratit)?",
        "odpoved": "lost"
      },
      {
        "otazka": "Minulý čas od meet (potkat se)?",
        "odpoved": "met"
      },
      {
        "otazka": "Minulý čas od overtake (předjet, předhonit)?",
        "odpoved": "overtook"
      },
      {
        "otazka": "Minulý čas od put (položit, dát)?",
        "odpoved": "put"
      },
      {
        "otazka": "Minulý čas od ride (jet na kole nebo na koni)?",
        "odpoved": "rode"
      },
      {
        "otazka": "Minulý čas od sing (zpívat)?",
        "odpoved": "sang"
      },
      {
        "otazka": "Minulý čas od teach (učit)?",
        "odpoved": "taught"
      },
      {
        "otazka": "Minulý čas od undo (zrušit, vrátit zpět)?",
        "odpoved": "undid"
      },
      {
        "otazka": "Minulý čas od win (vyhrát)?",
        "odpoved": "won"
      },
      {
        "otazka": "Past participle (3. tvar) od arise (vzniknout)?",
        "odpoved": "arisen"
      },
      {
        "otazka": "Minulý čas od buy (koupit)?",
        "odpoved": "bought"
      },
      {
        "otazka": "Minulý čas od catch (chytit)?",
        "odpoved": "caught"
      },
      {
        "otazka": "Minulý čas od draw (kreslit)?",
        "odpoved": "drew"
      },
      {
        "otazka": "Past participle (3. tvar) od fall (spadnout)?",
        "odpoved": "fallen"
      },
      {
        "otazka": "Minulý čas od get (dostat)?",
        "odpoved": "got"
      },
      {
        "otazka": "Past participle (3. tvar) od hide (schovat)?",
        "odpoved": "hidden"
      },
      {
        "otazka": "Past participle (3. tvar) od know (vědět, znát)?",
        "odpoved": "known"
      },
      {
        "otazka": "Minulý čas od lie (ležet)?",
        "odpoved": "lay"
      },
      {
        "otazka": "Minulý čas od mean (znamenat)?",
        "odpoved": "meant"
      },
      {
        "otazka": "Past participle (3. tvar) od overcome (překonat)?",
        "odpoved": "overcome"
      },
      {
        "otazka": "Past participle (3. tvar) od put (položit, dát)?",
        "odpoved": "put"
      },
      {
        "otazka": "Minulý čas od ring (zvonit)?",
        "odpoved": "rang"
      },
      {
        "otazka": "Past participle (3. tvar) od speak (mluvit)?",
        "odpoved": "spoken"
      },
      {
        "otazka": "Minulý čas od think (myslet)?",
        "odpoved": "thought"
      },
      {
        "otazka": "Past participle (3. tvar) od undo (zrušit, vrátit zpět)?",
        "odpoved": "undone"
      },
      {
        "otazka": "Minulý čas od wear (nosit na sobě)?",
        "odpoved": "wore"
      },
      {
        "otazka": "Past participle (3. tvar) od awake (probudit se)?",
        "odpoved": "awoken"
      },
      {
        "otazka": "Minulý čas od bring (přinést)?",
        "odpoved": "brought"
      },
      {
        "otazka": "Minulý čas od cut (řezat, stříhat)?",
        "odpoved": "cut"
      },
      {
        "otazka": "Minulý čas od drive (řídit auto)?",
        "odpoved": "drove"
      },
      {
        "otazka": "Minulý čas od find (najít)?",
        "odpoved": "found"
      },
      {
        "otazka": "Minulý čas od grow (růst)?",
        "odpoved": "grew"
      },
      {
        "otazka": "Minulý čas od hold (držet)?",
        "odpoved": "held"
      },
      {
        "otazka": "Past participle (3. tvar) od keep (držet, uchovat)?",
        "odpoved": "kept"
      },
      {
        "otazka": "Minulý čas od lend (půjčit)?",
        "odpoved": "lent"
      },
      {
        "otazka": "Minulý čas od mistake (splést se)?",
        "odpoved": "mistook"
      },
      {
        "otazka": "Past participle (3. tvar) od overtake (předjet, předhonit)?",
        "odpoved": "overtaken"
      },
      {
        "otazka": "Past participle (3. tvar) od pay (platit)?",
        "odpoved": "paid"
      },
      {
        "otazka": "Minulý čas od rise (vstát, stoupnout)?",
        "odpoved": "rose"
      },
      {
        "otazka": "Minulý čas od swim (plavat)?",
        "odpoved": "swam"
      },
      {
        "otazka": "Past participle (3. tvar) od throw (hodit)?",
        "odpoved": "thrown"
      },
      {
        "otazka": "Minulý čas od undergo (podstoupit)?",
        "odpoved": "underwent"
      },
      {
        "otazka": "Minulý čas od wake (probudit)?",
        "odpoved": "woke"
      }
    ]
  },
  {
    "tema": "Angličtina",
    "nazev": "Food and drinks",
    "zasobnik": [
      {
        "otazka": "Jak se anglicky řekne „jablko“?",
        "odpoved": "apple"
      },
      {
        "otazka": "Jak se anglicky řekne „banán“?",
        "odpoved": "banana"
      },
      {
        "otazka": "Jak se anglicky řekne „pomeranč“?",
        "odpoved": "orange"
      },
      {
        "otazka": "Jak se anglicky řekne „hruška“?",
        "odpoved": "pear"
      },
      {
        "otazka": "Jak se anglicky řekne „jahoda“?",
        "odpoved": "strawberry"
      },
      {
        "otazka": "Jak se anglicky řekne „malina“?",
        "odpoved": "raspberry"
      },
      {
        "otazka": "Jak se anglicky řekne „borůvka“?",
        "odpoved": "blueberry"
      },
      {
        "otazka": "Jak se anglicky řekne „hrozny“?",
        "odpoved": "grapes"
      },
      {
        "otazka": "Jak se anglicky řekne „citron“?",
        "odpoved": "lemon"
      },
      {
        "otazka": "Jak se anglicky řekne „meloun“?",
        "odpoved": "watermelon"
      },
      {
        "otazka": "Jak se anglicky řekne „ananas“?",
        "odpoved": "pineapple"
      },
      {
        "otazka": "Jak se anglicky řekne „broskev“?",
        "odpoved": "peach"
      },
      {
        "otazka": "Jak se anglicky řekne „švestka“?",
        "odpoved": "plum"
      },
      {
        "otazka": "Jak se anglicky řekne „třešeň“?",
        "odpoved": "cherry"
      },
      {
        "otazka": "Jak se anglicky řekne „zelenina“?",
        "odpoved": "vegetables"
      },
      {
        "otazka": "Jak se anglicky řekne „mrkev“?",
        "odpoved": "carrot"
      },
      {
        "otazka": "Jak se anglicky řekne „brambor“?",
        "odpoved": "potato"
      },
      {
        "otazka": "Jak se anglicky řekne „rajče“?",
        "odpoved": "tomato"
      },
      {
        "otazka": "Jak se anglicky řekne „okurka“?",
        "odpoved": "cucumber"
      },
      {
        "otazka": "Jak se anglicky řekne „cibule“?",
        "odpoved": "onion"
      },
      {
        "otazka": "Jak se anglicky řekne „česnek“?",
        "odpoved": "garlic"
      },
      {
        "otazka": "Jak se anglicky řekne „paprika“?",
        "odpoved": "pepper"
      },
      {
        "otazka": "Jak se anglicky řekne „salát“?",
        "odpoved": "lettuce"
      },
      {
        "otazka": "Jak se anglicky řekne „zelí“?",
        "odpoved": "cabbage"
      },
      {
        "otazka": "Jak se anglicky řekne „květák“?",
        "odpoved": "cauliflower"
      },
      {
        "otazka": "Jak se anglicky řekne „brokolice“?",
        "odpoved": "broccoli"
      },
      {
        "otazka": "Jak se anglicky řekne „hrách“?",
        "odpoved": "peas"
      },
      {
        "otazka": "Jak se anglicky řekne „fazole“?",
        "odpoved": "beans"
      },
      {
        "otazka": "Jak se anglicky řekne „kukuřice“?",
        "odpoved": "corn"
      },
      {
        "otazka": "Jak se anglicky řekne „houba“?",
        "odpoved": "mushroom"
      },
      {
        "otazka": "Jak se anglicky řekne „chléb“?",
        "odpoved": "bread"
      },
      {
        "otazka": "Jak se anglicky řekne „rohlík“?",
        "odpoved": "roll"
      },
      {
        "otazka": "Jak se anglicky řekne „máslo“?",
        "odpoved": "butter"
      },
      {
        "otazka": "Jak se anglicky řekne „sýr“?",
        "odpoved": "cheese"
      },
      {
        "otazka": "Jak se anglicky řekne „mléko“?",
        "odpoved": "milk"
      },
      {
        "otazka": "Jak se anglicky řekne „vejce“?",
        "odpoved": "egg"
      },
      {
        "otazka": "Jak se anglicky řekne „jogurt“?",
        "odpoved": "yoghurt"
      },
      {
        "otazka": "Jak se anglicky řekne „smetana“?",
        "odpoved": "cream"
      },
      {
        "otazka": "Jak se anglicky řekne „cukr“?",
        "odpoved": "sugar"
      },
      {
        "otazka": "Jak se anglicky řekne „sůl“?",
        "odpoved": "salt"
      },
      {
        "otazka": "Jak se anglicky řekne „med“?",
        "odpoved": "honey"
      },
      {
        "otazka": "Jak se anglicky řekne „mouka“?",
        "odpoved": "flour"
      },
      {
        "otazka": "Jak se anglicky řekne „rýže“?",
        "odpoved": "rice"
      },
      {
        "otazka": "Jak se anglicky řekne „těstoviny“?",
        "odpoved": "pasta"
      },
      {
        "otazka": "Jak se anglicky řekne „polévka“?",
        "odpoved": "soup"
      },
      {
        "otazka": "Jak se anglicky řekne „maso“?",
        "odpoved": "meat"
      },
      {
        "otazka": "Jak se anglicky řekne „kuře“?",
        "odpoved": "chicken"
      },
      {
        "otazka": "Jak se anglicky řekne „hovězí“?",
        "odpoved": "beef"
      },
      {
        "otazka": "Jak se anglicky řekne „vepřové“?",
        "odpoved": "pork"
      },
      {
        "otazka": "Jak se anglicky řekne „ryba“?",
        "odpoved": "fish"
      },
      {
        "otazka": "Jak se anglicky řekne „šunka“?",
        "odpoved": "ham"
      },
      {
        "otazka": "Jak se anglicky řekne „klobása“?",
        "odpoved": "sausage"
      },
      {
        "otazka": "Jak se anglicky řekne „slanina“?",
        "odpoved": "bacon"
      },
      {
        "otazka": "Jak se anglicky řekne „pizza“?",
        "odpoved": "pizza"
      },
      {
        "otazka": "Jak se anglicky řekne „hamburger“?",
        "odpoved": "burger"
      },
      {
        "otazka": "Jak se anglicky řekne „hranolky“?",
        "odpoved": "fries"
      },
      {
        "otazka": "Jak se anglicky řekne „snídaně“?",
        "odpoved": "breakfast"
      },
      {
        "otazka": "Jak se anglicky řekne „oběd“?",
        "odpoved": "lunch"
      },
      {
        "otazka": "Jak se anglicky řekne „večeře“?",
        "odpoved": "dinner"
      },
      {
        "otazka": "Jak se anglicky řekne „dezert“?",
        "odpoved": "dessert"
      },
      {
        "otazka": "Jak se anglicky řekne „dort“?",
        "odpoved": "cake"
      },
      {
        "otazka": "Jak se anglicky řekne „sušenka“?",
        "odpoved": "biscuit"
      },
      {
        "otazka": "Jak se anglicky řekne „čokoláda“?",
        "odpoved": "chocolate"
      },
      {
        "otazka": "Jak se anglicky řekne „zmrzlina“?",
        "odpoved": "ice cream"
      },
      {
        "otazka": "Jak se anglicky řekne „bonbon“?",
        "odpoved": "sweet"
      },
      {
        "otazka": "Jak se anglicky řekne „voda“?",
        "odpoved": "water"
      },
      {
        "otazka": "Jak se anglicky řekne „čaj“?",
        "odpoved": "tea"
      },
      {
        "otazka": "Jak se anglicky řekne „káva“?",
        "odpoved": "coffee"
      },
      {
        "otazka": "Jak se anglicky řekne „džus“?",
        "odpoved": "juice"
      },
      {
        "otazka": "Jak se anglicky řekne „limonáda“?",
        "odpoved": "lemonade"
      },
      {
        "otazka": "Jak se anglicky řekne „pivo“?",
        "odpoved": "beer"
      },
      {
        "otazka": "Jak se anglicky řekne „víno“?",
        "odpoved": "wine"
      },
      {
        "otazka": "Jak se anglicky řekne „kakao“?",
        "odpoved": "cocoa"
      },
      {
        "otazka": "Jak se anglicky řekne „talíř“?",
        "odpoved": "plate"
      },
      {
        "otazka": "Jak se anglicky řekne „sklenice“?",
        "odpoved": "glass"
      },
      {
        "otazka": "Jak se anglicky řekne „hrnek“?",
        "odpoved": "mug"
      },
      {
        "otazka": "Jak se anglicky řekne „vidlička“?",
        "odpoved": "fork"
      },
      {
        "otazka": "Jak se anglicky řekne „nůž“?",
        "odpoved": "knife"
      },
      {
        "otazka": "Jak se anglicky řekne „lžíce“?",
        "odpoved": "spoon"
      },
      {
        "otazka": "Jak se anglicky řekne „miska“?",
        "odpoved": "bowl"
      },
      {
        "otazka": "Jak se anglicky řekne „hrnec“?",
        "odpoved": "pot"
      },
      {
        "otazka": "Jak se anglicky řekne „pánev“?",
        "odpoved": "pan"
      },
      {
        "otazka": "Jak se anglicky řekne „trouba“?",
        "odpoved": "oven"
      },
      {
        "otazka": "Jak se anglicky řekne „lednice“?",
        "odpoved": "fridge"
      },
      {
        "otazka": "Jak se anglicky řekne „kuchyň“?",
        "odpoved": "kitchen"
      },
      {
        "otazka": "Jak se anglicky řekne „restaurace“?",
        "odpoved": "restaurant"
      },
      {
        "otazka": "Jak se anglicky řekne „jídelní lístek“?",
        "odpoved": "menu"
      },
      {
        "otazka": "Jak se anglicky řekne „číšník“?",
        "odpoved": "waiter"
      },
      {
        "otazka": "Jak se anglicky řekne „účet“?",
        "odpoved": "bill"
      },
      {
        "otazka": "Jak se anglicky řekne „hladový“?",
        "odpoved": "hungry"
      },
      {
        "otazka": "Jak se anglicky řekne „žíznivý“?",
        "odpoved": "thirsty"
      },
      {
        "otazka": "Jak se anglicky řekne „chutný“?",
        "odpoved": "delicious"
      },
      {
        "otazka": "Jak se anglicky řekne „sladký“?",
        "odpoved": "sweet"
      },
      {
        "otazka": "Jak se anglicky řekne „kyselý“?",
        "odpoved": "sour"
      },
      {
        "otazka": "Jak se anglicky řekne „hořký“?",
        "odpoved": "bitter"
      },
      {
        "otazka": "Jak se anglicky řekne „slaný“?",
        "odpoved": "salty"
      },
      {
        "otazka": "Jak se anglicky řekne „pálivý“?",
        "odpoved": "spicy"
      },
      {
        "otazka": "Jak se anglicky řekne „čerstvý“?",
        "odpoved": "fresh"
      },
      {
        "otazka": "Jak se anglicky řekne „vařený“?",
        "odpoved": "cooked"
      },
      {
        "otazka": "Jak se anglicky řekne „syrový“?",
        "odpoved": "raw"
      },
      {
        "otazka": "Jak se anglicky řekne „pečený“?",
        "odpoved": "baked"
      },
      {
        "otazka": "Jak se anglicky řekne „smažený“?",
        "odpoved": "fried"
      },
      {
        "otazka": "Jak se anglicky řekne „grilovaný“?",
        "odpoved": "grilled"
      },
      {
        "otazka": "Jak se anglicky řekne „ovoce“?",
        "odpoved": "fruit"
      },
      {
        "otazka": "Jak se anglicky řekne „ořech“?",
        "odpoved": "nut"
      },
      {
        "otazka": "Jak se anglicky řekne „arašídy“?",
        "odpoved": "peanuts"
      },
      {
        "otazka": "Jak se anglicky řekne „džem“?",
        "odpoved": "jam"
      },
      {
        "otazka": "Jak se anglicky řekne „kečup“?",
        "odpoved": "ketchup"
      },
      {
        "otazka": "Jak se anglicky řekne „hořčice“?",
        "odpoved": "mustard"
      },
      {
        "otazka": "Jak se anglicky řekne „omáčka“?",
        "odpoved": "sauce"
      },
      {
        "otazka": "Jak se anglicky řekne „salám“?",
        "odpoved": "salami"
      },
      {
        "otazka": "Jak se anglicky řekne „tvaroh“?",
        "odpoved": "curd"
      },
      {
        "otazka": "Jak se anglicky řekne „kyselé zelí“?",
        "odpoved": "sauerkraut"
      },
      {
        "otazka": "Jak se anglicky řekne „knedlík“?",
        "odpoved": "dumpling"
      },
      {
        "otazka": "Jak se anglicky řekne „svíčková“?",
        "odpoved": "svickova"
      },
      {
        "otazka": "Jak se anglicky řekne „guláš“?",
        "odpoved": "goulash"
      },
      {
        "otazka": "Jak se anglicky řekne „palačinka“?",
        "odpoved": "pancake"
      },
      {
        "otazka": "Jak se anglicky řekne „lívance“?",
        "odpoved": "pancakes"
      },
      {
        "otazka": "Jak se anglicky řekne „vafle“?",
        "odpoved": "waffle"
      },
      {
        "otazka": "Jak se anglicky řekne „toast“?",
        "odpoved": "toast"
      },
      {
        "otazka": "Jak se anglicky řekne „sendvič“?",
        "odpoved": "sandwich"
      },
      {
        "otazka": "Jak se anglicky řekne „popcorn“?",
        "odpoved": "popcorn"
      },
      {
        "otazka": "Jak se anglicky řekne „chipsy“?",
        "odpoved": "crisps"
      },
      {
        "otazka": "Jak se anglicky řekne „žvýkačka“?",
        "odpoved": "chewing gum"
      }
    ]
  },
  {
    "tema": "Angličtina",
    "nazev": "Travel",
    "zasobnik": [
      {
        "otazka": "Jak se anglicky řekne „cesta“?",
        "odpoved": "journey"
      },
      {
        "otazka": "Jak se anglicky řekne „výlet“?",
        "odpoved": "trip"
      },
      {
        "otazka": "Jak se anglicky řekne „dovolená“?",
        "odpoved": "holiday"
      },
      {
        "otazka": "Jak se anglicky řekne „letenka“?",
        "odpoved": "flight ticket"
      },
      {
        "otazka": "Jak se anglicky řekne „letadlo“?",
        "odpoved": "plane"
      },
      {
        "otazka": "Jak se anglicky řekne „letiště“?",
        "odpoved": "airport"
      },
      {
        "otazka": "Jak se anglicky řekne „vlak“?",
        "odpoved": "train"
      },
      {
        "otazka": "Jak se anglicky řekne „nádraží“?",
        "odpoved": "station"
      },
      {
        "otazka": "Jak se anglicky řekne „autobus“?",
        "odpoved": "bus"
      },
      {
        "otazka": "Jak se anglicky řekne „zastávka“?",
        "odpoved": "bus stop"
      },
      {
        "otazka": "Jak se anglicky řekne „auto“?",
        "odpoved": "car"
      },
      {
        "otazka": "Jak se anglicky řekne „kolo“?",
        "odpoved": "bicycle"
      },
      {
        "otazka": "Jak se anglicky řekne „motorka“?",
        "odpoved": "motorbike"
      },
      {
        "otazka": "Jak se anglicky řekne „loď“?",
        "odpoved": "ship"
      },
      {
        "otazka": "Jak se anglicky řekne „člun“?",
        "odpoved": "boat"
      },
      {
        "otazka": "Jak se anglicky řekne „metro“?",
        "odpoved": "underground"
      },
      {
        "otazka": "Jak se anglicky řekne „tramvaj“?",
        "odpoved": "tram"
      },
      {
        "otazka": "Jak se anglicky řekne „taxi“?",
        "odpoved": "taxi"
      },
      {
        "otazka": "Jak se anglicky řekne „silnice“?",
        "odpoved": "road"
      },
      {
        "otazka": "Jak se anglicky řekne „dálnice“?",
        "odpoved": "motorway"
      },
      {
        "otazka": "Jak se anglicky řekne „most“?",
        "odpoved": "bridge"
      },
      {
        "otazka": "Jak se anglicky řekne „tunel“?",
        "odpoved": "tunnel"
      },
      {
        "otazka": "Jak se anglicky řekne „křižovatka“?",
        "odpoved": "crossroads"
      },
      {
        "otazka": "Jak se anglicky řekne „semafor“?",
        "odpoved": "traffic light"
      },
      {
        "otazka": "Jak se anglicky řekne „chodník“?",
        "odpoved": "pavement"
      },
      {
        "otazka": "Jak se anglicky řekne „mapa“?",
        "odpoved": "map"
      },
      {
        "otazka": "Jak se anglicky řekne „kufr“?",
        "odpoved": "suitcase"
      },
      {
        "otazka": "Jak se anglicky řekne „batoh“?",
        "odpoved": "backpack"
      },
      {
        "otazka": "Jak se anglicky řekne „taška“?",
        "odpoved": "bag"
      },
      {
        "otazka": "Jak se anglicky řekne „pas“?",
        "odpoved": "passport"
      },
      {
        "otazka": "Jak se anglicky řekne „vízum“?",
        "odpoved": "visa"
      },
      {
        "otazka": "Jak se anglicky řekne „peníze“?",
        "odpoved": "money"
      },
      {
        "otazka": "Jak se anglicky řekne „peněženka“?",
        "odpoved": "wallet"
      },
      {
        "otazka": "Jak se anglicky řekne „hotel“?",
        "odpoved": "hotel"
      },
      {
        "otazka": "Jak se anglicky řekne „pokoj“?",
        "odpoved": "room"
      },
      {
        "otazka": "Jak se anglicky řekne „klíč“?",
        "odpoved": "key"
      },
      {
        "otazka": "Jak se anglicky řekne „rezervace“?",
        "odpoved": "reservation"
      },
      {
        "otazka": "Jak se anglicky řekne „stan“?",
        "odpoved": "tent"
      },
      {
        "otazka": "Jak se anglicky řekne „kemp“?",
        "odpoved": "campsite"
      },
      {
        "otazka": "Jak se anglicky řekne „pláž“?",
        "odpoved": "beach"
      },
      {
        "otazka": "Jak se anglicky řekne „moře“?",
        "odpoved": "sea"
      },
      {
        "otazka": "Jak se anglicky řekne „oceán“?",
        "odpoved": "ocean"
      },
      {
        "otazka": "Jak se anglicky řekne „ostrov“?",
        "odpoved": "island"
      },
      {
        "otazka": "Jak se anglicky řekne „hora“?",
        "odpoved": "mountain"
      },
      {
        "otazka": "Jak se anglicky řekne „údolí“?",
        "odpoved": "valley"
      },
      {
        "otazka": "Jak se anglicky řekne „řeka“?",
        "odpoved": "river"
      },
      {
        "otazka": "Jak se anglicky řekne „jezero“?",
        "odpoved": "lake"
      },
      {
        "otazka": "Jak se anglicky řekne „les“?",
        "odpoved": "forest"
      },
      {
        "otazka": "Jak se anglicky řekne „hrad“?",
        "odpoved": "castle"
      },
      {
        "otazka": "Jak se anglicky řekne „zámek“?",
        "odpoved": "chateau"
      },
      {
        "otazka": "Jak se anglicky řekne „muzeum“?",
        "odpoved": "museum"
      },
      {
        "otazka": "Jak se anglicky řekne „galerie“?",
        "odpoved": "gallery"
      },
      {
        "otazka": "Jak se anglicky řekne „kostel“?",
        "odpoved": "church"
      },
      {
        "otazka": "Jak se anglicky řekne „náměstí“?",
        "odpoved": "square"
      },
      {
        "otazka": "Jak se anglicky řekne „ulice“?",
        "odpoved": "street"
      },
      {
        "otazka": "Jak se anglicky řekne „město“?",
        "odpoved": "city"
      },
      {
        "otazka": "Jak se anglicky řekne „vesnice“?",
        "odpoved": "village"
      },
      {
        "otazka": "Jak se anglicky řekne „země“?",
        "odpoved": "country"
      },
      {
        "otazka": "Jak se anglicky řekne „hranice“?",
        "odpoved": "border"
      },
      {
        "otazka": "Jak se anglicky řekne „hlavní město“?",
        "odpoved": "capital"
      },
      {
        "otazka": "Jak se anglicky řekne „průvodce“?",
        "odpoved": "guide"
      },
      {
        "otazka": "Jak se anglicky řekne „turista“?",
        "odpoved": "tourist"
      },
      {
        "otazka": "Jak se anglicky řekne „fotografie“?",
        "odpoved": "photo"
      },
      {
        "otazka": "Jak se anglicky řekne „kamera“?",
        "odpoved": "camera"
      },
      {
        "otazka": "Jak se anglicky řekne „suvenýr“?",
        "odpoved": "souvenir"
      },
      {
        "otazka": "Jak se anglicky řekne „pohlednice“?",
        "odpoved": "postcard"
      },
      {
        "otazka": "Jak se anglicky řekne „jízdenka“?",
        "odpoved": "ticket"
      },
      {
        "otazka": "Jak se anglicky řekne „vstupenka“?",
        "odpoved": "ticket"
      },
      {
        "otazka": "Jak se anglicky řekne „odjezd“?",
        "odpoved": "departure"
      },
      {
        "otazka": "Jak se anglicky řekne „příjezd“?",
        "odpoved": "arrival"
      },
      {
        "otazka": "Jak se anglicky řekne „zpoždění“?",
        "odpoved": "delay"
      },
      {
        "otazka": "Jak se anglicky řekne „nástupiště“?",
        "odpoved": "platform"
      },
      {
        "otazka": "Jak se anglicky řekne „sedadlo“?",
        "odpoved": "seat"
      },
      {
        "otazka": "Jak se anglicky řekne „řidič“?",
        "odpoved": "driver"
      },
      {
        "otazka": "Jak se anglicky řekne „pilot“?",
        "odpoved": "pilot"
      },
      {
        "otazka": "Jak se anglicky řekne „kapitán“?",
        "odpoved": "captain"
      },
      {
        "otazka": "Jak se anglicky řekne „cestující“?",
        "odpoved": "passenger"
      },
      {
        "otazka": "Jak se anglicky řekne „zavazadla“?",
        "odpoved": "luggage"
      },
      {
        "otazka": "Jak se anglicky řekne „celnice“?",
        "odpoved": "customs"
      },
      {
        "otazka": "Jak se anglicky řekne „kontrola“?",
        "odpoved": "check"
      },
      {
        "otazka": "Jak se anglicky řekne „bezpečnostní pás“?",
        "odpoved": "seat belt"
      },
      {
        "otazka": "Jak se anglicky řekne „okno“?",
        "odpoved": "window"
      },
      {
        "otazka": "Jak se anglicky řekne „dveře“?",
        "odpoved": "door"
      },
      {
        "otazka": "Jak se anglicky řekne „schody“?",
        "odpoved": "stairs"
      },
      {
        "otazka": "Jak se anglicky řekne „výtah“?",
        "odpoved": "lift"
      },
      {
        "otazka": "Jak se anglicky řekne „recepce“?",
        "odpoved": "reception"
      },
      {
        "otazka": "Jak se anglicky řekne „snídaně v hotelu“?",
        "odpoved": "breakfast"
      },
      {
        "otazka": "Jak se anglicky řekne „bazén“?",
        "odpoved": "swimming pool"
      },
      {
        "otazka": "Jak se anglicky řekne „sauna“?",
        "odpoved": "sauna"
      },
      {
        "otazka": "Jak se anglicky řekne „lyže“?",
        "odpoved": "skis"
      },
      {
        "otazka": "Jak se anglicky řekne „snowboard“?",
        "odpoved": "snowboard"
      },
      {
        "otazka": "Jak se anglicky řekne „helma“?",
        "odpoved": "helmet"
      },
      {
        "otazka": "Jak se anglicky řekne „mapa města“?",
        "odpoved": "city map"
      },
      {
        "otazka": "Jak se anglicky řekne „kompas“?",
        "odpoved": "compass"
      },
      {
        "otazka": "Jak se anglicky řekne „dalekohled“?",
        "odpoved": "binoculars"
      },
      {
        "otazka": "Jak se anglicky řekne „opálený krém“?",
        "odpoved": "sun cream"
      },
      {
        "otazka": "Jak se anglicky řekne „sluneční brýle“?",
        "odpoved": "sunglasses"
      },
      {
        "otazka": "Jak se anglicky řekne „plavky“?",
        "odpoved": "swimsuit"
      },
      {
        "otazka": "Jak se anglicky řekne „ručník“?",
        "odpoved": "towel"
      },
      {
        "otazka": "Jak se anglicky řekne „deštník“?",
        "odpoved": "umbrella"
      },
      {
        "otazka": "Jak se anglicky řekne „pláštěnka“?",
        "odpoved": "raincoat"
      },
      {
        "otazka": "Jak se anglicky řekne „boty“?",
        "odpoved": "shoes"
      },
      {
        "otazka": "Jak se anglicky řekne „sandály“?",
        "odpoved": "sandals"
      },
      {
        "otazka": "Jak se anglicky řekne „klobouk“?",
        "odpoved": "hat"
      },
      {
        "otazka": "Jak se anglicky řekne „čepice“?",
        "odpoved": "cap"
      },
      {
        "otazka": "Jak se anglicky řekne „sever“?",
        "odpoved": "north"
      },
      {
        "otazka": "Jak se anglicky řekne „jih“?",
        "odpoved": "south"
      },
      {
        "otazka": "Jak se anglicky řekne „východ“?",
        "odpoved": "east"
      },
      {
        "otazka": "Jak se anglicky řekne „západ“?",
        "odpoved": "west"
      },
      {
        "otazka": "Jak se anglicky řekne „vlevo“?",
        "odpoved": "left"
      },
      {
        "otazka": "Jak se anglicky řekne „vpravo“?",
        "odpoved": "right"
      },
      {
        "otazka": "Jak se anglicky řekne „rovně“?",
        "odpoved": "straight"
      },
      {
        "otazka": "Jak se anglicky řekne „blízko“?",
        "odpoved": "near"
      },
      {
        "otazka": "Jak se anglicky řekne „daleko“?",
        "odpoved": "far"
      },
      {
        "otazka": "Jak se anglicky řekne „rychlý“?",
        "odpoved": "fast"
      },
      {
        "otazka": "Jak se anglicky řekne „pomalý“?",
        "odpoved": "slow"
      },
      {
        "otazka": "Jak se anglicky řekne „levný“?",
        "odpoved": "cheap"
      },
      {
        "otazka": "Jak se anglicky řekne „drahý“?",
        "odpoved": "expensive"
      },
      {
        "otazka": "Jak se anglicky řekne „volný“?",
        "odpoved": "free"
      },
      {
        "otazka": "Jak se anglicky řekne „obsazený“?",
        "odpoved": "occupied"
      },
      {
        "otazka": "Jak se anglicky řekne „otevřeno“?",
        "odpoved": "open"
      },
      {
        "otazka": "Jak se anglicky řekne „zavřeno“?",
        "odpoved": "closed"
      },
      {
        "otazka": "Jak se anglicky řekne „vstup“?",
        "odpoved": "entrance"
      },
      {
        "otazka": "Jak se anglicky řekne „výstup“?",
        "odpoved": "exit"
      },
      {
        "otazka": "Jak se anglicky řekne „informace“?",
        "odpoved": "information"
      },
      {
        "otazka": "Jak se anglicky řekne „pomoc“?",
        "odpoved": "help"
      },
      {
        "otazka": "Jak se anglicky řekne „nebezpečí“?",
        "odpoved": "danger"
      },
      {
        "otazka": "Jak se anglicky řekne „pozor“?",
        "odpoved": "watch out"
      }
    ]
  },
  {
    "tema": "Angličtina",
    "nazev": "Home and family",
    "zasobnik": [
      {
        "otazka": "Jak se anglicky řekne „dům“?",
        "odpoved": "house"
      },
      {
        "otazka": "Jak se anglicky řekne „byt“?",
        "odpoved": "flat"
      },
      {
        "otazka": "Jak se anglicky řekne „pokoj“?",
        "odpoved": "room"
      },
      {
        "otazka": "Jak se anglicky řekne „obývací pokoj“?",
        "odpoved": "living room"
      },
      {
        "otazka": "Jak se anglicky řekne „ložnice“?",
        "odpoved": "bedroom"
      },
      {
        "otazka": "Jak se anglicky řekne „kuchyně“?",
        "odpoved": "kitchen"
      },
      {
        "otazka": "Jak se anglicky řekne „koupelna“?",
        "odpoved": "bathroom"
      },
      {
        "otazka": "Jak se anglicky řekne „záchod“?",
        "odpoved": "toilet"
      },
      {
        "otazka": "Jak se anglicky řekne „chodba“?",
        "odpoved": "hall"
      },
      {
        "otazka": "Jak se anglicky řekne „schodiště“?",
        "odpoved": "staircase"
      },
      {
        "otazka": "Jak se anglicky řekne „sklep“?",
        "odpoved": "cellar"
      },
      {
        "otazka": "Jak se anglicky řekne „půda“?",
        "odpoved": "attic"
      },
      {
        "otazka": "Jak se anglicky řekne „zahrada“?",
        "odpoved": "garden"
      },
      {
        "otazka": "Jak se anglicky řekne „terasa“?",
        "odpoved": "terrace"
      },
      {
        "otazka": "Jak se anglicky řekne „balkon“?",
        "odpoved": "balcony"
      },
      {
        "otazka": "Jak se anglicky řekne „střecha“?",
        "odpoved": "roof"
      },
      {
        "otazka": "Jak se anglicky řekne „zeď“?",
        "odpoved": "wall"
      },
      {
        "otazka": "Jak se anglicky řekne „podlaha“?",
        "odpoved": "floor"
      },
      {
        "otazka": "Jak se anglicky řekne „strop“?",
        "odpoved": "ceiling"
      },
      {
        "otazka": "Jak se anglicky řekne „okno“?",
        "odpoved": "window"
      },
      {
        "otazka": "Jak se anglicky řekne „dveře“?",
        "odpoved": "door"
      },
      {
        "otazka": "Jak se anglicky řekne „klika“?",
        "odpoved": "handle"
      },
      {
        "otazka": "Jak se anglicky řekne „zámek“?",
        "odpoved": "lock"
      },
      {
        "otazka": "Jak se anglicky řekne „postel“?",
        "odpoved": "bed"
      },
      {
        "otazka": "Jak se anglicky řekne „polštář“?",
        "odpoved": "pillow"
      },
      {
        "otazka": "Jak se anglicky řekne „deka“?",
        "odpoved": "blanket"
      },
      {
        "otazka": "Jak se anglicky řekne „stůl“?",
        "odpoved": "table"
      },
      {
        "otazka": "Jak se anglicky řekne „židle“?",
        "odpoved": "chair"
      },
      {
        "otazka": "Jak se anglicky řekne „křeslo“?",
        "odpoved": "armchair"
      },
      {
        "otazka": "Jak se anglicky řekne „pohovka“?",
        "odpoved": "sofa"
      },
      {
        "otazka": "Jak se anglicky řekne „skříň“?",
        "odpoved": "wardrobe"
      },
      {
        "otazka": "Jak se anglicky řekne „šuplík“?",
        "odpoved": "drawer"
      },
      {
        "otazka": "Jak se anglicky řekne „police“?",
        "odpoved": "shelf"
      },
      {
        "otazka": "Jak se anglicky řekne „koberec“?",
        "odpoved": "carpet"
      },
      {
        "otazka": "Jak se anglicky řekne „zrcadlo“?",
        "odpoved": "mirror"
      },
      {
        "otazka": "Jak se anglicky řekne „lampa“?",
        "odpoved": "lamp"
      },
      {
        "otazka": "Jak se anglicky řekne „televize“?",
        "odpoved": "television"
      },
      {
        "otazka": "Jak se anglicky řekne „počítač“?",
        "odpoved": "computer"
      },
      {
        "otazka": "Jak se anglicky řekne „telefon“?",
        "odpoved": "phone"
      },
      {
        "otazka": "Jak se anglicky řekne „hodiny“?",
        "odpoved": "clock"
      },
      {
        "otazka": "Jak se anglicky řekne „obraz“?",
        "odpoved": "picture"
      },
      {
        "otazka": "Jak se anglicky řekne „kniha“?",
        "odpoved": "book"
      },
      {
        "otazka": "Jak se anglicky řekne „hračka“?",
        "odpoved": "toy"
      },
      {
        "otazka": "Jak se anglicky řekne „lednice“?",
        "odpoved": "fridge"
      },
      {
        "otazka": "Jak se anglicky řekne „pračka“?",
        "odpoved": "washing machine"
      },
      {
        "otazka": "Jak se anglicky řekne „myčka“?",
        "odpoved": "dishwasher"
      },
      {
        "otazka": "Jak se anglicky řekne „sporák“?",
        "odpoved": "cooker"
      },
      {
        "otazka": "Jak se anglicky řekne „vysavač“?",
        "odpoved": "vacuum cleaner"
      },
      {
        "otazka": "Jak se anglicky řekne „žehlička“?",
        "odpoved": "iron"
      },
      {
        "otazka": "Jak se anglicky řekne „vana“?",
        "odpoved": "bath"
      },
      {
        "otazka": "Jak se anglicky řekne „sprcha“?",
        "odpoved": "shower"
      },
      {
        "otazka": "Jak se anglicky řekne „umyvadlo“?",
        "odpoved": "sink"
      },
      {
        "otazka": "Jak se anglicky řekne „ručník“?",
        "odpoved": "towel"
      },
      {
        "otazka": "Jak se anglicky řekne „mýdlo“?",
        "odpoved": "soap"
      },
      {
        "otazka": "Jak se anglicky řekne „kartáček“?",
        "odpoved": "toothbrush"
      },
      {
        "otazka": "Jak se anglicky řekne „zubní pasta“?",
        "odpoved": "toothpaste"
      },
      {
        "otazka": "Jak se anglicky řekne „šampon“?",
        "odpoved": "shampoo"
      },
      {
        "otazka": "Jak se anglicky řekne „hřeben“?",
        "odpoved": "comb"
      },
      {
        "otazka": "Jak se anglicky řekne „nůžky“?",
        "odpoved": "scissors"
      },
      {
        "otazka": "Jak se anglicky řekne „jehla“?",
        "odpoved": "needle"
      },
      {
        "otazka": "Jak se anglicky řekne „nit“?",
        "odpoved": "thread"
      },
      {
        "otazka": "Jak se anglicky řekne „knoflík“?",
        "odpoved": "button"
      },
      {
        "otazka": "Jak se anglicky řekne „klíč“?",
        "odpoved": "key"
      },
      {
        "otazka": "Jak se anglicky řekne „svíčka“?",
        "odpoved": "candle"
      },
      {
        "otazka": "Jak se anglicky řekne „zápalky“?",
        "odpoved": "matches"
      },
      {
        "otazka": "Jak se anglicky řekne „rodina“?",
        "odpoved": "family"
      },
      {
        "otazka": "Jak se anglicky řekne „máma“?",
        "odpoved": "mum"
      },
      {
        "otazka": "Jak se anglicky řekne „táta“?",
        "odpoved": "dad"
      },
      {
        "otazka": "Jak se anglicky řekne „syn“?",
        "odpoved": "son"
      },
      {
        "otazka": "Jak se anglicky řekne „dcera“?",
        "odpoved": "daughter"
      },
      {
        "otazka": "Jak se anglicky řekne „bratr“?",
        "odpoved": "brother"
      },
      {
        "otazka": "Jak se anglicky řekne „sestra“?",
        "odpoved": "sister"
      },
      {
        "otazka": "Jak se anglicky řekne „babička“?",
        "odpoved": "grandmother"
      },
      {
        "otazka": "Jak se anglicky řekne „dědeček“?",
        "odpoved": "grandfather"
      },
      {
        "otazka": "Jak se anglicky řekne „teta“?",
        "odpoved": "aunt"
      },
      {
        "otazka": "Jak se anglicky řekne „strýc“?",
        "odpoved": "uncle"
      },
      {
        "otazka": "Jak se anglicky řekne „bratranec“?",
        "odpoved": "cousin"
      },
      {
        "otazka": "Jak se anglicky řekne „manžel“?",
        "odpoved": "husband"
      },
      {
        "otazka": "Jak se anglicky řekne „manželka“?",
        "odpoved": "wife"
      },
      {
        "otazka": "Jak se anglicky řekne „dítě“?",
        "odpoved": "child"
      },
      {
        "otazka": "Jak se anglicky řekne „děti“?",
        "odpoved": "children"
      },
      {
        "otazka": "Jak se anglicky řekne „miminko“?",
        "odpoved": "baby"
      },
      {
        "otazka": "Jak se anglicky řekne „přítel“?",
        "odpoved": "friend"
      },
      {
        "otazka": "Jak se anglicky řekne „soused“?",
        "odpoved": "neighbour"
      },
      {
        "otazka": "Jak se anglicky řekne „host“?",
        "odpoved": "guest"
      },
      {
        "otazka": "Jak se anglicky řekne „svatba“?",
        "odpoved": "wedding"
      },
      {
        "otazka": "Jak se anglicky řekne „narozeniny“?",
        "odpoved": "birthday"
      },
      {
        "otazka": "Jak se anglicky řekne „oslava“?",
        "odpoved": "party"
      },
      {
        "otazka": "Jak se anglicky řekne „dárek“?",
        "odpoved": "present"
      },
      {
        "otazka": "Jak se anglicky řekne „květina“?",
        "odpoved": "flower"
      },
      {
        "otazka": "Jak se anglicky řekne „pes“?",
        "odpoved": "dog"
      },
      {
        "otazka": "Jak se anglicky řekne „kočka“?",
        "odpoved": "cat"
      },
      {
        "otazka": "Jak se anglicky řekne „rybička“?",
        "odpoved": "goldfish"
      },
      {
        "otazka": "Jak se anglicky řekne „křeček“?",
        "odpoved": "hamster"
      },
      {
        "otazka": "Jak se anglicky řekne „papoušek“?",
        "odpoved": "parrot"
      },
      {
        "otazka": "Jak se anglicky řekne „králík“?",
        "odpoved": "rabbit"
      },
      {
        "otazka": "Jak se anglicky řekne „ráno“?",
        "odpoved": "morning"
      },
      {
        "otazka": "Jak se anglicky řekne „večer“?",
        "odpoved": "evening"
      },
      {
        "otazka": "Jak se anglicky řekne „noc“?",
        "odpoved": "night"
      },
      {
        "otazka": "Jak se anglicky řekne „domov“?",
        "odpoved": "home"
      },
      {
        "otazka": "Jak se anglicky řekne „úklid“?",
        "odpoved": "cleaning"
      },
      {
        "otazka": "Jak se anglicky řekne „prádlo“?",
        "odpoved": "laundry"
      },
      {
        "otazka": "Jak se anglicky řekne „nákup“?",
        "odpoved": "shopping"
      },
      {
        "otazka": "Jak se anglicky řekne „vaření“?",
        "odpoved": "cooking"
      },
      {
        "otazka": "Jak se anglicky řekne „spánek“?",
        "odpoved": "sleep"
      },
      {
        "otazka": "Jak se anglicky řekne „sen“?",
        "odpoved": "dream"
      },
      {
        "otazka": "Jak se anglicky řekne „pohádka“?",
        "odpoved": "fairytale"
      },
      {
        "otazka": "Jak se anglicky řekne „písnička“?",
        "odpoved": "song"
      },
      {
        "otazka": "Jak se anglicky řekne „hra“?",
        "odpoved": "game"
      },
      {
        "otazka": "Jak se anglicky řekne „smích“?",
        "odpoved": "laughter"
      },
      {
        "otazka": "Jak se anglicky řekne „objetí“?",
        "odpoved": "hug"
      },
      {
        "otazka": "Jak se anglicky řekne „polibek“?",
        "odpoved": "kiss"
      },
      {
        "otazka": "Jak se anglicky řekne „láska“?",
        "odpoved": "love"
      },
      {
        "otazka": "Jak se anglicky řekne „štěstí“?",
        "odpoved": "happiness"
      }
    ]
  },
  {
    "tema": "Angličtina",
    "nazev": "City and nature",
    "zasobnik": [
      {
        "otazka": "Jak se anglicky řekne „město“?",
        "odpoved": "city"
      },
      {
        "otazka": "Jak se anglicky řekne „vesnice“?",
        "odpoved": "village"
      },
      {
        "otazka": "Jak se anglicky řekne „ulice“?",
        "odpoved": "street"
      },
      {
        "otazka": "Jak se anglicky řekne „náměstí“?",
        "odpoved": "square"
      },
      {
        "otazka": "Jak se anglicky řekne „park“?",
        "odpoved": "park"
      },
      {
        "otazka": "Jak se anglicky řekne „obchod“?",
        "odpoved": "shop"
      },
      {
        "otazka": "Jak se anglicky řekne „supermarket“?",
        "odpoved": "supermarket"
      },
      {
        "otazka": "Jak se anglicky řekne „trh“?",
        "odpoved": "market"
      },
      {
        "otazka": "Jak se anglicky řekne „škola“?",
        "odpoved": "school"
      },
      {
        "otazka": "Jak se anglicky řekne „školka“?",
        "odpoved": "kindergarten"
      },
      {
        "otazka": "Jak se anglicky řekne „nemocnice“?",
        "odpoved": "hospital"
      },
      {
        "otazka": "Jak se anglicky řekne „lékárna“?",
        "odpoved": "pharmacy"
      },
      {
        "otazka": "Jak se anglicky řekne „pošta“?",
        "odpoved": "post office"
      },
      {
        "otazka": "Jak se anglicky řekne „banka“?",
        "odpoved": "bank"
      },
      {
        "otazka": "Jak se anglicky řekne „knihovna“?",
        "odpoved": "library"
      },
      {
        "otazka": "Jak se anglicky řekne „divadlo“?",
        "odpoved": "theatre"
      },
      {
        "otazka": "Jak se anglicky řekne „kino“?",
        "odpoved": "cinema"
      },
      {
        "otazka": "Jak se anglicky řekne „muzeum“?",
        "odpoved": "museum"
      },
      {
        "otazka": "Jak se anglicky řekne „stadion“?",
        "odpoved": "stadium"
      },
      {
        "otazka": "Jak se anglicky řekne „hřiště“?",
        "odpoved": "playground"
      },
      {
        "otazka": "Jak se anglicky řekne „bazén“?",
        "odpoved": "swimming pool"
      },
      {
        "otazka": "Jak se anglicky řekne „nádraží“?",
        "odpoved": "station"
      },
      {
        "otazka": "Jak se anglicky řekne „letiště“?",
        "odpoved": "airport"
      },
      {
        "otazka": "Jak se anglicky řekne „hotel“?",
        "odpoved": "hotel"
      },
      {
        "otazka": "Jak se anglicky řekne „restaurace“?",
        "odpoved": "restaurant"
      },
      {
        "otazka": "Jak se anglicky řekne „kavárna“?",
        "odpoved": "cafe"
      },
      {
        "otazka": "Jak se anglicky řekne „pekárna“?",
        "odpoved": "bakery"
      },
      {
        "otazka": "Jak se anglicky řekne „kostel“?",
        "odpoved": "church"
      },
      {
        "otazka": "Jak se anglicky řekne „hrad“?",
        "odpoved": "castle"
      },
      {
        "otazka": "Jak se anglicky řekne „most“?",
        "odpoved": "bridge"
      },
      {
        "otazka": "Jak se anglicky řekne „řeka“?",
        "odpoved": "river"
      },
      {
        "otazka": "Jak se anglicky řekne „jezero“?",
        "odpoved": "lake"
      },
      {
        "otazka": "Jak se anglicky řekne „rybník“?",
        "odpoved": "pond"
      },
      {
        "otazka": "Jak se anglicky řekne „moře“?",
        "odpoved": "sea"
      },
      {
        "otazka": "Jak se anglicky řekne „pláž“?",
        "odpoved": "beach"
      },
      {
        "otazka": "Jak se anglicky řekne „ostrov“?",
        "odpoved": "island"
      },
      {
        "otazka": "Jak se anglicky řekne „hora“?",
        "odpoved": "mountain"
      },
      {
        "otazka": "Jak se anglicky řekne „kopec“?",
        "odpoved": "hill"
      },
      {
        "otazka": "Jak se anglicky řekne „údolí“?",
        "odpoved": "valley"
      },
      {
        "otazka": "Jak se anglicky řekne „les“?",
        "odpoved": "forest"
      },
      {
        "otazka": "Jak se anglicky řekne „louka“?",
        "odpoved": "meadow"
      },
      {
        "otazka": "Jak se anglicky řekne „pole“?",
        "odpoved": "field"
      },
      {
        "otazka": "Jak se anglicky řekne „zahrada“?",
        "odpoved": "garden"
      },
      {
        "otazka": "Jak se anglicky řekne „strom“?",
        "odpoved": "tree"
      },
      {
        "otazka": "Jak se anglicky řekne „květina“?",
        "odpoved": "flower"
      },
      {
        "otazka": "Jak se anglicky řekne „tráva“?",
        "odpoved": "grass"
      },
      {
        "otazka": "Jak se anglicky řekne „list“?",
        "odpoved": "leaf"
      },
      {
        "otazka": "Jak se anglicky řekne „větev“?",
        "odpoved": "branch"
      },
      {
        "otazka": "Jak se anglicky řekne „kořen“?",
        "odpoved": "root"
      },
      {
        "otazka": "Jak se anglicky řekne „semínko“?",
        "odpoved": "seed"
      },
      {
        "otazka": "Jak se anglicky řekne „růže“?",
        "odpoved": "rose"
      },
      {
        "otazka": "Jak se anglicky řekne „tulipán“?",
        "odpoved": "tulip"
      },
      {
        "otazka": "Jak se anglicky řekne „slunečnice“?",
        "odpoved": "sunflower"
      },
      {
        "otazka": "Jak se anglicky řekne „jabloň“?",
        "odpoved": "apple tree"
      },
      {
        "otazka": "Jak se anglicky řekne „dub“?",
        "odpoved": "oak"
      },
      {
        "otazka": "Jak se anglicky řekne „borovice“?",
        "odpoved": "pine"
      },
      {
        "otazka": "Jak se anglicky řekne „smrk“?",
        "odpoved": "spruce"
      },
      {
        "otazka": "Jak se anglicky řekne „bříza“?",
        "odpoved": "birch"
      },
      {
        "otazka": "Jak se anglicky řekne „houba“?",
        "odpoved": "mushroom"
      },
      {
        "otazka": "Jak se anglicky řekne „kámen“?",
        "odpoved": "stone"
      },
      {
        "otazka": "Jak se anglicky řekne „skala“?",
        "odpoved": "rock"
      },
      {
        "otazka": "Jak se anglicky řekne „písek“?",
        "odpoved": "sand"
      },
      {
        "otazka": "Jak se anglicky řekne „země“?",
        "odpoved": "earth"
      },
      {
        "otazka": "Jak se anglicky řekne „nebe“?",
        "odpoved": "sky"
      },
      {
        "otazka": "Jak se anglicky řekne „slunce“?",
        "odpoved": "sun"
      },
      {
        "otazka": "Jak se anglicky řekne „měsíc“?",
        "odpoved": "moon"
      },
      {
        "otazka": "Jak se anglicky řekne „hvězda“?",
        "odpoved": "star"
      },
      {
        "otazka": "Jak se anglicky řekne „mrak“?",
        "odpoved": "cloud"
      },
      {
        "otazka": "Jak se anglicky řekne „déšť“?",
        "odpoved": "rain"
      },
      {
        "otazka": "Jak se anglicky řekne „sníh“?",
        "odpoved": "snow"
      },
      {
        "otazka": "Jak se anglicky řekne „led“?",
        "odpoved": "ice"
      },
      {
        "otazka": "Jak se anglicky řekne „vítr“?",
        "odpoved": "wind"
      },
      {
        "otazka": "Jak se anglicky řekne „bouřka“?",
        "odpoved": "storm"
      },
      {
        "otazka": "Jak se anglicky řekne „duha“?",
        "odpoved": "rainbow"
      },
      {
        "otazka": "Jak se anglicky řekne „pes“?",
        "odpoved": "dog"
      },
      {
        "otazka": "Jak se anglicky řekne „kočka“?",
        "odpoved": "cat"
      },
      {
        "otazka": "Jak se anglicky řekne „kůň“?",
        "odpoved": "horse"
      },
      {
        "otazka": "Jak se anglicky řekne „kráva“?",
        "odpoved": "cow"
      },
      {
        "otazka": "Jak se anglicky řekne „prase“?",
        "odpoved": "pig"
      },
      {
        "otazka": "Jak se anglicky řekne „ovce“?",
        "odpoved": "sheep"
      },
      {
        "otazka": "Jak se anglicky řekne „koza“?",
        "odpoved": "goat"
      },
      {
        "otazka": "Jak se anglicky řekne „slepice“?",
        "odpoved": "hen"
      },
      {
        "otazka": "Jak se anglicky řekne „kohout“?",
        "odpoved": "rooster"
      },
      {
        "otazka": "Jak se anglicky řekne „kachna“?",
        "odpoved": "duck"
      },
      {
        "otazka": "Jak se anglicky řekne „husa“?",
        "odpoved": "goose"
      },
      {
        "otazka": "Jak se anglicky řekne „pták“?",
        "odpoved": "bird"
      },
      {
        "otazka": "Jak se anglicky řekne „orel“?",
        "odpoved": "eagle"
      },
      {
        "otazka": "Jak se anglicky řekne „sova“?",
        "odpoved": "owl"
      },
      {
        "otazka": "Jak se anglicky řekne „holub“?",
        "odpoved": "pigeon"
      },
      {
        "otazka": "Jak se anglicky řekne „vrabec“?",
        "odpoved": "sparrow"
      },
      {
        "otazka": "Jak se anglicky řekne „včela“?",
        "odpoved": "bee"
      },
      {
        "otazka": "Jak se anglicky řekne „motýl“?",
        "odpoved": "butterfly"
      },
      {
        "otazka": "Jak se anglicky řekne „mravenec“?",
        "odpoved": "ant"
      },
      {
        "otazka": "Jak se anglicky řekne „pavouk“?",
        "odpoved": "spider"
      },
      {
        "otazka": "Jak se anglicky řekne „ryba“?",
        "odpoved": "fish"
      },
      {
        "otazka": "Jak se anglicky řekne „žába“?",
        "odpoved": "frog"
      },
      {
        "otazka": "Jak se anglicky řekne „had“?",
        "odpoved": "snake"
      },
      {
        "otazka": "Jak se anglicky řekne „želva“?",
        "odpoved": "turtle"
      },
      {
        "otazka": "Jak se anglicky řekne „medvěd“?",
        "odpoved": "bear"
      },
      {
        "otazka": "Jak se anglicky řekne „vlk“?",
        "odpoved": "wolf"
      },
      {
        "otazka": "Jak se anglicky řekne „liška“?",
        "odpoved": "fox"
      },
      {
        "otazka": "Jak se anglicky řekne „jelen“?",
        "odpoved": "deer"
      },
      {
        "otazka": "Jak se anglicky řekne „zajíč“?",
        "odpoved": "hare"
      },
      {
        "otazka": "Jak se anglicky řekne „veverka“?",
        "odpoved": "squirrel"
      },
      {
        "otazka": "Jak se anglicky řekne „ježek“?",
        "odpoved": "hedgehog"
      },
      {
        "otazka": "Jak se anglicky řekne „lev“?",
        "odpoved": "lion"
      },
      {
        "otazka": "Jak se anglicky řekne „tygr“?",
        "odpoved": "tiger"
      },
      {
        "otazka": "Jak se anglicky řekne „slon“?",
        "odpoved": "elephant"
      },
      {
        "otazka": "Jak se anglicky řekne „žirafa“?",
        "odpoved": "giraffe"
      },
      {
        "otazka": "Jak se anglicky řekne „opice“?",
        "odpoved": "monkey"
      },
      {
        "otazka": "Jak se anglicky řekne „zebra“?",
        "odpoved": "zebra"
      },
      {
        "otazka": "Jak se anglicky řekne „krokodýl“?",
        "odpoved": "crocodile"
      },
      {
        "otazka": "Jak se anglicky řekne „tučňák“?",
        "odpoved": "penguin"
      },
      {
        "otazka": "Jak se anglicky řekne „velryba“?",
        "odpoved": "whale"
      },
      {
        "otazka": "Jak se anglicky řekne „žralok“?",
        "odpoved": "shark"
      },
      {
        "otazka": "Jak se anglicky řekne „delfín“?",
        "odpoved": "dolphin"
      },
      {
        "otazka": "Jak se anglicky řekne „chobotnice“?",
        "odpoved": "octopus"
      },
      {
        "otazka": "Jak se anglicky řekne „hlemýžď“?",
        "odpoved": "snail"
      },
      {
        "otazka": "Jak se anglicky řekne „červ“?",
        "odpoved": "worm"
      },
      {
        "otazka": "Jak se anglicky řekne „komár“?",
        "odpoved": "mosquito"
      },
      {
        "otazka": "Jak se anglicky řekne „moucha“?",
        "odpoved": "fly"
      }
    ]
  },
  {
    "tema": "Zeměpis",
    "nazev": "Zeměpis",
    "zasobnik": [
      {
        "otazka": "Země v Jižní Americe s hlavním městem Buenos Aires.",
        "odpoved": "Argentina"
      },
      {
        "otazka": "Největší země Jižní Ameriky, fotbal a karneval.",
        "odpoved": "Brazílie"
      },
      {
        "otazka": "Nejlidnatější země Asie, hlavní město Peking.",
        "odpoved": "Čína"
      },
      {
        "otazka": "Řeka, která protéká Vídní a Budapeští.",
        "odpoved": "Dunaj"
      },
      {
        "otazka": "Země pyramid a řeky Nil.",
        "odpoved": "Egypt"
      },
      {
        "otazka": "Země s Eiffelovou věží v Paříži.",
        "odpoved": "Francie"
      },
      {
        "otazka": "Největší ostrov světa, hodně ledu.",
        "odpoved": "Grónsko"
      },
      {
        "otazka": "Pohoří, ve kterém stojí Everest.",
        "odpoved": "Himaláje"
      },
      {
        "otazka": "Země u Jaderského moře, hlavní město Záhřeb.",
        "odpoved": "Chorvatsko"
      },
      {
        "otazka": "Země ve tvaru boty, hlavní město Řím.",
        "odpoved": "Itálie"
      },
      {
        "otazka": "Ostrovní země sakur a anime.",
        "odpoved": "Japonsko"
      },
      {
        "otazka": "Velká země v Severní Americe s javorovým listem.",
        "odpoved": "Kanada"
      },
      {
        "otazka": "Hlavní město Velké Británie na Temži.",
        "odpoved": "Londýn"
      },
      {
        "otazka": "Hlavní město Španělska.",
        "odpoved": "Madrid"
      },
      {
        "otazka": "Dlouhá řeka v Africe, teče Egyptem.",
        "odpoved": "Nil"
      },
      {
        "otazka": "Moravské město tvarůžků a sloupu Nejsvětější Trojice.",
        "odpoved": "Olomouc"
      },
      {
        "otazka": "Hlavní město České republiky.",
        "odpoved": "Praha"
      },
      {
        "otazka": "Francouzsky mluvící provincie Kanady.",
        "odpoved": "Quebec"
      },
      {
        "otazka": "Hlavní město Islandu.",
        "odpoved": "Reykjavík"
      },
      {
        "otazka": "Země východně od Česka, hlavní město Bratislava.",
        "odpoved": "Slovensko"
      },
      {
        "otazka": "Řeka, která protéká Londýnem.",
        "odpoved": "Temže"
      },
      {
        "otazka": "Velká země východně od Slovenska, hlavní město Kyjev.",
        "odpoved": "Ukrajina"
      },
      {
        "otazka": "Řeka, která protéká Prahou.",
        "odpoved": "Vltava"
      },
      {
        "otazka": "Hlavní město USA.",
        "odpoved": "Washington"
      },
      {
        "otazka": "Kanadské území na severozápadě, řeka stejného jména.",
        "odpoved": "Yukon"
      },
      {
        "otazka": "Moravské město, kde sídlila firma Baťa.",
        "odpoved": "Zlín"
      },
      {
        "otazka": "Švýcarské město u stejnojmenného jezera.",
        "odpoved": "Ženeva"
      },
      {
        "otazka": "Země i kontinent s klokany.",
        "odpoved": "Austrálie"
      },
      {
        "otazka": "Hlavní město Německa.",
        "odpoved": "Berlín"
      },
      {
        "otazka": "Země, ve které žijeme, hlavní město Praha.",
        "odpoved": "Česko"
      },
      {
        "otazka": "Severská země s hlavním městem Kodaň.",
        "odpoved": "Dánsko"
      },
      {
        "otazka": "Kontinent, na kterém leží Česko.",
        "odpoved": "Evropa"
      },
      {
        "otazka": "Severská země tisíců jezer.",
        "odpoved": "Finsko"
      },
      {
        "otazka": "Posvátná řeka v Indii.",
        "odpoved": "Ganga"
      },
      {
        "otazka": "Hlavní město Finska.",
        "odpoved": "Helsinky"
      },
      {
        "otazka": "Dlouhá úzká země v Jižní Americe.",
        "odpoved": "Chile"
      },
      {
        "otazka": "Země s řekou Gangou a Tádž Mahalem.",
        "odpoved": "Indie"
      },
      {
        "otazka": "Starobylé město, posvátné pro tři náboženství.",
        "odpoved": "Jeruzalém"
      },
      {
        "otazka": "Pohoří, ve kterém stojí Sněžka.",
        "odpoved": "Krkonoše"
      },
      {
        "otazka": "Řeka, která začíná v Krkonoších.",
        "odpoved": "Labe"
      },
      {
        "otazka": "Řeka, která protéká Olomoucí.",
        "odpoved": "Morava"
      },
      {
        "otazka": "Země sousedící s Českem, hlavní město Berlín.",
        "odpoved": "Německo"
      },
      {
        "otazka": "Město na severu Moravy a ve Slezsku.",
        "odpoved": "Ostrava"
      },
      {
        "otazka": "Hlavní město Francie s Eiffelovou věží.",
        "odpoved": "Paříž"
      },
      {
        "otazka": "Australský stát s Velkým bariérovým útesem.",
        "odpoved": "Queensland"
      },
      {
        "otazka": "Země v Evropě, hlavní město Bukurešť.",
        "odpoved": "Rumunsko"
      },
      {
        "otazka": "Největší horká poušť světa v Africe.",
        "odpoved": "Sahara"
      },
      {
        "otazka": "Hlavní město Japonska.",
        "odpoved": "Tokio"
      },
      {
        "otazka": "Pohoří na hranici Evropy a Asie.",
        "odpoved": "Ural"
      },
      {
        "otazka": "Hlavní město Rakouska na Dunaji.",
        "odpoved": "Vídeň"
      },
      {
        "otazka": "Hlavní město Nového Zélandu.",
        "odpoved": "Wellington"
      },
      {
        "otazka": "Americký národní park s gejzíry.",
        "odpoved": "Yellowstone"
      },
      {
        "otazka": "Hlavní město Chorvatska.",
        "odpoved": "Záhřeb"
      },
      {
        "otazka": "Město na Vysočině se zámkem UNESCO.",
        "odpoved": "Žďár nad Sázavou"
      },
      {
        "otazka": "Velké pohoří, ve kterém leží Mont Blanc.",
        "odpoved": "Alpy"
      },
      {
        "otazka": "Hlavní město Maďarska na Dunaji.",
        "odpoved": "Budapešť"
      },
      {
        "otazka": "Moře, do kterého teče Dunaj.",
        "odpoved": "Černé moře"
      },
      {
        "otazka": "Hlavní město Irska.",
        "odpoved": "Dublin"
      },
      {
        "otazka": "Nejvyšší hora světa.",
        "odpoved": "Everest"
      },
      {
        "otazka": "Ostrovní země v Asii, hlavní město Manila.",
        "odpoved": "Filipíny"
      },
      {
        "otazka": "Země na Kavkaze, hlavní město Tbilisi.",
        "odpoved": "Gruzie"
      },
      {
        "otazka": "Americké ostrovy v Tichém oceánu.",
        "odpoved": "Havaj"
      },
      {
        "otazka": "Americké město u Michiganského jezera.",
        "odpoved": "Chicago"
      },
      {
        "otazka": "Ostrovní země sopek a gejzírů.",
        "odpoved": "Island"
      },
      {
        "otazka": "Země u Mrtvého moře, hlavní město Ammán.",
        "odpoved": "Jordánsko"
      },
      {
        "otazka": "Hlavní město Egypta.",
        "odpoved": "Káhira"
      },
      {
        "otazka": "Pobaltská země, hlavní město Vilnius.",
        "odpoved": "Litva"
      },
      {
        "otazka": "Země jižně od USA, tacos a aztécké pyramidy.",
        "odpoved": "Mexiko"
      },
      {
        "otazka": "Severská země fjordů.",
        "odpoved": "Norsko"
      },
      {
        "otazka": "Hlavní město Norska.",
        "odpoved": "Oslo"
      },
      {
        "otazka": "Země severně od Česka, hlavní město Varšava.",
        "odpoved": "Polsko"
      },
      {
        "otazka": "Země jižně od Česka, hlavní město Vídeň.",
        "odpoved": "Rakousko"
      },
      {
        "otazka": "Nejvyšší hora České republiky.",
        "odpoved": "Sněžka"
      },
      {
        "otazka": "Země na pomezí Evropy a Asie, hlavní město Ankara.",
        "odpoved": "Turecko"
      },
      {
        "otazka": "Země v Jižní Americe, hlavní město Montevideo.",
        "odpoved": "Uruguay"
      },
      {
        "otazka": "Hlavní město Polska.",
        "odpoved": "Varšava"
      },
      {
        "otazka": "Část Velké Británie, hlavní město Cardiff.",
        "odpoved": "Wales"
      },
      {
        "otazka": "Staré anglické město s velkou katedrálou.",
        "odpoved": "York"
      },
      {
        "otazka": "Africká země s Viktoriinými vodopády.",
        "odpoved": "Zambie"
      },
      {
        "otazka": "Slovenské město na Váhu.",
        "odpoved": "Žilina"
      },
      {
        "otazka": "Nejvodnatější řeka světa v Jižní Americe.",
        "odpoved": "Amazonka"
      },
      {
        "otazka": "Italské město na vodě s gondolami.",
        "odpoved": "Benátky"
      },
      {
        "otazka": "Hlavní město Austrálie.",
        "odpoved": "Canberra"
      },
      {
        "otazka": "Italské hory známé světlými skalami.",
        "odpoved": "Dolomity"
      },
      {
        "otazka": "Pobaltská země s hlavním městem Tallinn.",
        "odpoved": "Estonsko"
      },
      {
        "otazka": "Posvátná hora v Japonsku.",
        "odpoved": "Fuji"
      },
      {
        "otazka": "Skalní výběžek u vstupu do Středozemního moře.",
        "odpoved": "Gibraltar"
      },
      {
        "otazka": "Země ve Střední Americe, hlavní město Tegucigalpa.",
        "odpoved": "Honduras"
      },
      {
        "otazka": "Město v západních Čechách s černou věží.",
        "odpoved": "Cheb"
      },
      {
        "otazka": "Ostrovní země vedle Velké Británie, hlavní město Dublin.",
        "odpoved": "Irsko"
      },
      {
        "otazka": "Karibský ostrov, domov Usaina Bolta.",
        "odpoved": "Jamajka"
      },
      {
        "otazka": "Karibský ostrov, hlavní město Havana.",
        "odpoved": "Kuba"
      },
      {
        "otazka": "Hlavní město Portugalska.",
        "odpoved": "Lisabon"
      },
      {
        "otazka": "Velký ostrov u Afriky s lemury.",
        "odpoved": "Madagaskar"
      },
      {
        "otazka": "Ostrovní země u Austrálie, kde žije pták kiwi.",
        "odpoved": "Nový Zéland"
      },
      {
        "otazka": "Pohoří na hranici Čech a Moravy.",
        "odpoved": "Orlické hory"
      },
      {
        "otazka": "Země v Jižní Americe s Machu Picchu.",
        "odpoved": "Peru"
      },
      {
        "otazka": "Řeka, která protéká Kolínem nad Rýnem.",
        "odpoved": "Rýn"
      },
      {
        "otazka": "Hlavní město Švédska.",
        "odpoved": "Stockholm"
      },
      {
        "otazka": "Vysoké hory na Slovensku a v Polsku.",
        "odpoved": "Tatry"
      },
      {
        "otazka": "Země ve Střední Asii, hlavní město Taškent.",
        "odpoved": "Uzbekistán"
      },
      {
        "otazka": "Země v Asii ve tvaru písmene S, hlavní město Hanoj.",
        "odpoved": "Vietnam"
      },
      {
        "otazka": "Kanadské město v provincii Manitoba.",
        "odpoved": "Winnipeg"
      },
      {
        "otazka": "Mexický poloostrov s mayskými pyramidami.",
        "odpoved": "Yucatán"
      },
      {
        "otazka": "Africká země, hlavní město Harare.",
        "odpoved": "Zimbabwe"
      },
      {
        "otazka": "Velká řeka v Číně, čínsky Huang He.",
        "odpoved": "Žlutá řeka"
      }
    ]
  },
  {
    "tema": "Zeměpis",
    "nazev": "Vlajky",
    "zasobnik": [
      {
        "otazka": "Světle modré a bílý pruh, uprostřed zlaté slunce. Jihoamerický stát.",
        "odpoved": "Argentina",
        "vlajka": "ar"
      },
      {
        "otazka": "Svislé pruhy černá, žlutá a červená. Evropský stát.",
        "odpoved": "Belgie",
        "vlajka": "be"
      },
      {
        "otazka": "Červená vlajka se žlutými hvězdami v rohu.",
        "odpoved": "Čína",
        "vlajka": "cn"
      },
      {
        "otazka": "Červená vlajka s bílým křížem.",
        "odpoved": "Dánsko",
        "vlajka": "dk"
      },
      {
        "otazka": "Vodorovné pruhy červená, bílá a černá, uprostřed orel.",
        "odpoved": "Egypt",
        "vlajka": "eg"
      },
      {
        "otazka": "Svislé pruhy modrá, bílá a červená.",
        "odpoved": "Francie",
        "vlajka": "fr"
      },
      {
        "otazka": "Bílá vlajka s pěti červenými kříži.",
        "odpoved": "Gruzie",
        "vlajka": "ge"
      },
      {
        "otazka": "Tyrkysová, bílá a tyrkysová, uprostřed pět hvězd.",
        "odpoved": "Honduras",
        "vlajka": "hn"
      },
      {
        "otazka": "Svislé pruhy zelená, bílá a červená.",
        "odpoved": "Itálie",
        "vlajka": "it"
      },
      {
        "otazka": "Bílá vlajka s červeným kruhem uprostřed.",
        "odpoved": "Japonsko",
        "vlajka": "jp"
      },
      {
        "otazka": "Červené okraje, bílý střed a červený javorový list.",
        "odpoved": "Kanada",
        "vlajka": "ca"
      },
      {
        "otazka": "Vodorovné pruhy žlutá, zelená a červená.",
        "odpoved": "Litva",
        "vlajka": "lt"
      },
      {
        "otazka": "Vodorovné pruhy červená, bílá a zelená. Evropský stát.",
        "odpoved": "Maďarsko",
        "vlajka": "hu"
      },
      {
        "otazka": "Vodorovné pruhy černá, červená a zlatá.",
        "odpoved": "Německo",
        "vlajka": "de"
      },
      {
        "otazka": "Bílý pruh nahoře a červený dole.",
        "odpoved": "Polsko",
        "vlajka": "pl"
      },
      {
        "otazka": "Svislé pruhy modrá, žlutá a červená. Evropský stát.",
        "odpoved": "Rumunsko",
        "vlajka": "ro"
      },
      {
        "otazka": "Bílá, modrá a červená, erb s dvojkřížem.",
        "odpoved": "Slovensko",
        "vlajka": "sk"
      },
      {
        "otazka": "Červená vlajka s bílým půlměsícem a hvězdou.",
        "odpoved": "Turecko",
        "vlajka": "tr"
      },
      {
        "otazka": "Modrý pruh nahoře a žlutý dole.",
        "odpoved": "Ukrajina",
        "vlajka": "ua"
      },
      {
        "otazka": "Červená vlajka s velkou žlutou hvězdou.",
        "odpoved": "Vietnam",
        "vlajka": "vn"
      },
      {
        "otazka": "Zelená vlajka, v rohu orel a pruhy červená, černá a oranžová.",
        "odpoved": "Zambie",
        "vlajka": "zm"
      },
      {
        "otazka": "Modrá vlajka s britskou vlajkou v rohu a bílými hvězdami.",
        "odpoved": "Austrálie",
        "vlajka": "au"
      },
      {
        "otazka": "Zelená vlajka, žlutý kosočtverec a modrý kruh s hvězdami.",
        "odpoved": "Brazílie",
        "vlajka": "br"
      },
      {
        "otazka": "Bílý a červený pruh, modrý trojúhelník u žerdi.",
        "odpoved": "Česko",
        "vlajka": "cz"
      },
      {
        "otazka": "Bílý kříž, modré a červené čtvrtiny, uprostřed erb.",
        "odpoved": "Dominikánská republika",
        "vlajka": "do"
      },
      {
        "otazka": "Vodorovné pruhy modrá, černá a bílá.",
        "odpoved": "Estonsko",
        "vlajka": "ee"
      },
      {
        "otazka": "Bílá vlajka s modrým křížem.",
        "odpoved": "Finsko",
        "vlajka": "fi"
      },
      {
        "otazka": "Červená, žlutá a zelená, uprostřed černá hvězda.",
        "odpoved": "Ghana",
        "vlajka": "gh"
      },
      {
        "otazka": "Červená, bílá a modrá, uprostřed erb se šachovnicí.",
        "odpoved": "Chorvatsko",
        "vlajka": "hr"
      },
      {
        "otazka": "Oranžová, bílá a zelená, uprostřed modré kolo.",
        "odpoved": "Indie",
        "vlajka": "in"
      },
      {
        "otazka": "Černé a zelené trojúhelníky, zlaté písmeno X.",
        "odpoved": "Jamajka",
        "vlajka": "jm"
      },
      {
        "otazka": "Modré a bílé pruhy, červený trojúhelník s hvězdou.",
        "odpoved": "Kuba",
        "vlajka": "cu"
      },
      {
        "otazka": "Tmavě červená vlajka s úzkým bílým pruhem.",
        "odpoved": "Lotyšsko",
        "vlajka": "lv"
      },
      {
        "otazka": "Zelená, bílá a červená, uprostřed orel na kaktusu.",
        "odpoved": "Mexiko",
        "vlajka": "mx"
      },
      {
        "otazka": "Červená vlajka s modrým křížem lemovaným bíle.",
        "odpoved": "Norsko",
        "vlajka": "no"
      },
      {
        "otazka": "Zelená a červená část, uprostřed erb s kruhem.",
        "odpoved": "Portugalsko",
        "vlajka": "pt"
      },
      {
        "otazka": "Červený, bílý a červený vodorovný pruh.",
        "odpoved": "Rakousko",
        "vlajka": "at"
      },
      {
        "otazka": "Bílá, modrá a červená, erb s horou Triglav.",
        "odpoved": "Slovinsko",
        "vlajka": "si"
      },
      {
        "otazka": "Červená vlajka, bílý kruh a v něm půlměsíc s hvězdou.",
        "odpoved": "Tunisko",
        "vlajka": "tn"
      },
      {
        "otazka": "Černé, žluté a červené pruhy, uprostřed jeřáb.",
        "odpoved": "Uganda",
        "vlajka": "ug"
      },
      {
        "otazka": "Žlutá, modrá a červená, hvězdy uprostřed.",
        "odpoved": "Venezuela",
        "vlajka": "ve"
      },
      {
        "otazka": "Červená vlajka s černým dvouhlavým orlem.",
        "odpoved": "Albánie",
        "vlajka": "al"
      },
      {
        "otazka": "Vodorovné pruhy bílá, zelená a červená.",
        "odpoved": "Bulharsko",
        "vlajka": "bg"
      },
      {
        "otazka": "Červená vlajka se zlatým orlem uprostřed.",
        "odpoved": "Černá Hora",
        "vlajka": "me"
      },
      {
        "otazka": "Světle modrá a zelená, bílý trojúhelník s červenou hvězdou.",
        "odpoved": "Džibutsko",
        "vlajka": "dj"
      },
      {
        "otazka": "Žlutý, modrý a červený pruh, uprostřed erb. Jihoamerický stát.",
        "odpoved": "Ekvádor",
        "vlajka": "ec"
      },
      {
        "otazka": "Modrý a červený pruh, bílý trojúhelník se sluncem.",
        "odpoved": "Filipíny",
        "vlajka": "ph"
      },
      {
        "otazka": "Vodorovné pruhy zelená, žlutá a modrá.",
        "odpoved": "Gabon",
        "vlajka": "ga"
      },
      {
        "otazka": "Vodorovné pruhy modrá a červená, uprostřed erb.",
        "odpoved": "Haiti",
        "vlajka": "ht"
      },
      {
        "otazka": "Svislé pruhy zelená, bílá a oranžová.",
        "odpoved": "Irsko",
        "vlajka": "ie"
      },
      {
        "otazka": "Černá, bílá a zelená, červený trojúhelník s hvězdou.",
        "odpoved": "Jordánsko",
        "vlajka": "jo"
      },
      {
        "otazka": "Kaštanová a bílá část se zubatou hranicí.",
        "odpoved": "Katar",
        "vlajka": "qa"
      },
      {
        "otazka": "Vodorovné pruhy červená, bílá a světle modrá.",
        "odpoved": "Lucembursko",
        "vlajka": "lu"
      },
      {
        "otazka": "Bílá a červená polovina, kříž v rohu.",
        "odpoved": "Malta",
        "vlajka": "mt"
      },
      {
        "otazka": "Vodorovné pruhy červená, bílá a modrá.",
        "odpoved": "Nizozemsko",
        "vlajka": "nl"
      },
      {
        "otazka": "Červený svislý pruh, bílé a zelené pole, emblém v rohu.",
        "odpoved": "Omán",
        "vlajka": "om"
      },
      {
        "otazka": "Svislé pruhy červená, bílá a červená.",
        "odpoved": "Peru",
        "vlajka": "pe"
      },
      {
        "otazka": "Vodorovné pruhy bílá, modrá a červená.",
        "odpoved": "Rusko",
        "vlajka": "ru"
      },
      {
        "otazka": "Červená, modrá a bílá, uprostřed erb.",
        "odpoved": "Srbsko",
        "vlajka": "rs"
      },
      {
        "otazka": "Pruhy červená, bílá, modrá, bílá a červená.",
        "odpoved": "Thajsko",
        "vlajka": "th"
      },
      {
        "otazka": "Bílé a modré pruhy, v rohu zlaté slunce.",
        "odpoved": "Uruguay",
        "vlajka": "uy"
      },
      {
        "otazka": "Žlutá a bílá polovina, klíče a tiára.",
        "odpoved": "Vatikán",
        "vlajka": "va"
      },
      {
        "otazka": "Zelená a bílá polovina, červený půlměsíc s hvězdou.",
        "odpoved": "Alžírsko",
        "vlajka": "dz"
      },
      {
        "otazka": "Tyrkysové a žlutý pruh, černý trojúhelník u žerdi.",
        "odpoved": "Bahamy",
        "vlajka": "bs"
      },
      {
        "otazka": "Svislé pruhy modrá, žlutá a červená. Africký stát.",
        "odpoved": "Čad",
        "vlajka": "td"
      },
      {
        "otazka": "Zelená vlajka s křížem a papouškem uprostřed.",
        "odpoved": "Dominika",
        "vlajka": "dm"
      },
      {
        "otazka": "Zelená, žlutá a červená, uprostřed modrý kruh s hvězdou.",
        "odpoved": "Etiopie",
        "vlajka": "et"
      },
      {
        "otazka": "Světle modrá vlajka s britskou vlajkou v rohu a štítem.",
        "odpoved": "Fidži",
        "vlajka": "fj"
      },
      {
        "otazka": "Červená, modrá a zelená s bílými proužky mezi nimi.",
        "odpoved": "Gambie",
        "vlajka": "gm"
      },
      {
        "otazka": "Modrý čtverec s bílou hvězdou, bílé a červené pole.",
        "odpoved": "Chile",
        "vlajka": "cl"
      },
      {
        "otazka": "Modrá vlajka s bílým a červeným křížem.",
        "odpoved": "Island",
        "vlajka": "is"
      },
      {
        "otazka": "Bílá vlajka s červeno-modrým kruhem a černými znaky v rozích.",
        "odpoved": "Jižní Korea",
        "vlajka": "kr"
      },
      {
        "otazka": "Tyrkysová vlajka se žlutým sluncem a orlem.",
        "odpoved": "Kazachstán",
        "vlajka": "kz"
      },
      {
        "otazka": "Červené pruhy, bílý střed a zelený cedr.",
        "odpoved": "Libanon",
        "vlajka": "lb"
      },
      {
        "otazka": "Červená vlajka se zelenou pěticípou hvězdou.",
        "odpoved": "Maroko",
        "vlajka": "ma"
      },
      {
        "otazka": "Modrá vlajka s britskou vlajkou v rohu a červenými hvězdami.",
        "odpoved": "Nový Zéland",
        "vlajka": "nz"
      },
      {
        "otazka": "Zelená vlajka s bílým pruhem, půlměsícem a hvězdou.",
        "odpoved": "Pákistán",
        "vlajka": "pk"
      },
      {
        "otazka": "Modrý, žlutý a zelený pruh, v rohu slunce.",
        "odpoved": "Rwanda",
        "vlajka": "rw"
      },
      {
        "otazka": "Svislé pruhy zelená, žlutá a červená, zelená hvězda.",
        "odpoved": "Senegal",
        "vlajka": "sn"
      },
      {
        "otazka": "Zelená a modrá, černý šikmý pruh se žlutými lemy.",
        "odpoved": "Tanzanie",
        "vlajka": "tz"
      },
      {
        "otazka": "Červené a bílé pruhy, modré pole s bílými hvězdami.",
        "odpoved": "USA",
        "vlajka": "us"
      },
      {
        "otazka": "Modrá vlajka s červenými a bílými kříži, Union Jack.",
        "odpoved": "Velká Británie",
        "vlajka": "gb"
      },
      {
        "otazka": "Pruhy zelená, žlutá, červená a černá, bílý trojúhelník s hvězdou a ptákem.",
        "odpoved": "Zimbabwe",
        "vlajka": "zw"
      }
    ]
  },
  {
    "tema": "Dějepis",
    "nazev": "Doba Karla IV.",
    "zasobnik": [
      {
        "otazka": "Jak se jmenovala třetí manželka Karla IV., matka Václava IV.?",
        "odpoved": "Anna Svídnická"
      },
      {
        "otazka": "Jak se jmenovala první manželka Karla IV., francouzská princezna?",
        "odpoved": "Blanka z Valois"
      },
      {
        "otazka": "Kterému království vládl Karel IV. jako český král?",
        "odpoved": "České království"
      },
      {
        "otazka": "Jak se nazývalo sídlo panovníka s jeho družinou a úředníky?",
        "odpoved": "Dvůr"
      },
      {
        "otazka": "Jak se jmenovala matka Karla IV. z rodu Přemyslovců?",
        "odpoved": "Eliška Přemyslovna"
      },
      {
        "otazka": "V které zemi byl Karel IV. jako chlapec vychováván na královském dvoře?",
        "odpoved": "Francie"
      },
      {
        "otazka": "V jakém uměleckém slohu se za Karla IV. stavěly chrámy s lomenými oblouky?",
        "odpoved": "Gotika"
      },
      {
        "otazka": "Jak se říká zdi na Petříně, kterou Karel IV. nechal postavit i jako práci pro chudé?",
        "odpoved": "Hladová zeď"
      },
      {
        "otazka": "Jak se jmenuje velký chrám na Pražském hradě, jehož stavbu Karel IV. podporoval?",
        "odpoved": "Chrám svatého Víta"
      },
      {
        "otazka": "Do které země jel Karel IV. do Říma pro císařskou korunu?",
        "odpoved": "Itálie"
      },
      {
        "otazka": "Jak se jmenoval otec Karla IV., český král padlý u Kresčaku?",
        "odpoved": "Jan Lucemburský"
      },
      {
        "otazka": "Jak se jmenuje kamenný most přes Vltavu v Praze pojmenovaný po Karlovi IV.?",
        "odpoved": "Karlův most"
      },
      {
        "otazka": "Z kterého rodu pocházel Karel IV.?",
        "odpoved": "Lucemburkové"
      },
      {
        "otazka": "Která země vedle Čech patřila ke Koruně české a jejím centrem bylo Brno?",
        "odpoved": "Morava"
      },
      {
        "otazka": "Jakou novou pražskou čtvrť Karel IV. založil v roce 1348?",
        "odpoved": "Nové Město pražské"
      },
      {
        "otazka": "Jakou přezdívku dostal Karel IV. za péči o české země?",
        "odpoved": "Otec vlasti"
      },
      {
        "otazka": "Které město bylo za Karla IV. hlavním městem říše a sídelním městem císaře?",
        "odpoved": "Praha"
      },
      {
        "otazka": "V kterém městě byl Karel IV. v roce 1355 korunován císařem?",
        "odpoved": "Řím"
      },
      {
        "otazka": "Jak se jmenovala říše, jejímž císařem se Karel IV. stal?",
        "odpoved": "Svatá říše římská"
      },
      {
        "otazka": "Jak se jmenovalo rytířské klání s kopími na koních?",
        "odpoved": "Turnaj"
      },
      {
        "otazka": "Kterou vysokou školu Karel IV. založil v Praze v roce 1348?",
        "odpoved": "Univerzita Karlova"
      },
      {
        "otazka": "Jak se jmenoval syn Karla IV., který po něm nastoupil na český trůn?",
        "odpoved": "Václav IV."
      },
      {
        "otazka": "Jak se jmenuje Karlův slavný zákoník říše z roku 1356 s pečetí ze zlata?",
        "odpoved": "Zlatá bula"
      },
      {
        "otazka": "Jak se česky nazývá vlastní životopis Karla IV. zvaný Vita Caroli?",
        "odpoved": "Životopis Karla IV."
      },
      {
        "otazka": "Jak se jmenoval první pražský arcibiskup a Karlův rádce?",
        "odpoved": "Arnošt z Pardubic"
      },
      {
        "otazka": "Kterou zemi na severu Karel IV. získal pro Korunu českou a jejím centrem byl Berlín?",
        "odpoved": "Braniborsko"
      },
      {
        "otazka": "Jaký nejvyšší titul získal Karel IV. v Římě v roce 1355?",
        "odpoved": "Císař"
      },
      {
        "otazka": "Čím je vykládaná kaple svatého Kříže na Karlštejně?",
        "odpoved": "Drahými kameny"
      },
      {
        "otazka": "Jak se jmenuje pražský klášter, který Karel IV. založil pro slovanské mnichy?",
        "odpoved": "Emauzy"
      },
      {
        "otazka": "Jak se říká malbám nanášeným na čerstvou omítku, jaké zdobí Karlštejn?",
        "odpoved": "Fresky"
      },
      {
        "otazka": "Jak se jmenovala stříbrná mince ražená v Kutné Hoře?",
        "odpoved": "Groš"
      },
      {
        "otazka": "Jak se jmenuje pražská čtvrť kolem Pražského hradu?",
        "odpoved": "Hradčany"
      },
      {
        "otazka": "Jak se říkalo strážcům jihozápadní hranice Čech u Domažlic?",
        "odpoved": "Chodové"
      },
      {
        "otazka": "Jak se latinsky řekne císař?",
        "odpoved": "Imperátor"
      },
      {
        "otazka": "Jak se jmenoval dědeček Karla IV., císař z rodu Lucemburků?",
        "odpoved": "Jindřich VII. Lucemburský"
      },
      {
        "otazka": "Ve kterém městě se těžilo stříbro a razily pražské groše?",
        "odpoved": "Kutná Hora"
      },
      {
        "otazka": "Kterou zemi na sever od Čech Karel IV. připojil ke Koruně české?",
        "odpoved": "Lužice"
      },
      {
        "otazka": "Jak se jmenoval francouzský stavitel, který začal stavět chrám svatého Víta?",
        "odpoved": "Matyáš z Arrasu"
      },
      {
        "otazka": "Ve kterém německém městě byla vydána první část Zlaté buly?",
        "odpoved": "Norimberk"
      },
      {
        "otazka": "Které moravské město bylo sídlem biskupa?",
        "odpoved": "Olomouc"
      },
      {
        "otazka": "Jak se jmenoval slavný stavitel Karlova mostu a chrámu svatého Víta?",
        "odpoved": "Petr Parléř"
      },
      {
        "otazka": "Jak se říká vzácným ostatkům svatých, které Karel IV. sbíral a ukládal na Karlštejně?",
        "odpoved": "Relikvie"
      },
      {
        "otazka": "Která země s centrem ve Vratislavi patřila za Karla IV. ke Koruně české?",
        "odpoved": "Slezsko"
      },
      {
        "otazka": "Jak se jmenuje chrám na Staroměstském náměstí, jehož stavba začala za Karla IV.?",
        "odpoved": "Týnský chrám"
      },
      {
        "otazka": "Které království na východ od Moravy sousedilo s českými zeměmi?",
        "odpoved": "Uherské království"
      },
      {
        "otazka": "Přes kterou řeku vede v Praze Karlův most?",
        "odpoved": "Vltava"
      },
      {
        "otazka": "Jak se jmenoval mladší syn Karla IV., pozdější císař a český král?",
        "odpoved": "Zikmund Lucemburský"
      },
      {
        "otazka": "Jak se jmenuje královský hrad u Točníka ve středních Čechách?",
        "odpoved": "Žebrák"
      }
    ]
  },
  {
    "tema": "Dějepis",
    "nazev": "Husitství",
    "zasobnik": [
      {
        "otazka": "Jak se říkalo radikální husitské skupině, která chtěla žít jako první křesťané?",
        "odpoved": "Adamité"
      },
      {
        "otazka": "Jak se jmenuje slavná bitva roku 1420, v níž Jan Žižka ubránil pražský vrch?",
        "odpoved": "Bitva na Vítkově"
      },
      {
        "otazka": "Jak se jmenoval husitský program ve čtyřech bodech?",
        "odpoved": "Čtyři pražské artikuly"
      },
      {
        "otazka": "U kterého města křižáci v roce 1431 utekli před husity, aniž by pořádně bojovali?",
        "odpoved": "Domažlice"
      },
      {
        "otazka": "Podle čeho měl Jan Hus kázat a žít, podle čeho se řídí křesťanská víra?",
        "odpoved": "Evangelium"
      },
      {
        "otazka": "Které fakulty pražské univerzity byl Jan Hus děkanem?",
        "odpoved": "Filozofická fakulta"
      },
      {
        "otazka": "Jakou stříbrnou mincí se platilo v husitských Čechách?",
        "odpoved": "Groš"
      },
      {
        "otazka": "Jak se říkalo stoupencům Jana Husa?",
        "odpoved": "Husité"
      },
      {
        "otazka": "Co přijímali věřící při husitském přijímání pod obojí?",
        "odpoved": "Chléb a víno"
      },
      {
        "otazka": "Jak se říká církevnímu trestu, který zakazoval bohoslužby ve městě?",
        "odpoved": "Interdikt"
      },
      {
        "otazka": "Jak se jmenoval kazatel upálený v Kostnici v roce 1415?",
        "odpoved": "Jan Hus"
      },
      {
        "otazka": "Jaký symbol měli husité na praporech jako znamení přijímání pod obojí?",
        "odpoved": "Kalich"
      },
      {
        "otazka": "U kterého města byli radikální husité poraženi v roce 1434?",
        "odpoved": "Lipany"
      },
      {
        "otazka": "Jak se říká veřejnému prohlášení, v němž husité vysvětlovali svůj program?",
        "odpoved": "Manifest"
      },
      {
        "otazka": "Co Jan Hus především požadoval po církvi?",
        "odpoved": "Nápravu církve"
      },
      {
        "otazka": "Jak se říkalo východočeským husitům podle hory Oreb?",
        "odpoved": "Orebité"
      },
      {
        "otazka": "Jak se jmenoval husitský vojevůdce zvaný Holý, který vedl vojsko po Žižkově smrti?",
        "odpoved": "Prokop Holý"
      },
      {
        "otazka": "Jak se nazývá hnutí za nápravu církve, jehož předchůdcem byl Jan Hus?",
        "odpoved": "Reformace"
      },
      {
        "otazka": "U kterého jihočeského místa Jan Žižka v roce 1420 porazil královské vojsko u rybníka?",
        "odpoved": "Sudoměř"
      },
      {
        "otazka": "Jak se jmenuje jihočeské město založené husity v roce 1420?",
        "odpoved": "Tábor"
      },
      {
        "otazka": "Jak se cizím slovem říkalo husitům přijímajícím pod obojí?",
        "odpoved": "Utraquisté"
      },
      {
        "otazka": "Jak se jmenovala husitská obrana z vozů spojených řetězy?",
        "odpoved": "Vozová hradba"
      },
      {
        "otazka": "Jak se jmenoval král a císař, proti kterému husité bojovali?",
        "odpoved": "Zikmund Lucemburský"
      },
      {
        "otazka": "Jak se jmenoval husitský vojevůdce z Trocnova, který nikdy neprohrál bitvu?",
        "odpoved": "Žižka"
      },
      {
        "otazka": "Jak se říká chudobě podle vzoru apoštolů, kterou Hus žádal po kněžích?",
        "odpoved": "Apoštolská chudoba"
      },
      {
        "otazka": "Jak se jmenují dohody husitů s církevním sněmem, které jim dovolily kalich?",
        "odpoved": "Bazilejská kompaktáta"
      },
      {
        "otazka": "Ve kterém městě se v roce 1421 sešel husitský sněm, který sesadil Zikmunda?",
        "odpoved": "Čáslav"
      },
      {
        "otazka": "Jakou palnou zbraň husité používali vedle kuší a cepů?",
        "odpoved": "Dělo"
      },
      {
        "otazka": "Jak se říká vyloučení z církve, které postihlo Jana Husa?",
        "odpoved": "Exkomunikace"
      },
      {
        "otazka": "Kdo měl podle Jana Husa žít v chudobě a poctivě kázat?",
        "odpoved": "Faráři"
      },
      {
        "otazka": "K kterému baltskému přístavnímu městu došli husité při spanilé jízdě v roce 1433?",
        "odpoved": "Gdaňsk"
      },
      {
        "otazka": "Které východočeské město bylo centrem orebitů?",
        "odpoved": "Hradec Králové"
      },
      {
        "otazka": "Které východočeské město patřilo mezi husitská města?",
        "odpoved": "Chrudim"
      },
      {
        "otazka": "Jak se cizím slovem říká odpustkům, proti nimž Jan Hus vystoupil?",
        "odpoved": "Indulgencie"
      },
      {
        "otazka": "Jak se jmenoval husitský kněz zvolený pražským arcibiskupem, kterého papež neuznal?",
        "odpoved": "Jan z Rokycany"
      },
      {
        "otazka": "Ve kterém městě u Bodamského jezera byl Jan Hus upálen?",
        "odpoved": "Kostnice"
      },
      {
        "otazka": "Které severočeské město na Ohři bylo husitským městem?",
        "odpoved": "Louny"
      },
      {
        "otazka": "Jak se jmenoval jeden ze zakladatelů Tábora, který zemřel v roce 1420?",
        "odpoved": "Mikuláš z Husi"
      },
      {
        "otazka": "Ve které části Prahy došlo v roce 1419 k první pražské defenestraci?",
        "odpoved": "Nové Město pražské"
      },
      {
        "otazka": "Proti čemu Jan Hus vystoupil v roce 1412, když se prodávalo odpuštění trestů za hříchy?",
        "odpoved": "Odpustky"
      },
      {
        "otazka": "Čím si husité dodávali odvahu, například zpěvem Ktož jsú boží bojovníci?",
        "odpoved": "Písní"
      },
      {
        "otazka": "Jak se jmenoval husitský pán, který jako poslední vzdoroval na hradě Sion?",
        "odpoved": "Roháč z Dubé"
      },
      {
        "otazka": "Jak se jmenoval hrad Jana Roháče z Dubé dobytý v roce 1437?",
        "odpoved": "Sion"
      },
      {
        "otazka": "Ve které jihočeské vsi se narodil Jan Žižka?",
        "odpoved": "Trocnov"
      },
      {
        "otazka": "U kterého severočeského města husité v roce 1426 drtivě porazili křižáky?",
        "odpoved": "Ústí nad Labem"
      },
      {
        "otazka": "Který český král zemřel v roce 1419 krátce po první pražské defenestraci?",
        "odpoved": "Václav IV."
      },
      {
        "otazka": "Jak se jmenoval litevský kníže, který se stal husitským správcem Čech?",
        "odpoved": "Zikmund Korybutovič"
      },
      {
        "otazka": "Které severočeské město patřilo mezi husitská města a proslulo chmelem?",
        "odpoved": "Žatec"
      }
    ]
  },
  {
    "tema": "Dějepis",
    "nazev": "Obecný dějepis",
    "zasobnik": [
      {
        "otazka": "Makedonský král, který dobyl Perskou říši a založil města nesoucí jeho jméno.",
        "odpoved": "Alexandr Veliký"
      },
      {
        "otazka": "Východní pokračovatelka Římské říše s hlavním městem Konstantinopolí.",
        "odpoved": "Byzantská říše"
      },
      {
        "otazka": "Římský vojevůdce a politik zavražděný o březnových idách roku 44 př. n. l.",
        "odpoved": "Caesar"
      },
      {
        "otazka": "Řada panovníků pocházejících z téhož rodu.",
        "odpoved": "Dynastie"
      },
      {
        "otazka": "Starověká civilizace u řeky Nilu známá pyramidami a faraony.",
        "odpoved": "Egypt"
      },
      {
        "otazka": "Titul panovníka starověkého Egypta.",
        "odpoved": "Faraon"
      },
      {
        "otazka": "Bojovník, který ve starém Římě zápasil v aréně před diváky.",
        "odpoved": "Gladiátor"
      },
      {
        "otazka": "Opevněné sídlo panovníka nebo šlechtice ve středověku.",
        "odpoved": "Hrad"
      },
      {
        "otazka": "Babylonský král známý jedním z nejstarších zachovaných zákoníků.",
        "odpoved": "Chammurapi"
      },
      {
        "otazka": "Původní obyvatelé Ameriky před příchodem Evropanů.",
        "odpoved": "Indiáni"
      },
      {
        "otazka": "Město posvátné pro judaismus, křesťanství i islám.",
        "odpoved": "Jeruzalém"
      },
      {
        "otazka": "Poslední egyptská královna z rodu Ptolemaiovců.",
        "odpoved": "Kleopatra"
      },
      {
        "otazka": "Italský renesanční umělec a vynálezce, autor Mony Lisy.",
        "odpoved": "Leonardo da Vinci"
      },
      {
        "otazka": "Území mezi řekami Eufrat a Tigris, kolébka prvních měst.",
        "odpoved": "Mezopotámie"
      },
      {
        "otazka": "Řeka, na jejímž břehu vznikla egyptská civilizace.",
        "odpoved": "Nil"
      },
      {
        "otazka": "Sportovní slavnosti konané ve starém Řecku v Olympii.",
        "odpoved": "Olympijské hry"
      },
      {
        "otazka": "Obrovská kamenná hrobka egyptských panovníků ve tvaru jehlanu.",
        "odpoved": "Pyramida"
      },
      {
        "otazka": "Město, které se stalo centrem rozsáhlé starověké říše v Itálii.",
        "odpoved": "Řím"
      },
      {
        "otazka": "Řecký městský stát proslulý přísnou vojenskou výchovou.",
        "odpoved": "Sparta"
      },
      {
        "otazka": "Mladý egyptský faraon, jehož téměř neporušená hrobka byla objevena roku 1922.",
        "odpoved": "Tutanchamon"
      },
      {
        "otazka": "Malby zvířat na stěnách pravěkých jeskyní jsou nejstarším dokladem lidského…",
        "odpoved": "Umění"
      },
      {
        "otazka": "Severští mořeplavci a válečníci z raného středověku.",
        "odpoved": "Vikingové"
      },
      {
        "otazka": "Normanský vévoda, který roku 1066 dobyl Anglii.",
        "odpoved": "Wilhelm Dobyvatel"
      },
      {
        "otazka": "Stupňovitá chrámová věž ve staré Mezopotámii.",
        "odpoved": "Zikkurat"
      },
      {
        "otazka": "Kov, jehož zpracování dalo jméno době následující po době bronzové.",
        "odpoved": "Železo"
      },
      {
        "otazka": "Řecký městský stát, kde se rozvinula raná demokracie a filozofie.",
        "odpoved": "Athény"
      },
      {
        "otazka": "Slitina mědi a cínu, z níž se vyráběly nástroje a zbraně doby bronzové.",
        "odpoved": "Bronz"
      },
      {
        "otazka": "Země ve východní Asii, kde byl vynalezen papír i střelný prach.",
        "odpoved": "Čína"
      },
      {
        "otazka": "Řecké posvátné místo s věštírnou boha Apollóna.",
        "odpoved": "Delfy"
      },
      {
        "otazka": "Starověký národ v Itálii, který ovlivnil Římany stavbami i náboženstvím.",
        "odpoved": "Etruskové"
      },
      {
        "otazka": "Starověký národ mořeplavců a obchodníků ze Středomoří, tvůrci hláskového písma.",
        "odpoved": "Féničané"
      },
      {
        "otazka": "Keltští obyvatelé dnešní Francie, které dobyl Caesar.",
        "odpoved": "Galové"
      },
      {
        "otazka": "Kartaginský vojevůdce, který převedl vojsko i slony přes Alpy.",
        "odpoved": "Hannibal"
      },
      {
        "otazka": "Egyptský faraon, pro něhož byla postavena největší pyramida v Gíze.",
        "odpoved": "Cheops"
      },
      {
        "otazka": "Země v jižní Asii u řek Indus a Ganga, domov hinduismu a buddhismu.",
        "odpoved": "Indie"
      },
      {
        "otazka": "Jedno z nejstarších měst světa u řeky Jordán.",
        "odpoved": "Jericho"
      },
      {
        "otazka": "Mořeplavec, který roku 1492 doplul k Americe v domnění, že dosáhl Indie.",
        "odpoved": "Kryštof Kolumbus"
      },
      {
        "otazka": "Starověký národ v Malé Asii, který jako první razil mince.",
        "odpoved": "Lydové"
      },
      {
        "otazka": "Zabalzamované tělo zemřelého uchovávané zejména ve starém Egyptě.",
        "odpoved": "Mumie"
      },
      {
        "otazka": "Severští válečníci, kteří roku 1066 dobývali Anglii a osídlili Normandii.",
        "odpoved": "Normané"
      },
      {
        "otazka": "Objev, díky němuž pravěcí lidé vařili jídlo, zahřívali se a odháněli zvěř.",
        "odpoved": "Oheň"
      },
      {
        "otazka": "Sumerové v Mezopotámii vynalezli klínové…",
        "odpoved": "Písmo"
      },
      {
        "otazka": "Období znovuzrození umění a věd v Evropě v 15. a 16. století.",
        "odpoved": "Renesance"
      },
      {
        "otazka": "Japonský válečník ve službách pána, vázaný přísným kodexem cti.",
        "odpoved": "Samuraj"
      },
      {
        "otazka": "Starověké město, o jehož obléhání vypráví Homérova Ilias.",
        "odpoved": "Trója"
      },
      {
        "otazka": "Starověké sumerské město v Mezopotámii se zikkuratem.",
        "odpoved": "Ur"
      },
      {
        "otazka": "Ve středověkém lenním systému sliboval věrnost pánovi a dostával od něj půdu.",
        "odpoved": "Vazal"
      },
      {
        "otazka": "Pěstování plodin a chov zvířat, které lidem umožnily usadit se na jednom místě.",
        "odpoved": "Zemědělství"
      },
      {
        "otazka": "Starověký národ, jehož dějiny a víru popisuje Starý zákon.",
        "odpoved": "Židé"
      }
    ]
  },
  {
    "tema": "Dějepis",
    "nazev": "20. století",
    "zasobnik": [
      {
        "otazka": "Americká vesmírná mise, při níž roku 1969 lidé poprvé přistáli na Měsíci.",
        "odpoved": "Apollo 11"
      },
      {
        "otazka": "Stavba, která od roku 1961 do roku 1989 dělila hlavní město Německa.",
        "odpoved": "Berlínská zeď"
      },
      {
        "otazka": "Ukrajinské město u jaderné elektrárny, kde roku 1986 došlo k havárii.",
        "odpoved": "Černobyl"
      },
      {
        "otazka": "Největší válečný konflikt v dějinách, trvající v letech 1939–1945.",
        "odpoved": "Druhá světová válka"
      },
      {
        "otazka": "Americký zpěvák přezdívaný král rokenrolu.",
        "odpoved": "Elvis Presley"
      },
      {
        "otazka": "Americký automobil vyráběný od roku 1908 ve velkých sériích na pásové lince.",
        "odpoved": "Ford Model T"
      },
      {
        "otazka": "První člověk ve vesmíru, sovětský kosmonaut z roku 1961.",
        "odpoved": "Gagarin"
      },
      {
        "otazka": "Japonské město, na něž byla 6. srpna 1945 svržena atomová bomba.",
        "odpoved": "Hirošima"
      },
      {
        "otazka": "Britský premiér, který vedl Spojené království během druhé světové války.",
        "odpoved": "Churchill"
      },
      {
        "otazka": "Celosvětová počítačová síť, která se v 90. letech rozšířila mezi veřejnost.",
        "odpoved": "Internet"
      },
      {
        "otazka": "Zbraň nesmírné ničivé síly poprvé použitá roku 1945.",
        "odpoved": "Jaderná bomba"
      },
      {
        "otazka": "Americký prezident zavražděný roku 1963 v Dallasu.",
        "odpoved": "Kennedy"
      },
      {
        "otazka": "Americký pilot, který roku 1927 jako první sám přeletěl Atlantik.",
        "odpoved": "Lindbergh"
      },
      {
        "otazka": "Jihoafrický bojovník proti apartheidu a pozdější prezident.",
        "odpoved": "Mandela"
      },
      {
        "otazka": "Vojenská aliance založená roku 1949, jejímž členem je i Česko.",
        "odpoved": "NATO"
      },
      {
        "otazka": "Mezinárodní organizace založená roku 1945 pro udržování míru, zkratkou OSN.",
        "odpoved": "Organizace spojených národů"
      },
      {
        "otazka": "Válka v letech 1914–1918, po níž vzniklo Československo.",
        "odpoved": "První světová válka"
      },
      {
        "otazka": "Vynález, díky němuž lidé od 20. let poslouchali zprávy a hudbu doma bez drátů.",
        "odpoved": "Rozhlas"
      },
      {
        "otazka": "První umělá družice Země vypuštěná Sovětským svazem roku 1957.",
        "odpoved": "Sputnik"
      },
      {
        "otazka": "Luxusní loď, která se roku 1912 potopila po srážce s ledovcem.",
        "odpoved": "Titanic"
      },
      {
        "otazka": "Dokument o právech všech lidí přijatý OSN roku 1948.",
        "odpoved": "Univerzální deklarace lidských práv"
      },
      {
        "otazka": "Hluboká hospodářská krize, která začala krachem na burze roku 1929.",
        "odpoved": "Velká hospodářská krize"
      },
      {
        "otazka": "Slavný hudební festival roku 1969 v americkém státě New York.",
        "odpoved": "Woodstock"
      },
      {
        "otazka": "Stát vzniklý roku 1949 z americké, britské a francouzské okupační zóny Německa.",
        "odpoved": "Západní Německo"
      },
      {
        "otazka": "Pomyslná hranice mezi demokratickým Západem a komunistickým Východem za studené války.",
        "odpoved": "Železná opona"
      },
      {
        "otazka": "Politika oddělování obyvatel podle rasy v Jihoafrické republice.",
        "odpoved": "Apartheid"
      },
      {
        "otazka": "Britská hudební skupina Johna Lennona a Paula McCartneyho.",
        "odpoved": "Beatles"
      },
      {
        "otazka": "Stát vyhlášený Mao Ce-tungem roku 1949.",
        "odpoved": "Čínská lidová republika"
      },
      {
        "otazka": "Proces, při němž kolonie získávaly nezávislost na evropských mocnostech.",
        "odpoved": "Dekolonizace"
      },
      {
        "otazka": "Společenství evropských států, jehož členem je od roku 2004 i Česká republika.",
        "odpoved": "Evropská unie"
      },
      {
        "otazka": "Totalitní směr založený na vůdci, nacionalismu a potlačování svobod.",
        "odpoved": "Fašismus"
      },
      {
        "otazka": "Indický vůdce, který prosazoval nenásilný odpor proti britské nadvládě.",
        "odpoved": "Gándhí"
      },
      {
        "otazka": "Diktátor nacistického Německa odpovědný za druhou světovou válku a holokaust.",
        "odpoved": "Hitler"
      },
      {
        "otazka": "Prohlášení československých disidentů z roku 1977 požadující dodržování lidských práv.",
        "odpoved": "Charta 77"
      },
      {
        "otazka": "Země, která roku 1947 získala nezávislost na Británii.",
        "odpoved": "Indie"
      },
      {
        "otazka": "Stát v Asii, který v prosinci 1941 zaútočil na Pearl Harbor.",
        "odpoved": "Japonsko"
      },
      {
        "otazka": "Válka v letech 1950–1953 mezi severní a jižní částí asijského poloostrova.",
        "odpoved": "Korejská válka"
      },
      {
        "otazka": "Vůdce bolševické revoluce v Rusku roku 1917.",
        "odpoved": "Lenin"
      },
      {
        "otazka": "První československý prezident, zakladatel státu roku 1918.",
        "odpoved": "Masaryk"
      },
      {
        "otazka": "Diktatura v Německu v letech 1933–1945 se nazývá…",
        "odpoved": "Nacismus"
      },
      {
        "otazka": "Hnutí, které v listopadu 1989 vedlo pokojnou cestu Československa k demokracii.",
        "odpoved": "Občanské fórum"
      },
      {
        "otazka": "Americký přístav na Havaji napadený Japonskem roku 1941.",
        "odpoved": "Pearl Harbor"
      },
      {
        "otazka": "Událost roku 1991, po níž vznikla řada samostatných států včetně Ruska a Ukrajiny.",
        "odpoved": "Rozpad Sovětského svazu"
      },
      {
        "otazka": "Diktátor Sovětského svazu, za něhož zahynuly miliony lidí v čistkách a hladomorech.",
        "odpoved": "Stalin"
      },
      {
        "otazka": "Přístroj, který se v 50. letech rozšířil do domácností a přinášel pohyblivý obraz.",
        "odpoved": "Televize"
      },
      {
        "otazka": "Měsíc a rok, kdy komunisté převzali moc v Československu.",
        "odpoved": "Únor 1948"
      },
      {
        "otazka": "Dlouhá válka v jihovýchodní Asii, do níž se v 60. letech zapojily USA.",
        "odpoved": "Válka ve Vietnamu"
      },
      {
        "otazka": "Událost roku 1948, při níž vznikl židovský stát na Blízkém východě.",
        "odpoved": "Založení Izraele"
      },
      {
        "otazka": "V Československu získaly volební právo roku 1920 stejně jako muži také…",
        "odpoved": "Ženy"
      }
    ]
  },
  {
    "tema": "Dějepis",
    "nazev": "Demokracie",
    "zasobnik": [
      {
        "otazka": "Starověké řecké město považované za kolébku demokracie.",
        "odpoved": "Athény"
      },
      {
        "otazka": "Obyčejný zákon, který není ústavním zákonem.",
        "odpoved": "Běžný zákon"
      },
      {
        "otazka": "Základní část ústavy označená číslem se nazývá…",
        "odpoved": "Článek"
      },
      {
        "otazka": "Vláda lidu, v níž občané rozhodují prostřednictvím zvolených zástupců.",
        "odpoved": "Demokracie"
      },
      {
        "otazka": "Zákonodárný orgán Evropské unie volený občany členských států.",
        "odpoved": "Evropský parlament"
      },
      {
        "otazka": "Skupina poslanců se společným politickým zaměřením v parlamentu.",
        "odpoved": "Frakce"
      },
      {
        "otazka": "Účelové překreslování volebních obvodů ve prospěch jedné strany.",
        "odpoved": "Gerrymandering"
      },
      {
        "otazka": "Způsob rozhodování, při němž lidé vyjadřují souhlas nebo nesouhlas.",
        "odpoved": "Hlasování"
      },
      {
        "otazka": "Zakládající dokument Organizace spojených národů z roku 1945.",
        "odpoved": "Charta OSN"
      },
      {
        "otazka": "Ochrana poslance před stíháním bez souhlasu sněmovny.",
        "odpoved": "Imunita"
      },
      {
        "otazka": "Pravidla pro jednání sněmovny se nazývají…",
        "odpoved": "Jednací řád"
      },
      {
        "otazka": "Spojení stran, které společně vytvoří vládu.",
        "odpoved": "Koalice"
      },
      {
        "otazka": "Práva, která náleží každému člověku, například právo na život a svobodu.",
        "odpoved": "Lidská práva"
      },
      {
        "otazka": "Oprávnění zvoleného zástupce zastupovat voliče po stanovenou dobu.",
        "odpoved": "Mandát"
      },
      {
        "otazka": "Text nového zákona předložený parlamentu ke schválení.",
        "odpoved": "Návrh zákona"
      },
      {
        "otazka": "Strany v parlamentu, které nejsou ve vládě a kontrolují ji.",
        "odpoved": "Opozice"
      },
      {
        "otazka": "Zákonodárný sbor státu; v Česku se skládá z Poslanecké sněmovny a Senátu.",
        "odpoved": "Parlament"
      },
      {
        "otazka": "Nejmenší počet členů, který musí být přítomen, aby mohlo hlasování platit.",
        "odpoved": "Quorum"
      },
      {
        "otazka": "Hlasování všech oprávněných občanů o důležité otázce.",
        "odpoved": "Referendum"
      },
      {
        "otazka": "Horní komora Parlamentu České republiky.",
        "odpoved": "Senát"
      },
      {
        "otazka": "Hlasování, při němž nikdo neví, jak kdo volil.",
        "odpoved": "Tajné hlasování"
      },
      {
        "otazka": "Základní zákon České republiky přijatý roku 1992.",
        "odpoved": "Ústava"
      },
      {
        "otazka": "Pravidelný způsob, jakým občané vybírají své zástupce.",
        "odpoved": "Volby"
      },
      {
        "otazka": "Pravidlo schválené parlamentem, které musí dodržovat všichni.",
        "odpoved": "Zákon"
      },
      {
        "otazka": "Návrh Senátu proti prezidentovi, o němž rozhoduje Ústavní soud, je ústavní…",
        "odpoved": "Žaloba"
      },
      {
        "otazka": "Více než polovina hlasů potřebná k rozhodnutí.",
        "odpoved": "Absolutní většina"
      },
      {
        "otazka": "Město, kde sídlí hlavní orgány Evropské unie.",
        "odpoved": "Brusel"
      },
      {
        "otazka": "Zákaz nebo omezování zveřejňování informací úřady.",
        "odpoved": "Cenzura"
      },
      {
        "otazka": "Rozdělení státní moci na zákonodárnou, výkonnou a soudní.",
        "odpoved": "Dělba moci"
      },
      {
        "otazka": "Výkonný orgán Evropské unie, který navrhuje evropské zákony.",
        "odpoved": "Evropská komise"
      },
      {
        "otazka": "Stát složený z více samosprávných celků, například Německo nebo USA.",
        "odpoved": "Federace"
      },
      {
        "otazka": "Protestní zastavení práce v celé zemi; v Československu proběhla 27. listopadu 1989.",
        "odpoved": "Generální stávka"
      },
      {
        "otazka": "Nejvyšší představitel kraje v České republice.",
        "odpoved": "Hejtman"
      },
      {
        "otazka": "Prohlášení z roku 1977, v němž disidenti žádali dodržování lidských práv.",
        "odpoved": "Charta 77"
      },
      {
        "otazka": "Podnět občanů k řešení veřejné věci, například petice nebo návrh.",
        "odpoved": "Iniciativa"
      },
      {
        "otazka": "Soustava soudů a právního řádu státu.",
        "odpoved": "Justice"
      },
      {
        "otazka": "Územní celek v Česku spravovaný hejtmanem a zastupitelstvem.",
        "odpoved": "Kraj"
      },
      {
        "otazka": "Dokument zaručující základní práva a svobody občanů v Česku.",
        "odpoved": "Listina základních práv a svobod"
      },
      {
        "otazka": "Správa obce jejími zvolenými zástupci.",
        "odpoved": "Místní samospráva"
      },
      {
        "otazka": "Zásada, že soudci rozhodují bez zásahů vlády a politiků.",
        "odpoved": "Nezávislost soudů"
      },
      {
        "otazka": "Základní jednotka místní samosprávy v Česku.",
        "odpoved": "Obec"
      },
      {
        "otazka": "Předseda vlády České republiky.",
        "odpoved": "Premiér"
      },
      {
        "otazka": "Plán příjmů a výdajů státu na jeden rok schvalovaný sněmovnou.",
        "odpoved": "Rozpočet"
      },
      {
        "otazka": "Nejvyšší představitel obce volený zastupitelstvem.",
        "odpoved": "Starosta"
      },
      {
        "otazka": "Otevřenost úřadů, aby občané viděli, jak rozhodují a utrácejí peníze.",
        "odpoved": "Transparentnost"
      },
      {
        "otazka": "Soud, který hlídá soulad zákonů s ústavou.",
        "odpoved": "Ústavní soud"
      },
      {
        "otazka": "Právo občana zúčastnit se voleb a být volen.",
        "odpoved": "Volební právo"
      },
      {
        "otazka": "Volený orgán obce nebo kraje.",
        "odpoved": "Zastupitelstvo"
      },
      {
        "otazka": "Písemné podněty, které občané podávají úřadům.",
        "odpoved": "Žádosti"
      },
      {
        "otazka": "Jak se jmenuje základní zákon státu, který určuje práva občanů a uspořádání moci?",
        "odpoved": "Ústava"
      },
      {
        "otazka": "Kdo je v České republice hlavou státu?",
        "odpoved": "Prezident"
      },
      {
        "otazka": "Jak často se v České republice volí Poslanecká sněmovna?",
        "odpoved": "Každé 4 roky"
      },
      {
        "otazka": "Kolik poslanců má Poslanecká sněmovna?",
        "odpoved": "200"
      },
      {
        "otazka": "Kolik senátorů má Senát Parlamentu ČR?",
        "odpoved": "81"
      },
      {
        "otazka": "Na jak dlouho se volí senátoři?",
        "odpoved": "Na 6 let"
      },
      {
        "otazka": "Od kolika let může občan ČR volit?",
        "odpoved": "Od 18 let"
      },
      {
        "otazka": "Jak se říká hlasování všech občanů o důležité otázce?",
        "odpoved": "Referendum"
      },
      {
        "otazka": "Co znamená zkratka EU?",
        "odpoved": "Evropská unie"
      },
      {
        "otazka": "Ve kterém městě sídlí Evropský parlament?",
        "odpoved": "Štrasburk (a Brusel)"
      },
      {
        "otazka": "Kolik členských států má Evropská unie?",
        "odpoved": "27"
      },
      {
        "otazka": "Kdy vstoupila Česká republika do Evropské unie?",
        "odpoved": "1. května 2004"
      },
      {
        "otazka": "Kdy vstoupila Česká republika do NATO?",
        "odpoved": "12. března 1999"
      },
      {
        "otazka": "Jak se jmenuje rozdělení moci na zákonodárnou, výkonnou a soudní?",
        "odpoved": "Dělba moci"
      },
      {
        "otazka": "Kdo vykonává zákonodárnou moc v ČR?",
        "odpoved": "Parlament (Poslanecká sněmovna a Senát)"
      },
      {
        "otazka": "Kdo vykonává výkonnou moc v ČR?",
        "odpoved": "Vláda a prezident"
      },
      {
        "otazka": "Kdo vykonává soudní moc v ČR?",
        "odpoved": "Soudy"
      },
      {
        "otazka": "Jak se jmenuje nejvyšší soudní orgán, který hlídá ústavnost zákonů?",
        "odpoved": "Ústavní soud"
      },
      {
        "otazka": "Kde sídlí Ústavní soud ČR?",
        "odpoved": "V Brně"
      },
      {
        "otazka": "Jak se říká právu každého vyjádřit svůj názor?",
        "odpoved": "Svoboda slova (svoboda projevu)"
      },
      {
        "otazka": "Jak se jmenuje dokument z roku 1991 o základních právech v ČR?",
        "odpoved": "Listina základních práv a svobod"
      },
      {
        "otazka": "Co je to cenzura?",
        "odpoved": "Omezování a zakazování informací a názorů státem"
      },
      {
        "otazka": "Jak se říká vládě lidu z řečtiny?",
        "odpoved": "Demokracie"
      },
      {
        "otazka": "Ze kterých řeckých slov vzniklo slovo demokracie?",
        "odpoved": "Démos (lid) a kratos (vláda)"
      },
      {
        "otazka": "Ve které zemi vznikla demokracie ve starověku?",
        "odpoved": "V Athénách (Řecko)"
      },
      {
        "otazka": "Kdo byl prvním prezidentem Československa?",
        "odpoved": "Tomáš Garrigue Masaryk"
      },
      {
        "otazka": "Kdy vzniklo samostatné Československo?",
        "odpoved": "28. října 1918"
      },
      {
        "otazka": "Kdy vznikla samostatná Česká republika?",
        "odpoved": "1. ledna 1993"
      },
      {
        "otazka": "Jak se jmenuje událost z listopadu 1989, která ukončila komunistickou vládu?",
        "odpoved": "Sametová revoluce"
      },
      {
        "otazka": "Který den slavíme Den boje za svobodu a demokracii?",
        "odpoved": "17. listopadu"
      },
      {
        "otazka": "Kdo byl prvním prezidentem České republiky?",
        "odpoved": "Václav Havel"
      },
      {
        "otazka": "Jak se jmenuje volba, při které se vybírá prezident?",
        "odpoved": "Prezidentská volba"
      },
      {
        "otazka": "Co musí kandidát na prezidenta získat, aby vyhrál v prvním kole?",
        "odpoved": "Více než polovinu platných hlasů"
      },
      {
        "otazka": "Jak se říká straně nebo hnutí, které sestavuje vládu?",
        "odpoved": "Vládní koalice (nebo vítězná strana)"
      },
      {
        "otazka": "Kdo jmenuje předsedu vlády?",
        "odpoved": "Prezident"
      },
      {
        "otazka": "Kdo schvaluje státní rozpočet?",
        "odpoved": "Poslanecká sněmovna"
      },
      {
        "otazka": "Jak se jmenuje kontrolní orgán hospodaření státu?",
        "odpoved": "Nejvyšší kontrolní úřad (NKÚ)"
      },
      {
        "otazka": "Co je to opozice?",
        "odpoved": "Strany, které nejsou ve vládě a kontrolují ji"
      },
      {
        "otazka": "Jak se říká tajnému hlasování ve volbách?",
        "odpoved": "Tajné volby (hlasování za plentou)"
      },
      {
        "otazka": "Kolik procent hlasů musí strana získat, aby se dostala do Poslanecké sněmovny?",
        "odpoved": "5 procent"
      },
      {
        "otazka": "Jak se jmenuje volební systém, kde se mandáty rozdělují podle podílu hlasů?",
        "odpoved": "Poměrný volební systém"
      },
      {
        "otazka": "Kdo volí starostu obce?",
        "odpoved": "Zastupitelstvo obce"
      },
      {
        "otazka": "Jak často se konají komunální volby?",
        "odpoved": "Každé 4 roky"
      },
      {
        "otazka": "Kolik krajů má Česká republika?",
        "odpoved": "14 (13 krajů a Praha)"
      },
      {
        "otazka": "Jak se jmenuje zastupitelský orgán kraje?",
        "odpoved": "Zastupitelstvo kraje (krajské zastupitelstvo)"
      },
      {
        "otazka": "Kdo stojí v čele kraje?",
        "odpoved": "Hejtman"
      },
      {
        "otazka": "Co je to petice?",
        "odpoved": "Písemná žádost občanů podepsaná mnoha lidmi"
      },
      {
        "otazka": "Od kolika podpisů musí Parlament projednat petici?",
        "odpoved": "10 000 podpisů"
      },
      {
        "otazka": "Jak se jmenuje ochránce práv občanů vůči úřadům?",
        "odpoved": "Ombudsman (veřejný ochránce práv)"
      },
      {
        "otazka": "Co znamená, že volby jsou svobodné?",
        "odpoved": "Každý si může vybrat bez nátlaku a strachu"
      },
      {
        "otazka": "Jak se říká režimu, kde vládne jeden člověk nebo skupina bez svobodných voleb?",
        "odpoved": "Diktatura (totalita)"
      },
      {
        "otazka": "Kdo byl diktátorem v Německu za druhé světové války?",
        "odpoved": "Adolf Hitler"
      },
      {
        "otazka": "Kdo byl diktátorem v Sovětském svazu po Leninovi?",
        "odpoved": "Josif Stalin"
      },
      {
        "otazka": "Jak se jmenovala tajná policie komunistického Československa?",
        "odpoved": "StB (Státní bezpečnost)"
      },
      {
        "otazka": "Kdy proběhl komunistický převrat v Československu?",
        "odpoved": "V únoru 1948"
      },
      {
        "otazka": "Jak se jmenovalo období uvolnění v Československu roku 1968?",
        "odpoved": "Pražské jaro"
      },
      {
        "otazka": "Který stát napadl Československo v srpnu 1968?",
        "odpoved": "Sovětský svaz (vojska Varšavské smlouvy)"
      },
      {
        "otazka": "Jak se jmenuje mezinárodní organizace pro mír se sídlem v New Yorku?",
        "odpoved": "OSN (Organizace spojených národů)"
      },
      {
        "otazka": "Kolik stálých členů má Rada bezpečnosti OSN?",
        "odpoved": "Pět"
      },
      {
        "otazka": "Jak se jmenuje vojenská aliance západních států?",
        "odpoved": "NATO"
      },
      {
        "otazka": "Co znamená zkratka NATO?",
        "odpoved": "Severoatlantická aliance"
      },
      {
        "otazka": "Jak se jmenuje hymna Evropské unie?",
        "odpoved": "Óda na radost"
      },
      {
        "otazka": "Kolik hvězd je na vlajce Evropské unie?",
        "odpoved": "12"
      },
      {
        "otazka": "Jaké barvy má vlajka Evropské unie?",
        "odpoved": "Modrá a zlaté hvězdy"
      },
      {
        "otazka": "Kdo napsal českou státní hymnu Kde domov můj?",
        "odpoved": "Josef Kajetán Tyl (text) a František Škroup (hudba)"
      },
      {
        "otazka": "Jak se jmenuje český státní znak s lvem?",
        "odpoved": "Velký státní znak"
      },
      {
        "otazka": "Které tři historické země tvoří Českou republiku?",
        "odpoved": "Čechy, Morava a Slezsko"
      },
      {
        "otazka": "Jak se jmenuje sídlo prezidenta ČR?",
        "odpoved": "Pražský hrad"
      },
      {
        "otazka": "Jak se jmenuje sídlo Poslanecké sněmovny?",
        "odpoved": "Thunovský palác v Praze"
      },
      {
        "otazka": "Kde sídlí Senát Parlamentu ČR?",
        "odpoved": "Valdštejnský palác v Praze"
      },
      {
        "otazka": "Kdo podepisuje zákony v ČR?",
        "odpoved": "Prezident, předseda vlády a předseda Poslanecké sněmovny"
      },
      {
        "otazka": "Co může prezident udělat se zákonem, se kterým nesouhlasí?",
        "odpoved": "Vetovat ho (vrátit sněmovně)"
      },
      {
        "otazka": "Kolik poslanců je potřeba k přehlasování prezidentova veta?",
        "odpoved": "101 poslanců"
      },
      {
        "otazka": "Jak se jmenuje návrh zákona před schválením?",
        "odpoved": "Návrh zákona (předloha)"
      },
      {
        "otazka": "Kdo může navrhovat zákony v ČR?",
        "odpoved": "Poslanci, Senát, vláda a krajská zastupitelstva"
      },
      {
        "otazka": "Co je to imunita poslanců?",
        "odpoved": "Ochrana před trestním stíháním bez souhlasu sněmovny"
      },
      {
        "otazka": "Jak se jmenuje hlasování poslanců o důvěře vládě?",
        "odpoved": "Hlasování o důvěře"
      },
      {
        "otazka": "Co se stane, když vláda ztratí důvěru sněmovny?",
        "odpoved": "Musí podat demisi"
      },
      {
        "otazka": "Jak se jmenuje právo občanů shromažďovat se na náměstí?",
        "odpoved": "Právo shromažďovací"
      },
      {
        "otazka": "Jak se jmenuje právo zakládat spolky a strany?",
        "odpoved": "Právo sdružovací"
      },
      {
        "otazka": "Co je to diskriminace?",
        "odpoved": "Nespravedlivé zacházení s lidmi kvůli jejich odlišnosti"
      },
      {
        "otazka": "Jak se jmenuje zásada, že všichni lidé mají stejná práva?",
        "odpoved": "Rovnost před zákonem"
      },
      {
        "otazka": "Kdy byla přijata Všeobecná deklarace lidských práv?",
        "odpoved": "10. prosince 1948"
      },
      {
        "otazka": "Jak se jmenuje den, kdy si připomínáme lidská práva?",
        "odpoved": "10. prosince (Den lidských práv)"
      },
      {
        "otazka": "Kdo byl americkým prezidentem za občanské války a zrušil otroctví?",
        "odpoved": "Abraham Lincoln"
      },
      {
        "otazka": "Kdo byl prvním prezidentem Spojených států amerických?",
        "odpoved": "George Washington"
      },
      {
        "otazka": "Kolik let trvá volební období prezidenta USA?",
        "odpoved": "4 roky"
      },
      {
        "otazka": "Jak se jmenuje parlament Velké Británie?",
        "odpoved": "Parlament (Dolní a Horní sněmovna)"
      },
      {
        "otazka": "Kdo je hlavou státu ve Velké Británii?",
        "odpoved": "Král (monarcha)"
      },
      {
        "otazka": "Jak se jmenuje země, kde ženy získaly volební právo jako první na světě roku 1893?",
        "odpoved": "Nový Zéland"
      },
      {
        "otazka": "Kdy získaly ženy v Československu volební právo?",
        "odpoved": "Roku 1920"
      },
      {
        "otazka": "Co je to ústava v kostce pro děti?",
        "odpoved": "Pravidla státu, která platí pro všechny"
      },
      {
        "otazka": "Jak se říká člověku, který zastupuje občany v parlamentu?",
        "odpoved": "Poslanec (zastupitel)"
      },
      {
        "otazka": "Co dělá senátor?",
        "odpoved": "Zastupuje občany v Senátu a schvaluje zákony"
      },
      {
        "otazka": "Jak se jmenuje volba do Evropského parlamentu?",
        "odpoved": "Evropské volby (volby do Evropského parlamentu)"
      },
      {
        "otazka": "Jak často se volí Evropský parlament?",
        "odpoved": "Každých 5 let"
      },
      {
        "otazka": "Kolik europoslanců má Česká republika?",
        "odpoved": "21"
      }
    ]
  },
  {
    "tema": "Věda",
    "nazev": "Matematika",
    "zasobnik": [
      {
        "otazka": "Kolik je 3/4 z 20?",
        "odpoved": "15"
      },
      {
        "otazka": "Kolik je 7 × 8?",
        "odpoved": "56"
      },
      {
        "otazka": "Kolik je 96 : 8?",
        "odpoved": "12"
      },
      {
        "otazka": "Kolik je 1/2 z 50?",
        "odpoved": "25"
      },
      {
        "otazka": "Kolik je 10 % z 80?",
        "odpoved": "8"
      },
      {
        "otazka": "Kolik je 9 × 6?",
        "odpoved": "54"
      },
      {
        "otazka": "Kolik je 125 : 5?",
        "odpoved": "25"
      },
      {
        "otazka": "Kolik je 2/3 z 30?",
        "odpoved": "20"
      },
      {
        "otazka": "Kolik je 13 × 4?",
        "odpoved": "52"
      },
      {
        "otazka": "Kolik je 1/4 + 1/4? Odpověz zlomkem v základním tvaru.",
        "odpoved": "1/2"
      },
      {
        "otazka": "Kolik je 50 % z 36?",
        "odpoved": "18"
      },
      {
        "otazka": "Kolik je 81 : 9?",
        "odpoved": "9"
      },
      {
        "otazka": "Kolik je 12 × 5?",
        "odpoved": "60"
      },
      {
        "otazka": "Kolik je 5/6 z 42?",
        "odpoved": "35"
      },
      {
        "otazka": "Kolik je 200 : 4?",
        "odpoved": "50"
      },
      {
        "otazka": "Kolik je 25 % z 60?",
        "odpoved": "15"
      },
      {
        "otazka": "Kolik je 8 × 9?",
        "odpoved": "72"
      },
      {
        "otazka": "Kolik je 3/5 z 25?",
        "odpoved": "15"
      },
      {
        "otazka": "Kolik je 72 : 6?",
        "odpoved": "12"
      },
      {
        "otazka": "Kolik je 1/3 z 27?",
        "odpoved": "9"
      },
      {
        "otazka": "Kolik je 15 × 3?",
        "odpoved": "45"
      },
      {
        "otazka": "Kolik je 20 % z 50?",
        "odpoved": "10"
      },
      {
        "otazka": "Kolik je 4/7 z 28?",
        "odpoved": "16"
      },
      {
        "otazka": "Kolik je 63 : 7?",
        "odpoved": "9"
      },
      {
        "otazka": "Kolik je 11 × 11?",
        "odpoved": "121"
      },
      {
        "otazka": "Kolik je 1/5 z 100?",
        "odpoved": "20"
      },
      {
        "otazka": "Zkrať zlomek 2/4 na základní tvar.",
        "odpoved": "1/2"
      },
      {
        "otazka": "V krabici je 90 pastelek. Rozdělíš je rovným dílem mezi 10 dětí. Kolik pastelek dostane každé dítě?",
        "odpoved": "9"
      },
      {
        "otazka": "Kolik je 1/2 + 1/4? Odpověz zlomkem v základním tvaru.",
        "odpoved": "3/4"
      },
      {
        "otazka": "Kolik je 17 × 6?",
        "odpoved": "102"
      },
      {
        "otazka": "Kolik je 156 : 12?",
        "odpoved": "13"
      },
      {
        "otazka": "Kolik je 3/8 z 64?",
        "odpoved": "24"
      },
      {
        "otazka": "Kolik je 30 % z 90?",
        "odpoved": "27"
      },
      {
        "otazka": "Kolik je 2,5 × 4?",
        "odpoved": "10"
      },
      {
        "otazka": "Kolik je 5/6 − 1/6? Odpověz zlomkem v základním tvaru.",
        "odpoved": "2/3"
      },
      {
        "otazka": "Kolik je 240 : 15?",
        "odpoved": "16"
      },
      {
        "otazka": "Kolik je 19 × 5?",
        "odpoved": "95"
      },
      {
        "otazka": "Kolik je 7/10 z 70?",
        "odpoved": "49"
      },
      {
        "otazka": "Kolik je 75 % z 40?",
        "odpoved": "30"
      },
      {
        "otazka": "Kolik je 1,2 + 3,8?",
        "odpoved": "5"
      },
      {
        "otazka": "Zkrať zlomek 9/12 na základní tvar.",
        "odpoved": "3/4"
      },
      {
        "otazka": "Kolik je 14 × 7?",
        "odpoved": "98"
      },
      {
        "otazka": "Kolik je 300 : 25?",
        "odpoved": "12"
      },
      {
        "otazka": "Kolik je 4/9 z 81?",
        "odpoved": "36"
      },
      {
        "otazka": "Kolik je 5 % z 200?",
        "odpoved": "10"
      },
      {
        "otazka": "Kolik je 2/5 + 1/5? Odpověz zlomkem v základním tvaru.",
        "odpoved": "3/5"
      },
      {
        "otazka": "Kolik je 18 × 9?",
        "odpoved": "162"
      },
      {
        "otazka": "Kolik je 7,5 : 5?",
        "odpoved": "1,5"
      },
      {
        "otazka": "Kolik je 6/7 z 49?",
        "odpoved": "42"
      },
      {
        "otazka": "Kolik je 60 % z 75?",
        "odpoved": "45"
      },
      {
        "otazka": "Kolik je 1 − 1/3? Odpověz zlomkem v základním tvaru.",
        "odpoved": "2/3"
      },
      {
        "otazka": "Kolik je 132 : 11?",
        "odpoved": "12"
      },
      {
        "otazka": "Kolik je 25 × 8?",
        "odpoved": "200"
      },
      {
        "otazka": "Kolik je 3/10 z 150?",
        "odpoved": "45"
      },
      {
        "otazka": "Kolik je 4,6 − 1,9?",
        "odpoved": "2,7"
      },
      {
        "otazka": "Zkrať zlomek 14/21 na základní tvar.",
        "odpoved": "2/3"
      },
      {
        "otazka": "V krabici je 48 bonbonů. Petra sní 1/4 z nich. Kolik bonbonů sní?",
        "odpoved": "12"
      },
      {
        "otazka": "Kolik je 23 × 8?",
        "odpoved": "184"
      },
      {
        "otazka": "Kolik je 420 : 14?",
        "odpoved": "30"
      },
      {
        "otazka": "Kolik je 5/8 z 80?",
        "odpoved": "50"
      },
      {
        "otazka": "Kolik je 40 % z 120?",
        "odpoved": "48"
      },
      {
        "otazka": "Kolik je 3/4 + 1/8? Odpověz zlomkem v základním tvaru.",
        "odpoved": "7/8"
      },
      {
        "otazka": "Kolik je 6,4 : 8?",
        "odpoved": "0,8"
      },
      {
        "otazka": "Kolik je 27 × 6?",
        "odpoved": "162"
      },
      {
        "otazka": "Kolik je 7/12 z 60?",
        "odpoved": "35"
      },
      {
        "otazka": "Kolik je 15 % z 200?",
        "odpoved": "30"
      },
      {
        "otazka": "Kolik je 8/9 − 2/9? Odpověz zlomkem v základním tvaru.",
        "odpoved": "2/3"
      },
      {
        "otazka": "Kolik je 315 : 9?",
        "odpoved": "35"
      },
      {
        "otazka": "Kolik je 1,75 + 2,25?",
        "odpoved": "4"
      },
      {
        "otazka": "Kolik je 11/15 z 45?",
        "odpoved": "33"
      },
      {
        "otazka": "Kolik je 90 % z 70?",
        "odpoved": "63"
      },
      {
        "otazka": "Kolik je 34 × 5?",
        "odpoved": "170"
      },
      {
        "otazka": "Kolik je 2/3 z 99?",
        "odpoved": "66"
      },
      {
        "otazka": "Kolik je 25 % z 160?",
        "odpoved": "40"
      },
      {
        "otazka": "Kolik je 5/6 + 1/12? Odpověz zlomkem v základním tvaru.",
        "odpoved": "11/12"
      },
      {
        "otazka": "Kolik je 504 : 12?",
        "odpoved": "42"
      },
      {
        "otazka": "Kolik je 9,6 − 4,8?",
        "odpoved": "4,8"
      },
      {
        "otazka": "Kolik je 13/20 z 100?",
        "odpoved": "65"
      },
      {
        "otazka": "Kolik je 45 % z 80?",
        "odpoved": "36"
      },
      {
        "otazka": "Kolik je 29 × 7?",
        "odpoved": "203"
      },
      {
        "otazka": "Kolik je 7/8 − 3/8? Odpověz zlomkem v základním tvaru.",
        "odpoved": "1/2"
      },
      {
        "otazka": "Kolik je 625 : 25?",
        "odpoved": "25"
      },
      {
        "otazka": "Zkrať zlomek 16/24 na základní tvar.",
        "odpoved": "2/3"
      },
      {
        "otazka": "Auto jede rychlostí 60 km/h. Kolik kilometrů ujede za 3 hodiny?",
        "odpoved": "180"
      },
      {
        "otazka": "Kolik je 7/12 + 1/6? Odpověz zlomkem v základním tvaru.",
        "odpoved": "3/4"
      },
      {
        "otazka": "Kolik je 46 × 9?",
        "odpoved": "414"
      },
      {
        "otazka": "Kolik je 936 : 18?",
        "odpoved": "52"
      },
      {
        "otazka": "Kolik je 9/14 z 84?",
        "odpoved": "54"
      },
      {
        "otazka": "Kolik je 35 % z 180?",
        "odpoved": "63"
      },
      {
        "otazka": "Kolik je 4,8 × 5?",
        "odpoved": "24"
      },
      {
        "otazka": "Kolik je 11/12 − 5/12? Odpověz zlomkem v základním tvaru.",
        "odpoved": "1/2"
      },
      {
        "otazka": "Kolik je 17 × 13?",
        "odpoved": "221"
      },
      {
        "otazka": "Kolik je 5/9 z 108?",
        "odpoved": "60"
      },
      {
        "otazka": "Kolik je 12,5 % z 80?",
        "odpoved": "10"
      },
      {
        "otazka": "Kolik je 3/7 + 2/7? Odpověz zlomkem v základním tvaru.",
        "odpoved": "5/7"
      },
      {
        "otazka": "Kolik je 840 : 24?",
        "odpoved": "35"
      },
      {
        "otazka": "Kolik je 7,2 : 9?",
        "odpoved": "0,8"
      },
      {
        "otazka": "Kolik je 15/16 z 64?",
        "odpoved": "60"
      },
      {
        "otazka": "Kolik je 65 % z 200?",
        "odpoved": "130"
      },
      {
        "otazka": "Kolik je 38 × 7?",
        "odpoved": "266"
      },
      {
        "otazka": "Kolik je 4/5 − 1/10? Odpověz zlomkem v základním tvaru.",
        "odpoved": "7/10"
      },
      {
        "otazka": "Zkrať zlomek 27/36 na základní tvar.",
        "odpoved": "3/4"
      },
      {
        "otazka": "Kolik je 672 : 16?",
        "odpoved": "42"
      },
      {
        "otazka": "Kolik je 2,75 × 4?",
        "odpoved": "11"
      },
      {
        "otazka": "Kolik je 8/15 z 90?",
        "odpoved": "48"
      },
      {
        "otazka": "Kolik je 85 % z 60?",
        "odpoved": "51"
      },
      {
        "otazka": "Kolik je 19 × 12?",
        "odpoved": "228"
      },
      {
        "otazka": "Kolik je 5/6 − 1/3? Odpověz zlomkem v základním tvaru.",
        "odpoved": "1/2"
      },
      {
        "otazka": "Kolik je 1000 : 125?",
        "odpoved": "8"
      },
      {
        "otazka": "Kolik je 13/25 z 200?",
        "odpoved": "104"
      },
      {
        "otazka": "Kolik je 6,25 + 3,75?",
        "odpoved": "10"
      },
      {
        "otazka": "Kolik korun zaplatíš za 5 sešitů po 24 Kč a jednu tužku za 15 Kč?",
        "odpoved": "135"
      }
    ]
  },
  {
    "tema": "Věda",
    "nazev": "Fyzika",
    "zasobnik": [
      {
        "odpoved": "Ampér",
        "otazka": "Jaká je jednotka elektrického proudu?"
      },
      {
        "odpoved": "Blesk",
        "otazka": "Jak se nazývá silný elektrický výboj mezi mrakem a zemí?"
      },
      {
        "odpoved": "Celsius",
        "otazka": "Jak se jmenuje teplotní stupnice, na které voda mrzne při nule?"
      },
      {
        "odpoved": "Dynamo",
        "otazka": "Jaký stroj mění pohyb na elektrickou energii?"
      },
      {
        "odpoved": "Energie",
        "otazka": "Jak se nazývá schopnost konat práci?"
      },
      {
        "odpoved": "Foton",
        "otazka": "Jak se nazývá částice světla?"
      },
      {
        "odpoved": "Gravitace",
        "otazka": "Jaká síla přitahuje tělesa k Zemi?"
      },
      {
        "odpoved": "Hustota",
        "otazka": "Jaká veličina je hmotnost dělená objemem?"
      },
      {
        "odpoved": "Chronometr",
        "otazka": "Jaký přístroj přesně měří čas?"
      },
      {
        "odpoved": "Izolant",
        "otazka": "Jak se nazývá materiál, který nevede elektrický proud?"
      },
      {
        "odpoved": "Joule",
        "otazka": "Jaká je jednotka energie?"
      },
      {
        "odpoved": "Kelvin",
        "otazka": "Jaká je jednotka termodynamické teploty?"
      },
      {
        "odpoved": "Litr",
        "otazka": "Jaká jednotka objemu odpovídá tisícině metru krychlového?"
      },
      {
        "odpoved": "Magnet",
        "otazka": "Jaké těleso přitahuje železo?"
      },
      {
        "odpoved": "Newton",
        "otazka": "Jaká je jednotka síly?"
      },
      {
        "odpoved": "Optika",
        "otazka": "Jak se nazývá část fyziky, která zkoumá světlo?"
      },
      {
        "odpoved": "Pascal",
        "otazka": "Jaká je jednotka tlaku?"
      },
      {
        "odpoved": "Rychlost",
        "otazka": "Jaká veličina udává dráhu uraženou za jednotku času?"
      },
      {
        "odpoved": "Slunce",
        "otazka": "Jak se jmenuje hvězda nejblíže Zemi?"
      },
      {
        "odpoved": "Teplota",
        "otazka": "Jaká veličina udává, jak je těleso teplé nebo studené?"
      },
      {
        "odpoved": "Ultrazvuk",
        "otazka": "Jak se nazývá zvuk s příliš vysokou frekvencí pro lidské ucho?"
      },
      {
        "odpoved": "Volt",
        "otazka": "Jaká je jednotka elektrického napětí?"
      },
      {
        "odpoved": "Watt",
        "otazka": "Jaká je jednotka výkonu?"
      },
      {
        "odpoved": "X-paprsky",
        "otazka": "Jakým písmenem se v angličtině označují rentgenové paprsky?"
      },
      {
        "odpoved": "Země",
        "otazka": "Na které planetě žijeme?"
      },
      {
        "odpoved": "Žárovka",
        "otazka": "Jaký zdroj světla svítí rozžhaveným vláknem?"
      },
      {
        "odpoved": "Atom",
        "otazka": "Jak se nazývá nejmenší částice prvku, která má jeho vlastnosti?"
      },
      {
        "odpoved": "Barometr",
        "otazka": "Jaký přístroj měří tlak vzduchu?"
      },
      {
        "odpoved": "Centimetr",
        "otazka": "Jak se nazývá setina metru?"
      },
      {
        "odpoved": "Decibel",
        "otazka": "V jakých jednotkách se udává hladina zvuku?"
      },
      {
        "odpoved": "Elektron",
        "otazka": "Jak se nazývá záporně nabitá částice v atomu?"
      },
      {
        "odpoved": "Frekvence",
        "otazka": "Jaká veličina udává počet kmitů za sekundu?"
      },
      {
        "odpoved": "Gram",
        "otazka": "Jak se nazývá tisícina kilogramu?"
      },
      {
        "odpoved": "Hvězda",
        "otazka": "Jak se nazývá svítící těleso ve vesmíru, například Slunce?"
      },
      {
        "odpoved": "Chvění",
        "otazka": "Jak se nazývá kmitavý pohyb tělesa sem a tam?"
      },
      {
        "odpoved": "Iont",
        "otazka": "Jak se nazývá atom s elektrickým nábojem?"
      },
      {
        "odpoved": "Jádro",
        "otazka": "Jak se nazývá střed atomu s protony a neutrony?"
      },
      {
        "odpoved": "Kilogram",
        "otazka": "Jaká je základní jednotka hmotnosti?"
      },
      {
        "odpoved": "Laser",
        "otazka": "Jaké zařízení vysílá úzký svazek světla?"
      },
      {
        "odpoved": "Metr",
        "otazka": "Jaká je základní jednotka délky?"
      },
      {
        "odpoved": "Napětí",
        "otazka": "Jaká elektrická veličina se měří ve voltech?"
      },
      {
        "odpoved": "Ohm",
        "otazka": "Jaká je jednotka elektrického odporu?"
      },
      {
        "odpoved": "Proton",
        "otazka": "Jak se nazývá kladně nabitá částice v jádře atomu?"
      },
      {
        "odpoved": "Raketa",
        "otazka": "Jaký dopravní prostředek pohání výtok plynů do vesmíru?"
      },
      {
        "odpoved": "Sekunda",
        "otazka": "Jaká je základní jednotka času?"
      },
      {
        "odpoved": "Tlak",
        "otazka": "Jaká veličina udává sílu působící na jednotku plochy?"
      },
      {
        "odpoved": "Uran",
        "otazka": "Která planeta je sedmá od Slunce?"
      },
      {
        "odpoved": "Vakuum",
        "otazka": "Jak se nazývá prostor téměř bez látky?"
      },
      {
        "odpoved": "Wolfram",
        "otazka": "Jaký kov se používá jako vlákno v žárovce?"
      },
      {
        "odpoved": "Zrcadlo",
        "otazka": "Jaký předmět odráží světlo a vidíme se v něm?"
      },
      {
        "odpoved": "Železo",
        "otazka": "Jaký kov přitahuje magnet a rezaví?"
      },
      {
        "odpoved": "Anténa",
        "otazka": "Co přijímá rádiové vlny pro rádio nebo televizi?"
      },
      {
        "odpoved": "Baterie",
        "otazka": "Jaký zdroj dodává elektrickou energii z chemické reakce?"
      },
      {
        "odpoved": "Coulomb",
        "otazka": "Jaká je jednotka elektrického náboje?"
      },
      {
        "odpoved": "Dioda",
        "otazka": "Jaká součástka propouští proud hlavně jedním směrem?"
      },
      {
        "odpoved": "Elektřina",
        "otazka": "Jak se souhrnně nazývají jevy spojené s elektrickým nábojem?"
      },
      {
        "odpoved": "Fáze",
        "otazka": "Jak se nazývá tvar osvětlené části Měsíce, například úplněk?"
      },
      {
        "odpoved": "Galaxie",
        "otazka": "Jak se nazývá velká soustava hvězd, například Mléčná dráha?"
      },
      {
        "odpoved": "Hmotnost",
        "otazka": "Jaká veličina udává množství látky v tělese?"
      },
      {
        "odpoved": "Chlad",
        "otazka": "Jak se nazývá stav s nízkou teplotou?"
      },
      {
        "odpoved": "Infračervené záření",
        "otazka": "Jaké neviditelné záření vnímáme jako teplo?"
      },
      {
        "odpoved": "Jupiter",
        "otazka": "Která planeta je největší v naší soustavě?"
      },
      {
        "odpoved": "Kompas",
        "otazka": "Jaký přístroj ukazuje směr k severu?"
      },
      {
        "odpoved": "Lupa",
        "otazka": "Jaké zvětšovací sklo držíme v ruce?"
      },
      {
        "odpoved": "Mars",
        "otazka": "Které planetě se říká rudá?"
      },
      {
        "odpoved": "Neutron",
        "otazka": "Jak se nazývá částice v jádře bez elektrického náboje?"
      },
      {
        "odpoved": "Oběžná dráha",
        "otazka": "Jak se nazývá cesta planety kolem Slunce?"
      },
      {
        "odpoved": "Planeta",
        "otazka": "Jak se nazývá těleso obíhající kolem hvězdy, například Země?"
      },
      {
        "odpoved": "Radar",
        "otazka": "Jaké zařízení zjišťuje polohu předmětů pomocí rádiových vln?"
      },
      {
        "odpoved": "Síla",
        "otazka": "Jaké působení může změnit pohyb tělesa a měří se v newtonech?"
      },
      {
        "odpoved": "Teleskop",
        "otazka": "Jaký přístroj slouží k pozorování hvězd?"
      },
      {
        "odpoved": "Uhlík",
        "otazka": "Jaký prvek tvoří diamant i grafit?"
      },
      {
        "odpoved": "Venuše",
        "otazka": "Která planeta je druhá od Slunce a je velmi horká?"
      },
      {
        "odpoved": "Wi-Fi",
        "otazka": "Jak se nazývá bezdrátové připojení k internetu rádiovými vlnami?"
      },
      {
        "odpoved": "Zatmění",
        "otazka": "Jaký jev nastane, když Měsíc zakryje Slunce?"
      },
      {
        "odpoved": "Žhavé vlákno",
        "otazka": "Co v žárovce svítí po rozžhavení elektrickým proudem?"
      },
      {
        "odpoved": "Archimédés",
        "otazka": "Po kterém vědci se jmenuje zákon o vztlakové síle?"
      },
      {
        "odpoved": "Brýle",
        "otazka": "Co pomáhá očím vidět a láme světlo čočkami?"
      },
      {
        "odpoved": "Curieová",
        "otazka": "Jaké je příjmení vědkyně Marie, která zkoumala radioaktivitu?"
      },
      {
        "odpoved": "Dalekohled",
        "otazka": "Jaký přístroj přibližuje vzdálené předměty?"
      },
      {
        "odpoved": "Einstein",
        "otazka": "Jaké je příjmení fyzika Alberta, autora teorie relativity?"
      },
      {
        "odpoved": "Fotočlánek",
        "otazka": "Jaká součástka mění světlo na elektrickou energii?"
      },
      {
        "odpoved": "Galilei",
        "otazka": "Jaké je příjmení vědce, který dalekohledem pozoroval měsíce Jupiteru?"
      },
      {
        "odpoved": "Helium",
        "otazka": "Jaký lehký plyn plní balónky, které stoupají vzhůru?"
      },
      {
        "odpoved": "Chladnička",
        "otazka": "Jaký domácí přístroj udržuje potraviny v chladu?"
      },
      {
        "odpoved": "Izolace",
        "otazka": "Jak se nazývá ochranná vrstva proti úniku tepla?"
      },
      {
        "odpoved": "Jednotka",
        "otazka": "Jak se nazývá smluvené měřítko veličiny, například metr?"
      },
      {
        "odpoved": "Kapalina",
        "otazka": "Jaké skupenství má voda při pokojové teplotě?"
      },
      {
        "odpoved": "Led",
        "otazka": "Jak se nazývá pevné skupenství vody?"
      },
      {
        "odpoved": "Měsíc",
        "otazka": "Jak se jmenuje přirozená družice Země?"
      },
      {
        "odpoved": "Náboj",
        "otazka": "Jaká vlastnost částic může být kladná nebo záporná?"
      },
      {
        "odpoved": "Odpor",
        "otazka": "Co brání průchodu elektrického proudu vodičem?"
      },
      {
        "odpoved": "Páka",
        "otazka": "Jaký jednoduchý stroj je tyč otáčející se kolem osy?"
      },
      {
        "odpoved": "Rentgen",
        "otazka": "Jaké záření prochází tělem a používá se při snímkování kostí?"
      },
      {
        "odpoved": "Saturn",
        "otazka": "Která planeta má výrazné prstence?"
      },
      {
        "odpoved": "Tření",
        "otazka": "Jaká síla brzdí pohyb tělesa po povrchu?"
      },
      {
        "odpoved": "Uzemnění",
        "otazka": "Jak se nazývá ochranné spojení elektrického zařízení se zemí?"
      },
      {
        "odpoved": "Vlna",
        "otazka": "Jak se nazývá šíření kmitání, například na vodě?"
      },
      {
        "odpoved": "Zvuk",
        "otazka": "Co se šíří vzduchem a vnímáme sluchem?"
      },
      {
        "odpoved": "Železné jádro",
        "otazka": "Jak se nazývá kovový střed Země?"
      }
    ]
  },
  {
    "tema": "Věda",
    "nazev": "Vynálezy",
    "zasobnik": [
      {
        "otazka": "Kdo vynalezl knihtisk s pohyblivými literami kolem roku 1440?",
        "odpoved": "Johannes Gutenberg"
      },
      {
        "otazka": "Kdy byl vynalezen knihtisk?",
        "odpoved": "Kolem roku 1440"
      },
      {
        "otazka": "Kdo vynalezl žárovku, která se dala vyrábět ve velkém?",
        "odpoved": "Thomas Alva Edison"
      },
      {
        "otazka": "Kdo vynalezl telefon?",
        "odpoved": "Alexander Graham Bell"
      },
      {
        "otazka": "Kdy byl patentován telefon?",
        "odpoved": "Roku 1876"
      },
      {
        "otazka": "Kdo sestrojil první letadlo, které vzlétlo s motorem roku 1903?",
        "odpoved": "Bratři Wrightové (Orville a Wilbur)"
      },
      {
        "otazka": "Kdy vzlétlo první motorové letadlo?",
        "odpoved": "17. prosince 1903"
      },
      {
        "otazka": "Kdo vynalezl parní stroj vylepšený pro průmysl?",
        "odpoved": "James Watt"
      },
      {
        "otazka": "Kdo sestrojil první automobil se spalovacím motorem?",
        "odpoved": "Carl Benz"
      },
      {
        "otazka": "Kdy byl vyroben první automobil?",
        "odpoved": "Roku 1885 (Benz Patent-Motorwagen)"
      },
      {
        "otazka": "Kdo vynalezl pneumatiku plněnou vzduchem?",
        "odpoved": "John Boyd Dunlop"
      },
      {
        "otazka": "Kdo objevil penicilin?",
        "odpoved": "Alexander Fleming"
      },
      {
        "otazka": "Kdy byl objeven penicilin?",
        "odpoved": "Roku 1928"
      },
      {
        "otazka": "Kdo vynalezl očkování proti pravým neštovicím?",
        "odpoved": "Edward Jenner"
      },
      {
        "otazka": "Kdo sestavil periodickou tabulku prvků?",
        "odpoved": "Dmitrij Mendělejev"
      },
      {
        "otazka": "Kdo objevil radioaktivitu polonia a radia?",
        "odpoved": "Marie Curie-Skłodowská"
      },
      {
        "otazka": "Kdo formuloval teorii relativity E = mc²?",
        "odpoved": "Albert Einstein"
      },
      {
        "otazka": "Kdo objevil gravitační zákon podle pověsti pod jabloní?",
        "odpoved": "Isaac Newton"
      },
      {
        "otazka": "Kdo vynalezl dynamit?",
        "odpoved": "Alfred Nobel"
      },
      {
        "otazka": "Kdo vynalezl rentgenové záření, které se používá v nemocnicích?",
        "odpoved": "Wilhelm Conrad Röntgen"
      },
      {
        "otazka": "Kdy byly objeveny rentgenové paprsky?",
        "odpoved": "Roku 1895"
      },
      {
        "otazka": "Kdo vynalezl bezdrátový telegraf a rádio?",
        "odpoved": "Guglielmo Marconi"
      },
      {
        "otazka": "Kdo vynalezl televizi?",
        "odpoved": "John Logie Baird (mechanickou) a Philo Farnsworth (elektronickou)"
      },
      {
        "otazka": "Kdo vynalezl počítačovou myš?",
        "odpoved": "Douglas Engelbart"
      },
      {
        "otazka": "Kdo založil firmu Apple spolu se Stevem Jobsem?",
        "odpoved": "Steve Wozniak"
      },
      {
        "otazka": "Kdo vynalezl World Wide Web?",
        "odpoved": "Tim Berners-Lee"
      },
      {
        "otazka": "Kdy vznikl World Wide Web?",
        "odpoved": "Roku 1989"
      },
      {
        "otazka": "Kdo poslal první e-mail?",
        "odpoved": "Ray Tomlinson"
      },
      {
        "otazka": "Kdo vynalezl mobilní telefon?",
        "odpoved": "Martin Cooper"
      },
      {
        "otazka": "Kdy byl představen první mobilní telefon?",
        "odpoved": "Roku 1973"
      },
      {
        "otazka": "Kdo vynalezl kontaktní čočky a silon? Český vynálezce.",
        "odpoved": "Otto Wichterle"
      },
      {
        "otazka": "Kdo vynalezl lodní šroub? Český vynálezce.",
        "odpoved": "Josef Ressel"
      },
      {
        "otazka": "Kdo sestrojil první český automobil President?",
        "odpoved": "Kopřivnická vozovka (dnešní Tatra)"
      },
      {
        "otazka": "Kdo vynalezl bleskosvod v českých zemích?",
        "odpoved": "Prokop Diviš"
      },
      {
        "otazka": "Kdo vynalezl ruchadlo, vylepšený pluh?",
        "odpoved": "Bratranci Veverkové"
      },
      {
        "otazka": "Kdo vynalezl kostkový cukr?",
        "odpoved": "Jakub Kryštof Rad"
      },
      {
        "otazka": "Kdo byl český vynálezce obloukové lampy?",
        "odpoved": "František Křižík"
      },
      {
        "otazka": "Kdo vynalezl semtex?",
        "odpoved": "Stanislav Brebera a Radim Fukátko"
      },
      {
        "otazka": "Kdo vynalezl polarografii a dostal Nobelovu cenu?",
        "odpoved": "Jaroslav Heyrovský"
      },
      {
        "otazka": "Kdo vynalezl dynamo a elektromotor?",
        "odpoved": "Michael Faraday (elektromagnetickou indukci)"
      },
      {
        "otazka": "Kdo vynalezl střídavý proud a indukční motor?",
        "odpoved": "Nikola Tesla"
      },
      {
        "otazka": "Kdo vynalezl gramofon?",
        "odpoved": "Emile Berliner"
      },
      {
        "otazka": "Kdo vynalezl fonograf, první přístroj na záznam zvuku?",
        "odpoved": "Thomas Alva Edison"
      },
      {
        "otazka": "Kdo vynalezl filmovou kameru kinematograf?",
        "odpoved": "Bratři Lumièrové"
      },
      {
        "otazka": "Kdy se konalo první filmové představení?",
        "odpoved": "28. prosince 1895 v Paříži"
      },
      {
        "otazka": "Kdo vynalezl fotografii?",
        "odpoved": "Nicéphore Niépce a Louis Daguerre"
      },
      {
        "otazka": "Kdo sestrojil první parní lokomotivu?",
        "odpoved": "Richard Trevithick"
      },
      {
        "otazka": "Kdo postavil první železnici s parními vlaky pro veřejnost?",
        "odpoved": "George Stephenson"
      },
      {
        "otazka": "Kdy vyjela první veřejná železnice?",
        "odpoved": "Roku 1825 v Anglii"
      },
      {
        "otazka": "Kdo vynalezl jízdní kolo s řetězem a stejně velkými koly?",
        "odpoved": "John Kemp Starley"
      },
      {
        "otazka": "Kdo vynalezl zip?",
        "odpoved": "Whitcomb Judson (vylepšil Gideon Sundback)"
      },
      {
        "otazka": "Kdo vynalezl suchý zip podle bodláků?",
        "odpoved": "George de Mestral"
      },
      {
        "otazka": "Kdo vynalezl post-it lístečky?",
        "odpoved": "Spencer Silver a Art Fry"
      },
      {
        "otazka": "Kdo vynalezl mikrovlnnou troubu?",
        "odpoved": "Percy Spencer"
      },
      {
        "otazka": "Kdo vynalezl ledničku pro domácnost?",
        "odpoved": "Carl von Linde (průmyslové chlazení)"
      },
      {
        "otazka": "Kdo vynalezl vysavač?",
        "odpoved": "Hubert Cecil Booth"
      },
      {
        "otazka": "Kdo vynalezl pračku?",
        "odpoved": "Alva J. Fisher"
      },
      {
        "otazka": "Kdo vynalezl šicí stroj?",
        "odpoved": "Elias Howe (a Isaac Singer ho zdokonalil)"
      },
      {
        "otazka": "Kdo vynalezl psací stroj?",
        "odpoved": "Christopher Latham Sholes"
      },
      {
        "otazka": "Kdo vynalezl kalkulačku s ozubenými koly?",
        "odpoved": "Blaise Pascal"
      },
      {
        "otazka": "Kdo sestrojil první programovatelný počítač?",
        "odpoved": "Konrad Zuse"
      },
      {
        "otazka": "Kdo navrhl analytický stroj, předchůdce počítače?",
        "odpoved": "Charles Babbage"
      },
      {
        "otazka": "Kdo napsala první počítačový program?",
        "odpoved": "Ada Lovelaceová"
      },
      {
        "otazka": "Kdo rozluštil šifru Enigma a pomohl vyhrát válku?",
        "odpoved": "Alan Turing"
      },
      {
        "otazka": "Kdo vynalezl laser?",
        "odpoved": "Theodore Maiman (první funkční laser)"
      },
      {
        "otazka": "Kdy byl sestrojen první laser?",
        "odpoved": "Roku 1960"
      },
      {
        "otazka": "Kdo vynalezl tranzistor spolu s kolegy?",
        "odpoved": "John Bardeen, Walter Brattain a William Shockley"
      },
      {
        "otazka": "Kdy byl vynalezen tranzistor?",
        "odpoved": "Roku 1947"
      },
      {
        "otazka": "Kdo vynalezl integrovaný obvod (čip)?",
        "odpoved": "Jack Kilby a Robert Noyce"
      },
      {
        "otazka": "Kdo vynalezl optické vlákno pro internet?",
        "odpoved": "Charles Kao"
      },
      {
        "otazka": "Kdo vynalezl GPS? Americký systém, kdo ho navrhl?",
        "odpoved": "Roger L. Easton a tým amerického námořnictva"
      },
      {
        "otazka": "Kdo vynalezl kreditní kartu?",
        "odpoved": "Frank McNamara (Diners Club)"
      },
      {
        "otazka": "Kdo vynalezl čárový kód?",
        "odpoved": "Norman Joseph Woodland a Bernard Silver"
      },
      {
        "otazka": "Kdo vynalezl QR kód?",
        "odpoved": "Masahiro Hara (firma Denso Wave)"
      },
      {
        "otazka": "Kdy byl vynalezen QR kód?",
        "odpoved": "Roku 1994"
      },
      {
        "otazka": "Kdo vynalezl bakelit, první plast?",
        "odpoved": "Leo Baekeland"
      },
      {
        "otazka": "Kdo vynalezl nylon?",
        "odpoved": "Wallace Carothers"
      },
      {
        "otazka": "Kdo vynalezl teflon?",
        "odpoved": "Roy Plunkett"
      },
      {
        "otazka": "Kdo vynalezl instantní nudle?",
        "odpoved": "Momofuku Ando"
      },
      {
        "otazka": "Kdo vynalezl Coca-Colu?",
        "odpoved": "John Pemberton"
      },
      {
        "otazka": "Kdo vynalezl aspirin?",
        "odpoved": "Felix Hoffmann (firma Bayer)"
      },
      {
        "otazka": "Kdo objevil inzulin?",
        "odpoved": "Frederick Banting a Charles Best"
      },
      {
        "otazka": "Kdo objevil strukturu DNA spolu s kolegy?",
        "odpoved": "James Watson, Francis Crick a Rosalind Franklinová"
      },
      {
        "otazka": "Kdo vynalezl vakcínu proti vzteklině?",
        "odpoved": "Louis Pasteur"
      },
      {
        "otazka": "Kdo vynalezl pasterizaci mléka?",
        "odpoved": "Louis Pasteur"
      },
      {
        "otazka": "Kdo sestrojil první dalekohled pro astronomii?",
        "odpoved": "Galileo Galilei"
      },
      {
        "otazka": "Kdo sestrojil první mikroskop?",
        "odpoved": "Zacharias Janssen"
      },
      {
        "otazka": "Kdo objevil, že Země obíhá kolem Slunce?",
        "odpoved": "Mikuláš Koperník"
      },
      {
        "otazka": "Kdo vynalezl teploměr?",
        "odpoved": "Galileo Galilei (první) a Daniel Fahrenheit (rtuťový)"
      },
      {
        "otazka": "Kdo vynalezl barometr?",
        "odpoved": "Evangelista Torricelli"
      },
      {
        "otazka": "Kdo vynalezl kyvadlové hodiny?",
        "odpoved": "Christiaan Huygens"
      },
      {
        "otazka": "Kdo vynalezl hromosvod v Americe?",
        "odpoved": "Benjamin Franklin"
      },
      {
        "otazka": "Kdo vynalezl bifokální brýle?",
        "odpoved": "Benjamin Franklin"
      },
      {
        "otazka": "Kdo sestrojil první ponorku pro vojenské účely?",
        "odpoved": "David Bushnell (Turtle)"
      },
      {
        "otazka": "Kdo vynalezl vrtulník?",
        "odpoved": "Igor Sikorsky"
      },
      {
        "otazka": "Kdo vynalezl tryskový motor?",
        "odpoved": "Frank Whittle a Hans von Ohain"
      },
      {
        "otazka": "Kdo vynalezl raketu na kapalné palivo?",
        "odpoved": "Robert Goddard"
      },
      {
        "otazka": "Kdy odstartoval první člověk do vesmíru?",
        "odpoved": "12. dubna 1961"
      },
      {
        "otazka": "Kdo byl prvním člověkem ve vesmíru?",
        "odpoved": "Jurij Gagarin"
      },
      {
        "otazka": "Kdo jako první vstoupil na Měsíc?",
        "odpoved": "Neil Armstrong"
      },
      {
        "otazka": "Kdy přistáli lidé poprvé na Měsíci?",
        "odpoved": "20. července 1969"
      },
      {
        "otazka": "Kdo vynalezl umělou družici Sputnik?",
        "odpoved": "Sovětský svaz pod vedením Sergeje Koroljova"
      },
      {
        "otazka": "Kdy byla vypuštěna první umělá družice Sputnik 1?",
        "odpoved": "4. října 1957"
      },
      {
        "otazka": "Kdo vynalezl padák?",
        "odpoved": "André-Jacques Garnerin"
      },
      {
        "otazka": "Kdo vynalezl horkovzdušný balon?",
        "odpoved": "Bratři Montgolfierové"
      },
      {
        "otazka": "Kdy vzlétl první horkovzdušný balon s lidmi?",
        "odpoved": "Roku 1783"
      },
      {
        "otazka": "Kdo vynalezl vzducholoď zeppelin?",
        "odpoved": "Ferdinand von Zeppelin"
      },
      {
        "otazka": "Kdo vynalezl výtah s bezpečnostní brzdou?",
        "odpoved": "Elisha Otis"
      },
      {
        "otazka": "Kdo vynalezl eskalátor?",
        "odpoved": "Jesse Reno a Charles Seeberger"
      },
      {
        "otazka": "Kdo vynalezl klimatizaci?",
        "odpoved": "Willis Carrier"
      },
      {
        "otazka": "Kdo vynalezl neonovou reklamu?",
        "odpoved": "Georges Muse"
      },
      {
        "otazka": "Kdo vynalezl kuličkové pero?",
        "odpoved": "László Bíró"
      },
      {
        "otazka": "Kdo vynalezl plnicí pero?",
        "odpoved": "Lewis Waterman"
      },
      {
        "otazka": "Kdo vynalezl gumu na mazání tužky?",
        "odpoved": "Edward Nairne"
      },
      {
        "otazka": "Kdo vynalezl tužku?",
        "odpoved": "Nicolas-Jacques Conté"
      },
      {
        "otazka": "Kdo vynalezl papír?",
        "odpoved": "Cchaj Lun v Číně"
      },
      {
        "otazka": "Kdy byl vynalezen papír?",
        "odpoved": "Kolem roku 105 našeho letopočtu v Číně"
      },
      {
        "otazka": "Kdo vynalezl kompas?",
        "odpoved": "Číňané (ve starověké Číně)"
      },
      {
        "otazka": "Kdo vynalezl střelný prach?",
        "odpoved": "Číňané (ve starověké Číně)"
      },
      {
        "otazka": "Kdo vynalezl hedvábí? Podle legendy čínská císařovna.",
        "odpoved": "Lej-cu (Lei Zu)"
      },
      {
        "otazka": "Kdo vynalezl porcelán?",
        "odpoved": "Číňané, v Evropě Johann Friedrich Böttger"
      },
      {
        "otazka": "Kdo vynalezl sklo?",
        "odpoved": "Staří Egypťané a Féničané"
      },
      {
        "otazka": "Kdo vynalezl kolo?",
        "odpoved": "Neznámý vynálezce v Mezopotámii kolem roku 3500 před naším letopočtem"
      },
      {
        "otazka": "Kdo vynalezl zápalky?",
        "odpoved": "John Walker"
      },
      {
        "otazka": "Kdo vynalezl zapalovač?",
        "odpoved": "Johann Wolfgang Döbereiner"
      },
      {
        "otazka": "Kdo vynalezl konzervy?",
        "odpoved": "Nicolas Appert"
      },
      {
        "otazka": "Kdo vynalezl otvírák na konzervy?",
        "odpoved": "Ezra Warner"
      },
      {
        "otazka": "Kdo vynalezl žvýkačku?",
        "odpoved": "Thomas Adams"
      },
      {
        "otazka": "Kdo vynalezl lízátko Chupa Chups?",
        "odpoved": "Enric Bernat"
      },
      {
        "otazka": "Kdo vynalezl hranolky? Podle pověsti Belgičané.",
        "odpoved": "Belgičané (nebo Francouzi)"
      },
      {
        "otazka": "Kdo vynalezl sendvič?",
        "odpoved": "John Montagu, hrabě ze Sandwiche"
      },
      {
        "otazka": "Kdo vynalezl croissant? Podle legendy vídeňští pekaři.",
        "odpoved": "Vídeňští pekaři"
      },
      {
        "otazka": "Kdo vynalezl LEGO kostky?",
        "odpoved": "Ole Kirk Christiansen"
      },
      {
        "otazka": "Kdy vznikla firma LEGO?",
        "odpoved": "Roku 1932 v Dánsku"
      },
      {
        "otazka": "Kdo vynalezl Rubikova kostku?",
        "odpoved": "Ernő Rubik"
      },
      {
        "otazka": "Kdy byla vynalezena Rubikova kostka?",
        "odpoved": "Roku 1974"
      },
      {
        "otazka": "Kdo vynalezl yo-yo?",
        "odpoved": "Starověcí Řekové a Číňané, moderní Pedro Flores"
      },
      {
        "otazka": "Kdo vynalezl frisbee?",
        "odpoved": "Walter Frederick Morrison"
      },
      {
        "otazka": "Kdo vynalezl skateboard?",
        "odpoved": "Kalifornští surfaři v 50. letech 20. století"
      },
      {
        "otazka": "Kdo vynalezl snowboard?",
        "odpoved": "Sherman Poppen"
      },
      {
        "otazka": "Kdo vynalezl horské kolo?",
        "odpoved": "Gary Fisher a Charlie Kelly"
      },
      {
        "otazka": "Kdo vynalezl elektrickou kytaru?",
        "odpoved": "George Beauchamp a Adolph Rickenbacker"
      },
      {
        "otazka": "Kdo vynalezl syntezátor Moog?",
        "odpoved": "Robert Moog"
      },
      {
        "otazka": "Kdo vynalezl walkman?",
        "odpoved": "Akio Morita a Masaru Ibuka (Sony)"
      },
      {
        "otazka": "Kdy byl uveden první Walkman?",
        "odpoved": "Roku 1979"
      },
      {
        "otazka": "Kdo vynalezl CD disk?",
        "odpoved": "Firmy Philips a Sony"
      },
      {
        "otazka": "Kdy bylo uvedeno CD?",
        "odpoved": "Roku 1982"
      },
      {
        "otazka": "Kdo vynalezl MP3 formát?",
        "odpoved": "Karlheinz Brandenburg a tým Fraunhoferova institutu"
      },
      {
        "otazka": "Kdo vynalezl USB?",
        "odpoved": "Ajay Bhatt a tým Intelu"
      },
      {
        "otazka": "Kdy bylo představeno USB?",
        "odpoved": "Roku 1996"
      },
      {
        "otazka": "Kdo vynalezl Wi-Fi?",
        "odpoved": "John O'Sullivan a tým CSIRO"
      },
      {
        "otazka": "Kdo vynalezl Bluetooth?",
        "odpoved": "Jaap Haartsen"
      },
      {
        "otazka": "Kdo vynalezl dotykovou obrazovku?",
        "odpoved": "Eric Arthur Johnson"
      },
      {
        "otazka": "Kdo vynalezl 3D tisk?",
        "odpoved": "Chuck Hull"
      },
      {
        "otazka": "Kdy byl vynalezen 3D tisk?",
        "odpoved": "Roku 1983"
      },
      {
        "otazka": "Kdo vynalezl solární článek?",
        "odpoved": "Charles Fritts"
      },
      {
        "otazka": "Kdo vynalezl větrnou turbínu pro elektřinu?",
        "odpoved": "Charles Brush"
      },
      {
        "otazka": "Kdo vynalezl baterii?",
        "odpoved": "Alessandro Volta"
      },
      {
        "otazka": "Kdy byla vynalezena baterie?",
        "odpoved": "Roku 1800"
      },
      {
        "otazka": "Kdo vynalezl elektromotor?",
        "odpoved": "Michael Faraday a Thomas Davenport"
      },
      {
        "otazka": "Kdo vynalezl generátor?",
        "odpoved": "Michael Faraday"
      },
      {
        "otazka": "Kdo vynalezl žárovku s uhlíkovým vláknem před Edisonem?",
        "odpoved": "Joseph Swan"
      },
      {
        "otazka": "Kdo vynalezl neonku?",
        "odpoved": "Georges Muse"
      },
      {
        "otazka": "Kdo vynalezl LED diodu?",
        "odpoved": "Nick Holonyak"
      },
      {
        "otazka": "Kdy byla vynalezena LED?",
        "odpoved": "Roku 1962"
      },
      {
        "otazka": "Kdo vynalezl modrou LED, za kterou byla Nobelova cena?",
        "odpoved": "Shuji Nakamura, Isamu Akasaki a Hiroshi Amano"
      }
    ]
  },
  {
    "tema": "Biologie",
    "nazev": "Zvířata – zajímavosti",
    "zasobnik": [
      {
        "otazka": "Který obojživelník z Mexika umí dorůst ztracené nohy i kousek srdce?",
        "odpoved": "Axolotl"
      },
      {
        "otazka": "Který hlodavec má oranžové zuby a staví si hráze z větví?",
        "odpoved": "Bobr"
      },
      {
        "otazka": "Který hmyz slyší ušima umístěnýma na předních nohách a cvrká křídly?",
        "odpoved": "Cvrček"
      },
      {
        "otazka": "Který mořský savec spí vždy jen jednou polovinou mozku?",
        "odpoved": "Delfín"
      },
      {
        "otazka": "U kterého australského ptáka sedí na vejcích samec, ne samice?",
        "odpoved": "Emu"
      },
      {
        "otazka": "Která malá pouštní liška má obrovské uši, které ji ochlazují?",
        "odpoved": "Fenek"
      },
      {
        "otazka": "Která kočkovitá šelma je nejrychlejším zvířetem na souši?",
        "odpoved": "Gepard"
      },
      {
        "otazka": "Které africké zvíře vylučuje růžový sekret, který ho chrání před sluncem?",
        "odpoved": "Hroch"
      },
      {
        "otazka": "Který plaz umí měnit barvu a každým okem se dívat jinam?",
        "odpoved": "Chameleon"
      },
      {
        "otazka": "Která africká antilopa dokáže vyskočit až tři metry vysoko?",
        "odpoved": "Impala"
      },
      {
        "otazka": "Který savec snáší vejce, a přesto kojí mláďata mlékem? Má bodliny.",
        "odpoved": "Ježura"
      },
      {
        "otazka": "Které australské zvíře má otisky prstů skoro jako člověk?",
        "odpoved": "Koala"
      },
      {
        "otazka": "Které zvíře se pohybuje tak pomalu, že mu v srsti rostou řasy?",
        "odpoved": "Lenochod"
      },
      {
        "otazka": "U které ryby nosí mláďata ve vaku samec, ne samice?",
        "odpoved": "Mořský koník"
      },
      {
        "otazka": "Který létající savec spí hlavou dolů a orientuje se zvukem?",
        "odpoved": "Netopýr"
      },
      {
        "otazka": "Které domácí zvíře si pamatuje tváře lidí i po letech?",
        "odpoved": "Ovce"
      },
      {
        "otazka": "Který australský savec má zobák jako kachna a snáší vejce?",
        "odpoved": "Ptakopysk"
      },
      {
        "otazka": "Který malý australský klokan vypadá, jako by se pořád usmíval?",
        "odpoved": "Quokka"
      },
      {
        "otazka": "Který korýš si hledá prázdné ulity a nosí je jako domeček?",
        "odpoved": "Rak poustevník"
      },
      {
        "otazka": "Které zvíře si povídá s ostatními vibracemi přes zem a má chobot?",
        "odpoved": "Slon"
      },
      {
        "otazka": "Která velká kočka má pruhy nejen na srsti, ale i na kůži?",
        "odpoved": "Tygr"
      },
      {
        "otazka": "Který mořský měkkýš umí během života změnit pohlaví?",
        "odpoved": "Ústřice"
      },
      {
        "otazka": "Který savec je největší zvíře, jaké kdy na Zemi žilo?",
        "odpoved": "Velryba modrá"
      },
      {
        "otazka": "Které zvíře má pruhy jedinečné jako otisky prstů, žádné dva nejsou stejné?",
        "odpoved": "Zebra"
      },
      {
        "otazka": "Které zvíře má dlouhý krk, ale stejně jen sedm krčních obratlů jako člověk?",
        "odpoved": "Žirafa"
      },
      {
        "otazka": "Který obří had z Amazonie rodí živá mláďata místo vajec?",
        "odpoved": "Anakonda"
      },
      {
        "otazka": "Který drobný hmyz dokáže skočit mnohonásobně dál, než je sám velký?",
        "odpoved": "Blecha"
      },
      {
        "otazka": "Který obojživelník z našich rybníků umí dorůst nohu i část srdce?",
        "odpoved": "Čolek"
      },
      {
        "otazka": "Který hlodavec je celý pokrytý ostrými ostny?",
        "odpoved": "Dikobraz"
      },
      {
        "otazka": "Která ryba umí dát elektrický výboj silný jako zásuvka?",
        "odpoved": "Elektrický úhoř"
      },
      {
        "otazka": "Která domácí šelma prospí většinu dne, klidně i 18 hodin?",
        "odpoved": "Fretka"
      },
      {
        "otazka": "Který lidoop má jedinečný otisk nosu, podle kterého ho poznají?",
        "odpoved": "Gorila"
      },
      {
        "otazka": "Které mořské zvíře nemá mozek ani krev a dorůstají mu ramena?",
        "odpoved": "Hvězdice"
      },
      {
        "otazka": "Které zvíře má tři srdce a modrou krev?",
        "odpoved": "Chobotnice"
      },
      {
        "otazka": "Který pták s dlouhým zahnutým zobákem byl posvátný ve starém Egyptě?",
        "odpoved": "Ibis"
      },
      {
        "otazka": "Která americká kočkovitá šelma skvěle plave a loví i kajmany?",
        "odpoved": "Jaguár"
      },
      {
        "otazka": "Které zvíře neumí couvat, protože mu v tom brání silný ocas?",
        "odpoved": "Klokan"
      },
      {
        "otazka": "Která šelma slyší myš pískat i pod hlubokým sněhem?",
        "odpoved": "Liška"
      },
      {
        "otazka": "Které mořské zvíře nemá mozek, srdce ani kosti a žahá?",
        "odpoved": "Medúza"
      },
      {
        "otazka": "Které zvíře má roh ze stejné látky jako naše nehty?",
        "odpoved": "Nosorožec"
      },
      {
        "otazka": "Který prastarý mořský tvor má modrou krev, která pomáhá vyrábět léky?",
        "odpoved": "Ostrorep"
      },
      {
        "otazka": "Který pták dokáže napodobit lidskou řeč i zvuky z okolí?",
        "odpoved": "Papoušek"
      },
      {
        "otazka": "Která malá zelená žába má na prstech přísavky a leze po stromech?",
        "odpoved": "Rosnička"
      },
      {
        "otazka": "Které zvíře stojí na zadních a hlídkuje, zatímco ostatní hledají jídlo?",
        "odpoved": "Surikata"
      },
      {
        "otazka": "U kterého antarktického ptáka zahřívá vejce v zimě samec?",
        "odpoved": "Tučňák císařský"
      },
      {
        "otazka": "Který náš nejedovatý had někdy předstírá, že je mrtvý?",
        "odpoved": "Užovka"
      },
      {
        "otazka": "Který hmyz má pět očí a ostatním ukazuje cestu ke květům tancem?",
        "odpoved": "Včela"
      },
      {
        "otazka": "Který náš jediný jedovatý had rodí živá mláďata?",
        "odpoved": "Zmije"
      },
      {
        "otazka": "Která ryba má kostru z chrupavky a zuby, které jí pořád dorůstají?",
        "odpoved": "Žralok"
      },
      {
        "otazka": "Který plaz s širokým čenichem žije v Americe a umí přežít i mráz ve vodě?",
        "odpoved": "Aligátor"
      },
      {
        "otazka": "Který motýl ochutnává jídlo nohama?",
        "odpoved": "Bělásek"
      },
      {
        "otazka": "Který pták se každý rok vrací na stejné hnízdo na komíně?",
        "odpoved": "Čáp"
      },
      {
        "otazka": "Který pták má jazyk tak dlouhý, že se mu obtáčí kolem lebky?",
        "odpoved": "Datel"
      },
      {
        "otazka": "Která obří africká antilopa má rohy u samců i samic?",
        "odpoved": "Eland"
      },
      {
        "otazka": "Která šelma z Madagaskaru vypadá trochu jako kočka a trochu jako pes?",
        "odpoved": "Fosa"
      },
      {
        "otazka": "Která antilopa při útěku před šelmou vyskakuje vysoko do vzduchu?",
        "odpoved": "Gazela"
      },
      {
        "otazka": "Který plž má tisíce drobných zoubků na jazýčku?",
        "odpoved": "Hlemýžď"
      },
      {
        "otazka": "Který had varuje nepřátele chrastěním špičky ocasu?",
        "odpoved": "Chřestýš"
      },
      {
        "otazka": "Který lemur z Madagaskaru ráno hlasitě zpívá do pralesa?",
        "odpoved": "Indri"
      },
      {
        "otazka": "Které zvíře si staví pod zemí spletité chodby a komory?",
        "odpoved": "Jezevec"
      },
      {
        "otazka": "U kterého plaza rozhoduje teplota písku, jestli se z vajec vylíhnou samci, nebo samice?",
        "odpoved": "Krokodýl"
      },
      {
        "otazka": "Které zvíře z And, když se naštve, plive?",
        "odpoved": "Lama"
      },
      {
        "otazka": "Který arktický savec má dlouhé kly a fousy jako kartáč?",
        "odpoved": "Mrož"
      },
      {
        "otazka": "U kterého jihoamerického nelétavého ptáka sedí na vejcích samec?",
        "odpoved": "Nandu"
      },
      {
        "otazka": "Které domácí zvíře má obrovské uši a hlasitě hýká?",
        "odpoved": "Osel"
      },
      {
        "otazka": "Který pták má oko větší než mozek?",
        "odpoved": "Pštros"
      },
      {
        "otazka": "Která oranžová ryba z korálových útesů umí změnit pohlaví?",
        "odpoved": "Ryba klaun"
      },
      {
        "otazka": "Který noční pták otočí hlavu skoro dokola, o 270 stupňů?",
        "odpoved": "Sova"
      },
      {
        "otazka": "Které pralesní zvíře má krátký chobotek a je příbuzné koně?",
        "odpoved": "Tapír"
      },
      {
        "otazka": "Která ryba se vydává na obrovskou cestu až do Sargasového moře, aby se rozmnožila?",
        "odpoved": "Úhoř"
      },
      {
        "otazka": "Které zvíře si ve vodě drží tlapky s kamarádem, aby neuplavalo?",
        "odpoved": "Vydra"
      },
      {
        "otazka": "Která akvarijní ryba si pamatuje věci celé měsíce, ne jen pár vteřin?",
        "odpoved": "Zlatá rybka"
      },
      {
        "otazka": "Který plaz se dožívá přes sto let a nosí si domeček na zádech?",
        "odpoved": "Želva"
      },
      {
        "otazka": "Která jihoamerická ryba umí vyskočit z vody a chytit hmyz na větvi?",
        "odpoved": "Arowana"
      },
      {
        "otazka": "Které velké zvíře z prérií je největší suchozemský savec Severní Ameriky?",
        "odpoved": "Bizon"
      },
      {
        "otazka": "Který pták z luk předstírá zraněné křídlo, aby odvedl dravce od hnízda?",
        "odpoved": "Čejka"
      },
      {
        "otazka": "Které pouštní zvíře má jeden hrb plný tuku?",
        "odpoved": "Dromedár"
      },
      {
        "otazka": "Který mořský pták umí spát i za letu?",
        "odpoved": "Fregatka"
      },
      {
        "otazka": "Který krokodýl má úzký dlouhý čenich plný zubů a loví ryby v Indii?",
        "odpoved": "Gaviál"
      },
      {
        "otazka": "Která africká šelma se ozývá zvukem podobným smíchu?",
        "odpoved": "Hyena"
      },
      {
        "otazka": "Který brouk valí kuličku trusu a orientuje se podle Mléčné dráhy?",
        "odpoved": "Chrobák"
      },
      {
        "otazka": "Které zvíře každý rok shazuje parohy a narostou mu nové?",
        "odpoved": "Jelen"
      },
      {
        "otazka": "Který novozélandský pták má nosní dírky na konci zobáku?",
        "odpoved": "Kivi"
      },
      {
        "otazka": "Které zvíře z Madagaskaru má dlouhý pruhovaný ocas?",
        "odpoved": "Lemur"
      },
      {
        "otazka": "Které zvíře má jazyk dlouhý přes půl metru a jí mravence?",
        "odpoved": "Mravenečník"
      },
      {
        "otazka": "Která malá šelma u vody má tmavou srst a skvěle plave?",
        "odpoved": "Norek"
      },
      {
        "otazka": "Která opice umí používat kameny jako kladivo na ořechy?",
        "odpoved": "Opice kapucín"
      },
      {
        "otazka": "Který drobný lovec má osm očí a skáče na kořist?",
        "odpoved": "Pavouk skákavka"
      },
      {
        "otazka": "Který pták z Nové Guineje předvádí barevné tanečky?",
        "odpoved": "Rajka"
      },
      {
        "otazka": "Který mořský tvor mění barvu i tvar a má tři srdce?",
        "odpoved": "Sépie"
      },
      {
        "otazka": "Který pták má obrovský barevný zobák, ale je překvapivě lehký?",
        "odpoved": "Tukan"
      },
      {
        "otazka": "Která opice z Amazonie má holý červený obličej?",
        "odpoved": "Uakari"
      },
      {
        "otazka": "Který pták každé jaro přilétá z Afriky a staví hnízdo z bláta?",
        "odpoved": "Vlaštovka"
      },
      {
        "otazka": "U kterého ptáka samec zazdí samici v dutině stromu a krmí ji otvorem?",
        "odpoved": "Zoborožec"
      },
      {
        "otazka": "Který obojživelník v zimě může zmrznout a na jaře zase ožít?",
        "odpoved": "Žába"
      }
    ]
  },
  {
    "tema": "Biologie",
    "nazev": "Zvířata – znalosti",
    "zasobnik": [
      {
        "otazka": "Jak se jmenuje rychlé kopytnaté zvíře z africké savany s rohy?",
        "odpoved": "Antilopa"
      },
      {
        "otazka": "Jak se jmenuje samec ovce?",
        "odpoved": "Beran"
      },
      {
        "otazka": "Který velký pták s dlouhýma nohama hnízdí na komínech a loví žáby?",
        "odpoved": "Čáp"
      },
      {
        "otazka": "Který chytrý mořský savec skáče nad hladinu a dýchá otvorem na hlavě?",
        "odpoved": "Delfín"
      },
      {
        "otazka": "Který velký nelétavý pták žije v Austrálii?",
        "odpoved": "Emu"
      },
      {
        "otazka": "Která malá liška s obrovskýma ušima žije na Sahaře?",
        "odpoved": "Fenek"
      },
      {
        "otazka": "Která skvrnitá kočkovitá šelma z Afriky běhá nejrychleji?",
        "odpoved": "Gepard"
      },
      {
        "otazka": "Které těžké zvíře tráví den v afrických řekách a v noci se pase?",
        "odpoved": "Hroch"
      },
      {
        "otazka": "Který plaz chytá hmyz dlouhým lepkavým jazykem?",
        "odpoved": "Chameleon"
      },
      {
        "otazka": "Jak se jmenuje štíhlá africká antilopa s pruhy na bocích?",
        "odpoved": "Impala"
      },
      {
        "otazka": "Která skvrnitá šelma žije v pralesích Ameriky?",
        "odpoved": "Jaguár"
      },
      {
        "otazka": "Které zvíře nosí mládě ve vaku a skáče na zadních nohách?",
        "odpoved": "Klokan"
      },
      {
        "otazka": "Které zvíře se nazývá králem zvířat a samec má hřívu?",
        "odpoved": "Lev"
      },
      {
        "otazka": "Které velké zvíře z lesů v zimě spí a má rádo med?",
        "odpoved": "Medvěd"
      },
      {
        "otazka": "Který savec létá v noci a loví hmyz?",
        "odpoved": "Netopýr"
      },
      {
        "otazka": "Který velký dravý pták má zahnutý zobák a ostré drápy?",
        "odpoved": "Orel"
      },
      {
        "otazka": "Které černobílé zvíře z Číny jí hlavně bambus?",
        "odpoved": "Panda"
      },
      {
        "otazka": "Jak se jmenuje malý australský klokan, který vypadá, že se usmívá?",
        "odpoved": "Quokka"
      },
      {
        "otazka": "Která kočkovitá šelma s štětičkami na uších žije i v českých lesích?",
        "odpoved": "Rys"
      },
      {
        "otazka": "Které zvíře má chobot a velké uši?",
        "odpoved": "Slon"
      },
      {
        "otazka": "Která pruhovaná kočkovitá šelma žije v Asii?",
        "odpoved": "Tygr"
      },
      {
        "otazka": "Který nejedovatý had žije u českých rybníků a má žluté skvrny za hlavou?",
        "odpoved": "Užovka"
      },
      {
        "otazka": "Která šelma žije ve smečce a vyje na měsíc?",
        "odpoved": "Vlk"
      },
      {
        "otazka": "Které africké zvíře vypadá jako kůň s černobílými pruhy?",
        "odpoved": "Zebra"
      },
      {
        "otazka": "Které zvíře má nejdelší krk a okusuje listy z vysokých stromů?",
        "odpoved": "Žirafa"
      },
      {
        "otazka": "Který plaz s širokým čenichem žije v řekách Ameriky?",
        "odpoved": "Aligátor"
      },
      {
        "otazka": "Který pták z polí má samec dlouhý ocas a barevnou hlavu?",
        "odpoved": "Bažant"
      },
      {
        "otazka": "Který hmyz v létě cvrká na loukách?",
        "odpoved": "Cvrček"
      },
      {
        "otazka": "Který pták klepe zobákem do stromů a hledá larvy?",
        "odpoved": "Datel"
      },
      {
        "otazka": "Jak se jmenuje jedna z největších antilop Afriky?",
        "odpoved": "Eland"
      },
      {
        "otazka": "Která domácí šelma s dlouhým tělem se chová i jako mazlíček?",
        "odpoved": "Fretka"
      },
      {
        "otazka": "Který největší lidoop žije v afrických pralesích?",
        "odpoved": "Gorila"
      },
      {
        "otazka": "Který plž si nosí ulitu na zádech?",
        "odpoved": "Hlemýžď"
      },
      {
        "otazka": "Které mořské zvíře má osm chapadel s přísavkami?",
        "odpoved": "Chobotnice"
      },
      {
        "otazka": "Který pták má dlouhý zahnutý zobák a brodí se v mělké vodě?",
        "odpoved": "Ibis"
      },
      {
        "otazka": "Které zvíře s černobíle pruhovanou hlavou žije v noře v lese?",
        "odpoved": "Jezevec"
      },
      {
        "otazka": "Které zvíře z Austrálie jí listy eukalyptu a spí na stromech?",
        "odpoved": "Koala"
      },
      {
        "otazka": "Která rezavá šelma s huňatým ocasem loví myši?",
        "odpoved": "Liška"
      },
      {
        "otazka": "Který drobný hmyz žije ve velkých koloniích a staví mraveniště?",
        "odpoved": "Mravenec"
      },
      {
        "otazka": "Které zvíře má na nose jeden nebo dva rohy?",
        "odpoved": "Nosorožec"
      },
      {
        "otazka": "Který rezavý lidoop žije na Borneu a Sumatře?",
        "odpoved": "Orangutan"
      },
      {
        "otazka": "Který největší pták světa běhá po africké savaně a nelétá?",
        "odpoved": "Pštros"
      },
      {
        "otazka": "Který obojživelník má bradavičnatou kůži a leze pomalu?",
        "odpoved": "Ropucha"
      },
      {
        "otazka": "Který pták loví v noci a má velké oči dopředu?",
        "odpoved": "Sova"
      },
      {
        "otazka": "Který pták z Antarktidy nelétá, ale výborně plave?",
        "odpoved": "Tučňák"
      },
      {
        "otazka": "Která ryba má dlouhé hadovité tělo?",
        "odpoved": "Úhoř"
      },
      {
        "otazka": "Která šelma loví ryby v řekách a má plovací blány?",
        "odpoved": "Vydra"
      },
      {
        "otazka": "Které zvíře z polí má dlouhé uši a mláďata se rodí se srstí?",
        "odpoved": "Zajíc"
      },
      {
        "otazka": "Která velká ryba má několik řad ostrých zubů?",
        "odpoved": "Žralok"
      },
      {
        "otazka": "Které zvíře z Jižní Ameriky se chová pro měkkou vlnu?",
        "odpoved": "Alpaka"
      },
      {
        "otazka": "Který hlodavec staví hráze a má plochý ocas?",
        "odpoved": "Bobr"
      },
      {
        "otazka": "Který obojživelník s ocasem žije v rybnících a samec má na jaře hřebínek?",
        "odpoved": "Čolek"
      },
      {
        "otazka": "Které zvíře má lopatovité parohy a žije v oborách?",
        "odpoved": "Daněk"
      },
      {
        "otazka": "Jak se jmenuje největší šelma Madagaskaru?",
        "odpoved": "Fosa"
      },
      {
        "otazka": "Která štíhlá antilopa skáče a běhá po africké savaně?",
        "odpoved": "Gazela"
      },
      {
        "otazka": "Která africká šelma má silné čelisti a skvrnitou srst?",
        "odpoved": "Hyena"
      },
      {
        "otazka": "Který jedovatý had z Ameriky chrastí ocasem?",
        "odpoved": "Chřestýš"
      },
      {
        "otazka": "Které zvíře z lesa má samec velké parohy?",
        "odpoved": "Jelen"
      },
      {
        "otazka": "Který velký plaz číhá v tropických řekách na kořist?",
        "odpoved": "Krokodýl"
      },
      {
        "otazka": "Které zvíře nosí v Andách náklady a je příbuzné velblouda?",
        "odpoved": "Lama"
      },
      {
        "otazka": "Který savec z Arktidy má dlouhé kly a silnou kůži?",
        "odpoved": "Mrož"
      },
      {
        "otazka": "Který nelétavý pták běhá po jihoamerických pláních?",
        "odpoved": "Nandu"
      },
      {
        "otazka": "Které domácí zvíře dává vlnu a mléko?",
        "odpoved": "Ovce"
      },
      {
        "otazka": "Který barevný pták z tropů umí opakovat slova?",
        "odpoved": "Papoušek"
      },
      {
        "otazka": "Který korýš s klepety žije v čistých potocích?",
        "odpoved": "Rak"
      },
      {
        "otazka": "Které malé zvíře z pouště Kalahari stojí na zadních a hlídá?",
        "odpoved": "Surikata"
      },
      {
        "otazka": "Které pralesní zvíře má krátký chobotek?",
        "odpoved": "Tapír"
      },
      {
        "otazka": "Který měkkýš v moři někdy vytváří perly?",
        "odpoved": "Ústřice"
      },
      {
        "otazka": "Který hmyz vyrábí med a opyluje květy?",
        "odpoved": "Včela"
      },
      {
        "otazka": "Který jedovatý had z Česka má na zádech klikatou čáru?",
        "odpoved": "Zmije"
      },
      {
        "otazka": "Který plaz nosí krunýř a stahuje do něj hlavu?",
        "odpoved": "Želva"
      },
      {
        "otazka": "Který obří had žije v Amazonii a škrtí kořist?",
        "odpoved": "Anakonda"
      },
      {
        "otazka": "Který drobný hmyz skáče a saje krev zvířatům i lidem?",
        "odpoved": "Blecha"
      },
      {
        "otazka": "Který chlupatý hmyz opyluje květy a bzučí hlubokým tónem?",
        "odpoved": "Čmelák"
      },
      {
        "otazka": "Který hlodavec je pokrytý dlouhými ostny?",
        "odpoved": "Dikobraz"
      },
      {
        "otazka": "Který mořský pták má obrovský červený vak pod zobákem?",
        "odpoved": "Fregatka"
      },
      {
        "otazka": "Který lidoop z Asie se houpe na dlouhých pažích po stromech?",
        "odpoved": "Gibon"
      },
      {
        "otazka": "Které mořské zvíře má obvykle pět ramen?",
        "odpoved": "Hvězdice"
      },
      {
        "otazka": "Který brouk valí kuličky trusu?",
        "odpoved": "Chrobák"
      },
      {
        "otazka": "Jak se jmenuje velký lemur z Madagaskaru, který skáče ze stromu na strom?",
        "odpoved": "Indri"
      },
      {
        "otazka": "Který drobný plaz se vyhřívá na kamenech a umí odhodit ocas?",
        "odpoved": "Ještěrka"
      },
      {
        "otazka": "Který nelétavý pták je symbolem Nového Zélandu?",
        "odpoved": "Kivi"
      },
      {
        "otazka": "Které zvíře visí na stromech Jižní Ameriky a pohybuje se velmi pomalu?",
        "odpoved": "Lenochod"
      },
      {
        "otazka": "Které rosolovité mořské zvíře žahá chapadly?",
        "odpoved": "Medúza"
      },
      {
        "otazka": "Která arktická velryba má dlouhý spirálový kel?",
        "odpoved": "Narval"
      },
      {
        "otazka": "Které domácí zvíře má dlouhé uši a hýká?",
        "odpoved": "Osel"
      },
      {
        "otazka": "Který australský savec má kachní zobák a snáší vejce?",
        "odpoved": "Ptakopysk"
      },
      {
        "otazka": "Která zelená žába leze po stromech a rákosí?",
        "odpoved": "Rosnička"
      },
      {
        "otazka": "Který mořský tvor vypouští inkoust a mění barvu?",
        "odpoved": "Sépie"
      },
      {
        "otazka": "Který pták z tropů má obrovský barevný zobák?",
        "odpoved": "Tukan"
      },
      {
        "otazka": "Která opice z Amazonie má červený holý obličej?",
        "odpoved": "Uakari"
      },
      {
        "otazka": "Které zvíře je největší na světě a žije v oceánu?",
        "odpoved": "Velryba modrá"
      },
      {
        "otazka": "Který pták má obrovský zobák s výrůstkem nahoře?",
        "odpoved": "Zoborožec"
      },
      {
        "otazka": "Který obojživelník skáče, kváká a jako mládě je pulec?",
        "odpoved": "Žába"
      }
    ]
  },
  {
    "tema": "Biologie",
    "nazev": "Rostliny",
    "zasobnik": [
      {
        "otazka": "Která pouštní rostlina z Mexika má silné pichlavé listy v růžici?",
        "odpoved": "Agáve"
      },
      {
        "otazka": "Který strom poznáš podle bílé kůry s černými skvrnami?",
        "odpoved": "Bříza"
      },
      {
        "otazka": "Který žlutý kyselý plod si dáváme do čaje?",
        "odpoved": "Citron"
      },
      {
        "otazka": "Který mohutný strom má plody žaludy?",
        "odpoved": "Dub"
      },
      {
        "otazka": "Který australský strom má vonné listy, které jí koala?",
        "odpoved": "Eukalyptus"
      },
      {
        "otazka": "Který strom ze Středomoří dává sladké plody fíky?",
        "odpoved": "Fíkovník"
      },
      {
        "otazka": "Která barevná květina s velkým květem se často dává do vázy?",
        "odpoved": "Gerbera"
      },
      {
        "otazka": "Který ovocný strom dává sladké hrušky?",
        "odpoved": "Hrušeň"
      },
      {
        "otazka": "Která květina kvete na podzim a často se nosí na hroby?",
        "odpoved": "Chryzantéma"
      },
      {
        "otazka": "Jak se latinsky jmenuje kosatec, květina s mečovitými listy?",
        "odpoved": "Iris"
      },
      {
        "otazka": "Který strom dává jablka?",
        "odpoved": "Jabloň"
      },
      {
        "otazka": "Která luční květina má bílé okvětní lístky a žlutý střed?",
        "odpoved": "Kopretina"
      },
      {
        "otazka": "Který strom je národním stromem Česka a má srdčité listy?",
        "odpoved": "Lípa"
      },
      {
        "otazka": "Která rostlina má velký červený květ a semínka na pečivo?",
        "odpoved": "Mák"
      },
      {
        "otazka": "Která jarní květina má žlutý květ s trubičkou uprostřed?",
        "odpoved": "Narcis"
      },
      {
        "otazka": "Která tropická květina se pěstuje v květináči a dlouho kvete?",
        "odpoved": "Orchidej"
      },
      {
        "otazka": "Která žlutá květina se mění v chmýří, do kterého se fouká?",
        "odpoved": "Pampeliška"
      },
      {
        "otazka": "Které drobné zrno z And se vaří jako příloha a čte se kinoa?",
        "odpoved": "Quinoa"
      },
      {
        "otazka": "Která květina má trny a vonné květy?",
        "odpoved": "Růže"
      },
      {
        "otazka": "Která vysoká rostlina má obrovský žlutý květ plný semínek?",
        "odpoved": "Slunečnice"
      },
      {
        "otazka": "Která jarní cibulová květina je slavná v Nizozemsku?",
        "odpoved": "Tulipán"
      },
      {
        "otazka": "Která žlutá květina ve tvaru kuličky roste na vlhkých loukách?",
        "odpoved": "Upolín"
      },
      {
        "otazka": "Který strom u vody má dlouhé ohebné proutky?",
        "odpoved": "Vrba"
      },
      {
        "otazka": "Která pouštní rostlina z Namibie má jen dva listy a žije stovky let?",
        "odpoved": "Welwitschie"
      },
      {
        "otazka": "Jak se říká rostlině, která je přizpůsobená životu v suchu?",
        "odpoved": "Xerofyt"
      },
      {
        "otazka": "Která zelenina tvoří velkou hlávku z listů a kvasí se na kysané?",
        "odpoved": "Zelí"
      },
      {
        "otazka": "Které obilí se mele na tmavou mouku na chleba?",
        "odpoved": "Žito"
      },
      {
        "otazka": "Který tropický plod má pichlavou slupku a korunku listů?",
        "odpoved": "Ananas"
      },
      {
        "otazka": "Který jehličnatý strom má dlouhé jehlice a šišky?",
        "odpoved": "Borovice"
      },
      {
        "otazka": "Která zelenina má vrstvy a při krájení rozpláče oči?",
        "odpoved": "Cibule"
      },
      {
        "otazka": "Který velký oranžový plod se vyřezává na Halloween?",
        "odpoved": "Dýně"
      },
      {
        "otazka": "Která léčivá rostlina má fialové květy s vystouplým středem?",
        "odpoved": "Echinacea"
      },
      {
        "otazka": "Která luštěnina roste v luscích a někdy se pne po tyčce?",
        "odpoved": "Fazol"
      },
      {
        "otazka": "Který velký citrus je hořkokyselý a má růžovou dužinu?",
        "odpoved": "Grapefruit"
      },
      {
        "otazka": "Která léčivá bylina s bílými kvítky se pije jako čaj na bolení břicha?",
        "odpoved": "Heřmánek"
      },
      {
        "otazka": "Která popínavá rostlina se přidává do piva?",
        "odpoved": "Chmel"
      },
      {
        "otazka": "Která květina má velké barevné květy a suší se na červený čaj?",
        "odpoved": "Ibišek"
      },
      {
        "otazka": "Která rostlina dává červené sladké jahody?",
        "odpoved": "Jahodník"
      },
      {
        "otazka": "Která pouštní rostlina ukládá vodu a má místo listů ostny?",
        "odpoved": "Kaktus"
      },
      {
        "otazka": "Která fialová vonná bylina se dává do pytlíčků do skříně?",
        "odpoved": "Levandule"
      },
      {
        "otazka": "Která zelenina má oranžový kořen a zelenou nať?",
        "odpoved": "Mrkev"
      },
      {
        "otazka": "Která rostlina při dotyku vystřeluje semínka z lusků?",
        "odpoved": "Netýkavka"
      },
      {
        "otazka": "Který strom ze Středomoří dává olivy a olej?",
        "odpoved": "Olivovník"
      },
      {
        "otazka": "Který tropický strom má kmen bez větví a korunu velkých listů?",
        "odpoved": "Palma"
      },
      {
        "otazka": "Která vysoká rostlina roste u rybníků a má hnědé palice?",
        "odpoved": "Rákos"
      },
      {
        "otazka": "Který jehličnatý strom se často zdobí na Vánoce?",
        "odpoved": "Smrk"
      },
      {
        "otazka": "Který ovocný strom dává červené třešně na stopkách?",
        "odpoved": "Třešeň"
      },
      {
        "otazka": "Která rostlina dává hrozny na víno?",
        "odpoved": "Vinná réva"
      },
      {
        "otazka": "Který pálivý kořen se strouhá do čaje a asijských jídel?",
        "odpoved": "Zázvor"
      },
      {
        "otazka": "Která žlutě kvetoucí rostlina z luk má drobné kvítky v latě?",
        "odpoved": "Žluťucha"
      },
      {
        "otazka": "Který strom má na jaře hrozny bílých vonných květů a trny?",
        "odpoved": "Akát"
      },
      {
        "otazka": "Která tropická rostlina má obrovské listy a dává banány?",
        "odpoved": "Banánovník"
      },
      {
        "otazka": "Která zelenina se skládá ze stroužků a silně voní?",
        "odpoved": "Česnek"
      },
      {
        "otazka": "Která palma z oáz dává sladké datle?",
        "odpoved": "Datlovník"
      },
      {
        "otazka": "Která řezaná květina má zvonkovité květy v mnoha barvách?",
        "odpoved": "Eustoma"
      },
      {
        "otazka": "Která drobná jarní květina je fialová a voní?",
        "odpoved": "Fialka"
      },
      {
        "otazka": "Který strom dává plod plný červených šťavnatých semínek?",
        "odpoved": "Granátovník"
      },
      {
        "otazka": "Který keř má obrovská květenství, která mění barvu podle půdy?",
        "odpoved": "Hortenzie"
      },
      {
        "otazka": "Která zelenina se jí jako zelené výhonky na jaře?",
        "odpoved": "Chřest"
      },
      {
        "otazka": "Který strom má listy jako na kanadské vlajce?",
        "odpoved": "Javor"
      },
      {
        "otazka": "Která rostlina má klasy plné žlutých zrn?",
        "odpoved": "Kukuřice"
      },
      {
        "otazka": "Která vodní rostlina má listy plovoucí na hladině a velký květ?",
        "odpoved": "Leknín"
      },
      {
        "otazka": "Který strom kvete na jaře velkými růžovými nebo bílými květy?",
        "odpoved": "Magnolie"
      },
      {
        "otazka": "Který plod vypadá jako broskev, ale má hladkou slupku?",
        "odpoved": "Nektarinka"
      },
      {
        "otazka": "Který strom dává vlašské ořechy?",
        "odpoved": "Ořešák"
      },
      {
        "otazka": "Která zelenina se dává do polévky, kořen i nať?",
        "odpoved": "Petržel"
      },
      {
        "otazka": "Který červený plod se jí v salátu a botanicky je to bobule?",
        "odpoved": "Rajče"
      },
      {
        "otazka": "Která drobná bílá květinka roste v trávníku skoro celý rok?",
        "odpoved": "Sedmikráska"
      },
      {
        "otazka": "Která voňavá bylinka se přidává k masu a do omáček?",
        "odpoved": "Tymián"
      },
      {
        "otazka": "Která lesní rostlina má na jaře laty drobných bílých květů?",
        "odpoved": "Udatna"
      },
      {
        "otazka": "Který nízký keřík kvete na podzim fialově na vřesovištích?",
        "odpoved": "Vřes"
      },
      {
        "otazka": "Která luční květina má modré květy ve tvaru zvonku?",
        "odpoved": "Zvonek"
      },
      {
        "otazka": "Která léčivá bylina má bílé kvítky a jemně dělené listy?",
        "odpoved": "Žebříček"
      },
      {
        "otazka": "Který tropický strom dává zelený plod s velkou peckou na pomazánku?",
        "odpoved": "Avokádo"
      },
      {
        "otazka": "Která bylinka se dává na pizzu a do pesta?",
        "odpoved": "Bazalka"
      },
      {
        "otazka": "Která zelenina má voňavý kořen do polévky a řapíky do salátu?",
        "odpoved": "Celer"
      },
      {
        "otazka": "Který keř kvete žlutě brzy na jaře a dává červené dřínky?",
        "odpoved": "Dřín"
      },
      {
        "otazka": "Který tropický strom má vzácné černé dřevo?",
        "odpoved": "Ebenovník"
      },
      {
        "otazka": "Která rostlina voní po anýzu a jí se její hlíza?",
        "odpoved": "Fenykl"
      },
      {
        "otazka": "Která květina má bílé vonné květy a lesklé listy?",
        "odpoved": "Gardénie"
      },
      {
        "otazka": "Která luštěnina má zelené kuličky v lusku?",
        "odpoved": "Hrách"
      },
      {
        "otazka": "Která paprička je tak pálivá, že pálí i prsty?",
        "odpoved": "Chilli"
      },
      {
        "otazka": "Z které rostliny se vyrábí modré barvivo indigo?",
        "odpoved": "Indigovník"
      },
      {
        "otazka": "Který keř má bílé květy, které silně voní hlavně večer?",
        "odpoved": "Jasmín"
      },
      {
        "otazka": "Která lesní rostlina nemá květy a množí se výtrusy?",
        "odpoved": "Kapradina"
      },
      {
        "otazka": "Která květina má velký vonný květ a cibuli?",
        "odpoved": "Lilie"
      },
      {
        "otazka": "Který tropický strom dává sladký oranžový plod mango?",
        "odpoved": "Mangovník"
      },
      {
        "otazka": "Která bylina s vonnými listy se dává do čaje při rýmě?",
        "odpoved": "Nádchovník"
      },
      {
        "otazka": "Která zelenina se pne po síti a jí se v salátu?",
        "odpoved": "Okurka"
      },
      {
        "otazka": "Který tropický strom dává velký oranžový plod papáju?",
        "odpoved": "Papája"
      },
      {
        "otazka": "Které obilí roste na zaplavených polích v Asii?",
        "odpoved": "Rýže"
      },
      {
        "otazka": "Z které luštěniny se vyrábí tofu a sójové mléko?",
        "odpoved": "Sója"
      },
      {
        "otazka": "Který vysoký štíhlý strom roste u cest a na jaře pouští chmýří?",
        "odpoved": "Topol"
      },
      {
        "otazka": "Která popínavá orchidej dává vonné lusky do cukroví?",
        "odpoved": "Vanilka"
      },
      {
        "otazka": "Který keř má na jaře hrozny žlutých květů a je jedovatý?",
        "odpoved": "Zlatý déšť"
      },
      {
        "otazka": "Která vodní rostlina roste u břehů rybníků a má bílé kvítky?",
        "odpoved": "Žabník"
      }
    ]
  },
  {
    "tema": "Populární kultura",
    "nazev": "Manga a anime",
    "zasobnik": [
      {
        "otazka": "Trenér, jehož nejlepší kamarád je Pikachu.",
        "odpoved": "Ash Ketchum"
      },
      {
        "otazka": "Vědkyně a kamarádka Gokua z Dragon Ball.",
        "odpoved": "Bulma"
      },
      {
        "otazka": "Záporák z Dragon Ball, který vstřebával jiné bojovníky.",
        "odpoved": "Cell"
      },
      {
        "otazka": "Přezdívka Izukua Midoriyi z My Hero Academia.",
        "odpoved": "Deku"
      },
      {
        "otazka": "Pokémon, který se umí vyvinout do mnoha podob.",
        "odpoved": "Eevee",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/133.png"
      },
      {
        "otazka": "Elfí kouzelnice, která žije mnohem déle než lidé.",
        "odpoved": "Frieren"
      },
      {
        "otazka": "Saiyan, hlavní hrdina Dragon Ball.",
        "odpoved": "Goku"
      },
      {
        "otazka": "Kunoichi z Naruta s očima Byakugan.",
        "odpoved": "Hinata"
      },
      {
        "otazka": "Mluvící sob a lékař z One Piece.",
        "odpoved": "Chopper"
      },
      {
        "otazka": "Starší bratr Sasukeho z Naruta.",
        "odpoved": "Itachi"
      },
      {
        "otazka": "Pokémon, který zpěvem uspává ostatní.",
        "odpoved": "Jigglypuff",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/39.png"
      },
      {
        "otazka": "Učitel Naruta s maskou a Sharinganem.",
        "odpoved": "Kakashi"
      },
      {
        "otazka": "Gumový kapitán pirátů Slamáků.",
        "odpoved": "Luffy"
      },
      {
        "otazka": "Trenérka vodních Pokémonů, kamarádka Ashe.",
        "odpoved": "Misty"
      },
      {
        "otazka": "Ninja, který se chce stát Hokagem.",
        "odpoved": "Naruto"
      },
      {
        "otazka": "Série o pirátech hledajících velký poklad.",
        "odpoved": "One Piece"
      },
      {
        "otazka": "Žlutý elektrický Pokémon Ashe.",
        "odpoved": "Pikachu",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png"
      },
      {
        "otazka": "Anglicky se superschopnost v My Hero Academia řekne…",
        "odpoved": "Quirk"
      },
      {
        "otazka": "Pilíř plamene z Demon Slayer.",
        "odpoved": "Rengoku"
      },
      {
        "otazka": "Kamarád a rival Naruta z klanu Uchiha.",
        "odpoved": "Sasuke"
      },
      {
        "otazka": "Hlavní hrdina Demon Slayer s kostkovaným pláštěm.",
        "odpoved": "Tanjiro"
      },
      {
        "otazka": "Dlouhonosý střelec pirátů Slamáků.",
        "odpoved": "Usopp"
      },
      {
        "otazka": "Hrdý princ Saiyanů z Dragon Ball.",
        "odpoved": "Vegeta"
      },
      {
        "otazka": "Země samurajů v One Piece.",
        "odpoved": "Wano"
      },
      {
        "otazka": "Legendární jelení Pokémon života.",
        "odpoved": "Xerneas",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/716.png"
      },
      {
        "otazka": "Chlapec, který hraje karetní souboje v Yu-Gi-Oh!.",
        "odpoved": "Yugi"
      },
      {
        "otazka": "Šermíř se třemi meči z One Piece.",
        "odpoved": "Zoro"
      },
      {
        "otazka": "Holčička ze Spy x Family, která čte myšlenky.",
        "odpoved": "Anya Forger"
      },
      {
        "otazka": "Chovatel Pokémonů, který cestoval s Ashem.",
        "odpoved": "Brock"
      },
      {
        "otazka": "Detektiv v těle malého chlapce.",
        "odpoved": "Conan"
      },
      {
        "otazka": "Robotická kočka s kapsou plnou vynálezů.",
        "odpoved": "Doraemon"
      },
      {
        "otazka": "Kouzelnice z Fairy Tail, která mění brnění.",
        "odpoved": "Erza"
      },
      {
        "otazka": "Cyborg a loďař z posádky Slamáků.",
        "odpoved": "Franky"
      },
      {
        "otazka": "Starší syn Gokua.",
        "odpoved": "Gohan"
      },
      {
        "otazka": "Kouzelník z pohyblivého zámku studia Ghibli.",
        "odpoved": "Howl"
      },
      {
        "otazka": "Holčička z filmu Cesta do fantazie.",
        "odpoved": "Chihiro"
      },
      {
        "otazka": "Bojovník s kančí hlavou z Demon Slayer.",
        "odpoved": "Inosuke"
      },
      {
        "otazka": "Žabí mudrc a učitel Naruta.",
        "odpoved": "Jiraiya"
      },
      {
        "otazka": "Mladá čarodějka, která doručuje balíčky.",
        "odpoved": "Kiki"
      },
      {
        "otazka": "Nebeská kouzelnice z Fairy Tail.",
        "odpoved": "Lucy"
      },
      {
        "otazka": "Uměle vytvořený silný Pokémon.",
        "odpoved": "Mewtwo",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/150.png"
      },
      {
        "otazka": "Navigátorka pirátů Slamáků.",
        "odpoved": "Nami"
      },
      {
        "otazka": "Hrdinka z My Hero Academia, která ruší gravitaci.",
        "odpoved": "Ochaco"
      },
      {
        "otazka": "Rybí holčička z filmu studia Ghibli.",
        "odpoved": "Ponyo"
      },
      {
        "otazka": "Archeoložka Nico z One Piece má příjmení…",
        "odpoved": "Robin"
      },
      {
        "otazka": "Kunoichi s růžovými vlasy a lékařskou silou.",
        "odpoved": "Sakura"
      },
      {
        "otazka": "Velký lesní duch ze studia Ghibli.",
        "odpoved": "Totoro"
      },
      {
        "otazka": "Temná evoluce Pokémona Eevee.",
        "odpoved": "Umbreon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/197.png"
      },
      {
        "otazka": "Vodní evoluce Pokémona Eevee.",
        "odpoved": "Vaporeon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/134.png"
      },
      {
        "otazka": "Pokémon, který odráží útoky zpátky.",
        "odpoved": "Wobbuffet",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/202.png"
      },
      {
        "otazka": "Hlavní hrdina Jujutsu Kaisen.",
        "odpoved": "Yuji"
      },
      {
        "otazka": "Strašpytel a bleskový šermíř z Demon Slayer.",
        "odpoved": "Zenitsu"
      },
      {
        "otazka": "Usměvavý hrdina a učitel z My Hero Academia.",
        "odpoved": "All Might"
      },
      {
        "otazka": "Syn Naruta a Hinaty.",
        "odpoved": "Boruto"
      },
      {
        "otazka": "Ohnivý démon z Howlova pohyblivého zámku.",
        "odpoved": "Calcifer"
      },
      {
        "otazka": "Série o Gokuovi a dračích koulích.",
        "odpoved": "Dragon Ball"
      },
      {
        "otazka": "Blonďatý alchymista z Fullmetal Alchemist.",
        "odpoved": "Edward Elric"
      },
      {
        "otazka": "Žabí hrdinka Tsuyu má přezdívku…",
        "odpoved": "Froppy"
      },
      {
        "otazka": "Chlapec z Hunter x Hunter, který hledá tátu.",
        "odpoved": "Gon"
      },
      {
        "otazka": "Drak z filmu Cesta do fantazie.",
        "odpoved": "Haku"
      },
      {
        "otazka": "Velký ohnivý dračí Pokémon.",
        "odpoved": "Charizard",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png"
      },
      {
        "otazka": "Křestní jméno hrdiny Dekua.",
        "odpoved": "Izuku"
      },
      {
        "otazka": "Rybí muž a kormidelník z One Piece.",
        "odpoved": "Jinbei"
      },
      {
        "otazka": "Kamarád Gona, který ovládá blesky.",
        "odpoved": "Killua"
      },
      {
        "otazka": "Létající zámek z filmu studia Ghibli.",
        "odpoved": "Laputa"
      },
      {
        "otazka": "Pilíř lásky z Demon Slayer.",
        "odpoved": "Mitsuri"
      },
      {
        "otazka": "Sestra Tanjiroa, která se stala démonkou.",
        "odpoved": "Nezuko"
      },
      {
        "otazka": "Hadí záporák z Naruta.",
        "odpoved": "Orochimaru"
      },
      {
        "otazka": "Zelený bojovník z planety Namek.",
        "odpoved": "Piccolo"
      },
      {
        "otazka": "Ninja z Naruta, mistr boje tělem.",
        "odpoved": "Rock Lee"
      },
      {
        "otazka": "Kuchař pirátů Slamáků, bojuje nohama.",
        "odpoved": "Sanji"
      },
      {
        "otazka": "Hrdina s ohněm a ledem, příjmením…",
        "odpoved": "Todoroki"
      },
      {
        "otazka": "Učitel Tanjiroa s maskou tengu.",
        "odpoved": "Urokodaki"
      },
      {
        "otazka": "Dívka, která píše dopisy pro druhé lidi.",
        "odpoved": "Violet Evergarden"
      },
      {
        "otazka": "Mechanička z Fullmetal Alchemist.",
        "odpoved": "Winry"
      },
      {
        "otazka": "Maminka ze Spy x Family, tajně nájemná vražedkyně.",
        "odpoved": "Yor"
      },
      {
        "otazka": "Mlžný šermíř z Naruta s velkým mečem.",
        "odpoved": "Zabuza"
      },
      {
        "otazka": "Klasický robotický chlapec z japonského anime.",
        "odpoved": "Astro Boy"
      },
      {
        "otazka": "Výbušný spolužák Dekua, příjmením se jmenuje…",
        "odpoved": "Bakugo"
      },
      {
        "otazka": "Růžovovlasý námořník z One Piece.",
        "odpoved": "Coby"
      },
      {
        "otazka": "Anglický název série o Tanjirovi a démonech.",
        "odpoved": "Demon Slayer"
      },
      {
        "otazka": "Malá holčička s rohem z My Hero Academia.",
        "odpoved": "Eri"
      },
      {
        "otazka": "Ohnivá evoluce Pokémona Eevee.",
        "odpoved": "Flareon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/136.png"
      },
      {
        "otazka": "Učitel z Jujutsu Kaisen s páskou přes oči, příjmením…",
        "odpoved": "Gojo"
      },
      {
        "otazka": "Hrdina s červenými křídly z My Hero Academia.",
        "odpoved": "Hawks"
      },
      {
        "otazka": "Malý ohnivý Pokémon s plamínkem na ocase.",
        "odpoved": "Charmander",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png"
      },
      {
        "otazka": "Polodémon se psíma ušima a velkým mečem.",
        "odpoved": "Inuyasha"
      },
      {
        "otazka": "Série o Yujim a prokletých duších.",
        "odpoved": "Jujutsu Kaisen"
      },
      {
        "otazka": "Dívka s motýlí sponkou z Demon Slayer.",
        "odpoved": "Kanao"
      },
      {
        "otazka": "Legendární Pokémon moří a bouří.",
        "odpoved": "Lugia",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/249.png"
      },
      {
        "otazka": "Čtvrtý Hokage a otec Naruta.",
        "odpoved": "Minato"
      },
      {
        "otazka": "Dívka z Jujutsu Kaisen s kladivem a hřebíky.",
        "odpoved": "Nobara"
      },
      {
        "otazka": "Série o Saitamovi, který porazí každého jednou ranou.",
        "odpoved": "One Punch Man"
      },
      {
        "otazka": "Tučňáčí vodní Pokémon.",
        "odpoved": "Piplup",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/393.png"
      },
      {
        "otazka": "Shinigami z Bleach, kamarádka Ichiga.",
        "odpoved": "Rukia"
      },
      {
        "otazka": "Kouzelná dívka Usagi, bojovnice za lásku a spravedlnost.",
        "odpoved": "Sailor Moon"
      },
      {
        "otazka": "Pokémon, který vypadá jako vajíčko ve skořápce.",
        "odpoved": "Togepi",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/175.png"
      },
      {
        "otazka": "Zkratka školy hrdinů v My Hero Academia.",
        "odpoved": "U.A."
      },
      {
        "otazka": "Velký travní Pokémon s květem na zádech.",
        "odpoved": "Venusaur",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/3.png"
      },
      {
        "otazka": "Dračí kouzelnice větru z Fairy Tail.",
        "odpoved": "Wendy"
      },
      {
        "otazka": "Čarodějnice, která řídí lázně v Cestě do fantazie.",
        "odpoved": "Yubaba"
      },
      {
        "otazka": "Temný Pokémon, mistr iluzí.",
        "odpoved": "Zoroark",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/571.png"
      }
    ]
  },
  {
    "tema": "Populární kultura",
    "nazev": "Poznávání Pokémonů",
    "zasobnik": [
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Bulbasaur",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Ivysaur",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/2.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Venusaur",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/3.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Charmander",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Charmeleon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/5.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Charizard",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Squirtle",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Wartortle",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/8.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Blastoise",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/9.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Caterpie",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Metapod",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/11.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Butterfree",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/12.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Weedle",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/13.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Kakuna",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/14.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Beedrill",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/15.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Pidgey",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/16.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Pidgeotto",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/17.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Pidgeot",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/18.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Rattata",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/19.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Raticate",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/20.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Spearow",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/21.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Fearow",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/22.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Ekans",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/23.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Arbok",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/24.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Pikachu",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Raichu",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/26.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Sandshrew",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/27.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Sandslash",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/28.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Nidoran♀",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/29.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Nidorina",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/30.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Nidoqueen",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/31.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Nidoran♂",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/32.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Nidorino",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/33.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Nidoking",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/34.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Clefairy",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/35.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Clefable",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/36.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Vulpix",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/37.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Ninetales",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/38.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Jigglypuff",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/39.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Wigglytuff",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/40.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Zubat",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/41.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Golbat",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/42.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Oddish",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/43.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Gloom",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/44.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Vileplume",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/45.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Paras",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/46.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Parasect",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/47.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Venonat",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/48.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Venomoth",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/49.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Diglett",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/50.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Dugtrio",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/51.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Meowth",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/52.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Persian",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/53.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Psyduck",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/54.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Golduck",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/55.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Mankey",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/56.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Primeape",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/57.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Growlithe",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/58.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Arcanine",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/59.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Poliwag",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/60.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Poliwhirl",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/61.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Poliwrath",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/62.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Abra",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/63.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Kadabra",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/64.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Alakazam",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/65.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Machop",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/66.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Machoke",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/67.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Machamp",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/68.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Bellsprout",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/69.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Weepinbell",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/70.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Victreebel",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/71.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Tentacool",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/72.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Tentacruel",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/73.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Geodude",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/74.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Graveler",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/75.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Golem",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/76.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Ponyta",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/77.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Rapidash",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/78.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Slowpoke",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/79.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Slowbro",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/80.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Magnemite",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/81.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Magneton",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/82.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Farfetch'd",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/83.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Doduo",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/84.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Dodrio",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/85.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Seel",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/86.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Dewgong",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/87.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Grimer",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/88.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Muk",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/89.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Shellder",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/90.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Cloyster",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/91.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Gastly",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/92.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Haunter",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/93.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Gengar",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/94.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Onix",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/95.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Drowzee",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/96.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Hypno",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/97.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Krabby",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/98.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Kingler",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/99.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Voltorb",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/100.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Electrode",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/101.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Exeggcute",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/102.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Exeggutor",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/103.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Cubone",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/104.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Marowak",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/105.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Hitmonlee",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/106.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Hitmonchan",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/107.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Lickitung",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/108.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Koffing",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/109.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Weezing",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/110.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Rhyhorn",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/111.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Rhydon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/112.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Chansey",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/113.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Tangela",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/114.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Kangaskhan",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/115.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Horsea",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/116.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Seadra",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/117.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Goldeen",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/118.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Seaking",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/119.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Staryu",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/120.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Starmie",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/121.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Mr. Mime",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/122.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Scyther",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/123.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Jynx",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/124.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Electabuzz",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/125.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Magmar",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/126.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Pinsir",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/127.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Tauros",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/128.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Magikarp",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/129.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Gyarados",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/130.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Lapras",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/131.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Ditto",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/132.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Eevee",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/133.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Vaporeon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/134.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Jolteon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/135.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Flareon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/136.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Porygon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/137.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Omanyte",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/138.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Omastar",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/139.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Kabuto",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/140.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Kabutops",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/141.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Aerodactyl",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/142.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Snorlax",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/143.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Articuno",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/144.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Zapdos",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/145.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Moltres",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/146.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Dratini",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/147.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Dragonair",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/148.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Dragonite",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/149.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Mewtwo",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/150.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Mew",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/151.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Chikorita",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/152.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Bayleef",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/153.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Meganium",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/154.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Cyndaquil",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/155.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Quilava",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/156.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Typhlosion",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/157.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Totodile",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/158.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Croconaw",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/159.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Feraligatr",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/160.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Sentret",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/161.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Furret",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/162.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Hoothoot",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/163.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Noctowl",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/164.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Ledyba",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/165.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Ledian",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/166.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Spinarak",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/167.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Ariados",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/168.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Crobat",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/169.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Chinchou",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/170.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Lanturn",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/171.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Pichu",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/172.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Cleffa",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/173.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Igglybuff",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/174.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Togepi",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/175.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Togetic",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/176.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Natu",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/177.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Xatu",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/178.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Mareep",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/179.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Flaaffy",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/180.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Ampharos",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/181.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Bellossom",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/182.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Marill",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/183.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Azumarill",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/184.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Sudowoodo",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/185.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Politoed",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/186.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Hoppip",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/187.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Skiploom",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/188.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Jumpluff",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/189.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Aipom",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/190.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Sunkern",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/191.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Sunflora",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/192.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Yanma",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/193.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Wooper",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/194.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Quagsire",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/195.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Espeon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/196.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Umbreon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/197.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Murkrow",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/198.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Slowking",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/199.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Misdreavus",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/200.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Unown",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/201.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Wobbuffet",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/202.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Girafarig",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/203.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Pineco",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/204.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Forretress",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/205.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Dunsparce",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/206.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Gligar",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/207.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Steelix",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/208.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Snubbull",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/209.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Granbull",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/210.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Qwilfish",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/211.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Scizor",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/212.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Shuckle",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/213.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Heracross",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/214.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Sneasel",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/215.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Teddiursa",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/216.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Ursaring",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/217.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Slugma",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/218.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Magcargo",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/219.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Swinub",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/220.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Piloswine",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/221.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Corsola",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/222.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Remoraid",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/223.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Octillery",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/224.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Delibird",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/225.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Mantine",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/226.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Skarmory",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/227.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Houndour",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/228.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Houndoom",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/229.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Kingdra",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/230.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Phanpy",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/231.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Donphan",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/232.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Porygon2",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/233.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Stantler",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/234.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Smeargle",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/235.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Tyrogue",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/236.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Hitmontop",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/237.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Smoochum",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/238.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Elekid",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/239.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Magby",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/240.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Miltank",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/241.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Blissey",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/242.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Raikou",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/243.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Entei",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/244.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Suicune",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/245.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Larvitar",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/246.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Pupitar",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/247.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Tyranitar",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/248.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Lugia",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/249.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Ho-Oh",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/250.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Celebi",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/251.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Treecko",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/252.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Grovyle",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/253.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Sceptile",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/254.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Torchic",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/255.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Combusken",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/256.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Blaziken",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/257.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Mudkip",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/258.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Marshtomp",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/259.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Swampert",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/260.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Poochyena",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/261.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Mightyena",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/262.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Zigzagoon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/263.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Linoone",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/264.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Wurmple",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/265.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Silcoon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/266.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Beautifly",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/267.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Cascoon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/268.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Dustox",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/269.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Lotad",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/270.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Lombre",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/271.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Ludicolo",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/272.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Seedot",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/273.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Nuzleaf",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/274.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Shiftry",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/275.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Taillow",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/276.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Swellow",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/277.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Wingull",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/278.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Pelipper",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/279.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Ralts",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/280.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Kirlia",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/281.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Gardevoir",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/282.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Surskit",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/283.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Masquerain",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/284.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Shroomish",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/285.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Breloom",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/286.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Slakoth",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/287.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Vigoroth",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/288.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Slaking",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/289.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Nincada",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/290.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Ninjask",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/291.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Shedinja",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/292.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Whismur",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/293.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Loudred",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/294.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Exploud",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/295.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Makuhita",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/296.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Hariyama",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/297.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Azurill",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/298.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Nosepass",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/299.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Skitty",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/300.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Delcatty",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/301.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Sableye",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/302.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Mawile",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/303.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Aron",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/304.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Lairon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/305.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Aggron",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/306.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Meditite",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/307.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Medicham",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/308.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Electrike",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/309.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Manectric",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/310.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Plusle",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/311.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Minun",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/312.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Volbeat",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/313.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Illumise",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/314.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Roselia",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/315.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Gulpin",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/316.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Swalot",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/317.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Carvanha",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/318.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Sharpedo",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/319.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Wailmer",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/320.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Wailord",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/321.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Numel",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/322.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Camerupt",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/323.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Torkoal",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/324.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Spoink",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/325.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Grumpig",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/326.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Spinda",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/327.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Trapinch",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/328.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Vibrava",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/329.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Flygon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/330.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Cacnea",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/331.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Cacturne",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/332.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Swablu",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/333.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Altaria",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/334.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Zangoose",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/335.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Seviper",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/336.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Lunatone",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/337.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Solrock",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/338.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Barboach",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/339.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Whiscash",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/340.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Corphish",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/341.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Crawdaunt",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/342.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Baltoy",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/343.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Claydol",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/344.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Lileep",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/345.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Cradily",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/346.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Anorith",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/347.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Armaldo",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/348.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Feebas",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/349.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Milotic",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/350.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Castform",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/351.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Kecleon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/352.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Shuppet",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/353.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Banette",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/354.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Duskull",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/355.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Dusclops",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/356.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Tropius",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/357.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Chimecho",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/358.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Absol",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/359.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Wynaut",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/360.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Snorunt",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/361.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Glalie",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/362.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Spheal",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/363.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Sealeo",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/364.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Walrein",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/365.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Clamperl",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/366.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Huntail",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/367.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Gorebyss",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/368.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Relicanth",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/369.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Luvdisc",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/370.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Bagon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/371.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Shelgon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/372.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Salamence",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/373.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Beldum",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/374.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Metang",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/375.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Metagross",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/376.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Regirock",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/377.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Regice",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/378.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Registeel",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/379.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Latias",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/380.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Latios",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/381.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Kyogre",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/382.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Groudon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/383.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Rayquaza",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/384.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Jirachi",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/385.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Deoxys Normal",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/386.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Turtwig",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/387.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Grotle",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/388.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Torterra",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/389.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Chimchar",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/390.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Monferno",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/391.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Infernape",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/392.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Piplup",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/393.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Prinplup",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/394.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Empoleon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/395.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Starly",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/396.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Staravia",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/397.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Staraptor",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/398.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Bidoof",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/399.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Bibarel",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/400.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Kricketot",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/401.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Kricketune",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/402.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Shinx",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/403.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Luxio",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/404.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Luxray",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/405.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Budew",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/406.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Roserade",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/407.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Cranidos",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/408.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Rampardos",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/409.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Shieldon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/410.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Bastiodon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/411.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Burmy",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/412.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Wormadam Plant",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/413.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Mothim",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/414.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Combee",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/415.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Vespiquen",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/416.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Pachirisu",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/417.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Buizel",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/418.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Floatzel",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/419.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Cherubi",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/420.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Cherrim",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/421.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Shellos",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/422.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Gastrodon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/423.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Ambipom",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/424.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Drifloon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/425.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Drifblim",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/426.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Buneary",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/427.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Lopunny",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/428.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Mismagius",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/429.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Honchkrow",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/430.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Glameow",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/431.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Purugly",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/432.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Chingling",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/433.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Stunky",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/434.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Skuntank",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/435.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Bronzor",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/436.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Bronzong",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/437.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Bonsly",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/438.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Mime Jr.",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/439.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Happiny",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/440.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Chatot",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/441.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Spiritomb",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/442.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Gible",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/443.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Gabite",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/444.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Garchomp",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/445.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Munchlax",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/446.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Riolu",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/447.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Lucario",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/448.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Hippopotas",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/449.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Hippowdon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/450.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Skorupi",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/451.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Drapion",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/452.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Croagunk",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/453.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Toxicroak",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/454.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Carnivine",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/455.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Finneon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/456.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Lumineon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/457.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Mantyke",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/458.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Snover",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/459.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Abomasnow",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/460.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Weavile",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/461.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Magnezone",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/462.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Lickilicky",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/463.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Rhyperior",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/464.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Tangrowth",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/465.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Electivire",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/466.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Magmortar",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/467.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Togekiss",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/468.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Yanmega",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/469.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Leafeon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/470.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Glaceon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/471.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Gliscor",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/472.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Mamoswine",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/473.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Porygon-Z",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/474.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Gallade",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/475.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Probopass",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/476.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Dusknoir",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/477.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Froslass",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/478.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Rotom",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/479.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Uxie",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/480.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Mesprit",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/481.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Azelf",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/482.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Dialga",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/483.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Palkia",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/484.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Heatran",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/485.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Regigigas",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/486.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Giratina Altered",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/487.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Cresselia",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/488.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Phione",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/489.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Manaphy",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/490.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Darkrai",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/491.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Shaymin Land",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/492.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Arceus",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/493.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Victini",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/494.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Snivy",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/495.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Servine",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/496.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Serperior",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/497.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Tepig",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/498.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Pignite",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/499.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Emboar",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/500.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Oshawott",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/501.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Dewott",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/502.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Samurott",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/503.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Patrat",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/504.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Watchog",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/505.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Lillipup",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/506.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Herdier",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/507.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Stoutland",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/508.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Purrloin",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/509.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Liepard",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/510.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Pansage",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/511.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Simisage",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/512.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Pansear",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/513.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Simisear",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/514.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Panpour",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/515.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Simipour",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/516.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Munna",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/517.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Musharna",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/518.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Pidove",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/519.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Tranquill",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/520.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Unfezant",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/521.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Blitzle",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/522.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Zebstrika",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/523.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Roggenrola",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/524.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Boldore",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/525.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Gigalith",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/526.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Woobat",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/527.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Swoobat",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/528.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Drilbur",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/529.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Excadrill",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/530.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Audino",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/531.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Timburr",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/532.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Gurdurr",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/533.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Conkeldurr",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/534.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Tympole",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/535.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Palpitoad",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/536.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Seismitoad",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/537.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Throh",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/538.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Sawk",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/539.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Sewaddle",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/540.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Swadloon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/541.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Leavanny",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/542.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Venipede",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/543.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Whirlipede",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/544.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Scolipede",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/545.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Cottonee",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/546.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Whimsicott",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/547.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Petilil",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/548.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Lilligant",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/549.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Basculin Red Striped",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/550.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Sandile",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/551.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Krokorok",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/552.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Krookodile",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/553.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Darumaka",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/554.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Darmanitan Standard",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/555.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Maractus",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/556.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Dwebble",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/557.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Crustle",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/558.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Scraggy",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/559.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Scrafty",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/560.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Sigilyph",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/561.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Yamask",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/562.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Cofagrigus",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/563.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Tirtouga",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/564.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Carracosta",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/565.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Archen",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/566.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Archeops",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/567.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Trubbish",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/568.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Garbodor",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/569.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Zorua",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/570.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Zoroark",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/571.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Minccino",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/572.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Cinccino",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/573.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Gothita",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/574.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Gothorita",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/575.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Gothitelle",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/576.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Solosis",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/577.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Duosion",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/578.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Reuniclus",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/579.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Ducklett",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/580.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Swanna",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/581.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Vanillite",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/582.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Vanillish",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/583.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Vanilluxe",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/584.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Deerling",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/585.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Sawsbuck",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/586.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Emolga",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/587.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Karrablast",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/588.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Escavalier",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/589.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Foongus",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/590.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Amoonguss",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/591.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Frillish Male",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/592.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Jellicent Male",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/593.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Alomomola",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/594.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Joltik",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/595.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Galvantula",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/596.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Ferroseed",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/597.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Ferrothorn",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/598.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Klink",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/599.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Klang",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/600.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Klinklang",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/601.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Tynamo",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/602.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Eelektrik",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/603.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Eelektross",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/604.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Elgyem",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/605.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Beheeyem",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/606.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Litwick",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/607.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Lampent",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/608.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Chandelure",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/609.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Axew",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/610.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Fraxure",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/611.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Haxorus",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/612.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Cubchoo",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/613.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Beartic",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/614.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Cryogonal",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/615.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Shelmet",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/616.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Accelgor",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/617.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Stunfisk",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/618.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Mienfoo",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/619.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Mienshao",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/620.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Druddigon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/621.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Golett",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/622.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Golurk",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/623.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Pawniard",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/624.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Bisharp",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/625.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Bouffalant",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/626.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Rufflet",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/627.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Braviary",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/628.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Vullaby",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/629.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Mandibuzz",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/630.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Heatmor",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/631.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Durant",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/632.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Deino",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/633.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Zweilous",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/634.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Hydreigon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/635.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Larvesta",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/636.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Volcarona",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/637.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Cobalion",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/638.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Terrakion",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/639.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Virizion",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/640.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Tornadus Incarnate",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/641.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Thundurus Incarnate",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/642.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Reshiram",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/643.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Zekrom",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/644.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Landorus Incarnate",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/645.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Kyurem",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/646.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Keldeo Ordinary",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/647.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Meloetta Aria",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/648.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Genesect",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/649.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Chespin",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/650.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Quilladin",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/651.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Chesnaught",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/652.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Fennekin",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/653.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Braixen",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/654.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Delphox",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/655.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Froakie",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/656.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Frogadier",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/657.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Greninja",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/658.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Bunnelby",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/659.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Diggersby",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/660.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Fletchling",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/661.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Fletchinder",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/662.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Talonflame",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/663.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Scatterbug",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/664.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Spewpa",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/665.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Vivillon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/666.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Litleo",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/667.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Pyroar Male",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/668.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Flabebe",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/669.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Floette",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/670.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Florges",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/671.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Skiddo",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/672.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Gogoat",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/673.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Pancham",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/674.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Pangoro",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/675.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Furfrou",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/676.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Espurr",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/677.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Meowstic Male",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/678.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Honedge",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/679.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Doublade",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/680.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Aegislash Shield",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/681.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Spritzee",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/682.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Aromatisse",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/683.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Swirlix",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/684.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Slurpuff",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/685.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Inkay",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/686.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Malamar",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/687.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Binacle",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/688.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Barbaracle",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/689.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Skrelp",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/690.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Dragalge",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/691.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Clauncher",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/692.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Clawitzer",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/693.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Helioptile",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/694.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Heliolisk",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/695.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Tyrunt",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/696.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Tyrantrum",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/697.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Amaura",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/698.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Aurorus",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/699.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Sylveon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/700.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Hawlucha",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/701.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Dedenne",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/702.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Carbink",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/703.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Goomy",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/704.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Sliggoo",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/705.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Goodra",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/706.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Klefki",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/707.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Phantump",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/708.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Trevenant",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/709.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Pumpkaboo Average",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/710.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Gourgeist Average",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/711.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Bergmite",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/712.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Avalugg",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/713.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Noibat",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/714.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Noivern",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/715.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Xerneas",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/716.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Yveltal",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/717.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Zygarde 50",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/718.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Diancie",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/719.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Hoopa",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/720.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Volcanion",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/721.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Rowlet",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/722.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Dartrix",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/723.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Decidueye",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/724.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Litten",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/725.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Torracat",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/726.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Incineroar",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/727.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Popplio",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/728.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Brionne",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/729.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Primarina",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/730.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Pikipek",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/731.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Trumbeak",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/732.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Toucannon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/733.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Yungoos",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/734.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Gumshoos",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/735.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Grubbin",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/736.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Charjabug",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/737.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Vikavolt",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/738.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Crabrawler",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/739.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Crabominable",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/740.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Oricorio Baile",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/741.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Cutiefly",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/742.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Ribombee",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/743.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Rockruff",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/744.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Lycanroc Midday",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/745.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Wishiwashi Solo",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/746.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Mareanie",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/747.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Toxapex",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/748.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Mudbray",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/749.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Mudsdale",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/750.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Dewpider",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/751.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Araquanid",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/752.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Fomantis",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/753.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Lurantis",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/754.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Morelull",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/755.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Shiinotic",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/756.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Salandit",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/757.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Salazzle",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/758.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Stufful",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/759.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Bewear",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/760.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Bounsweet",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/761.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Steenee",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/762.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Tsareena",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/763.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Comfey",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/764.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Oranguru",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/765.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Passimian",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/766.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Wimpod",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/767.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Golisopod",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/768.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Sandygast",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/769.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Palossand",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/770.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Pyukumuku",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/771.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Type: Null",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/772.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Silvally",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/773.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Minior Red Meteor",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/774.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Komala",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/775.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Turtonator",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/776.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Togedemaru",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/777.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Mimikyu Disguised",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/778.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Bruxish",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/779.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Drampa",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/780.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Dhelmise",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/781.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Jangmo-o",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/782.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Hakamo-o",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/783.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Kommo-o",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/784.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Tapu Koko",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/785.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Tapu Lele",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/786.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Tapu Bulu",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/787.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Tapu Fini",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/788.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Cosmog",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/789.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Cosmoem",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/790.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Solgaleo",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/791.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Lunala",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/792.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Nihilego",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/793.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Buzzwole",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/794.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Pheromosa",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/795.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Xurkitree",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/796.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Celesteela",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/797.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Kartana",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/798.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Guzzlord",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/799.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Necrozma",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/800.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Magearna",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/801.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Marshadow",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/802.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Poipole",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/803.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Naganadel",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/804.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Stakataka",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/805.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Blacephalon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/806.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Zeraora",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/807.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Meltan",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/808.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Melmetal",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/809.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Grookey",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/810.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Thwackey",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/811.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Rillaboom",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/812.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Scorbunny",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/813.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Raboot",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/814.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Cinderace",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/815.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Sobble",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/816.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Drizzile",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/817.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Inteleon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/818.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Skwovet",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/819.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Greedent",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/820.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Rookidee",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/821.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Corvisquire",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/822.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Corviknight",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/823.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Blipbug",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/824.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Dottler",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/825.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Orbeetle",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/826.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Nickit",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/827.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Thievul",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/828.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Gossifleur",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/829.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Eldegoss",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/830.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Wooloo",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/831.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Dubwool",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/832.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Chewtle",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/833.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Drednaw",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/834.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Yamper",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/835.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Boltund",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/836.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Rolycoly",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/837.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Carkol",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/838.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Coalossal",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/839.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Applin",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/840.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Flapple",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/841.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Appletun",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/842.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Silicobra",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/843.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Sandaconda",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/844.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Cramorant",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/845.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Arrokuda",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/846.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Barraskewda",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/847.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Toxel",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/848.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Toxtricity Amped",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/849.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Sizzlipede",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/850.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Centiskorch",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/851.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Clobbopus",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/852.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Grapploct",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/853.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Sinistea",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/854.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Polteageist",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/855.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Hatenna",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/856.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Hattrem",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/857.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Hatterene",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/858.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Impidimp",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/859.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Morgrem",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/860.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Grimmsnarl",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/861.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Obstagoon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/862.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Perrserker",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/863.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Cursola",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/864.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Sirfetch'd",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/865.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Mr Rime",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/866.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Runerigus",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/867.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Milcery",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/868.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Alcremie",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/869.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Falinks",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/870.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Pincurchin",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/871.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Snom",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/872.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Frosmoth",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/873.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Stonjourner",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/874.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Eiscue Ice",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/875.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Indeedee Male",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/876.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Morpeko Full Belly",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/877.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Cufant",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/878.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Copperajah",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/879.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Dracozolt",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/880.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Arctozolt",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/881.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Dracovish",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/882.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Arctovish",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/883.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Duraludon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/884.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Dreepy",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/885.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Drakloak",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/886.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Dragapult",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/887.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Zacian",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/888.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Zamazenta",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/889.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Eternatus",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/890.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Kubfu",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/891.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Urshifu Single Strike",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/892.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Zarude",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/893.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Regieleki",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/894.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Regidrago",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/895.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Glastrier",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/896.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Spectrier",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/897.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Calyrex",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/898.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Wyrdeer",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/899.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Kleavor",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/900.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Ursaluna",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/901.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Basculegion Male",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/902.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Sneasler",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/903.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Overqwil",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/904.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Enamorus Incarnate",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/905.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Sprigatito",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/906.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Floragato",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/907.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Meowscarada",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/908.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Fuecoco",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/909.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Crocalor",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/910.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Skeledirge",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/911.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Quaxly",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/912.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Quaxwell",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/913.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Quaquaval",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/914.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Lechonk",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/915.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Oinkologne Male",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/916.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Tarountula",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/917.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Spidops",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/918.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Nymble",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/919.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Lokix",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/920.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Pawmi",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/921.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Pawmo",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/922.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Pawmot",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/923.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Tandemaus",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/924.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Maushold Family Of Four",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/925.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Fidough",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/926.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Dachsbun",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/927.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Smoliv",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/928.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Dolliv",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/929.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Arboliva",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/930.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Squawkabilly Green Plumage",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/931.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Nacli",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/932.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Naclstack",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/933.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Garganacl",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/934.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Charcadet",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/935.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Armarouge",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/936.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Ceruledge",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/937.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Tadbulb",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/938.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Bellibolt",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/939.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Wattrel",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/940.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Kilowattrel",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/941.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Maschiff",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/942.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Mabosstiff",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/943.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Shroodle",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/944.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Grafaiai",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/945.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Bramblin",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/946.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Brambleghast",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/947.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Toedscool",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/948.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Toedscruel",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/949.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Klawf",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/950.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Capsakid",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/951.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Scovillain",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/952.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Rellor",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/953.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Rabsca",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/954.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Flittle",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/955.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Espathra",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/956.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Tinkatink",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/957.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Tinkatuff",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/958.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Tinkaton",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/959.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Wiglett",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/960.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Wugtrio",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/961.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Bombirdier",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/962.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Finizen",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/963.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Palafin Zero",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/964.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Varoom",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/965.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Revavroom",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/966.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Cyclizar",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/967.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Orthworm",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/968.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Glimmet",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/969.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Glimmora",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/970.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Greavard",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/971.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Houndstone",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/972.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Flamigo",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/973.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Cetoddle",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/974.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Cetitan",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/975.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Veluza",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/976.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Dondozo",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/977.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Tatsugiri Curly",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/978.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Annihilape",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/979.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Clodsire",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/980.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Farigiraf",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/981.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Dudunsparce Two Segment",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/982.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Kingambit",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/983.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Great Tusk",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/984.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Scream Tail",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/985.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Brute Bonnet",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/986.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Flutter Mane",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/987.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Slither Wing",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/988.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Sandy Shocks",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/989.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Iron Treads",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/990.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Iron Bundle",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/991.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Iron Hands",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/992.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Iron Jugulis",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/993.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Iron Moth",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/994.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Iron Thorns",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/995.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Frigibax",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/996.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Arctibax",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/997.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Baxcalibur",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/998.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Gimmighoul",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/999.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Gholdengo",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1000.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Wo Chien",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1001.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Chien Pao",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1002.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Ting Lu",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1003.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Chi Yu",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1004.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Roaring Moon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1005.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Iron Valiant",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1006.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Koraidon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1007.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Miraidon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1008.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Walking Wake",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1009.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Iron Leaves",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1010.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Dipplin",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1011.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Poltchageist",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1012.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Sinistcha",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1013.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Okidogi",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1014.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Munkidori",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1015.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Fezandipiti",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1016.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Ogerpon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1017.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Archaludon",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1018.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Hydrapple",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1019.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Gouging Fire",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1020.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Raging Bolt",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1021.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Iron Boulder",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1022.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Iron Crown",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1023.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Terapagos",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1024.png"
      },
      {
        "otazka": "Který Pokémon je na obrázku?",
        "odpoved": "Pecharunt",
        "obrazek": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1025.png"
      }
    ]
  },
  {
    "tema": "Populární kultura",
    "nazev": "Hudba a herectví",
    "zasobnik": [
      {
        "otazka": "Britská zpěvačka písně Hello.",
        "odpoved": "Adele"
      },
      {
        "otazka": "Zpěvačka písně Bad Guy, často zpívá potichu.",
        "odpoved": "Billie Eilish"
      },
      {
        "otazka": "Zpěvačka písně Havana.",
        "odpoved": "Camila Cabello"
      },
      {
        "otazka": "Zpěvačka písní Levitating a Houdini.",
        "odpoved": "Dua Lipa"
      },
      {
        "otazka": "Zrzavý zpěvák písně Shape of You.",
        "odpoved": "Ed Sheeran"
      },
      {
        "otazka": "Zpěvák kapely Queen s velkým hlasem.",
        "odpoved": "Freddie Mercury"
      },
      {
        "otazka": "Zpěvák písně Shotgun.",
        "odpoved": "George Ezra"
      },
      {
        "otazka": "Zpěvák písně As It Was, dřív v One Direction.",
        "odpoved": "Harry Styles"
      },
      {
        "otazka": "Česká kapela písní Klára a Vinárna U Sudu.",
        "odpoved": "Chinaski"
      },
      {
        "otazka": "Kapela písní Believer a Thunder.",
        "odpoved": "Imagine Dragons"
      },
      {
        "otazka": "Zpěvák písně Baby, dnes zpívá Peaches.",
        "odpoved": "Justin Bieber"
      },
      {
        "otazka": "Český zpěvák písní Lady Carneval a Kávu si osladím.",
        "odpoved": "Karel Gott"
      },
      {
        "otazka": "Zpěvačka písní Poker Face a Shallow.",
        "odpoved": "Lady Gaga"
      },
      {
        "otazka": "Král popu, píseň Billie Jean.",
        "odpoved": "Michael Jackson"
      },
      {
        "otazka": "Zpěvák z Jonas Brothers, píseň Jealous.",
        "odpoved": "Nick Jonas"
      },
      {
        "otazka": "Kapela, ve které začínal Harry Styles.",
        "odpoved": "One Direction"
      },
      {
        "otazka": "Zpěvačka písní Just Give Me a Reason a Try.",
        "odpoved": "Pink"
      },
      {
        "otazka": "Britská kapela písní We Will Rock You a Bohemian Rhapsody.",
        "odpoved": "Queen"
      },
      {
        "otazka": "Zpěvačka písní Umbrella a Diamonds.",
        "odpoved": "Rihanna"
      },
      {
        "otazka": "Kanadský zpěvák písní Stitches a Señorita.",
        "odpoved": "Shawn Mendes"
      },
      {
        "otazka": "Zpěvačka písní Shake It Off a Anti-Hero.",
        "odpoved": "Taylor Swift"
      },
      {
        "otazka": "Americký zpěvák písně Yeah!.",
        "odpoved": "Usher"
      },
      {
        "otazka": "Český zpěvák a herec, kapela Nightwork.",
        "odpoved": "Vojta Dyk"
      },
      {
        "otazka": "Zpěvačka písně I Will Always Love You.",
        "odpoved": "Whitney Houston"
      },
      {
        "otazka": "Český písničkář, píseň Anděl.",
        "odpoved": "Xindl X"
      },
      {
        "otazka": "Česká kapela písně Rybitví.",
        "odpoved": "Yo Yo Band"
      },
      {
        "otazka": "Herečka z filmů Spider-Man a Duna.",
        "odpoved": "Zendaya"
      },
      {
        "otazka": "Slovenský zpěvák Miro, příjmením…",
        "odpoved": "Žbirka"
      },
      {
        "otazka": "Zpěvačka písně Thank U, Next, hrála i ve filmu Čarodějka.",
        "odpoved": "Ariana Grande"
      },
      {
        "otazka": "Zpěvák písní Uptown Funk a Just the Way You Are.",
        "odpoved": "Bruno Mars"
      },
      {
        "otazka": "Zpěvačka písně My Heart Will Go On z Titanicu.",
        "odpoved": "Céline Dion"
      },
      {
        "otazka": "Herec, který hrál Harryho Pottera.",
        "odpoved": "Daniel Radcliffe"
      },
      {
        "otazka": "Česko-polská zpěvačka písně Mám boky jako skříň.",
        "odpoved": "Ewa Farna"
      },
      {
        "otazka": "Herec Mika ze Stranger Things.",
        "odpoved": "Finn Wolfhard"
      },
      {
        "otazka": "Zpěvačka kapely No Doubt, píseň Hollaback Girl.",
        "odpoved": "Gwen Stefani"
      },
      {
        "otazka": "Česká zpěvačka písně Sladké mámení.",
        "odpoved": "Helena Vondráčková"
      },
      {
        "otazka": "Herec, který hraje Thora.",
        "odpoved": "Chris Hemsworth"
      },
      {
        "otazka": "Zpěvák písně Jožin z bažin.",
        "odpoved": "Ivan Mládek"
      },
      {
        "otazka": "Zpěvačka a herečka, zkratka J.Lo.",
        "odpoved": "Jennifer Lopez"
      },
      {
        "otazka": "Zpěvačka písní Roar a Firework.",
        "odpoved": "Katy Perry"
      },
      {
        "otazka": "Česká zpěvačka písně Láska je láska.",
        "odpoved": "Lucie Bílá"
      },
      {
        "otazka": "Zpěvačka písně Like a Prayer, královna popu.",
        "odpoved": "Madonna"
      },
      {
        "otazka": "Irský zpěvák z One Direction, píseň Slow Hands.",
        "odpoved": "Niall Horan"
      },
      {
        "otazka": "Zpěvačka písní Drivers License a Vampire.",
        "odpoved": "Olivia Rodrigo"
      },
      {
        "otazka": "Baskytarista a zpěvák kapely Beatles.",
        "odpoved": "Paul McCartney"
      },
      {
        "otazka": "Britský zpěvák písně Angels.",
        "odpoved": "Robbie Williams"
      },
      {
        "otazka": "Zpěvačka a herečka ze seriálu Kouzelníci z Waverly.",
        "odpoved": "Selena Gomez"
      },
      {
        "otazka": "Herec, který hraje Spider-Mana.",
        "odpoved": "Tom Holland"
      },
      {
        "otazka": "Irská kapela písně With or Without You.",
        "odpoved": "U2"
      },
      {
        "otazka": "Český zpěvák písně Půlnoční.",
        "odpoved": "Václav Neckář"
      },
      {
        "otazka": "Herec z Mužů v černém a Aladina, taky rapuje.",
        "odpoved": "Will Smith"
      },
      {
        "otazka": "Česká zpěvačka písně Roň slzy.",
        "odpoved": "Yvonne Přenosilová"
      },
      {
        "otazka": "Zpěvák z One Direction, píseň Pillowtalk.",
        "odpoved": "Zayn Malik"
      },
      {
        "otazka": "Česká kapela písně Sametová.",
        "odpoved": "Žlutý pes"
      },
      {
        "otazka": "Česká zpěvačka písně Voda živá.",
        "odpoved": "Aneta Langerová"
      },
      {
        "otazka": "Zpěvačka písně Halo, dřív v Destiny's Child.",
        "odpoved": "Beyoncé"
      },
      {
        "otazka": "Britská kapela písní Yellow a Viva la Vida.",
        "odpoved": "Coldplay"
      },
      {
        "otazka": "Slovenská zpěvačka písně Slnko.",
        "odpoved": "Dara Rolins"
      },
      {
        "otazka": "Herečka, která hrála Hermionu.",
        "odpoved": "Emma Watson"
      },
      {
        "otazka": "Americký zpěvák písně My Way.",
        "odpoved": "Frank Sinatra"
      },
      {
        "otazka": "Zpěvák písně Careless Whisper.",
        "odpoved": "George Michael"
      },
      {
        "otazka": "Česká zpěvačka písně Lásko má, já stůňu.",
        "odpoved": "Helena Vondráčková"
      },
      {
        "otazka": "Herec ze Strážců Galaxie, hlas Maria ve filmu.",
        "odpoved": "Chris Pratt"
      },
      {
        "otazka": "Česká zpěvačka písně Tři oříšky.",
        "odpoved": "Iveta Bartošová"
      },
      {
        "otazka": "Zpěvák a kytarista kapely Beatles.",
        "odpoved": "John Lennon"
      },
      {
        "otazka": "Česká kapela Richarda Krajča, píseň Atentát.",
        "odpoved": "Kryštof"
      },
      {
        "otazka": "Skotský zpěvák písně Someone You Loved.",
        "odpoved": "Lewis Capaldi"
      },
      {
        "otazka": "Zpěvačka písně Flowers, dřív Hannah Montana.",
        "odpoved": "Miley Cyrus"
      },
      {
        "otazka": "Zpěvačka písně Say It Right.",
        "odpoved": "Nelly Furtado"
      },
      {
        "otazka": "Česká zpěvačka a herečka, píseň K výškám.",
        "odpoved": "Olga Lounová"
      },
      {
        "otazka": "Český písničkář s kytarou, píseň V lese.",
        "odpoved": "Pokáč"
      },
      {
        "otazka": "Herec, který hrál Rona Weasleyho.",
        "odpoved": "Rupert Grint"
      },
      {
        "otazka": "Kolumbijská zpěvačka písně Waka Waka.",
        "odpoved": "Shakira"
      },
      {
        "otazka": "Česká zpěvačka z kapely Black Milk.",
        "odpoved": "Tereza Kerndlová"
      },
      {
        "otazka": "Skladatel dětských písniček se Zdeňkem Svěrákem, příjmením…",
        "odpoved": "Uhlíř"
      },
      {
        "otazka": "Český zpěvák kapely Pražský výběr.",
        "odpoved": "Vilém Čok"
      },
      {
        "otazka": "Zpěvák písně Blinding Lights.",
        "odpoved": "Weeknd"
      },
      {
        "otazka": "Český tanečník a choreograf.",
        "odpoved": "Yemi A.D."
      },
      {
        "otazka": "Švédská zpěvačka písně Lush Life.",
        "odpoved": "Zara Larsson"
      },
      {
        "otazka": "Česká zpěvačka, vlastním jménem Lucie Charvátová.",
        "odpoved": "Anna K."
      },
      {
        "otazka": "Český zpěvák a raper, píseň Padam.",
        "odpoved": "Ben Cristovao"
      },
      {
        "otazka": "Slovenská zpěvačka písně Blue Tattoo.",
        "odpoved": "Celeste Buckingham"
      },
      {
        "otazka": "Francouzský DJ a producent tanečních hitů.",
        "odpoved": "David Guetta"
      },
      {
        "otazka": "Zpěvák a klavírista písně Your Song.",
        "odpoved": "Elton John"
      },
      {
        "otazka": "Český saxofonista a kapelník.",
        "odpoved": "Felix Slováček"
      },
      {
        "otazka": "Zpěvačka písně Conga.",
        "odpoved": "Gloria Estefan"
      },
      {
        "otazka": "Herec, který hrál Wolverina a zpíval v Největším showmanovi.",
        "odpoved": "Hugh Jackman"
      },
      {
        "otazka": "Zpěvačka písně Believe.",
        "odpoved": "Cher"
      },
      {
        "otazka": "Česká herečka, třeba z filmu Pelíšky.",
        "odpoved": "Iva Janžurová"
      },
      {
        "otazka": "Český zpěvák a tanečník, píseň Yvetta.",
        "odpoved": "Jiří Korn"
      },
      {
        "otazka": "Slovenská zpěvačka písně Horehronie.",
        "odpoved": "Kristína"
      },
      {
        "otazka": "Zpěvák a kytarista písně Fly Away.",
        "odpoved": "Lenny Kravitz"
      },
      {
        "otazka": "Český zpěvák písně Cesta za snem.",
        "odpoved": "Marek Ztracený"
      },
      {
        "otazka": "Zpěvačka a klavíristka písně Come Away with Me.",
        "odpoved": "Norah Jones"
      },
      {
        "otazka": "Český zpěvák a herec, syn Vlastimila Brodského.",
        "odpoved": "Ondřej Brzobohatý"
      },
      {
        "otazka": "Zpěvák a producent písně Happy.",
        "odpoved": "Pharrell Williams"
      },
      {
        "otazka": "Britská zpěvačka písně Anywhere.",
        "odpoved": "Rita Ora"
      },
      {
        "otazka": "Australská zpěvačka písně Chandelier, nosí velkou paruku.",
        "odpoved": "Sia"
      },
      {
        "otazka": "Herec, který hrál mladého Wonku.",
        "odpoved": "Timothée Chalamet"
      },
      {
        "otazka": "Zpěvačka ze Spice Girls, módní návrhářka.",
        "odpoved": "Victoria Beckham"
      },
      {
        "otazka": "Raper z písně See You Again.",
        "odpoved": "Wiz Khalifa"
      },
      {
        "otazka": "Britský zpěvák s růžovými vlasy, píseň Parents.",
        "odpoved": "Yungblud"
      },
      {
        "otazka": "Herec a scenárista, táta v Koljovi.",
        "odpoved": "Zdeněk Svěrák"
      }
    ]
  },
  {
    "tema": "Populární kultura",
    "nazev": "Dětské filmy",
    "zasobnik": [
      {
        "otazka": "Hrdina filmu o kouzelné lampě a džinovi?",
        "odpoved": "Aladin"
      },
      {
        "otazka": "Mladý koloušek z Disneyho filmu?",
        "odpoved": "Bambi"
      },
      {
        "otazka": "Pixar film o chlapci Miguelovi a říši mrtvých?",
        "odpoved": "Coco"
      },
      {
        "otazka": "Slůně s velkýma ušima, které umí létat?",
        "odpoved": "Dumbo"
      },
      {
        "otazka": "Ledová královna z Ledového království?",
        "odpoved": "Elsa"
      },
      {
        "otazka": "Princezna, která se provdá za Shreka?",
        "odpoved": "Fiona"
      },
      {
        "otazka": "Bývalý padouch, který se stará o Margo, Edith a Agnes?",
        "odpoved": "Gru"
      },
      {
        "otazka": "Syn Spejbla, hrdina filmu o kouzelném muzeu?",
        "odpoved": "Hurvínek"
      },
      {
        "otazka": "Veveřák z dvojice s Daleem v Rychlé rotě?",
        "odpoved": "Chip"
      },
      {
        "otazka": "Smutný oslík z Medvídka Pú?",
        "odpoved": "Ijáček"
      },
      {
        "otazka": "Princezna z filmu o Aladinovi?",
        "odpoved": "Jasmína"
      },
      {
        "otazka": "Černý hrdina českých večerníčků Zdeňka Milera?",
        "odpoved": "Krteček"
      },
      {
        "otazka": "Film o Simbovi a Mufasovi?",
        "odpoved": "Lví král"
      },
      {
        "otazka": "Žlutí pomocníci Grua?",
        "odpoved": "Mimoňi"
      },
      {
        "otazka": "Malá oranžová rybka, kterou hledá táta Marlin?",
        "odpoved": "Nemo"
      },
      {
        "otazka": "Sněhulák z Ledového království, který miluje teplo?",
        "odpoved": "Olaf"
      },
      {
        "otazka": "Studio, které natočilo Příběh hraček a Hledá se Nemo?",
        "odpoved": "Pixar"
      },
      {
        "otazka": "Zvoník z chrámu Matky Boží v Paříži?",
        "odpoved": "Quasimodo"
      },
      {
        "otazka": "Loupežník z lesa Řáholce, muž Manky?",
        "odpoved": "Rumcajs"
      },
      {
        "otazka": "Zelený zlobr z bažiny?",
        "odpoved": "Shrek"
      },
      {
        "otazka": "Seriál o Chaseovi a štěňatech zachraňujících Zátoku dobrodružství?",
        "odpoved": "Tlapková patrola"
      },
      {
        "otazka": "Mořská čarodějnice z Malé mořské víly?",
        "odpoved": "Ursula"
      },
      {
        "otazka": "Dívka, která se plaví s polobohem Mauim?",
        "odpoved": "Vaiana"
      },
      {
        "otazka": "Kovbojská hračka z Příběhu hraček?",
        "odpoved": "Woody"
      },
      {
        "otazka": "Zlá rádkyně z filmu Nové dobrodružství Kuzca?",
        "odpoved": "Yzma"
      },
      {
        "otazka": "Město zvířat, kde Judy Hopkavá pracuje jako policistka?",
        "odpoved": "Zootropolis"
      },
      {
        "otazka": "Opička z českého večerníčku, která bydlí v zoo?",
        "odpoved": "Žofka"
      },
      {
        "otazka": "Sestra Elsy z Ledového království?",
        "odpoved": "Anna"
      },
      {
        "otazka": "Vesmírný ranger z Příběhu hraček, Woodyho kamarád?",
        "odpoved": "Buzz Rakeťák"
      },
      {
        "otazka": "Český komiks a film o Fifince, Myšpulínovi, Bobíkovi a Pinďovi?",
        "odpoved": "Čtyřlístek"
      },
      {
        "otazka": "Zapomnětlivá modrá rybka z filmu Hledá se Nemo?",
        "odpoved": "Dory"
      },
      {
        "otazka": "Tanečnice ze Zvoníka u Matky Boží?",
        "odpoved": "Esmeralda"
      },
      {
        "otazka": "Mravenec s puntíkovaným šátkem z českých pohádek?",
        "odpoved": "Ferda Mravenec"
      },
      {
        "otazka": "Líný oranžový kocour, který miluje lasagne?",
        "odpoved": "Garfield"
      },
      {
        "otazka": "Silný hrdina Disneyho filmu o řeckých bozích?",
        "odpoved": "Herkules"
      },
      {
        "otazka": "Dívka z filmu Cesta do fantazie, která pracuje v lázních pro duchy?",
        "odpoved": "Chihiro"
      },
      {
        "otazka": "Sestra Mirabel z Encanta, která umí nechat kvést květiny?",
        "odpoved": "Isabela"
      },
      {
        "otazka": "Malá myška, která zlobí kocoura Toma?",
        "odpoved": "Jerry"
      },
      {
        "otazka": "Kocour se šavlí a kloboukem ze Shreka?",
        "odpoved": "Kocour v botách"
      },
      {
        "otazka": "Film o sestrách Anně a Else a sněhulákovi Olafovi?",
        "odpoved": "Ledové království"
      },
      {
        "otazka": "Slavná myš od Disneyho s kulatýma ušima?",
        "odpoved": "Mickey Mouse"
      },
      {
        "otazka": "Lvice, kamarádka Simby ze Lvího krále?",
        "odpoved": "Nala"
      },
      {
        "otazka": "Upovídaný Shrekův kamarád s dlouhýma ušima?",
        "odpoved": "Oslík"
      },
      {
        "otazka": "Dívka, která ztratí střevíček na plese?",
        "odpoved": "Popelka"
      },
      {
        "otazka": "Zelený mužíček z českého večerníčku, který bydlí u rybníka Brčálníku?",
        "odpoved": "Rákosníček"
      },
      {
        "otazka": "Lvíče, syn Mufasy?",
        "odpoved": "Simba"
      },
      {
        "otazka": "Kocour, který honí myšku Jerryho?",
        "odpoved": "Tom"
      },
      {
        "otazka": "Růžová kočka-jednorožec z filmu Lego příběh?",
        "odpoved": "Unikitty"
      },
      {
        "otazka": "Malá včelka, kamarádka Vilíka a Hopa?",
        "odpoved": "Včelka Mája"
      },
      {
        "otazka": "Malý robot uklízející Zemi ve filmu od Pixaru?",
        "odpoved": "Wall-E"
      },
      {
        "otazka": "Malý zelený mistr Jedi z animovaného filmu Star Wars: Klonové války?",
        "odpoved": "Yoda"
      },
      {
        "otazka": "Princezna se zlatými vlasy z české pohádky?",
        "odpoved": "Zlatovláska"
      },
      {
        "otazka": "Čtyři bojující želvy, které milují pizzu?",
        "odpoved": "Želvy Ninja"
      },
      {
        "otazka": "Malá mořská víla s červenými vlasy?",
        "odpoved": "Ariel"
      },
      {
        "otazka": "Červené závodní auto z filmu Auta?",
        "odpoved": "Blesk McQueen"
      },
      {
        "otazka": "Dívka, která nese babičce košík a potká vlka?",
        "odpoved": "Červená karkulka"
      },
      {
        "otazka": "Kačer od Disneyho, strýc Kulíka, Dulíka a Bubíka?",
        "odpoved": "Donald"
      },
      {
        "otazka": "Film o rodině Madrigalových, kde Mirabel jako jediná z dětí nedostane kouzelný dar?",
        "odpoved": "Encanto"
      },
      {
        "otazka": "Bílá fenečka ze Čtyřlístku?",
        "odpoved": "Fifinka"
      },
      {
        "otazka": "Řezbář, který vyrobil Pinocchia?",
        "odpoved": "Geppetto"
      },
      {
        "otazka": "Film o tátovi Marlinovi hledajícím syna?",
        "odpoved": "Hledá se Nemo"
      },
      {
        "otazka": "Tři zpívající veverky Alvin, Simon a Theodore?",
        "odpoved": "Chipmunkové"
      },
      {
        "otazka": "Malý pejsek Obelixe?",
        "odpoved": "Idefix"
      },
      {
        "otazka": "Bratr Mařenky z pohádky o perníkové chaloupce?",
        "odpoved": "Jeníček"
      },
      {
        "otazka": "Film o pandě Po, která se učí bojová umění?",
        "odpoved": "Kung Fu Panda"
      },
      {
        "otazka": "Havajská dívka, kamarádka Stitche?",
        "odpoved": "Lilo"
      },
      {
        "otazka": "Čínská dívka, která se převlékne za vojáka místo otce?",
        "odpoved": "Mulan"
      },
      {
        "otazka": "Lišák z filmu Zootropolis, parťák Judy Hopkavé?",
        "odpoved": "Nick Wilde"
      },
      {
        "otazka": "Chytrá ovečka z britských animovaných příběhů bez dialogů?",
        "odpoved": "Ovečka Shaun"
      },
      {
        "otazka": "Žlutý Pokémon s červenými tvářemi?",
        "odpoved": "Pikachu"
      },
      {
        "otazka": "Krysa kuchař z filmu Ratatouille?",
        "odpoved": "Remy"
      },
      {
        "otazka": "Princezna, která bydlí u sedmi trpaslíků?",
        "odpoved": "Sněhurka"
      },
      {
        "otazka": "Pruhovaný kamarád Medvídka Pú, který rád skáče?",
        "odpoved": "Tygřík"
      },
      {
        "otazka": "Tmavý Pokémon, jeden z vývojů Eeveeho?",
        "odpoved": "Umbreon"
      },
      {
        "otazka": "Pixar film o emocích Radosti, Smutku a Vzteku v hlavě Riley?",
        "odpoved": "V hlavě"
      },
      {
        "otazka": "Dívka z Petra Pana, která letí do Země Nezemě?",
        "odpoved": "Wendy"
      },
      {
        "otazka": "Pták zoborožec, rádce Mufasy ze Lvího krále?",
        "odpoved": "Zazu"
      },
      {
        "otazka": "Pixar film o mravenci Flikovi a kobylkách?",
        "odpoved": "Život brouka"
      },
      {
        "otazka": "Pixar film o Blesku McQueenovi a Burákovi?",
        "odpoved": "Auta"
      },
      {
        "otazka": "Medvěd z Knihy džunglí, kamarád Mauglího?",
        "odpoved": "Balú"
      },
      {
        "otazka": "Japonský film o Chihiro a lázních pro duchy?",
        "odpoved": "Cesta do fantazie"
      },
      {
        "otazka": "Film o mamutovi Mannym, lenochodovi Sidovi a šavlozubém tygrovi Diegovi?",
        "odpoved": "Doba ledová"
      },
      {
        "otazka": "Bratr krysy Remyho z Ratatouille?",
        "odpoved": "Emile"
      },
      {
        "otazka": "Obří pes Áji z českého večerníčku?",
        "odpoved": "Fík"
      },
      {
        "otazka": "Hrošice z Madagaskaru?",
        "odpoved": "Glorie"
      },
      {
        "otazka": "Slon, který chrání malinké město na květu jetele?",
        "odpoved": "Horton"
      },
      {
        "otazka": "Japonský animovaný film režiséra Hajaa Mijazakiho z roku 2023?",
        "odpoved": "Chlapec a volavka"
      },
      {
        "otazka": "Pramáti rodiny Rivera z filmu Coco?",
        "odpoved": "Imelda"
      },
      {
        "otazka": "Králičí policistka ze Zootropolis?",
        "odpoved": "Judy Hopkavá"
      },
      {
        "otazka": "Film o dívce a zakletém princi, který vypadá jako zvíře?",
        "odpoved": "Kráska a zvíře"
      },
      {
        "otazka": "Sestra Mirabel z Encanta, která má obrovskou sílu?",
        "odpoved": "Luisa"
      },
      {
        "otazka": "Medvěd, který miluje med a bydlí ve Stokorcovém lese?",
        "odpoved": "Medvídek Pú"
      },
      {
        "otazka": "Film o císaři Kuzcovi, který se promění v lamu?",
        "odpoved": "Nové dobrodružství Kuzca"
      },
      {
        "otazka": "Silný Gal, kamarád Asterixe, který nosí menhiry?",
        "odpoved": "Obelix"
      },
      {
        "otazka": "Dva kutilové z českého večerníčku, kterým se práce často nedaří?",
        "odpoved": "Pat a Mat"
      },
      {
        "otazka": "Princezna, která usne po píchnutí o vřeteno?",
        "odpoved": "Růženka"
      },
      {
        "otazka": "Modrý mimozemšťan, kamarád Lilo?",
        "odpoved": "Stitch"
      },
      {
        "otazka": "Film o Poppy a Větvíkovi, kteří rádi zpívají a objímají se?",
        "odpoved": "Trolové"
      },
      {
        "otazka": "Rodina superhrdinů z Pixar filmu, kde má Bob obrovskou sílu?",
        "odpoved": "Úžasňákovi"
      },
      {
        "otazka": "Český pořad s pohádkami před spaním a klukem s papírovou čepicí?",
        "odpoved": "Večerníček"
      },
      {
        "otazka": "Jednooká zelená příšerka z Příšerek s.r.o., kamarád Sulleyho?",
        "odpoved": "Wazowski"
      },
      {
        "otazka": "Zlá víla ze Šípkové Růženky?",
        "odpoved": "Zloba"
      },
      {
        "otazka": "Žralok z Hledá se Nemo, který slibuje, že ryby jsou kamarádi, ne jídlo?",
        "odpoved": "Žralok Bruce"
      }
    ]
  },
  {
    "tema": "Populární kultura",
    "nazev": "Filmy",
    "zasobnik": [
      {
        "odpoved": "Agatha Christie",
        "otazka": "Která britská spisovatelka vytvořila Hercula Poirota a slečnu Marplovou?"
      },
      {
        "odpoved": "Benedict Cumberbatch",
        "otazka": "Který herec hrál Sherlocka Holmese v britském seriálu Sherlock?"
      },
      {
        "odpoved": "Columbo",
        "otazka": "Jak se jmenuje poručík v baloňáku, kterého hrál Peter Falk?"
      },
      {
        "odpoved": "David Suchet",
        "otazka": "Který herec dlouhá léta hrál Hercula Poirota v britském seriálu?"
      },
      {
        "odpoved": "Elementary",
        "otazka": "Jak se jmenuje americký seriál o moderním Sherlockovi Holmesovi v New Yorku?"
      },
      {
        "odpoved": "Fargo",
        "otazka": "Ve kterém filmu a seriálu vyšetřuje policistka Marge Gundersonová zločiny v Minnesotě?"
      },
      {
        "odpoved": "Gillian Anderson",
        "otazka": "Která herečka hrála agentku Danu Scullyovou v seriálu Akta X?"
      },
      {
        "odpoved": "Hercule Poirot",
        "otazka": "Jak se jmenuje belgický detektiv s knírkem od Agathy Christie?"
      },
      {
        "odpoved": "Charlie Chan",
        "otazka": "Jak se jmenuje čínsko-americký detektiv ze starých hollywoodských filmů?"
      },
      {
        "odpoved": "Inspektor Morse",
        "otazka": "Který oxfordský detektiv miluje operu a křížovky?"
      },
      {
        "odpoved": "Jessica Fletcherová",
        "otazka": "Jak se jmenuje spisovatelka detektivek ze seriálu To je vražda, napsala?"
      },
      {
        "odpoved": "Kojak",
        "otazka": "Jak se jmenuje newyorský poručík s lízátkem, kterého hrál Telly Savalas?"
      },
      {
        "odpoved": "Luther",
        "otazka": "Jaké příjmení má londýnský detektiv John, kterého hrál Idris Elba?"
      },
      {
        "odpoved": "Marplová",
        "otazka": "Jaké příjmení má slečna Jane, amatérská detektivka Agathy Christie?"
      },
      {
        "odpoved": "Nero Wolfe",
        "otazka": "Jak se jmenuje statný newyorský detektiv, který miluje orchideje a dobré jídlo?"
      },
      {
        "odpoved": "Otec Brown",
        "otazka": "Jak se česky jmenuje katolický kněz detektiv od Gilberta Keitha Chestertona?"
      },
      {
        "odpoved": "Peter Falk",
        "otazka": "Který herec hrál poručíka Columba?"
      },
      {
        "odpoved": "Rex",
        "otazka": "Jak se jmenuje policejní pes ze seriálu Komisař Rex?"
      },
      {
        "odpoved": "Sherlock Holmes",
        "otazka": "Jak se jmenuje slavný detektiv z Baker Street v Londýně?"
      },
      {
        "odpoved": "True Detective",
        "otazka": "Jaký je anglický název seriálu Temný případ?"
      },
      {
        "odpoved": "Vera",
        "otazka": "Jak se jmenuje britský seriál o detektivce Veře Stanhopeové?"
      },
      {
        "odpoved": "Watson",
        "otazka": "Jaké příjmení má doktor John, věrný společník Sherlocka Holmese?"
      },
      {
        "odpoved": "X-Files",
        "otazka": "Jaký je anglický název seriálu Akta X bez členu The?"
      },
      {
        "odpoved": "Zootropolis",
        "otazka": "Ve kterém animovaném filmu vyšetřuje králičice Judy Hopkavá zmizení zvířat?"
      },
      {
        "odpoved": "Adrian Monk",
        "otazka": "Jak se jmenuje detektiv s mnoha fobiemi ze seriálu Můj přítel Monk?"
      },
      {
        "odpoved": "Bones",
        "otazka": "Jaký je anglický název seriálu Sběratelé kostí?"
      },
      {
        "odpoved": "Castle",
        "otazka": "Jak se jmenuje seriál o spisovateli Richardovi, který pomáhá policii v New Yorku?"
      },
      {
        "odpoved": "Derrick",
        "otazka": "Jak se jmenuje německý inspektor Stephan z Mnichova z dlouhého seriálu?"
      },
      {
        "odpoved": "Endeavour",
        "otazka": "Jak se jmenuje seriál o mladém inspektorovi Morseovi?"
      },
      {
        "odpoved": "Frances McDormand",
        "otazka": "Která herečka hrála policistku Marge Gundersonovou ve filmu Fargo?"
      },
      {
        "odpoved": "George Gently",
        "otazka": "Jak se jmenuje britský inspektor George z šedesátých let dvacátého století?"
      },
      {
        "odpoved": "Hříšní lidé města pražského",
        "otazka": "Jak se jmenuje český seriál o radovi Vacátkovi a pražské mordpartě?"
      },
      {
        "odpoved": "Chesterton",
        "otazka": "Jaké příjmení měl Gilbert Keith, autor příběhů o Otci Brownovi?"
      },
      {
        "odpoved": "Idris Elba",
        "otazka": "Který herec hrál londýnského detektiva Johna Luthera?"
      },
      {
        "odpoved": "Jeremy Brett",
        "otazka": "Který britský herec hrál Sherlocka Holmese v seriálu z osmdesátých let?"
      },
      {
        "odpoved": "Kriminálka Las Vegas",
        "otazka": "Jak se česky jmenuje seriál CSI odehrávající se v nevadském městě hazardu?"
      },
      {
        "odpoved": "L.A. Confidential",
        "otazka": "Jaký je anglický název filmu L.A. Přísně tajné?"
      },
      {
        "odpoved": "Martin Freeman",
        "otazka": "Který herec hrál doktora Watsona v britském seriálu Sherlock?"
      },
      {
        "odpoved": "NCIS",
        "otazka": "Jaká zkratka označuje americký seriál Námořní vyšetřovací služba?"
      },
      {
        "odpoved": "Olivia Bensonová",
        "otazka": "Jak se jmenuje detektivka ze seriálu Zákon a pořádek, kterou hraje Mariska Hargitay?"
      },
      {
        "odpoved": "Případy detektiva Murdocha",
        "otazka": "Jak se jmenuje kanadský seriál o torontském detektivovi z viktoriánské doby?"
      },
      {
        "odpoved": "Rapl",
        "otazka": "Jak se jmenuje český seriál, který navazuje na Cirkus Bukowsky postavou majora Kuneše?"
      },
      {
        "odpoved": "Specialisté",
        "otazka": "Jak se jmenuje český kriminální seriál o týmu majora Strouhala?"
      },
      {
        "odpoved": "Temný případ",
        "otazka": "Jak se česky jmenuje americký seriál True Detective?"
      },
      {
        "odpoved": "V.I.P. vraždy",
        "otazka": "Jak se jmenuje český seriál o spisovatelce Klaudii Wolfové a kapitánovi Beranovi?"
      },
      {
        "odpoved": "Wallander",
        "otazka": "Jaké příjmení má švédský komisař Kurt z Ystadu?"
      },
      {
        "odpoved": "Zákon a pořádek",
        "otazka": "Jak se česky jmenuje dlouhý americký seriál Law and Order?"
      },
      {
        "odpoved": "Žena v okně",
        "otazka": "Jak se jmenuje film o ženě, která z okna sleduje sousedy a vidí možnou vraždu?"
      },
      {
        "odpoved": "Alfred Hitchcock",
        "otazka": "Který režisér natočil filmy Okno do dvora a Vertigo?"
      },
      {
        "odpoved": "Broadchurch",
        "otazka": "Jak se jmenuje britský seriál o vraždě chlapce v přímořském městečku?"
      },
      {
        "odpoved": "Cagneyová a Laceyová",
        "otazka": "Jak se jmenuje americký seriál o dvou newyorských policistkách Christine a Mary Beth?"
      },
      {
        "odpoved": "Dexter",
        "otazka": "Jak se jmenuje forenzní analytik z Miami, který tajně vraždí zločince?"
      },
      {
        "odpoved": "Eliot Ness",
        "otazka": "Jak se jmenoval agent, který v seriálu Nepodplatitelní bojoval proti Al Caponovi?"
      },
      {
        "odpoved": "Fincher",
        "otazka": "Jaké příjmení má David, režisér filmů Sedm a Zodiac?"
      },
      {
        "odpoved": "Grantchester",
        "otazka": "Jak se jmenuje britský seriál o vikáři Sidneym Chambersovi, který řeší zločiny?"
      },
      {
        "odpoved": "Hannibal",
        "otazka": "Jak se jmenuje seriál o kanibalovi Lecterovi a profilerovi Willu Grahamovi?"
      },
      {
        "odpoved": "Chinatown",
        "otazka": "Jaký je anglický název filmu Čínská čtvrť s Jackem Nicholsonem?"
      },
      {
        "odpoved": "Inspektor Šikula",
        "otazka": "Jak se česky jmenuje animovaný inspektor s prodlužovacími končetinami?"
      },
      {
        "odpoved": "Jodie Foster",
        "otazka": "Která herečka hrála Clarice Starlingovou ve filmu Mlčení jehňátek?"
      },
      {
        "odpoved": "Kapitán Exner",
        "otazka": "Jak se jmenuje český detektiv Václava Erbena z filmů a seriálu?"
      },
      {
        "odpoved": "Labyrint",
        "otazka": "Jak se jmenuje český kriminální seriál o týmu majora Remeše?"
      },
      {
        "odpoved": "Midsomer",
        "otazka": "V kterém fiktivním anglickém hrabství se odehrávají Vraždy v Midsomeru?"
      },
      {
        "odpoved": "Nancy Drewová",
        "otazka": "Jak se jmenuje mladá americká detektivka z knih a seriálů?"
      },
      {
        "odpoved": "Okno do dvora",
        "otazka": "Ve kterém filmu Alfreda Hitchcocka sleduje fotograf sousedy přes dvůr?"
      },
      {
        "odpoved": "Perry Mason",
        "otazka": "Jak se jmenuje advokát detektiv z amerického seriálu?"
      },
      {
        "odpoved": "Robert Downey mladší",
        "otazka": "Který herec hrál Sherlocka Holmese ve filmech Guye Ritchieho?"
      },
      {
        "odpoved": "Sedm",
        "otazka": "Ve kterém filmu vrah zabíjí podle sedmi smrtelných hříchů?"
      },
      {
        "odpoved": "Twin Peaks",
        "otazka": "Jak se jmenuje seriál o vraždě Laury Palmerové a agentovi Cooperovi?"
      },
      {
        "odpoved": "Uprchlík",
        "otazka": "Ve kterém filmu pronásleduje šerif Gerard uprchlého doktora Kimbla?"
      },
      {
        "odpoved": "Vertigo",
        "otazka": "Ve kterém filmu Hitchcocka má detektiv Scottie strach z výšek?"
      },
      {
        "odpoved": "William Petersen",
        "otazka": "Který herec hrál Gila Grissoma v seriálu Kriminálka Las Vegas?"
      },
      {
        "odpoved": "Zodiac",
        "otazka": "Jak se jmenuje film o pátrání po vrahovi, který posílal dopisy novinám?"
      },
      {
        "odpoved": "Žena ve vlaku",
        "otazka": "Jak se jmenuje film o Rachel, která z vlaku sleduje dům u trati?"
      },
      {
        "odpoved": "Anthony Hopkins",
        "otazka": "Který herec hrál Hannibala Lectera ve filmu Mlčení jehňátek?"
      },
      {
        "odpoved": "Basil Rathbone",
        "otazka": "Který herec hrál Sherlocka Holmese ve starých hollywoodských filmech?"
      },
      {
        "odpoved": "Clarice Starlingová",
        "otazka": "Jak se jmenuje agentka FBI z filmu Mlčení jehňátek?"
      },
      {
        "odpoved": "Devadesátky",
        "otazka": "Jak se jmenuje český seriál o orlických vraždách a zločinu devadesátých let?"
      },
      {
        "odpoved": "Emily Deschanel",
        "otazka": "Která herečka hrála antropoložku Temperance Brennanovou v seriálu Sběratelé kostí?"
      },
      {
        "odpoved": "Frost",
        "otazka": "Jaké příjmení má britský inspektor Jack z Dentonu?"
      },
      {
        "odpoved": "Gene Hunt",
        "otazka": "Jak se jmenuje drsný detektiv ze seriálu Life on Mars?"
      },
      {
        "odpoved": "Happy Valley",
        "otazka": "Jak se jmenuje britský seriál o policistce Catherine Cawoodové?"
      },
      {
        "odpoved": "Chandler",
        "otazka": "Jaké příjmení měl Raymond, autor detektiva Philipa Marlowa?"
      },
      {
        "odpoved": "Ian McKellen",
        "otazka": "Který herec hrál starého Sherlocka Holmese ve filmu Pan Holmes?"
      },
      {
        "odpoved": "Jonathan Creek",
        "otazka": "Jak se jmenuje britský detektiv, který vymýšlí kouzelnické triky?"
      },
      {
        "odpoved": "Kuneš",
        "otazka": "Jaké příjmení má major ze seriálu Rapl, kterého hraje Hynek Čermák?"
      },
      {
        "odpoved": "Lupin",
        "otazka": "Jak se jmenuje seriál o zloději Assaneovi Diopovi, který obdivuje Arsèna Lupina?"
      },
      {
        "odpoved": "Maigret",
        "otazka": "Jak se jmenuje pařížský komisař Jules z knih Georgese Simenona?"
      },
      {
        "odpoved": "Na nože",
        "otazka": "Jak se česky jmenuje film Knives Out o detektivovi Benoitu Blancovi?"
      },
      {
        "odpoved": "Olivia Colman",
        "otazka": "Která herečka hrála detektivku Ellie Millerovou v seriálu Broadchurch?"
      },
      {
        "odpoved": "Případy 1. oddělení",
        "otazka": "Jak se jmenuje český seriál podle skutečných případů pražské mordparty?"
      },
      {
        "odpoved": "Quincy",
        "otazka": "Jak se jmenuje americký seriál o soudním lékaři, který řeší vraždy?"
      },
      {
        "odpoved": "Rebus",
        "otazka": "Jaké příjmení má edinburský inspektor John z knih Iana Rankina?"
      },
      {
        "odpoved": "Saga Norénová",
        "otazka": "Jak se jmenuje švédská detektivka ze seriálu Most?"
      },
      {
        "odpoved": "Taggart",
        "otazka": "Jak se jmenuje skotský kriminální seriál z Glasgow?"
      },
      {
        "odpoved": "Unforgotten",
        "otazka": "Jak se jmenuje britský seriál o detektivce Cassie Stuartové a starých případech?"
      },
      {
        "odpoved": "Vacátko",
        "otazka": "Jaké příjmení má policejní rada Josef z Hříšných lidí města pražského?"
      },
      {
        "odpoved": "Will Graham",
        "otazka": "Jak se jmenuje profiler FBI ze seriálu Hannibal?"
      },
      {
        "odpoved": "Young Wallander",
        "otazka": "Jak se jmenuje seriál o mladém Kurtovi Wallanderovi?"
      },
      {
        "odpoved": "Zmizelá",
        "otazka": "Jak se česky jmenuje film Gone Girl o zmizení Amy Dunneové?"
      }
    ]
  },
  {
    "tema": "Populární kultura",
    "nazev": "Simpsonovi",
    "zasobnik": [
      {
        "odpoved": "Abraham Simpson",
        "otazka": "Jak se jmenuje Homerův otec a dědeček dětí?"
      },
      {
        "odpoved": "Bart Simpson",
        "otazka": "Jak se jmenuje nejstarší dítě Homera a Marge?"
      },
      {
        "odpoved": "Carl Carlson",
        "otazka": "Jak se jmenuje Homerův kolega z elektrárny s příjmením Carlson?"
      },
      {
        "odpoved": "Duff",
        "otazka": "Jak se jmenuje pivo, které Homer pije v hospodě?"
      },
      {
        "odpoved": "Edna Krabappelová",
        "otazka": "Jak se jmenovala Bartova učitelka?"
      },
      {
        "odpoved": "Flanders",
        "otazka": "Jaké příjmení má soused Ned?"
      },
      {
        "odpoved": "Groening",
        "otazka": "Jaké příjmení má tvůrce seriálu Matt?"
      },
      {
        "odpoved": "Homer Simpson",
        "otazka": "Jak se jmenuje otec rodiny Simpsonových?"
      },
      {
        "odpoved": "Chalmers",
        "otazka": "Jaké příjmení má školní inspektor Gary?"
      },
      {
        "odpoved": "Itchy",
        "otazka": "Jak se jmenuje myšák z kresleného seriálu, který sledují Bart a Lisa?"
      },
      {
        "odpoved": "Jaderná elektrárna",
        "otazka": "Jaký podnik ve Springfieldu zaměstnává Homera?"
      },
      {
        "odpoved": "Krusty",
        "otazka": "Jak se jmenuje klaun z televizního pořadu pro děti?"
      },
      {
        "odpoved": "Lisa Simpsonová",
        "otazka": "Jak se jmenuje prostřední dítě Simpsonových, které hraje na saxofon?"
      },
      {
        "odpoved": "Marge Simpsonová",
        "otazka": "Jak se jmenuje matka rodiny s modrými vlasy?"
      },
      {
        "odpoved": "Ned Flanders",
        "otazka": "Jak se jmenuje zbožný soused Simpsonových?"
      },
      {
        "odpoved": "Otto Mann",
        "otazka": "Jak se jmenuje řidič školního autobusu?"
      },
      {
        "odpoved": "Patty Bouvierová",
        "otazka": "Jak se jmenuje jedna ze sester Marge, dvojče Selmy?"
      },
      {
        "odpoved": "Quimby",
        "otazka": "Jaké příjmení má starosta Joe?"
      },
      {
        "odpoved": "Ralph Wiggum",
        "otazka": "Jak se jmenuje syn náčelníka policie Wigguma?"
      },
      {
        "odpoved": "Springfield",
        "otazka": "Jak se jmenuje město, kde žijí Simpsonovi?"
      },
      {
        "odpoved": "Todd Flanders",
        "otazka": "Jak se jmenuje mladší syn Neda Flanderse?"
      },
      {
        "odpoved": "Uter Zörker",
        "otazka": "Jak se jmenuje německý výměnný žák ze springfieldské základní školy?"
      },
      {
        "odpoved": "Vlastimil Zavřel",
        "otazka": "Kdo v českém dabingu mluví Homera?"
      },
      {
        "odpoved": "Waylon Smithers",
        "otazka": "Jak se jmenuje asistent pana Burnse?"
      },
      {
        "odpoved": "Yale",
        "otazka": "Na jaké univerzitě studoval pan Burns?"
      },
      {
        "odpoved": "Ziff",
        "otazka": "Jaké příjmení má bývalý spolužák Marge Artie?"
      },
      {
        "odpoved": "Žlutá",
        "otazka": "Jakou barvu má kůže Simpsonových?"
      },
      {
        "odpoved": "Apu",
        "otazka": "Kdo prodává v obchodě Kwik-E-Mart?"
      },
      {
        "odpoved": "Barney Gumble",
        "otazka": "Jak se jmenuje Homerův kamarád z hospody u Vočka?"
      },
      {
        "odpoved": "Clancy Wiggum",
        "otazka": "Jak se jmenuje náčelník springfieldské policie?"
      },
      {
        "odpoved": "Donuty",
        "otazka": "Jaké sladké pečivo s polevou má Homer nejraději?"
      },
      {
        "odpoved": "Evergreen Terrace",
        "otazka": "Jak se jmenuje ulice, kde bydlí Simpsonovi?"
      },
      {
        "odpoved": "Frank Grimes",
        "otazka": "Jak se jmenoval Homerův kolega, který ho nemohl vystát?"
      },
      {
        "odpoved": "Gil Gunderson",
        "otazka": "Jak se jmenuje věčně nešťastný prodejce Gil příjmením?"
      },
      {
        "odpoved": "Hans Moleman",
        "otazka": "Jak se jmenuje drobný starý muž s velkými brýlemi, kterému se pořád něco stane?"
      },
      {
        "odpoved": "Chili",
        "otazka": "Jaké pálivé jídlo Homer snědl a měl po něm vidiny?"
      },
      {
        "odpoved": "Itálie",
        "otazka": "Do jaké země jela rodina v díle, kde potkala Leváčka Boba jako starostu?"
      },
      {
        "odpoved": "Jimbo Jones",
        "otazka": "Jak se jmenuje školní rváč s čepicí a příjmením Jones?"
      },
      {
        "odpoved": "Kwik-E-Mart",
        "otazka": "Jak se jmenuje obchod, kde prodává Apu?"
      },
      {
        "odpoved": "Lenny Leonard",
        "otazka": "Jak se jmenuje Homerův kolega z elektrárny s příjmením Leonard?"
      },
      {
        "odpoved": "Maggie Simpsonová",
        "otazka": "Jak se jmenuje nejmladší dítě Simpsonových s dudlíkem?"
      },
      {
        "odpoved": "Nelson Muntz",
        "otazka": "Jak se jmenuje školní rváč, který se směje Ha ha?"
      },
      {
        "odpoved": "Osm",
        "otazka": "Kolik let je Lise Simpsonové?"
      },
      {
        "odpoved": "Poochie",
        "otazka": "Jak se jmenoval kreslený pes přidaný do seriálu Itchy a Scratchy?"
      },
      {
        "odpoved": "Rod Flanders",
        "otazka": "Jak se jmenuje starší syn Neda Flanderse?"
      },
      {
        "odpoved": "Skinner",
        "otazka": "Jaké příjmení má ředitel školy Seymour?"
      },
      {
        "odpoved": "Terri",
        "otazka": "Jak se jmenuje sestra Sherri z dvojčat ve škole?"
      },
      {
        "odpoved": "Učitelka",
        "otazka": "Čím byla Edna Krabappelová ve škole?"
      },
      {
        "odpoved": "Vočko",
        "otazka": "Jak se česky jmenuje hospodský Moe?"
      },
      {
        "odpoved": "Wiggum",
        "otazka": "Jaké příjmení má náčelník policie Clancy?"
      },
      {
        "odpoved": "Yeardley Smith",
        "otazka": "Kdo v anglickém originále mluví Lisu?"
      },
      {
        "odpoved": "Zörker",
        "otazka": "Jaké příjmení má německý výměnný žák Uter?"
      },
      {
        "odpoved": "Žena",
        "otazka": "Čím je Marge pro Homera?"
      },
      {
        "odpoved": "Agnes Skinnerová",
        "otazka": "Jak se jmenuje matka ředitele Skinnera?"
      },
      {
        "odpoved": "Burns",
        "otazka": "Jaké příjmení má majitel jaderné elektrárny Charles Montgomery?"
      },
      {
        "odpoved": "Cecil Terwilliger",
        "otazka": "Jak se jmenuje bratr Leváčka Boba?"
      },
      {
        "odpoved": "Dejdar",
        "otazka": "Jaké příjmení má český dabér Barta Martin?"
      },
      {
        "odpoved": "El Barto",
        "otazka": "Jakou přezdívkou podepisuje Bart své graffiti?"
      },
      {
        "odpoved": "Frink",
        "otazka": "Jaké příjmení má profesor vynálezce John?"
      },
      {
        "odpoved": "Gary Chalmers",
        "otazka": "Jak se jmenuje školní inspektor s příjmením Chalmers?"
      },
      {
        "odpoved": "Herb Powell",
        "otazka": "Jak se jmenuje Homerův nevlastní bratr?"
      },
      {
        "odpoved": "Chief Wiggum",
        "otazka": "Jak se anglicky říká náčelníkovi Wiggumovi?"
      },
      {
        "odpoved": "Irsko",
        "otazka": "Do jaké země jel děda Simpson s rodinou v díle o jeho staré hospodě?"
      },
      {
        "odpoved": "Janey Powell",
        "otazka": "Jak se jmenuje kamarádka Lisy s příjmením Powell?"
      },
      {
        "odpoved": "Kent Brockman",
        "otazka": "Jak se jmenuje hlasatel springfieldských zpráv?"
      },
      {
        "odpoved": "Lionel Hutz",
        "otazka": "Jak se jmenuje pochybný právník Lionel příjmením?"
      },
      {
        "odpoved": "Milhouse Van Houten",
        "otazka": "Jak se jmenuje nejlepší kamarád Barta?"
      },
      {
        "odpoved": "Nick",
        "otazka": "Jaké křestní jméno má pochybný doktor Riviera?"
      },
      {
        "odpoved": "Ollie Williams",
        "otazka": "Jak se jmenuje reportér počasí z Kentových zpráv?"
      },
      {
        "odpoved": "Princess",
        "otazka": "Jak se jmenoval poni, kterého Homer koupil Lise?"
      },
      {
        "odpoved": "Rainier Wolfcastle",
        "otazka": "Jak se jmenuje akční herec, který hraje ve filmech o McBainovi?"
      },
      {
        "odpoved": "Selma Bouvierová",
        "otazka": "Jak se jmenuje sestra Marge, která pracuje na dopravním úřadě?"
      },
      {
        "odpoved": "Troy McClure",
        "otazka": "Jak se jmenuje herec z naučných filmů Troy příjmením?"
      },
      {
        "odpoved": "Uhlíková tyč",
        "otazka": "Jaký neživý předmět se stal hrdinou místo Homera po vesmírné misi?"
      },
      {
        "odpoved": "Van Houten",
        "otazka": "Jaké příjmení má Milhouse?"
      },
      {
        "odpoved": "Wendell Borton",
        "otazka": "Jak se jmenuje spolužák Barta, kterému bývá špatně v autobuse?"
      },
      {
        "odpoved": "Zelené šaty",
        "otazka": "Jaké oblečení obvykle nosí Marge?"
      },
      {
        "odpoved": "Život v pekle",
        "otazka": "Jak se česky jmenuje komiks Matta Groeninga, který předcházel Simpsonovým?"
      },
      {
        "odpoved": "Artie Ziff",
        "otazka": "Jak se jmenuje bývalý spolužák, který se kdysi ucházel o Marge?"
      },
      {
        "odpoved": "Bob",
        "otazka": "Jak se křestním jménem jmenuje Leváček, zločinec s velkými vlasy?"
      },
      {
        "odpoved": "Cletus Spuckler",
        "otazka": "Jak se jmenuje venkovan Cletus příjmením?"
      },
      {
        "odpoved": "Doktor Hibbert",
        "otazka": "Kdo je rodinným lékařem Simpsonových?"
      },
      {
        "odpoved": "Eddie",
        "otazka": "Jak se jmenuje policista, který jezdí s náčelníkem Wiggumem a Louem?"
      },
      {
        "odpoved": "Fox",
        "otazka": "Jaká americká televize vysílá Simpsonovy v USA?"
      },
      {
        "odpoved": "Gumble",
        "otazka": "Jaké příjmení má Barney z hospody?"
      },
      {
        "odpoved": "Helen Lovejoyová",
        "otazka": "Jak se jmenuje žena reverenda Lovejoye?"
      },
      {
        "odpoved": "Charles Montgomery Burns",
        "otazka": "Jak se celým jménem jmenuje pan Burns?"
      },
      {
        "odpoved": "Isabel Gutierrezová",
        "otazka": "Jak se jmenuje nová žákyně, se kterou se Lisa spřátelila?"
      },
      {
        "odpoved": "Jasper Beardley",
        "otazka": "Jak se jmenuje starý muž z domova důchodců s dlouhým vousem?"
      },
      {
        "odpoved": "Kearney",
        "otazka": "Jak se jmenuje školní rváč z party Jimba, který má oholenou hlavu?"
      },
      {
        "odpoved": "Luann Van Houtenová",
        "otazka": "Jak se jmenuje matka Milhouse?"
      },
      {
        "odpoved": "Moe Szyslak",
        "otazka": "Jak se jmenuje hospodský, kterému se česky říká Vočko?"
      },
      {
        "odpoved": "Nahasapeemapetilon",
        "otazka": "Jaké dlouhé příjmení má Apu?"
      },
      {
        "odpoved": "Ogdenville",
        "otazka": "Jak se jmenuje město nedaleko Springfieldu, známé norskými přistěhovalci?"
      },
      {
        "odpoved": "Profesor Frink",
        "otazka": "Kdo je springfieldský vynálezce s velkými brýlemi a příjmením Frink?"
      },
      {
        "odpoved": "Ruth Powersová",
        "otazka": "Jak se jmenuje sousedka Simpsonových Ruth příjmením?"
      },
      {
        "odpoved": "Saxofon",
        "otazka": "Na jaký hudební nástroj hraje Lisa?"
      },
      {
        "odpoved": "Tlustý Tony",
        "otazka": "Jak se jmenuje springfieldský mafián Tony s přezdívkou podle postavy?"
      },
      {
        "odpoved": "Ulice",
        "otazka": "Čím je Evergreen Terrace, kde stojí dům Simpsonových?"
      },
      {
        "odpoved": "Vánoce",
        "otazka": "K jakým svátkům se vázala první vysílaná epizoda Simpsonových?"
      },
      {
        "odpoved": "Wolfcastle",
        "otazka": "Jaké příjmení má akční herec Rainier?"
      },
      {
        "odpoved": "Základní škola",
        "otazka": "Jakou školu navštěvují Bart a Lisa ve Springfieldu?"
      },
      {
        "odpoved": "Allison Taylorová",
        "otazka": "Jak se jmenuje chytrá spolužačka Lisy Allison příjmením?"
      },
      {
        "odpoved": "Bouvierová",
        "otazka": "Jaké bylo příjmení Marge za svobodna?"
      },
      {
        "odpoved": "Capital City",
        "otazka": "Jak se jmenuje hlavní město státu, ve kterém leží Springfield?"
      },
      {
        "odpoved": "Dolph",
        "otazka": "Jak se jmenuje rváč z party Jimba s vlasy přes oko?"
      },
      {
        "odpoved": "Elizabeth Hooverová",
        "otazka": "Jak se jmenuje učitelka Lisy?"
      },
      {
        "odpoved": "Fat Tony",
        "otazka": "Jak se anglicky jmenuje mafián Tlustý Tony?"
      },
      {
        "odpoved": "Gerald",
        "otazka": "Jak se jmenuje miminko s jedním obočím, rival Maggie?"
      },
      {
        "odpoved": "Helena Štáchová",
        "otazka": "Kdo v českém dabingu mluvil Lisu?"
      },
      {
        "odpoved": "Chester Lampwick",
        "otazka": "Jak se jmenuje tvůrce Itchyho, kterému Roger Meyers nápad ukradl?"
      },
      {
        "odpoved": "Inteligentní",
        "otazka": "Jaká je Lisa ve škole, když má samé dobré známky a ráda čte?"
      },
      {
        "odpoved": "Joe Quimby",
        "otazka": "Jak se jmenuje starosta Springfieldu?"
      },
      {
        "odpoved": "Kang",
        "otazka": "Jak se jmenuje jeden z mimozemšťanů s chapadly, druhý je Kodos?"
      },
      {
        "odpoved": "Lábus",
        "otazka": "Jaké příjmení má český dabér Marge Jiří?"
      },
      {
        "odpoved": "Martin Prince",
        "otazka": "Jak se jmenuje chytrý spolužák Barta Martin příjmením?"
      },
      {
        "odpoved": "Nancy Cartwrightová",
        "otazka": "Kdo v anglickém originále mluví Barta?"
      },
      {
        "odpoved": "Otec",
        "otazka": "Čím je Homer pro Barta, Lisu a Maggie?"
      },
      {
        "odpoved": "Pivo",
        "otazka": "Jaký nápoj značky Duff pije Homer v hospodě?"
      },
      {
        "odpoved": "Roger Meyers",
        "otazka": "Jak se jmenuje ředitel studia, které vyrábí Itchyho a Scratchyho?"
      },
      {
        "odpoved": "Snowball",
        "otazka": "Jak se jmenuje kočka Simpsonových?"
      },
      {
        "odpoved": "Timothy Lovejoy",
        "otazka": "Jak se křestním jménem jmenuje reverend Lovejoy?"
      },
      {
        "odpoved": "UFO",
        "otazka": "V čem létají mimozemšťané Kang a Kodos?"
      },
      {
        "odpoved": "Veterán",
        "otazka": "Čím je děda Abraham z druhé světové války?"
      },
      {
        "odpoved": "Willie",
        "otazka": "Jaké křestní jméno má školník ze základní školy?"
      },
      {
        "odpoved": "Zavřel",
        "otazka": "Jaké příjmení má český dabér Homera Vlastimil?"
      }
    ]
  },
  {
    "tema": "Populární kultura",
    "nazev": "Teorie velkého třesku",
    "zasobnik": [
      {
        "otazka": "Jak se jmenuje neurobioložka, která se stane Sheldonovou manželkou?",
        "odpoved": "Amy Farrah Fowler"
      },
      {
        "otazka": "Jaké slovo Sheldon zvolá, když někoho nachytá?",
        "odpoved": "Bazinga"
      },
      {
        "otazka": "Na kterém institutu v Pasadeně pracují Sheldon a Leonard?",
        "odpoved": "Caltech"
      },
      {
        "otazka": "Jaký fyzikální jev představoval Sheldonův pruhovaný halloweenský kostým?",
        "odpoved": "Dopplerův efekt"
      },
      {
        "otazka": "Který podnikatel se v seriálu objevil při dobročinném výdeji jídla s Howardem?",
        "odpoved": "Elon Musk"
      },
      {
        "otazka": "Který rychlý superhrdina je na Sheldonově tričku s bleskem?",
        "odpoved": "Flash"
      },
      {
        "otazka": "Jak se jmenuje Sheldonův starší bratr?",
        "odpoved": "Georgie Cooper"
      },
      {
        "otazka": "Jak se jmenuje inženýr, který letěl na vesmírnou stanici?",
        "odpoved": "Howard Wolowitz"
      },
      {
        "otazka": "Jak se jmenuje jeden z tvůrců seriálu?",
        "odpoved": "Chuck Lorre"
      },
      {
        "otazka": "Z které země pochází Raj?",
        "odpoved": "Indie"
      },
      {
        "otazka": "Který herec hraje Sheldona?",
        "odpoved": "Jim Parsons"
      },
      {
        "otazka": "Která herečka hraje Penny?",
        "odpoved": "Kaley Cuoco"
      },
      {
        "otazka": "Jak se jmenuje Sheldonův spolubydlící a experimentální fyzik?",
        "odpoved": "Leonard Hofstadter"
      },
      {
        "otazka": "Která herečka hraje Bernadette?",
        "odpoved": "Melissa Rauch"
      },
      {
        "otazka": "Z kterého amerického státu pochází Penny?",
        "odpoved": "Nebraska"
      },
      {
        "otazka": "Jaký obchod vede Stuart?",
        "odpoved": "Obchod s komiksy"
      },
      {
        "otazka": "Jak se jmenuje servírka a začínající herečka, která bydlí naproti klukům?",
        "odpoved": "Penny"
      },
      {
        "otazka": "Jak se celým jménem jmenuje astrofyzik Raj?",
        "odpoved": "Rajesh Koothrappali"
      },
      {
        "otazka": "Jak se jmenuje teoretický fyzik, který miluje své místo na pohovce?",
        "odpoved": "Sheldon Cooper"
      },
      {
        "otazka": "Které teorii se Sheldon věnuje jako teoretický fyzik?",
        "odpoved": "Teorie strun"
      },
      {
        "otazka": "Jaký podepsaný dárek od Penny Sheldona dojal až k objetí?",
        "odpoved": "Ubrousek od Leonarda Nimoye"
      },
      {
        "otazka": "Jaké dopravní prostředky Sheldon nadšeně obdivuje a sbírá jejich modely?",
        "odpoved": "Vlaky"
      },
      {
        "otazka": "Který herec ze Star Treku byl dlouho Sheldonovým nepřítelem?",
        "odpoved": "Wil Wheaton"
      },
      {
        "otazka": "Který tým mutantích superhrdinů z komiksů kluci sledují?",
        "odpoved": "X-Men"
      },
      {
        "otazka": "Jak se anglicky jmenuje seriál o Sheldonově dětství?",
        "odpoved": "Young Sheldon"
      },
      {
        "otazka": "Jak se jmenuje Pennyin přítel, který se Sheldonovi líbil jako kamarád?",
        "odpoved": "Zack Johnson"
      },
      {
        "otazka": "Který kov přitahuje magnet?",
        "odpoved": "Železo"
      },
      {
        "otazka": "Jak se jmenuje Sheldonova asistentka, které se líbil Leonard?",
        "odpoved": "Alex Jensen"
      },
      {
        "otazka": "Jak se jmenuje mikrobioložka a Howardova manželka?",
        "odpoved": "Bernadette Rostenkowski"
      },
      {
        "otazka": "Která herečka propůjčila hlas Howardově matce?",
        "odpoved": "Carol Ann Susi"
      },
      {
        "otazka": "Jak se celým jménem jmenuje Howardova matka?",
        "odpoved": "Debbie Wolowitz"
      },
      {
        "otazka": "Jak se jmenuje fyzička, která navštívila Caltech a okouzlila kluky?",
        "odpoved": "Elizabeth Plimpton"
      },
      {
        "otazka": "Jaké je Amyino příjmení?",
        "odpoved": "Fowler"
      },
      {
        "otazka": "Jaké je příjmení herce Johnnyho, představitele Leonarda?",
        "odpoved": "Galecki"
      },
      {
        "otazka": "Jak se jmenuje dcera Howarda a Bernadette?",
        "odpoved": "Halley Wolowitz"
      },
      {
        "otazka": "Který vědní obor zkoumá látky a jejich reakce?",
        "odpoved": "Chemie"
      },
      {
        "otazka": "Který herec hraje mladého Sheldona v seriálu o jeho dětství?",
        "odpoved": "Iain Armitage"
      },
      {
        "otazka": "Který herec hraje Barryho Kripkeho?",
        "odpoved": "John Ross Bowie"
      },
      {
        "otazka": "Jaké je příjmení Barryho, Sheldonova kolegy s vadou řeči?",
        "odpoved": "Kripke"
      },
      {
        "otazka": "Která fyzička z Caltechu chodila s Leonardem?",
        "odpoved": "Leslie Winkle"
      },
      {
        "otazka": "Která herečka hraje Amy?",
        "odpoved": "Mayim Bialik"
      },
      {
        "otazka": "Jaké ocenění získají Sheldon a Amy za fyziku na konci seriálu?",
        "odpoved": "Nobelova cena"
      },
      {
        "otazka": "Z kterého města v Nebrasce pochází Penny?",
        "odpoved": "Omaha"
      },
      {
        "otazka": "Jak se jmenuje Rajova sestra, která chodila s Leonardem?",
        "odpoved": "Priya Koothrappali"
      },
      {
        "otazka": "Jaké bylo Bernadettino příjmení za svobodna?",
        "odpoved": "Rostenkowski"
      },
      {
        "otazka": "Jak se jmenuje majitel obchodu s komiksy?",
        "odpoved": "Stuart Bloom"
      },
      {
        "otazka": "Z kterého amerického státu pochází Sheldon?",
        "odpoved": "Texas"
      },
      {
        "otazka": "Na které britské univerzitě získal Raj doktorát?",
        "odpoved": "Univerzita v Cambridge"
      },
      {
        "otazka": "Kam Howard letěl jako astronaut?",
        "odpoved": "Vesmírná stanice"
      },
      {
        "otazka": "Za kterou superhrdinku se Penny převlékla do týmu Ligy spravedlnosti?",
        "odpoved": "Wonder Woman"
      },
      {
        "otazka": "Kterou herní konzoli kluci používají při hraní hry Halo?",
        "odpoved": "Xbox"
      },
      {
        "otazka": "Který malý zelený mistr Jedi ze Star Wars je klukům blízký?",
        "odpoved": "Yoda"
      },
      {
        "otazka": "Jak se česky řekne Green Lantern, superhrdina se zeleným prstenem?",
        "odpoved": "Zelená lucerna"
      },
      {
        "otazka": "Co svítí po zapnutí elektrického obvodu v lampě?",
        "odpoved": "Žárovka"
      },
      {
        "otazka": "Který slavný fyzik s teorií relativity je vzorem kluků?",
        "odpoved": "Albert Einstein"
      },
      {
        "otazka": "Jak se jmenuje Sheldonův kolega a rival z Caltechu?",
        "odpoved": "Barry Kripke"
      },
      {
        "otazka": "Která herečka hraje Leonardovu matku Beverly?",
        "odpoved": "Christine Baranski"
      },
      {
        "otazka": "Kterou fantasy hru na hrdiny kluci hrají s kostkami?",
        "odpoved": "Dungeons and Dragons"
      },
      {
        "otazka": "Jak se jmenuje vedoucí fyzikálního oddělení na Caltechu v prvních řadách?",
        "odpoved": "Eric Gablehauser"
      },
      {
        "otazka": "Jaké je příjmení fyzika Richarda, který hrál na bonga?",
        "odpoved": "Feynman"
      },
      {
        "otazka": "Jak se jmenoval Sheldonův otec?",
        "odpoved": "George Cooper"
      },
      {
        "otazka": "Která částice, jejíž objev kluky nadchl, souvisí s hmotností ostatních částic?",
        "odpoved": "Higgsův boson"
      },
      {
        "otazka": "Který herec se krátce objevil v restauraci, kde Penny pracovala?",
        "odpoved": "Charlie Sheen"
      },
      {
        "otazka": "Kterému oboru se věnuje Howard, který nemá doktorát jako ostatní?",
        "odpoved": "Inženýrství"
      },
      {
        "otazka": "Který herec s hlubokým hlasem se v seriálu spřátelil se Sheldonem?",
        "odpoved": "James Earl Jones"
      },
      {
        "otazka": "Který herec hraje Raje?",
        "odpoved": "Kunal Nayyar"
      },
      {
        "otazka": "Která herečka hraje Sheldonovu matku Mary?",
        "odpoved": "Laurie Metcalf"
      },
      {
        "otazka": "Jak se jmenuje Sheldonova zbožná matka z Texasu?",
        "odpoved": "Mary Cooper"
      },
      {
        "otazka": "Který astrofyzik a popularizátor vědy se v seriálu objevil?",
        "odpoved": "Neil deGrasse Tyson"
      },
      {
        "otazka": "Po jaké dráze kolem Země obíhá vesmírná stanice, kde byl Howard?",
        "odpoved": "Orbita"
      },
      {
        "otazka": "V kterém kalifornském městě kluci bydlí a pracují?",
        "odpoved": "Pasadena"
      },
      {
        "otazka": "Jak se jmenuje studentka, která obdivovala Sheldona a později ho políbila?",
        "odpoved": "Ramona Nowitzki"
      },
      {
        "otazka": "Který herec hraje Howarda?",
        "odpoved": "Simon Helberg"
      },
      {
        "otazka": "Jak se jmenuje modrá budka a stroj času Doktora Who?",
        "odpoved": "TARDIS"
      },
      {
        "otazka": "Který radioaktivní prvek má chemickou značku U?",
        "odpoved": "Uran"
      },
      {
        "otazka": "Jak se označuje Spock, napůl člověk z planety Vulkán?",
        "odpoved": "Vulkánec"
      },
      {
        "otazka": "Které studio seriál vyrábělo?",
        "odpoved": "Warner Bros"
      },
      {
        "otazka": "Jak se anglicky řekne rentgenové záření?",
        "odpoved": "X-ray"
      },
      {
        "otazka": "V jaké soutěži Howardův robot bojoval proti robotu Barryho Kripkeho?",
        "odpoved": "Zápas robotů"
      },
      {
        "otazka": "Kým je Bernadette pro Howarda po svatbě?",
        "odpoved": "Žena Howarda"
      },
      {
        "otazka": "Kterému oboru se věnuje Raj při zkoumání vesmíru?",
        "odpoved": "Astrofyzika"
      },
      {
        "otazka": "Jak se jmenuje Leonardova matka, psychiatrička?",
        "odpoved": "Beverly Hofstadter"
      },
      {
        "otazka": "Jaké je Sheldonovo příjmení?",
        "odpoved": "Cooper"
      },
      {
        "otazka": "Jak se jmenuje muž, se kterým Amy chodila po rozchodu se Sheldonem?",
        "odpoved": "Dave Gibbs"
      },
      {
        "otazka": "Která veličina popisuje neuspořádanost soustavy ve fyzice?",
        "odpoved": "Entropie"
      },
      {
        "otazka": "Který vědní obor spojuje Sheldona, Leonarda, Raje a Leslie?",
        "odpoved": "Fyzika"
      },
      {
        "otazka": "Jaká síla přitahuje tělesa k sobě a drží Měsíc u Země?",
        "odpoved": "Gravitace"
      },
      {
        "otazka": "Jaké je příjmení fyzika Stephena, Sheldonova velkého vzoru?",
        "odpoved": "Hawking"
      },
      {
        "otazka": "Který herec z filmu Návrat do budoucnosti hostoval v seriálu?",
        "odpoved": "Christopher Lloyd"
      },
      {
        "otazka": "Který fyzik popsal gravitační zákon a pohybové zákony?",
        "odpoved": "Isaac Newton"
      },
      {
        "otazka": "Která herečka hraje Sheldonovu babičku Meemaw?",
        "odpoved": "June Squibb"
      },
      {
        "otazka": "Který herec hraje Stuarta?",
        "odpoved": "Kevin Sussman"
      },
      {
        "otazka": "Která herečka hraje Emily, Rajovu přítelkyni?",
        "odpoved": "Laura Spencer"
      },
      {
        "otazka": "Jak Sheldon říká své babičce Connie?",
        "odpoved": "Meemaw"
      },
      {
        "otazka": "Kterého herce ze seriálu Firefly Raj s Leonardem potkali v restauraci?",
        "odpoved": "Nathan Fillion"
      },
      {
        "otazka": "Která část fyziky zkoumá světlo a souvisí s Leonardovými lasery?",
        "odpoved": "Optika"
      },
      {
        "otazka": "Jakou televizní postavu hrál Arthur Jeffries, Sheldonův dětský hrdina?",
        "odpoved": "Profesor Proton"
      },
      {
        "otazka": "Který Howardův vynález se mu zasekl a musel s ním do nemocnice?",
        "odpoved": "Robotická ruka"
      },
      {
        "otazka": "Která herečka hraje Leslie Winkle?",
        "odpoved": "Sara Gilbert"
      },
      {
        "otazka": "Který severský bůh s kladivem je hrdinou komiksů, které kluci čtou?",
        "odpoved": "Thor"
      },
      {
        "otazka": "Které vyšetření zvukem podstupuje těhotná Bernadette?",
        "odpoved": "Ultrazvuk"
      },
      {
        "otazka": "Jak se česky řekne Big Bang, událost na začátku vesmíru z názvu seriálu?",
        "odpoved": "Velký třesk"
      },
      {
        "otazka": "Který herec hrál kapitána Kirka a objevil se i v seriálu?",
        "odpoved": "William Shatner"
      },
      {
        "otazka": "Jaká cesta na severní pól málem zničila přátelství kluků kvůli Sheldonovi?",
        "odpoved": "Zimní expedice"
      },
      {
        "otazka": "Co Leonarda bolí po mléce kvůli nesnášenlivosti laktózy?",
        "odpoved": "Žaludek"
      },
      {
        "otazka": "Jak se jmenuje žena z Indie, se kterou se Raj málem oženil?",
        "odpoved": "Anu"
      },
      {
        "otazka": "Jak se jmenuje jeden z tvůrců seriálu vedle Chucka Lorreho?",
        "odpoved": "Bill Prady"
      },
      {
        "otazka": "Jak se celým jménem jmenuje Sheldonova babička?",
        "odpoved": "Connie Tucker"
      },
      {
        "otazka": "Jak se jmenuje Stuartova přítelkyně z obchodu s komiksy?",
        "odpoved": "Denise"
      },
      {
        "otazka": "Která záporně nabitá částice obíhá kolem jádra atomu?",
        "odpoved": "Elektron"
      },
      {
        "otazka": "Která mimozemská rasa ze Star Treku miluje zisk a má velké uši?",
        "odpoved": "Ferengi"
      },
      {
        "otazka": "Která postava z Pána prstenů touží po prstenu, jaký kluci našli?",
        "odpoved": "Gollum"
      },
      {
        "otazka": "Který fantasy seriál s draky kluci sledují?",
        "odpoved": "Hra o trůny"
      },
      {
        "otazka": "Při které nemoci Sheldon vyžaduje písničku o měkkém koťátku?",
        "odpoved": "Chřipka"
      },
      {
        "otazka": "Jak se nazývá atom s elektrickým nábojem?",
        "odpoved": "Ion"
      },
      {
        "otazka": "Který herec hraje Alfreda, Leonardova otce?",
        "odpoved": "Judd Hirsch"
      },
      {
        "otazka": "Která herečka hraje Lucy, Rajovu plachou přítelkyni?",
        "odpoved": "Kate Micucci"
      },
      {
        "otazka": "Jak se jmenuje plachá dívka, která chodila s Rajem a bála se lidí?",
        "odpoved": "Lucy"
      },
      {
        "otazka": "Jak se jmenuje Sheldonova sestra, jeho dvojče?",
        "odpoved": "Missy Cooper"
      },
      {
        "otazka": "Který spisovatel fantasy se objevil v obchodě s komiksy?",
        "odpoved": "Neil Gaiman"
      },
      {
        "otazka": "Která zvířata Amy zkoumala při výzkumu závislosti?",
        "odpoved": "Opice"
      },
      {
        "otazka": "Kterou týmovou hru s barevnými kuličkami kluci hrají proti geologům?",
        "odpoved": "Paintball"
      },
      {
        "otazka": "Kterou raketou Howard letěl na vesmírnou stanici?",
        "odpoved": "Raketa Sojuz"
      },
      {
        "otazka": "Který myšlenkový pokus s kočkou v krabici Sheldon vysvětluje Penny?",
        "odpoved": "Schrödingerova kočka"
      },
      {
        "otazka": "Kolikrát Sheldon klepe na dveře a říká jméno, než vstoupí?",
        "odpoved": "Tři klepání"
      },
      {
        "otazka": "Jak se nazývá obor, kde počítače napodobují lidské myšlení?",
        "odpoved": "Umělá inteligence"
      },
      {
        "otazka": "Které svátky Sheldon dlouho neměl rád, ale Penny mu dala podepsaný ubrousek?",
        "odpoved": "Vánoce"
      },
      {
        "otazka": "Jak se jmenuje Pennyin otec?",
        "odpoved": "Wyatt"
      },
      {
        "otazka": "Jakou medaili dostávají laureáti Nobelovy ceny?",
        "odpoved": "Zlatá medaile"
      },
      {
        "otazka": "Kým je Amy pro Sheldona po svatbě?",
        "odpoved": "Žena Sheldona"
      }
    ]
  },
  {
    "tema": "Populární kultura",
    "nazev": "Přátelé",
    "zasobnik": [
      {
        "otazka": "Jaké je příjmení herečky Jennifer, která hrála Rachel?",
        "odpoved": "Aniston"
      },
      {
        "otazka": "Jaké je příjmení Chandlera?",
        "odpoved": "Bing"
      },
      {
        "otazka": "Jak se jmenuje kavárna, kde se přátelé scházejí?",
        "odpoved": "Central Perk"
      },
      {
        "otazka": "Jaké je křestní jméno postavy s příjmením Bing?",
        "odpoved": "Chandler"
      },
      {
        "otazka": "Jaké je křestní jméno herce Schwimmera, který hrál Rosse?",
        "odpoved": "David"
      },
      {
        "otazka": "Jak se jmenuje dcera Rosse a Rachel?",
        "odpoved": "Emma"
      },
      {
        "otazka": "Jak se jmenuje bratr Phoebe, kterému porodila trojčata?",
        "odpoved": "Frank"
      },
      {
        "otazka": "Jaké je příjmení Moniky a Rosse?",
        "odpoved": "Geller"
      },
      {
        "otazka": "Jak se jmenuje Joeyho plyšový tučňák?",
        "odpoved": "Hugsy"
      },
      {
        "otazka": "Z které země pocházejí předci Joeyho?",
        "odpoved": "Itálie"
      },
      {
        "otazka": "Jak se jmenuje herec z party přátel s příjmením Tribbiani?",
        "odpoved": "Joey"
      },
      {
        "otazka": "Jaké je příjmení herečky Lisy, která hrála Phoebe?",
        "odpoved": "Kudrow"
      },
      {
        "otazka": "Jaké je křestní jméno herečky Kudrowové?",
        "odpoved": "Lisa"
      },
      {
        "otazka": "Jak se jmenuje sestra Rosse a žena Chandlera?",
        "odpoved": "Monica"
      },
      {
        "otazka": "Ve kterém městě přátelé žijí?",
        "odpoved": "New York"
      },
      {
        "otazka": "Jaké zvíře byl Rossův Marcel?",
        "odpoved": "Opice"
      },
      {
        "otazka": "Jak se jmenuje zpěvačka a masérka z party přátel?",
        "odpoved": "Phoebe"
      },
      {
        "otazka": "Jak se jmenuje žena, která v prvním díle utekla ze svatby?",
        "odpoved": "Rachel"
      },
      {
        "otazka": "Jak se anglicky jmenuje známá píseň Phoebe o zapáchající kočce?",
        "odpoved": "Smelly Cat"
      },
      {
        "otazka": "Jaké je příjmení Joeyho?",
        "odpoved": "Tribbiani"
      },
      {
        "otazka": "Jaký japonský pojem Ross používá pro stav úplné ostražitosti?",
        "odpoved": "Unagi"
      },
      {
        "otazka": "Ve kterém městě se Ross a Rachel opilí vzali?",
        "odpoved": "Vegas"
      },
      {
        "otazka": "Jaké povolání má Barry, bývalý snoubenec Rachel, který lidem rovná zuby?",
        "odpoved": "Zubař"
      },
      {
        "otazka": "Co žlutého visí na dveřích bytu Moniky kolem kukátka?",
        "odpoved": "Žlutý rámec"
      },
      {
        "otazka": "Jak se jmenuje žena Franka, bratra Phoebe?",
        "odpoved": "Alice"
      },
      {
        "otazka": "Jak se jmenuje syn Rosse a Carol?",
        "odpoved": "Ben"
      },
      {
        "otazka": "Jak se jmenuje první žena Rosse?",
        "odpoved": "Carol"
      },
      {
        "otazka": "Jak se jmenuje paleontoložka, která chodila s Joeym i Rossem?",
        "odpoved": "Charlie"
      },
      {
        "otazka": "Co adoptovali Monica a Chandler na konci seriálu?",
        "odpoved": "Dvojčata"
      },
      {
        "otazka": "Jak se jmenuje adoptovaná dcera Moniky a Chandlera?",
        "odpoved": "Erica"
      },
      {
        "otazka": "Jakou barvu mají dveře bytu Moniky?",
        "odpoved": "Fialovou"
      },
      {
        "otazka": "Jak se jmenuje vedoucí kavárny Central Perk, který miluje Rachel?",
        "odpoved": "Gunther"
      },
      {
        "otazka": "Jaké je povolání Joeyho?",
        "odpoved": "Herec"
      },
      {
        "otazka": "Jaké je křestní jméno slavné herečky Rosselliniové, kterou Ross potkal v kavárně?",
        "odpoved": "Isabella"
      },
      {
        "otazka": "Jak se jmenuje bývalá přítelkyně Chandlera s výrazným smíchem?",
        "odpoved": "Janice"
      },
      {
        "otazka": "Jaké zvíře chovali Joey a Chandler spolu s kachnou?",
        "odpoved": "Kuře"
      },
      {
        "otazka": "Jaké je příjmení herce Matta, který hrál Joeyho?",
        "odpoved": "LeBlanc"
      },
      {
        "otazka": "Jak se jmenovala Rossova opice?",
        "odpoved": "Marcel"
      },
      {
        "otazka": "Jak se jmenuje matka Chandlera?",
        "odpoved": "Nora"
      },
      {
        "otazka": "Jak zní anglická hláška Janice?",
        "odpoved": "Oh my God"
      },
      {
        "otazka": "Jaké je povolání Rosse?",
        "odpoved": "Paleontolog"
      },
      {
        "otazka": "Jak se jmenuje starší přítel Moniky, který byl oční lékař?",
        "odpoved": "Richard"
      },
      {
        "otazka": "Jak se jmenuje partnerka Carol?",
        "odpoved": "Susan"
      },
      {
        "otazka": "Jak se jmenuje mladý asistent Rachel, se kterým chodila?",
        "odpoved": "Tag"
      },
      {
        "otazka": "Jakou domácí činnost Monica miluje a dělá ji pořád?",
        "odpoved": "Uklízení"
      },
      {
        "otazka": "Co dělá Chandler, když je nervózní?",
        "odpoved": "Vtipkuje"
      },
      {
        "otazka": "Co dělá Phoebe v kavárně s kytarou?",
        "odpoved": "Zpívá"
      },
      {
        "otazka": "Čím byl Barry pro Rachel před jejich plánovanou svatbou?",
        "odpoved": "Ženich"
      },
      {
        "otazka": "Jak se jmenuje jedna ze sester Rachel, kterou hrála Christina Applegate?",
        "odpoved": "Amy"
      },
      {
        "otazka": "Jaké je příjmení Phoebe?",
        "odpoved": "Buffay"
      },
      {
        "otazka": "Jaké je křestní jméno herečky Coxové, která hrála Monicu?",
        "odpoved": "Courteney"
      },
      {
        "otazka": "Jak se jmenuje otec Chandlera?",
        "odpoved": "Charles"
      },
      {
        "otazka": "Jak se jmenuje seriál, ve kterém Joey hrál doktora Drakea Ramoraye?",
        "odpoved": "Days of Our Lives"
      },
      {
        "otazka": "Jak se jmenoval podivný spolubydlící Chandlera po odchodu Joeyho?",
        "odpoved": "Eddie"
      },
      {
        "otazka": "Jaké je křestní jméno herce Prinzeho, který hrál chůvu Sandyho?",
        "odpoved": "Freddie"
      },
      {
        "otazka": "Jaké je rodné příjmení Rachel?",
        "odpoved": "Green"
      },
      {
        "otazka": "Jaký sport hrají newyorští Rangers, kterým Chandler a Joey fandí?",
        "odpoved": "Hokej"
      },
      {
        "otazka": "Jakého původu je Joey z otcovy strany?",
        "odpoved": "Ital"
      },
      {
        "otazka": "Jak se jmenuje otec Moniky a Rosse?",
        "odpoved": "Jack"
      },
      {
        "otazka": "Jak se jmenuje dívka, která chodila nejdřív s Joeym a pak s Chandlerem?",
        "odpoved": "Kathy"
      },
      {
        "otazka": "Ve kterém městě se Ross ženil s Emily?",
        "odpoved": "Londýn"
      },
      {
        "otazka": "Jaké je křestní jméno herce Perryho, který hrál Chandlera?",
        "odpoved": "Matthew"
      },
      {
        "otazka": "Kde se narodila Emma, dcera Rosse a Rachel?",
        "odpoved": "Nemocnice"
      },
      {
        "otazka": "Jaké povolání má Richard, bývalý přítel Moniky?",
        "odpoved": "Oční lékař"
      },
      {
        "otazka": "Jaké je příjmení herce Matthewa, který hrál Chandlera?",
        "odpoved": "Perry"
      },
      {
        "otazka": "Jak se jmenuje bratr Moniky a paleontolog z party přátel?",
        "odpoved": "Ross"
      },
      {
        "otazka": "Jaké je příjmení herce Davida, který hrál Rosse?",
        "odpoved": "Schwimmer"
      },
      {
        "otazka": "Do kterého města Chandler pracovně jezdil a málem se tam přestěhoval?",
        "odpoved": "Tulsa"
      },
      {
        "otazka": "Jak se anglicky přezdívá sousedovi z bytu naproti, který chodí nahý?",
        "odpoved": "Ugly Naked Guy"
      },
      {
        "otazka": "Na který svátek si Ross oblékl kostým pásovce?",
        "odpoved": "Vánoce"
      },
      {
        "otazka": "Co Chandler schovával před Monikou, když ji chtěl požádat o ruku?",
        "odpoved": "Zásnubní prsten"
      },
      {
        "otazka": "Jakou barvu měl taxík, který Phoebe zdědila po babičce?",
        "odpoved": "Žlutou"
      },
      {
        "otazka": "Jaké je křestní jméno herečky Farisové, která hrála Ericu, matku adoptovaných dvojčat?",
        "odpoved": "Anna"
      },
      {
        "otazka": "Jak se jmenuje bývalý snoubenec Rachel?",
        "odpoved": "Barry"
      },
      {
        "otazka": "Jaké je příjmení herečky Courteney, která hrála Monicu?",
        "odpoved": "Cox"
      },
      {
        "otazka": "Jaké je křestní jméno herečky Applegateové, která hrála Amy, sestru Rachel?",
        "odpoved": "Christina"
      },
      {
        "otazka": "Jaké je křestní jméno doktora Ramoraye, kterého hrál Joey v seriálu?",
        "odpoved": "Drake"
      },
      {
        "otazka": "Jak se jmenuje druhá žena Rosse z Londýna?",
        "odpoved": "Emily"
      },
      {
        "otazka": "Jak se anglicky jmenuje stolní fotbal, který měli Joey a Chandler v bytě?",
        "odpoved": "Foosball"
      },
      {
        "otazka": "Jaké je křestní jméno herce Ribisiho, který hrál Franka, bratra Phoebe?",
        "odpoved": "Giovanni"
      },
      {
        "otazka": "Čím je Phoebe vedle masérky, když vystupuje v kavárně?",
        "odpoved": "Hudebnice"
      },
      {
        "otazka": "Jak se jmenuje sestra Rachel, kterou hrála Reese Witherspoon?",
        "odpoved": "Jill"
      },
      {
        "otazka": "Jaké zvíře chovali Joey a Chandler spolu s kuřetem?",
        "odpoved": "Kachna"
      },
      {
        "otazka": "Jaké je povolání Phoebe vedle zpívání?",
        "odpoved": "Masérka"
      },
      {
        "otazka": "Čím byla Rachel v prvním díle, když utekla ze svatby v bílých šatech?",
        "odpoved": "Nevěsta"
      },
      {
        "otazka": "S čím pracuje Rachel v módním průmyslu?",
        "odpoved": "Oblečení"
      },
      {
        "otazka": "Do kterého města měla Rachel na konci seriálu odletět za novou prací?",
        "odpoved": "Paříž"
      },
      {
        "otazka": "Pro kterou módní firmu Rachel pracovala?",
        "odpoved": "Ralph Lauren"
      },
      {
        "otazka": "Jak se jmenuje mužská chůva malé Emmy?",
        "odpoved": "Sandy"
      },
      {
        "otazka": "Jaké vozidlo Phoebe zdědila po své babičce?",
        "odpoved": "Taxík"
      },
      {
        "otazka": "Jak se jmenuje dvojče Phoebe, která pracuje jako servírka?",
        "odpoved": "Ursula"
      },
      {
        "otazka": "Co Monica vaří pro přátele na Díkůvzdání?",
        "odpoved": "Večeře"
      },
      {
        "otazka": "Co zkoumá paleontolog Ross vedle dinosaurů?",
        "odpoved": "Zkameněliny"
      }
    ]
  },
  {
    "tema": "Populární kultura",
    "nazev": "Marvel Avengers",
    "zasobnik": [
      {
        "otazka": "Jak se jmenuje miliardář v létajícím brnění, zakladatel Avengers?",
        "odpoved": "Tony Stark (Iron Man)",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/9/9d/Iron_Man_Infobox.jpg/revision/latest/scale-to-width-down/413?cb=20240802142023"
      },
      {
        "otazka": "Jak se jmenuje supersoldát se štítem z vibrania?",
        "odpoved": "Captain America (Steve Rogers)",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/9/9d/Captain_America_Infobox.jpg/revision/latest/scale-to-width-down/474?cb=20261124063745"
      },
      {
        "otazka": "Kdo je bůh hromu s kladivem Mjolnir?",
        "odpoved": "Thor",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/2/2b/Thor_Infobox.jpg/revision/latest/scale-to-width-down/499?cb=20261223233729"
      },
      {
        "otazka": "Jak se jmenuje Thorovo kladivo?",
        "odpoved": "Mjolnir",
        "obrazek": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Claes_Kurck_Sk%C3%A5ne_hammer_-_HST_DIG55488_original_%28cropped%29.jpg/960px-Claes_Kurck_Sk%C3%A5ne_hammer_-_HST_DIG55488_original_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "otazka": "Kdo je zelený obr, do kterého se mění Bruce Banner?",
        "odpoved": "Hulk",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/2/29/Hulk_Infobox.jpg/revision/latest/scale-to-width-down/460?cb=20260925124237"
      },
      {
        "otazka": "Jak se jmenuje špionka a bojovnice Natasha Romanoffová?",
        "odpoved": "Black Widow",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/3/3f/Black_Widow_Infobox.jpg/revision/latest/scale-to-width-down/432?cb=20261121021129"
      },
      {
        "otazka": "Kdo je lučištník Avengers s přesnou muškou?",
        "odpoved": "Hawkeye (Clint Barton)",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/5/5b/Hawkeye_Infobox.jpg/revision/latest/scale-to-width-down/547?cb=20240222145717"
      },
      {
        "otazka": "Kdo je padouch, který v Avengers sesbíral kameny nekonečna a lusknutím vymazal polovinu života?",
        "odpoved": "Thanos",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/2/27/Thanos_Infobox.png/revision/latest/scale-to-width-down/473?cb=20250119155740"
      },
      {
        "otazka": "Kolik kamenů nekonečna existuje?",
        "odpoved": "Šest",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/1/1d/Infinity_Stones_VFX.png/revision/latest/scale-to-width-down/640?cb=20190427010810"
      },
      {
        "otazka": "Jak se jmenuje rukavice, do které se kameny nekonečna zasazují?",
        "odpoved": "Rukavice nekonečna (Infinity Gauntlet)",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/0/00/InfinityGauntletProfilePicture.jpg/revision/latest/scale-to-width-down/542?cb=20210816221827"
      },
      {
        "otazka": "Který kámen nekonečna je v Lokiho žezlu a ve Visionově čele?",
        "odpoved": "Kámen mysli",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/1/1d/Infinity_Stones_VFX.png/revision/latest/scale-to-width-down/640?cb=20190427010810"
      },
      {
        "otazka": "Který kámen nekonečna ovládá čas a střeží ho Doctor Strange?",
        "odpoved": "Kámen času",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/1/1d/Infinity_Stones_VFX.png/revision/latest/scale-to-width-down/640?cb=20190427010810"
      },
      {
        "otazka": "Který kámen nekonečna ovládá prostor a byl v Tesseractu?",
        "odpoved": "Kámen prostoru",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/1/1d/Infinity_Stones_VFX.png/revision/latest/scale-to-width-down/640?cb=20190427010810"
      },
      {
        "otazka": "Který kámen nekonečna ovládá duše a hlídá ho Red Skull?",
        "odpoved": "Kámen duše",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/1/1d/Infinity_Stones_VFX.png/revision/latest/scale-to-width-down/640?cb=20190427010810"
      },
      {
        "otazka": "Který kámen nekonečna ovládá sílu a byl v Orbovi?",
        "odpoved": "Kámen síly",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/1/1d/Infinity_Stones_VFX.png/revision/latest/scale-to-width-down/640?cb=20190427010810"
      },
      {
        "otazka": "Který kámen nekonečna ovládá realitu a byl v Aetheru?",
        "odpoved": "Kámen reality",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/1/1d/Infinity_Stones_VFX.png/revision/latest/scale-to-width-down/640?cb=20190427010810"
      },
      {
        "otazka": "Kdo zabil Thanose podruhé, když už neměl kameny?",
        "odpoved": "Thor (usekl mu hlavu)",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/2/2b/Thor_Infobox.jpg/revision/latest/scale-to-width-down/499?cb=20261223233729"
      },
      {
        "otazka": "Kdo v Endgame luskl prsty a obětoval se, aby porazil Thanose?",
        "odpoved": "Tony Stark (Iron Man)",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/9/9d/Iron_Man_Infobox.jpg/revision/latest/scale-to-width-down/413?cb=20240802142023"
      },
      {
        "otazka": "Kdo se obětoval na Vormiru, aby Hawkeye získal kámen duše?",
        "odpoved": "Black Widow (Natasha Romanoffová)",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/3/3f/Black_Widow_Infobox.jpg/revision/latest/scale-to-width-down/432?cb=20261121021129"
      },
      {
        "otazka": "Kdo zabil Lokioho v Infinity War?",
        "odpoved": "Thanos",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/2/27/Thanos_Infobox.png/revision/latest/scale-to-width-down/473?cb=20250119155740"
      },
      {
        "otazka": "Kdo zabil Visiona v Infinity War?",
        "odpoved": "Thanos (vytrhl mu kámen mysli)",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/2/27/Thanos_Infobox.png/revision/latest/scale-to-width-down/473?cb=20250119155740"
      },
      {
        "otazka": "Kdo zabil Gamoru v Infinity War?",
        "odpoved": "Thanos (obětoval ji pro kámen duše)",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/2/27/Thanos_Infobox.png/revision/latest/scale-to-width-down/473?cb=20250119155740"
      },
      {
        "otazka": "Kdo je Thorův adoptivní bratr a bůh lsti?",
        "odpoved": "Loki",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/b/b5/Loki_Infobox.png/revision/latest/scale-to-width-down/479?cb=20250203204518"
      },
      {
        "otazka": "Jak se jmenuje král Wakandy v obleku z vibrania?",
        "odpoved": "Black Panther (T'Challa)",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/9/93/Black_Panther_Infobox.jpg/revision/latest/scale-to-width-down/433?cb=20261125114659"
      },
      {
        "otazka": "Z jakého kovu je štít Kapitána Ameriky a oblek Black Panthera?",
        "odpoved": "Vibranium",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/1/17/Vibranium_in_Hand.jpg/revision/latest/scale-to-width-down/618?cb=20181227051528"
      },
      {
        "otazka": "Jak se jmenuje země Black Panthera?",
        "odpoved": "Wakanda",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/5/56/Map_of_Wakanda.png/revision/latest/scale-to-width-down/640?cb=20211017005219"
      },
      {
        "otazka": "Kdo je čaroděj, který chrání Zemi před magickými hrozbami a nosí Oko Agamotto?",
        "odpoved": "Doctor Strange",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/b/b2/Doctor_Strange_MoM_Profile.jpeg/revision/latest/scale-to-width-down/502?cb=20231021153337"
      },
      {
        "otazka": "Jak se jmenuje artefakt Doctora Strange s kamenem času?",
        "odpoved": "Oko Agamotto",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/f/f7/Closed_Eye_of_Agamotto.png/revision/latest?cb=20160411165907"
      },
      {
        "otazka": "Kdo je pavoučí hrdina, kterého kousl radioaktivní pavouk?",
        "odpoved": "Spider-Man (Peter Parker)",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/4/41/Spider-Man_Infobox.jpg/revision/latest/scale-to-width-down/480?cb=20261016004855"
      },
      {
        "otazka": "Jak se jmenuje umělá inteligence Tonyho Starka, ze které vznikl Vision?",
        "odpoved": "J.A.R.V.I.S.",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/b/bf/JARVIS.png/revision/latest/scale-to-width-down/616?cb=20230923172229"
      },
      {
        "otazka": "Kdo je android s kamenem mysli v čele, milý Wandy?",
        "odpoved": "Vision",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/6/6e/Vision_Infobox.jpg/revision/latest/scale-to-width-down/429?cb=20261114045025"
      },
      {
        "otazka": "Jak se jmenuje čarodějka s červenou magií, sestra Quicksilvera?",
        "odpoved": "Wanda Maximoffová (Scarlet Witch)",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/6/60/Scarlet_Witch_Infobox.jpg/revision/latest/scale-to-width-down/501?cb=20250203231704"
      },
      {
        "otazka": "Kdo je rychlý hrdina, bratr Wandy, který zemřel v Age of Ultron?",
        "odpoved": "Quicksilver (Pietro Maximoff)",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/1/1e/Quicksilver_Infobox.jpg/revision/latest/scale-to-width-down/515?cb=20241211144208"
      },
      {
        "otazka": "Kdo zabil Quicksilvera v Age of Ultron?",
        "odpoved": "Ultron (jeho roboti ho zastřelili, když chránil Hawkeye a dítě)",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/6/6a/Ultron_Infobox.jpg/revision/latest/scale-to-width-down/426?cb=20261116120014"
      },
      {
        "otazka": "Kdo je robotický padouch, kterého vytvořil Tony Stark a chtěl vyhladit lidstvo?",
        "odpoved": "Ultron",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/6/6a/Ultron_Infobox.jpg/revision/latest/scale-to-width-down/426?cb=20261116120014"
      },
      {
        "otazka": "Jak se jmenuje organizace, kterou vedl Nick Fury?",
        "odpoved": "S.H.I.E.L.D.",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/9/9b/S.H.I.E.L.D._logo_NEW.png/revision/latest/scale-to-width-down/640?cb=20190422151215"
      },
      {
        "otazka": "Kdo je jednooký ředitel S.H.I.E.L.D.u, který dal Avengers dohromady?",
        "odpoved": "Nick Fury",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/a/a3/Nick_Fury_Infobox.png/revision/latest/scale-to-width-down/503?cb=20240802141551"
      },
      {
        "otazka": "Jak se jmenuje tajná nacistická organizace, nepřítel Kapitána Ameriky?",
        "odpoved": "Hydra"
      },
      {
        "otazka": "Kdo je padouch s červenou lebkou, první nepřítel Kapitána Ameriky?",
        "odpoved": "Red Skull",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/6/6d/Red_Skull_Infobox.png/revision/latest/scale-to-width-down/441?cb=20190808103105"
      },
      {
        "otazka": "Kdo je Zimní voják, nejlepší přítel Steva Rogerse?",
        "odpoved": "Bucky Barnes"
      },
      {
        "otazka": "Jak se jmenuje létající loď S.H.I.E.L.D.u?",
        "odpoved": "Helicarrier",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/1/16/Helicarrier_%282020%29.png/revision/latest/scale-to-width-down/640?cb=20200814154555"
      },
      {
        "otazka": "Kdo je kapitánka s obrovskou silou, která umí létat a svítit energií?",
        "odpoved": "Captain Marvel (Carol Danversová)",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/3/3d/Captain_Marvel_Profile.png/revision/latest/scale-to-width-down/539?cb=20240120054800"
      },
      {
        "otazka": "Kdo je stromový hrdina ze Strážců galaxie, který říká jen své jméno?",
        "odpoved": "Groot",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/5/57/Groot_Infobox.png/revision/latest/scale-to-width-down/458?cb=20260126002142"
      },
      {
        "otazka": "Jak se jmenuje mývalí vynálezce ze Strážců galaxie?",
        "odpoved": "Rocket"
      },
      {
        "otazka": "Kdo je vůdce Strážců galaxie, poloviční člověk s walkmanem?",
        "odpoved": "Star-Lord (Peter Quill)",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/6/6c/Star-Lord_Infobox.jpg/revision/latest/scale-to-width-down/491?cb=20241126002144"
      },
      {
        "otazka": "Jak se jmenuje zelená bojovnice, adoptivní dcera Thanose?",
        "odpoved": "Gamora",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/7/70/Gamora_Infobox.jpg/revision/latest/scale-to-width-down/466?cb=20231024023800"
      },
      {
        "otazka": "Kdo je sestra Gamory s robotickými částmi těla?",
        "odpoved": "Nebula",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/4/4e/Nebula_Infobox.jpg/revision/latest?cb=20240802144159"
      },
      {
        "otazka": "Kdo je ničitel, který chtěl zničit Xandar kamenem síly?",
        "odpoved": "Ronan"
      },
      {
        "otazka": "Jak se jmenuje Thorova sestra, bohyně smrti, která zničila Mjolnir?",
        "odpoved": "Hela",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/a/ae/Hela_Infobox.png/revision/latest/scale-to-width-down/434?cb=20231021034457"
      },
      {
        "otazka": "Kdo zničil Thorovo kladivo Mjolnir?",
        "odpoved": "Hela",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/a/ae/Hela_Infobox.png/revision/latest/scale-to-width-down/434?cb=20231021034457"
      },
      {
        "otazka": "Jak se jmenuje Thorova nová sekera z Endgame a Infinity War?",
        "odpoved": "Stormbreaker",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/f/f8/Stormbreaker_png.png/revision/latest?cb=20220716224110"
      },
      {
        "otazka": "Kdo je otec Thora a krále Asgardu?",
        "odpoved": "Odin",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/0/02/Odin_Infobox.png/revision/latest/scale-to-width-down/506?cb=20250203212940"
      },
      {
        "otazka": "Jak se jmenuje říše, odkud pochází Thor?",
        "odpoved": "Asgard",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/2/26/AsgardFull.jpg/revision/latest/scale-to-width-down/640?cb=20220709021326"
      },
      {
        "otazka": "Kdo je strážce duhového mostu Bifröstu?",
        "odpoved": "Heimdall",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/e/ea/Heimdall_Infobox.jpg/revision/latest/scale-to-width-down/415?cb=20250203022212"
      },
      {
        "otazka": "Jak se jmenuje duhový most mezi světy?",
        "odpoved": "Bifröst",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/2/2c/Bifrost_Bridge_%28Thor_Ragnarok%29.png/revision/latest/scale-to-width-down/640?cb=20180420135901"
      },
      {
        "otazka": "Kdo je padouch z Ant-Mana, který ukradl oblek Yellowjacket?",
        "odpoved": "Darren Cross (Yellowjacket)"
      },
      {
        "otazka": "Jak se jmenuje hrdina, který se umí zmenšit na velikost mravence?",
        "odpoved": "Ant-Man (Scott Lang)",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/4/46/Ant-Man_Infobox.png/revision/latest/scale-to-width-down/460?cb=20261223233722"
      },
      {
        "otazka": "Kdo je dcera Hanka Pyma, která se stala Wasp?",
        "odpoved": "Hope van Dyneová",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/2/22/Wasp_Quantumania.jpg/revision/latest/scale-to-width-down/444?cb=20231124223547"
      },
      {
        "otazka": "Jak se jmenují částice, které umožňují zmenšování v Ant-Manovi?",
        "odpoved": "Pymovy částice"
      },
      {
        "otazka": "Kdo je padouch ze Spider-Mana s mechanickými křídly?",
        "odpoved": "Vulture (Adrian Toomes)",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/0/00/Vulture_Infobox.jpg/revision/latest/scale-to-width-down/454?cb=20261107185553"
      },
      {
        "otazka": "Kdo je padouch, který v Civil War poštval Avengers proti sobě?",
        "odpoved": "Zemo"
      },
      {
        "otazka": "Kdo zabil rodiče Tonyho Starka?",
        "odpoved": "Zimní voják (Bucky Barnes, ovládaný Hydrou)"
      },
      {
        "otazka": "Jak se jmenuje dohoda, kvůli které se Avengers rozdělili v Civil War?",
        "odpoved": "Sokovijské dohody",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/2/2b/Captain_America_Civil_War_26.png/revision/latest/scale-to-width-down/640?cb=20160310185913"
      },
      {
        "otazka": "Kdo je královna Wakandy a matka T'Chally?",
        "odpoved": "Ramonda",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/1/1a/Ramonda_Infobox.png/revision/latest/scale-to-width-down/516?cb=20231021151049"
      },
      {
        "otazka": "Jak se jmenuje sestřička T'Chally, geniální vynálezkyně?",
        "odpoved": "Shuri"
      },
      {
        "otazka": "Kdo je padouch Black Panthera, bratranec T'Chally?",
        "odpoved": "Killmonger (Erik Stevens)"
      },
      {
        "otazka": "Kdo zabil T'Chakku, otce T'Chally, ve Vídni?",
        "odpoved": "Zemo (nastražil bombu)"
      },
      {
        "otazka": "Jak se jmenuje kov, ze kterého je kostra Wolverina?",
        "odpoved": "Adamantium",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/7/70/Adamantium.png/revision/latest/scale-to-width-down/640?cb=20250608004807"
      },
      {
        "otazka": "Kdo je mutant s drápy a hojivým faktorem?",
        "odpoved": "Wolverine (Logan)",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/7/7c/Wolverine_Infobox.png/revision/latest/scale-to-width-down/545?cb=20260809165635"
      },
      {
        "otazka": "Kdo je vůdce X-Menů na vozíku, který čte myšlenky?",
        "odpoved": "Profesor X (Charles Xavier)"
      },
      {
        "otazka": "Kdo je padouch X-Menů, který ovládá kov?",
        "odpoved": "Magneto",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/4/41/Magneto_Infobox.png/revision/latest/scale-to-width-down/480?cb=20261212073305"
      },
      {
        "otazka": "Jak se jmenuje skupina mutantích hrdinů profesora Xaviera?",
        "odpoved": "X-Men",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/7/75/X-Men_%282028%29_Logo.png/revision/latest/scale-to-width-down/640?cb=20260816025750"
      },
      {
        "otazka": "Kdo je hrdina s gumovým tělem z Fantastické čtyřky?",
        "odpoved": "Mr. Fantastic (Reed Richards)",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/9/9f/Mister_Fantastic_Infobox.png/revision/latest/scale-to-width-down/421?cb=20261123172424"
      },
      {
        "otazka": "Kdo je kamenný hrdina z Fantastické čtyřky?",
        "odpoved": "Thing (Ben Grimm)"
      },
      {
        "otazka": "Kdo je padouch Fantastické čtyřky v kovové masce?",
        "odpoved": "Doctor Doom",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/0/07/Doctor_Doom_Infobox.png/revision/latest?cb=20261229172251"
      },
      {
        "otazka": "Jak se jmenuje upírský lovec upírů s mečem?",
        "odpoved": "Blade"
      },
      {
        "otazka": "Kdo je slepý právník, který v noci bojuje jako Daredevil?",
        "odpoved": "Matt Murdock",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/d/d7/Daredevil_Infobox.jpg/revision/latest/scale-to-width-down/480?cb=20260319203044"
      },
      {
        "otazka": "Jak se jmenuje město, kde žijí Avengers a Spider-Man?",
        "odpoved": "New York",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/0/0b/New_York_City_%282028%29.png/revision/latest/scale-to-width-down/640?cb=20261010153729"
      },
      {
        "otazka": "Jak se jmenuje věž, která byla sídlem Avengers v New Yorku?",
        "odpoved": "Avengers Tower (dříve Stark Tower)",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/0/09/Avengers_Tower_AoU_cropped.png/revision/latest/scale-to-width-down/452?cb=20201020101647"
      },
      {
        "otazka": "Kdo je umělá inteligence, která nahradila J.A.R.V.I.S.e v brnění Iron Mana?",
        "odpoved": "F.R.I.D.A.Y.",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/6/68/FRIDAY_Infobox.png/revision/latest/scale-to-width-down/613?cb=20230923172011"
      },
      {
        "otazka": "Jak se jmenuje Tonyho manželka a ředitelka Stark Industries?",
        "odpoved": "Pepper Pottsová",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/d/d4/Rescue_Infobox.png/revision/latest/scale-to-width-down/367?cb=20231025192612"
      },
      {
        "otazka": "Kdo je nejlepší přítel Tonyho Starka v brnění War Machine?",
        "odpoved": "James Rhodes (Rhodey)",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/1/1d/War_Machine_Infobox.jpg/revision/latest/scale-to-width-down/447?cb=20231025163822"
      },
      {
        "otazka": "Jak se jmenuje oblek, ve kterém létá James Rhodes?",
        "odpoved": "War Machine",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/1/1d/War_Machine_Infobox.jpg/revision/latest/scale-to-width-down/447?cb=20231025163822"
      },
      {
        "otazka": "Kdo je padouch Iron Mana s elektrickými biči?",
        "odpoved": "Whiplash (Ivan Vanko)",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/c/cb/Whiplash_Profile.png/revision/latest/scale-to-width-down/521?cb=20240227160708"
      },
      {
        "otazka": "Kdo je padouch Iron Mana, který si říkal Mandarin, ale byl to herec?",
        "odpoved": "Trevor Slattery"
      },
      {
        "otazka": "Jak se jmenuje organizace deseti prstenů?",
        "odpoved": "Ten Rings",
        "obrazek": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Ten_Rings_Chinese_Logo.webp/960px-Ten_Rings_Chinese_Logo.webp?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      },
      {
        "otazka": "Kdo je hrdina s deseti kouzelnými prsteny na pažích?",
        "odpoved": "Shang-Chi",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/a/ad/Shang-Chi_Infobox.jpg/revision/latest/scale-to-width-down/480?cb=20261202114804"
      },
      {
        "otazka": "Kdo je otec Shang-Chiho a vůdce Ten Rings?",
        "odpoved": "Wenwu"
      },
      {
        "otazka": "Jak se jmenuje věčná bojovnice, která umí měnit hmotu?",
        "odpoved": "Sersi",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/c/cc/Sersi_Character_Poster.jpg/revision/latest/scale-to-width-down/493?cb=20260218025919"
      },
      {
        "otazka": "Kdo jsou nesmrtelní hrdinové, které na Zemi poslali Celestiálové?",
        "odpoved": "Eternals (Věční)",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/2/2f/Eternals_profile_pic.png/revision/latest/scale-to-width-down/640?cb=20210910175009"
      },
      {
        "otazka": "Jak se jmenuje obří bytost, která stvořila Eternals a Devianty?",
        "odpoved": "Celestiál (Arishem)",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/c/cf/The_Eternals_-_Concept_Art1.jpg/revision/latest/scale-to-width-down/640?cb=20210501202747"
      },
      {
        "otazka": "Kdo je bohyně lásky a války, Thorova bývalá přítelkyně s Mjolnirem?",
        "odpoved": "Jane Fosterová (Mighty Thor)"
      },
      {
        "otazka": "Kdo je padouch, který zabíjel bohy a unesl děti z Nového Asgardu?",
        "odpoved": "Gorr, řezník bohů",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/7/71/Gorr_Infobox.png/revision/latest/scale-to-width-down/489?cb=20231021012723"
      },
      {
        "otazka": "Jak se jmenuje Thorova adoptivní dcera z Love and Thunder?",
        "odpoved": "Love",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/a/ab/LoveTLAT.png/revision/latest/scale-to-width-down/529?cb=20220909151103"
      },
      {
        "otazka": "Kdo je nový Captain America po Stevu Rogersovi?",
        "odpoved": "Sam Wilson (dříve Falcon)",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/9/9d/Captain_America_Infobox.jpg/revision/latest/scale-to-width-down/474?cb=20261124063745"
      },
      {
        "otazka": "Jak se jmenuje Samův létající oblek s křídly?",
        "odpoved": "Falcon",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/3/3d/Falcon_Infobox.png/revision/latest/scale-to-width-down/485?cb=20261128121238"
      },
      {
        "otazka": "Kdo je americký agent, který se stal padouchem U.S. Agent?",
        "odpoved": "John Walker",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/b/ba/U.S._Agent_Infobox.png/revision/latest/scale-to-width-down/432?cb=20261128114617"
      },
      {
        "otazka": "Jak se jmenuje dcera Steva Rogerse? Chyták: žádnou nemá, kdo je jeho životní láska z války?",
        "odpoved": "Peggy Carterová",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/6/6b/Peggy_Carter_Infobox.png/revision/latest/scale-to-width-down/558?cb=20250209154948"
      },
      {
        "otazka": "Kdo je neteř Peggy Carterové a agentka S.H.I.E.L.D.u?",
        "odpoved": "Sharon Carterová"
      },
      {
        "otazka": "Jak se jmenuje kocour Captain Marvel, který je ve skutečnosti Flerken?",
        "odpoved": "Goose",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/1/1e/Goose_The_Marvels.png/revision/latest/scale-to-width-down/496?cb=20231110014836"
      },
      {
        "otazka": "Kdo je mimozemská rasa měňavců z Captain Marvel?",
        "odpoved": "Skrullové",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/2/2e/Captain_Marvel_EW_03.jpg/revision/latest/scale-to-width-down/640?cb=20180918180931"
      },
      {
        "otazka": "Kdo je vůdce Skrullů, který hledal domov pro svůj lid?",
        "odpoved": "Talos",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/a/a1/Talos_Infobox.png/revision/latest/scale-to-width-down/397?cb=20250204001702"
      },
      {
        "otazka": "Jak se jmenuje planeta, odkud pochází Thanos?",
        "odpoved": "Titan",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/5/54/AW_1_Trailer_pic.png/revision/latest/scale-to-width-down/640?cb=20220205173457"
      },
      {
        "otazka": "Kdo je Thanosův adoptivní syn s telekinetickými schopnostmi?",
        "odpoved": "Ebony Maw",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/6/67/Ebony_Maw_Infobox.jpg/revision/latest/scale-to-width-down/423?cb=20210525202154"
      },
      {
        "otazka": "Jak se jmenuje Thanosova černá armáda oblud?",
        "odpoved": "Outriders",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/1/1e/OutridersChargingForward.jpg/revision/latest/scale-to-width-down/640?cb=20190503120755"
      },
      {
        "otazka": "Kdo zabil Ebonyho Mawa v Infinity War?",
        "odpoved": "Iron Man a Spider-Man (vyhodili ho do vesmíru)",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/6/67/Ebony_Maw_Infobox.jpg/revision/latest/scale-to-width-down/423?cb=20210525202154"
      },
      {
        "otazka": "Kdo usekl Thanosovi ruku s rukavicí v Endgame?",
        "odpoved": "Thor",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/2/2b/Thor_Infobox.jpg/revision/latest/scale-to-width-down/499?cb=20261223233729"
      },
      {
        "otazka": "Jak se jmenuje kouzelný plášť Doctora Strange, který si ho sám vybral?",
        "odpoved": "Plášť levitace",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/4/49/Cloak_of_Levitation_Featurette_2.png/revision/latest/scale-to-width-down/372?cb=20161102204349"
      },
      {
        "otazka": "Kdo je učitelka Doctora Strange, Nejvyšší čarodějka?",
        "odpoved": "Ancient One",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/d/dc/Ancient_One.png/revision/latest/scale-to-width-down/607?cb=20231020202432"
      },
      {
        "otazka": "Kdo je padouch Doctora Strange, který chtěl věčný život od Dormammu?",
        "odpoved": "Kaecilius",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/f/f2/Kaecilius.png/revision/latest/scale-to-width-down/463?cb=20250211065758"
      },
      {
        "otazka": "Jak se jmenuje temná bytost z temné dimenze, se kterou Strange vyjednával?",
        "odpoved": "Dormammu",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/8/80/Dormammu.png/revision/latest/scale-to-width-down/617?cb=20170213194515"
      },
      {
        "otazka": "Kdo je kamarád Doctora Strange, který se stal padouchem Mordo?",
        "odpoved": "Karl Mordo",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/9/98/Karl_Mordo.png/revision/latest/scale-to-width-down/604?cb=20231020202643"
      },
      {
        "otazka": "Jak se jmenuje čarodějka, která v Multiverse of Madness honila Americu Chavezovou?",
        "odpoved": "Wanda Maximoffová (Scarlet Witch)",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/6/60/Scarlet_Witch_Infobox.jpg/revision/latest/scale-to-width-down/501?cb=20250203231704"
      },
      {
        "otazka": "Kdo je dívka, která umí cestovat mezi vesmíry a má hvězdné portály?",
        "odpoved": "America Chavezová",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/a/a8/America_Chavez.png/revision/latest/scale-to-width-down/500?cb=20231021153752"
      },
      {
        "otazka": "Jak se jmenuje kniha temné magie, ze které četla Wanda?",
        "odpoved": "Darkhold",
        "obrazek": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/4/48/Darkhold_Marvel_Studios.jpg/revision/latest/scale-to-width-down/640?cb=20240926192736"
      }
    ]
  },
  {
    "tema": "Videohry",
    "nazev": "Klasické videohry",
    "otazky": {
      "T": {
        "otazka": "Poznej hru ze screenshotu. Nápověda: padající dílky skládáš do řad.",
        "odpoved": "Tetris",
        "obrazek": "https://commons.wikimedia.org/wiki/Special:FilePath/Gtetrinet.png?width=640"
      },
      "P": {
        "otazka": "Poznej hru ze screenshotu. Nápověda: dvě pálky a míček, jako stolní tenis.",
        "odpoved": "Pong",
        "obrazek": "https://commons.wikimedia.org/wiki/Special:FilePath/Pong.svg?width=640"
      },
      "M": {
        "otazka": "Poznej hru ze screenshotu. Nápověda: instalatér skáče po cihlách a zachraňuje princeznu.",
        "odpoved": "Super Mario Bros.",
        "obrazek": "https://en.wikipedia.org/wiki/Special:FilePath/NES_Super_Mario_Bros.png?width=640"
      },
      "A": {
        "otazka": "Ve které hře střílíš na vesmírné vetřelce, kteří se blíží v řadách?",
        "odpoved": "Space Invaders"
      },
      "B": {
        "otazka": "Jak se jmenuje hra, kde žába přeskakuje silnici a řeku?",
        "odpoved": "Frogger"
      },
      "C": {
        "otazka": "Jak se jmenuje střílečka, kde bráníš Zemi před raketami padajícími na města?",
        "odpoved": "Missile Command"
      },
      "D": {
        "otazka": "Ve které hře opice hází sudy po stavebních lešeních?",
        "odpoved": "Donkey Kong"
      },
      "E": {
        "otazka": "Jak se jmenuje textová adventura z roku 1976 o jeskyni?",
        "odpoved": "Adventure (Colossal Cave Adventure)"
      },
      "F": {
        "otazka": "Jak se jmenuje závodní hra z roku 1982 s pohledem shora?",
        "odpoved": "Pole Position"
      },
      "G": {
        "otazka": "Ve které hře jí žlutý hrdina tečky v bludišti a utíká duchům?",
        "odpoved": "Pac-Man"
      },
      "H": {
        "otazka": "Jak se jmenuje hra, kde had roste po snědení jídla?",
        "odpoved": "Had (Snake)"
      },
      "CH": {
        "otazka": "Jak se jmenuje šachová hra z roku 1980 pro Atari?",
        "odpoved": "Chess (Video Chess)"
      },
      "I": {
        "otazka": "Která hra z roku 1978 má vetřelce v názvu anglicky Invaders?",
        "odpoved": "Space Invaders"
      },
      "J": {
        "otazka": "Jak se jmenuje plošinovka, kde rytíř létá na pštrosovi?",
        "odpoved": "Joust"
      },
      "K": {
        "otazka": "Jak se jmenuje hra, kde kopeš tunely a nafukuješ nepřátele?",
        "odpoved": "Dig Dug"
      },
      "L": {
        "otazka": "Ve které hře přistáváš s lunárním modulem na Měsíci?",
        "odpoved": "Lunar Lander"
      },
      "N": {
        "otazka": "Jaká konzole od Nintenda vyšla v roce 1983 v Japonsku jako Famicom?",
        "odpoved": "NES (Nintendo Entertainment System)"
      },
      "O": {
        "otazka": "Jak se jmenovala první domácí konzole z roku 1972?",
        "odpoved": "Magnavox Odyssey"
      },
      "Q": {
        "otazka": "Jak se jmenuje hra, kde skáčeš po barevných krychlích a přebarvuješ je?",
        "odpoved": "Q*bert"
      },
      "R": {
        "otazka": "Ve které hře střílíš na asteroidy z trojúhelníkové lodi?",
        "odpoved": "Asteroids"
      },
      "S": {
        "otazka": "Jak se jmenuje modrý ježek od Segy?",
        "odpoved": "Sonic"
      },
      "U": {
        "otazka": "Jak se jmenuje hra z roku 1992, kde bojují postavy v aréně a padá známá hláška Fatality?",
        "odpoved": "Mortal Kombat"
      },
      "V": {
        "otazka": "Ve které hře ničíš zeď míčkem odráženým od pálky?",
        "odpoved": "Breakout"
      },
      "W": {
        "otazka": "Jak se jmenuje střílečka z roku 1992 odehrávající se v hradě plném nacistů?",
        "odpoved": "Wolfenstein 3D"
      },
      "X": {
        "otazka": "Jak se jmenuje vesmírná střílečka firmy Namco z roku 1979?",
        "odpoved": "Galaxian"
      },
      "Y": {
        "otazka": "Jak se jmenuje zelený dinosaurus, na kterém jezdí Mario?",
        "odpoved": "Yoshi"
      },
      "Z": {
        "otazka": "Jak se jmenuje adventurní série s Linkem a princeznou Zeldou?",
        "odpoved": "The Legend of Zelda"
      },
      "Ž": {
        "otazka": "Jak se jmenuje žlutá postavička, která jí tečky v bludišti?",
        "odpoved": "Pac-Man"
      }
    }
  },
  {
    "tema": "Křesťanství",
    "nazev": "Křesťanství",
    "zasobnik": [
      {
        "otazka": "Jak se jmenuje první muž podle Bible?",
        "odpoved": "Adam"
      },
      {
        "otazka": "V kterém městě se podle evangelií narodil Ježíš?",
        "odpoved": "Betlém"
      },
      {
        "otazka": "Který římský vládce nařídil sčítání lidu v době Ježíšova narození?",
        "odpoved": "Císař Augustus"
      },
      {
        "otazka": "Co Ježíš podle evangelií rozmnožil spolu s rybami pro velký zástup lidí?",
        "odpoved": "Chléb"
      },
      {
        "otazka": "Který mladý pastýř porazil obra Goliáše a později se stal králem?",
        "odpoved": "David"
      },
      {
        "otazka": "Jak se jmenuje první žena podle Bible?",
        "odpoved": "Eva"
      },
      {
        "otazka": "Jak se nazýval vládce starověkého Egypta, od kterého Mojžíš žádal propuštění Izraelitů?",
        "odpoved": "Faraon"
      },
      {
        "otazka": "Jak se jmenoval obr, kterého porazil David?",
        "odpoved": "Goliáš"
      },
      {
        "otazka": "Který král vládl v Judsku v době Ježíšova narození?",
        "odpoved": "Herodes"
      },
      {
        "otazka": "Jak se jmenoval syn Abrahama a Sáry?",
        "odpoved": "Izák"
      },
      {
        "otazka": "Jak se jmenuje ústřední postava Nového zákona, kterou křesťané považují za Syna Božího?",
        "odpoved": "Ježíš"
      },
      {
        "otazka": "Jak se jmenoval syn Adama a Evy, který zabil svého bratra Ábela?",
        "odpoved": "Kain"
      },
      {
        "otazka": "Koho Ježíš podle Janova evangelia vzkřísil z mrtvých v Betanii?",
        "odpoved": "Lazar"
      },
      {
        "otazka": "Kdo vyvedl Izraelity z egyptského otroctví?",
        "odpoved": "Mojžíš"
      },
      {
        "otazka": "Kdo podle Bible postavil archu před potopou?",
        "odpoved": "Noe"
      },
      {
        "otazka": "Na které hoře u Jeruzaléma se Ježíš modlil před svým zatčením?",
        "odpoved": "Olivová hora"
      },
      {
        "otazka": "Který apoštol třikrát zapřel Ježíše, než kohout zakokrhal?",
        "odpoved": "Petr"
      },
      {
        "otazka": "Která biblická žena zůstala věrná své tchyni Noemi a má v Bibli vlastní knihu?",
        "odpoved": "Rút"
      },
      {
        "otazka": "Který biblický hrdina měl obrovskou sílu spojenou se svými vlasy?",
        "odpoved": "Samson"
      },
      {
        "otazka": "Který apoštol nejprve nevěřil, že Ježíš vstal z mrtvých?",
        "odpoved": "Tomáš"
      },
      {
        "otazka": "Jak se nazývají lidé, kteří následovali Ježíše a učili se od něj?",
        "odpoved": "Učedníci"
      },
      {
        "otazka": "Jak se nazývá událost, při které Ježíš třetí den vstal z mrtvých?",
        "odpoved": "Vzkříšení"
      },
      {
        "otazka": "Který celník vylezl na strom, aby viděl Ježíše?",
        "odpoved": "Zacheus"
      },
      {
        "otazka": "Jak se nazývají biblické písně a modlitby, z nichž mnohé jsou připisovány králi Davidovi?",
        "odpoved": "Žalmy"
      },
      {
        "otazka": "Jak se nazývá období před Vánoci, které začíná čtvrtou nedělí před Štědrým dnem?",
        "odpoved": "Advent"
      },
      {
        "otazka": "Která světice má svátek 4. prosince a podle zvyku se v ten den řežou třešňové větvičky?",
        "odpoved": "Barbora"
      },
      {
        "otazka": "Kteří dva věrozvěstové mají v Česku státní svátek 5. července?",
        "odpoved": "Cyril a Metoděj"
      },
      {
        "otazka": "Jak se lidově nazývá 2. listopad, kdy lidé vzpomínají na zemřelé a chodí na hřbitovy?",
        "odpoved": "Dušičky"
      },
      {
        "otazka": "Jak se odborně nazývá svátek Tří králů slavený 6. ledna?",
        "odpoved": "Epifanie"
      },
      {
        "otazka": "Jak se nazývá noc z 30. dubna na 1. května, spojená s pálením ohňů a čarodějnicemi?",
        "odpoved": "Filipojakubská noc"
      },
      {
        "otazka": "Který archanděl má svátek 29. září spolu s Michaelem a Rafaelem?",
        "odpoved": "Gabriel"
      },
      {
        "otazka": "Jak se nazývá svátek 2. února, při kterém se v kostele světí svíčky?",
        "odpoved": "Hromnice"
      },
      {
        "otazka": "Jaké jméno znamenající Bůh s námi je v Bibli spojeno s narozením Ježíše?",
        "odpoved": "Immanuel"
      },
      {
        "otazka": "Který světec má svátek 24. června a křtil lidi v řece Jordánu?",
        "odpoved": "Jan Křtitel"
      },
      {
        "otazka": "Jak se nazývá neděle před Velikonocemi, kdy si Ježíšův vjezd do Jeruzaléma připomínáme s ratolestmi?",
        "odpoved": "Květná neděle"
      },
      {
        "otazka": "Která světice má svátek 13. prosince a podle pranostiky noci upije a dne nepřidá?",
        "odpoved": "Lucie"
      },
      {
        "otazka": "Který světec má svátek 6. prosince a dětem nosí nadílku?",
        "odpoved": "Mikuláš"
      },
      {
        "otazka": "Jak se nazývá svátek, kdy si křesťané připomínají Ježíšův odchod k Otci čtyřicet dní po Velikonocích?",
        "odpoved": "Nanebevstoupení"
      },
      {
        "otazka": "Jaké tenké pečivo se podle vánočního zvyku jí s medem na Štědrý den?",
        "odpoved": "Oplatky"
      },
      {
        "otazka": "Jak se nazývá den, kterým začíná čtyřicetidenní půst před Velikonocemi?",
        "odpoved": "Popeleční středa"
      },
      {
        "otazka": "Jak se nazývají ranní adventní mše se zpěvy, které se konají ještě za tmy?",
        "odpoved": "Roráty"
      },
      {
        "otazka": "Který papež a světec má svátek 31. prosince, v poslední den roku?",
        "odpoved": "Silvestr"
      },
      {
        "otazka": "Kteří mudrci podle tradice přišli poklonit se malému Ježíšovi a mají svátek 6. ledna?",
        "odpoved": "Tři králové"
      },
      {
        "otazka": "Jakou Ježíšovu smrt na kříži si křesťané připomínají na Velký pátek?",
        "odpoved": "Ukřižování"
      },
      {
        "otazka": "Který největší křesťanský svátek připomíná Ježíšovo vzkříšení?",
        "odpoved": "Velikonoce"
      },
      {
        "otazka": "Jak se nazývá čtvrtek před Velikonocemi, kdy si připomínáme Poslední večeři?",
        "odpoved": "Zelený čtvrtek"
      },
      {
        "otazka": "Co se v kostele dělá s adventním věncem na začátku adventu?",
        "odpoved": "Žehnání věnce"
      },
      {
        "otazka": "Která přemyslovská princezna založila v Praze špitál a klášter a byla svatořečena v roce 1989?",
        "odpoved": "Anežka Česká"
      },
      {
        "otazka": "Která světice je patronkou horníků a má svátek 4. prosince?",
        "odpoved": "Barbora"
      },
      {
        "otazka": "Která světice je patronkou hudby a hudebníků?",
        "odpoved": "Cecílie"
      },
      {
        "otazka": "Který světec založil řád dominikánů, kazatelů v bílém oděvu s černým pláštěm?",
        "odpoved": "Dominik"
      },
      {
        "otazka": "Který světec je patronem myslivců a lovců?",
        "odpoved": "Eustach"
      },
      {
        "otazka": "Který světec z Assisi miloval chudobu, přírodu a zvířata?",
        "odpoved": "František z Assisi"
      },
      {
        "otazka": "Který archanděl zvěstoval Panně Marii, že porodí Ježíše?",
        "odpoved": "Gabriel"
      },
      {
        "otazka": "Která světice, manželka slezského knížete, je patronkou Slezska?",
        "odpoved": "Hedvika"
      },
      {
        "otazka": "Který světec založil řád jezuitů?",
        "odpoved": "Ignác z Loyoly"
      },
      {
        "otazka": "Který český světec je zobrazen s pěti hvězdami kolem hlavy a sochu má na Karlově mostě?",
        "odpoved": "Jan Nepomucký"
      },
      {
        "otazka": "Která světice bývá zobrazena s kolem, na kterém měla být umučena?",
        "odpoved": "Kateřina Alexandrijská"
      },
      {
        "otazka": "Která světice byla babičkou knížete Václava a vychovávala ho?",
        "odpoved": "Ludmila"
      },
      {
        "otazka": "Jak se jmenuje matka Ježíše, kterou křesťané ctí jako Pannu Marii?",
        "odpoved": "Maria"
      },
      {
        "otazka": "Který světec založil řád premonstrátů a jeho ostatky jsou na Strahově?",
        "odpoved": "Norbert"
      },
      {
        "otazka": "Který apoštol, bratr Petra, bývá zobrazen s křížem ve tvaru písmene X?",
        "odpoved": "Ondřej"
      },
      {
        "otazka": "Který poustevník a světec založil Sázavský klášter?",
        "odpoved": "Prokop"
      },
      {
        "otazka": "Který archanděl doprovázel mladého Tobiáše a je spojován s uzdravováním?",
        "odpoved": "Rafael"
      },
      {
        "otazka": "Který papež a světec má svátek poslední den v roce, 31. prosince?",
        "odpoved": "Silvestr"
      },
      {
        "otazka": "Která světice, známá jako Matka Tereza, pečovala v Indii o chudé a nemocné?",
        "odpoved": "Tereza z Kalkaty"
      },
      {
        "otazka": "Který papež a světec je patronem vinařů?",
        "odpoved": "Urban"
      },
      {
        "otazka": "Který český kníže a světec je patronem české země a svátek má 28. září?",
        "odpoved": "Václav"
      },
      {
        "otazka": "Který světec a řezenský biskup pomáhal šířit křesťanství v Čechách v 10. století?",
        "odpoved": "Wolfgang"
      },
      {
        "otazka": "Která česká světice z Lemberka léčila nemocné a je patronkou rodin?",
        "odpoved": "Zdislava"
      },
      {
        "otazka": "Která světice je podle tradice matkou tří dcer Víry, Naděje a Lásky?",
        "odpoved": "Žofie"
      },
      {
        "otazka": "Jak se nazývá jeden z dvanácti nejbližších učedníků Ježíše?",
        "odpoved": "Apoštol"
      },
      {
        "otazka": "Jak se nazývá posvátná kniha křesťanů složená ze Starého a Nového zákona?",
        "odpoved": "Bible"
      },
      {
        "otazka": "Jak se nazývá společenství křesťanů spojených stejnou vírou?",
        "odpoved": "Církev"
      },
      {
        "otazka": "Jak se nazývá velký a významný kostel?",
        "odpoved": "Chrám"
      },
      {
        "otazka": "Kdo je třetí osobou Nejsvětější Trojice vedle Otce a Syna?",
        "odpoved": "Duch svatý"
      },
      {
        "otazka": "Jak se nazývá radostná zvěst o Ježíši a také kniha, která o něm vypráví?",
        "odpoved": "Evangelium"
      },
      {
        "otazka": "Jak se nazývá společenství věřících kolem jednoho kostela a jeho kněze?",
        "odpoved": "Farnost"
      },
      {
        "otazka": "Jak se nazývá chvalozpěv začínající slovy Sláva na výsostech Bohu?",
        "odpoved": "Gloria"
      },
      {
        "otazka": "Jak se nazývá jednání, které je proti Božím přikázáním?",
        "odpoved": "Hřích"
      },
      {
        "otazka": "Jak se nazývá posvátný obraz Krista, Marie nebo světců, typický pro východní křesťany?",
        "odpoved": "Ikona"
      },
      {
        "otazka": "Jak se nazývá duchovní, který pomáhá knězi při bohoslužbě a může křtít a oddávat?",
        "odpoved": "Jáhen"
      },
      {
        "otazka": "Kdo slouží mši a uděluje svátosti jako zpověď a pomazání nemocných?",
        "odpoved": "Kněz"
      },
      {
        "otazka": "Jak se nazývá řád a průběh křesťanské bohoslužby?",
        "odpoved": "Liturgie"
      },
      {
        "otazka": "Jak se nazývá hlavní katolická bohoslužba, při které se slaví eucharistie?",
        "odpoved": "Mše"
      },
      {
        "otazka": "Jak se nazývá druhá část Bible, která vypráví o Ježíši a prvních křesťanech?",
        "odpoved": "Nový zákon"
      },
      {
        "otazka": "Jak se nazývá stůl v kostele, na kterém kněz slaví mši?",
        "odpoved": "Oltář"
      },
      {
        "otazka": "Kdo je hlavou katolické církve a sídlí ve Vatikánu?",
        "odpoved": "Papež"
      },
      {
        "otazka": "Jak se nazývá modlitba i šňůrka korálků, na které se počítají modlitby Zdrávas Maria?",
        "odpoved": "Růženec"
      },
      {
        "otazka": "Jak se nazývá posvátný úkon jako křest, biřmování nebo manželství?",
        "odpoved": "Svátost"
      },
      {
        "otazka": "Jak se nazývá učení, že Bůh je jeden ve třech osobách Otce, Syna a Ducha svatého?",
        "odpoved": "Trojice"
      },
      {
        "otazka": "Jak se nazývá Ježíšova smrt na kříži?",
        "odpoved": "Ukřižování"
      },
      {
        "otazka": "Jak se nazývá důvěra v Boha a přesvědčení o tom, co křesťané vyznávají?",
        "odpoved": "Víra"
      },
      {
        "otazka": "Jak se nazývá svátost, při které člověk vyznává knězi své hříchy?",
        "odpoved": "Zpověď"
      },
      {
        "otazka": "Jak se nazývá náboženská píseň nebo modlitba z biblické knihy žalmů?",
        "odpoved": "Žalm"
      },
      {
        "otazka": "Jak se nazývá pražský klášter Na Františku, který založila Anežka Česká?",
        "odpoved": "Anežský klášter"
      },
      {
        "otazka": "V které pražské kapli kázal Jan Hus?",
        "odpoved": "Betlémská kaple"
      },
      {
        "otazka": "Kterým dvěma věrozvěstům je zasvěcen pravoslavný chrám v Resslově ulici v Praze?",
        "odpoved": "Cyril a Metoděj"
      },
      {
        "otazka": "Jak se nazývá katedrála na Pražském hradě?",
        "odpoved": "Chrám svatého Víta"
      },
      {
        "otazka": "Jak se nazývá katedrála v Olomouci zasvěcená patronovi české země?",
        "odpoved": "Dóm svatého Václava"
      },
      {
        "otazka": "Jak se nazývá pražský klášter Na Slovanech založený Karlem IV.?",
        "odpoved": "Emauzy"
      },
      {
        "otazka": "Jak se nazývá dům u kostela, ve kterém bydlí kněz?",
        "odpoved": "Fara"
      },
      {
        "otazka": "V jakém stavebním slohu je postaven chrám svatého Víta v Praze?",
        "odpoved": "Gotika"
      },
      {
        "otazka": "Jak se nazývá chrám Církve československé husitské na pražských Vinohradech?",
        "odpoved": "Husův sbor"
      },
      {
        "otazka": "Kterému světci a zakladateli jezuitů je zasvěcen kostel na Karlově náměstí v Praze?",
        "odpoved": "Ignác z Loyoly"
      },
      {
        "otazka": "Jak se říká sošce malého Ježíše v kostele Panny Marie Vítězné na Malé Straně?",
        "odpoved": "Jezulátko"
      },
      {
        "otazka": "Jak se nazývá barokní kostel na Malostranském náměstí v Praze?",
        "odpoved": "Kostel svatého Mikuláše"
      },
      {
        "otazka": "Jak se nazývá poutní místo na Hradčanech se zvonkohrou a kopií domku Panny Marie?",
        "odpoved": "Loreta"
      },
      {
        "otazka": "Kterému apoštolovi je zasvěcen kostel v pražských Dejvicích, u kterého se koná Matějská pouť?",
        "odpoved": "Matěj"
      },
      {
        "otazka": "Komu je zasvěcen kostel na náměstí Jiřího z Poděbrad v Praze, který navrhl architekt Josip Plečnik?",
        "odpoved": "Nejsvětějšímu Srdci Páně"
      },
      {
        "otazka": "Jak se nazývá klášter, který vede opat, například v pražském Břevnově?",
        "odpoved": "Opatství"
      },
      {
        "otazka": "Kterým dvěma apoštolům je zasvěcena bazilika na Vyšehradě?",
        "odpoved": "Petr a Pavel"
      },
      {
        "otazka": "Jak se nazývá románská rotunda na Vyšehradě?",
        "odpoved": "Rotunda svatého Martina"
      },
      {
        "otazka": "Jak se nazývá premonstrátský klášter s velkou knihovnou na pražském Strahově?",
        "odpoved": "Strahovský klášter"
      },
      {
        "otazka": "Jak se nazývá chrám se dvěma věžemi na Staroměstském náměstí v Praze?",
        "odpoved": "Týnský chrám"
      },
      {
        "otazka": "Jak se nazývá evangelický kostel u Staroměstského náměstí v Praze?",
        "odpoved": "U Salvátora"
      },
      {
        "otazka": "Které poutní místo na Moravě je spojené s Cyrilem a Metodějem a poutí 5. července?",
        "odpoved": "Velehrad"
      },
      {
        "otazka": "Jak se nazývá poutní kostel svatého Jana Nepomuckého u Žďáru nad Sázavou, který navrhl Santini?",
        "odpoved": "Zelená Hora"
      },
      {
        "otazka": "Jak se nazývá premonstrátský klášter u Humpolce na Vysočině?",
        "odpoved": "Želivský klášter"
      }
    ]
  }
];

const ANO_NE = [
  [
    "Je Slunce hvězda?",
    "Ano"
  ],
  [
    "Je Země plochá?",
    "Ne"
  ],
  [
    "Má pavouk osm nohou?",
    "Ano"
  ],
  [
    "Má hmyz osm nohou?",
    "Ne"
  ],
  [
    "Je Praha hlavní město Česka?",
    "Ano"
  ],
  [
    "Je Paříž hlavní město Itálie?",
    "Ne"
  ],
  [
    "Vře voda za běžného tlaku při 100 stupních Celsia?",
    "Ano"
  ],
  [
    "Je žralok savec?",
    "Ne"
  ],
  [
    "Je velryba savec?",
    "Ano"
  ],
  [
    "Má čtverec pět stran?",
    "Ne"
  ],
  [
    "Má trojúhelník tři strany?",
    "Ano"
  ],
  [
    "Je Mars blíže Slunci než Země?",
    "Ne"
  ],
  [
    "Je Měsíc přirozenou družicí Země?",
    "Ano"
  ],
  [
    "Dýchají lidé žábrami?",
    "Ne"
  ],
  [
    "Dýchají ryby žábrami?",
    "Ano"
  ],
  [
    "Je pára pevné skupenství vody?",
    "Ne"
  ],
  [
    "Je led pevné skupenství vody?",
    "Ano"
  ],
  [
    "Je tučňák savec?",
    "Ne"
  ],
  [
    "Má dospělý člověk obvykle 32 zubů?",
    "Ano"
  ],
  [
    "Má pavouk šest nohou?",
    "Ne"
  ],
  [
    "Je Austrálie zároveň kontinent i stát?",
    "Ano"
  ],
  [
    "Je Atlantský oceán nejmenší oceán na Zemi?",
    "Ne"
  ],
  [
    "Obíhá Země kolem Slunce?",
    "Ano"
  ],
  [
    "Svítí Měsíc vlastním světlem?",
    "Ne"
  ],
  [
    "Je zlato chemický prvek?",
    "Ano"
  ],
  [
    "Je železo za pokojové teploty plyn?",
    "Ne"
  ],
  [
    "Má fotbalový tým na hřišti 11 hráčů?",
    "Ano"
  ],
  [
    "Hraje se lední hokej s míčem?",
    "Ne"
  ],
  [
    "Je mrkev kořenová zelenina?",
    "Ano"
  ],
  [
    "Je brambor ovoce?",
    "Ne"
  ],
  [
    "Narodil se Karel IV. ve 14. století?",
    "Ano"
  ],
  [
    "Žil Jan Hus ve 20. století?",
    "Ne"
  ],
  [
    "Je Nil řeka v Africe?",
    "Ano"
  ],
  [
    "Teče Vltava přes Brno?",
    "Ne"
  ],
  [
    "Má kytara obvykle šest strun?",
    "Ano"
  ],
  [
    "Mají housle deset strun?",
    "Ne"
  ],
  [
    "Je kyslík potřebný k hoření?",
    "Ano"
  ],
  [
    "Tvoří kyslík většinu vzduchu?",
    "Ne"
  ],
  [
    "Je Sněžka nejvyšší hora Česka?",
    "Ano"
  ],
  [
    "Je Říp nejvyšší hora Česka?",
    "Ne"
  ],
  [
    "Jsou netopýři savci?",
    "Ano"
  ],
  [
    "Jsou žáby savci?",
    "Ne"
  ],
  [
    "Je diamant tvořen uhlíkem?",
    "Ano"
  ],
  [
    "Je olovo lehčí než hliník?",
    "Ne"
  ],
  [
    "Má přestupný rok 366 dní?",
    "Ano"
  ],
  [
    "Má únor vždy 30 dní?",
    "Ne"
  ],
  [
    "Připomíná tvar Itálie botu?",
    "Ano"
  ],
  [
    "Leží Španělsko v Asii?",
    "Ne"
  ],
  [
    "Umí tučňáci plavat?",
    "Ano"
  ],
  [
    "Umí pštrosi létat?",
    "Ne"
  ]
];
