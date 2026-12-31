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
//  - Když písmeno v sadě chybí, hra ho nechá prázdné.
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
    "tema": "Manga a anime",
    "nazev": "Manga a anime 1",
    "otazky": {
      "A": {
        "otazka": "Trenér, jehož nejlepší kamarád je Pikachu.",
        "odpoved": "Ash Ketchum"
      },
      "B": {
        "otazka": "Vědkyně a kamarádka Gokua z Dragon Ball.",
        "odpoved": "Bulma"
      },
      "C": {
        "otazka": "Záporák z Dragon Ball, který vstřebával jiné bojovníky.",
        "odpoved": "Cell"
      },
      "D": {
        "otazka": "Přezdívka Izukua Midoriyi z My Hero Academia.",
        "odpoved": "Deku"
      },
      "E": {
        "otazka": "Pokémon, který se umí vyvinout do mnoha podob.",
        "odpoved": "Eevee"
      },
      "F": {
        "otazka": "Elfí kouzelnice, která žije mnohem déle než lidé.",
        "odpoved": "Frieren"
      },
      "G": {
        "otazka": "Saiyan, hlavní hrdina Dragon Ball.",
        "odpoved": "Goku"
      },
      "H": {
        "otazka": "Kunoichi z Naruta s očima Byakugan.",
        "odpoved": "Hinata"
      },
      "CH": {
        "otazka": "Mluvící sob a lékař z One Piece.",
        "odpoved": "Chopper"
      },
      "I": {
        "otazka": "Starší bratr Sasukeho z Naruta.",
        "odpoved": "Itachi"
      },
      "J": {
        "otazka": "Pokémon, který zpěvem uspává ostatní.",
        "odpoved": "Jigglypuff"
      },
      "K": {
        "otazka": "Učitel Naruta s maskou a Sharinganem.",
        "odpoved": "Kakashi"
      },
      "L": {
        "otazka": "Gumový kapitán pirátů Slamáků.",
        "odpoved": "Luffy"
      },
      "M": {
        "otazka": "Trenérka vodních Pokémonů, kamarádka Ashe.",
        "odpoved": "Misty"
      },
      "N": {
        "otazka": "Ninja, který se chce stát Hokagem.",
        "odpoved": "Naruto"
      },
      "O": {
        "otazka": "Série o pirátech hledajících velký poklad.",
        "odpoved": "One Piece"
      },
      "P": {
        "otazka": "Žlutý elektrický Pokémon Ashe.",
        "odpoved": "Pikachu"
      },
      "Q": {
        "otazka": "Anglicky se superschopnost v My Hero Academia řekne…",
        "odpoved": "Quirk"
      },
      "R": {
        "otazka": "Pilíř plamene z Demon Slayer.",
        "odpoved": "Rengoku"
      },
      "S": {
        "otazka": "Kamarád a rival Naruta z klanu Uchiha.",
        "odpoved": "Sasuke"
      },
      "T": {
        "otazka": "Hlavní hrdina Demon Slayer s kostkovaným pláštěm.",
        "odpoved": "Tanjiro"
      },
      "U": {
        "otazka": "Dlouhonosý střelec pirátů Slamáků.",
        "odpoved": "Usopp"
      },
      "V": {
        "otazka": "Hrdý princ Saiyanů z Dragon Ball.",
        "odpoved": "Vegeta"
      },
      "W": {
        "otazka": "Země samurajů v One Piece.",
        "odpoved": "Wano"
      },
      "X": {
        "otazka": "Legendární jelení Pokémon života.",
        "odpoved": "Xerneas"
      },
      "Y": {
        "otazka": "Chlapec, který hraje karetní souboje v Yu-Gi-Oh!.",
        "odpoved": "Yugi"
      },
      "Z": {
        "otazka": "Šermíř se třemi meči z One Piece.",
        "odpoved": "Zoro"
      }
    }
  },
  {
    "tema": "Manga a anime",
    "nazev": "Manga a anime 2",
    "otazky": {
      "A": {
        "otazka": "Holčička ze Spy x Family, která čte myšlenky.",
        "odpoved": "Anya Forger"
      },
      "B": {
        "otazka": "Chovatel Pokémonů, který cestoval s Ashem.",
        "odpoved": "Brock"
      },
      "C": {
        "otazka": "Detektiv v těle malého chlapce.",
        "odpoved": "Conan"
      },
      "D": {
        "otazka": "Robotická kočka s kapsou plnou vynálezů.",
        "odpoved": "Doraemon"
      },
      "E": {
        "otazka": "Kouzelnice z Fairy Tail, která mění brnění.",
        "odpoved": "Erza"
      },
      "F": {
        "otazka": "Cyborg a loďař z posádky Slamáků.",
        "odpoved": "Franky"
      },
      "G": {
        "otazka": "Starší syn Gokua.",
        "odpoved": "Gohan"
      },
      "H": {
        "otazka": "Kouzelník z pohyblivého zámku studia Ghibli.",
        "odpoved": "Howl"
      },
      "CH": {
        "otazka": "Holčička z filmu Cesta do fantazie.",
        "odpoved": "Chihiro"
      },
      "I": {
        "otazka": "Bojovník s kančí hlavou z Demon Slayer.",
        "odpoved": "Inosuke"
      },
      "J": {
        "otazka": "Žabí mudrc a učitel Naruta.",
        "odpoved": "Jiraiya"
      },
      "K": {
        "otazka": "Mladá čarodějka, která doručuje balíčky.",
        "odpoved": "Kiki"
      },
      "L": {
        "otazka": "Nebeská kouzelnice z Fairy Tail.",
        "odpoved": "Lucy"
      },
      "M": {
        "otazka": "Uměle vytvořený silný Pokémon.",
        "odpoved": "Mewtwo"
      },
      "N": {
        "otazka": "Navigátorka pirátů Slamáků.",
        "odpoved": "Nami"
      },
      "O": {
        "otazka": "Hrdinka z My Hero Academia, která ruší gravitaci.",
        "odpoved": "Ochaco"
      },
      "P": {
        "otazka": "Rybí holčička z filmu studia Ghibli.",
        "odpoved": "Ponyo"
      },
      "R": {
        "otazka": "Archeoložka Nico z One Piece má příjmení…",
        "odpoved": "Robin"
      },
      "S": {
        "otazka": "Kunoichi s růžovými vlasy a lékařskou silou.",
        "odpoved": "Sakura"
      },
      "T": {
        "otazka": "Velký lesní duch ze studia Ghibli.",
        "odpoved": "Totoro"
      },
      "U": {
        "otazka": "Temná evoluce Pokémona Eevee.",
        "odpoved": "Umbreon"
      },
      "V": {
        "otazka": "Vodní evoluce Pokémona Eevee.",
        "odpoved": "Vaporeon"
      },
      "W": {
        "otazka": "Pokémon, který odráží útoky zpátky.",
        "odpoved": "Wobbuffet"
      },
      "Y": {
        "otazka": "Hlavní hrdina Jujutsu Kaisen.",
        "odpoved": "Yuji"
      },
      "Z": {
        "otazka": "Strašpytel a bleskový šermíř z Demon Slayer.",
        "odpoved": "Zenitsu"
      }
    }
  },
  {
    "tema": "Manga a anime",
    "nazev": "Manga a anime 3",
    "otazky": {
      "A": {
        "otazka": "Usměvavý hrdina a učitel z My Hero Academia.",
        "odpoved": "All Might"
      },
      "B": {
        "otazka": "Syn Naruta a Hinaty.",
        "odpoved": "Boruto"
      },
      "C": {
        "otazka": "Ohnivý démon z Howlova pohyblivého zámku.",
        "odpoved": "Calcifer"
      },
      "D": {
        "otazka": "Série o Gokuovi a dračích koulích.",
        "odpoved": "Dragon Ball"
      },
      "E": {
        "otazka": "Blonďatý alchymista z Fullmetal Alchemist.",
        "odpoved": "Edward Elric"
      },
      "F": {
        "otazka": "Žabí hrdinka Tsuyu má přezdívku…",
        "odpoved": "Froppy"
      },
      "G": {
        "otazka": "Chlapec z Hunter x Hunter, který hledá tátu.",
        "odpoved": "Gon"
      },
      "H": {
        "otazka": "Drak z filmu Cesta do fantazie.",
        "odpoved": "Haku"
      },
      "CH": {
        "otazka": "Velký ohnivý dračí Pokémon.",
        "odpoved": "Charizard"
      },
      "I": {
        "otazka": "Křestní jméno hrdiny Dekua.",
        "odpoved": "Izuku"
      },
      "J": {
        "otazka": "Rybí muž a kormidelník z One Piece.",
        "odpoved": "Jinbei"
      },
      "K": {
        "otazka": "Kamarád Gona, který ovládá blesky.",
        "odpoved": "Killua"
      },
      "L": {
        "otazka": "Létající zámek z filmu studia Ghibli.",
        "odpoved": "Laputa"
      },
      "M": {
        "otazka": "Pilíř lásky z Demon Slayer.",
        "odpoved": "Mitsuri"
      },
      "N": {
        "otazka": "Sestra Tanjiroa, která se stala démonkou.",
        "odpoved": "Nezuko"
      },
      "O": {
        "otazka": "Hadí záporák z Naruta.",
        "odpoved": "Orochimaru"
      },
      "P": {
        "otazka": "Zelený bojovník z planety Namek.",
        "odpoved": "Piccolo"
      },
      "R": {
        "otazka": "Ninja z Naruta, mistr boje tělem.",
        "odpoved": "Rock Lee"
      },
      "S": {
        "otazka": "Kuchař pirátů Slamáků, bojuje nohama.",
        "odpoved": "Sanji"
      },
      "T": {
        "otazka": "Hrdina s ohněm a ledem, příjmením…",
        "odpoved": "Todoroki"
      },
      "U": {
        "otazka": "Učitel Tanjiroa s maskou tengu.",
        "odpoved": "Urokodaki"
      },
      "V": {
        "otazka": "Dívka, která píše dopisy pro druhé lidi.",
        "odpoved": "Violet Evergarden"
      },
      "W": {
        "otazka": "Mechanička z Fullmetal Alchemist.",
        "odpoved": "Winry"
      },
      "Y": {
        "otazka": "Maminka ze Spy x Family, tajně nájemná vražedkyně.",
        "odpoved": "Yor"
      },
      "Z": {
        "otazka": "Mlžný šermíř z Naruta s velkým mečem.",
        "odpoved": "Zabuza"
      }
    }
  },
  {
    "tema": "Manga a anime",
    "nazev": "Manga a anime 4",
    "otazky": {
      "A": {
        "otazka": "Klasický robotický chlapec z japonského anime.",
        "odpoved": "Astro Boy"
      },
      "B": {
        "otazka": "Výbušný spolužák Dekua, příjmením se jmenuje…",
        "odpoved": "Bakugo"
      },
      "C": {
        "otazka": "Růžovovlasý námořník z One Piece.",
        "odpoved": "Coby"
      },
      "D": {
        "otazka": "Anglický název série o Tanjirovi a démonech.",
        "odpoved": "Demon Slayer"
      },
      "E": {
        "otazka": "Malá holčička s rohem z My Hero Academia.",
        "odpoved": "Eri"
      },
      "F": {
        "otazka": "Ohnivá evoluce Pokémona Eevee.",
        "odpoved": "Flareon"
      },
      "G": {
        "otazka": "Učitel z Jujutsu Kaisen s páskou přes oči, příjmením…",
        "odpoved": "Gojo"
      },
      "H": {
        "otazka": "Hrdina s červenými křídly z My Hero Academia.",
        "odpoved": "Hawks"
      },
      "CH": {
        "otazka": "Malý ohnivý Pokémon s plamínkem na ocase.",
        "odpoved": "Charmander"
      },
      "I": {
        "otazka": "Polodémon se psíma ušima a velkým mečem.",
        "odpoved": "Inuyasha"
      },
      "J": {
        "otazka": "Série o Yujim a prokletých duších.",
        "odpoved": "Jujutsu Kaisen"
      },
      "K": {
        "otazka": "Dívka s motýlí sponkou z Demon Slayer.",
        "odpoved": "Kanao"
      },
      "L": {
        "otazka": "Legendární Pokémon moří a bouří.",
        "odpoved": "Lugia"
      },
      "M": {
        "otazka": "Čtvrtý Hokage a otec Naruta.",
        "odpoved": "Minato"
      },
      "N": {
        "otazka": "Dívka z Jujutsu Kaisen s kladivem a hřebíky.",
        "odpoved": "Nobara"
      },
      "O": {
        "otazka": "Série o Saitamovi, který porazí každého jednou ranou.",
        "odpoved": "One Punch Man"
      },
      "P": {
        "otazka": "Tučňáčí vodní Pokémon.",
        "odpoved": "Piplup"
      },
      "R": {
        "otazka": "Shinigami z Bleach, kamarádka Ichiga.",
        "odpoved": "Rukia"
      },
      "S": {
        "otazka": "Kouzelná dívka Usagi, bojovnice za lásku a spravedlnost.",
        "odpoved": "Sailor Moon"
      },
      "T": {
        "otazka": "Pokémon, který vypadá jako vajíčko ve skořápce.",
        "odpoved": "Togepi"
      },
      "U": {
        "otazka": "Zkratka školy hrdinů v My Hero Academia.",
        "odpoved": "U.A."
      },
      "V": {
        "otazka": "Velký travní Pokémon s květem na zádech.",
        "odpoved": "Venusaur"
      },
      "W": {
        "otazka": "Dračí kouzelnice větru z Fairy Tail.",
        "odpoved": "Wendy"
      },
      "Y": {
        "otazka": "Čarodějnice, která řídí lázně v Cestě do fantazie.",
        "odpoved": "Yubaba"
      },
      "Z": {
        "otazka": "Temný Pokémon, mistr iluzí.",
        "odpoved": "Zoroark"
      }
    }
  },
  {
    "tema": "Populární kultura",
    "nazev": "Populární kultura 1",
    "otazky": {
      "A": {
        "otazka": "Britská zpěvačka písně Hello.",
        "odpoved": "Adele"
      },
      "B": {
        "otazka": "Zpěvačka písně Bad Guy, často zpívá potichu.",
        "odpoved": "Billie Eilish"
      },
      "C": {
        "otazka": "Zpěvačka písně Havana.",
        "odpoved": "Camila Cabello"
      },
      "D": {
        "otazka": "Zpěvačka písní Levitating a Houdini.",
        "odpoved": "Dua Lipa"
      },
      "E": {
        "otazka": "Zrzavý zpěvák písně Shape of You.",
        "odpoved": "Ed Sheeran"
      },
      "F": {
        "otazka": "Zpěvák kapely Queen s velkým hlasem.",
        "odpoved": "Freddie Mercury"
      },
      "G": {
        "otazka": "Zpěvák písně Shotgun.",
        "odpoved": "George Ezra"
      },
      "H": {
        "otazka": "Zpěvák písně As It Was, dřív v One Direction.",
        "odpoved": "Harry Styles"
      },
      "CH": {
        "otazka": "Česká kapela písní Klára a Vinárna U Sudu.",
        "odpoved": "Chinaski"
      },
      "I": {
        "otazka": "Kapela písní Believer a Thunder.",
        "odpoved": "Imagine Dragons"
      },
      "J": {
        "otazka": "Zpěvák písně Baby, dnes zpívá Peaches.",
        "odpoved": "Justin Bieber"
      },
      "K": {
        "otazka": "Český zpěvák písní Lady Carneval a Kávu si osladím.",
        "odpoved": "Karel Gott"
      },
      "L": {
        "otazka": "Zpěvačka písní Poker Face a Shallow.",
        "odpoved": "Lady Gaga"
      },
      "M": {
        "otazka": "Král popu, píseň Billie Jean.",
        "odpoved": "Michael Jackson"
      },
      "N": {
        "otazka": "Zpěvák z Jonas Brothers, píseň Jealous.",
        "odpoved": "Nick Jonas"
      },
      "O": {
        "otazka": "Kapela, ve které začínal Harry Styles.",
        "odpoved": "One Direction"
      },
      "P": {
        "otazka": "Zpěvačka písní Just Give Me a Reason a Try.",
        "odpoved": "Pink"
      },
      "Q": {
        "otazka": "Britská kapela písní We Will Rock You a Bohemian Rhapsody.",
        "odpoved": "Queen"
      },
      "R": {
        "otazka": "Zpěvačka písní Umbrella a Diamonds.",
        "odpoved": "Rihanna"
      },
      "S": {
        "otazka": "Kanadský zpěvák písní Stitches a Señorita.",
        "odpoved": "Shawn Mendes"
      },
      "T": {
        "otazka": "Zpěvačka písní Shake It Off a Anti-Hero.",
        "odpoved": "Taylor Swift"
      },
      "U": {
        "otazka": "Americký zpěvák písně Yeah!.",
        "odpoved": "Usher"
      },
      "V": {
        "otazka": "Český zpěvák a herec, kapela Nightwork.",
        "odpoved": "Vojta Dyk"
      },
      "W": {
        "otazka": "Zpěvačka písně I Will Always Love You.",
        "odpoved": "Whitney Houston"
      },
      "X": {
        "otazka": "Český písničkář, píseň Anděl.",
        "odpoved": "Xindl X"
      },
      "Y": {
        "otazka": "Česká kapela písně Rybitví.",
        "odpoved": "Yo Yo Band"
      },
      "Z": {
        "otazka": "Herečka z filmů Spider-Man a Duna.",
        "odpoved": "Zendaya"
      },
      "Ž": {
        "otazka": "Slovenský zpěvák Miro, příjmením…",
        "odpoved": "Žbirka"
      }
    }
  },
  {
    "tema": "Populární kultura",
    "nazev": "Populární kultura 2",
    "otazky": {
      "A": {
        "otazka": "Zpěvačka písně Thank U, Next, hrála i ve filmu Čarodějka.",
        "odpoved": "Ariana Grande"
      },
      "B": {
        "otazka": "Zpěvák písní Uptown Funk a Just the Way You Are.",
        "odpoved": "Bruno Mars"
      },
      "C": {
        "otazka": "Zpěvačka písně My Heart Will Go On z Titanicu.",
        "odpoved": "Céline Dion"
      },
      "D": {
        "otazka": "Herec, který hrál Harryho Pottera.",
        "odpoved": "Daniel Radcliffe"
      },
      "E": {
        "otazka": "Česko-polská zpěvačka písně Mám boky jako skříň.",
        "odpoved": "Ewa Farna"
      },
      "F": {
        "otazka": "Herec Mika ze Stranger Things.",
        "odpoved": "Finn Wolfhard"
      },
      "G": {
        "otazka": "Zpěvačka kapely No Doubt, píseň Hollaback Girl.",
        "odpoved": "Gwen Stefani"
      },
      "H": {
        "otazka": "Česká zpěvačka písně Sladké mámení.",
        "odpoved": "Helena Vondráčková"
      },
      "CH": {
        "otazka": "Herec, který hraje Thora.",
        "odpoved": "Chris Hemsworth"
      },
      "I": {
        "otazka": "Zpěvák písně Jožin z bažin.",
        "odpoved": "Ivan Mládek"
      },
      "J": {
        "otazka": "Zpěvačka a herečka, zkratka J.Lo.",
        "odpoved": "Jennifer Lopez"
      },
      "K": {
        "otazka": "Zpěvačka písní Roar a Firework.",
        "odpoved": "Katy Perry"
      },
      "L": {
        "otazka": "Česká zpěvačka písně Láska je láska.",
        "odpoved": "Lucie Bílá"
      },
      "M": {
        "otazka": "Zpěvačka písně Like a Prayer, královna popu.",
        "odpoved": "Madonna"
      },
      "N": {
        "otazka": "Irský zpěvák z One Direction, píseň Slow Hands.",
        "odpoved": "Niall Horan"
      },
      "O": {
        "otazka": "Zpěvačka písní Drivers License a Vampire.",
        "odpoved": "Olivia Rodrigo"
      },
      "P": {
        "otazka": "Baskytarista a zpěvák kapely Beatles.",
        "odpoved": "Paul McCartney"
      },
      "R": {
        "otazka": "Britský zpěvák písně Angels.",
        "odpoved": "Robbie Williams"
      },
      "S": {
        "otazka": "Zpěvačka a herečka ze seriálu Kouzelníci z Waverly.",
        "odpoved": "Selena Gomez"
      },
      "T": {
        "otazka": "Herec, který hraje Spider-Mana.",
        "odpoved": "Tom Holland"
      },
      "U": {
        "otazka": "Irská kapela písně With or Without You.",
        "odpoved": "U2"
      },
      "V": {
        "otazka": "Český zpěvák písně Půlnoční.",
        "odpoved": "Václav Neckář"
      },
      "W": {
        "otazka": "Herec z Mužů v černém a Aladina, taky rapuje.",
        "odpoved": "Will Smith"
      },
      "Y": {
        "otazka": "Česká zpěvačka písně Roň slzy.",
        "odpoved": "Yvonne Přenosilová"
      },
      "Z": {
        "otazka": "Zpěvák z One Direction, píseň Pillowtalk.",
        "odpoved": "Zayn Malik"
      },
      "Ž": {
        "otazka": "Česká kapela písně Sametová.",
        "odpoved": "Žlutý pes"
      }
    }
  },
  {
    "tema": "Populární kultura",
    "nazev": "Populární kultura 3",
    "otazky": {
      "A": {
        "otazka": "Česká zpěvačka písně Voda živá.",
        "odpoved": "Aneta Langerová"
      },
      "B": {
        "otazka": "Zpěvačka písně Halo, dřív v Destiny's Child.",
        "odpoved": "Beyoncé"
      },
      "C": {
        "otazka": "Britská kapela písní Yellow a Viva la Vida.",
        "odpoved": "Coldplay"
      },
      "D": {
        "otazka": "Slovenská zpěvačka písně Slnko.",
        "odpoved": "Dara Rolins"
      },
      "E": {
        "otazka": "Herečka, která hrála Hermionu.",
        "odpoved": "Emma Watson"
      },
      "F": {
        "otazka": "Americký zpěvák písně My Way.",
        "odpoved": "Frank Sinatra"
      },
      "G": {
        "otazka": "Zpěvák písně Careless Whisper.",
        "odpoved": "George Michael"
      },
      "H": {
        "otazka": "Česká zpěvačka písně Lásko má, já stůňu.",
        "odpoved": "Hana Zagorová"
      },
      "CH": {
        "otazka": "Herec ze Strážců Galaxie, hlas Maria ve filmu.",
        "odpoved": "Chris Pratt"
      },
      "I": {
        "otazka": "Česká zpěvačka písně Tři oříšky.",
        "odpoved": "Iveta Bartošová"
      },
      "J": {
        "otazka": "Zpěvák a kytarista kapely Beatles.",
        "odpoved": "John Lennon"
      },
      "K": {
        "otazka": "Česká kapela Richarda Krajča, píseň Atentát.",
        "odpoved": "Kryštof"
      },
      "L": {
        "otazka": "Skotský zpěvák písně Someone You Loved.",
        "odpoved": "Lewis Capaldi"
      },
      "M": {
        "otazka": "Zpěvačka písně Flowers, dřív Hannah Montana.",
        "odpoved": "Miley Cyrus"
      },
      "N": {
        "otazka": "Zpěvačka písně Say It Right.",
        "odpoved": "Nelly Furtado"
      },
      "O": {
        "otazka": "Česká zpěvačka a herečka, píseň K výškám.",
        "odpoved": "Olga Lounová"
      },
      "P": {
        "otazka": "Český písničkář s kytarou, píseň V lese.",
        "odpoved": "Pokáč"
      },
      "R": {
        "otazka": "Herec, který hrál Rona Weasleyho.",
        "odpoved": "Rupert Grint"
      },
      "S": {
        "otazka": "Kolumbijská zpěvačka písně Waka Waka.",
        "odpoved": "Shakira"
      },
      "T": {
        "otazka": "Česká zpěvačka z kapely Black Milk.",
        "odpoved": "Tereza Kerndlová"
      },
      "U": {
        "otazka": "Skladatel dětských písniček se Zdeňkem Svěrákem, příjmením…",
        "odpoved": "Uhlíř"
      },
      "V": {
        "otazka": "Český zpěvák kapely Pražský výběr.",
        "odpoved": "Vilém Čok"
      },
      "W": {
        "otazka": "Zpěvák písně Blinding Lights.",
        "odpoved": "Weeknd"
      },
      "Y": {
        "otazka": "Český tanečník a choreograf.",
        "odpoved": "Yemi A.D."
      },
      "Z": {
        "otazka": "Švédská zpěvačka písně Lush Life.",
        "odpoved": "Zara Larsson"
      }
    }
  },
  {
    "tema": "Populární kultura",
    "nazev": "Populární kultura 4",
    "otazky": {
      "A": {
        "otazka": "Česká zpěvačka, vlastním jménem Lucie Charvátová.",
        "odpoved": "Anna K."
      },
      "B": {
        "otazka": "Český zpěvák a raper, píseň Padam.",
        "odpoved": "Ben Cristovao"
      },
      "C": {
        "otazka": "Slovenská zpěvačka písně Blue Tattoo.",
        "odpoved": "Celeste Buckingham"
      },
      "D": {
        "otazka": "Francouzský DJ a producent tanečních hitů.",
        "odpoved": "David Guetta"
      },
      "E": {
        "otazka": "Zpěvák a klavírista písně Your Song.",
        "odpoved": "Elton John"
      },
      "F": {
        "otazka": "Český saxofonista a kapelník.",
        "odpoved": "Felix Slováček"
      },
      "G": {
        "otazka": "Zpěvačka písně Conga.",
        "odpoved": "Gloria Estefan"
      },
      "H": {
        "otazka": "Herec, který hrál Wolverina a zpíval v Největším showmanovi.",
        "odpoved": "Hugh Jackman"
      },
      "CH": {
        "otazka": "Zpěvačka písně Believe.",
        "odpoved": "Cher"
      },
      "I": {
        "otazka": "Česká herečka, třeba z filmu Pelíšky.",
        "odpoved": "Iva Janžurová"
      },
      "J": {
        "otazka": "Český zpěvák a tanečník, píseň Yvetta.",
        "odpoved": "Jiří Korn"
      },
      "K": {
        "otazka": "Slovenská zpěvačka písně Horehronie.",
        "odpoved": "Kristína"
      },
      "L": {
        "otazka": "Zpěvák a kytarista písně Fly Away.",
        "odpoved": "Lenny Kravitz"
      },
      "M": {
        "otazka": "Český zpěvák písně Cesta za snem.",
        "odpoved": "Marek Ztracený"
      },
      "N": {
        "otazka": "Zpěvačka a klavíristka písně Come Away with Me.",
        "odpoved": "Norah Jones"
      },
      "O": {
        "otazka": "Český zpěvák a herec, syn Vlastimila Brodského.",
        "odpoved": "Ondřej Brzobohatý"
      },
      "P": {
        "otazka": "Zpěvák a producent písně Happy.",
        "odpoved": "Pharrell Williams"
      },
      "R": {
        "otazka": "Britská zpěvačka písně Anywhere.",
        "odpoved": "Rita Ora"
      },
      "S": {
        "otazka": "Australská zpěvačka písně Chandelier, nosí velkou paruku.",
        "odpoved": "Sia"
      },
      "T": {
        "otazka": "Herec, který hrál mladého Wonku.",
        "odpoved": "Timothée Chalamet"
      },
      "V": {
        "otazka": "Zpěvačka ze Spice Girls, módní návrhářka.",
        "odpoved": "Victoria Beckham"
      },
      "W": {
        "otazka": "Raper z písně See You Again.",
        "odpoved": "Wiz Khalifa"
      },
      "Y": {
        "otazka": "Britský zpěvák s růžovými vlasy, píseň Parents.",
        "odpoved": "Yungblud"
      },
      "Z": {
        "otazka": "Herec a scenárista, táta v Koljovi.",
        "odpoved": "Zdeněk Svěrák"
      }
    }
  },
  {
    "tema": "Zeměpis",
    "nazev": "Zeměpis 1",
    "otazky": {
      "A": {
        "otazka": "Země v Jižní Americe s hlavním městem Buenos Aires.",
        "odpoved": "Argentina"
      },
      "B": {
        "otazka": "Největší země Jižní Ameriky, fotbal a karneval.",
        "odpoved": "Brazílie"
      },
      "C": {
        "otazka": "Nejlidnatější země Asie, hlavní město Peking.",
        "odpoved": "Čína"
      },
      "D": {
        "otazka": "Řeka, která protéká Vídní a Budapeští.",
        "odpoved": "Dunaj"
      },
      "E": {
        "otazka": "Země pyramid a řeky Nil.",
        "odpoved": "Egypt"
      },
      "F": {
        "otazka": "Země s Eiffelovou věží v Paříži.",
        "odpoved": "Francie"
      },
      "G": {
        "otazka": "Největší ostrov světa, hodně ledu.",
        "odpoved": "Grónsko"
      },
      "H": {
        "otazka": "Pohoří, ve kterém stojí Everest.",
        "odpoved": "Himaláje"
      },
      "CH": {
        "otazka": "Země u Jaderského moře, hlavní město Záhřeb.",
        "odpoved": "Chorvatsko"
      },
      "I": {
        "otazka": "Země ve tvaru boty, hlavní město Řím.",
        "odpoved": "Itálie"
      },
      "J": {
        "otazka": "Ostrovní země sakur a anime.",
        "odpoved": "Japonsko"
      },
      "K": {
        "otazka": "Velká země v Severní Americe s javorovým listem.",
        "odpoved": "Kanada"
      },
      "L": {
        "otazka": "Hlavní město Velké Británie na Temži.",
        "odpoved": "Londýn"
      },
      "M": {
        "otazka": "Hlavní město Španělska.",
        "odpoved": "Madrid"
      },
      "N": {
        "otazka": "Dlouhá řeka v Africe, teče Egyptem.",
        "odpoved": "Nil"
      },
      "O": {
        "otazka": "Moravské město tvarůžků a sloupu Nejsvětější Trojice.",
        "odpoved": "Olomouc"
      },
      "P": {
        "otazka": "Hlavní město České republiky.",
        "odpoved": "Praha"
      },
      "Q": {
        "otazka": "Francouzsky mluvící provincie Kanady.",
        "odpoved": "Quebec"
      },
      "R": {
        "otazka": "Hlavní město Islandu.",
        "odpoved": "Reykjavík"
      },
      "S": {
        "otazka": "Země východně od Česka, hlavní město Bratislava.",
        "odpoved": "Slovensko"
      },
      "T": {
        "otazka": "Řeka, která protéká Londýnem.",
        "odpoved": "Temže"
      },
      "U": {
        "otazka": "Velká země východně od Slovenska, hlavní město Kyjev.",
        "odpoved": "Ukrajina"
      },
      "V": {
        "otazka": "Řeka, která protéká Prahou.",
        "odpoved": "Vltava"
      },
      "W": {
        "otazka": "Hlavní město USA.",
        "odpoved": "Washington"
      },
      "Y": {
        "otazka": "Kanadské území na severozápadě, řeka stejného jména.",
        "odpoved": "Yukon"
      },
      "Z": {
        "otazka": "Moravské město, kde sídlila firma Baťa.",
        "odpoved": "Zlín"
      },
      "Ž": {
        "otazka": "Švýcarské město u stejnojmenného jezera.",
        "odpoved": "Ženeva"
      }
    }
  },
  {
    "tema": "Zeměpis",
    "nazev": "Zeměpis 2",
    "otazky": {
      "A": {
        "otazka": "Země i kontinent s klokany.",
        "odpoved": "Austrálie"
      },
      "B": {
        "otazka": "Hlavní město Německa.",
        "odpoved": "Berlín"
      },
      "C": {
        "otazka": "Země, ve které žijeme, hlavní město Praha.",
        "odpoved": "Česko"
      },
      "D": {
        "otazka": "Severská země s hlavním městem Kodaň.",
        "odpoved": "Dánsko"
      },
      "E": {
        "otazka": "Kontinent, na kterém leží Česko.",
        "odpoved": "Evropa"
      },
      "F": {
        "otazka": "Severská země tisíců jezer.",
        "odpoved": "Finsko"
      },
      "G": {
        "otazka": "Posvátná řeka v Indii.",
        "odpoved": "Ganga"
      },
      "H": {
        "otazka": "Hlavní město Finska.",
        "odpoved": "Helsinky"
      },
      "CH": {
        "otazka": "Dlouhá úzká země v Jižní Americe.",
        "odpoved": "Chile"
      },
      "I": {
        "otazka": "Země s řekou Gangou a Tádž Mahalem.",
        "odpoved": "Indie"
      },
      "J": {
        "otazka": "Starobylé město, posvátné pro tři náboženství.",
        "odpoved": "Jeruzalém"
      },
      "K": {
        "otazka": "Pohoří, ve kterém stojí Sněžka.",
        "odpoved": "Krkonoše"
      },
      "L": {
        "otazka": "Řeka, která začíná v Krkonoších.",
        "odpoved": "Labe"
      },
      "M": {
        "otazka": "Řeka, která protéká Olomoucí.",
        "odpoved": "Morava"
      },
      "N": {
        "otazka": "Země sousedící s Českem, hlavní město Berlín.",
        "odpoved": "Německo"
      },
      "O": {
        "otazka": "Město na severu Moravy a ve Slezsku.",
        "odpoved": "Ostrava"
      },
      "P": {
        "otazka": "Hlavní město Francie s Eiffelovou věží.",
        "odpoved": "Paříž"
      },
      "Q": {
        "otazka": "Australský stát s Velkým bariérovým útesem.",
        "odpoved": "Queensland"
      },
      "R": {
        "otazka": "Země v Evropě, hlavní město Bukurešť.",
        "odpoved": "Rumunsko"
      },
      "S": {
        "otazka": "Největší horká poušť světa v Africe.",
        "odpoved": "Sahara"
      },
      "T": {
        "otazka": "Hlavní město Japonska.",
        "odpoved": "Tokio"
      },
      "U": {
        "otazka": "Pohoří na hranici Evropy a Asie.",
        "odpoved": "Ural"
      },
      "V": {
        "otazka": "Hlavní město Rakouska na Dunaji.",
        "odpoved": "Vídeň"
      },
      "W": {
        "otazka": "Hlavní město Nového Zélandu.",
        "odpoved": "Wellington"
      },
      "Y": {
        "otazka": "Americký národní park s gejzíry.",
        "odpoved": "Yellowstone"
      },
      "Z": {
        "otazka": "Hlavní město Chorvatska.",
        "odpoved": "Záhřeb"
      },
      "Ž": {
        "otazka": "Město na Vysočině se zámkem UNESCO.",
        "odpoved": "Žďár nad Sázavou"
      }
    }
  },
  {
    "tema": "Zeměpis",
    "nazev": "Zeměpis 3",
    "otazky": {
      "A": {
        "otazka": "Velké pohoří, ve kterém leží Mont Blanc.",
        "odpoved": "Alpy"
      },
      "B": {
        "otazka": "Hlavní město Maďarska na Dunaji.",
        "odpoved": "Budapešť"
      },
      "C": {
        "otazka": "Moře, do kterého teče Dunaj.",
        "odpoved": "Černé moře"
      },
      "D": {
        "otazka": "Hlavní město Irska.",
        "odpoved": "Dublin"
      },
      "E": {
        "otazka": "Nejvyšší hora světa.",
        "odpoved": "Everest"
      },
      "F": {
        "otazka": "Ostrovní země v Asii, hlavní město Manila.",
        "odpoved": "Filipíny"
      },
      "G": {
        "otazka": "Země na Kavkaze, hlavní město Tbilisi.",
        "odpoved": "Gruzie"
      },
      "H": {
        "otazka": "Americké ostrovy v Tichém oceánu.",
        "odpoved": "Havaj"
      },
      "CH": {
        "otazka": "Americké město u Michiganského jezera.",
        "odpoved": "Chicago"
      },
      "I": {
        "otazka": "Ostrovní země sopek a gejzírů.",
        "odpoved": "Island"
      },
      "J": {
        "otazka": "Země u Mrtvého moře, hlavní město Ammán.",
        "odpoved": "Jordánsko"
      },
      "K": {
        "otazka": "Hlavní město Egypta.",
        "odpoved": "Káhira"
      },
      "L": {
        "otazka": "Pobaltská země, hlavní město Vilnius.",
        "odpoved": "Litva"
      },
      "M": {
        "otazka": "Země jižně od USA, tacos a aztécké pyramidy.",
        "odpoved": "Mexiko"
      },
      "N": {
        "otazka": "Severská země fjordů.",
        "odpoved": "Norsko"
      },
      "O": {
        "otazka": "Hlavní město Norska.",
        "odpoved": "Oslo"
      },
      "P": {
        "otazka": "Země severně od Česka, hlavní město Varšava.",
        "odpoved": "Polsko"
      },
      "R": {
        "otazka": "Země jižně od Česka, hlavní město Vídeň.",
        "odpoved": "Rakousko"
      },
      "S": {
        "otazka": "Nejvyšší hora České republiky.",
        "odpoved": "Sněžka"
      },
      "T": {
        "otazka": "Země na pomezí Evropy a Asie, hlavní město Ankara.",
        "odpoved": "Turecko"
      },
      "U": {
        "otazka": "Země v Jižní Americe, hlavní město Montevideo.",
        "odpoved": "Uruguay"
      },
      "V": {
        "otazka": "Hlavní město Polska.",
        "odpoved": "Varšava"
      },
      "W": {
        "otazka": "Část Velké Británie, hlavní město Cardiff.",
        "odpoved": "Wales"
      },
      "Y": {
        "otazka": "Staré anglické město s velkou katedrálou.",
        "odpoved": "York"
      },
      "Z": {
        "otazka": "Africká země s Viktoriinými vodopády.",
        "odpoved": "Zambie"
      },
      "Ž": {
        "otazka": "Slovenské město na Váhu.",
        "odpoved": "Žilina"
      }
    }
  },
  {
    "tema": "Zeměpis",
    "nazev": "Zeměpis 4",
    "otazky": {
      "A": {
        "otazka": "Nejvodnatější řeka světa v Jižní Americe.",
        "odpoved": "Amazonka"
      },
      "B": {
        "otazka": "Italské město na vodě s gondolami.",
        "odpoved": "Benátky"
      },
      "C": {
        "otazka": "Hlavní město Austrálie.",
        "odpoved": "Canberra"
      },
      "D": {
        "otazka": "Italské hory známé světlými skalami.",
        "odpoved": "Dolomity"
      },
      "E": {
        "otazka": "Pobaltská země s hlavním městem Tallinn.",
        "odpoved": "Estonsko"
      },
      "F": {
        "otazka": "Posvátná hora v Japonsku.",
        "odpoved": "Fuji"
      },
      "G": {
        "otazka": "Skalní výběžek u vstupu do Středozemního moře.",
        "odpoved": "Gibraltar"
      },
      "H": {
        "otazka": "Země ve Střední Americe, hlavní město Tegucigalpa.",
        "odpoved": "Honduras"
      },
      "CH": {
        "otazka": "Město v západních Čechách s černou věží.",
        "odpoved": "Cheb"
      },
      "I": {
        "otazka": "Ostrovní země vedle Velké Británie, hlavní město Dublin.",
        "odpoved": "Irsko"
      },
      "J": {
        "otazka": "Karibský ostrov, domov Usaina Bolta.",
        "odpoved": "Jamajka"
      },
      "K": {
        "otazka": "Karibský ostrov, hlavní město Havana.",
        "odpoved": "Kuba"
      },
      "L": {
        "otazka": "Hlavní město Portugalska.",
        "odpoved": "Lisabon"
      },
      "M": {
        "otazka": "Velký ostrov u Afriky s lemury.",
        "odpoved": "Madagaskar"
      },
      "N": {
        "otazka": "Ostrovní země u Austrálie, kde žije pták kiwi.",
        "odpoved": "Nový Zéland"
      },
      "O": {
        "otazka": "Pohoří na hranici Čech a Moravy.",
        "odpoved": "Orlické hory"
      },
      "P": {
        "otazka": "Země v Jižní Americe s Machu Picchu.",
        "odpoved": "Peru"
      },
      "R": {
        "otazka": "Řeka, která protéká Kolínem nad Rýnem.",
        "odpoved": "Rýn"
      },
      "S": {
        "otazka": "Hlavní město Švédska.",
        "odpoved": "Stockholm"
      },
      "T": {
        "otazka": "Vysoké hory na Slovensku a v Polsku.",
        "odpoved": "Tatry"
      },
      "U": {
        "otazka": "Země ve Střední Asii, hlavní město Taškent.",
        "odpoved": "Uzbekistán"
      },
      "V": {
        "otazka": "Země v Asii ve tvaru písmene S, hlavní město Hanoj.",
        "odpoved": "Vietnam"
      },
      "W": {
        "otazka": "Kanadské město v provincii Manitoba.",
        "odpoved": "Winnipeg"
      },
      "Y": {
        "otazka": "Mexický poloostrov s mayskými pyramidami.",
        "odpoved": "Yucatán"
      },
      "Z": {
        "otazka": "Africká země, hlavní město Harare.",
        "odpoved": "Zimbabwe"
      },
      "Ž": {
        "otazka": "Velká řeka v Číně, čínsky Huang He.",
        "odpoved": "Žlutá řeka"
      }
    }
  },
  {
    "tema": "Vlajky",
    "nazev": "Vlajky 1",
    "otazky": {
      "A": {
        "otazka": "Světle modré a bílý pruh, uprostřed zlaté slunce. Jihoamerický stát.",
        "odpoved": "Argentina",
        "vlajka": "ar"
      },
      "B": {
        "otazka": "Svislé pruhy černá, žlutá a červená. Evropský stát.",
        "odpoved": "Belgie",
        "vlajka": "be"
      },
      "C": {
        "otazka": "Červená vlajka se žlutými hvězdami v rohu.",
        "odpoved": "Čína",
        "vlajka": "cn"
      },
      "D": {
        "otazka": "Červená vlajka s bílým křížem.",
        "odpoved": "Dánsko",
        "vlajka": "dk"
      },
      "E": {
        "otazka": "Vodorovné pruhy červená, bílá a černá, uprostřed orel.",
        "odpoved": "Egypt",
        "vlajka": "eg"
      },
      "F": {
        "otazka": "Svislé pruhy modrá, bílá a červená.",
        "odpoved": "Francie",
        "vlajka": "fr"
      },
      "G": {
        "otazka": "Bílá vlajka s pěti červenými kříži.",
        "odpoved": "Gruzie",
        "vlajka": "ge"
      },
      "H": {
        "otazka": "Tyrkysová, bílá a tyrkysová, uprostřed pět hvězd.",
        "odpoved": "Honduras",
        "vlajka": "hn"
      },
      "I": {
        "otazka": "Svislé pruhy zelená, bílá a červená.",
        "odpoved": "Itálie",
        "vlajka": "it"
      },
      "J": {
        "otazka": "Bílá vlajka s červeným kruhem uprostřed.",
        "odpoved": "Japonsko",
        "vlajka": "jp"
      },
      "K": {
        "otazka": "Červené okraje, bílý střed a červený javorový list.",
        "odpoved": "Kanada",
        "vlajka": "ca"
      },
      "L": {
        "otazka": "Vodorovné pruhy žlutá, zelená a červená.",
        "odpoved": "Litva",
        "vlajka": "lt"
      },
      "M": {
        "otazka": "Vodorovné pruhy červená, bílá a zelená. Evropský stát.",
        "odpoved": "Maďarsko",
        "vlajka": "hu"
      },
      "N": {
        "otazka": "Vodorovné pruhy černá, červená a zlatá.",
        "odpoved": "Německo",
        "vlajka": "de"
      },
      "P": {
        "otazka": "Bílý pruh nahoře a červený dole.",
        "odpoved": "Polsko",
        "vlajka": "pl"
      },
      "R": {
        "otazka": "Svislé pruhy modrá, žlutá a červená. Evropský stát.",
        "odpoved": "Rumunsko",
        "vlajka": "ro"
      },
      "S": {
        "otazka": "Bílá, modrá a červená, erb s dvojkřížem.",
        "odpoved": "Slovensko",
        "vlajka": "sk"
      },
      "T": {
        "otazka": "Červená vlajka s bílým půlměsícem a hvězdou.",
        "odpoved": "Turecko",
        "vlajka": "tr"
      },
      "U": {
        "otazka": "Modrý pruh nahoře a žlutý dole.",
        "odpoved": "Ukrajina",
        "vlajka": "ua"
      },
      "V": {
        "otazka": "Červená vlajka s velkou žlutou hvězdou.",
        "odpoved": "Vietnam",
        "vlajka": "vn"
      },
      "Z": {
        "otazka": "Zelená vlajka, v rohu orel a pruhy červená, černá a oranžová.",
        "odpoved": "Zambie",
        "vlajka": "zm"
      }
    }
  },
  {
    "tema": "Vlajky",
    "nazev": "Vlajky 2",
    "otazky": {
      "A": {
        "otazka": "Modrá vlajka s britskou vlajkou v rohu a bílými hvězdami.",
        "odpoved": "Austrálie",
        "vlajka": "au"
      },
      "B": {
        "otazka": "Zelená vlajka, žlutý kosočtverec a modrý kruh s hvězdami.",
        "odpoved": "Brazílie",
        "vlajka": "br"
      },
      "C": {
        "otazka": "Bílý a červený pruh, modrý trojúhelník u žerdi.",
        "odpoved": "Česko",
        "vlajka": "cz"
      },
      "D": {
        "otazka": "Bílý kříž, modré a červené čtvrtiny, uprostřed erb.",
        "odpoved": "Dominikánská republika",
        "vlajka": "do"
      },
      "E": {
        "otazka": "Vodorovné pruhy modrá, černá a bílá.",
        "odpoved": "Estonsko",
        "vlajka": "ee"
      },
      "F": {
        "otazka": "Bílá vlajka s modrým křížem.",
        "odpoved": "Finsko",
        "vlajka": "fi"
      },
      "G": {
        "otazka": "Červená, žlutá a zelená, uprostřed černá hvězda.",
        "odpoved": "Ghana",
        "vlajka": "gh"
      },
      "CH": {
        "otazka": "Červená, bílá a modrá, uprostřed erb se šachovnicí.",
        "odpoved": "Chorvatsko",
        "vlajka": "hr"
      },
      "I": {
        "otazka": "Oranžová, bílá a zelená, uprostřed modré kolo.",
        "odpoved": "Indie",
        "vlajka": "in"
      },
      "J": {
        "otazka": "Černé a zelené trojúhelníky, zlaté písmeno X.",
        "odpoved": "Jamajka",
        "vlajka": "jm"
      },
      "K": {
        "otazka": "Modré a bílé pruhy, červený trojúhelník s hvězdou.",
        "odpoved": "Kuba",
        "vlajka": "cu"
      },
      "L": {
        "otazka": "Tmavě červená vlajka s úzkým bílým pruhem.",
        "odpoved": "Lotyšsko",
        "vlajka": "lv"
      },
      "M": {
        "otazka": "Zelená, bílá a červená, uprostřed orel na kaktusu.",
        "odpoved": "Mexiko",
        "vlajka": "mx"
      },
      "N": {
        "otazka": "Červená vlajka s modrým křížem lemovaným bíle.",
        "odpoved": "Norsko",
        "vlajka": "no"
      },
      "P": {
        "otazka": "Zelená a červená část, uprostřed erb s kruhem.",
        "odpoved": "Portugalsko",
        "vlajka": "pt"
      },
      "R": {
        "otazka": "Červený, bílý a červený vodorovný pruh.",
        "odpoved": "Rakousko",
        "vlajka": "at"
      },
      "S": {
        "otazka": "Bílá, modrá a červená, erb s horou Triglav.",
        "odpoved": "Slovinsko",
        "vlajka": "si"
      },
      "T": {
        "otazka": "Červená vlajka, bílý kruh a v něm půlměsíc s hvězdou.",
        "odpoved": "Tunisko",
        "vlajka": "tn"
      },
      "U": {
        "otazka": "Černé, žluté a červené pruhy, uprostřed jeřáb.",
        "odpoved": "Uganda",
        "vlajka": "ug"
      },
      "V": {
        "otazka": "Žlutá, modrá a červená, hvězdy uprostřed.",
        "odpoved": "Venezuela",
        "vlajka": "ve"
      }
    }
  },
  {
    "tema": "Vlajky",
    "nazev": "Vlajky 3",
    "otazky": {
      "A": {
        "otazka": "Červená vlajka s černým dvouhlavým orlem.",
        "odpoved": "Albánie",
        "vlajka": "al"
      },
      "B": {
        "otazka": "Vodorovné pruhy bílá, zelená a červená.",
        "odpoved": "Bulharsko",
        "vlajka": "bg"
      },
      "C": {
        "otazka": "Červená vlajka se zlatým orlem uprostřed.",
        "odpoved": "Černá Hora",
        "vlajka": "me"
      },
      "D": {
        "otazka": "Světle modrá a zelená, bílý trojúhelník s červenou hvězdou.",
        "odpoved": "Džibutsko",
        "vlajka": "dj"
      },
      "E": {
        "otazka": "Žlutý, modrý a červený pruh, uprostřed erb. Jihoamerický stát.",
        "odpoved": "Ekvádor",
        "vlajka": "ec"
      },
      "F": {
        "otazka": "Modrý a červený pruh, bílý trojúhelník se sluncem.",
        "odpoved": "Filipíny",
        "vlajka": "ph"
      },
      "G": {
        "otazka": "Vodorovné pruhy zelená, žlutá a modrá.",
        "odpoved": "Gabon",
        "vlajka": "ga"
      },
      "H": {
        "otazka": "Vodorovné pruhy modrá a červená, uprostřed erb.",
        "odpoved": "Haiti",
        "vlajka": "ht"
      },
      "I": {
        "otazka": "Svislé pruhy zelená, bílá a oranžová.",
        "odpoved": "Irsko",
        "vlajka": "ie"
      },
      "J": {
        "otazka": "Černá, bílá a zelená, červený trojúhelník s hvězdou.",
        "odpoved": "Jordánsko",
        "vlajka": "jo"
      },
      "K": {
        "otazka": "Kaštanová a bílá část se zubatou hranicí.",
        "odpoved": "Katar",
        "vlajka": "qa"
      },
      "L": {
        "otazka": "Vodorovné pruhy červená, bílá a světle modrá.",
        "odpoved": "Lucembursko",
        "vlajka": "lu"
      },
      "M": {
        "otazka": "Bílá a červená polovina, kříž v rohu.",
        "odpoved": "Malta",
        "vlajka": "mt"
      },
      "N": {
        "otazka": "Vodorovné pruhy červená, bílá a modrá.",
        "odpoved": "Nizozemsko",
        "vlajka": "nl"
      },
      "O": {
        "otazka": "Červený svislý pruh, bílé a zelené pole, emblém v rohu.",
        "odpoved": "Omán",
        "vlajka": "om"
      },
      "P": {
        "otazka": "Svislé pruhy červená, bílá a červená.",
        "odpoved": "Peru",
        "vlajka": "pe"
      },
      "R": {
        "otazka": "Vodorovné pruhy bílá, modrá a červená.",
        "odpoved": "Rusko",
        "vlajka": "ru"
      },
      "S": {
        "otazka": "Červená, modrá a bílá, uprostřed erb.",
        "odpoved": "Srbsko",
        "vlajka": "rs"
      },
      "T": {
        "otazka": "Pruhy červená, bílá, modrá, bílá a červená.",
        "odpoved": "Thajsko",
        "vlajka": "th"
      },
      "U": {
        "otazka": "Bílé a modré pruhy, v rohu zlaté slunce.",
        "odpoved": "Uruguay",
        "vlajka": "uy"
      },
      "V": {
        "otazka": "Žlutá a bílá polovina, klíče a tiára.",
        "odpoved": "Vatikán",
        "vlajka": "va"
      }
    }
  },
  {
    "tema": "Vlajky",
    "nazev": "Vlajky 4",
    "otazky": {
      "A": {
        "otazka": "Zelená a bílá polovina, červený půlměsíc s hvězdou.",
        "odpoved": "Alžírsko",
        "vlajka": "dz"
      },
      "B": {
        "otazka": "Tyrkysové a žlutý pruh, černý trojúhelník u žerdi.",
        "odpoved": "Bahamy",
        "vlajka": "bs"
      },
      "C": {
        "otazka": "Svislé pruhy modrá, žlutá a červená. Africký stát.",
        "odpoved": "Čad",
        "vlajka": "td"
      },
      "D": {
        "otazka": "Zelená vlajka s křížem a papouškem uprostřed.",
        "odpoved": "Dominika",
        "vlajka": "dm"
      },
      "E": {
        "otazka": "Zelená, žlutá a červená, uprostřed modrý kruh s hvězdou.",
        "odpoved": "Etiopie",
        "vlajka": "et"
      },
      "F": {
        "otazka": "Světle modrá vlajka s britskou vlajkou v rohu a štítem.",
        "odpoved": "Fidži",
        "vlajka": "fj"
      },
      "G": {
        "otazka": "Červená, modrá a zelená s bílými proužky mezi nimi.",
        "odpoved": "Gambie",
        "vlajka": "gm"
      },
      "CH": {
        "otazka": "Modrý čtverec s bílou hvězdou, bílé a červené pole.",
        "odpoved": "Chile",
        "vlajka": "cl"
      },
      "I": {
        "otazka": "Modrá vlajka s bílým a červeným křížem.",
        "odpoved": "Island",
        "vlajka": "is"
      },
      "J": {
        "otazka": "Bílá vlajka s červeno-modrým kruhem a černými znaky v rozích.",
        "odpoved": "Jižní Korea",
        "vlajka": "kr"
      },
      "K": {
        "otazka": "Tyrkysová vlajka se žlutým sluncem a orlem.",
        "odpoved": "Kazachstán",
        "vlajka": "kz"
      },
      "L": {
        "otazka": "Červené pruhy, bílý střed a zelený cedr.",
        "odpoved": "Libanon",
        "vlajka": "lb"
      },
      "M": {
        "otazka": "Červená vlajka se zelenou pěticípou hvězdou.",
        "odpoved": "Maroko",
        "vlajka": "ma"
      },
      "N": {
        "otazka": "Modrá vlajka s britskou vlajkou v rohu a červenými hvězdami.",
        "odpoved": "Nový Zéland",
        "vlajka": "nz"
      },
      "P": {
        "otazka": "Zelená vlajka s bílým pruhem, půlměsícem a hvězdou.",
        "odpoved": "Pákistán",
        "vlajka": "pk"
      },
      "R": {
        "otazka": "Modrý, žlutý a zelený pruh, v rohu slunce.",
        "odpoved": "Rwanda",
        "vlajka": "rw"
      },
      "S": {
        "otazka": "Svislé pruhy zelená, žlutá a červená, zelená hvězda.",
        "odpoved": "Senegal",
        "vlajka": "sn"
      },
      "T": {
        "otazka": "Zelená a modrá, černý šikmý pruh se žlutými lemy.",
        "odpoved": "Tanzanie",
        "vlajka": "tz"
      },
      "U": {
        "otazka": "Červené a bílé pruhy, modré pole s bílými hvězdami.",
        "odpoved": "USA",
        "vlajka": "us"
      },
      "V": {
        "otazka": "Modrá vlajka s červenými a bílými kříži, Union Jack.",
        "odpoved": "Velká Británie",
        "vlajka": "gb"
      },
      "Z": {
        "otazka": "Pruhy zelená, žlutá, červená a černá, bílý trojúhelník s hvězdou a ptákem.",
        "odpoved": "Zimbabwe",
        "vlajka": "zw"
      }
    }
  },
  {
    "tema": "Vyjmenovaná slova",
    "nazev": "Vyjmenovaná slova 1",
    "otazky": {
      "A": {
        "otazka": "Doplň i/í/y/ý: ab_ (spojka, např. ve větě „Přišel, … pomohl“)",
        "odpoved": "aby"
      },
      "B": {
        "otazka": "Doplň i/í/y/ý: b_t (existovat)",
        "odpoved": "být"
      },
      "C": {
        "otazka": "Doplň i/í/y/ý: cv_čit (sportovat nebo procvičovat učivo)",
        "odpoved": "cvičit"
      },
      "D": {
        "otazka": "Doplň i/í/y/ý: dob_tek (hospodářská zvířata, např. krávy)",
        "odpoved": "dobytek"
      },
      "E": {
        "otazka": "Doplň i/í/y/ý: ep_zoda (jeden díl seriálu)",
        "odpoved": "epizoda"
      },
      "F": {
        "otazka": "Doplň i/í/y/ý: fialov_ (barva jako fialka)",
        "odpoved": "fialový"
      },
      "G": {
        "otazka": "Doplň i/í/y/ý: gumov_ (vyrobený z gumy)",
        "odpoved": "gumový"
      },
      "H": {
        "otazka": "Doplň i/í/y/ý: hl_na (zemina na zahradě)",
        "odpoved": "hlína"
      },
      "CH": {
        "otazka": "Doplň i/í/y/ý: chv_le (krátký čas)",
        "odpoved": "chvíle"
      },
      "I": {
        "otazka": "Doplň i/í/y/ý: intel_gentní (chytrý)",
        "odpoved": "inteligentní"
      },
      "J": {
        "otazka": "Doplň i/í/y/ý: jaz_k (mluvíme jím a ochutnáváme)",
        "odpoved": "jazyk"
      },
      "K": {
        "otazka": "Doplň i/í/y/ý: kob_la (samice koně)",
        "odpoved": "kobyla"
      },
      "L": {
        "otazka": "Doplň i/í/y/ý: l_pa (strom s voňavými květy)",
        "odpoved": "lípa"
      },
      "M": {
        "otazka": "Doplň i/í/y/ý: m_č (kulatá hračka na sport)",
        "odpoved": "míč"
      },
      "N": {
        "otazka": "Doplň i/í/y/ý: nádob_ (talíře a hrnce)",
        "odpoved": "nádobí"
      },
      "O": {
        "otazka": "Doplň i/í/y/ý: op_ce (zvíře, které šplhá po stromech)",
        "odpoved": "opice"
      },
      "P": {
        "otazka": "Doplň i/í/y/ý: p_seň (skladba ke zpívání)",
        "odpoved": "píseň"
      },
      "R": {
        "otazka": "Doplň i/í/y/ý: ryb_z (drobné červené nebo černé plody)",
        "odpoved": "rybíz"
      },
      "S": {
        "otazka": "Doplň i/í/y/ý: s_la (schopnost zvednout něco těžkého)",
        "odpoved": "síla"
      },
      "T": {
        "otazka": "Doplň i/í/y/ý: tul_pán (jarní květina)",
        "odpoved": "tulipán"
      },
      "U": {
        "otazka": "Doplň i/í/y/ý: ul_ce (cesta mezi domy ve městě)",
        "odpoved": "ulice"
      },
      "V": {
        "otazka": "Doplň i/í/y/ý: v_tr (fouká a ohýbá stromy)",
        "odpoved": "vítr"
      },
      "W": {
        "otazka": "Doplň i/í/y/ý: webov_ (týkající se webu)",
        "odpoved": "webový"
      },
      "Y": {
        "otazka": "Doplň i/í/y/ý: yps_lon (název písmena Y)",
        "odpoved": "ypsilon"
      },
      "Z": {
        "otazka": "Doplň i/í/y/ý: z_ma (nejchladnější roční období)",
        "odpoved": "zima"
      },
      "Ž": {
        "otazka": "Doplň i/í/y/ý: žv_kačka (žvýká se, ale nepolyká)",
        "odpoved": "žvýkačka"
      }
    }
  },
  {
    "tema": "Vyjmenovaná slova",
    "nazev": "Vyjmenovaná slova 2",
    "otazky": {
      "A": {
        "otazka": "Doplň i/í/y/ý: as_ (pravděpodobně; možná)",
        "odpoved": "asi"
      },
      "B": {
        "otazka": "Doplň i/í/y/ý: b_t (místo, kde někdo bydlí)",
        "odpoved": "byt"
      },
      "C": {
        "otazka": "Doplň i/í/y/ý: čip_ (malé elektronické součástky v počítači)",
        "odpoved": "čipy"
      },
      "D": {
        "otazka": "Doplň i/í/y/ý: dv_řka (malé dveře)",
        "odpoved": "dvířka"
      },
      "E": {
        "otazka": "Doplň i/í/y/ý: el_xír (kouzelný nápoj)",
        "odpoved": "elixír"
      },
      "F": {
        "otazka": "Doplň i/í/y/ý: fyz_ka (věda zkoumající přírodu a pohyb)",
        "odpoved": "fyzika"
      },
      "G": {
        "otazka": "Doplň i/í/y/ý: gólov_ (týkající se gólu)",
        "odpoved": "gólový"
      },
      "H": {
        "otazka": "Doplň i/í/y/ý: hm_z (např. moucha, včela a mravenec)",
        "odpoved": "hmyz"
      },
      "CH": {
        "otazka": "Doplň i/í/y/ý: chvál_t (říkat, že je někdo nebo něco dobré)",
        "odpoved": "chválit"
      },
      "I": {
        "otazka": "Doplň i/í/y/ý: insp_race (nápad, který někoho podnítí k tvorbě)",
        "odpoved": "inspirace"
      },
      "J": {
        "otazka": "Doplň i/í/y/ý: jabl_čko (malé jablko)",
        "odpoved": "jablíčko"
      },
      "K": {
        "otazka": "Doplň i/í/y/ý: kv_tko (malý květ)",
        "odpoved": "kvítko"
      },
      "L": {
        "otazka": "Doplň i/í/y/ý: l_že (jezdí se na nich po sněhu)",
        "odpoved": "lyže"
      },
      "M": {
        "otazka": "Doplň i/í/y/ý: m_š (malé zvíře s dlouhým ocasem)",
        "odpoved": "myš"
      },
      "N": {
        "otazka": "Doplň i/í/y/ý: náb_tek (stůl, skříň a postel)",
        "odpoved": "nábytek"
      },
      "O": {
        "otazka": "Doplň i/í/y/ý: ol_va (plod olivovníku)",
        "odpoved": "oliva"
      },
      "P": {
        "otazka": "Doplň i/í/y/ý: p_tel (velký vak na brambory)",
        "odpoved": "pytel"
      },
      "R": {
        "otazka": "Doplň i/í/y/ý: rychl_ (opak pomalého)",
        "odpoved": "rychlý"
      },
      "S": {
        "otazka": "Doplň i/í/y/ý: s_r (výrobek z mléka)",
        "odpoved": "sýr"
      },
      "T": {
        "otazka": "Doplň i/í/y/ý: telev_ze (přístroj na sledování pořadů)",
        "odpoved": "televize"
      },
      "U": {
        "otazka": "Doplň i/í/y/ý: um_t (očistit vodou, např. ruce)",
        "odpoved": "umýt"
      },
      "V": {
        "otazka": "Doplň i/í/y/ý: v_dra (zvíře žijící u řek)",
        "odpoved": "vydra"
      },
      "W": {
        "otazka": "Doplň i/í/y/ý: westernov_ (jako ve filmu z Divokého západu)",
        "odpoved": "westernový"
      },
      "Y": {
        "otazka": "Doplň i/í/y/ý: yps_lon (písmeno, které píšeme např. ve slově myš)",
        "odpoved": "ypsilon"
      },
      "Z": {
        "otazka": "Doplň i/í/y/ý: z_tra (den po dnešku)",
        "odpoved": "zítra"
      },
      "Ž": {
        "otazka": "Doplň i/í/y/ý: žaluz_e (zakrývá okno a reguluje světlo)",
        "odpoved": "žaluzie"
      }
    }
  },
  {
    "tema": "Vyjmenovaná slova",
    "nazev": "Vyjmenovaná slova 3",
    "otazky": {
      "A": {
        "otazka": "Doplň i/í/y/ý: atomov_ (týkající se atomu)",
        "odpoved": "atomový"
      },
      "B": {
        "otazka": "Doplň i/í/y/ý: b_lina (léčivá rostlina)",
        "odpoved": "bylina"
      },
      "C": {
        "otazka": "Doplň i/í/y/ý: citl_vý (jemný; snadno se ho něco dotkne)",
        "odpoved": "citlivý"
      },
      "D": {
        "otazka": "Doplň i/í/y/ý: dospěl_ (člověk, který už není dítě)",
        "odpoved": "dospělý"
      },
      "E": {
        "otazka": "Doplň i/í/y/ý: ep_demie (rychlé šíření nemoci)",
        "odpoved": "epidemie"
      },
      "F": {
        "otazka": "Doplň i/í/y/ý: fantaz_e (představivost)",
        "odpoved": "fantazie"
      },
      "G": {
        "otazka": "Doplň i/í/y/ý: gazel_ (patřící gazele)",
        "odpoved": "gazelí"
      },
      "H": {
        "otazka": "Doplň i/í/y/ý: hb_tý (rychlý a obratný)",
        "odpoved": "hbitý"
      },
      "CH": {
        "otazka": "Doplň i/í/y/ý: chl_vek (malý chlév pro zvířata)",
        "odpoved": "chlívek"
      },
      "I": {
        "otazka": "Doplň i/í/y/ý: iniciál_ (počáteční písmena jména)",
        "odpoved": "iniciály"
      },
      "J": {
        "otazka": "Doplň i/í/y/ý: jev_ště (místo v divadle, kde hrají herci)",
        "odpoved": "jeviště"
      },
      "K": {
        "otazka": "Doplň i/í/y/ý: kop_to (tvrdé zakončení nohy koně)",
        "odpoved": "kopyto"
      },
      "L": {
        "otazka": "Doplň i/í/y/ý: l_ška (rezavé zvíře s huňatým ocasem)",
        "odpoved": "liška"
      },
      "M": {
        "otazka": "Doplň i/í/y/ý: m_dlo (používá se při mytí rukou)",
        "odpoved": "mýdlo"
      },
      "N": {
        "otazka": "Doplň i/í/y/ý: netop_r (létající savec, aktivní hlavně v noci)",
        "odpoved": "netopýr"
      },
      "O": {
        "otazka": "Doplň i/í/y/ý: ob_vatel (člověk, který někde bydlí)",
        "odpoved": "obyvatel"
      },
      "P": {
        "otazka": "Doplň i/í/y/ý: p_l (žlutý prášek z květů, který přenášejí včely)",
        "odpoved": "pyl"
      },
      "R": {
        "otazka": "Doplň i/í/y/ý: rozb_tý (poškozený rozbitím)",
        "odpoved": "rozbitý"
      },
      "S": {
        "otazka": "Doplň i/í/y/ý: s_n (chlapec svých rodičů)",
        "odpoved": "syn"
      },
      "T": {
        "otazka": "Doplň i/í/y/ý: tělocv_k (školní předmět se sportem)",
        "odpoved": "tělocvik"
      },
      "U": {
        "otazka": "Doplň i/í/y/ý: ub_tování (místo, kde se na cestách přespává)",
        "odpoved": "ubytování"
      },
      "V": {
        "otazka": "Doplň i/í/y/ý: v_soký (opak nízkého)",
        "odpoved": "vysoký"
      },
      "W": {
        "otazka": "Doplň i/í/y/ý: wattov_ (týkající se wattu, jednotky výkonu)",
        "odpoved": "wattový"
      },
      "Y": {
        "otazka": "Doplň i/í/y/ý: yps_lon (název písmena, které je ve slově „syn“)",
        "odpoved": "ypsilon"
      },
      "Z": {
        "otazka": "Doplň i/í/y/ý: zv_ře (např. pes, kočka nebo kůň)",
        "odpoved": "zvíře"
      },
      "Ž": {
        "otazka": "Doplň i/í/y/ý: životop_s (text o životě člověka)",
        "odpoved": "životopis"
      }
    }
  },
  {
    "tema": "Vyjmenovaná slova",
    "nazev": "Vyjmenovaná slova 4",
    "otazky": {
      "A": {
        "otazka": "Doplň i/í/y/ý: az_l (útočiště pro člověka v nebezpečí)",
        "odpoved": "azyl"
      },
      "B": {
        "otazka": "Doplň i/í/y/ý: b_strý (chytrý a pohotový)",
        "odpoved": "bystrý"
      },
      "C": {
        "otazka": "Doplň i/í/y/ý: civ_lní (nevojenský; obyčejný)",
        "odpoved": "civilní"
      },
      "D": {
        "otazka": "Doplň i/í/y/ý: dřív_ (dřevo na topení)",
        "odpoved": "dříví"
      },
      "E": {
        "otazka": "Doplň i/í/y/ý: ekonom_cký (týkající se hospodářství a peněz)",
        "odpoved": "ekonomický"
      },
      "F": {
        "otazka": "Doplň i/í/y/ý: fyz_k (vědec zkoumající přírodu a pohyb)",
        "odpoved": "fyzik"
      },
      "G": {
        "otazka": "Doplň i/í/y/ý: gymnáz_um (střední škola)",
        "odpoved": "gymnázium"
      },
      "H": {
        "otazka": "Doplň i/í/y/ý: hlem_žď (šnek s ulitou)",
        "odpoved": "hlemýžď"
      },
      "CH": {
        "otazka": "Doplň i/í/y/ý: chm_ří (jemné peříčko nebo chloupky)",
        "odpoved": "chmýří"
      },
      "I": {
        "otazka": "Doplň i/í/y/ý: im_tovat (napodobovat)",
        "odpoved": "imitovat"
      },
      "J": {
        "otazka": "Doplň i/í/y/ý: jel_kož (protože)",
        "odpoved": "jelikož"
      },
      "K": {
        "otazka": "Doplň i/í/y/ý: klop_tat (zakopávat při chůzi)",
        "odpoved": "klopýtat"
      },
      "L": {
        "otazka": "Doplň i/í/y/ý: l_ko (vláknitá část pod kůrou stromu)",
        "odpoved": "lýko"
      },
      "M": {
        "otazka": "Doplň i/í/y/ý: m_slet (přemýšlet)",
        "odpoved": "myslet"
      },
      "N": {
        "otazka": "Doplň i/í/y/ý: naz_vat se (jmenovat se)",
        "odpoved": "nazývat se"
      },
      "O": {
        "otazka": "Doplň i/í/y/ý: ob_čej (zvyk)",
        "odpoved": "obyčej"
      },
      "P": {
        "otazka": "Doplň i/í/y/ý: p_cha (přílišná hrdost)",
        "odpoved": "pýcha"
      },
      "R": {
        "otazka": "Doplň i/í/y/ý: rostl_na (např. květina, keř nebo strom)",
        "odpoved": "rostlina"
      },
      "S": {
        "otazka": "Doplň i/í/y/ý: sl_šet (vnímat ušima)",
        "odpoved": "slyšet"
      },
      "T": {
        "otazka": "Doplň i/í/y/ý: trampol_na (pružná plocha na skákání)",
        "odpoved": "trampolína"
      },
      "U": {
        "otazka": "Doplň i/í/y/ý: us_chat (stávat se suchým)",
        "odpoved": "usychat"
      },
      "V": {
        "otazka": "Doplň i/í/y/ý: v_r (velká sova s „oušky“)",
        "odpoved": "výr"
      },
      "W": {
        "otazka": "Doplň i/í/y/ý: wrestl_ng (zápasnický sport)",
        "odpoved": "wrestling"
      },
      "X": {
        "otazka": "Doplň i/í/y/ý: xyl_tol (sladidlo, např. v některých žvýkačkách)",
        "odpoved": "xylitol"
      },
      "Y": {
        "otazka": "Doplň i/í/y/ý: yps_lon (řecké písmeno pro hlásku y)",
        "odpoved": "ypsilon"
      },
      "Z": {
        "otazka": "Doplň i/í/y/ý: zb_tek (to, co zbude)",
        "odpoved": "zbytek"
      },
      "Ž": {
        "otazka": "Doplň i/í/y/ý: žv_kat (rozmělňovat potravu v ústech)",
        "odpoved": "žvýkat"
      }
    }
  },
  {
    "tema": "Shopping",
    "nazev": "Shopping 1",
    "otazky": {
      "A": {
        "otazka": "Značka zmrzlin s logem ve tvaru srdce",
        "odpoved": "Algida"
      },
      "B": {
        "otazka": "Tvrdé ovocné bonbony v sáčku",
        "odpoved": "Bon Pari"
      },
      "C": {
        "otazka": "Černá sladká limonáda v červené plechovce",
        "odpoved": "Coca-Cola"
      },
      "D": {
        "otazka": "Značka jogurtů Activia",
        "odpoved": "Danone"
      },
      "E": {
        "otazka": "Česká značka müsli a ovesných kaší",
        "odpoved": "Emco"
      },
      "F": {
        "otazka": "Pomerančová limonáda od Coca-Coly",
        "odpoved": "Fanta"
      },
      "G": {
        "otazka": "Kakao na přípravu teplého mléčného nápoje",
        "odpoved": "Granko"
      },
      "H": {
        "otazka": "Značka gumových medvídků",
        "odpoved": "Haribo"
      },
      "CH": {
        "otazka": "Značka lízátek na špejli",
        "odpoved": "Chupa Chups"
      },
      "I": {
        "otazka": "Anglický název ledového čaje",
        "odpoved": "Ice Tea"
      },
      "J": {
        "otazka": "Dětský ovocný nápoj v malé lahvičce",
        "odpoved": "Jupík"
      },
      "K": {
        "otazka": "Česká tmavá limonáda s bylinkami",
        "odpoved": "Kofola"
      },
      "L": {
        "otazka": "Barevné čokoládové bonbony",
        "odpoved": "Lentilky"
      },
      "M": {
        "otazka": "Fialová značka čokolády s krávou",
        "odpoved": "Milka"
      },
      "N": {
        "otazka": "Čokoládovo-oříšková pomazánka",
        "odpoved": "Nutella"
      },
      "O": {
        "otazka": "Černé sušenky s bílou náplní",
        "odpoved": "Oreo"
      },
      "P": {
        "otazka": "Smetanový dezert v kelímku",
        "odpoved": "Pribináček"
      },
      "Q": {
        "otazka": "Drobné semínko vařené jako příloha",
        "odpoved": "Quinoa"
      },
      "R": {
        "otazka": "Slovenská pramenitá voda v lahvi",
        "odpoved": "Rajec"
      },
      "S": {
        "otazka": "Čirá citronovo-limetková limonáda",
        "odpoved": "Sprite"
      },
      "T": {
        "otazka": "Slovenská oplatka v barevném obalu",
        "odpoved": "Tatranka"
      },
      "U": {
        "otazka": "Sýr s kouřovou chutí",
        "odpoved": "Uzený sýr"
      },
      "V": {
        "otazka": "Hroznová limonáda ze Slovenska",
        "odpoved": "Vinea"
      },
      "W": {
        "otazka": "Značka křehkých chlebů knäckebrot",
        "odpoved": "Wasa"
      },
      "Y": {
        "otazka": "Značka jogurtů s květinou v logu",
        "odpoved": "Yoplait"
      },
      "Z": {
        "otazka": "Značka dezertů Monte",
        "odpoved": "Zott"
      },
      "Ž": {
        "otazka": "Sladkost, kterou žvýkáš a nepolykáš",
        "odpoved": "Žvýkačky"
      }
    }
  },
  {
    "tema": "Shopping",
    "nazev": "Shopping 2",
    "otazky": {
      "A": {
        "otazka": "Malý jogurtový nápoj v lahvičce",
        "odpoved": "Actimel"
      },
      "B": {
        "otazka": "Snídaňové sušenky od Opavie",
        "odpoved": "Bebe"
      },
      "C": {
        "otazka": "Ovocný nápoj ve stříbrném sáčku s brčkem",
        "odpoved": "Capri-Sun"
      },
      "D": {
        "otazka": "Čokoládová oplatka od Orionu",
        "odpoved": "Deli"
      },
      "E": {
        "otazka": "Polotvrdý sýr, často na toast",
        "odpoved": "Eidam"
      },
      "F": {
        "otazka": "Kulatá oplatka obalená čokoládou",
        "odpoved": "Fidorka"
      },
      "G": {
        "otazka": "Holandský polotvrdý sýr",
        "odpoved": "Gouda"
      },
      "H": {
        "otazka": "Oplatka s arašídovou náplní",
        "odpoved": "Horalka"
      },
      "CH": {
        "otazka": "Značka brambůrků a snacků",
        "odpoved": "Chio"
      },
      "I": {
        "otazka": "Nápoj pro sportovce s minerály",
        "odpoved": "Iontový nápoj"
      },
      "J": {
        "otazka": "Zakysaný mléčný výrobek v kelímku",
        "odpoved": "Jogurt"
      },
      "K": {
        "otazka": "Čokoládové tyčinky lámací na prsty",
        "odpoved": "KitKat"
      },
      "L": {
        "otazka": "Měkký tvarohový sýr na mazání",
        "odpoved": "Lučina"
      },
      "M": {
        "otazka": "Zmrzlina na špejli obalená čokoládou",
        "odpoved": "Magnum"
      },
      "N": {
        "otazka": "Kakao s králíkem na obalu",
        "odpoved": "Nesquik"
      },
      "O": {
        "otazka": "Značka žvýkaček bez cukru",
        "odpoved": "Orbit"
      },
      "P": {
        "otazka": "Bramborové chipsy ve vysoké tubě",
        "odpoved": "Pringles"
      },
      "Q": {
        "otazka": "Mexická tortilla zapečená se sýrem",
        "odpoved": "Quesadilla"
      },
      "R": {
        "otazka": "Bílé kokosové kuličky s mandlí",
        "odpoved": "Raffaello"
      },
      "S": {
        "otazka": "Tyčinka s karamelem, arašídy a čokoládou",
        "odpoved": "Snickers"
      },
      "T": {
        "otazka": "Trojúhelníková čokoláda ze Švýcarska",
        "odpoved": "Toblerone"
      },
      "U": {
        "otazka": "Růžová ryba s kouřovou chutí",
        "odpoved": "Uzený losos"
      },
      "V": {
        "otazka": "Značka polévek v sáčku",
        "odpoved": "Vitana"
      },
      "W": {
        "otazka": "Karamelové bonbony ve zlatém obalu",
        "odpoved": "Werther's Original"
      },
      "Y": {
        "otazka": "Malý probiotický nápoj v lahvičce",
        "odpoved": "Yakult"
      },
      "Z": {
        "otazka": "Mražená sladkost na špejli i v kornoutu",
        "odpoved": "Zmrzlina"
      },
      "Ž": {
        "otazka": "Měkké barevné bonbony, například medvídci",
        "odpoved": "Želé bonbony"
      }
    }
  },
  {
    "tema": "Shopping",
    "nazev": "Shopping 3",
    "otazky": {
      "A": {
        "otazka": "Tropické ovoce s tvrdou slupkou a chocholem",
        "odpoved": "Ananas"
      },
      "B": {
        "otazka": "Piškotový medvídek s náplní",
        "odpoved": "Brumík"
      },
      "C": {
        "otazka": "Skořicové cereálie do mléka",
        "odpoved": "Cini Minis"
      },
      "D": {
        "otazka": "Kulatá smažená sladkost s dírou",
        "odpoved": "Donut"
      },
      "E": {
        "otazka": "Sýr s velkými dírami",
        "odpoved": "Ementál"
      },
      "F": {
        "otazka": "Značka kyselých želé bonbonů",
        "odpoved": "Fini"
      },
      "G": {
        "otazka": "Gumové bonbony ve tvaru medvídků",
        "odpoved": "Gumídci"
      },
      "H": {
        "otazka": "Houska s masovou plackou a zeleninou",
        "odpoved": "Hamburger"
      },
      "CH": {
        "otazka": "Hamburger se sýrem",
        "odpoved": "Cheeseburger"
      },
      "I": {
        "otazka": "Nudle zalévané horkou vodou",
        "odpoved": "Instantní nudle"
      },
      "J": {
        "otazka": "Nápoj z vylisovaných jablek",
        "odpoved": "Jablečný džus"
      },
      "K": {
        "otazka": "Oplatka s mléčno-oříškovou náplní",
        "odpoved": "Kinder Bueno"
      },
      "L": {
        "otazka": "Značka brambůrků v sáčku",
        "odpoved": "Lay's"
      },
      "M": {
        "otazka": "Známá česká minerální voda",
        "odpoved": "Mattoni"
      },
      "N": {
        "otazka": "Zmrzlina na dřívku",
        "odpoved": "Nanuk"
      },
      "O": {
        "otazka": "Čaj z kousků ovoce, například jahodový",
        "odpoved": "Ovocný čaj"
      },
      "P": {
        "otazka": "Tmavá limonáda v modré plechovce",
        "odpoved": "Pepsi"
      },
      "Q": {
        "otazka": "Slaný koláč s vejci a sýrem",
        "odpoved": "Quiche"
      },
      "R": {
        "otazka": "Sušené hrozny v müsli",
        "odpoved": "Rozinky"
      },
      "S": {
        "otazka": "Hustý nápoj z rozmixovaného ovoce",
        "odpoved": "Smoothie"
      },
      "T": {
        "otazka": "Dvě sušenky s karamelem v čokoládě",
        "odpoved": "Twix"
      },
      "U": {
        "otazka": "Salám nebo klobása obecně jedním slovem",
        "odpoved": "Uzenina"
      },
      "V": {
        "otazka": "Zmrzlina s chutí vanilky",
        "odpoved": "Vanilková zmrzlina"
      },
      "W": {
        "otazka": "Nudle na smažení v hluboké pánvi",
        "odpoved": "Wok nudle"
      },
      "Y": {
        "otazka": "Značka instantních nudlí v barevném sáčku",
        "odpoved": "Yum Yum"
      },
      "Z": {
        "otazka": "Oplatky od Opavie, například oříškové",
        "odpoved": "Zlaté oplatky"
      },
      "Ž": {
        "otazka": "Tmavý chléb z žitné mouky",
        "odpoved": "Žitný chléb"
      }
    }
  },
  {
    "tema": "Shopping",
    "nazev": "Shopping 4",
    "otazky": {
      "A": {
        "otazka": "Zelené ovoce s velkou peckou",
        "odpoved": "Avokádo"
      },
      "B": {
        "otazka": "Značka českých brambůrků",
        "odpoved": "Bohemia"
      },
      "C": {
        "otazka": "Sladkost z kakaových bobů",
        "odpoved": "Čokoláda"
      },
      "D": {
        "otazka": "Ovocná šťáva v krabici",
        "odpoved": "Džus"
      },
      "E": {
        "otazka": "Bonbony na osvěžení dechu a krku",
        "odpoved": "Eukalyptové bonbony"
      },
      "F": {
        "otazka": "Ovesná tyčinka s medem nebo sirupem",
        "odpoved": "Flapjack"
      },
      "G": {
        "otazka": "Křupavé müsli pečené v troubě",
        "odpoved": "Granola"
      },
      "H": {
        "otazka": "Bílý plísňový sýr podobný camembertu",
        "odpoved": "Hermelín"
      },
      "CH": {
        "otazka": "Tenké smažené plátky brambor",
        "odpoved": "Chipsy"
      },
      "I": {
        "otazka": "Červený čaj z květů ibišku",
        "odpoved": "Ibiškový čaj"
      },
      "J": {
        "otazka": "Sirup na ředění vodou",
        "odpoved": "Jupí"
      },
      "K": {
        "otazka": "Oplatka s mléčnou a oříškovou náplní",
        "odpoved": "Knoppers"
      },
      "L": {
        "otazka": "Švýcarská značka čokolády",
        "odpoved": "Lindt"
      },
      "M": {
        "otazka": "Tyčinka s karamelem a nugátem",
        "odpoved": "Mars"
      },
      "N": {
        "otazka": "Těstoviny do polévky i na smažení",
        "odpoved": "Nudle"
      },
      "O": {
        "otazka": "Silně vonící sýr z Olomouce",
        "odpoved": "Olomoucké tvarůžky"
      },
      "P": {
        "otazka": "Kulaté těsto se sýrem a rajčaty",
        "odpoved": "Pizza"
      },
      "Q": {
        "otazka": "Salát z drobných semínek a zeleniny",
        "odpoved": "Quinoa salát"
      },
      "R": {
        "otazka": "Kaše z rýže a mléka",
        "odpoved": "Rýžová kaše"
      },
      "S": {
        "otazka": "Uzenina krájená na chléb",
        "odpoved": "Salám"
      },
      "T": {
        "otazka": "Tenká mexická placka",
        "odpoved": "Tortilla"
      },
      "U": {
        "otazka": "Nakládané špekáčky s cibulí",
        "odpoved": "Utopenci"
      },
      "V": {
        "otazka": "Sladké pečivo s mřížkovým vzorem",
        "odpoved": "Vafle"
      },
      "W": {
        "otazka": "Zelená pálivá pasta k sushi",
        "odpoved": "Wasabi"
      },
      "Y": {
        "otazka": "Limonáda z japonského citrusu",
        "odpoved": "Yuzu limonáda"
      },
      "Z": {
        "otazka": "Hřejivý čaj z pálivého kořene",
        "odpoved": "Zázvorový čaj"
      },
      "Ž": {
        "otazka": "Bílé houby pěstované na pizzu",
        "odpoved": "Žampiony"
      }
    }
  },
  {
    "tema": "Matematika",
    "nazev": "Matematika 1",
    "otazky": {
      "A": {
        "otazka": "Kolik je 3/4 z 20?",
        "odpoved": "15"
      },
      "B": {
        "otazka": "Kolik je 7 × 8?",
        "odpoved": "56"
      },
      "C": {
        "otazka": "Kolik je 96 : 8?",
        "odpoved": "12"
      },
      "D": {
        "otazka": "Kolik je 1/2 z 50?",
        "odpoved": "25"
      },
      "E": {
        "otazka": "Kolik je 10 % z 80?",
        "odpoved": "8"
      },
      "F": {
        "otazka": "Kolik je 9 × 6?",
        "odpoved": "54"
      },
      "G": {
        "otazka": "Kolik je 125 : 5?",
        "odpoved": "25"
      },
      "H": {
        "otazka": "Kolik je 2/3 z 30?",
        "odpoved": "20"
      },
      "CH": {
        "otazka": "Kolik je 13 × 4?",
        "odpoved": "52"
      },
      "I": {
        "otazka": "Kolik je 1/4 + 1/4? Odpověz zlomkem v základním tvaru.",
        "odpoved": "1/2"
      },
      "J": {
        "otazka": "Kolik je 50 % z 36?",
        "odpoved": "18"
      },
      "K": {
        "otazka": "Kolik je 81 : 9?",
        "odpoved": "9"
      },
      "L": {
        "otazka": "Kolik je 12 × 5?",
        "odpoved": "60"
      },
      "M": {
        "otazka": "Kolik je 5/6 z 42?",
        "odpoved": "35"
      },
      "N": {
        "otazka": "Kolik je 200 : 4?",
        "odpoved": "50"
      },
      "O": {
        "otazka": "Kolik je 25 % z 60?",
        "odpoved": "15"
      },
      "P": {
        "otazka": "Kolik je 8 × 9?",
        "odpoved": "72"
      },
      "Q": {
        "otazka": "Kolik je 3/5 z 25?",
        "odpoved": "15"
      },
      "R": {
        "otazka": "Kolik je 72 : 6?",
        "odpoved": "12"
      },
      "S": {
        "otazka": "Kolik je 1/3 z 27?",
        "odpoved": "9"
      },
      "T": {
        "otazka": "Kolik je 15 × 3?",
        "odpoved": "45"
      },
      "U": {
        "otazka": "Kolik je 20 % z 50?",
        "odpoved": "10"
      },
      "V": {
        "otazka": "Kolik je 4/7 z 28?",
        "odpoved": "16"
      },
      "W": {
        "otazka": "Kolik je 63 : 7?",
        "odpoved": "9"
      },
      "X": {
        "otazka": "Kolik je 11 × 11?",
        "odpoved": "121"
      },
      "Y": {
        "otazka": "Kolik je 1/5 z 100?",
        "odpoved": "20"
      },
      "Z": {
        "otazka": "Zkrať zlomek 2/4 na základní tvar.",
        "odpoved": "1/2"
      },
      "Ž": {
        "otazka": "V krabici je 90 pastelek. Rozdělíš je rovným dílem mezi 10 dětí. Kolik pastelek dostane každé dítě?",
        "odpoved": "9"
      }
    }
  },
  {
    "tema": "Matematika",
    "nazev": "Matematika 2",
    "otazky": {
      "A": {
        "otazka": "Kolik je 1/2 + 1/4? Odpověz zlomkem v základním tvaru.",
        "odpoved": "3/4"
      },
      "B": {
        "otazka": "Kolik je 17 × 6?",
        "odpoved": "102"
      },
      "C": {
        "otazka": "Kolik je 156 : 12?",
        "odpoved": "13"
      },
      "D": {
        "otazka": "Kolik je 3/8 z 64?",
        "odpoved": "24"
      },
      "E": {
        "otazka": "Kolik je 30 % z 90?",
        "odpoved": "27"
      },
      "F": {
        "otazka": "Kolik je 2,5 × 4?",
        "odpoved": "10"
      },
      "G": {
        "otazka": "Kolik je 5/6 − 1/6? Odpověz zlomkem v základním tvaru.",
        "odpoved": "2/3"
      },
      "H": {
        "otazka": "Kolik je 240 : 15?",
        "odpoved": "16"
      },
      "CH": {
        "otazka": "Kolik je 19 × 5?",
        "odpoved": "95"
      },
      "I": {
        "otazka": "Kolik je 7/10 z 70?",
        "odpoved": "49"
      },
      "J": {
        "otazka": "Kolik je 75 % z 40?",
        "odpoved": "30"
      },
      "K": {
        "otazka": "Kolik je 1,2 + 3,8?",
        "odpoved": "5"
      },
      "L": {
        "otazka": "Zkrať zlomek 9/12 na základní tvar.",
        "odpoved": "3/4"
      },
      "M": {
        "otazka": "Kolik je 14 × 7?",
        "odpoved": "98"
      },
      "N": {
        "otazka": "Kolik je 300 : 25?",
        "odpoved": "12"
      },
      "O": {
        "otazka": "Kolik je 4/9 z 81?",
        "odpoved": "36"
      },
      "P": {
        "otazka": "Kolik je 5 % z 200?",
        "odpoved": "10"
      },
      "Q": {
        "otazka": "Kolik je 2/5 + 1/5? Odpověz zlomkem v základním tvaru.",
        "odpoved": "3/5"
      },
      "R": {
        "otazka": "Kolik je 18 × 9?",
        "odpoved": "162"
      },
      "S": {
        "otazka": "Kolik je 7,5 : 5?",
        "odpoved": "1,5"
      },
      "T": {
        "otazka": "Kolik je 6/7 z 49?",
        "odpoved": "42"
      },
      "U": {
        "otazka": "Kolik je 60 % z 75?",
        "odpoved": "45"
      },
      "V": {
        "otazka": "Kolik je 1 − 1/3? Odpověz zlomkem v základním tvaru.",
        "odpoved": "2/3"
      },
      "W": {
        "otazka": "Kolik je 132 : 11?",
        "odpoved": "12"
      },
      "X": {
        "otazka": "Kolik je 25 × 8?",
        "odpoved": "200"
      },
      "Y": {
        "otazka": "Kolik je 3/10 z 150?",
        "odpoved": "45"
      },
      "Z": {
        "otazka": "Kolik je 4,6 − 1,9?",
        "odpoved": "2,7"
      },
      "Ž": {
        "otazka": "Zkrať zlomek 14/21 na základní tvar.",
        "odpoved": "2/3"
      }
    }
  },
  {
    "tema": "Matematika",
    "nazev": "Matematika 3",
    "otazky": {
      "A": {
        "otazka": "V krabici je 48 bonbonů. Petra sní 1/4 z nich. Kolik bonbonů sní?",
        "odpoved": "12"
      },
      "B": {
        "otazka": "Kolik je 23 × 8?",
        "odpoved": "184"
      },
      "C": {
        "otazka": "Kolik je 420 : 14?",
        "odpoved": "30"
      },
      "D": {
        "otazka": "Kolik je 5/8 z 80?",
        "odpoved": "50"
      },
      "E": {
        "otazka": "Kolik je 40 % z 120?",
        "odpoved": "48"
      },
      "F": {
        "otazka": "Kolik je 3/4 + 1/8? Odpověz zlomkem v základním tvaru.",
        "odpoved": "7/8"
      },
      "G": {
        "otazka": "Kolik je 6,4 : 8?",
        "odpoved": "0,8"
      },
      "H": {
        "otazka": "Kolik je 27 × 6?",
        "odpoved": "162"
      },
      "CH": {
        "otazka": "Kolik je 7/12 z 60?",
        "odpoved": "35"
      },
      "I": {
        "otazka": "Kolik je 15 % z 200?",
        "odpoved": "30"
      },
      "J": {
        "otazka": "Kolik je 8/9 − 2/9? Odpověz zlomkem v základním tvaru.",
        "odpoved": "2/3"
      },
      "K": {
        "otazka": "Kolik je 315 : 9?",
        "odpoved": "35"
      },
      "L": {
        "otazka": "Kolik je 1,75 + 2,25?",
        "odpoved": "4"
      },
      "M": {
        "otazka": "Kolik je 11/15 z 45?",
        "odpoved": "33"
      },
      "N": {
        "otazka": "Kolik je 90 % z 70?",
        "odpoved": "63"
      },
      "O": {
        "otazka": "Kolik je 34 × 5?",
        "odpoved": "170"
      },
      "P": {
        "otazka": "Kolik je 2/3 z 99?",
        "odpoved": "66"
      },
      "Q": {
        "otazka": "Kolik je 25 % z 160?",
        "odpoved": "40"
      },
      "R": {
        "otazka": "Kolik je 5/6 + 1/12? Odpověz zlomkem v základním tvaru.",
        "odpoved": "11/12"
      },
      "S": {
        "otazka": "Kolik je 504 : 12?",
        "odpoved": "42"
      },
      "T": {
        "otazka": "Kolik je 9,6 − 4,8?",
        "odpoved": "4,8"
      },
      "U": {
        "otazka": "Kolik je 13/20 z 100?",
        "odpoved": "65"
      },
      "V": {
        "otazka": "Kolik je 45 % z 80?",
        "odpoved": "36"
      },
      "W": {
        "otazka": "Kolik je 29 × 7?",
        "odpoved": "203"
      },
      "X": {
        "otazka": "Kolik je 7/8 − 3/8? Odpověz zlomkem v základním tvaru.",
        "odpoved": "1/2"
      },
      "Y": {
        "otazka": "Kolik je 625 : 25?",
        "odpoved": "25"
      },
      "Z": {
        "otazka": "Zkrať zlomek 16/24 na základní tvar.",
        "odpoved": "2/3"
      },
      "Ž": {
        "otazka": "Auto jede rychlostí 60 km/h. Kolik kilometrů ujede za 3 hodiny?",
        "odpoved": "180"
      }
    }
  },
  {
    "tema": "Matematika",
    "nazev": "Matematika 4",
    "otazky": {
      "A": {
        "otazka": "Kolik je 7/12 + 1/6? Odpověz zlomkem v základním tvaru.",
        "odpoved": "3/4"
      },
      "B": {
        "otazka": "Kolik je 46 × 9?",
        "odpoved": "414"
      },
      "C": {
        "otazka": "Kolik je 936 : 18?",
        "odpoved": "52"
      },
      "D": {
        "otazka": "Kolik je 9/14 z 84?",
        "odpoved": "54"
      },
      "E": {
        "otazka": "Kolik je 35 % z 180?",
        "odpoved": "63"
      },
      "F": {
        "otazka": "Kolik je 4,8 × 5?",
        "odpoved": "24"
      },
      "G": {
        "otazka": "Kolik je 11/12 − 5/12? Odpověz zlomkem v základním tvaru.",
        "odpoved": "1/2"
      },
      "H": {
        "otazka": "Kolik je 17 × 13?",
        "odpoved": "221"
      },
      "CH": {
        "otazka": "Kolik je 5/9 z 108?",
        "odpoved": "60"
      },
      "I": {
        "otazka": "Kolik je 12,5 % z 80?",
        "odpoved": "10"
      },
      "J": {
        "otazka": "Kolik je 3/7 + 2/7? Odpověz zlomkem v základním tvaru.",
        "odpoved": "5/7"
      },
      "K": {
        "otazka": "Kolik je 840 : 24?",
        "odpoved": "35"
      },
      "L": {
        "otazka": "Kolik je 7,2 : 9?",
        "odpoved": "0,8"
      },
      "M": {
        "otazka": "Kolik je 15/16 z 64?",
        "odpoved": "60"
      },
      "N": {
        "otazka": "Kolik je 65 % z 200?",
        "odpoved": "130"
      },
      "O": {
        "otazka": "Kolik je 38 × 7?",
        "odpoved": "266"
      },
      "P": {
        "otazka": "Kolik je 4/5 − 1/10? Odpověz zlomkem v základním tvaru.",
        "odpoved": "7/10"
      },
      "Q": {
        "otazka": "Zkrať zlomek 27/36 na základní tvar.",
        "odpoved": "3/4"
      },
      "R": {
        "otazka": "Kolik je 672 : 16?",
        "odpoved": "42"
      },
      "S": {
        "otazka": "Kolik je 2,75 × 4?",
        "odpoved": "11"
      },
      "T": {
        "otazka": "Kolik je 8/15 z 90?",
        "odpoved": "48"
      },
      "U": {
        "otazka": "Kolik je 85 % z 60?",
        "odpoved": "51"
      },
      "V": {
        "otazka": "Kolik je 19 × 12?",
        "odpoved": "228"
      },
      "W": {
        "otazka": "Kolik je 5/6 − 1/3? Odpověz zlomkem v základním tvaru.",
        "odpoved": "1/2"
      },
      "X": {
        "otazka": "Kolik je 1000 : 125?",
        "odpoved": "8"
      },
      "Y": {
        "otazka": "Kolik je 13/25 z 200?",
        "odpoved": "104"
      },
      "Z": {
        "otazka": "Kolik je 6,25 + 3,75?",
        "odpoved": "10"
      },
      "Ž": {
        "otazka": "Kolik korun zaplatíš za 5 sešitů po 24 Kč a jednu tužku za 15 Kč?",
        "odpoved": "135"
      }
    }
  },
  {
    "tema": "Angličtina – humorná slova",
    "nazev": "Angličtina humorná 1",
    "otazky": {
      "A": {
        "otazka": "Zelené ovoce s velkou peckou uprostřed. Anglicky zní jako zaklínadlo na A.",
        "odpoved": "avocado (avokádo)"
      },
      "B": {
        "otazka": "Žluté ovoce, které loupou opice i děti. Anglicky se to říká dvakrát stejně vesele.",
        "odpoved": "banana (banán)"
      },
      "C": {
        "otazka": "Malý dortíček v papírovém košíčku s krémem navrchu. Anglicky je to hrníček a dort v jednom.",
        "odpoved": "cupcake (muffin/dortíček)"
      },
      "D": {
        "otazka": "Kulatá kobliha s dírou uprostřed a polevou navrchu. Anglicky zní jako do-nut.",
        "odpoved": "donut (kobliha)"
      },
      "E": {
        "otazka": "Největší zvíře na souši s chobotem a velkýma ušima. Anglicky zní jako slon v cirkuse.",
        "odpoved": "elephant (slon)"
      },
      "F": {
        "otazka": "Růžový pták, co stojí na jedné noze ve vodě. Anglicky zní jako tanec flamenco.",
        "odpoved": "flamingo (plameňák)"
      },
      "G": {
        "otazka": "Tiché chichotání, když tě něco moc rozesměje. Anglicky to zní přesně jako chichotání.",
        "odpoved": "giggle (chichotat se)"
      },
      "H": {
        "otazka": "Houska s masem, sýrem a zeleninou, co se sotva vejde do pusy. Anglicky zní jako město Hamburk.",
        "odpoved": "hamburger (hamburger)"
      },
      "CH": {
        "otazka": "Žlutá dobrota z mléka na pizzu i do sendviče. Anglicky začíná na ch a zní jako úsměv na fotce.",
        "odpoved": "cheese (sýr)"
      },
      "I": {
        "otazka": "Studená sladká dobrota v kornoutu, co v létě kape. Anglicky je to ledový krém.",
        "odpoved": "ice cream (zmrzlina)"
      },
      "J": {
        "otazka": "Průhledné mořské zvířátko jako deštník, co umí žahnout. Anglicky je to želé-ryba.",
        "odpoved": "jellyfish (medúza)"
      },
      "K": {
        "otazka": "Australské zvíře, co skáče na velkých nohách a nosí mládě v kapse. Anglicky zní jako klokan s K.",
        "odpoved": "kangaroo (klokan)"
      },
      "L": {
        "otazka": "Zvíře s dlouhým krkem z hor, co někdy plive. Anglicky se píše se dvěma L a zní jako lama.",
        "odpoved": "llama (lama)"
      },
      "M": {
        "otazka": "Zvíře, co skáče po stromech a miluje banány. Anglicky zní jako opičí chechtání.",
        "odpoved": "monkey (opice)"
      },
      "N": {
        "otazka": "Dlouhá tenká nudle v polévce, co se namotává na vidličku. Anglicky zní jako nudle, co se vlní.",
        "odpoved": "noodle (nudle)"
      },
      "O": {
        "otazka": "Mořské zvíře s osmi chapadly a přísavkami. Anglicky zní jako osm nohou v jednom slově.",
        "odpoved": "octopus (chobotnice)"
      },
      "P": {
        "otazka": "Kyselá okurka ve sklenici, co křupe mezi zuby. Anglicky zní jako okurka, co se směje.",
        "odpoved": "pickle (kyselá okurka)"
      },
      "Q": {
        "otazka": "Zvuk, který dělá kachna. Anglicky začíná na Q a zní přesně jako kvák.",
        "odpoved": "quack (kvák)"
      },
      "R": {
        "otazka": "Barevný oblouk na obloze po dešti. Anglicky je to dešťový luk.",
        "odpoved": "rainbow (duha)"
      },
      "S": {
        "otazka": "Dlouhé tenké těstoviny s rajčatovou omáčkou. Anglicky zní skoro jako česky.",
        "odpoved": "spaghetti (špagety)"
      },
      "T": {
        "otazka": "Zvíře s krunýřem, co chodí pomalu a žije dlouho. Anglicky zní jako želva v závodě.",
        "odpoved": "turtle (želva)"
      },
      "U": {
        "otazka": "Kouzelný kůň s jedním rohem na čele a duhovou hřívou. Anglicky zní jako jednorožec z pohádky.",
        "odpoved": "unicorn (jednorožec)"
      },
      "V": {
        "otazka": "Pohádkový pán s tesáky, co se bojí česneku a slunce. Anglicky zní skoro jako česky.",
        "odpoved": "vampire (upír)"
      },
      "W": {
        "otazka": "Kolébat se ze strany na stranu jako želé na talíři. Anglicky to zní přesně jako kolébání.",
        "odpoved": "wobble (kolébat se)"
      },
      "X": {
        "otazka": "Hudební nástroj z barevných dřívek, na které se ťuká paličkami. Anglicky začíná na X, ale čte se jako Z.",
        "odpoved": "xylophone (xylofon)"
      },
      "Y": {
        "otazka": "Bílý kyselý mléčný výrobek, třeba s jahodami. Anglicky zní skoro jako česky, jen s Y.",
        "odpoved": "yogurt (jogurt)"
      },
      "Z": {
        "otazka": "Černobíle pruhované zvíře podobné koni. Anglicky zní skoro jako česky.",
        "odpoved": "zebra (zebra)"
      }
    }
  },
  {
    "tema": "Angličtina – humorná slova",
    "nazev": "Angličtina humorná 2",
    "otazky": {
      "A": {
        "otazka": "Velký zubatý plaz z amerických bažin. Jeho anglické jméno hrčí jako dlouhý vlak.",
        "odpoved": "alligator (aligátor)"
      },
      "B": {
        "otazka": "Kulatá průhledná kulička z mýdla, která praskne, když se jí dotkneš. Anglicky zní jako bublání.",
        "odpoved": "bubble (bublina)"
      },
      "C": {
        "otazka": "Dlouhá zelená zelenina do salátu. Anglicky zní jako zaklínadlo, které se těžko vyslovuje.",
        "odpoved": "cucumber (okurka)"
      },
      "D": {
        "otazka": "Chytrý mořský savec, co skáče nad hladinou a píská. Anglicky zní skoro jako česky.",
        "odpoved": "dolphin (delfín)"
      },
      "E": {
        "otazka": "Fialová zelenina ve tvaru hrušky. Anglicky je to vajíčko a rostlina v jednom slově.",
        "odpoved": "eggplant (lilek)"
      },
      "F": {
        "otazka": "Zelené zvířátko, co skáče a kváká u rybníka. Anglicky zní jako jedno krátké kváknutí.",
        "odpoved": "frog (žába)"
      },
      "G": {
        "otazka": "Nejvyšší zvíře s dlouhým krkem a skvrnami. Anglicky zní jako žirafa s G na začátku.",
        "odpoved": "giraffe (žirafa)"
      },
      "H": {
        "otazka": "Malé zvířátko s bodlinami, co se stočí do klubíčka. Anglicky je to prasátko z živého plotu.",
        "odpoved": "hedgehog (ježek)"
      },
      "CH": {
        "otazka": "Pták, co snáší vajíčka a kdáká na dvoře. Anglicky začíná na ch a zní vesele.",
        "odpoved": "chicken (kuře/slepice)"
      },
      "I": {
        "otazka": "Domeček ze sněhových kostek, kde bydlí Eskymáci. Anglicky zní jako iglú s o navíc.",
        "odpoved": "igloo (iglú)"
      },
      "J": {
        "otazka": "Sladký nápoj z ovoce v krabičce s brčkem. Anglicky zní jako džus bez D.",
        "odpoved": "juice (džus)"
      },
      "K": {
        "otazka": "Šedé australské zvířátko, co objímá strom a jí listy. Anglicky zní skoro jako česky.",
        "odpoved": "koala (koala)"
      },
      "L": {
        "otazka": "Žluté kyselé ovoce do čaje, po kterém se šklebíš. Anglicky zní jako citron s L.",
        "odpoved": "lemon (citron)"
      },
      "M": {
        "otazka": "Houba z lesa, co roste po dešti a sbírá se do košíku. Anglicky zní jako měkký polštářek.",
        "odpoved": "mushroom (houba)"
      },
      "N": {
        "otazka": "Část obličeje, kterou čicháš a někdy kýcháš. Anglicky zní jako nos s dlouhým o.",
        "odpoved": "nose (nos)"
      },
      "O": {
        "otazka": "Oranžové kulaté ovoce, co se loupe a voní. Anglicky znamená i oranžovou barvu.",
        "odpoved": "orange (pomeranč)"
      },
      "P": {
        "otazka": "Černobílý pták, co nelétá, ale plave a klouže po ledu. Anglicky zní skoro jako česky.",
        "odpoved": "penguin (tučňák)"
      },
      "Q": {
        "otazka": "Paní s korunou, co vládne království. Anglicky začíná na Q a zní vznešeně.",
        "odpoved": "queen (královna)"
      },
      "R": {
        "otazka": "Dlouhoušaté zvíře, co skáče a jí mrkev. Anglicky zní jako králík, co poskakuje.",
        "odpoved": "rabbit (králík)"
      },
      "S": {
        "otazka": "Zrzavé zvíře s huňatým ocasem, co sbírá oříšky. Anglicky jeho jméno šustí jako ocas.",
        "odpoved": "squirrel (veverka)"
      },
      "T": {
        "otazka": "Červené kulaté ovoce do salátu, i když si myslíš, že je to zelenina. Anglicky zní skoro jako česky.",
        "odpoved": "tomato (rajče)"
      },
      "U": {
        "otazka": "Věc, co roztáhneš nad hlavou, když prší. Anglicky zní jako deštník, co se otevírá.",
        "odpoved": "umbrella (deštník)"
      },
      "V": {
        "otazka": "Hora, co chrlí lávu a kouř. Anglicky zní jako sopka, co bublá.",
        "odpoved": "volcano (sopka)"
      },
      "W": {
        "otazka": "Velký zelený meloun s červenou dužinou a černými semínky. Anglicky je to vodní meloun.",
        "odpoved": "watermelon (meloun)"
      },
      "X": {
        "otazka": "Fotka kostí, kterou ti udělá doktor, když si zlomíš ruku. Anglicky začíná na X.",
        "odpoved": "x-ray (rentgen)"
      },
      "Y": {
        "otazka": "Barva slunce, banánu a citronu. Anglicky zní jako žlutá, co svítí.",
        "odpoved": "yellow (žlutá)"
      },
      "Z": {
        "otazka": "Strašidelná postava z filmu, co chodí pomalu a vrčí. Anglicky zní skoro jako česky.",
        "odpoved": "zombie (zombie)"
      }
    }
  },
  {
    "tema": "Angličtina – humorná slova",
    "nazev": "Angličtina humorná 3",
    "otazky": {
      "A": {
        "otazka": "Zvíře v brnění, které se umí stočit do kuličky. Anglicky zní skoro jako malá armáda.",
        "odpoved": "armadillo (pásovec)"
      },
      "B": {
        "otazka": "Velká chlupatá včela, co bzučí mezi květy. Anglicky její jméno přímo bzučí a poskakuje.",
        "odpoved": "bumblebee (čmelák)"
      },
      "C": {
        "otazka": "Zubatý plaz s dlouhým čenichem, příbuzný aligátora. Anglicky zní skoro jako česky, jen s C na začátku.",
        "odpoved": "crocodile (krokodýl)"
      },
      "D": {
        "otazka": "Obrovské pravěké zvíře, které už nežije, ale v muzeu má kostru. Anglicky zní jako česky s D.",
        "odpoved": "dinosaur (dinosaurus)"
      },
      "E": {
        "otazka": "Dlouhý růžový červ, co žije v hlíně a pomáhá zahradě. Anglicky je to zemní červ.",
        "odpoved": "earthworm (žížala)"
      },
      "F": {
        "otazka": "Dlouhé smažené bramborové tyčinky k hamburgeru. Anglicky jsou to francouzské smažené.",
        "odpoved": "french fries (hranolky)"
      },
      "G": {
        "otazka": "Velká silná opice, co si buší do hrudi. Anglicky zní skoro jako česky.",
        "odpoved": "gorilla (gorila)"
      },
      "H": {
        "otazka": "Obrovské zvíře z afrických řek s velkou tlamou. Jeho dlouhé anglické jméno je jazykolam.",
        "odpoved": "hippopotamus (hroch)"
      },
      "CH": {
        "otazka": "Sladká hnědá dobrota z kakaa, co se rozpouští na jazyku. Anglicky začíná na ch.",
        "odpoved": "chocolate (čokoláda)"
      },
      "I": {
        "otazka": "Malý brouček se šesti nohama, třeba mravenec nebo moucha. Anglicky zní skoro jako česky.",
        "odpoved": "insect (hmyz)"
      },
      "J": {
        "otazka": "Hustý prales plný opic, hadů a lián. Anglicky zní skoro jako česky.",
        "odpoved": "jungle (džungle)"
      },
      "K": {
        "otazka": "Malé hnědé chlupaté ovoce se zelenou dužinou, nebo pták z Nového Zélandu. Anglicky stejně.",
        "odpoved": "kiwi (kiwi)"
      },
      "L": {
        "otazka": "Sladké lízátko na tyčince. Anglicky jeho jméno poskakuje jako lízátko na jazyku.",
        "odpoved": "lollipop (lízátko)"
      },
      "M": {
        "otazka": "Bílá měkká sladkost, co se opéká nad ohněm. Anglicky zní jako bažinný květ.",
        "odpoved": "marshmallow (marshmallow)"
      },
      "N": {
        "otazka": "Tvrdý plod v skořápce, co louská veverka. Anglicky zní jako jedno krátké křupnutí.",
        "odpoved": "nut (ořech)"
      },
      "O": {
        "otazka": "Zelenina, při jejímž krájení pláčeš. Anglicky zní jako cibule, co tě rozpláče.",
        "odpoved": "onion (cibule)"
      },
      "P": {
        "otazka": "Měkká placatá dobrota s javorovým sirupem na snídani. Anglicky je to dort z pánve.",
        "odpoved": "pancake (palačinka)"
      },
      "Q": {
        "otazka": "Hra s otázkami a odpověďmi, jako tahle. Anglicky začíná na Q.",
        "odpoved": "quiz (kvíz)"
      },
      "R": {
        "otazka": "Kovový pomocník s tlačítky, co mluví pípavě. Anglicky zní skoro jako česky.",
        "odpoved": "robot (robot)"
      },
      "S": {
        "otazka": "Dva plátky chleba a mezi nimi sýr, šunka a zelenina. Anglicky zní skoro jako česky.",
        "odpoved": "sandwich (sendvič)"
      },
      "T": {
        "otazka": "Kartáček, kterým si ráno a večer čistíš zuby. Anglicky je to zubní kartáč.",
        "odpoved": "toothbrush (kartáček na zuby)"
      },
      "U": {
        "otazka": "Spodní prádlo, o kterém se mluví potichu a směje se nahlas. Anglicky jsou to spodní kalhoty.",
        "odpoved": "underpants (spodky)"
      },
      "V": {
        "otazka": "Mrkev, okurka, paprika a další zdravé dobroty ze zahrady. Anglicky je to jedno dlouhé slovo.",
        "odpoved": "vegetable (zelenina)"
      },
      "W": {
        "otazka": "Mřížkovaná sladká placička se šlehačkou. Anglicky zní jako vafle s W.",
        "odpoved": "waffle (vafle)"
      },
      "X": {
        "otazka": "Zkrácený anglický název pro Vánoce, co se píše na přáníčka. Začíná na X.",
        "odpoved": "Xmas (Vánoce)"
      },
      "Y": {
        "otazka": "Hračka na provázku, co jezdí dolů a nahoru. Anglicky se říká dvakrát stejně.",
        "odpoved": "yo-yo (jojo)"
      },
      "Z": {
        "otazka": "Místo, kde žijí lvi, sloni a opice a chodí se tam na výlet. Anglicky zní jako zoo.",
        "odpoved": "zoo (zoo)"
      }
    }
  },
  {
    "tema": "Angličtina – humorná slova",
    "nazev": "Angličtina humorná 4",
    "otazky": {
      "A": {
        "otazka": "Malé oranžové ovoce, menší sestřička broskve. Anglicky začíná na A a zní sladce.",
        "odpoved": "apricot (meruňka)"
      },
      "B": {
        "otazka": "Zelená zelenina, co vypadá jako malý stromek. Anglicky zní jako jméno italského kuchaře.",
        "odpoved": "broccoli (brokolice)"
      },
      "C": {
        "otazka": "Velký hnědý ořech s bílým mlékem uvnitř, roste na palmě. Anglicky zní jako kokos s o navíc.",
        "odpoved": "coconut (kokos)"
      },
      "D": {
        "otazka": "Létající pohádkové zvíře, co chrlí oheň. Anglicky zní jako dráček z pohádky.",
        "odpoved": "dragon (drak)"
      },
      "E": {
        "otazka": "Místo, kde se ohýbá ruka, když chceš ukázat svaly. Anglicky zní jako loket, co se směje.",
        "odpoved": "elbow (loket)"
      },
      "F": {
        "otazka": "Boty, co plácají o patu při chůzi a nosí se k moři. Anglicky jejich jméno plácá dvakrát.",
        "odpoved": "flip-flops (žabky)"
      },
      "G": {
        "otazka": "Bílý pálivý poklad do polévky, po kterém ti voní dech. Anglicky zní jako česnek pro upíry.",
        "odpoved": "garlic (česnek)"
      },
      "H": {
        "otazka": "Sladká zlatá dobrota od včel do čaje. Anglicky zní jako medové pohlazení.",
        "odpoved": "honey (med)"
      },
      "CH": {
        "otazka": "Malá pruhovaná veverka s nafouknutými tvářemi plnými oříšků. Anglicky začíná na ch.",
        "odpoved": "chipmunk (čipmank)"
      },
      "I": {
        "otazka": "Kus země uprostřed moře, kde roste palma. Anglicky zní jako ostrov z pirátské mapy.",
        "odpoved": "island (ostrov)"
      },
      "J": {
        "otazka": "Sladká ovocná marmeláda na chleba. Anglicky zní jako jedno krátké mlasknutí.",
        "odpoved": "jam (džem)"
      },
      "K": {
        "otazka": "Červená rajčatová omáčka na hranolky. Anglicky zní skoro jako česky, jen s K.",
        "odpoved": "ketchup (kečup)"
      },
      "L": {
        "otazka": "Červený brouček s černými tečkami pro štěstí. Anglicky je to dámský brouček.",
        "odpoved": "ladybug (beruška)"
      },
      "M": {
        "otazka": "Chlupy nad horním rtem, co nosí někteří pánové i kočky. Anglicky zní jako myší ocásek.",
        "odpoved": "moustache (knír)"
      },
      "N": {
        "otazka": "Mořský jednorožec s dlouhým rohem na hlavě. Anglicky zní jako kouzelná velryba.",
        "odpoved": "narwhal (narval)"
      },
      "O": {
        "otazka": "Největší pták, co neumí létat, ale rychle běhá a schovává hlavu. Anglicky zní jako pštros s O.",
        "odpoved": "ostrich (pštros)"
      },
      "P": {
        "otazka": "Velké tropické ovoce s korunou z listů. Anglicky je to borovicové jablko.",
        "odpoved": "pineapple (ananas)"
      },
      "Q": {
        "otazka": "Malý kulatý ptáček, co snáší malinká vajíčka. Anglicky začíná na Q a zní roztomile.",
        "odpoved": "quail (křepelka)"
      },
      "R": {
        "otazka": "Červené sladké ovoce z keře, menší než jahoda. Anglicky zní jako malina s R.",
        "odpoved": "raspberry (malina)"
      },
      "S": {
        "otazka": "Postava ze sněhu s mrkví místo nosu. Anglicky je to sněhový muž.",
        "odpoved": "snowman (sněhulák)"
      },
      "T": {
        "otazka": "Velká pruhovaná kočka z džungle. Anglicky zní jako tygr s T.",
        "odpoved": "tiger (tygr)"
      },
      "U": {
        "otazka": "Malá kytara se čtyřmi strunami z Havaje. Anglicky zní jako veselá písnička.",
        "odpoved": "ukulele (ukulele)"
      },
      "V": {
        "otazka": "Hudební nástroj se strunami a smyčcem, menší než violoncello. Anglicky zní jako housle s V.",
        "odpoved": "violin (housle)"
      },
      "W": {
        "otazka": "Vrtět se a kroutit, když nemůžeš vydržet v klidu. Anglicky to zní jako vrtění.",
        "odpoved": "wiggle (vrtět se)"
      },
      "X": {
        "otazka": "Vzácný plyn, co svítí v některých lampách. Anglicky začíná na X a zní jako z vesmíru.",
        "odpoved": "xenon (xenon)"
      },
      "Y": {
        "otazka": "Velké chlupaté zvíře z hor s rohy, příbuzné krávy. Anglicky zní jako jedno krátké zabučení.",
        "odpoved": "yak (jak)"
      },
      "Z": {
        "otazka": "Cikcak čára, co se láme sem a tam jako blesk. Anglicky zní jako cikcak se Z.",
        "odpoved": "zigzag (cikcak)"
      }
    }
  },
  {
    "tema": "Angličtina – humorná slova",
    "nazev": "Angličtina humorná 5",
    "otazky": {
      "A": {
        "otazka": "Člověk, který létá raketou do vesmíru. Anglicky zní skoro jako česky, jen začíná na A.",
        "odpoved": "astronaut (astronaut)"
      },
      "B": {
        "otazka": "Nafukovací kulatá věc na provázku, co uletí do nebe. Anglicky zní jako balón s dvojitým L.",
        "odpoved": "balloon (balónek)"
      },
      "C": {
        "otazka": "Kovboj z divokého západu s kloboukem a lasem. Anglicky je to kluk od krav.",
        "odpoved": "cowboy (kovboj)"
      },
      "D": {
        "otazka": "Měkká kulatá dobrota k omáčce nebo s ovocem uvnitř. Anglicky zní jako malý knedlíček, co poskakuje.",
        "odpoved": "dumpling (knedlík)"
      },
      "E": {
        "otazka": "Chlupatý oblouček nad okem. Anglicky je to oko a oblouček v jednom slově.",
        "odpoved": "eyebrow (obočí)"
      },
      "F": {
        "otazka": "Malý brouček, co v noci svítí jako létající lampička. Anglicky je to ohnivá muška.",
        "odpoved": "firefly (světluška)"
      },
      "G": {
        "otazka": "Velký bílý pták, co kejhá a někdy honí lidi po dvoře. Anglicky zní jako husa s dlouhým krkem.",
        "odpoved": "goose (husa)"
      },
      "H": {
        "otazka": "Párek v rohlíku s kečupem, co se jí na pouti. Anglicky je to horký pes, ale pes to není.",
        "odpoved": "hot dog (párek v rohlíku)"
      },
      "CH": {
        "otazka": "Malé červené ovoce na stopce, co se věší za ucho jako náušnice. Anglicky začíná na ch.",
        "odpoved": "cherry (třešeň)"
      },
      "I": {
        "otazka": "Velký zelený ještěr, co se vyhřívá na slunci. Anglicky zní jako leguán bez L.",
        "odpoved": "iguana (leguán)"
      },
      "J": {
        "otazka": "Velká kočka se skvrnami z amerického pralesa. Anglicky zní skoro jako česky.",
        "odpoved": "jaguar (jaguár)"
      },
      "K": {
        "otazka": "Bojové umění z Japonska s pásky a údery. Anglicky zní stejně jako česky.",
        "odpoved": "karate (karate)"
      },
      "L": {
        "otazka": "Velký mořský rak s klepety. Anglicky zní jako humr v restauraci.",
        "odpoved": "lobster (humr)"
      },
      "M": {
        "otazka": "Malý kulatý koláček, třeba s borůvkami. Anglicky zní jako muffin s dvojitým F.",
        "odpoved": "muffin (muffin)"
      },
      "N": {
        "otazka": "Malý smažený kousek kuřete, co se namáčí do omáčky. Anglicky zní jako malý nugát, ale slaný.",
        "odpoved": "nugget (kuřecí nugget)"
      },
      "O": {
        "otazka": "Noční pták s velkýma očima, co houká. Anglicky zní jako jedno houknutí.",
        "odpoved": "owl (sova)"
      },
      "P": {
        "otazka": "Bílé nadýchané kuličky z kukuřice do kina. Anglicky je to pukající kukuřice.",
        "odpoved": "popcorn (popcorn)"
      },
      "Q": {
        "otazka": "Věta, na kterou čekáš odpověď, třeba tahle. Anglicky začíná na Q a je dlouhá.",
        "odpoved": "question (otázka)"
      },
      "R": {
        "otazka": "Zvíře s maskou přes oči, co v noci hledá jídlo. Anglicky zní jako mýval zlodějíček.",
        "odpoved": "raccoon (mýval)"
      },
      "S": {
        "otazka": "Dlouhá masová dobrota, co se opéká na ohni. Anglicky zní jako párek, co prská.",
        "odpoved": "sausage (párek/klobása)"
      },
      "T": {
        "otazka": "Když tě někdo lechtá a ty se směješ a kroutíš. Anglicky to zní jako lechtání.",
        "odpoved": "tickle (lechtat)"
      },
      "U": {
        "otazka": "Stejnokroj, třeba pro policisty nebo kuchaře. Anglicky zní skoro jako česky.",
        "odpoved": "uniform (uniforma)"
      },
      "V": {
        "otazka": "Sladká vůně a chuť do zmrzliny, z dlouhého černého lusku. Anglicky zní skoro jako česky.",
        "odpoved": "vanilla (vanilka)"
      },
      "W": {
        "otazka": "Velké mořské zvíře s kly a knírem, co žije na ledu. Anglicky zní jako mrož s W.",
        "odpoved": "walrus (mrož)"
      },
      "Y": {
        "otazka": "Slovo, které řekneš, když ti něco moc chutná. Anglicky zní jako mňam mňam.",
        "odpoved": "yummy (mňam)"
      },
      "Z": {
        "otazka": "Zapínání na bundě, co se táhne nahoru a dolů. Anglicky zní jako zip, co sviští.",
        "odpoved": "zipper (zip)"
      }
    }
  },
  {
    "tema": "Angličtina – nepravidelná slovesa",
    "nazev": "Angličtina slovesa 1",
    "otazky": {
      "A": {
        "otazka": "Minulý čas od arise (vzniknout)?",
        "odpoved": "arose"
      },
      "B": {
        "otazka": "Minulý čas od begin (začít)?",
        "odpoved": "began"
      },
      "C": {
        "otazka": "Minulý čas od come (přijít)?",
        "odpoved": "came"
      },
      "D": {
        "otazka": "Minulý čas od do (dělat)?",
        "odpoved": "did"
      },
      "E": {
        "otazka": "Minulý čas od eat (jíst)?",
        "odpoved": "ate"
      },
      "F": {
        "otazka": "Minulý čas od fly (létat)?",
        "odpoved": "flew"
      },
      "G": {
        "otazka": "Minulý čas od go (jít)?",
        "odpoved": "went"
      },
      "H": {
        "otazka": "Minulý čas od have (mít)?",
        "odpoved": "had"
      },
      "K": {
        "otazka": "Minulý čas od know (vědět, znát)?",
        "odpoved": "knew"
      },
      "L": {
        "otazka": "Minulý čas od leave (odejít, opustit)?",
        "odpoved": "left"
      },
      "M": {
        "otazka": "Minulý čas od make (vyrobit, udělat)?",
        "odpoved": "made"
      },
      "O": {
        "otazka": "Minulý čas od overcome (překonat)?",
        "odpoved": "overcame"
      },
      "P": {
        "otazka": "Minulý čas od pay (platit)?",
        "odpoved": "paid"
      },
      "R": {
        "otazka": "Minulý čas od run (běžet)?",
        "odpoved": "ran"
      },
      "S": {
        "otazka": "Minulý čas od see (vidět)?",
        "odpoved": "saw"
      },
      "T": {
        "otazka": "Minulý čas od take (vzít)?",
        "odpoved": "took"
      },
      "U": {
        "otazka": "Minulý čas od understand (rozumět)?",
        "odpoved": "understood"
      },
      "W": {
        "otazka": "Minulý čas od write (psát)?",
        "odpoved": "wrote"
      }
    }
  },
  {
    "tema": "Angličtina – nepravidelná slovesa",
    "nazev": "Angličtina slovesa 2",
    "otazky": {
      "A": {
        "otazka": "Minulý čas od awake (probudit se)?",
        "odpoved": "awoke"
      },
      "B": {
        "otazka": "Past participle (3. tvar) od break (rozbít)?",
        "odpoved": "broken"
      },
      "C": {
        "otazka": "Minulý čas od choose (vybrat)?",
        "odpoved": "chose"
      },
      "D": {
        "otazka": "Past participle (3. tvar) od drink (pít)?",
        "odpoved": "drunk"
      },
      "E": {
        "otazka": "Past participle (3. tvar) od eat (jíst)?",
        "odpoved": "eaten"
      },
      "F": {
        "otazka": "Minulý čas od forget (zapomenout)?",
        "odpoved": "forgot"
      },
      "G": {
        "otazka": "Past participle (3. tvar) od give (dát)?",
        "odpoved": "given"
      },
      "H": {
        "otazka": "Minulý čas od hear (slyšet)?",
        "odpoved": "heard"
      },
      "K": {
        "otazka": "Minulý čas od keep (držet, uchovat)?",
        "odpoved": "kept"
      },
      "L": {
        "otazka": "Minulý čas od lose (ztratit)?",
        "odpoved": "lost"
      },
      "M": {
        "otazka": "Minulý čas od meet (potkat se)?",
        "odpoved": "met"
      },
      "O": {
        "otazka": "Minulý čas od overtake (předjet, předhonit)?",
        "odpoved": "overtook"
      },
      "P": {
        "otazka": "Minulý čas od put (položit, dát)?",
        "odpoved": "put"
      },
      "R": {
        "otazka": "Minulý čas od ride (jet na kole nebo na koni)?",
        "odpoved": "rode"
      },
      "S": {
        "otazka": "Minulý čas od sing (zpívat)?",
        "odpoved": "sang"
      },
      "T": {
        "otazka": "Minulý čas od teach (učit)?",
        "odpoved": "taught"
      },
      "U": {
        "otazka": "Minulý čas od undo (zrušit, vrátit zpět)?",
        "odpoved": "undid"
      },
      "W": {
        "otazka": "Minulý čas od win (vyhrát)?",
        "odpoved": "won"
      }
    }
  },
  {
    "tema": "Angličtina – nepravidelná slovesa",
    "nazev": "Angličtina slovesa 3",
    "otazky": {
      "A": {
        "otazka": "Past participle (3. tvar) od arise (vzniknout)?",
        "odpoved": "arisen"
      },
      "B": {
        "otazka": "Minulý čas od buy (koupit)?",
        "odpoved": "bought"
      },
      "C": {
        "otazka": "Minulý čas od catch (chytit)?",
        "odpoved": "caught"
      },
      "D": {
        "otazka": "Minulý čas od draw (kreslit)?",
        "odpoved": "drew"
      },
      "E": {
        "otazka": "Minulý čas od eat (jíst)?",
        "odpoved": "ate"
      },
      "F": {
        "otazka": "Past participle (3. tvar) od fall (spadnout)?",
        "odpoved": "fallen"
      },
      "G": {
        "otazka": "Minulý čas od get (dostat)?",
        "odpoved": "got"
      },
      "H": {
        "otazka": "Past participle (3. tvar) od hide (schovat)?",
        "odpoved": "hidden"
      },
      "K": {
        "otazka": "Past participle (3. tvar) od know (vědět, znát)?",
        "odpoved": "known"
      },
      "L": {
        "otazka": "Minulý čas od lie (ležet)?",
        "odpoved": "lay"
      },
      "M": {
        "otazka": "Minulý čas od mean (znamenat)?",
        "odpoved": "meant"
      },
      "O": {
        "otazka": "Past participle (3. tvar) od overcome (překonat)?",
        "odpoved": "overcome"
      },
      "P": {
        "otazka": "Past participle (3. tvar) od put (položit, dát)?",
        "odpoved": "put"
      },
      "R": {
        "otazka": "Minulý čas od ring (zvonit)?",
        "odpoved": "rang"
      },
      "S": {
        "otazka": "Past participle (3. tvar) od speak (mluvit)?",
        "odpoved": "spoken"
      },
      "T": {
        "otazka": "Minulý čas od think (myslet)?",
        "odpoved": "thought"
      },
      "U": {
        "otazka": "Past participle (3. tvar) od undo (zrušit, vrátit zpět)?",
        "odpoved": "undone"
      },
      "W": {
        "otazka": "Minulý čas od wear (nosit na sobě)?",
        "odpoved": "wore"
      }
    }
  },
  {
    "tema": "Angličtina – nepravidelná slovesa",
    "nazev": "Angličtina slovesa 4",
    "otazky": {
      "A": {
        "otazka": "Past participle (3. tvar) od awake (probudit se)?",
        "odpoved": "awoken"
      },
      "B": {
        "otazka": "Minulý čas od bring (přinést)?",
        "odpoved": "brought"
      },
      "C": {
        "otazka": "Minulý čas od cut (řezat, stříhat)?",
        "odpoved": "cut"
      },
      "D": {
        "otazka": "Minulý čas od drive (řídit auto)?",
        "odpoved": "drove"
      },
      "E": {
        "otazka": "Past participle (3. tvar) od eat (jíst)?",
        "odpoved": "eaten"
      },
      "F": {
        "otazka": "Minulý čas od find (najít)?",
        "odpoved": "found"
      },
      "G": {
        "otazka": "Minulý čas od grow (růst)?",
        "odpoved": "grew"
      },
      "H": {
        "otazka": "Minulý čas od hold (držet)?",
        "odpoved": "held"
      },
      "K": {
        "otazka": "Past participle (3. tvar) od keep (držet, uchovat)?",
        "odpoved": "kept"
      },
      "L": {
        "otazka": "Minulý čas od lend (půjčit)?",
        "odpoved": "lent"
      },
      "M": {
        "otazka": "Minulý čas od mistake (splést se)?",
        "odpoved": "mistook"
      },
      "O": {
        "otazka": "Past participle (3. tvar) od overtake (předjet, předhonit)?",
        "odpoved": "overtaken"
      },
      "P": {
        "otazka": "Past participle (3. tvar) od pay (platit)?",
        "odpoved": "paid"
      },
      "R": {
        "otazka": "Minulý čas od rise (vstát, stoupnout)?",
        "odpoved": "rose"
      },
      "S": {
        "otazka": "Minulý čas od swim (plavat)?",
        "odpoved": "swam"
      },
      "T": {
        "otazka": "Past participle (3. tvar) od throw (hodit)?",
        "odpoved": "thrown"
      },
      "U": {
        "otazka": "Minulý čas od undergo (podstoupit)?",
        "odpoved": "underwent"
      },
      "W": {
        "otazka": "Minulý čas od wake (probudit)?",
        "odpoved": "woke"
      }
    }
  },
  {
    "tema": "Filmy pro děti",
    "nazev": "Filmy pro děti 1",
    "otazky": {
      "A": {
        "otazka": "Hrdina filmu o kouzelné lampě a džinovi?",
        "odpoved": "Aladin"
      },
      "B": {
        "otazka": "Mladý koloušek z Disneyho filmu?",
        "odpoved": "Bambi"
      },
      "C": {
        "otazka": "Pixar film o chlapci Miguelovi a říši mrtvých?",
        "odpoved": "Coco"
      },
      "D": {
        "otazka": "Slůně s velkýma ušima, které umí létat?",
        "odpoved": "Dumbo"
      },
      "E": {
        "otazka": "Ledová královna z Ledového království?",
        "odpoved": "Elsa"
      },
      "F": {
        "otazka": "Princezna, která se provdá za Shreka?",
        "odpoved": "Fiona"
      },
      "G": {
        "otazka": "Bývalý padouch, který se stará o Margo, Edith a Agnes?",
        "odpoved": "Gru"
      },
      "H": {
        "otazka": "Syn Spejbla, hrdina filmu o kouzelném muzeu?",
        "odpoved": "Hurvínek"
      },
      "CH": {
        "otazka": "Veveřák z dvojice s Daleem v Rychlé rotě?",
        "odpoved": "Chip"
      },
      "I": {
        "otazka": "Smutný oslík z Medvídka Pú?",
        "odpoved": "Ijáček"
      },
      "J": {
        "otazka": "Princezna z filmu o Aladinovi?",
        "odpoved": "Jasmína"
      },
      "K": {
        "otazka": "Černý hrdina českých večerníčků Zdeňka Milera?",
        "odpoved": "Krteček"
      },
      "L": {
        "otazka": "Film o Simbovi a Mufasovi?",
        "odpoved": "Lví král"
      },
      "M": {
        "otazka": "Žlutí pomocníci Grua?",
        "odpoved": "Mimoňi"
      },
      "N": {
        "otazka": "Malá oranžová rybka, kterou hledá táta Marlin?",
        "odpoved": "Nemo"
      },
      "O": {
        "otazka": "Sněhulák z Ledového království, který miluje teplo?",
        "odpoved": "Olaf"
      },
      "P": {
        "otazka": "Studio, které natočilo Příběh hraček a Hledá se Nemo?",
        "odpoved": "Pixar"
      },
      "Q": {
        "otazka": "Zvoník z chrámu Matky Boží v Paříži?",
        "odpoved": "Quasimodo"
      },
      "R": {
        "otazka": "Loupežník z lesa Řáholce, muž Manky?",
        "odpoved": "Rumcajs"
      },
      "S": {
        "otazka": "Zelený zlobr z bažiny?",
        "odpoved": "Shrek"
      },
      "T": {
        "otazka": "Seriál o Chaseovi a štěňatech zachraňujících Zátoku dobrodružství?",
        "odpoved": "Tlapková patrola"
      },
      "U": {
        "otazka": "Mořská čarodějnice z Malé mořské víly?",
        "odpoved": "Ursula"
      },
      "V": {
        "otazka": "Dívka, která se plaví s polobohem Mauim?",
        "odpoved": "Vaiana"
      },
      "W": {
        "otazka": "Kovbojská hračka z Příběhu hraček?",
        "odpoved": "Woody"
      },
      "Y": {
        "otazka": "Zlá rádkyně z filmu Nové dobrodružství Kuzca?",
        "odpoved": "Yzma"
      },
      "Z": {
        "otazka": "Město zvířat, kde Judy Hopkavá pracuje jako policistka?",
        "odpoved": "Zootropolis"
      },
      "Ž": {
        "otazka": "Opička z českého večerníčku, která bydlí v zoo?",
        "odpoved": "Žofka"
      }
    }
  },
  {
    "tema": "Filmy pro děti",
    "nazev": "Filmy pro děti 2",
    "otazky": {
      "A": {
        "otazka": "Sestra Elsy z Ledového království?",
        "odpoved": "Anna"
      },
      "B": {
        "otazka": "Vesmírný ranger z Příběhu hraček, Woodyho kamarád?",
        "odpoved": "Buzz Rakeťák"
      },
      "C": {
        "otazka": "Český komiks a film o Fifince, Myšpulínovi, Bobíkovi a Pinďovi?",
        "odpoved": "Čtyřlístek"
      },
      "D": {
        "otazka": "Zapomnětlivá modrá rybka z filmu Hledá se Nemo?",
        "odpoved": "Dory"
      },
      "E": {
        "otazka": "Tanečnice ze Zvoníka u Matky Boží?",
        "odpoved": "Esmeralda"
      },
      "F": {
        "otazka": "Mravenec s puntíkovaným šátkem z českých pohádek?",
        "odpoved": "Ferda Mravenec"
      },
      "G": {
        "otazka": "Líný oranžový kocour, který miluje lasagne?",
        "odpoved": "Garfield"
      },
      "H": {
        "otazka": "Silný hrdina Disneyho filmu o řeckých bozích?",
        "odpoved": "Herkules"
      },
      "CH": {
        "otazka": "Dívka z filmu Cesta do fantazie, která pracuje v lázních pro duchy?",
        "odpoved": "Chihiro"
      },
      "I": {
        "otazka": "Sestra Mirabel z Encanta, která umí nechat kvést květiny?",
        "odpoved": "Isabela"
      },
      "J": {
        "otazka": "Malá myška, která zlobí kocoura Toma?",
        "odpoved": "Jerry"
      },
      "K": {
        "otazka": "Kocour se šavlí a kloboukem ze Shreka?",
        "odpoved": "Kocour v botách"
      },
      "L": {
        "otazka": "Film o sestrách Anně a Else a sněhulákovi Olafovi?",
        "odpoved": "Ledové království"
      },
      "M": {
        "otazka": "Slavná myš od Disneyho s kulatýma ušima?",
        "odpoved": "Mickey Mouse"
      },
      "N": {
        "otazka": "Lvice, kamarádka Simby ze Lvího krále?",
        "odpoved": "Nala"
      },
      "O": {
        "otazka": "Upovídaný Shrekův kamarád s dlouhýma ušima?",
        "odpoved": "Oslík"
      },
      "P": {
        "otazka": "Dívka, která ztratí střevíček na plese?",
        "odpoved": "Popelka"
      },
      "R": {
        "otazka": "Zelený mužíček z českého večerníčku, který bydlí u rybníka Brčálníku?",
        "odpoved": "Rákosníček"
      },
      "S": {
        "otazka": "Lvíče, syn Mufasy?",
        "odpoved": "Simba"
      },
      "T": {
        "otazka": "Kocour, který honí myšku Jerryho?",
        "odpoved": "Tom"
      },
      "U": {
        "otazka": "Růžová kočka-jednorožec z filmu Lego příběh?",
        "odpoved": "Unikitty"
      },
      "V": {
        "otazka": "Malá včelka, kamarádka Vilíka a Hopa?",
        "odpoved": "Včelka Mája"
      },
      "W": {
        "otazka": "Malý robot uklízející Zemi ve filmu od Pixaru?",
        "odpoved": "Wall-E"
      },
      "Y": {
        "otazka": "Malý zelený mistr Jedi z animovaného filmu Star Wars: Klonové války?",
        "odpoved": "Yoda"
      },
      "Z": {
        "otazka": "Princezna se zlatými vlasy z české pohádky?",
        "odpoved": "Zlatovláska"
      },
      "Ž": {
        "otazka": "Čtyři bojující želvy, které milují pizzu?",
        "odpoved": "Želvy Ninja"
      }
    }
  },
  {
    "tema": "Filmy pro děti",
    "nazev": "Filmy pro děti 3",
    "otazky": {
      "A": {
        "otazka": "Malá mořská víla s červenými vlasy?",
        "odpoved": "Ariel"
      },
      "B": {
        "otazka": "Červené závodní auto z filmu Auta?",
        "odpoved": "Blesk McQueen"
      },
      "C": {
        "otazka": "Dívka, která nese babičce košík a potká vlka?",
        "odpoved": "Červená karkulka"
      },
      "D": {
        "otazka": "Kačer od Disneyho, strýc Kulíka, Dulíka a Bubíka?",
        "odpoved": "Donald"
      },
      "E": {
        "otazka": "Film o rodině Madrigalových, kde Mirabel jako jediná z dětí nedostane kouzelný dar?",
        "odpoved": "Encanto"
      },
      "F": {
        "otazka": "Bílá fenečka ze Čtyřlístku?",
        "odpoved": "Fifinka"
      },
      "G": {
        "otazka": "Řezbář, který vyrobil Pinocchia?",
        "odpoved": "Geppetto"
      },
      "H": {
        "otazka": "Film o tátovi Marlinovi hledajícím syna?",
        "odpoved": "Hledá se Nemo"
      },
      "CH": {
        "otazka": "Tři zpívající veverky Alvin, Simon a Theodore?",
        "odpoved": "Chipmunkové"
      },
      "I": {
        "otazka": "Malý pejsek Obelixe?",
        "odpoved": "Idefix"
      },
      "J": {
        "otazka": "Bratr Mařenky z pohádky o perníkové chaloupce?",
        "odpoved": "Jeníček"
      },
      "K": {
        "otazka": "Film o pandě Po, která se učí bojová umění?",
        "odpoved": "Kung Fu Panda"
      },
      "L": {
        "otazka": "Havajská dívka, kamarádka Stitche?",
        "odpoved": "Lilo"
      },
      "M": {
        "otazka": "Čínská dívka, která se převlékne za vojáka místo otce?",
        "odpoved": "Mulan"
      },
      "N": {
        "otazka": "Lišák z filmu Zootropolis, parťák Judy Hopkavé?",
        "odpoved": "Nick Wilde"
      },
      "O": {
        "otazka": "Chytrá ovečka z britských animovaných příběhů bez dialogů?",
        "odpoved": "Ovečka Shaun"
      },
      "P": {
        "otazka": "Žlutý Pokémon s červenými tvářemi?",
        "odpoved": "Pikachu"
      },
      "R": {
        "otazka": "Krysa kuchař z filmu Ratatouille?",
        "odpoved": "Remy"
      },
      "S": {
        "otazka": "Princezna, která bydlí u sedmi trpaslíků?",
        "odpoved": "Sněhurka"
      },
      "T": {
        "otazka": "Pruhovaný kamarád Medvídka Pú, který rád skáče?",
        "odpoved": "Tygřík"
      },
      "U": {
        "otazka": "Tmavý Pokémon, jeden z vývojů Eeveeho?",
        "odpoved": "Umbreon"
      },
      "V": {
        "otazka": "Pixar film o emocích Radosti, Smutku a Vzteku v hlavě Riley?",
        "odpoved": "V hlavě"
      },
      "W": {
        "otazka": "Dívka z Petra Pana, která letí do Země Nezemě?",
        "odpoved": "Wendy"
      },
      "Z": {
        "otazka": "Pták zoborožec, rádce Mufasy ze Lvího krále?",
        "odpoved": "Zazu"
      },
      "Ž": {
        "otazka": "Pixar film o mravenci Flikovi a kobylkách?",
        "odpoved": "Život brouka"
      }
    }
  },
  {
    "tema": "Filmy pro děti",
    "nazev": "Filmy pro děti 4",
    "otazky": {
      "A": {
        "otazka": "Pixar film o Blesku McQueenovi a Burákovi?",
        "odpoved": "Auta"
      },
      "B": {
        "otazka": "Medvěd z Knihy džunglí, kamarád Mauglího?",
        "odpoved": "Balú"
      },
      "C": {
        "otazka": "Japonský film o Chihiro a lázních pro duchy?",
        "odpoved": "Cesta do fantazie"
      },
      "D": {
        "otazka": "Film o mamutovi Mannym, lenochodovi Sidovi a šavlozubém tygrovi Diegovi?",
        "odpoved": "Doba ledová"
      },
      "E": {
        "otazka": "Bratr krysy Remyho z Ratatouille?",
        "odpoved": "Emile"
      },
      "F": {
        "otazka": "Obří pes Áji z českého večerníčku?",
        "odpoved": "Fík"
      },
      "G": {
        "otazka": "Hrošice z Madagaskaru?",
        "odpoved": "Glorie"
      },
      "H": {
        "otazka": "Slon, který chrání malinké město na květu jetele?",
        "odpoved": "Horton"
      },
      "CH": {
        "otazka": "Japonský animovaný film režiséra Hajaa Mijazakiho z roku 2023?",
        "odpoved": "Chlapec a volavka"
      },
      "I": {
        "otazka": "Pramáti rodiny Rivera z filmu Coco?",
        "odpoved": "Imelda"
      },
      "J": {
        "otazka": "Králičí policistka ze Zootropolis?",
        "odpoved": "Judy Hopkavá"
      },
      "K": {
        "otazka": "Film o dívce a zakletém princi, který vypadá jako zvíře?",
        "odpoved": "Kráska a zvíře"
      },
      "L": {
        "otazka": "Sestra Mirabel z Encanta, která má obrovskou sílu?",
        "odpoved": "Luisa"
      },
      "M": {
        "otazka": "Medvěd, který miluje med a bydlí ve Stokorcovém lese?",
        "odpoved": "Medvídek Pú"
      },
      "N": {
        "otazka": "Film o císaři Kuzcovi, který se promění v lamu?",
        "odpoved": "Nové dobrodružství Kuzca"
      },
      "O": {
        "otazka": "Silný Gal, kamarád Asterixe, který nosí menhiry?",
        "odpoved": "Obelix"
      },
      "P": {
        "otazka": "Dva kutilové z českého večerníčku, kterým se práce často nedaří?",
        "odpoved": "Pat a Mat"
      },
      "R": {
        "otazka": "Princezna, která usne po píchnutí o vřeteno?",
        "odpoved": "Růženka"
      },
      "S": {
        "otazka": "Modrý mimozemšťan, kamarád Lilo?",
        "odpoved": "Stitch"
      },
      "T": {
        "otazka": "Film o Poppy a Větvíkovi, kteří rádi zpívají a objímají se?",
        "odpoved": "Trolové"
      },
      "U": {
        "otazka": "Rodina superhrdinů z Pixar filmu, kde má Bob obrovskou sílu?",
        "odpoved": "Úžasňákovi"
      },
      "V": {
        "otazka": "Český pořad s pohádkami před spaním a klukem s papírovou čepicí?",
        "odpoved": "Večerníček"
      },
      "W": {
        "otazka": "Jednooká zelená příšerka z Příšerek s.r.o., kamarád Sulleyho?",
        "odpoved": "Wazowski"
      },
      "Z": {
        "otazka": "Zlá víla ze Šípkové Růženky?",
        "odpoved": "Zloba"
      },
      "Ž": {
        "otazka": "Žralok z Hledá se Nemo, který slibuje, že ryby jsou kamarádi, ne jídlo?",
        "odpoved": "Žralok Bruce"
      }
    }
  },
  {
    "tema": "Zvířata – zajímavosti",
    "nazev": "Zvířata – zajímavosti 1",
    "otazky": {
      "A": {
        "otazka": "Který obojživelník z Mexika umí dorůst ztracené nohy i kousek srdce?",
        "odpoved": "Axolotl"
      },
      "B": {
        "otazka": "Který hlodavec má oranžové zuby a staví si hráze z větví?",
        "odpoved": "Bobr"
      },
      "C": {
        "otazka": "Který hmyz slyší ušima umístěnýma na předních nohách a cvrká křídly?",
        "odpoved": "Cvrček"
      },
      "D": {
        "otazka": "Který mořský savec spí vždy jen jednou polovinou mozku?",
        "odpoved": "Delfín"
      },
      "E": {
        "otazka": "U kterého australského ptáka sedí na vejcích samec, ne samice?",
        "odpoved": "Emu"
      },
      "F": {
        "otazka": "Která malá pouštní liška má obrovské uši, které ji ochlazují?",
        "odpoved": "Fenek"
      },
      "G": {
        "otazka": "Která kočkovitá šelma je nejrychlejším zvířetem na souši?",
        "odpoved": "Gepard"
      },
      "H": {
        "otazka": "Které africké zvíře vylučuje růžový sekret, který ho chrání před sluncem?",
        "odpoved": "Hroch"
      },
      "CH": {
        "otazka": "Který plaz umí měnit barvu a každým okem se dívat jinam?",
        "odpoved": "Chameleon"
      },
      "I": {
        "otazka": "Která africká antilopa dokáže vyskočit až tři metry vysoko?",
        "odpoved": "Impala"
      },
      "J": {
        "otazka": "Který savec snáší vejce, a přesto kojí mláďata mlékem? Má bodliny.",
        "odpoved": "Ježura"
      },
      "K": {
        "otazka": "Které australské zvíře má otisky prstů skoro jako člověk?",
        "odpoved": "Koala"
      },
      "L": {
        "otazka": "Které zvíře se pohybuje tak pomalu, že mu v srsti rostou řasy?",
        "odpoved": "Lenochod"
      },
      "M": {
        "otazka": "U které ryby nosí mláďata ve vaku samec, ne samice?",
        "odpoved": "Mořský koník"
      },
      "N": {
        "otazka": "Který létající savec spí hlavou dolů a orientuje se zvukem?",
        "odpoved": "Netopýr"
      },
      "O": {
        "otazka": "Které domácí zvíře si pamatuje tváře lidí i po letech?",
        "odpoved": "Ovce"
      },
      "P": {
        "otazka": "Který australský savec má zobák jako kachna a snáší vejce?",
        "odpoved": "Ptakopysk"
      },
      "Q": {
        "otazka": "Který malý australský klokan vypadá, jako by se pořád usmíval?",
        "odpoved": "Quokka"
      },
      "R": {
        "otazka": "Který korýš si hledá prázdné ulity a nosí je jako domeček?",
        "odpoved": "Rak poustevník"
      },
      "S": {
        "otazka": "Které zvíře si povídá s ostatními vibracemi přes zem a má chobot?",
        "odpoved": "Slon"
      },
      "T": {
        "otazka": "Která velká kočka má pruhy nejen na srsti, ale i na kůži?",
        "odpoved": "Tygr"
      },
      "U": {
        "otazka": "Který mořský měkkýš umí během života změnit pohlaví?",
        "odpoved": "Ústřice"
      },
      "V": {
        "otazka": "Který savec je největší zvíře, jaké kdy na Zemi žilo?",
        "odpoved": "Velryba modrá"
      },
      "Z": {
        "otazka": "Které zvíře má pruhy jedinečné jako otisky prstů, žádné dva nejsou stejné?",
        "odpoved": "Zebra"
      },
      "Ž": {
        "otazka": "Které zvíře má dlouhý krk, ale stejně jen sedm krčních obratlů jako člověk?",
        "odpoved": "Žirafa"
      }
    }
  },
  {
    "tema": "Zvířata – zajímavosti",
    "nazev": "Zvířata – zajímavosti 2",
    "otazky": {
      "A": {
        "otazka": "Který obří had z Amazonie rodí živá mláďata místo vajec?",
        "odpoved": "Anakonda"
      },
      "B": {
        "otazka": "Který drobný hmyz dokáže skočit mnohonásobně dál, než je sám velký?",
        "odpoved": "Blecha"
      },
      "C": {
        "otazka": "Který obojživelník z našich rybníků umí dorůst nohu i část srdce?",
        "odpoved": "Čolek"
      },
      "D": {
        "otazka": "Který hlodavec je celý pokrytý ostrými ostny?",
        "odpoved": "Dikobraz"
      },
      "E": {
        "otazka": "Která ryba umí dát elektrický výboj silný jako zásuvka?",
        "odpoved": "Elektrický úhoř"
      },
      "F": {
        "otazka": "Která domácí šelma prospí většinu dne, klidně i 18 hodin?",
        "odpoved": "Fretka"
      },
      "G": {
        "otazka": "Který lidoop má jedinečný otisk nosu, podle kterého ho poznají?",
        "odpoved": "Gorila"
      },
      "H": {
        "otazka": "Které mořské zvíře nemá mozek ani krev a dorůstají mu ramena?",
        "odpoved": "Hvězdice"
      },
      "CH": {
        "otazka": "Které zvíře má tři srdce a modrou krev?",
        "odpoved": "Chobotnice"
      },
      "I": {
        "otazka": "Který pták s dlouhým zahnutým zobákem byl posvátný ve starém Egyptě?",
        "odpoved": "Ibis"
      },
      "J": {
        "otazka": "Která americká kočkovitá šelma skvěle plave a loví i kajmany?",
        "odpoved": "Jaguár"
      },
      "K": {
        "otazka": "Které zvíře neumí couvat, protože mu v tom brání silný ocas?",
        "odpoved": "Klokan"
      },
      "L": {
        "otazka": "Která šelma slyší myš pískat i pod hlubokým sněhem?",
        "odpoved": "Liška"
      },
      "M": {
        "otazka": "Které mořské zvíře nemá mozek, srdce ani kosti a žahá?",
        "odpoved": "Medúza"
      },
      "N": {
        "otazka": "Které zvíře má roh ze stejné látky jako naše nehty?",
        "odpoved": "Nosorožec"
      },
      "O": {
        "otazka": "Který prastarý mořský tvor má modrou krev, která pomáhá vyrábět léky?",
        "odpoved": "Ostrorep"
      },
      "P": {
        "otazka": "Který pták dokáže napodobit lidskou řeč i zvuky z okolí?",
        "odpoved": "Papoušek"
      },
      "R": {
        "otazka": "Která malá zelená žába má na prstech přísavky a leze po stromech?",
        "odpoved": "Rosnička"
      },
      "S": {
        "otazka": "Které zvíře stojí na zadních a hlídkuje, zatímco ostatní hledají jídlo?",
        "odpoved": "Surikata"
      },
      "T": {
        "otazka": "U kterého antarktického ptáka zahřívá vejce v zimě samec?",
        "odpoved": "Tučňák císařský"
      },
      "U": {
        "otazka": "Který náš nejedovatý had někdy předstírá, že je mrtvý?",
        "odpoved": "Užovka"
      },
      "V": {
        "otazka": "Který hmyz má pět očí a ostatním ukazuje cestu ke květům tancem?",
        "odpoved": "Včela"
      },
      "Z": {
        "otazka": "Který náš jediný jedovatý had rodí živá mláďata?",
        "odpoved": "Zmije"
      },
      "Ž": {
        "otazka": "Která ryba má kostru z chrupavky a zuby, které jí pořád dorůstají?",
        "odpoved": "Žralok"
      }
    }
  },
  {
    "tema": "Zvířata – zajímavosti",
    "nazev": "Zvířata – zajímavosti 3",
    "otazky": {
      "A": {
        "otazka": "Který plaz s širokým čenichem žije v Americe a umí přežít i mráz ve vodě?",
        "odpoved": "Aligátor"
      },
      "B": {
        "otazka": "Který motýl ochutnává jídlo nohama?",
        "odpoved": "Bělásek"
      },
      "C": {
        "otazka": "Který pták se každý rok vrací na stejné hnízdo na komíně?",
        "odpoved": "Čáp"
      },
      "D": {
        "otazka": "Který pták má jazyk tak dlouhý, že se mu obtáčí kolem lebky?",
        "odpoved": "Datel"
      },
      "E": {
        "otazka": "Která obří africká antilopa má rohy u samců i samic?",
        "odpoved": "Eland"
      },
      "F": {
        "otazka": "Která šelma z Madagaskaru vypadá trochu jako kočka a trochu jako pes?",
        "odpoved": "Fosa"
      },
      "G": {
        "otazka": "Která antilopa při útěku před šelmou vyskakuje vysoko do vzduchu?",
        "odpoved": "Gazela"
      },
      "H": {
        "otazka": "Který plž má tisíce drobných zoubků na jazýčku?",
        "odpoved": "Hlemýžď"
      },
      "CH": {
        "otazka": "Který had varuje nepřátele chrastěním špičky ocasu?",
        "odpoved": "Chřestýš"
      },
      "I": {
        "otazka": "Který lemur z Madagaskaru ráno hlasitě zpívá do pralesa?",
        "odpoved": "Indri"
      },
      "J": {
        "otazka": "Které zvíře si staví pod zemí spletité chodby a komory?",
        "odpoved": "Jezevec"
      },
      "K": {
        "otazka": "U kterého plaza rozhoduje teplota písku, jestli se z vajec vylíhnou samci, nebo samice?",
        "odpoved": "Krokodýl"
      },
      "L": {
        "otazka": "Které zvíře z And, když se naštve, plive?",
        "odpoved": "Lama"
      },
      "M": {
        "otazka": "Který arktický savec má dlouhé kly a fousy jako kartáč?",
        "odpoved": "Mrož"
      },
      "N": {
        "otazka": "U kterého jihoamerického nelétavého ptáka sedí na vejcích samec?",
        "odpoved": "Nandu"
      },
      "O": {
        "otazka": "Které domácí zvíře má obrovské uši a hlasitě hýká?",
        "odpoved": "Osel"
      },
      "P": {
        "otazka": "Který pták má oko větší než mozek?",
        "odpoved": "Pštros"
      },
      "R": {
        "otazka": "Která oranžová ryba z korálových útesů umí změnit pohlaví?",
        "odpoved": "Ryba klaun"
      },
      "S": {
        "otazka": "Který noční pták otočí hlavu skoro dokola, o 270 stupňů?",
        "odpoved": "Sova"
      },
      "T": {
        "otazka": "Které pralesní zvíře má krátký chobotek a je příbuzné koně?",
        "odpoved": "Tapír"
      },
      "U": {
        "otazka": "Která ryba se vydává na obrovskou cestu až do Sargasového moře, aby se rozmnožila?",
        "odpoved": "Úhoř"
      },
      "V": {
        "otazka": "Které zvíře si ve vodě drží tlapky s kamarádem, aby neuplavalo?",
        "odpoved": "Vydra"
      },
      "Z": {
        "otazka": "Která akvarijní ryba si pamatuje věci celé měsíce, ne jen pár vteřin?",
        "odpoved": "Zlatá rybka"
      },
      "Ž": {
        "otazka": "Který plaz se dožívá přes sto let a nosí si domeček na zádech?",
        "odpoved": "Želva"
      }
    }
  },
  {
    "tema": "Zvířata – zajímavosti",
    "nazev": "Zvířata – zajímavosti 4",
    "otazky": {
      "A": {
        "otazka": "Která jihoamerická ryba umí vyskočit z vody a chytit hmyz na větvi?",
        "odpoved": "Arowana"
      },
      "B": {
        "otazka": "Které velké zvíře z prérií je největší suchozemský savec Severní Ameriky?",
        "odpoved": "Bizon"
      },
      "C": {
        "otazka": "Který pták z luk předstírá zraněné křídlo, aby odvedl dravce od hnízda?",
        "odpoved": "Čejka"
      },
      "D": {
        "otazka": "Které pouštní zvíře má jeden hrb plný tuku?",
        "odpoved": "Dromedár"
      },
      "F": {
        "otazka": "Který mořský pták umí spát i za letu?",
        "odpoved": "Fregatka"
      },
      "G": {
        "otazka": "Který krokodýl má úzký dlouhý čenich plný zubů a loví ryby v Indii?",
        "odpoved": "Gaviál"
      },
      "H": {
        "otazka": "Která africká šelma se ozývá zvukem podobným smíchu?",
        "odpoved": "Hyena"
      },
      "CH": {
        "otazka": "Který brouk valí kuličku trusu a orientuje se podle Mléčné dráhy?",
        "odpoved": "Chrobák"
      },
      "J": {
        "otazka": "Které zvíře každý rok shazuje parohy a narostou mu nové?",
        "odpoved": "Jelen"
      },
      "K": {
        "otazka": "Který novozélandský pták má nosní dírky na konci zobáku?",
        "odpoved": "Kivi"
      },
      "L": {
        "otazka": "Které zvíře z Madagaskaru má dlouhý pruhovaný ocas?",
        "odpoved": "Lemur"
      },
      "M": {
        "otazka": "Které zvíře má jazyk dlouhý přes půl metru a jí mravence?",
        "odpoved": "Mravenečník"
      },
      "N": {
        "otazka": "Která malá šelma u vody má tmavou srst a skvěle plave?",
        "odpoved": "Norek"
      },
      "O": {
        "otazka": "Která opice umí používat kameny jako kladivo na ořechy?",
        "odpoved": "Opice kapucín"
      },
      "P": {
        "otazka": "Který drobný lovec má osm očí a skáče na kořist?",
        "odpoved": "Pavouk skákavka"
      },
      "R": {
        "otazka": "Který pták z Nové Guineje předvádí barevné tanečky?",
        "odpoved": "Rajka"
      },
      "S": {
        "otazka": "Který mořský tvor mění barvu i tvar a má tři srdce?",
        "odpoved": "Sépie"
      },
      "T": {
        "otazka": "Který pták má obrovský barevný zobák, ale je překvapivě lehký?",
        "odpoved": "Tukan"
      },
      "U": {
        "otazka": "Která opice z Amazonie má holý červený obličej?",
        "odpoved": "Uakari"
      },
      "V": {
        "otazka": "Který pták každé jaro přilétá z Afriky a staví hnízdo z bláta?",
        "odpoved": "Vlaštovka"
      },
      "Z": {
        "otazka": "U kterého ptáka samec zazdí samici v dutině stromu a krmí ji otvorem?",
        "odpoved": "Zoborožec"
      },
      "Ž": {
        "otazka": "Který obojživelník v zimě může zmrznout a na jaře zase ožít?",
        "odpoved": "Žába"
      }
    }
  },
  {
    "tema": "Zvířata – znalosti",
    "nazev": "Zvířata – znalosti 1",
    "otazky": {
      "A": {
        "otazka": "Jak se jmenuje rychlé kopytnaté zvíře z africké savany s rohy?",
        "odpoved": "Antilopa"
      },
      "B": {
        "otazka": "Jak se jmenuje samec ovce?",
        "odpoved": "Beran"
      },
      "C": {
        "otazka": "Který velký pták s dlouhýma nohama hnízdí na komínech a loví žáby?",
        "odpoved": "Čáp"
      },
      "D": {
        "otazka": "Který chytrý mořský savec skáče nad hladinu a dýchá otvorem na hlavě?",
        "odpoved": "Delfín"
      },
      "E": {
        "otazka": "Který velký nelétavý pták žije v Austrálii?",
        "odpoved": "Emu"
      },
      "F": {
        "otazka": "Která malá liška s obrovskýma ušima žije na Sahaře?",
        "odpoved": "Fenek"
      },
      "G": {
        "otazka": "Která skvrnitá kočkovitá šelma z Afriky běhá nejrychleji?",
        "odpoved": "Gepard"
      },
      "H": {
        "otazka": "Které těžké zvíře tráví den v afrických řekách a v noci se pase?",
        "odpoved": "Hroch"
      },
      "CH": {
        "otazka": "Který plaz chytá hmyz dlouhým lepkavým jazykem?",
        "odpoved": "Chameleon"
      },
      "I": {
        "otazka": "Jak se jmenuje štíhlá africká antilopa s pruhy na bocích?",
        "odpoved": "Impala"
      },
      "J": {
        "otazka": "Která skvrnitá šelma žije v pralesích Ameriky?",
        "odpoved": "Jaguár"
      },
      "K": {
        "otazka": "Které zvíře nosí mládě ve vaku a skáče na zadních nohách?",
        "odpoved": "Klokan"
      },
      "L": {
        "otazka": "Které zvíře se nazývá králem zvířat a samec má hřívu?",
        "odpoved": "Lev"
      },
      "M": {
        "otazka": "Které velké zvíře z lesů v zimě spí a má rádo med?",
        "odpoved": "Medvěd"
      },
      "N": {
        "otazka": "Který savec létá v noci a loví hmyz?",
        "odpoved": "Netopýr"
      },
      "O": {
        "otazka": "Který velký dravý pták má zahnutý zobák a ostré drápy?",
        "odpoved": "Orel"
      },
      "P": {
        "otazka": "Které černobílé zvíře z Číny jí hlavně bambus?",
        "odpoved": "Panda"
      },
      "Q": {
        "otazka": "Jak se jmenuje malý australský klokan, který vypadá, že se usmívá?",
        "odpoved": "Quokka"
      },
      "R": {
        "otazka": "Která kočkovitá šelma s štětičkami na uších žije i v českých lesích?",
        "odpoved": "Rys"
      },
      "S": {
        "otazka": "Které zvíře má chobot a velké uši?",
        "odpoved": "Slon"
      },
      "T": {
        "otazka": "Která pruhovaná kočkovitá šelma žije v Asii?",
        "odpoved": "Tygr"
      },
      "U": {
        "otazka": "Který nejedovatý had žije u českých rybníků a má žluté skvrny za hlavou?",
        "odpoved": "Užovka"
      },
      "V": {
        "otazka": "Která šelma žije ve smečce a vyje na měsíc?",
        "odpoved": "Vlk"
      },
      "Z": {
        "otazka": "Které africké zvíře vypadá jako kůň s černobílými pruhy?",
        "odpoved": "Zebra"
      },
      "Ž": {
        "otazka": "Které zvíře má nejdelší krk a okusuje listy z vysokých stromů?",
        "odpoved": "Žirafa"
      }
    }
  },
  {
    "tema": "Zvířata – znalosti",
    "nazev": "Zvířata – znalosti 2",
    "otazky": {
      "A": {
        "otazka": "Který plaz s širokým čenichem žije v řekách Ameriky?",
        "odpoved": "Aligátor"
      },
      "B": {
        "otazka": "Který pták z polí má samec dlouhý ocas a barevnou hlavu?",
        "odpoved": "Bažant"
      },
      "C": {
        "otazka": "Který hmyz v létě cvrká na loukách?",
        "odpoved": "Cvrček"
      },
      "D": {
        "otazka": "Který pták klepe zobákem do stromů a hledá larvy?",
        "odpoved": "Datel"
      },
      "E": {
        "otazka": "Jak se jmenuje jedna z největších antilop Afriky?",
        "odpoved": "Eland"
      },
      "F": {
        "otazka": "Která domácí šelma s dlouhým tělem se chová i jako mazlíček?",
        "odpoved": "Fretka"
      },
      "G": {
        "otazka": "Který největší lidoop žije v afrických pralesích?",
        "odpoved": "Gorila"
      },
      "H": {
        "otazka": "Který plž si nosí ulitu na zádech?",
        "odpoved": "Hlemýžď"
      },
      "CH": {
        "otazka": "Které mořské zvíře má osm chapadel s přísavkami?",
        "odpoved": "Chobotnice"
      },
      "I": {
        "otazka": "Který pták má dlouhý zahnutý zobák a brodí se v mělké vodě?",
        "odpoved": "Ibis"
      },
      "J": {
        "otazka": "Které zvíře s černobíle pruhovanou hlavou žije v noře v lese?",
        "odpoved": "Jezevec"
      },
      "K": {
        "otazka": "Které zvíře z Austrálie jí listy eukalyptu a spí na stromech?",
        "odpoved": "Koala"
      },
      "L": {
        "otazka": "Která rezavá šelma s huňatým ocasem loví myši?",
        "odpoved": "Liška"
      },
      "M": {
        "otazka": "Který drobný hmyz žije ve velkých koloniích a staví mraveniště?",
        "odpoved": "Mravenec"
      },
      "N": {
        "otazka": "Které zvíře má na nose jeden nebo dva rohy?",
        "odpoved": "Nosorožec"
      },
      "O": {
        "otazka": "Který rezavý lidoop žije na Borneu a Sumatře?",
        "odpoved": "Orangutan"
      },
      "P": {
        "otazka": "Který největší pták světa běhá po africké savaně a nelétá?",
        "odpoved": "Pštros"
      },
      "R": {
        "otazka": "Který obojživelník má bradavičnatou kůži a leze pomalu?",
        "odpoved": "Ropucha"
      },
      "S": {
        "otazka": "Který pták loví v noci a má velké oči dopředu?",
        "odpoved": "Sova"
      },
      "T": {
        "otazka": "Který pták z Antarktidy nelétá, ale výborně plave?",
        "odpoved": "Tučňák"
      },
      "U": {
        "otazka": "Která ryba má dlouhé hadovité tělo?",
        "odpoved": "Úhoř"
      },
      "V": {
        "otazka": "Která šelma loví ryby v řekách a má plovací blány?",
        "odpoved": "Vydra"
      },
      "Z": {
        "otazka": "Které zvíře z polí má dlouhé uši a mláďata se rodí se srstí?",
        "odpoved": "Zajíc"
      },
      "Ž": {
        "otazka": "Která velká ryba má několik řad ostrých zubů?",
        "odpoved": "Žralok"
      }
    }
  },
  {
    "tema": "Zvířata – znalosti",
    "nazev": "Zvířata – znalosti 3",
    "otazky": {
      "A": {
        "otazka": "Které zvíře z Jižní Ameriky se chová pro měkkou vlnu?",
        "odpoved": "Alpaka"
      },
      "B": {
        "otazka": "Který hlodavec staví hráze a má plochý ocas?",
        "odpoved": "Bobr"
      },
      "C": {
        "otazka": "Který obojživelník s ocasem žije v rybnících a samec má na jaře hřebínek?",
        "odpoved": "Čolek"
      },
      "D": {
        "otazka": "Které zvíře má lopatovité parohy a žije v oborách?",
        "odpoved": "Daněk"
      },
      "F": {
        "otazka": "Jak se jmenuje největší šelma Madagaskaru?",
        "odpoved": "Fosa"
      },
      "G": {
        "otazka": "Která štíhlá antilopa skáče a běhá po africké savaně?",
        "odpoved": "Gazela"
      },
      "H": {
        "otazka": "Která africká šelma má silné čelisti a skvrnitou srst?",
        "odpoved": "Hyena"
      },
      "CH": {
        "otazka": "Který jedovatý had z Ameriky chrastí ocasem?",
        "odpoved": "Chřestýš"
      },
      "J": {
        "otazka": "Které zvíře z lesa má samec velké parohy?",
        "odpoved": "Jelen"
      },
      "K": {
        "otazka": "Který velký plaz číhá v tropických řekách na kořist?",
        "odpoved": "Krokodýl"
      },
      "L": {
        "otazka": "Které zvíře nosí v Andách náklady a je příbuzné velblouda?",
        "odpoved": "Lama"
      },
      "M": {
        "otazka": "Který savec z Arktidy má dlouhé kly a silnou kůži?",
        "odpoved": "Mrož"
      },
      "N": {
        "otazka": "Který nelétavý pták běhá po jihoamerických pláních?",
        "odpoved": "Nandu"
      },
      "O": {
        "otazka": "Které domácí zvíře dává vlnu a mléko?",
        "odpoved": "Ovce"
      },
      "P": {
        "otazka": "Který barevný pták z tropů umí opakovat slova?",
        "odpoved": "Papoušek"
      },
      "R": {
        "otazka": "Který korýš s klepety žije v čistých potocích?",
        "odpoved": "Rak"
      },
      "S": {
        "otazka": "Které malé zvíře z pouště Kalahari stojí na zadních a hlídá?",
        "odpoved": "Surikata"
      },
      "T": {
        "otazka": "Které pralesní zvíře má krátký chobotek?",
        "odpoved": "Tapír"
      },
      "U": {
        "otazka": "Který měkkýš v moři někdy vytváří perly?",
        "odpoved": "Ústřice"
      },
      "V": {
        "otazka": "Který hmyz vyrábí med a opyluje květy?",
        "odpoved": "Včela"
      },
      "Z": {
        "otazka": "Který jedovatý had z Česka má na zádech klikatou čáru?",
        "odpoved": "Zmije"
      },
      "Ž": {
        "otazka": "Který plaz nosí krunýř a stahuje do něj hlavu?",
        "odpoved": "Želva"
      }
    }
  },
  {
    "tema": "Zvířata – znalosti",
    "nazev": "Zvířata – znalosti 4",
    "otazky": {
      "A": {
        "otazka": "Který obří had žije v Amazonii a škrtí kořist?",
        "odpoved": "Anakonda"
      },
      "B": {
        "otazka": "Který drobný hmyz skáče a saje krev zvířatům i lidem?",
        "odpoved": "Blecha"
      },
      "C": {
        "otazka": "Který chlupatý hmyz opyluje květy a bzučí hlubokým tónem?",
        "odpoved": "Čmelák"
      },
      "D": {
        "otazka": "Který hlodavec je pokrytý dlouhými ostny?",
        "odpoved": "Dikobraz"
      },
      "F": {
        "otazka": "Který mořský pták má obrovský červený vak pod zobákem?",
        "odpoved": "Fregatka"
      },
      "G": {
        "otazka": "Který lidoop z Asie se houpe na dlouhých pažích po stromech?",
        "odpoved": "Gibon"
      },
      "H": {
        "otazka": "Které mořské zvíře má obvykle pět ramen?",
        "odpoved": "Hvězdice"
      },
      "CH": {
        "otazka": "Který brouk valí kuličky trusu?",
        "odpoved": "Chrobák"
      },
      "I": {
        "otazka": "Jak se jmenuje velký lemur z Madagaskaru, který skáče ze stromu na strom?",
        "odpoved": "Indri"
      },
      "J": {
        "otazka": "Který drobný plaz se vyhřívá na kamenech a umí odhodit ocas?",
        "odpoved": "Ještěrka"
      },
      "K": {
        "otazka": "Který nelétavý pták je symbolem Nového Zélandu?",
        "odpoved": "Kivi"
      },
      "L": {
        "otazka": "Které zvíře visí na stromech Jižní Ameriky a pohybuje se velmi pomalu?",
        "odpoved": "Lenochod"
      },
      "M": {
        "otazka": "Které rosolovité mořské zvíře žahá chapadly?",
        "odpoved": "Medúza"
      },
      "N": {
        "otazka": "Která arktická velryba má dlouhý spirálový kel?",
        "odpoved": "Narval"
      },
      "O": {
        "otazka": "Které domácí zvíře má dlouhé uši a hýká?",
        "odpoved": "Osel"
      },
      "P": {
        "otazka": "Který australský savec má kachní zobák a snáší vejce?",
        "odpoved": "Ptakopysk"
      },
      "R": {
        "otazka": "Která zelená žába leze po stromech a rákosí?",
        "odpoved": "Rosnička"
      },
      "S": {
        "otazka": "Který mořský tvor vypouští inkoust a mění barvu?",
        "odpoved": "Sépie"
      },
      "T": {
        "otazka": "Který pták z tropů má obrovský barevný zobák?",
        "odpoved": "Tukan"
      },
      "U": {
        "otazka": "Která opice z Amazonie má červený holý obličej?",
        "odpoved": "Uakari"
      },
      "V": {
        "otazka": "Které zvíře je největší na světě a žije v oceánu?",
        "odpoved": "Velryba modrá"
      },
      "Z": {
        "otazka": "Který pták má obrovský zobák s výrůstkem nahoře?",
        "odpoved": "Zoborožec"
      },
      "Ž": {
        "otazka": "Který obojživelník skáče, kváká a jako mládě je pulec?",
        "odpoved": "Žába"
      }
    }
  },
  {
    "tema": "Rostliny",
    "nazev": "Rostliny 1",
    "otazky": {
      "A": {
        "otazka": "Která pouštní rostlina z Mexika má silné pichlavé listy v růžici?",
        "odpoved": "Agáve"
      },
      "B": {
        "otazka": "Který strom poznáš podle bílé kůry s černými skvrnami?",
        "odpoved": "Bříza"
      },
      "C": {
        "otazka": "Který žlutý kyselý plod si dáváme do čaje?",
        "odpoved": "Citron"
      },
      "D": {
        "otazka": "Který mohutný strom má plody žaludy?",
        "odpoved": "Dub"
      },
      "E": {
        "otazka": "Který australský strom má vonné listy, které jí koala?",
        "odpoved": "Eukalyptus"
      },
      "F": {
        "otazka": "Který strom ze Středomoří dává sladké plody fíky?",
        "odpoved": "Fíkovník"
      },
      "G": {
        "otazka": "Která barevná květina s velkým květem se často dává do vázy?",
        "odpoved": "Gerbera"
      },
      "H": {
        "otazka": "Který ovocný strom dává sladké hrušky?",
        "odpoved": "Hrušeň"
      },
      "CH": {
        "otazka": "Která květina kvete na podzim a často se nosí na hroby?",
        "odpoved": "Chryzantéma"
      },
      "I": {
        "otazka": "Jak se latinsky jmenuje kosatec, květina s mečovitými listy?",
        "odpoved": "Iris"
      },
      "J": {
        "otazka": "Který strom dává jablka?",
        "odpoved": "Jabloň"
      },
      "K": {
        "otazka": "Která luční květina má bílé okvětní lístky a žlutý střed?",
        "odpoved": "Kopretina"
      },
      "L": {
        "otazka": "Který strom je národním stromem Česka a má srdčité listy?",
        "odpoved": "Lípa"
      },
      "M": {
        "otazka": "Která rostlina má velký červený květ a semínka na pečivo?",
        "odpoved": "Mák"
      },
      "N": {
        "otazka": "Která jarní květina má žlutý květ s trubičkou uprostřed?",
        "odpoved": "Narcis"
      },
      "O": {
        "otazka": "Která tropická květina se pěstuje v květináči a dlouho kvete?",
        "odpoved": "Orchidej"
      },
      "P": {
        "otazka": "Která žlutá květina se mění v chmýří, do kterého se fouká?",
        "odpoved": "Pampeliška"
      },
      "Q": {
        "otazka": "Které drobné zrno z And se vaří jako příloha a čte se kinoa?",
        "odpoved": "Quinoa"
      },
      "R": {
        "otazka": "Která květina má trny a vonné květy?",
        "odpoved": "Růže"
      },
      "S": {
        "otazka": "Která vysoká rostlina má obrovský žlutý květ plný semínek?",
        "odpoved": "Slunečnice"
      },
      "T": {
        "otazka": "Která jarní cibulová květina je slavná v Nizozemsku?",
        "odpoved": "Tulipán"
      },
      "U": {
        "otazka": "Která žlutá květina ve tvaru kuličky roste na vlhkých loukách?",
        "odpoved": "Upolín"
      },
      "V": {
        "otazka": "Který strom u vody má dlouhé ohebné proutky?",
        "odpoved": "Vrba"
      },
      "W": {
        "otazka": "Která pouštní rostlina z Namibie má jen dva listy a žije stovky let?",
        "odpoved": "Welwitschie"
      },
      "X": {
        "otazka": "Jak se říká rostlině, která je přizpůsobená životu v suchu?",
        "odpoved": "Xerofyt"
      },
      "Z": {
        "otazka": "Která zelenina tvoří velkou hlávku z listů a kvasí se na kysané?",
        "odpoved": "Zelí"
      },
      "Ž": {
        "otazka": "Které obilí se mele na tmavou mouku na chleba?",
        "odpoved": "Žito"
      }
    }
  },
  {
    "tema": "Rostliny",
    "nazev": "Rostliny 2",
    "otazky": {
      "A": {
        "otazka": "Který tropický plod má pichlavou slupku a korunku listů?",
        "odpoved": "Ananas"
      },
      "B": {
        "otazka": "Který jehličnatý strom má dlouhé jehlice a šišky?",
        "odpoved": "Borovice"
      },
      "C": {
        "otazka": "Která zelenina má vrstvy a při krájení rozpláče oči?",
        "odpoved": "Cibule"
      },
      "D": {
        "otazka": "Který velký oranžový plod se vyřezává na Halloween?",
        "odpoved": "Dýně"
      },
      "E": {
        "otazka": "Která léčivá rostlina má fialové květy s vystouplým středem?",
        "odpoved": "Echinacea"
      },
      "F": {
        "otazka": "Která luštěnina roste v luscích a někdy se pne po tyčce?",
        "odpoved": "Fazol"
      },
      "G": {
        "otazka": "Který velký citrus je hořkokyselý a má růžovou dužinu?",
        "odpoved": "Grapefruit"
      },
      "H": {
        "otazka": "Která léčivá bylina s bílými kvítky se pije jako čaj na bolení břicha?",
        "odpoved": "Heřmánek"
      },
      "CH": {
        "otazka": "Která popínavá rostlina se přidává do piva?",
        "odpoved": "Chmel"
      },
      "I": {
        "otazka": "Která květina má velké barevné květy a suší se na červený čaj?",
        "odpoved": "Ibišek"
      },
      "J": {
        "otazka": "Která rostlina dává červené sladké jahody?",
        "odpoved": "Jahodník"
      },
      "K": {
        "otazka": "Která pouštní rostlina ukládá vodu a má místo listů ostny?",
        "odpoved": "Kaktus"
      },
      "L": {
        "otazka": "Která fialová vonná bylina se dává do pytlíčků do skříně?",
        "odpoved": "Levandule"
      },
      "M": {
        "otazka": "Která zelenina má oranžový kořen a zelenou nať?",
        "odpoved": "Mrkev"
      },
      "N": {
        "otazka": "Která rostlina při dotyku vystřeluje semínka z lusků?",
        "odpoved": "Netýkavka"
      },
      "O": {
        "otazka": "Který strom ze Středomoří dává olivy a olej?",
        "odpoved": "Olivovník"
      },
      "P": {
        "otazka": "Který tropický strom má kmen bez větví a korunu velkých listů?",
        "odpoved": "Palma"
      },
      "R": {
        "otazka": "Která vysoká rostlina roste u rybníků a má hnědé palice?",
        "odpoved": "Rákos"
      },
      "S": {
        "otazka": "Který jehličnatý strom se často zdobí na Vánoce?",
        "odpoved": "Smrk"
      },
      "T": {
        "otazka": "Který ovocný strom dává červené třešně na stopkách?",
        "odpoved": "Třešeň"
      },
      "V": {
        "otazka": "Která rostlina dává hrozny na víno?",
        "odpoved": "Vinná réva"
      },
      "Z": {
        "otazka": "Který pálivý kořen se strouhá do čaje a asijských jídel?",
        "odpoved": "Zázvor"
      },
      "Ž": {
        "otazka": "Která žlutě kvetoucí rostlina z luk má drobné kvítky v latě?",
        "odpoved": "Žluťucha"
      }
    }
  },
  {
    "tema": "Rostliny",
    "nazev": "Rostliny 3",
    "otazky": {
      "A": {
        "otazka": "Který strom má na jaře hrozny bílých vonných květů a trny?",
        "odpoved": "Akát"
      },
      "B": {
        "otazka": "Která tropická rostlina má obrovské listy a dává banány?",
        "odpoved": "Banánovník"
      },
      "C": {
        "otazka": "Která zelenina se skládá ze stroužků a silně voní?",
        "odpoved": "Česnek"
      },
      "D": {
        "otazka": "Která palma z oáz dává sladké datle?",
        "odpoved": "Datlovník"
      },
      "E": {
        "otazka": "Která řezaná květina má zvonkovité květy v mnoha barvách?",
        "odpoved": "Eustoma"
      },
      "F": {
        "otazka": "Která drobná jarní květina je fialová a voní?",
        "odpoved": "Fialka"
      },
      "G": {
        "otazka": "Který strom dává plod plný červených šťavnatých semínek?",
        "odpoved": "Granátovník"
      },
      "H": {
        "otazka": "Který keř má obrovská květenství, která mění barvu podle půdy?",
        "odpoved": "Hortenzie"
      },
      "CH": {
        "otazka": "Která zelenina se jí jako zelené výhonky na jaře?",
        "odpoved": "Chřest"
      },
      "J": {
        "otazka": "Který strom má listy jako na kanadské vlajce?",
        "odpoved": "Javor"
      },
      "K": {
        "otazka": "Která rostlina má klasy plné žlutých zrn?",
        "odpoved": "Kukuřice"
      },
      "L": {
        "otazka": "Která vodní rostlina má listy plovoucí na hladině a velký květ?",
        "odpoved": "Leknín"
      },
      "M": {
        "otazka": "Který strom kvete na jaře velkými růžovými nebo bílými květy?",
        "odpoved": "Magnolie"
      },
      "N": {
        "otazka": "Který plod vypadá jako broskev, ale má hladkou slupku?",
        "odpoved": "Nektarinka"
      },
      "O": {
        "otazka": "Který strom dává vlašské ořechy?",
        "odpoved": "Ořešák"
      },
      "P": {
        "otazka": "Která zelenina se dává do polévky, kořen i nať?",
        "odpoved": "Petržel"
      },
      "R": {
        "otazka": "Který červený plod se jí v salátu a botanicky je to bobule?",
        "odpoved": "Rajče"
      },
      "S": {
        "otazka": "Která drobná bílá květinka roste v trávníku skoro celý rok?",
        "odpoved": "Sedmikráska"
      },
      "T": {
        "otazka": "Která voňavá bylinka se přidává k masu a do omáček?",
        "odpoved": "Tymián"
      },
      "U": {
        "otazka": "Která lesní rostlina má na jaře laty drobných bílých květů?",
        "odpoved": "Udatna"
      },
      "V": {
        "otazka": "Který nízký keřík kvete na podzim fialově na vřesovištích?",
        "odpoved": "Vřes"
      },
      "Z": {
        "otazka": "Která luční květina má modré květy ve tvaru zvonku?",
        "odpoved": "Zvonek"
      },
      "Ž": {
        "otazka": "Která léčivá bylina má bílé kvítky a jemně dělené listy?",
        "odpoved": "Žebříček"
      }
    }
  },
  {
    "tema": "Rostliny",
    "nazev": "Rostliny 4",
    "otazky": {
      "A": {
        "otazka": "Který tropický strom dává zelený plod s velkou peckou na pomazánku?",
        "odpoved": "Avokádo"
      },
      "B": {
        "otazka": "Která bylinka se dává na pizzu a do pesta?",
        "odpoved": "Bazalka"
      },
      "C": {
        "otazka": "Která zelenina má voňavý kořen do polévky a řapíky do salátu?",
        "odpoved": "Celer"
      },
      "D": {
        "otazka": "Který keř kvete žlutě brzy na jaře a dává červené dřínky?",
        "odpoved": "Dřín"
      },
      "E": {
        "otazka": "Který tropický strom má vzácné černé dřevo?",
        "odpoved": "Ebenovník"
      },
      "F": {
        "otazka": "Která rostlina voní po anýzu a jí se její hlíza?",
        "odpoved": "Fenykl"
      },
      "G": {
        "otazka": "Která květina má bílé vonné květy a lesklé listy?",
        "odpoved": "Gardénie"
      },
      "H": {
        "otazka": "Která luštěnina má zelené kuličky v lusku?",
        "odpoved": "Hrách"
      },
      "CH": {
        "otazka": "Která paprička je tak pálivá, že pálí i prsty?",
        "odpoved": "Chilli"
      },
      "I": {
        "otazka": "Z které rostliny se vyrábí modré barvivo indigo?",
        "odpoved": "Indigovník"
      },
      "J": {
        "otazka": "Který keř má bílé květy, které silně voní hlavně večer?",
        "odpoved": "Jasmín"
      },
      "K": {
        "otazka": "Která lesní rostlina nemá květy a množí se výtrusy?",
        "odpoved": "Kapradina"
      },
      "L": {
        "otazka": "Která květina má velký vonný květ a cibuli?",
        "odpoved": "Lilie"
      },
      "M": {
        "otazka": "Který tropický strom dává sladký oranžový plod mango?",
        "odpoved": "Mangovník"
      },
      "N": {
        "otazka": "Která bylina s vonnými listy se dává do čaje při rýmě?",
        "odpoved": "Nádchovník"
      },
      "O": {
        "otazka": "Která zelenina se pne po síti a jí se v salátu?",
        "odpoved": "Okurka"
      },
      "P": {
        "otazka": "Který tropický strom dává velký oranžový plod papáju?",
        "odpoved": "Papája"
      },
      "R": {
        "otazka": "Které obilí roste na zaplavených polích v Asii?",
        "odpoved": "Rýže"
      },
      "S": {
        "otazka": "Z které luštěniny se vyrábí tofu a sójové mléko?",
        "odpoved": "Sója"
      },
      "T": {
        "otazka": "Který vysoký štíhlý strom roste u cest a na jaře pouští chmýří?",
        "odpoved": "Topol"
      },
      "V": {
        "otazka": "Která popínavá orchidej dává vonné lusky do cukroví?",
        "odpoved": "Vanilka"
      },
      "Z": {
        "otazka": "Který keř má na jaře hrozny žlutých květů a je jedovatý?",
        "odpoved": "Zlatý déšť"
      },
      "Ž": {
        "otazka": "Která vodní rostlina roste u břehů rybníků a má bílé kvítky?",
        "odpoved": "Žabník"
      }
    }
  }
];
