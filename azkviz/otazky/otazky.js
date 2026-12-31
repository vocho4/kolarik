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
        "odpoved": "Helena Vondráčková"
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
  },
  {
    "nazev": "Fyzika 1",
    "otazky": {
      "A": {
        "odpoved": "Ampér",
        "otazka": "Jaká je jednotka elektrického proudu?"
      },
      "B": {
        "odpoved": "Blesk",
        "otazka": "Jak se nazývá silný elektrický výboj mezi mrakem a zemí?"
      },
      "C": {
        "odpoved": "Celsius",
        "otazka": "Jak se jmenuje teplotní stupnice, na které voda mrzne při nule?"
      },
      "D": {
        "odpoved": "Dynamo",
        "otazka": "Jaký stroj mění pohyb na elektrickou energii?"
      },
      "E": {
        "odpoved": "Energie",
        "otazka": "Jak se nazývá schopnost konat práci?"
      },
      "F": {
        "odpoved": "Foton",
        "otazka": "Jak se nazývá částice světla?"
      },
      "G": {
        "odpoved": "Gravitace",
        "otazka": "Jaká síla přitahuje tělesa k Zemi?"
      },
      "H": {
        "odpoved": "Hustota",
        "otazka": "Jaká veličina je hmotnost dělená objemem?"
      },
      "CH": {
        "odpoved": "Chronometr",
        "otazka": "Jaký přístroj přesně měří čas?"
      },
      "I": {
        "odpoved": "Izolant",
        "otazka": "Jak se nazývá materiál, který nevede elektrický proud?"
      },
      "J": {
        "odpoved": "Joule",
        "otazka": "Jaká je jednotka energie?"
      },
      "K": {
        "odpoved": "Kelvin",
        "otazka": "Jaká je jednotka termodynamické teploty?"
      },
      "L": {
        "odpoved": "Litr",
        "otazka": "Jaká jednotka objemu odpovídá tisícině metru krychlového?"
      },
      "M": {
        "odpoved": "Magnet",
        "otazka": "Jaké těleso přitahuje železo?"
      },
      "N": {
        "odpoved": "Newton",
        "otazka": "Jaká je jednotka síly?"
      },
      "O": {
        "odpoved": "Optika",
        "otazka": "Jak se nazývá část fyziky, která zkoumá světlo?"
      },
      "P": {
        "odpoved": "Pascal",
        "otazka": "Jaká je jednotka tlaku?"
      },
      "R": {
        "odpoved": "Rychlost",
        "otazka": "Jaká veličina udává dráhu uraženou za jednotku času?"
      },
      "S": {
        "odpoved": "Slunce",
        "otazka": "Jak se jmenuje hvězda nejblíže Zemi?"
      },
      "T": {
        "odpoved": "Teplota",
        "otazka": "Jaká veličina udává, jak je těleso teplé nebo studené?"
      },
      "U": {
        "odpoved": "Ultrazvuk",
        "otazka": "Jak se nazývá zvuk s příliš vysokou frekvencí pro lidské ucho?"
      },
      "V": {
        "odpoved": "Volt",
        "otazka": "Jaká je jednotka elektrického napětí?"
      },
      "W": {
        "odpoved": "Watt",
        "otazka": "Jaká je jednotka výkonu?"
      },
      "X": {
        "odpoved": "X-paprsky",
        "otazka": "Jakým písmenem se v angličtině označují rentgenové paprsky?"
      },
      "Z": {
        "odpoved": "Země",
        "otazka": "Na které planetě žijeme?"
      },
      "Ž": {
        "odpoved": "Žárovka",
        "otazka": "Jaký zdroj světla svítí rozžhaveným vláknem?"
      }
    },
    "tema": "Fyzika"
  },
  {
    "nazev": "Fyzika 2",
    "otazky": {
      "A": {
        "odpoved": "Atom",
        "otazka": "Jak se nazývá nejmenší částice prvku, která má jeho vlastnosti?"
      },
      "B": {
        "odpoved": "Barometr",
        "otazka": "Jaký přístroj měří tlak vzduchu?"
      },
      "C": {
        "odpoved": "Centimetr",
        "otazka": "Jak se nazývá setina metru?"
      },
      "D": {
        "odpoved": "Decibel",
        "otazka": "V jakých jednotkách se udává hladina zvuku?"
      },
      "E": {
        "odpoved": "Elektron",
        "otazka": "Jak se nazývá záporně nabitá částice v atomu?"
      },
      "F": {
        "odpoved": "Frekvence",
        "otazka": "Jaká veličina udává počet kmitů za sekundu?"
      },
      "G": {
        "odpoved": "Gram",
        "otazka": "Jak se nazývá tisícina kilogramu?"
      },
      "H": {
        "odpoved": "Hvězda",
        "otazka": "Jak se nazývá svítící těleso ve vesmíru, například Slunce?"
      },
      "CH": {
        "odpoved": "Chvění",
        "otazka": "Jak se nazývá kmitavý pohyb tělesa sem a tam?"
      },
      "I": {
        "odpoved": "Iont",
        "otazka": "Jak se nazývá atom s elektrickým nábojem?"
      },
      "J": {
        "odpoved": "Jádro",
        "otazka": "Jak se nazývá střed atomu s protony a neutrony?"
      },
      "K": {
        "odpoved": "Kilogram",
        "otazka": "Jaká je základní jednotka hmotnosti?"
      },
      "L": {
        "odpoved": "Laser",
        "otazka": "Jaké zařízení vysílá úzký svazek světla?"
      },
      "M": {
        "odpoved": "Metr",
        "otazka": "Jaká je základní jednotka délky?"
      },
      "N": {
        "odpoved": "Napětí",
        "otazka": "Jaká elektrická veličina se měří ve voltech?"
      },
      "O": {
        "odpoved": "Ohm",
        "otazka": "Jaká je jednotka elektrického odporu?"
      },
      "P": {
        "odpoved": "Proton",
        "otazka": "Jak se nazývá kladně nabitá částice v jádře atomu?"
      },
      "R": {
        "odpoved": "Raketa",
        "otazka": "Jaký dopravní prostředek pohání výtok plynů do vesmíru?"
      },
      "S": {
        "odpoved": "Sekunda",
        "otazka": "Jaká je základní jednotka času?"
      },
      "T": {
        "odpoved": "Tlak",
        "otazka": "Jaká veličina udává sílu působící na jednotku plochy?"
      },
      "U": {
        "odpoved": "Uran",
        "otazka": "Která planeta je sedmá od Slunce?"
      },
      "V": {
        "odpoved": "Vakuum",
        "otazka": "Jak se nazývá prostor téměř bez látky?"
      },
      "W": {
        "odpoved": "Wolfram",
        "otazka": "Jaký kov se používá jako vlákno v žárovce?"
      },
      "Z": {
        "odpoved": "Zrcadlo",
        "otazka": "Jaký předmět odráží světlo a vidíme se v něm?"
      },
      "Ž": {
        "odpoved": "Železo",
        "otazka": "Jaký kov přitahuje magnet a rezaví?"
      }
    },
    "tema": "Fyzika"
  },
  {
    "nazev": "Fyzika 3",
    "otazky": {
      "A": {
        "odpoved": "Anténa",
        "otazka": "Co přijímá rádiové vlny pro rádio nebo televizi?"
      },
      "B": {
        "odpoved": "Baterie",
        "otazka": "Jaký zdroj dodává elektrickou energii z chemické reakce?"
      },
      "C": {
        "odpoved": "Coulomb",
        "otazka": "Jaká je jednotka elektrického náboje?"
      },
      "D": {
        "odpoved": "Dioda",
        "otazka": "Jaká součástka propouští proud hlavně jedním směrem?"
      },
      "E": {
        "odpoved": "Elektřina",
        "otazka": "Jak se souhrnně nazývají jevy spojené s elektrickým nábojem?"
      },
      "F": {
        "odpoved": "Fáze",
        "otazka": "Jak se nazývá tvar osvětlené části Měsíce, například úplněk?"
      },
      "G": {
        "odpoved": "Galaxie",
        "otazka": "Jak se nazývá velká soustava hvězd, například Mléčná dráha?"
      },
      "H": {
        "odpoved": "Hmotnost",
        "otazka": "Jaká veličina udává množství látky v tělese?"
      },
      "CH": {
        "odpoved": "Chlad",
        "otazka": "Jak se nazývá stav s nízkou teplotou?"
      },
      "I": {
        "odpoved": "Infračervené záření",
        "otazka": "Jaké neviditelné záření vnímáme jako teplo?"
      },
      "J": {
        "odpoved": "Jupiter",
        "otazka": "Která planeta je největší v naší soustavě?"
      },
      "K": {
        "odpoved": "Kompas",
        "otazka": "Jaký přístroj ukazuje směr k severu?"
      },
      "L": {
        "odpoved": "Lupa",
        "otazka": "Jaké zvětšovací sklo držíme v ruce?"
      },
      "M": {
        "odpoved": "Mars",
        "otazka": "Které planetě se říká rudá?"
      },
      "N": {
        "odpoved": "Neutron",
        "otazka": "Jak se nazývá částice v jádře bez elektrického náboje?"
      },
      "O": {
        "odpoved": "Oběžná dráha",
        "otazka": "Jak se nazývá cesta planety kolem Slunce?"
      },
      "P": {
        "odpoved": "Planeta",
        "otazka": "Jak se nazývá těleso obíhající kolem hvězdy, například Země?"
      },
      "R": {
        "odpoved": "Radar",
        "otazka": "Jaké zařízení zjišťuje polohu předmětů pomocí rádiových vln?"
      },
      "S": {
        "odpoved": "Síla",
        "otazka": "Jaké působení může změnit pohyb tělesa a měří se v newtonech?"
      },
      "T": {
        "odpoved": "Teleskop",
        "otazka": "Jaký přístroj slouží k pozorování hvězd?"
      },
      "U": {
        "odpoved": "Uhlík",
        "otazka": "Jaký prvek tvoří diamant i grafit?"
      },
      "V": {
        "odpoved": "Venuše",
        "otazka": "Která planeta je druhá od Slunce a je velmi horká?"
      },
      "W": {
        "odpoved": "Wi-Fi",
        "otazka": "Jak se nazývá bezdrátové připojení k internetu rádiovými vlnami?"
      },
      "Z": {
        "odpoved": "Zatmění",
        "otazka": "Jaký jev nastane, když Měsíc zakryje Slunce?"
      },
      "Ž": {
        "odpoved": "Žhavé vlákno",
        "otazka": "Co v žárovce svítí po rozžhavení elektrickým proudem?"
      }
    },
    "tema": "Fyzika"
  },
  {
    "nazev": "Fyzika 4",
    "otazky": {
      "A": {
        "odpoved": "Archimédés",
        "otazka": "Po kterém vědci se jmenuje zákon o vztlakové síle?"
      },
      "B": {
        "odpoved": "Brýle",
        "otazka": "Co pomáhá očím vidět a láme světlo čočkami?"
      },
      "C": {
        "odpoved": "Curieová",
        "otazka": "Jaké je příjmení vědkyně Marie, která zkoumala radioaktivitu?"
      },
      "D": {
        "odpoved": "Dalekohled",
        "otazka": "Jaký přístroj přibližuje vzdálené předměty?"
      },
      "E": {
        "odpoved": "Einstein",
        "otazka": "Jaké je příjmení fyzika Alberta, autora teorie relativity?"
      },
      "F": {
        "odpoved": "Fotočlánek",
        "otazka": "Jaká součástka mění světlo na elektrickou energii?"
      },
      "G": {
        "odpoved": "Galilei",
        "otazka": "Jaké je příjmení vědce, který dalekohledem pozoroval měsíce Jupiteru?"
      },
      "H": {
        "odpoved": "Helium",
        "otazka": "Jaký lehký plyn plní balónky, které stoupají vzhůru?"
      },
      "CH": {
        "odpoved": "Chladnička",
        "otazka": "Jaký domácí přístroj udržuje potraviny v chladu?"
      },
      "I": {
        "odpoved": "Izolace",
        "otazka": "Jak se nazývá ochranná vrstva proti úniku tepla?"
      },
      "J": {
        "odpoved": "Jednotka",
        "otazka": "Jak se nazývá smluvené měřítko veličiny, například metr?"
      },
      "K": {
        "odpoved": "Kapalina",
        "otazka": "Jaké skupenství má voda při pokojové teplotě?"
      },
      "L": {
        "odpoved": "Led",
        "otazka": "Jak se nazývá pevné skupenství vody?"
      },
      "M": {
        "odpoved": "Měsíc",
        "otazka": "Jak se jmenuje přirozená družice Země?"
      },
      "N": {
        "odpoved": "Náboj",
        "otazka": "Jaká vlastnost částic může být kladná nebo záporná?"
      },
      "O": {
        "odpoved": "Odpor",
        "otazka": "Co brání průchodu elektrického proudu vodičem?"
      },
      "P": {
        "odpoved": "Páka",
        "otazka": "Jaký jednoduchý stroj je tyč otáčející se kolem osy?"
      },
      "R": {
        "odpoved": "Rentgen",
        "otazka": "Jaké záření prochází tělem a používá se při snímkování kostí?"
      },
      "S": {
        "odpoved": "Saturn",
        "otazka": "Která planeta má výrazné prstence?"
      },
      "T": {
        "odpoved": "Tření",
        "otazka": "Jaká síla brzdí pohyb tělesa po povrchu?"
      },
      "U": {
        "odpoved": "Uzemnění",
        "otazka": "Jak se nazývá ochranné spojení elektrického zařízení se zemí?"
      },
      "V": {
        "odpoved": "Vlna",
        "otazka": "Jak se nazývá šíření kmitání, například na vodě?"
      },
      "Z": {
        "odpoved": "Zvuk",
        "otazka": "Co se šíří vzduchem a vnímáme sluchem?"
      },
      "Ž": {
        "odpoved": "Železné jádro",
        "otazka": "Jak se nazývá kovový střed Země?"
      }
    },
    "tema": "Fyzika"
  },
  {
    "nazev": "Detektivky 1",
    "otazky": {
      "A": {
        "odpoved": "Agatha Christie",
        "otazka": "Která britská spisovatelka vytvořila Hercula Poirota a slečnu Marplovou?"
      },
      "B": {
        "odpoved": "Benedict Cumberbatch",
        "otazka": "Který herec hrál Sherlocka Holmese v britském seriálu Sherlock?"
      },
      "C": {
        "odpoved": "Columbo",
        "otazka": "Jak se jmenuje poručík v baloňáku, kterého hrál Peter Falk?"
      },
      "D": {
        "odpoved": "David Suchet",
        "otazka": "Který herec dlouhá léta hrál Hercula Poirota v britském seriálu?"
      },
      "E": {
        "odpoved": "Elementary",
        "otazka": "Jak se jmenuje americký seriál o moderním Sherlockovi Holmesovi v New Yorku?"
      },
      "F": {
        "odpoved": "Fargo",
        "otazka": "Ve kterém filmu a seriálu vyšetřuje policistka Marge Gundersonová zločiny v Minnesotě?"
      },
      "G": {
        "odpoved": "Gillian Anderson",
        "otazka": "Která herečka hrála agentku Danu Scullyovou v seriálu Akta X?"
      },
      "H": {
        "odpoved": "Hercule Poirot",
        "otazka": "Jak se jmenuje belgický detektiv s knírkem od Agathy Christie?"
      },
      "CH": {
        "odpoved": "Charlie Chan",
        "otazka": "Jak se jmenuje čínsko-americký detektiv ze starých hollywoodských filmů?"
      },
      "I": {
        "odpoved": "Inspektor Morse",
        "otazka": "Který oxfordský detektiv miluje operu a křížovky?"
      },
      "J": {
        "odpoved": "Jessica Fletcherová",
        "otazka": "Jak se jmenuje spisovatelka detektivek ze seriálu To je vražda, napsala?"
      },
      "K": {
        "odpoved": "Kojak",
        "otazka": "Jak se jmenuje newyorský poručík s lízátkem, kterého hrál Telly Savalas?"
      },
      "L": {
        "odpoved": "Luther",
        "otazka": "Jaké příjmení má londýnský detektiv John, kterého hrál Idris Elba?"
      },
      "M": {
        "odpoved": "Marplová",
        "otazka": "Jaké příjmení má slečna Jane, amatérská detektivka Agathy Christie?"
      },
      "N": {
        "odpoved": "Nero Wolfe",
        "otazka": "Jak se jmenuje statný newyorský detektiv, který miluje orchideje a dobré jídlo?"
      },
      "O": {
        "odpoved": "Otec Brown",
        "otazka": "Jak se česky jmenuje katolický kněz detektiv od Gilberta Keitha Chestertona?"
      },
      "P": {
        "odpoved": "Peter Falk",
        "otazka": "Který herec hrál poručíka Columba?"
      },
      "R": {
        "odpoved": "Rex",
        "otazka": "Jak se jmenuje policejní pes ze seriálu Komisař Rex?"
      },
      "S": {
        "odpoved": "Sherlock Holmes",
        "otazka": "Jak se jmenuje slavný detektiv z Baker Street v Londýně?"
      },
      "T": {
        "odpoved": "True Detective",
        "otazka": "Jaký je anglický název seriálu Temný případ?"
      },
      "V": {
        "odpoved": "Vera",
        "otazka": "Jak se jmenuje britský seriál o detektivce Veře Stanhopeové?"
      },
      "W": {
        "odpoved": "Watson",
        "otazka": "Jaké příjmení má doktor John, věrný společník Sherlocka Holmese?"
      },
      "X": {
        "odpoved": "X-Files",
        "otazka": "Jaký je anglický název seriálu Akta X bez členu The?"
      },
      "Z": {
        "odpoved": "Zootropolis",
        "otazka": "Ve kterém animovaném filmu vyšetřuje králičice Judy Hopkavá zmizení zvířat?"
      }
    },
    "tema": "Filmy"
  },
  {
    "nazev": "Detektivky 2",
    "otazky": {
      "A": {
        "odpoved": "Adrian Monk",
        "otazka": "Jak se jmenuje detektiv s mnoha fobiemi ze seriálu Můj přítel Monk?"
      },
      "B": {
        "odpoved": "Bones",
        "otazka": "Jaký je anglický název seriálu Sběratelé kostí?"
      },
      "C": {
        "odpoved": "Castle",
        "otazka": "Jak se jmenuje seriál o spisovateli Richardovi, který pomáhá policii v New Yorku?"
      },
      "D": {
        "odpoved": "Derrick",
        "otazka": "Jak se jmenuje německý inspektor Stephan z Mnichova z dlouhého seriálu?"
      },
      "E": {
        "odpoved": "Endeavour",
        "otazka": "Jak se jmenuje seriál o mladém inspektorovi Morseovi?"
      },
      "F": {
        "odpoved": "Frances McDormand",
        "otazka": "Která herečka hrála policistku Marge Gundersonovou ve filmu Fargo?"
      },
      "G": {
        "odpoved": "George Gently",
        "otazka": "Jak se jmenuje britský inspektor George z šedesátých let dvacátého století?"
      },
      "H": {
        "odpoved": "Hříšní lidé města pražského",
        "otazka": "Jak se jmenuje český seriál o radovi Vacátkovi a pražské mordpartě?"
      },
      "CH": {
        "odpoved": "Chesterton",
        "otazka": "Jaké příjmení měl Gilbert Keith, autor příběhů o Otci Brownovi?"
      },
      "I": {
        "odpoved": "Idris Elba",
        "otazka": "Který herec hrál londýnského detektiva Johna Luthera?"
      },
      "J": {
        "odpoved": "Jeremy Brett",
        "otazka": "Který britský herec hrál Sherlocka Holmese v seriálu z osmdesátých let?"
      },
      "K": {
        "odpoved": "Kriminálka Las Vegas",
        "otazka": "Jak se česky jmenuje seriál CSI odehrávající se v nevadském městě hazardu?"
      },
      "L": {
        "odpoved": "L.A. Confidential",
        "otazka": "Jaký je anglický název filmu L.A. Přísně tajné?"
      },
      "M": {
        "odpoved": "Martin Freeman",
        "otazka": "Který herec hrál doktora Watsona v britském seriálu Sherlock?"
      },
      "N": {
        "odpoved": "NCIS",
        "otazka": "Jaká zkratka označuje americký seriál Námořní vyšetřovací služba?"
      },
      "O": {
        "odpoved": "Olivia Bensonová",
        "otazka": "Jak se jmenuje detektivka ze seriálu Zákon a pořádek, kterou hraje Mariska Hargitay?"
      },
      "P": {
        "odpoved": "Případy detektiva Murdocha",
        "otazka": "Jak se jmenuje kanadský seriál o torontském detektivovi z viktoriánské doby?"
      },
      "R": {
        "odpoved": "Rapl",
        "otazka": "Jak se jmenuje český seriál, který navazuje na Cirkus Bukowsky postavou majora Kuneše?"
      },
      "S": {
        "odpoved": "Specialisté",
        "otazka": "Jak se jmenuje český kriminální seriál o týmu majora Strouhala?"
      },
      "T": {
        "odpoved": "Temný případ",
        "otazka": "Jak se česky jmenuje americký seriál True Detective?"
      },
      "V": {
        "odpoved": "V.I.P. vraždy",
        "otazka": "Jak se jmenuje český seriál o spisovatelce Klaudii Wolfové a kapitánovi Beranovi?"
      },
      "W": {
        "odpoved": "Wallander",
        "otazka": "Jaké příjmení má švédský komisař Kurt z Ystadu?"
      },
      "Z": {
        "odpoved": "Zákon a pořádek",
        "otazka": "Jak se česky jmenuje dlouhý americký seriál Law and Order?"
      },
      "Ž": {
        "odpoved": "Žena v okně",
        "otazka": "Jak se jmenuje film o ženě, která z okna sleduje sousedy a vidí možnou vraždu?"
      }
    },
    "tema": "Filmy"
  },
  {
    "nazev": "Detektivky 3",
    "otazky": {
      "A": {
        "odpoved": "Alfred Hitchcock",
        "otazka": "Který režisér natočil filmy Okno do dvora a Vertigo?"
      },
      "B": {
        "odpoved": "Broadchurch",
        "otazka": "Jak se jmenuje britský seriál o vraždě chlapce v přímořském městečku?"
      },
      "C": {
        "odpoved": "Cagneyová a Laceyová",
        "otazka": "Jak se jmenuje americký seriál o dvou newyorských policistkách Christine a Mary Beth?"
      },
      "D": {
        "odpoved": "Dexter",
        "otazka": "Jak se jmenuje forenzní analytik z Miami, který tajně vraždí zločince?"
      },
      "E": {
        "odpoved": "Eliot Ness",
        "otazka": "Jak se jmenoval agent, který v seriálu Nepodplatitelní bojoval proti Al Caponovi?"
      },
      "F": {
        "odpoved": "Fincher",
        "otazka": "Jaké příjmení má David, režisér filmů Sedm a Zodiac?"
      },
      "G": {
        "odpoved": "Grantchester",
        "otazka": "Jak se jmenuje britský seriál o vikáři Sidneym Chambersovi, který řeší zločiny?"
      },
      "H": {
        "odpoved": "Hannibal",
        "otazka": "Jak se jmenuje seriál o kanibalovi Lecterovi a profilerovi Willu Grahamovi?"
      },
      "CH": {
        "odpoved": "Chinatown",
        "otazka": "Jaký je anglický název filmu Čínská čtvrť s Jackem Nicholsonem?"
      },
      "I": {
        "odpoved": "Inspektor Šikula",
        "otazka": "Jak se česky jmenuje animovaný inspektor s prodlužovacími končetinami?"
      },
      "J": {
        "odpoved": "Jodie Foster",
        "otazka": "Která herečka hrála Clarice Starlingovou ve filmu Mlčení jehňátek?"
      },
      "K": {
        "odpoved": "Kapitán Exner",
        "otazka": "Jak se jmenuje český detektiv Václava Erbena z filmů a seriálu?"
      },
      "L": {
        "odpoved": "Labyrint",
        "otazka": "Jak se jmenuje český kriminální seriál o týmu majora Remeše?"
      },
      "M": {
        "odpoved": "Midsomer",
        "otazka": "V kterém fiktivním anglickém hrabství se odehrávají Vraždy v Midsomeru?"
      },
      "N": {
        "odpoved": "Nancy Drewová",
        "otazka": "Jak se jmenuje mladá americká detektivka z knih a seriálů?"
      },
      "O": {
        "odpoved": "Okno do dvora",
        "otazka": "Ve kterém filmu Alfreda Hitchcocka sleduje fotograf sousedy přes dvůr?"
      },
      "P": {
        "odpoved": "Perry Mason",
        "otazka": "Jak se jmenuje advokát detektiv z amerického seriálu?"
      },
      "R": {
        "odpoved": "Robert Downey mladší",
        "otazka": "Který herec hrál Sherlocka Holmese ve filmech Guye Ritchieho?"
      },
      "S": {
        "odpoved": "Sedm",
        "otazka": "Ve kterém filmu vrah zabíjí podle sedmi smrtelných hříchů?"
      },
      "T": {
        "odpoved": "Twin Peaks",
        "otazka": "Jak se jmenuje seriál o vraždě Laury Palmerové a agentovi Cooperovi?"
      },
      "U": {
        "odpoved": "Uprchlík",
        "otazka": "Ve kterém filmu pronásleduje šerif Gerard uprchlého doktora Kimbla?"
      },
      "V": {
        "odpoved": "Vertigo",
        "otazka": "Ve kterém filmu Hitchcocka má detektiv Scottie strach z výšek?"
      },
      "W": {
        "odpoved": "William Petersen",
        "otazka": "Který herec hrál Gila Grissoma v seriálu Kriminálka Las Vegas?"
      },
      "Z": {
        "odpoved": "Zodiac",
        "otazka": "Jak se jmenuje film o pátrání po vrahovi, který posílal dopisy novinám?"
      },
      "Ž": {
        "odpoved": "Žena ve vlaku",
        "otazka": "Jak se jmenuje film o Rachel, která z vlaku sleduje dům u trati?"
      }
    },
    "tema": "Filmy"
  },
  {
    "nazev": "Detektivky 4",
    "otazky": {
      "A": {
        "odpoved": "Anthony Hopkins",
        "otazka": "Který herec hrál Hannibala Lectera ve filmu Mlčení jehňátek?"
      },
      "B": {
        "odpoved": "Basil Rathbone",
        "otazka": "Který herec hrál Sherlocka Holmese ve starých hollywoodských filmech?"
      },
      "C": {
        "odpoved": "Clarice Starlingová",
        "otazka": "Jak se jmenuje agentka FBI z filmu Mlčení jehňátek?"
      },
      "D": {
        "odpoved": "Devadesátky",
        "otazka": "Jak se jmenuje český seriál o orlických vraždách a zločinu devadesátých let?"
      },
      "E": {
        "odpoved": "Emily Deschanel",
        "otazka": "Která herečka hrála antropoložku Temperance Brennanovou v seriálu Sběratelé kostí?"
      },
      "F": {
        "odpoved": "Frost",
        "otazka": "Jaké příjmení má britský inspektor Jack z Dentonu?"
      },
      "G": {
        "odpoved": "Gene Hunt",
        "otazka": "Jak se jmenuje drsný detektiv ze seriálu Life on Mars?"
      },
      "H": {
        "odpoved": "Happy Valley",
        "otazka": "Jak se jmenuje britský seriál o policistce Catherine Cawoodové?"
      },
      "CH": {
        "odpoved": "Chandler",
        "otazka": "Jaké příjmení měl Raymond, autor detektiva Philipa Marlowa?"
      },
      "I": {
        "odpoved": "Ian McKellen",
        "otazka": "Který herec hrál starého Sherlocka Holmese ve filmu Pan Holmes?"
      },
      "J": {
        "odpoved": "Jonathan Creek",
        "otazka": "Jak se jmenuje britský detektiv, který vymýšlí kouzelnické triky?"
      },
      "K": {
        "odpoved": "Kuneš",
        "otazka": "Jaké příjmení má major ze seriálu Rapl, kterého hraje Hynek Čermák?"
      },
      "L": {
        "odpoved": "Lupin",
        "otazka": "Jak se jmenuje seriál o zloději Assaneovi Diopovi, který obdivuje Arsèna Lupina?"
      },
      "M": {
        "odpoved": "Maigret",
        "otazka": "Jak se jmenuje pařížský komisař Jules z knih Georgese Simenona?"
      },
      "N": {
        "odpoved": "Na nože",
        "otazka": "Jak se česky jmenuje film Knives Out o detektivovi Benoitu Blancovi?"
      },
      "O": {
        "odpoved": "Olivia Colman",
        "otazka": "Která herečka hrála detektivku Ellie Millerovou v seriálu Broadchurch?"
      },
      "P": {
        "odpoved": "Případy 1. oddělení",
        "otazka": "Jak se jmenuje český seriál podle skutečných případů pražské mordparty?"
      },
      "Q": {
        "odpoved": "Quincy",
        "otazka": "Jak se jmenuje americký seriál o soudním lékaři, který řeší vraždy?"
      },
      "R": {
        "odpoved": "Rebus",
        "otazka": "Jaké příjmení má edinburský inspektor John z knih Iana Rankina?"
      },
      "S": {
        "odpoved": "Saga Norénová",
        "otazka": "Jak se jmenuje švédská detektivka ze seriálu Most?"
      },
      "T": {
        "odpoved": "Taggart",
        "otazka": "Jak se jmenuje skotský kriminální seriál z Glasgow?"
      },
      "U": {
        "odpoved": "Unforgotten",
        "otazka": "Jak se jmenuje britský seriál o detektivce Cassie Stuartové a starých případech?"
      },
      "V": {
        "odpoved": "Vacátko",
        "otazka": "Jaké příjmení má policejní rada Josef z Hříšných lidí města pražského?"
      },
      "W": {
        "odpoved": "Will Graham",
        "otazka": "Jak se jmenuje profiler FBI ze seriálu Hannibal?"
      },
      "Y": {
        "odpoved": "Young Wallander",
        "otazka": "Jak se jmenuje seriál o mladém Kurtovi Wallanderovi?"
      },
      "Z": {
        "odpoved": "Zmizelá",
        "otazka": "Jak se česky jmenuje film Gone Girl o zmizení Amy Dunneové?"
      }
    },
    "tema": "Filmy"
  },
  {
    "nazev": "Simpsonovi 1",
    "otazky": {
      "A": {
        "odpoved": "Abraham Simpson",
        "otazka": "Jak se jmenuje Homerův otec a dědeček dětí?"
      },
      "B": {
        "odpoved": "Bart Simpson",
        "otazka": "Jak se jmenuje nejstarší dítě Homera a Marge?"
      },
      "C": {
        "odpoved": "Carl Carlson",
        "otazka": "Jak se jmenuje Homerův kolega z elektrárny s příjmením Carlson?"
      },
      "D": {
        "odpoved": "Duff",
        "otazka": "Jak se jmenuje pivo, které Homer pije v hospodě?"
      },
      "E": {
        "odpoved": "Edna Krabappelová",
        "otazka": "Jak se jmenovala Bartova učitelka?"
      },
      "F": {
        "odpoved": "Flanders",
        "otazka": "Jaké příjmení má soused Ned?"
      },
      "G": {
        "odpoved": "Groening",
        "otazka": "Jaké příjmení má tvůrce seriálu Matt?"
      },
      "H": {
        "odpoved": "Homer Simpson",
        "otazka": "Jak se jmenuje otec rodiny Simpsonových?"
      },
      "CH": {
        "odpoved": "Chalmers",
        "otazka": "Jaké příjmení má školní inspektor Gary?"
      },
      "I": {
        "odpoved": "Itchy",
        "otazka": "Jak se jmenuje myšák z kresleného seriálu, který sledují Bart a Lisa?"
      },
      "J": {
        "odpoved": "Jaderná elektrárna",
        "otazka": "Jaký podnik ve Springfieldu zaměstnává Homera?"
      },
      "K": {
        "odpoved": "Krusty",
        "otazka": "Jak se jmenuje klaun z televizního pořadu pro děti?"
      },
      "L": {
        "odpoved": "Lisa Simpsonová",
        "otazka": "Jak se jmenuje prostřední dítě Simpsonových, které hraje na saxofon?"
      },
      "M": {
        "odpoved": "Marge Simpsonová",
        "otazka": "Jak se jmenuje matka rodiny s modrými vlasy?"
      },
      "N": {
        "odpoved": "Ned Flanders",
        "otazka": "Jak se jmenuje zbožný soused Simpsonových?"
      },
      "O": {
        "odpoved": "Otto Mann",
        "otazka": "Jak se jmenuje řidič školního autobusu?"
      },
      "P": {
        "odpoved": "Patty Bouvierová",
        "otazka": "Jak se jmenuje jedna ze sester Marge, dvojče Selmy?"
      },
      "Q": {
        "odpoved": "Quimby",
        "otazka": "Jaké příjmení má starosta Joe?"
      },
      "R": {
        "odpoved": "Ralph Wiggum",
        "otazka": "Jak se jmenuje syn náčelníka policie Wigguma?"
      },
      "S": {
        "odpoved": "Springfield",
        "otazka": "Jak se jmenuje město, kde žijí Simpsonovi?"
      },
      "T": {
        "odpoved": "Todd Flanders",
        "otazka": "Jak se jmenuje mladší syn Neda Flanderse?"
      },
      "U": {
        "odpoved": "Uter Zörker",
        "otazka": "Jak se jmenuje německý výměnný žák ze springfieldské základní školy?"
      },
      "V": {
        "odpoved": "Vlastimil Zavřel",
        "otazka": "Kdo v českém dabingu mluví Homera?"
      },
      "W": {
        "odpoved": "Waylon Smithers",
        "otazka": "Jak se jmenuje asistent pana Burnse?"
      },
      "Y": {
        "odpoved": "Yale",
        "otazka": "Na jaké univerzitě studoval pan Burns?"
      },
      "Z": {
        "odpoved": "Ziff",
        "otazka": "Jaké příjmení má bývalý spolužák Marge Artie?"
      },
      "Ž": {
        "odpoved": "Žlutá",
        "otazka": "Jakou barvu má kůže Simpsonových?"
      }
    },
    "tema": "Simpsonovi"
  },
  {
    "nazev": "Simpsonovi 2",
    "otazky": {
      "A": {
        "odpoved": "Apu",
        "otazka": "Kdo prodává v obchodě Kwik-E-Mart?"
      },
      "B": {
        "odpoved": "Barney Gumble",
        "otazka": "Jak se jmenuje Homerův kamarád z hospody u Vočka?"
      },
      "C": {
        "odpoved": "Clancy Wiggum",
        "otazka": "Jak se jmenuje náčelník springfieldské policie?"
      },
      "D": {
        "odpoved": "Donuty",
        "otazka": "Jaké sladké pečivo s polevou má Homer nejraději?"
      },
      "E": {
        "odpoved": "Evergreen Terrace",
        "otazka": "Jak se jmenuje ulice, kde bydlí Simpsonovi?"
      },
      "F": {
        "odpoved": "Frank Grimes",
        "otazka": "Jak se jmenoval Homerův kolega, který ho nemohl vystát?"
      },
      "G": {
        "odpoved": "Gil Gunderson",
        "otazka": "Jak se jmenuje věčně nešťastný prodejce Gil příjmením?"
      },
      "H": {
        "odpoved": "Hans Moleman",
        "otazka": "Jak se jmenuje drobný starý muž s velkými brýlemi, kterému se pořád něco stane?"
      },
      "CH": {
        "odpoved": "Chili",
        "otazka": "Jaké pálivé jídlo Homer snědl a měl po něm vidiny?"
      },
      "I": {
        "odpoved": "Itálie",
        "otazka": "Do jaké země jela rodina v díle, kde potkala Leváčka Boba jako starostu?"
      },
      "J": {
        "odpoved": "Jimbo Jones",
        "otazka": "Jak se jmenuje školní rváč s čepicí a příjmením Jones?"
      },
      "K": {
        "odpoved": "Kwik-E-Mart",
        "otazka": "Jak se jmenuje obchod, kde prodává Apu?"
      },
      "L": {
        "odpoved": "Lenny Leonard",
        "otazka": "Jak se jmenuje Homerův kolega z elektrárny s příjmením Leonard?"
      },
      "M": {
        "odpoved": "Maggie Simpsonová",
        "otazka": "Jak se jmenuje nejmladší dítě Simpsonových s dudlíkem?"
      },
      "N": {
        "odpoved": "Nelson Muntz",
        "otazka": "Jak se jmenuje školní rváč, který se směje Ha ha?"
      },
      "O": {
        "odpoved": "Osm",
        "otazka": "Kolik let je Lise Simpsonové?"
      },
      "P": {
        "odpoved": "Poochie",
        "otazka": "Jak se jmenoval kreslený pes přidaný do seriálu Itchy a Scratchy?"
      },
      "R": {
        "odpoved": "Rod Flanders",
        "otazka": "Jak se jmenuje starší syn Neda Flanderse?"
      },
      "S": {
        "odpoved": "Skinner",
        "otazka": "Jaké příjmení má ředitel školy Seymour?"
      },
      "T": {
        "odpoved": "Terri",
        "otazka": "Jak se jmenuje sestra Sherri z dvojčat ve škole?"
      },
      "U": {
        "odpoved": "Učitelka",
        "otazka": "Čím byla Edna Krabappelová ve škole?"
      },
      "V": {
        "odpoved": "Vočko",
        "otazka": "Jak se česky jmenuje hospodský Moe?"
      },
      "W": {
        "odpoved": "Wiggum",
        "otazka": "Jaké příjmení má náčelník policie Clancy?"
      },
      "Y": {
        "odpoved": "Yeardley Smith",
        "otazka": "Kdo v anglickém originále mluví Lisu?"
      },
      "Z": {
        "odpoved": "Zörker",
        "otazka": "Jaké příjmení má německý výměnný žák Uter?"
      },
      "Ž": {
        "odpoved": "Žena",
        "otazka": "Čím je Marge pro Homera?"
      }
    },
    "tema": "Simpsonovi"
  },
  {
    "nazev": "Simpsonovi 3",
    "otazky": {
      "A": {
        "odpoved": "Agnes Skinnerová",
        "otazka": "Jak se jmenuje matka ředitele Skinnera?"
      },
      "B": {
        "odpoved": "Burns",
        "otazka": "Jaké příjmení má majitel jaderné elektrárny Charles Montgomery?"
      },
      "C": {
        "odpoved": "Cecil Terwilliger",
        "otazka": "Jak se jmenuje bratr Leváčka Boba?"
      },
      "D": {
        "odpoved": "Dejdar",
        "otazka": "Jaké příjmení má český dabér Barta Martin?"
      },
      "E": {
        "odpoved": "El Barto",
        "otazka": "Jakou přezdívkou podepisuje Bart své graffiti?"
      },
      "F": {
        "odpoved": "Frink",
        "otazka": "Jaké příjmení má profesor vynálezce John?"
      },
      "G": {
        "odpoved": "Gary Chalmers",
        "otazka": "Jak se jmenuje školní inspektor s příjmením Chalmers?"
      },
      "H": {
        "odpoved": "Herb Powell",
        "otazka": "Jak se jmenuje Homerův nevlastní bratr?"
      },
      "CH": {
        "odpoved": "Chief Wiggum",
        "otazka": "Jak se anglicky říká náčelníkovi Wiggumovi?"
      },
      "I": {
        "odpoved": "Irsko",
        "otazka": "Do jaké země jel děda Simpson s rodinou v díle o jeho staré hospodě?"
      },
      "J": {
        "odpoved": "Janey Powell",
        "otazka": "Jak se jmenuje kamarádka Lisy s příjmením Powell?"
      },
      "K": {
        "odpoved": "Kent Brockman",
        "otazka": "Jak se jmenuje hlasatel springfieldských zpráv?"
      },
      "L": {
        "odpoved": "Lionel Hutz",
        "otazka": "Jak se jmenuje pochybný právník Lionel příjmením?"
      },
      "M": {
        "odpoved": "Milhouse Van Houten",
        "otazka": "Jak se jmenuje nejlepší kamarád Barta?"
      },
      "N": {
        "odpoved": "Nick",
        "otazka": "Jaké křestní jméno má pochybný doktor Riviera?"
      },
      "O": {
        "odpoved": "Ollie Williams",
        "otazka": "Jak se jmenuje reportér počasí z Kentových zpráv?"
      },
      "P": {
        "odpoved": "Princess",
        "otazka": "Jak se jmenoval poni, kterého Homer koupil Lise?"
      },
      "R": {
        "odpoved": "Rainier Wolfcastle",
        "otazka": "Jak se jmenuje akční herec, který hraje ve filmech o McBainovi?"
      },
      "S": {
        "odpoved": "Selma Bouvierová",
        "otazka": "Jak se jmenuje sestra Marge, která pracuje na dopravním úřadě?"
      },
      "T": {
        "odpoved": "Troy McClure",
        "otazka": "Jak se jmenuje herec z naučných filmů Troy příjmením?"
      },
      "U": {
        "odpoved": "Uhlíková tyč",
        "otazka": "Jaký neživý předmět se stal hrdinou místo Homera po vesmírné misi?"
      },
      "V": {
        "odpoved": "Van Houten",
        "otazka": "Jaké příjmení má Milhouse?"
      },
      "W": {
        "odpoved": "Wendell Borton",
        "otazka": "Jak se jmenuje spolužák Barta, kterému bývá špatně v autobuse?"
      },
      "Z": {
        "odpoved": "Zelené šaty",
        "otazka": "Jaké oblečení obvykle nosí Marge?"
      },
      "Ž": {
        "odpoved": "Život v pekle",
        "otazka": "Jak se česky jmenuje komiks Matta Groeninga, který předcházel Simpsonovým?"
      }
    },
    "tema": "Simpsonovi"
  },
  {
    "nazev": "Simpsonovi 4",
    "otazky": {
      "A": {
        "odpoved": "Artie Ziff",
        "otazka": "Jak se jmenuje bývalý spolužák, který se kdysi ucházel o Marge?"
      },
      "B": {
        "odpoved": "Bob",
        "otazka": "Jak se křestním jménem jmenuje Leváček, zločinec s velkými vlasy?"
      },
      "C": {
        "odpoved": "Cletus Spuckler",
        "otazka": "Jak se jmenuje venkovan Cletus příjmením?"
      },
      "D": {
        "odpoved": "Doktor Hibbert",
        "otazka": "Kdo je rodinným lékařem Simpsonových?"
      },
      "E": {
        "odpoved": "Eddie",
        "otazka": "Jak se jmenuje policista, který jezdí s náčelníkem Wiggumem a Louem?"
      },
      "F": {
        "odpoved": "Fox",
        "otazka": "Jaká americká televize vysílá Simpsonovy v USA?"
      },
      "G": {
        "odpoved": "Gumble",
        "otazka": "Jaké příjmení má Barney z hospody?"
      },
      "H": {
        "odpoved": "Helen Lovejoyová",
        "otazka": "Jak se jmenuje žena reverenda Lovejoye?"
      },
      "CH": {
        "odpoved": "Charles Montgomery Burns",
        "otazka": "Jak se celým jménem jmenuje pan Burns?"
      },
      "I": {
        "odpoved": "Isabel Gutierrezová",
        "otazka": "Jak se jmenuje nová žákyně, se kterou se Lisa spřátelila?"
      },
      "J": {
        "odpoved": "Jasper Beardley",
        "otazka": "Jak se jmenuje starý muž z domova důchodců s dlouhým vousem?"
      },
      "K": {
        "odpoved": "Kearney",
        "otazka": "Jak se jmenuje školní rváč z party Jimba, který má oholenou hlavu?"
      },
      "L": {
        "odpoved": "Luann Van Houtenová",
        "otazka": "Jak se jmenuje matka Milhouse?"
      },
      "M": {
        "odpoved": "Moe Szyslak",
        "otazka": "Jak se jmenuje hospodský, kterému se česky říká Vočko?"
      },
      "N": {
        "odpoved": "Nahasapeemapetilon",
        "otazka": "Jaké dlouhé příjmení má Apu?"
      },
      "O": {
        "odpoved": "Ogdenville",
        "otazka": "Jak se jmenuje město nedaleko Springfieldu, známé norskými přistěhovalci?"
      },
      "P": {
        "odpoved": "Profesor Frink",
        "otazka": "Kdo je springfieldský vynálezce s velkými brýlemi a příjmením Frink?"
      },
      "R": {
        "odpoved": "Ruth Powersová",
        "otazka": "Jak se jmenuje sousedka Simpsonových Ruth příjmením?"
      },
      "S": {
        "odpoved": "Saxofon",
        "otazka": "Na jaký hudební nástroj hraje Lisa?"
      },
      "T": {
        "odpoved": "Tlustý Tony",
        "otazka": "Jak se jmenuje springfieldský mafián Tony s přezdívkou podle postavy?"
      },
      "U": {
        "odpoved": "Ulice",
        "otazka": "Čím je Evergreen Terrace, kde stojí dům Simpsonových?"
      },
      "V": {
        "odpoved": "Vánoce",
        "otazka": "K jakým svátkům se vázala první vysílaná epizoda Simpsonových?"
      },
      "W": {
        "odpoved": "Wolfcastle",
        "otazka": "Jaké příjmení má akční herec Rainier?"
      },
      "Z": {
        "odpoved": "Základní škola",
        "otazka": "Jakou školu navštěvují Bart a Lisa ve Springfieldu?"
      }
    },
    "tema": "Simpsonovi"
  },
  {
    "nazev": "Simpsonovi 5",
    "otazky": {
      "A": {
        "odpoved": "Allison Taylorová",
        "otazka": "Jak se jmenuje chytrá spolužačka Lisy Allison příjmením?"
      },
      "B": {
        "odpoved": "Bouvierová",
        "otazka": "Jaké bylo příjmení Marge za svobodna?"
      },
      "C": {
        "odpoved": "Capital City",
        "otazka": "Jak se jmenuje hlavní město státu, ve kterém leží Springfield?"
      },
      "D": {
        "odpoved": "Dolph",
        "otazka": "Jak se jmenuje rváč z party Jimba s vlasy přes oko?"
      },
      "E": {
        "odpoved": "Elizabeth Hooverová",
        "otazka": "Jak se jmenuje učitelka Lisy?"
      },
      "F": {
        "odpoved": "Fat Tony",
        "otazka": "Jak se anglicky jmenuje mafián Tlustý Tony?"
      },
      "G": {
        "odpoved": "Gerald",
        "otazka": "Jak se jmenuje miminko s jedním obočím, rival Maggie?"
      },
      "H": {
        "odpoved": "Helena Štáchová",
        "otazka": "Kdo v českém dabingu mluvil Lisu?"
      },
      "CH": {
        "odpoved": "Chester Lampwick",
        "otazka": "Jak se jmenuje tvůrce Itchyho, kterému Roger Meyers nápad ukradl?"
      },
      "I": {
        "odpoved": "Inteligentní",
        "otazka": "Jaká je Lisa ve škole, když má samé dobré známky a ráda čte?"
      },
      "J": {
        "odpoved": "Joe Quimby",
        "otazka": "Jak se jmenuje starosta Springfieldu?"
      },
      "K": {
        "odpoved": "Kang",
        "otazka": "Jak se jmenuje jeden z mimozemšťanů s chapadly, druhý je Kodos?"
      },
      "L": {
        "odpoved": "Lábus",
        "otazka": "Jaké příjmení má český dabér Marge Jiří?"
      },
      "M": {
        "odpoved": "Martin Prince",
        "otazka": "Jak se jmenuje chytrý spolužák Barta Martin příjmením?"
      },
      "N": {
        "odpoved": "Nancy Cartwrightová",
        "otazka": "Kdo v anglickém originále mluví Barta?"
      },
      "O": {
        "odpoved": "Otec",
        "otazka": "Čím je Homer pro Barta, Lisu a Maggie?"
      },
      "P": {
        "odpoved": "Pivo",
        "otazka": "Jaký nápoj značky Duff pije Homer v hospodě?"
      },
      "R": {
        "odpoved": "Roger Meyers",
        "otazka": "Jak se jmenuje ředitel studia, které vyrábí Itchyho a Scratchyho?"
      },
      "S": {
        "odpoved": "Snowball",
        "otazka": "Jak se jmenuje kočka Simpsonových?"
      },
      "T": {
        "odpoved": "Timothy Lovejoy",
        "otazka": "Jak se křestním jménem jmenuje reverend Lovejoy?"
      },
      "U": {
        "odpoved": "UFO",
        "otazka": "V čem létají mimozemšťané Kang a Kodos?"
      },
      "V": {
        "odpoved": "Veterán",
        "otazka": "Čím je děda Abraham z druhé světové války?"
      },
      "W": {
        "odpoved": "Willie",
        "otazka": "Jaké křestní jméno má školník ze základní školy?"
      },
      "Z": {
        "odpoved": "Zavřel",
        "otazka": "Jaké příjmení má český dabér Homera Vlastimil?"
      }
    },
    "tema": "Simpsonovi"
  },
  {
    "tema": "Teorie velkého třesku",
    "nazev": "Teorie velkého třesku 1",
    "otazky": {
      "A": {
        "otazka": "Jak se jmenuje neurobioložka, která se stane Sheldonovou manželkou?",
        "odpoved": "Amy Farrah Fowler"
      },
      "B": {
        "otazka": "Jaké slovo Sheldon zvolá, když někoho nachytá?",
        "odpoved": "Bazinga"
      },
      "C": {
        "otazka": "Na kterém institutu v Pasadeně pracují Sheldon a Leonard?",
        "odpoved": "Caltech"
      },
      "D": {
        "otazka": "Jaký fyzikální jev představoval Sheldonův pruhovaný halloweenský kostým?",
        "odpoved": "Dopplerův efekt"
      },
      "E": {
        "otazka": "Který podnikatel se v seriálu objevil při dobročinném výdeji jídla s Howardem?",
        "odpoved": "Elon Musk"
      },
      "F": {
        "otazka": "Který rychlý superhrdina je na Sheldonově tričku s bleskem?",
        "odpoved": "Flash"
      },
      "G": {
        "otazka": "Jak se jmenuje Sheldonův starší bratr?",
        "odpoved": "Georgie Cooper"
      },
      "H": {
        "otazka": "Jak se jmenuje inženýr, který letěl na vesmírnou stanici?",
        "odpoved": "Howard Wolowitz"
      },
      "CH": {
        "otazka": "Jak se jmenuje jeden z tvůrců seriálu?",
        "odpoved": "Chuck Lorre"
      },
      "I": {
        "otazka": "Z které země pochází Raj?",
        "odpoved": "Indie"
      },
      "J": {
        "otazka": "Který herec hraje Sheldona?",
        "odpoved": "Jim Parsons"
      },
      "K": {
        "otazka": "Která herečka hraje Penny?",
        "odpoved": "Kaley Cuoco"
      },
      "L": {
        "otazka": "Jak se jmenuje Sheldonův spolubydlící a experimentální fyzik?",
        "odpoved": "Leonard Hofstadter"
      },
      "M": {
        "otazka": "Která herečka hraje Bernadette?",
        "odpoved": "Melissa Rauch"
      },
      "N": {
        "otazka": "Z kterého amerického státu pochází Penny?",
        "odpoved": "Nebraska"
      },
      "O": {
        "otazka": "Jaký obchod vede Stuart?",
        "odpoved": "Obchod s komiksy"
      },
      "P": {
        "otazka": "Jak se jmenuje servírka a začínající herečka, která bydlí naproti klukům?",
        "odpoved": "Penny"
      },
      "R": {
        "otazka": "Jak se celým jménem jmenuje astrofyzik Raj?",
        "odpoved": "Rajesh Koothrappali"
      },
      "S": {
        "otazka": "Jak se jmenuje teoretický fyzik, který miluje své místo na pohovce?",
        "odpoved": "Sheldon Cooper"
      },
      "T": {
        "otazka": "Které teorii se Sheldon věnuje jako teoretický fyzik?",
        "odpoved": "Teorie strun"
      },
      "U": {
        "otazka": "Jaký podepsaný dárek od Penny Sheldona dojal až k objetí?",
        "odpoved": "Ubrousek od Leonarda Nimoye"
      },
      "V": {
        "otazka": "Jaké dopravní prostředky Sheldon nadšeně obdivuje a sbírá jejich modely?",
        "odpoved": "Vlaky"
      },
      "W": {
        "otazka": "Který herec ze Star Treku byl dlouho Sheldonovým nepřítelem?",
        "odpoved": "Wil Wheaton"
      },
      "X": {
        "otazka": "Který tým mutantích superhrdinů z komiksů kluci sledují?",
        "odpoved": "X-Men"
      },
      "Y": {
        "otazka": "Jak se anglicky jmenuje seriál o Sheldonově dětství?",
        "odpoved": "Young Sheldon"
      },
      "Z": {
        "otazka": "Jak se jmenuje Pennyin přítel, který se Sheldonovi líbil jako kamarád?",
        "odpoved": "Zack Johnson"
      },
      "Ž": {
        "otazka": "Který kov přitahuje magnet?",
        "odpoved": "Železo"
      }
    }
  },
  {
    "tema": "Teorie velkého třesku",
    "nazev": "Teorie velkého třesku 2",
    "otazky": {
      "A": {
        "otazka": "Jak se jmenuje Sheldonova asistentka, které se líbil Leonard?",
        "odpoved": "Alex Jensen"
      },
      "B": {
        "otazka": "Jak se jmenuje mikrobioložka a Howardova manželka?",
        "odpoved": "Bernadette Rostenkowski"
      },
      "C": {
        "otazka": "Která herečka propůjčila hlas Howardově matce?",
        "odpoved": "Carol Ann Susi"
      },
      "D": {
        "otazka": "Jak se celým jménem jmenuje Howardova matka?",
        "odpoved": "Debbie Wolowitz"
      },
      "E": {
        "otazka": "Jak se jmenuje fyzička, která navštívila Caltech a okouzlila kluky?",
        "odpoved": "Elizabeth Plimpton"
      },
      "F": {
        "otazka": "Jaké je Amyino příjmení?",
        "odpoved": "Fowler"
      },
      "G": {
        "otazka": "Jaké je příjmení herce Johnnyho, představitele Leonarda?",
        "odpoved": "Galecki"
      },
      "H": {
        "otazka": "Jak se jmenuje dcera Howarda a Bernadette?",
        "odpoved": "Halley Wolowitz"
      },
      "CH": {
        "otazka": "Který vědní obor zkoumá látky a jejich reakce?",
        "odpoved": "Chemie"
      },
      "I": {
        "otazka": "Který herec hraje mladého Sheldona v seriálu o jeho dětství?",
        "odpoved": "Iain Armitage"
      },
      "J": {
        "otazka": "Který herec hraje Barryho Kripkeho?",
        "odpoved": "John Ross Bowie"
      },
      "K": {
        "otazka": "Jaké je příjmení Barryho, Sheldonova kolegy s vadou řeči?",
        "odpoved": "Kripke"
      },
      "L": {
        "otazka": "Která fyzička z Caltechu chodila s Leonardem?",
        "odpoved": "Leslie Winkle"
      },
      "M": {
        "otazka": "Která herečka hraje Amy?",
        "odpoved": "Mayim Bialik"
      },
      "N": {
        "otazka": "Jaké ocenění získají Sheldon a Amy za fyziku na konci seriálu?",
        "odpoved": "Nobelova cena"
      },
      "O": {
        "otazka": "Z kterého města v Nebrasce pochází Penny?",
        "odpoved": "Omaha"
      },
      "P": {
        "otazka": "Jak se jmenuje Rajova sestra, která chodila s Leonardem?",
        "odpoved": "Priya Koothrappali"
      },
      "R": {
        "otazka": "Jaké bylo Bernadettino příjmení za svobodna?",
        "odpoved": "Rostenkowski"
      },
      "S": {
        "otazka": "Jak se jmenuje majitel obchodu s komiksy?",
        "odpoved": "Stuart Bloom"
      },
      "T": {
        "otazka": "Z kterého amerického státu pochází Sheldon?",
        "odpoved": "Texas"
      },
      "U": {
        "otazka": "Na které britské univerzitě získal Raj doktorát?",
        "odpoved": "Univerzita v Cambridge"
      },
      "V": {
        "otazka": "Kam Howard letěl jako astronaut?",
        "odpoved": "Vesmírná stanice"
      },
      "W": {
        "otazka": "Za kterou superhrdinku se Penny převlékla do týmu Ligy spravedlnosti?",
        "odpoved": "Wonder Woman"
      },
      "X": {
        "otazka": "Kterou herní konzoli kluci používají při hraní hry Halo?",
        "odpoved": "Xbox"
      },
      "Y": {
        "otazka": "Který malý zelený mistr Jedi ze Star Wars je klukům blízký?",
        "odpoved": "Yoda"
      },
      "Z": {
        "otazka": "Jak se česky řekne Green Lantern, superhrdina se zeleným prstenem?",
        "odpoved": "Zelená lucerna"
      },
      "Ž": {
        "otazka": "Co svítí po zapnutí elektrického obvodu v lampě?",
        "odpoved": "Žárovka"
      }
    }
  },
  {
    "tema": "Teorie velkého třesku",
    "nazev": "Teorie velkého třesku 3",
    "otazky": {
      "A": {
        "otazka": "Který slavný fyzik s teorií relativity je vzorem kluků?",
        "odpoved": "Albert Einstein"
      },
      "B": {
        "otazka": "Jak se jmenuje Sheldonův kolega a rival z Caltechu?",
        "odpoved": "Barry Kripke"
      },
      "C": {
        "otazka": "Která herečka hraje Leonardovu matku Beverly?",
        "odpoved": "Christine Baranski"
      },
      "D": {
        "otazka": "Kterou fantasy hru na hrdiny kluci hrají s kostkami?",
        "odpoved": "Dungeons and Dragons"
      },
      "E": {
        "otazka": "Jak se jmenuje vedoucí fyzikálního oddělení na Caltechu v prvních řadách?",
        "odpoved": "Eric Gablehauser"
      },
      "F": {
        "otazka": "Jaké je příjmení fyzika Richarda, který hrál na bonga?",
        "odpoved": "Feynman"
      },
      "G": {
        "otazka": "Jak se jmenoval Sheldonův otec?",
        "odpoved": "George Cooper"
      },
      "H": {
        "otazka": "Která částice, jejíž objev kluky nadchl, souvisí s hmotností ostatních částic?",
        "odpoved": "Higgsův boson"
      },
      "CH": {
        "otazka": "Který herec se krátce objevil v restauraci, kde Penny pracovala?",
        "odpoved": "Charlie Sheen"
      },
      "I": {
        "otazka": "Kterému oboru se věnuje Howard, který nemá doktorát jako ostatní?",
        "odpoved": "Inženýrství"
      },
      "J": {
        "otazka": "Který herec s hlubokým hlasem se v seriálu spřátelil se Sheldonem?",
        "odpoved": "James Earl Jones"
      },
      "K": {
        "otazka": "Který herec hraje Raje?",
        "odpoved": "Kunal Nayyar"
      },
      "L": {
        "otazka": "Která herečka hraje Sheldonovu matku Mary?",
        "odpoved": "Laurie Metcalf"
      },
      "M": {
        "otazka": "Jak se jmenuje Sheldonova zbožná matka z Texasu?",
        "odpoved": "Mary Cooper"
      },
      "N": {
        "otazka": "Který astrofyzik a popularizátor vědy se v seriálu objevil?",
        "odpoved": "Neil deGrasse Tyson"
      },
      "O": {
        "otazka": "Po jaké dráze kolem Země obíhá vesmírná stanice, kde byl Howard?",
        "odpoved": "Orbita"
      },
      "P": {
        "otazka": "V kterém kalifornském městě kluci bydlí a pracují?",
        "odpoved": "Pasadena"
      },
      "R": {
        "otazka": "Jak se jmenuje studentka, která obdivovala Sheldona a později ho políbila?",
        "odpoved": "Ramona Nowitzki"
      },
      "S": {
        "otazka": "Který herec hraje Howarda?",
        "odpoved": "Simon Helberg"
      },
      "T": {
        "otazka": "Jak se jmenuje modrá budka a stroj času Doktora Who?",
        "odpoved": "TARDIS"
      },
      "U": {
        "otazka": "Který radioaktivní prvek má chemickou značku U?",
        "odpoved": "Uran"
      },
      "V": {
        "otazka": "Jak se označuje Spock, napůl člověk z planety Vulkán?",
        "odpoved": "Vulkánec"
      },
      "W": {
        "otazka": "Které studio seriál vyrábělo?",
        "odpoved": "Warner Bros"
      },
      "X": {
        "otazka": "Jak se anglicky řekne rentgenové záření?",
        "odpoved": "X-ray"
      },
      "Z": {
        "otazka": "V jaké soutěži Howardův robot bojoval proti robotu Barryho Kripkeho?",
        "odpoved": "Zápas robotů"
      },
      "Ž": {
        "otazka": "Kým je Bernadette pro Howarda po svatbě?",
        "odpoved": "Žena Howarda"
      }
    }
  },
  {
    "tema": "Teorie velkého třesku",
    "nazev": "Teorie velkého třesku 4",
    "otazky": {
      "A": {
        "otazka": "Kterému oboru se věnuje Raj při zkoumání vesmíru?",
        "odpoved": "Astrofyzika"
      },
      "B": {
        "otazka": "Jak se jmenuje Leonardova matka, psychiatrička?",
        "odpoved": "Beverly Hofstadter"
      },
      "C": {
        "otazka": "Jaké je Sheldonovo příjmení?",
        "odpoved": "Cooper"
      },
      "D": {
        "otazka": "Jak se jmenuje muž, se kterým Amy chodila po rozchodu se Sheldonem?",
        "odpoved": "Dave Gibbs"
      },
      "E": {
        "otazka": "Která veličina popisuje neuspořádanost soustavy ve fyzice?",
        "odpoved": "Entropie"
      },
      "F": {
        "otazka": "Který vědní obor spojuje Sheldona, Leonarda, Raje a Leslie?",
        "odpoved": "Fyzika"
      },
      "G": {
        "otazka": "Jaká síla přitahuje tělesa k sobě a drží Měsíc u Země?",
        "odpoved": "Gravitace"
      },
      "H": {
        "otazka": "Jaké je příjmení fyzika Stephena, Sheldonova velkého vzoru?",
        "odpoved": "Hawking"
      },
      "CH": {
        "otazka": "Který herec z filmu Návrat do budoucnosti hostoval v seriálu?",
        "odpoved": "Christopher Lloyd"
      },
      "I": {
        "otazka": "Který fyzik popsal gravitační zákon a pohybové zákony?",
        "odpoved": "Isaac Newton"
      },
      "J": {
        "otazka": "Která herečka hraje Sheldonovu babičku Meemaw?",
        "odpoved": "June Squibb"
      },
      "K": {
        "otazka": "Který herec hraje Stuarta?",
        "odpoved": "Kevin Sussman"
      },
      "L": {
        "otazka": "Která herečka hraje Emily, Rajovu přítelkyni?",
        "odpoved": "Laura Spencer"
      },
      "M": {
        "otazka": "Jak Sheldon říká své babičce Connie?",
        "odpoved": "Meemaw"
      },
      "N": {
        "otazka": "Kterého herce ze seriálu Firefly Raj s Leonardem potkali v restauraci?",
        "odpoved": "Nathan Fillion"
      },
      "O": {
        "otazka": "Která část fyziky zkoumá světlo a souvisí s Leonardovými lasery?",
        "odpoved": "Optika"
      },
      "P": {
        "otazka": "Jakou televizní postavu hrál Arthur Jeffries, Sheldonův dětský hrdina?",
        "odpoved": "Profesor Proton"
      },
      "R": {
        "otazka": "Který Howardův vynález se mu zasekl a musel s ním do nemocnice?",
        "odpoved": "Robotická ruka"
      },
      "S": {
        "otazka": "Která herečka hraje Leslie Winkle?",
        "odpoved": "Sara Gilbert"
      },
      "T": {
        "otazka": "Který severský bůh s kladivem je hrdinou komiksů, které kluci čtou?",
        "odpoved": "Thor"
      },
      "U": {
        "otazka": "Které vyšetření zvukem podstupuje těhotná Bernadette?",
        "odpoved": "Ultrazvuk"
      },
      "V": {
        "otazka": "Jak se česky řekne Big Bang, událost na začátku vesmíru z názvu seriálu?",
        "odpoved": "Velký třesk"
      },
      "W": {
        "otazka": "Který herec hrál kapitána Kirka a objevil se i v seriálu?",
        "odpoved": "William Shatner"
      },
      "Z": {
        "otazka": "Jaká cesta na severní pól málem zničila přátelství kluků kvůli Sheldonovi?",
        "odpoved": "Zimní expedice"
      },
      "Ž": {
        "otazka": "Co Leonarda bolí po mléce kvůli nesnášenlivosti laktózy?",
        "odpoved": "Žaludek"
      }
    }
  },
  {
    "tema": "Teorie velkého třesku",
    "nazev": "Teorie velkého třesku 5",
    "otazky": {
      "A": {
        "otazka": "Jak se jmenuje žena z Indie, se kterou se Raj málem oženil?",
        "odpoved": "Anu"
      },
      "B": {
        "otazka": "Jak se jmenuje jeden z tvůrců seriálu vedle Chucka Lorreho?",
        "odpoved": "Bill Prady"
      },
      "C": {
        "otazka": "Jak se celým jménem jmenuje Sheldonova babička?",
        "odpoved": "Connie Tucker"
      },
      "D": {
        "otazka": "Jak se jmenuje Stuartova přítelkyně z obchodu s komiksy?",
        "odpoved": "Denise"
      },
      "E": {
        "otazka": "Která záporně nabitá částice obíhá kolem jádra atomu?",
        "odpoved": "Elektron"
      },
      "F": {
        "otazka": "Která mimozemská rasa ze Star Treku miluje zisk a má velké uši?",
        "odpoved": "Ferengi"
      },
      "G": {
        "otazka": "Která postava z Pána prstenů touží po prstenu, jaký kluci našli?",
        "odpoved": "Gollum"
      },
      "H": {
        "otazka": "Který fantasy seriál s draky kluci sledují?",
        "odpoved": "Hra o trůny"
      },
      "CH": {
        "otazka": "Při které nemoci Sheldon vyžaduje písničku o měkkém koťátku?",
        "odpoved": "Chřipka"
      },
      "I": {
        "otazka": "Jak se nazývá atom s elektrickým nábojem?",
        "odpoved": "Ion"
      },
      "J": {
        "otazka": "Který herec hraje Alfreda, Leonardova otce?",
        "odpoved": "Judd Hirsch"
      },
      "K": {
        "otazka": "Která herečka hraje Lucy, Rajovu plachou přítelkyni?",
        "odpoved": "Kate Micucci"
      },
      "L": {
        "otazka": "Jak se jmenuje plachá dívka, která chodila s Rajem a bála se lidí?",
        "odpoved": "Lucy"
      },
      "M": {
        "otazka": "Jak se jmenuje Sheldonova sestra, jeho dvojče?",
        "odpoved": "Missy Cooper"
      },
      "N": {
        "otazka": "Který spisovatel fantasy se objevil v obchodě s komiksy?",
        "odpoved": "Neil Gaiman"
      },
      "O": {
        "otazka": "Která zvířata Amy zkoumala při výzkumu závislosti?",
        "odpoved": "Opice"
      },
      "P": {
        "otazka": "Kterou týmovou hru s barevnými kuličkami kluci hrají proti geologům?",
        "odpoved": "Paintball"
      },
      "R": {
        "otazka": "Kterou raketou Howard letěl na vesmírnou stanici?",
        "odpoved": "Raketa Sojuz"
      },
      "S": {
        "otazka": "Který myšlenkový pokus s kočkou v krabici Sheldon vysvětluje Penny?",
        "odpoved": "Schrödingerova kočka"
      },
      "T": {
        "otazka": "Kolikrát Sheldon klepe na dveře a říká jméno, než vstoupí?",
        "odpoved": "Tři klepání"
      },
      "U": {
        "otazka": "Jak se nazývá obor, kde počítače napodobují lidské myšlení?",
        "odpoved": "Umělá inteligence"
      },
      "V": {
        "otazka": "Které svátky Sheldon dlouho neměl rád, ale Penny mu dala podepsaný ubrousek?",
        "odpoved": "Vánoce"
      },
      "W": {
        "otazka": "Jak se jmenuje Pennyin otec?",
        "odpoved": "Wyatt"
      },
      "Z": {
        "otazka": "Jakou medaili dostávají laureáti Nobelovy ceny?",
        "odpoved": "Zlatá medaile"
      },
      "Ž": {
        "otazka": "Kým je Amy pro Sheldona po svatbě?",
        "odpoved": "Žena Sheldona"
      }
    }
  },
  {
    "tema": "Přátelé",
    "nazev": "Přátelé 1",
    "otazky": {
      "A": {
        "otazka": "Jaké je příjmení herečky Jennifer, která hrála Rachel?",
        "odpoved": "Aniston"
      },
      "B": {
        "otazka": "Jaké je příjmení Chandlera?",
        "odpoved": "Bing"
      },
      "C": {
        "otazka": "Jak se jmenuje kavárna, kde se přátelé scházejí?",
        "odpoved": "Central Perk"
      },
      "CH": {
        "otazka": "Jaké je křestní jméno postavy s příjmením Bing?",
        "odpoved": "Chandler"
      },
      "D": {
        "otazka": "Jaké je křestní jméno herce Schwimmera, který hrál Rosse?",
        "odpoved": "David"
      },
      "E": {
        "otazka": "Jak se jmenuje dcera Rosse a Rachel?",
        "odpoved": "Emma"
      },
      "F": {
        "otazka": "Jak se jmenuje bratr Phoebe, kterému porodila trojčata?",
        "odpoved": "Frank"
      },
      "G": {
        "otazka": "Jaké je příjmení Moniky a Rosse?",
        "odpoved": "Geller"
      },
      "H": {
        "otazka": "Jak se jmenuje Joeyho plyšový tučňák?",
        "odpoved": "Hugsy"
      },
      "I": {
        "otazka": "Z které země pocházejí předci Joeyho?",
        "odpoved": "Itálie"
      },
      "J": {
        "otazka": "Jak se jmenuje herec z party přátel s příjmením Tribbiani?",
        "odpoved": "Joey"
      },
      "K": {
        "otazka": "Jaké je příjmení herečky Lisy, která hrála Phoebe?",
        "odpoved": "Kudrow"
      },
      "L": {
        "otazka": "Jaké je křestní jméno herečky Kudrowové?",
        "odpoved": "Lisa"
      },
      "M": {
        "otazka": "Jak se jmenuje sestra Rosse a žena Chandlera?",
        "odpoved": "Monica"
      },
      "N": {
        "otazka": "Ve kterém městě přátelé žijí?",
        "odpoved": "New York"
      },
      "O": {
        "otazka": "Jaké zvíře byl Rossův Marcel?",
        "odpoved": "Opice"
      },
      "P": {
        "otazka": "Jak se jmenuje zpěvačka a masérka z party přátel?",
        "odpoved": "Phoebe"
      },
      "R": {
        "otazka": "Jak se jmenuje žena, která v prvním díle utekla ze svatby?",
        "odpoved": "Rachel"
      },
      "S": {
        "otazka": "Jak se anglicky jmenuje známá píseň Phoebe o zapáchající kočce?",
        "odpoved": "Smelly Cat"
      },
      "T": {
        "otazka": "Jaké je příjmení Joeyho?",
        "odpoved": "Tribbiani"
      },
      "U": {
        "otazka": "Jaký japonský pojem Ross používá pro stav úplné ostražitosti?",
        "odpoved": "Unagi"
      },
      "V": {
        "otazka": "Ve kterém městě se Ross a Rachel opilí vzali?",
        "odpoved": "Vegas"
      },
      "Z": {
        "otazka": "Jaké povolání má Barry, bývalý snoubenec Rachel, který lidem rovná zuby?",
        "odpoved": "Zubař"
      },
      "Ž": {
        "otazka": "Co žlutého visí na dveřích bytu Moniky kolem kukátka?",
        "odpoved": "Žlutý rámec"
      }
    }
  },
  {
    "tema": "Přátelé",
    "nazev": "Přátelé 2",
    "otazky": {
      "A": {
        "otazka": "Jak se jmenuje žena Franka, bratra Phoebe?",
        "odpoved": "Alice"
      },
      "B": {
        "otazka": "Jak se jmenuje syn Rosse a Carol?",
        "odpoved": "Ben"
      },
      "C": {
        "otazka": "Jak se jmenuje první žena Rosse?",
        "odpoved": "Carol"
      },
      "CH": {
        "otazka": "Jak se jmenuje paleontoložka, která chodila s Joeym i Rossem?",
        "odpoved": "Charlie"
      },
      "D": {
        "otazka": "Co adoptovali Monica a Chandler na konci seriálu?",
        "odpoved": "Dvojčata"
      },
      "E": {
        "otazka": "Jak se jmenuje adoptovaná dcera Moniky a Chandlera?",
        "odpoved": "Erica"
      },
      "F": {
        "otazka": "Jakou barvu mají dveře bytu Moniky?",
        "odpoved": "Fialovou"
      },
      "G": {
        "otazka": "Jak se jmenuje vedoucí kavárny Central Perk, který miluje Rachel?",
        "odpoved": "Gunther"
      },
      "H": {
        "otazka": "Jaké je povolání Joeyho?",
        "odpoved": "Herec"
      },
      "I": {
        "otazka": "Jaké je křestní jméno slavné herečky Rosselliniové, kterou Ross potkal v kavárně?",
        "odpoved": "Isabella"
      },
      "J": {
        "otazka": "Jak se jmenuje bývalá přítelkyně Chandlera s výrazným smíchem?",
        "odpoved": "Janice"
      },
      "K": {
        "otazka": "Jaké zvíře chovali Joey a Chandler spolu s kachnou?",
        "odpoved": "Kuře"
      },
      "L": {
        "otazka": "Jaké je příjmení herce Matta, který hrál Joeyho?",
        "odpoved": "LeBlanc"
      },
      "M": {
        "otazka": "Jak se jmenovala Rossova opice?",
        "odpoved": "Marcel"
      },
      "N": {
        "otazka": "Jak se jmenuje matka Chandlera?",
        "odpoved": "Nora"
      },
      "O": {
        "otazka": "Jak zní anglická hláška Janice?",
        "odpoved": "Oh my God"
      },
      "P": {
        "otazka": "Jaké je povolání Rosse?",
        "odpoved": "Paleontolog"
      },
      "R": {
        "otazka": "Jak se jmenuje starší přítel Moniky, který byl oční lékař?",
        "odpoved": "Richard"
      },
      "S": {
        "otazka": "Jak se jmenuje partnerka Carol?",
        "odpoved": "Susan"
      },
      "T": {
        "otazka": "Jak se jmenuje mladý asistent Rachel, se kterým chodila?",
        "odpoved": "Tag"
      },
      "U": {
        "otazka": "Jakou domácí činnost Monica miluje a dělá ji pořád?",
        "odpoved": "Uklízení"
      },
      "V": {
        "otazka": "Co dělá Chandler, když je nervózní?",
        "odpoved": "Vtipkuje"
      },
      "Z": {
        "otazka": "Co dělá Phoebe v kavárně s kytarou?",
        "odpoved": "Zpívá"
      },
      "Ž": {
        "otazka": "Čím byl Barry pro Rachel před jejich plánovanou svatbou?",
        "odpoved": "Ženich"
      }
    }
  },
  {
    "tema": "Přátelé",
    "nazev": "Přátelé 3",
    "otazky": {
      "A": {
        "otazka": "Jak se jmenuje jedna ze sester Rachel, kterou hrála Christina Applegate?",
        "odpoved": "Amy"
      },
      "B": {
        "otazka": "Jaké je příjmení Phoebe?",
        "odpoved": "Buffay"
      },
      "C": {
        "otazka": "Jaké je křestní jméno herečky Coxové, která hrála Monicu?",
        "odpoved": "Courteney"
      },
      "CH": {
        "otazka": "Jak se jmenuje otec Chandlera?",
        "odpoved": "Charles"
      },
      "D": {
        "otazka": "Jak se jmenuje seriál, ve kterém Joey hrál doktora Drakea Ramoraye?",
        "odpoved": "Days of Our Lives"
      },
      "E": {
        "otazka": "Jak se jmenoval podivný spolubydlící Chandlera po odchodu Joeyho?",
        "odpoved": "Eddie"
      },
      "F": {
        "otazka": "Jaké je křestní jméno herce Prinzeho, který hrál chůvu Sandyho?",
        "odpoved": "Freddie"
      },
      "G": {
        "otazka": "Jaké je rodné příjmení Rachel?",
        "odpoved": "Green"
      },
      "H": {
        "otazka": "Jaký sport hrají newyorští Rangers, kterým Chandler a Joey fandí?",
        "odpoved": "Hokej"
      },
      "I": {
        "otazka": "Jakého původu je Joey z otcovy strany?",
        "odpoved": "Ital"
      },
      "J": {
        "otazka": "Jak se jmenuje otec Moniky a Rosse?",
        "odpoved": "Jack"
      },
      "K": {
        "otazka": "Jak se jmenuje dívka, která chodila nejdřív s Joeym a pak s Chandlerem?",
        "odpoved": "Kathy"
      },
      "L": {
        "otazka": "Ve kterém městě se Ross ženil s Emily?",
        "odpoved": "Londýn"
      },
      "M": {
        "otazka": "Jaké je křestní jméno herce Perryho, který hrál Chandlera?",
        "odpoved": "Matthew"
      },
      "N": {
        "otazka": "Kde se narodila Emma, dcera Rosse a Rachel?",
        "odpoved": "Nemocnice"
      },
      "O": {
        "otazka": "Jaké povolání má Richard, bývalý přítel Moniky?",
        "odpoved": "Oční lékař"
      },
      "P": {
        "otazka": "Jaké je příjmení herce Matthewa, který hrál Chandlera?",
        "odpoved": "Perry"
      },
      "R": {
        "otazka": "Jak se jmenuje bratr Moniky a paleontolog z party přátel?",
        "odpoved": "Ross"
      },
      "S": {
        "otazka": "Jaké je příjmení herce Davida, který hrál Rosse?",
        "odpoved": "Schwimmer"
      },
      "T": {
        "otazka": "Do kterého města Chandler pracovně jezdil a málem se tam přestěhoval?",
        "odpoved": "Tulsa"
      },
      "U": {
        "otazka": "Jak se anglicky přezdívá sousedovi z bytu naproti, který chodí nahý?",
        "odpoved": "Ugly Naked Guy"
      },
      "V": {
        "otazka": "Na který svátek si Ross oblékl kostým pásovce?",
        "odpoved": "Vánoce"
      },
      "Z": {
        "otazka": "Co Chandler schovával před Monikou, když ji chtěl požádat o ruku?",
        "odpoved": "Zásnubní prsten"
      },
      "Ž": {
        "otazka": "Jakou barvu měl taxík, který Phoebe zdědila po babičce?",
        "odpoved": "Žlutou"
      }
    }
  },
  {
    "tema": "Přátelé",
    "nazev": "Přátelé 4",
    "otazky": {
      "A": {
        "otazka": "Jaké je křestní jméno herečky Farisové, která hrála Ericu, matku adoptovaných dvojčat?",
        "odpoved": "Anna"
      },
      "B": {
        "otazka": "Jak se jmenuje bývalý snoubenec Rachel?",
        "odpoved": "Barry"
      },
      "C": {
        "otazka": "Jaké je příjmení herečky Courteney, která hrála Monicu?",
        "odpoved": "Cox"
      },
      "CH": {
        "otazka": "Jaké je křestní jméno herečky Applegateové, která hrála Amy, sestru Rachel?",
        "odpoved": "Christina"
      },
      "D": {
        "otazka": "Jaké je křestní jméno doktora Ramoraye, kterého hrál Joey v seriálu?",
        "odpoved": "Drake"
      },
      "E": {
        "otazka": "Jak se jmenuje druhá žena Rosse z Londýna?",
        "odpoved": "Emily"
      },
      "F": {
        "otazka": "Jak se anglicky jmenuje stolní fotbal, který měli Joey a Chandler v bytě?",
        "odpoved": "Foosball"
      },
      "G": {
        "otazka": "Jaké je křestní jméno herce Ribisiho, který hrál Franka, bratra Phoebe?",
        "odpoved": "Giovanni"
      },
      "H": {
        "otazka": "Čím je Phoebe vedle masérky, když vystupuje v kavárně?",
        "odpoved": "Hudebnice"
      },
      "J": {
        "otazka": "Jak se jmenuje sestra Rachel, kterou hrála Reese Witherspoon?",
        "odpoved": "Jill"
      },
      "K": {
        "otazka": "Jaké zvíře chovali Joey a Chandler spolu s kuřetem?",
        "odpoved": "Kachna"
      },
      "L": {
        "otazka": "Ve kterém městě se Ross a Rachel opilí vzali?",
        "odpoved": "Las Vegas"
      },
      "M": {
        "otazka": "Jaké je povolání Phoebe vedle zpívání?",
        "odpoved": "Masérka"
      },
      "N": {
        "otazka": "Čím byla Rachel v prvním díle, když utekla ze svatby v bílých šatech?",
        "odpoved": "Nevěsta"
      },
      "O": {
        "otazka": "S čím pracuje Rachel v módním průmyslu?",
        "odpoved": "Oblečení"
      },
      "P": {
        "otazka": "Do kterého města měla Rachel na konci seriálu odletět za novou prací?",
        "odpoved": "Paříž"
      },
      "R": {
        "otazka": "Pro kterou módní firmu Rachel pracovala?",
        "odpoved": "Ralph Lauren"
      },
      "S": {
        "otazka": "Jak se jmenuje mužská chůva malé Emmy?",
        "odpoved": "Sandy"
      },
      "T": {
        "otazka": "Jaké vozidlo Phoebe zdědila po své babičce?",
        "odpoved": "Taxík"
      },
      "U": {
        "otazka": "Jak se jmenuje dvojče Phoebe, která pracuje jako servírka?",
        "odpoved": "Ursula"
      },
      "V": {
        "otazka": "Co Monica vaří pro přátele na Díkůvzdání?",
        "odpoved": "Večeře"
      },
      "Z": {
        "otazka": "Co zkoumá paleontolog Ross vedle dinosaurů?",
        "odpoved": "Zkameněliny"
      }
    }
  },
  {
    "tema": "Marvel",
    "nazev": "Marvel superhrdinové 1",
    "otazky": {
      "A": {
        "otazka": "Hrdina Scott Lang, který se umí zmenšit na velikost mravence.",
        "odpoved": "Ant-Man"
      },
      "B": {
        "otazka": "Bratr Shuri a král Wakandy v černém obleku z vibrania.",
        "odpoved": "Black Panther"
      },
      "C": {
        "otazka": "Hrdina Steve Rogers se štítem z vibrania a uniformou v barvách americké vlajky.",
        "odpoved": "Captain America"
      },
      "D": {
        "otazka": "Bývalý chirurg Stephen Strange, který se stal mistrem mystických umění.",
        "odpoved": "Doctor Strange"
      },
      "E": {
        "otazka": "Bojovnice se dvěma zbraněmi sai, spojená s Daredevilem.",
        "odpoved": "Elektra"
      },
      "F": {
        "otazka": "Hrdinské jméno Sama Wilsona s mechanickými křídly, než se stal Kapitánem Amerikou.",
        "odpoved": "Falcon"
      },
      "G": {
        "otazka": "Stromový Strážce Galaxie, který říká jen Já jsem a své jméno.",
        "odpoved": "Groot"
      },
      "H": {
        "otazka": "Lukostřelec Clint Barton z týmu Avengers.",
        "odpoved": "Hawkeye"
      },
      "CH": {
        "otazka": "Telepat na vozíku, který založil školu pro mladé mutanty.",
        "odpoved": "Charles Xavier"
      },
      "I": {
        "otazka": "Hrdina Tonyho Starka v létajícím kovovém brnění.",
        "odpoved": "Iron Man"
      },
      "J": {
        "otazka": "Soukromá detektivka se super silou z New Yorku.",
        "odpoved": "Jessica Jones"
      },
      "K": {
        "otazka": "Mladá hrdinka z Jersey City se světelnými silami, známá jako Ms. Marvel.",
        "odpoved": "Kamala Khan"
      },
      "L": {
        "otazka": "Hrdina z Harlemu s neprůstřelnou kůží.",
        "odpoved": "Luke Cage"
      },
      "M": {
        "otazka": "Strážkyně Galaxie, která dotykem cítí emoce druhých.",
        "odpoved": "Mantis"
      },
      "N": {
        "otazka": "Ředitel organizace SHIELD s páskou přes jedno oko.",
        "odpoved": "Nick Fury"
      },
      "O": {
        "otazka": "Generálka wakandské jednotky Dora Milaje s kopím.",
        "odpoved": "Okoye"
      },
      "P": {
        "otazka": "Civilní jméno pavoučího hrdiny z newyorského Queensu.",
        "odpoved": "Peter Parker"
      },
      "Q": {
        "otazka": "Rychlý bratr Wandy Maximoffové, který běhá rychleji než kulka.",
        "odpoved": "Quicksilver"
      },
      "R": {
        "otazka": "Mluvící mýval a pilot Strážců Galaxie.",
        "odpoved": "Rocket"
      },
      "S": {
        "otazka": "Pavoučí hrdina, kterého kousl radioaktivní pavouk.",
        "odpoved": "Spider-Man"
      },
      "T": {
        "otazka": "Bůh hromu s kladivem Mjolnir a bratrem Lokim.",
        "odpoved": "Thor"
      },
      "U": {
        "otazka": "Pozorovatel, který sleduje Zemi a nesmí zasahovat do dění.",
        "odpoved": "Uatu"
      },
      "V": {
        "otazka": "Android s Kamenem mysli na čele, vytvořený z programu JARVIS.",
        "odpoved": "Vision"
      },
      "W": {
        "otazka": "Hrdinka Hope van Dyne, která se umí zmenšit a létat jako vosa.",
        "odpoved": "Wasp"
      },
      "X": {
        "otazka": "Tým mutantů vedený profesorem Charlesem Xavierem.",
        "odpoved": "X-Men"
      },
      "Y": {
        "otazka": "Modrý vesmírný pirát, který pískáním ovládá létající šíp a vychoval Petera Quilla.",
        "odpoved": "Yondu"
      },
      "Z": {
        "otazka": "České označení Buckyho Barnese, anglicky Winter Soldier.",
        "odpoved": "Zimní voják"
      }
    }
  },
  {
    "tema": "Marvel",
    "nazev": "Marvel superhrdinové 2",
    "otazky": {
      "A": {
        "otazka": "Film z roku 2012, ve kterém se poprvé spojí Iron Man, Kapitán Amerika, Thor a Hulk.",
        "odpoved": "Avengers"
      },
      "B": {
        "otazka": "Film z roku 2021 o agentce Natashě Romanoffové a její adoptivní sestře.",
        "odpoved": "Black Widow"
      },
      "C": {
        "otazka": "Film z roku 2019 o pilotce Carol Danversové, která získá kosmické síly.",
        "odpoved": "Captain Marvel"
      },
      "D": {
        "otazka": "Film o žoldákovi Wadeu Wilsonovi, který se rychle hojí a hodně mluví.",
        "odpoved": "Deadpool"
      },
      "E": {
        "otazka": "Film z roku 2021 o nesmrtelných bytostech, které tisíce let chrání Zemi.",
        "odpoved": "Eternals"
      },
      "F": {
        "otazka": "Tým Reeda Richardse, Sue Stormové, Johnnyho Storma a Bena Grimma.",
        "odpoved": "Fantastická čtyřka"
      },
      "G": {
        "otazka": "Film z roku 2007 o kaskadérovi Johnnym Blazeovi s hořící lebkou.",
        "odpoved": "Ghost Rider"
      },
      "H": {
        "otazka": "Řidič a věrný přítel Tonyho Starka ve filmech Iron Man.",
        "odpoved": "Happy Hogan"
      },
      "CH": {
        "otazka": "Mimozemská armáda, která ve filmu Avengers útočí na New York.",
        "odpoved": "Chitauri"
      },
      "I": {
        "otazka": "Podtitul filmu Avengers z roku 2018, ve kterém Thanos sbírá kameny nekonečna.",
        "odpoved": "Infinity War"
      },
      "J": {
        "otazka": "Režisér trilogie Strážci Galaxie.",
        "odpoved": "James Gunn"
      },
      "K": {
        "otazka": "Kamenný přítel Thora z planety Sakaar ve filmu Thor: Ragnarök.",
        "odpoved": "Korg"
      },
      "L": {
        "otazka": "Film z roku 2017 o stárnoucím Wolverinovi.",
        "odpoved": "Logan"
      },
      "M": {
        "otazka": "Film o vědci, který se po pokusu o léčbu mění v upíra.",
        "odpoved": "Morbius"
      },
      "N": {
        "otazka": "Film z roku 2008 o Bruci Bannerovi, který se mění v zeleného obra.",
        "odpoved": "Neuvěřitelný Hulk"
      },
      "O": {
        "otazka": "Podtitul filmu Captain America, ve kterém se Avengers rozdělí na dva tábory.",
        "odpoved": "Občanská válka"
      },
      "P": {
        "otazka": "Manželka Tonyho Starka a ředitelka firmy Stark Industries.",
        "odpoved": "Pepper Potts"
      },
      "Q": {
        "otazka": "Podtitul filmu Ant-Man a Wasp z roku 2023 o cestě do kvantové říše.",
        "odpoved": "Quantumania"
      },
      "R": {
        "otazka": "Podtitul filmu Thor z roku 2017 o konci Asgardu.",
        "odpoved": "Ragnarök"
      },
      "S": {
        "otazka": "Film o Peteru Quillovi, Gamore, Draxovi, Rocketovi a Grootovi.",
        "odpoved": "Strážci Galaxie"
      },
      "T": {
        "otazka": "Podtitul druhého filmu o Thorovi z roku 2013.",
        "odpoved": "Temný svět"
      },
      "U": {
        "otazka": "Padouch, který ukradl vibranium z Wakandy.",
        "odpoved": "Ulysses Klaue"
      },
      "V": {
        "otazka": "Film o Eddiem Brockovi a mimozemském symbiontovi.",
        "odpoved": "Venom"
      },
      "W": {
        "otazka": "Podtitul druhého filmu Black Panther z roku 2022.",
        "odpoved": "Wakanda nechť žije"
      },
      "X": {
        "otazka": "Škola pro mladé mutanty ve filmech X-Men.",
        "odpoved": "Xavierova škola"
      },
      "Y": {
        "otazka": "Adoptivní sestra Natashy Romanoffové ve filmu Black Widow.",
        "odpoved": "Yelena Belova"
      },
      "Z": {
        "otazka": "Rukavice, do které Thanos vkládá kameny nekonečna.",
        "odpoved": "Zlatá rukavice"
      },
      "Ž": {
        "otazka": "Český překlad jména hrdiny Iron Man.",
        "odpoved": "Železný muž"
      }
    }
  },
  {
    "tema": "Marvel",
    "nazev": "Marvel superhrdinové 3",
    "otazky": {
      "A": {
        "otazka": "Herec, který hraje Sama Wilsona, Falcona a nového Kapitána Ameriku.",
        "odpoved": "Anthony Mackie"
      },
      "B": {
        "otazka": "Herečka, která hraje Carol Danversovou, tedy Captain Marvel.",
        "odpoved": "Brie Larson"
      },
      "C": {
        "otazka": "Herečka, která hraje bohyni smrti Helu ve filmu Thor: Ragnarök.",
        "odpoved": "Cate Blanchett"
      },
      "D": {
        "otazka": "Herec, který hraje Draxe Ničitele ze Strážců Galaxie.",
        "odpoved": "Dave Bautista"
      },
      "E": {
        "otazka": "Herečka, která hraje Wandu Maximoffovou.",
        "odpoved": "Elizabeth Olsen"
      },
      "F": {
        "otazka": "Herečka, která hraje Yelenu Belovovou.",
        "odpoved": "Florence Pugh"
      },
      "G": {
        "otazka": "Herečka, která hraje Pepper Pottsovou.",
        "odpoved": "Gwyneth Paltrow"
      },
      "H": {
        "otazka": "Herec, který hraje Wolverina s kovovými drápy.",
        "odpoved": "Hugh Jackman"
      },
      "CH": {
        "otazka": "Herec, který hraje boha hromu Thora.",
        "odpoved": "Chris Hemsworth"
      },
      "I": {
        "otazka": "Herec, který hraje Heimdalla, strážce duhového mostu Bifrost.",
        "odpoved": "Idris Elba"
      },
      "J": {
        "otazka": "Herec, který hraje lukostřelce Clinta Bartona.",
        "odpoved": "Jeremy Renner"
      },
      "K": {
        "otazka": "Herečka, která hraje modrou Nebulu.",
        "odpoved": "Karen Gillan"
      },
      "L": {
        "otazka": "Herečka, která hraje wakandskou princeznu Shuri.",
        "odpoved": "Letitia Wright"
      },
      "M": {
        "otazka": "Herec, který hraje Bruce Bannera, tedy Hulka.",
        "odpoved": "Mark Ruffalo"
      },
      "N": {
        "otazka": "Herečka, která hraje vědkyni Jane Fosterovou.",
        "odpoved": "Natalie Portman"
      },
      "O": {
        "otazka": "Herec, který hraje Marca Spectora, tedy Moon Knighta.",
        "odpoved": "Oscar Isaac"
      },
      "P": {
        "otazka": "Herec, který hraje Scotta Langa, tedy Ant-Mana.",
        "odpoved": "Paul Rudd"
      },
      "R": {
        "otazka": "Herec, který hraje Tonyho Starka, tedy Iron Mana.",
        "odpoved": "Robert Downey"
      },
      "S": {
        "otazka": "Herečka, která hraje Natashu Romanoffovou, tedy Black Widow.",
        "odpoved": "Scarlett Johansson"
      },
      "T": {
        "otazka": "Herec, který hraje Petera Parkera, tedy Spider-Mana.",
        "odpoved": "Tom Holland"
      },
      "V": {
        "otazka": "Herec, který v angličtině mluví hlasem Groota.",
        "odpoved": "Vin Diesel"
      },
      "W": {
        "otazka": "Herec, který hraje Normana Osborna, tedy Green Goblina.",
        "odpoved": "Willem Dafoe"
      },
      "X": {
        "otazka": "Herečka, která hraje Americu Chavezovou ve filmu Doctor Strange v mnohovesmíru šílenství.",
        "odpoved": "Xochitl Gomez"
      },
      "Z": {
        "otazka": "Herečka, která hraje MJ ve filmech o Spider-Manovi s Tomem Hollandem.",
        "odpoved": "Zendaya"
      }
    }
  },
  {
    "tema": "Marvel",
    "nazev": "Marvel superhrdinové 4",
    "otazky": {
      "A": {
        "otazka": "Záporák Emil Blonsky, který se mění v obří monstrum a bojuje s Hulkem.",
        "odpoved": "Abomination"
      },
      "B": {
        "otazka": "Zabiják s dokonalou muškou a nepřítel Daredevila.",
        "odpoved": "Bullseye"
      },
      "C": {
        "otazka": "Červený symbiont Cletuse Kasadyho a nepřítel Venoma.",
        "odpoved": "Carnage"
      },
      "D": {
        "otazka": "Záporák Otto Octavius se čtyřmi kovovými chapadly.",
        "odpoved": "Doctor Octopus"
      },
      "E": {
        "otazka": "Záporák Max Dillon, který ovládá elektřinu a bojuje se Spider-Manem.",
        "odpoved": "Electro"
      },
      "F": {
        "otazka": "Příjmení Wilsona, zločineckého bosse zvaného Kingpin.",
        "odpoved": "Fisk"
      },
      "G": {
        "otazka": "Záporák Norman Osborn na létajícím kluzáku, nepřítel Spider-Mana.",
        "odpoved": "Green Goblin"
      },
      "H": {
        "otazka": "Bohyně smrti a starší sestra Thora.",
        "odpoved": "Hela"
      },
      "CH": {
        "otazka": "Záporák Dmitri Smerďakov, mistr převleků a nepřítel Spider-Mana.",
        "odpoved": "Chameleon"
      },
      "I": {
        "otazka": "Záporák s elektrickými biči z filmu Iron Man 2.",
        "odpoved": "Ivan Vanko"
      },
      "J": {
        "otazka": "Nezastavitelný mutant Cain Marko v obří helmě.",
        "odpoved": "Juggernaut"
      },
      "K": {
        "otazka": "Záporák Erik Stevens, který vyzve krále Wakandy na souboj.",
        "odpoved": "Killmonger"
      },
      "L": {
        "otazka": "Bůh lsti a adoptivní bratr Thora.",
        "odpoved": "Loki"
      },
      "M": {
        "otazka": "Mutant Erik Lehnsherr, který ovládá kov a magnetismus.",
        "odpoved": "Magneto"
      },
      "N": {
        "otazka": "Modrá adoptivní dcera Thanose a sestra Gamory.",
        "odpoved": "Nebula"
      },
      "O": {
        "otazka": "Bývalý společník Tonyho Starka a záporák prvního filmu Iron Man.",
        "odpoved": "Obadiah Stane"
      },
      "P": {
        "otazka": "Členka Thanosova Černého řádu bojující s kopím.",
        "odpoved": "Proxima Midnight"
      },
      "Q": {
        "otazka": "Civilní jméno záporáka Mysterio, který vytváří dokonalé iluze.",
        "odpoved": "Quentin Beck"
      },
      "R": {
        "otazka": "České označení záporáka Johanna Schmidta, anglicky Red Skull.",
        "odpoved": "Rudá lebka"
      },
      "S": {
        "otazka": "Ohnivý démon, který ve filmu Thor: Ragnarök zničí Asgard.",
        "odpoved": "Surtur"
      },
      "T": {
        "otazka": "Titán, který sbírá kameny nekonečna do své rukavice.",
        "odpoved": "Thanos"
      },
      "U": {
        "otazka": "Robot vytvořený Tonym Starkem a Brucem Bannerem, který chce zničit lidstvo.",
        "odpoved": "Ultron"
      },
      "V": {
        "otazka": "Záporák Adrian Toomes s velkými mechanickými křídly, nepřítel Spider-Mana.",
        "odpoved": "Vulture"
      },
      "W": {
        "otazka": "Otec Shang-Chiho a majitel deseti mocných prstenů.",
        "odpoved": "Wenwu"
      },
      "Y": {
        "otazka": "Záporák Darren Cross v bojovém obleku z filmu Ant-Man.",
        "odpoved": "Yellowjacket"
      },
      "Z": {
        "otazka": "Příjmení barona Helmuta, který v Občanské válce rozdělil Avengers.",
        "odpoved": "Zemo"
      }
    }
  },
  {
    "tema": "Křesťanství",
    "nazev": "Křesťanství 1",
    "otazky": {
      "A": {
        "otazka": "Jak se jmenuje první muž podle Bible?",
        "odpoved": "Adam"
      },
      "B": {
        "otazka": "V kterém městě se podle evangelií narodil Ježíš?",
        "odpoved": "Betlém"
      },
      "C": {
        "otazka": "Který římský vládce nařídil sčítání lidu v době Ježíšova narození?",
        "odpoved": "Císař Augustus"
      },
      "CH": {
        "otazka": "Co Ježíš podle evangelií rozmnožil spolu s rybami pro velký zástup lidí?",
        "odpoved": "Chléb"
      },
      "D": {
        "otazka": "Který mladý pastýř porazil obra Goliáše a později se stal králem?",
        "odpoved": "David"
      },
      "E": {
        "otazka": "Jak se jmenuje první žena podle Bible?",
        "odpoved": "Eva"
      },
      "F": {
        "otazka": "Jak se nazýval vládce starověkého Egypta, od kterého Mojžíš žádal propuštění Izraelitů?",
        "odpoved": "Faraon"
      },
      "G": {
        "otazka": "Jak se jmenoval obr, kterého porazil David?",
        "odpoved": "Goliáš"
      },
      "H": {
        "otazka": "Který král vládl v Judsku v době Ježíšova narození?",
        "odpoved": "Herodes"
      },
      "I": {
        "otazka": "Jak se jmenoval syn Abrahama a Sáry?",
        "odpoved": "Izák"
      },
      "J": {
        "otazka": "Jak se jmenuje ústřední postava Nového zákona, kterou křesťané považují za Syna Božího?",
        "odpoved": "Ježíš"
      },
      "K": {
        "otazka": "Jak se jmenoval syn Adama a Evy, který zabil svého bratra Ábela?",
        "odpoved": "Kain"
      },
      "L": {
        "otazka": "Koho Ježíš podle Janova evangelia vzkřísil z mrtvých v Betanii?",
        "odpoved": "Lazar"
      },
      "M": {
        "otazka": "Kdo vyvedl Izraelity z egyptského otroctví?",
        "odpoved": "Mojžíš"
      },
      "N": {
        "otazka": "Kdo podle Bible postavil archu před potopou?",
        "odpoved": "Noe"
      },
      "O": {
        "otazka": "Na které hoře u Jeruzaléma se Ježíš modlil před svým zatčením?",
        "odpoved": "Olivová hora"
      },
      "P": {
        "otazka": "Který apoštol třikrát zapřel Ježíše, než kohout zakokrhal?",
        "odpoved": "Petr"
      },
      "R": {
        "otazka": "Která biblická žena zůstala věrná své tchyni Noemi a má v Bibli vlastní knihu?",
        "odpoved": "Rút"
      },
      "S": {
        "otazka": "Který biblický hrdina měl obrovskou sílu spojenou se svými vlasy?",
        "odpoved": "Samson"
      },
      "T": {
        "otazka": "Který apoštol nejprve nevěřil, že Ježíš vstal z mrtvých?",
        "odpoved": "Tomáš"
      },
      "U": {
        "otazka": "Jak se nazývají lidé, kteří následovali Ježíše a učili se od něj?",
        "odpoved": "Učedníci"
      },
      "V": {
        "otazka": "Jak se nazývá událost, při které Ježíš třetí den vstal z mrtvých?",
        "odpoved": "Vzkříšení"
      },
      "Z": {
        "otazka": "Který celník vylezl na strom, aby viděl Ježíše?",
        "odpoved": "Zacheus"
      },
      "Ž": {
        "otazka": "Jak se nazývají biblické písně a modlitby, z nichž mnohé jsou připisovány králi Davidovi?",
        "odpoved": "Žalmy"
      }
    }
  },
  {
    "tema": "Křesťanství",
    "nazev": "Křesťanství 2",
    "otazky": {
      "A": {
        "otazka": "Jak se nazývá období před Vánoci, které začíná čtvrtou nedělí před Štědrým dnem?",
        "odpoved": "Advent"
      },
      "B": {
        "otazka": "Která světice má svátek 4. prosince a podle zvyku se v ten den řežou třešňové větvičky?",
        "odpoved": "Barbora"
      },
      "C": {
        "otazka": "Kteří dva věrozvěstové mají v Česku státní svátek 5. července?",
        "odpoved": "Cyril a Metoděj"
      },
      "D": {
        "otazka": "Jak se lidově nazývá 2. listopad, kdy lidé vzpomínají na zemřelé a chodí na hřbitovy?",
        "odpoved": "Dušičky"
      },
      "E": {
        "otazka": "Jak se odborně nazývá svátek Tří králů slavený 6. ledna?",
        "odpoved": "Epifanie"
      },
      "F": {
        "otazka": "Jak se nazývá noc z 30. dubna na 1. května, spojená s pálením ohňů a čarodějnicemi?",
        "odpoved": "Filipojakubská noc"
      },
      "G": {
        "otazka": "Který archanděl má svátek 29. září spolu s Michaelem a Rafaelem?",
        "odpoved": "Gabriel"
      },
      "H": {
        "otazka": "Jak se nazývá svátek 2. února, při kterém se v kostele světí svíčky?",
        "odpoved": "Hromnice"
      },
      "I": {
        "otazka": "Jaké jméno znamenající Bůh s námi je v Bibli spojeno s narozením Ježíše?",
        "odpoved": "Immanuel"
      },
      "J": {
        "otazka": "Který světec má svátek 24. června a křtil lidi v řece Jordánu?",
        "odpoved": "Jan Křtitel"
      },
      "K": {
        "otazka": "Jak se nazývá neděle před Velikonocemi, kdy si Ježíšův vjezd do Jeruzaléma připomínáme s ratolestmi?",
        "odpoved": "Květná neděle"
      },
      "L": {
        "otazka": "Která světice má svátek 13. prosince a podle pranostiky noci upije a dne nepřidá?",
        "odpoved": "Lucie"
      },
      "M": {
        "otazka": "Který světec má svátek 6. prosince a dětem nosí nadílku?",
        "odpoved": "Mikuláš"
      },
      "N": {
        "otazka": "Jak se nazývá svátek, kdy si křesťané připomínají Ježíšův odchod k Otci čtyřicet dní po Velikonocích?",
        "odpoved": "Nanebevstoupení"
      },
      "O": {
        "otazka": "Jaké tenké pečivo se podle vánočního zvyku jí s medem na Štědrý den?",
        "odpoved": "Oplatky"
      },
      "P": {
        "otazka": "Jak se nazývá den, kterým začíná čtyřicetidenní půst před Velikonocemi?",
        "odpoved": "Popeleční středa"
      },
      "R": {
        "otazka": "Jak se nazývají ranní adventní mše se zpěvy, které se konají ještě za tmy?",
        "odpoved": "Roráty"
      },
      "S": {
        "otazka": "Který papež a světec má svátek 31. prosince, v poslední den roku?",
        "odpoved": "Silvestr"
      },
      "T": {
        "otazka": "Kteří mudrci podle tradice přišli poklonit se malému Ježíšovi a mají svátek 6. ledna?",
        "odpoved": "Tři králové"
      },
      "U": {
        "otazka": "Jakou Ježíšovu smrt na kříži si křesťané připomínají na Velký pátek?",
        "odpoved": "Ukřižování"
      },
      "V": {
        "otazka": "Který největší křesťanský svátek připomíná Ježíšovo vzkříšení?",
        "odpoved": "Velikonoce"
      },
      "Z": {
        "otazka": "Jak se nazývá čtvrtek před Velikonocemi, kdy si připomínáme Poslední večeři?",
        "odpoved": "Zelený čtvrtek"
      },
      "Ž": {
        "otazka": "Co se v kostele dělá s adventním věncem na začátku adventu?",
        "odpoved": "Žehnání věnce"
      }
    }
  },
  {
    "tema": "Křesťanství",
    "nazev": "Křesťanství 3",
    "otazky": {
      "A": {
        "otazka": "Která přemyslovská princezna založila v Praze špitál a klášter a byla svatořečena v roce 1989?",
        "odpoved": "Anežka Česká"
      },
      "B": {
        "otazka": "Která světice je patronkou horníků a má svátek 4. prosince?",
        "odpoved": "Barbora"
      },
      "C": {
        "otazka": "Která světice je patronkou hudby a hudebníků?",
        "odpoved": "Cecílie"
      },
      "D": {
        "otazka": "Který světec založil řád dominikánů, kazatelů v bílém oděvu s černým pláštěm?",
        "odpoved": "Dominik"
      },
      "E": {
        "otazka": "Který světec je patronem myslivců a lovců?",
        "odpoved": "Eustach"
      },
      "F": {
        "otazka": "Který světec z Assisi miloval chudobu, přírodu a zvířata?",
        "odpoved": "František z Assisi"
      },
      "G": {
        "otazka": "Který archanděl zvěstoval Panně Marii, že porodí Ježíše?",
        "odpoved": "Gabriel"
      },
      "H": {
        "otazka": "Která světice, manželka slezského knížete, je patronkou Slezska?",
        "odpoved": "Hedvika"
      },
      "I": {
        "otazka": "Který světec založil řád jezuitů?",
        "odpoved": "Ignác z Loyoly"
      },
      "J": {
        "otazka": "Který český světec je zobrazen s pěti hvězdami kolem hlavy a sochu má na Karlově mostě?",
        "odpoved": "Jan Nepomucký"
      },
      "K": {
        "otazka": "Která světice bývá zobrazena s kolem, na kterém měla být umučena?",
        "odpoved": "Kateřina Alexandrijská"
      },
      "L": {
        "otazka": "Která světice byla babičkou knížete Václava a vychovávala ho?",
        "odpoved": "Ludmila"
      },
      "M": {
        "otazka": "Jak se jmenuje matka Ježíše, kterou křesťané ctí jako Pannu Marii?",
        "odpoved": "Maria"
      },
      "N": {
        "otazka": "Který světec založil řád premonstrátů a jeho ostatky jsou na Strahově?",
        "odpoved": "Norbert"
      },
      "O": {
        "otazka": "Který apoštol, bratr Petra, bývá zobrazen s křížem ve tvaru písmene X?",
        "odpoved": "Ondřej"
      },
      "P": {
        "otazka": "Který poustevník a světec založil Sázavský klášter?",
        "odpoved": "Prokop"
      },
      "R": {
        "otazka": "Který archanděl doprovázel mladého Tobiáše a je spojován s uzdravováním?",
        "odpoved": "Rafael"
      },
      "S": {
        "otazka": "Který papež a světec má svátek poslední den v roce, 31. prosince?",
        "odpoved": "Silvestr"
      },
      "T": {
        "otazka": "Která světice, známá jako Matka Tereza, pečovala v Indii o chudé a nemocné?",
        "odpoved": "Tereza z Kalkaty"
      },
      "U": {
        "otazka": "Který papež a světec je patronem vinařů?",
        "odpoved": "Urban"
      },
      "V": {
        "otazka": "Který český kníže a světec je patronem české země a svátek má 28. září?",
        "odpoved": "Václav"
      },
      "W": {
        "otazka": "Který světec a řezenský biskup pomáhal šířit křesťanství v Čechách v 10. století?",
        "odpoved": "Wolfgang"
      },
      "Z": {
        "otazka": "Která česká světice z Lemberka léčila nemocné a je patronkou rodin?",
        "odpoved": "Zdislava"
      },
      "Ž": {
        "otazka": "Která světice je podle tradice matkou tří dcer Víry, Naděje a Lásky?",
        "odpoved": "Žofie"
      }
    }
  },
  {
    "tema": "Křesťanství",
    "nazev": "Křesťanství 4",
    "otazky": {
      "A": {
        "otazka": "Jak se nazývá jeden z dvanácti nejbližších učedníků Ježíše?",
        "odpoved": "Apoštol"
      },
      "B": {
        "otazka": "Jak se nazývá posvátná kniha křesťanů složená ze Starého a Nového zákona?",
        "odpoved": "Bible"
      },
      "C": {
        "otazka": "Jak se nazývá společenství křesťanů spojených stejnou vírou?",
        "odpoved": "Církev"
      },
      "CH": {
        "otazka": "Jak se nazývá velký a významný kostel?",
        "odpoved": "Chrám"
      },
      "D": {
        "otazka": "Kdo je třetí osobou Nejsvětější Trojice vedle Otce a Syna?",
        "odpoved": "Duch svatý"
      },
      "E": {
        "otazka": "Jak se nazývá radostná zvěst o Ježíši a také kniha, která o něm vypráví?",
        "odpoved": "Evangelium"
      },
      "F": {
        "otazka": "Jak se nazývá společenství věřících kolem jednoho kostela a jeho kněze?",
        "odpoved": "Farnost"
      },
      "G": {
        "otazka": "Jak se nazývá chvalozpěv začínající slovy Sláva na výsostech Bohu?",
        "odpoved": "Gloria"
      },
      "H": {
        "otazka": "Jak se nazývá jednání, které je proti Božím přikázáním?",
        "odpoved": "Hřích"
      },
      "I": {
        "otazka": "Jak se nazývá posvátný obraz Krista, Marie nebo světců, typický pro východní křesťany?",
        "odpoved": "Ikona"
      },
      "J": {
        "otazka": "Jak se nazývá duchovní, který pomáhá knězi při bohoslužbě a může křtít a oddávat?",
        "odpoved": "Jáhen"
      },
      "K": {
        "otazka": "Kdo slouží mši a uděluje svátosti jako zpověď a pomazání nemocných?",
        "odpoved": "Kněz"
      },
      "L": {
        "otazka": "Jak se nazývá řád a průběh křesťanské bohoslužby?",
        "odpoved": "Liturgie"
      },
      "M": {
        "otazka": "Jak se nazývá hlavní katolická bohoslužba, při které se slaví eucharistie?",
        "odpoved": "Mše"
      },
      "N": {
        "otazka": "Jak se nazývá druhá část Bible, která vypráví o Ježíši a prvních křesťanech?",
        "odpoved": "Nový zákon"
      },
      "O": {
        "otazka": "Jak se nazývá stůl v kostele, na kterém kněz slaví mši?",
        "odpoved": "Oltář"
      },
      "P": {
        "otazka": "Kdo je hlavou katolické církve a sídlí ve Vatikánu?",
        "odpoved": "Papež"
      },
      "R": {
        "otazka": "Jak se nazývá modlitba i šňůrka korálků, na které se počítají modlitby Zdrávas Maria?",
        "odpoved": "Růženec"
      },
      "S": {
        "otazka": "Jak se nazývá posvátný úkon jako křest, biřmování nebo manželství?",
        "odpoved": "Svátost"
      },
      "T": {
        "otazka": "Jak se nazývá učení, že Bůh je jeden ve třech osobách Otce, Syna a Ducha svatého?",
        "odpoved": "Trojice"
      },
      "U": {
        "otazka": "Jak se nazývá Ježíšova smrt na kříži?",
        "odpoved": "Ukřižování"
      },
      "V": {
        "otazka": "Jak se nazývá důvěra v Boha a přesvědčení o tom, co křesťané vyznávají?",
        "odpoved": "Víra"
      },
      "Z": {
        "otazka": "Jak se nazývá svátost, při které člověk vyznává knězi své hříchy?",
        "odpoved": "Zpověď"
      },
      "Ž": {
        "otazka": "Jak se nazývá náboženská píseň nebo modlitba z biblické knihy žalmů?",
        "odpoved": "Žalm"
      }
    }
  },
  {
    "tema": "Křesťanství",
    "nazev": "Křesťanství 5",
    "otazky": {
      "A": {
        "otazka": "Jak se nazývá pražský klášter Na Františku, který založila Anežka Česká?",
        "odpoved": "Anežský klášter"
      },
      "B": {
        "otazka": "V které pražské kapli kázal Jan Hus?",
        "odpoved": "Betlémská kaple"
      },
      "C": {
        "otazka": "Kterým dvěma věrozvěstům je zasvěcen pravoslavný chrám v Resslově ulici v Praze?",
        "odpoved": "Cyril a Metoděj"
      },
      "CH": {
        "otazka": "Jak se nazývá katedrála na Pražském hradě?",
        "odpoved": "Chrám svatého Víta"
      },
      "D": {
        "otazka": "Jak se nazývá katedrála v Olomouci zasvěcená patronovi české země?",
        "odpoved": "Dóm svatého Václava"
      },
      "E": {
        "otazka": "Jak se nazývá pražský klášter Na Slovanech založený Karlem IV.?",
        "odpoved": "Emauzy"
      },
      "F": {
        "otazka": "Jak se nazývá dům u kostela, ve kterém bydlí kněz?",
        "odpoved": "Fara"
      },
      "G": {
        "otazka": "V jakém stavebním slohu je postaven chrám svatého Víta v Praze?",
        "odpoved": "Gotika"
      },
      "H": {
        "otazka": "Jak se nazývá chrám Církve československé husitské na pražských Vinohradech?",
        "odpoved": "Husův sbor"
      },
      "I": {
        "otazka": "Kterému světci a zakladateli jezuitů je zasvěcen kostel na Karlově náměstí v Praze?",
        "odpoved": "Ignác z Loyoly"
      },
      "J": {
        "otazka": "Jak se říká sošce malého Ježíše v kostele Panny Marie Vítězné na Malé Straně?",
        "odpoved": "Jezulátko"
      },
      "K": {
        "otazka": "Jak se nazývá barokní kostel na Malostranském náměstí v Praze?",
        "odpoved": "Kostel svatého Mikuláše"
      },
      "L": {
        "otazka": "Jak se nazývá poutní místo na Hradčanech se zvonkohrou a kopií domku Panny Marie?",
        "odpoved": "Loreta"
      },
      "M": {
        "otazka": "Kterému apoštolovi je zasvěcen kostel v pražských Dejvicích, u kterého se koná Matějská pouť?",
        "odpoved": "Matěj"
      },
      "N": {
        "otazka": "Komu je zasvěcen kostel na náměstí Jiřího z Poděbrad v Praze, který navrhl architekt Josip Plečnik?",
        "odpoved": "Nejsvětějšímu Srdci Páně"
      },
      "O": {
        "otazka": "Jak se nazývá klášter, který vede opat, například v pražském Břevnově?",
        "odpoved": "Opatství"
      },
      "P": {
        "otazka": "Kterým dvěma apoštolům je zasvěcena bazilika na Vyšehradě?",
        "odpoved": "Petr a Pavel"
      },
      "R": {
        "otazka": "Jak se nazývá románská rotunda na Vyšehradě?",
        "odpoved": "Rotunda svatého Martina"
      },
      "S": {
        "otazka": "Jak se nazývá premonstrátský klášter s velkou knihovnou na pražském Strahově?",
        "odpoved": "Strahovský klášter"
      },
      "T": {
        "otazka": "Jak se nazývá chrám se dvěma věžemi na Staroměstském náměstí v Praze?",
        "odpoved": "Týnský chrám"
      },
      "U": {
        "otazka": "Jak se nazývá evangelický kostel u Staroměstského náměstí v Praze?",
        "odpoved": "U Salvátora"
      },
      "V": {
        "otazka": "Které poutní místo na Moravě je spojené s Cyrilem a Metodějem a poutí 5. července?",
        "odpoved": "Velehrad"
      },
      "Z": {
        "otazka": "Jak se nazývá poutní kostel svatého Jana Nepomuckého u Žďáru nad Sázavou, který navrhl Santini?",
        "odpoved": "Zelená Hora"
      },
      "Ž": {
        "otazka": "Jak se nazývá premonstrátský klášter u Humpolce na Vysočině?",
        "odpoved": "Želivský klášter"
      }
    }
  },
  {
    "tema": "Dějepis",
    "nazev": "Doba Karla IV. 1",
    "otazky": {
      "A": {
        "otazka": "Jak se jmenovala třetí manželka Karla IV., matka Václava IV.?",
        "odpoved": "Anna Svídnická"
      },
      "B": {
        "otazka": "Jak se jmenovala první manželka Karla IV., francouzská princezna?",
        "odpoved": "Blanka z Valois"
      },
      "C": {
        "otazka": "Kterému království vládl Karel IV. jako český král?",
        "odpoved": "České království"
      },
      "D": {
        "otazka": "Jak se nazývalo sídlo panovníka s jeho družinou a úředníky?",
        "odpoved": "Dvůr"
      },
      "E": {
        "otazka": "Jak se jmenovala matka Karla IV. z rodu Přemyslovců?",
        "odpoved": "Eliška Přemyslovna"
      },
      "F": {
        "otazka": "V které zemi byl Karel IV. jako chlapec vychováván na královském dvoře?",
        "odpoved": "Francie"
      },
      "G": {
        "otazka": "V jakém uměleckém slohu se za Karla IV. stavěly chrámy s lomenými oblouky?",
        "odpoved": "Gotika"
      },
      "H": {
        "otazka": "Jak se říká zdi na Petříně, kterou Karel IV. nechal postavit i jako práci pro chudé?",
        "odpoved": "Hladová zeď"
      },
      "CH": {
        "otazka": "Jak se jmenuje velký chrám na Pražském hradě, jehož stavbu Karel IV. podporoval?",
        "odpoved": "Chrám svatého Víta"
      },
      "I": {
        "otazka": "Do které země jel Karel IV. do Říma pro císařskou korunu?",
        "odpoved": "Itálie"
      },
      "J": {
        "otazka": "Jak se jmenoval otec Karla IV., český král padlý u Kresčaku?",
        "odpoved": "Jan Lucemburský"
      },
      "K": {
        "otazka": "Jak se jmenuje kamenný most přes Vltavu v Praze pojmenovaný po Karlovi IV.?",
        "odpoved": "Karlův most"
      },
      "L": {
        "otazka": "Z kterého rodu pocházel Karel IV.?",
        "odpoved": "Lucemburkové"
      },
      "M": {
        "otazka": "Která země vedle Čech patřila ke Koruně české a jejím centrem bylo Brno?",
        "odpoved": "Morava"
      },
      "N": {
        "otazka": "Jakou novou pražskou čtvrť Karel IV. založil v roce 1348?",
        "odpoved": "Nové Město pražské"
      },
      "O": {
        "otazka": "Jakou přezdívku dostal Karel IV. za péči o české země?",
        "odpoved": "Otec vlasti"
      },
      "P": {
        "otazka": "Které město bylo za Karla IV. hlavním městem říše a sídelním městem císaře?",
        "odpoved": "Praha"
      },
      "R": {
        "otazka": "V kterém městě byl Karel IV. v roce 1355 korunován císařem?",
        "odpoved": "Řím"
      },
      "S": {
        "otazka": "Jak se jmenovala říše, jejímž císařem se Karel IV. stal?",
        "odpoved": "Svatá říše římská"
      },
      "T": {
        "otazka": "Jak se jmenovalo rytířské klání s kopími na koních?",
        "odpoved": "Turnaj"
      },
      "U": {
        "otazka": "Kterou vysokou školu Karel IV. založil v Praze v roce 1348?",
        "odpoved": "Univerzita Karlova"
      },
      "V": {
        "otazka": "Jak se jmenoval syn Karla IV., který po něm nastoupil na český trůn?",
        "odpoved": "Václav IV."
      },
      "Z": {
        "otazka": "Jak se jmenuje Karlův slavný zákoník říše z roku 1356 s pečetí ze zlata?",
        "odpoved": "Zlatá bula"
      },
      "Ž": {
        "otazka": "Jak se česky nazývá vlastní životopis Karla IV. zvaný Vita Caroli?",
        "odpoved": "Životopis Karla IV."
      }
    }
  },
  {
    "tema": "Dějepis",
    "nazev": "Doba Karla IV. 2",
    "otazky": {
      "A": {
        "otazka": "Jak se jmenoval první pražský arcibiskup a Karlův rádce?",
        "odpoved": "Arnošt z Pardubic"
      },
      "B": {
        "otazka": "Kterou zemi na severu Karel IV. získal pro Korunu českou a jejím centrem byl Berlín?",
        "odpoved": "Braniborsko"
      },
      "C": {
        "otazka": "Jaký nejvyšší titul získal Karel IV. v Římě v roce 1355?",
        "odpoved": "Císař"
      },
      "D": {
        "otazka": "Čím je vykládaná kaple svatého Kříže na Karlštejně?",
        "odpoved": "Drahými kameny"
      },
      "E": {
        "otazka": "Jak se jmenuje pražský klášter, který Karel IV. založil pro slovanské mnichy?",
        "odpoved": "Emauzy"
      },
      "F": {
        "otazka": "Jak se říká malbám nanášeným na čerstvou omítku, jaké zdobí Karlštejn?",
        "odpoved": "Fresky"
      },
      "G": {
        "otazka": "Jak se jmenovala stříbrná mince ražená v Kutné Hoře?",
        "odpoved": "Groš"
      },
      "H": {
        "otazka": "Jak se jmenuje pražská čtvrť kolem Pražského hradu?",
        "odpoved": "Hradčany"
      },
      "CH": {
        "otazka": "Jak se říkalo strážcům jihozápadní hranice Čech u Domažlic?",
        "odpoved": "Chodové"
      },
      "I": {
        "otazka": "Jak se latinsky řekne císař?",
        "odpoved": "Imperátor"
      },
      "J": {
        "otazka": "Jak se jmenoval dědeček Karla IV., císař z rodu Lucemburků?",
        "odpoved": "Jindřich VII. Lucemburský"
      },
      "K": {
        "otazka": "Ve kterém městě se těžilo stříbro a razily pražské groše?",
        "odpoved": "Kutná Hora"
      },
      "L": {
        "otazka": "Kterou zemi na sever od Čech Karel IV. připojil ke Koruně české?",
        "odpoved": "Lužice"
      },
      "M": {
        "otazka": "Jak se jmenoval francouzský stavitel, který začal stavět chrám svatého Víta?",
        "odpoved": "Matyáš z Arrasu"
      },
      "N": {
        "otazka": "Ve kterém německém městě byla vydána první část Zlaté buly?",
        "odpoved": "Norimberk"
      },
      "O": {
        "otazka": "Které moravské město bylo sídlem biskupa?",
        "odpoved": "Olomouc"
      },
      "P": {
        "otazka": "Jak se jmenoval slavný stavitel Karlova mostu a chrámu svatého Víta?",
        "odpoved": "Petr Parléř"
      },
      "R": {
        "otazka": "Jak se říká vzácným ostatkům svatých, které Karel IV. sbíral a ukládal na Karlštejně?",
        "odpoved": "Relikvie"
      },
      "S": {
        "otazka": "Která země s centrem ve Vratislavi patřila za Karla IV. ke Koruně české?",
        "odpoved": "Slezsko"
      },
      "T": {
        "otazka": "Jak se jmenuje chrám na Staroměstském náměstí, jehož stavba začala za Karla IV.?",
        "odpoved": "Týnský chrám"
      },
      "U": {
        "otazka": "Které království na východ od Moravy sousedilo s českými zeměmi?",
        "odpoved": "Uherské království"
      },
      "V": {
        "otazka": "Přes kterou řeku vede v Praze Karlův most?",
        "odpoved": "Vltava"
      },
      "Z": {
        "otazka": "Jak se jmenoval mladší syn Karla IV., pozdější císař a český král?",
        "odpoved": "Zikmund Lucemburský"
      },
      "Ž": {
        "otazka": "Jak se jmenuje královský hrad u Točníka ve středních Čechách?",
        "odpoved": "Žebrák"
      }
    }
  },
  {
    "tema": "Dějepis",
    "nazev": "Husitství 1",
    "otazky": {
      "A": {
        "otazka": "Jak se říkalo radikální husitské skupině, která chtěla žít jako první křesťané?",
        "odpoved": "Adamité"
      },
      "B": {
        "otazka": "Jak se jmenuje slavná bitva roku 1420, v níž Jan Žižka ubránil pražský vrch?",
        "odpoved": "Bitva na Vítkově"
      },
      "C": {
        "otazka": "Jak se jmenoval husitský program ve čtyřech bodech?",
        "odpoved": "Čtyři pražské artikuly"
      },
      "D": {
        "otazka": "U kterého města křižáci v roce 1431 utekli před husity, aniž by pořádně bojovali?",
        "odpoved": "Domažlice"
      },
      "E": {
        "otazka": "Podle čeho měl Jan Hus kázat a žít, podle čeho se řídí křesťanská víra?",
        "odpoved": "Evangelium"
      },
      "F": {
        "otazka": "Které fakulty pražské univerzity byl Jan Hus děkanem?",
        "odpoved": "Filozofická fakulta"
      },
      "G": {
        "otazka": "Jakou stříbrnou mincí se platilo v husitských Čechách?",
        "odpoved": "Groš"
      },
      "H": {
        "otazka": "Jak se říkalo stoupencům Jana Husa?",
        "odpoved": "Husité"
      },
      "CH": {
        "otazka": "Co přijímali věřící při husitském přijímání pod obojí?",
        "odpoved": "Chléb a víno"
      },
      "I": {
        "otazka": "Jak se říká církevnímu trestu, který zakazoval bohoslužby ve městě?",
        "odpoved": "Interdikt"
      },
      "J": {
        "otazka": "Jak se jmenoval kazatel upálený v Kostnici v roce 1415?",
        "odpoved": "Jan Hus"
      },
      "K": {
        "otazka": "Jaký symbol měli husité na praporech jako znamení přijímání pod obojí?",
        "odpoved": "Kalich"
      },
      "L": {
        "otazka": "U kterého města byli radikální husité poraženi v roce 1434?",
        "odpoved": "Lipany"
      },
      "M": {
        "otazka": "Jak se říká veřejnému prohlášení, v němž husité vysvětlovali svůj program?",
        "odpoved": "Manifest"
      },
      "N": {
        "otazka": "Co Jan Hus především požadoval po církvi?",
        "odpoved": "Nápravu církve"
      },
      "O": {
        "otazka": "Jak se říkalo východočeským husitům podle hory Oreb?",
        "odpoved": "Orebité"
      },
      "P": {
        "otazka": "Jak se jmenoval husitský vojevůdce zvaný Holý, který vedl vojsko po Žižkově smrti?",
        "odpoved": "Prokop Holý"
      },
      "R": {
        "otazka": "Jak se nazývá hnutí za nápravu církve, jehož předchůdcem byl Jan Hus?",
        "odpoved": "Reformace"
      },
      "S": {
        "otazka": "U kterého jihočeského místa Jan Žižka v roce 1420 porazil královské vojsko u rybníka?",
        "odpoved": "Sudoměř"
      },
      "T": {
        "otazka": "Jak se jmenuje jihočeské město založené husity v roce 1420?",
        "odpoved": "Tábor"
      },
      "U": {
        "otazka": "Jak se cizím slovem říkalo husitům přijímajícím pod obojí?",
        "odpoved": "Utraquisté"
      },
      "V": {
        "otazka": "Jak se jmenovala husitská obrana z vozů spojených řetězy?",
        "odpoved": "Vozová hradba"
      },
      "Z": {
        "otazka": "Jak se jmenoval král a císař, proti kterému husité bojovali?",
        "odpoved": "Zikmund Lucemburský"
      },
      "Ž": {
        "otazka": "Jak se jmenoval husitský vojevůdce z Trocnova, který nikdy neprohrál bitvu?",
        "odpoved": "Žižka"
      }
    }
  },
  {
    "tema": "Dějepis",
    "nazev": "Husitství 2",
    "otazky": {
      "A": {
        "otazka": "Jak se říká chudobě podle vzoru apoštolů, kterou Hus žádal po kněžích?",
        "odpoved": "Apoštolská chudoba"
      },
      "B": {
        "otazka": "Jak se jmenují dohody husitů s církevním sněmem, které jim dovolily kalich?",
        "odpoved": "Bazilejská kompaktáta"
      },
      "C": {
        "otazka": "Ve kterém městě se v roce 1421 sešel husitský sněm, který sesadil Zikmunda?",
        "odpoved": "Čáslav"
      },
      "D": {
        "otazka": "Jakou palnou zbraň husité používali vedle kuší a cepů?",
        "odpoved": "Dělo"
      },
      "E": {
        "otazka": "Jak se říká vyloučení z církve, které postihlo Jana Husa?",
        "odpoved": "Exkomunikace"
      },
      "F": {
        "otazka": "Kdo měl podle Jana Husa žít v chudobě a poctivě kázat?",
        "odpoved": "Faráři"
      },
      "G": {
        "otazka": "K kterému baltskému přístavnímu městu došli husité při spanilé jízdě v roce 1433?",
        "odpoved": "Gdaňsk"
      },
      "H": {
        "otazka": "Které východočeské město bylo centrem orebitů?",
        "odpoved": "Hradec Králové"
      },
      "CH": {
        "otazka": "Které východočeské město patřilo mezi husitská města?",
        "odpoved": "Chrudim"
      },
      "I": {
        "otazka": "Jak se cizím slovem říká odpustkům, proti nimž Jan Hus vystoupil?",
        "odpoved": "Indulgencie"
      },
      "J": {
        "otazka": "Jak se jmenoval husitský kněz zvolený pražským arcibiskupem, kterého papež neuznal?",
        "odpoved": "Jan z Rokycany"
      },
      "K": {
        "otazka": "Ve kterém městě u Bodamského jezera byl Jan Hus upálen?",
        "odpoved": "Kostnice"
      },
      "L": {
        "otazka": "Které severočeské město na Ohři bylo husitským městem?",
        "odpoved": "Louny"
      },
      "M": {
        "otazka": "Jak se jmenoval jeden ze zakladatelů Tábora, který zemřel v roce 1420?",
        "odpoved": "Mikuláš z Husi"
      },
      "N": {
        "otazka": "Ve které části Prahy došlo v roce 1419 k první pražské defenestraci?",
        "odpoved": "Nové Město pražské"
      },
      "O": {
        "otazka": "Proti čemu Jan Hus vystoupil v roce 1412, když se prodávalo odpuštění trestů za hříchy?",
        "odpoved": "Odpustky"
      },
      "P": {
        "otazka": "Čím si husité dodávali odvahu, například zpěvem Ktož jsú boží bojovníci?",
        "odpoved": "Písní"
      },
      "R": {
        "otazka": "Jak se jmenoval husitský pán, který jako poslední vzdoroval na hradě Sion?",
        "odpoved": "Roháč z Dubé"
      },
      "S": {
        "otazka": "Jak se jmenoval hrad Jana Roháče z Dubé dobytý v roce 1437?",
        "odpoved": "Sion"
      },
      "T": {
        "otazka": "Ve které jihočeské vsi se narodil Jan Žižka?",
        "odpoved": "Trocnov"
      },
      "U": {
        "otazka": "U kterého severočeského města husité v roce 1426 drtivě porazili křižáky?",
        "odpoved": "Ústí nad Labem"
      },
      "V": {
        "otazka": "Který český král zemřel v roce 1419 krátce po první pražské defenestraci?",
        "odpoved": "Václav IV."
      },
      "Z": {
        "otazka": "Jak se jmenoval litevský kníže, který se stal husitským správcem Čech?",
        "odpoved": "Zikmund Korybutovič"
      },
      "Ž": {
        "otazka": "Které severočeské město patřilo mezi husitská města a proslulo chmelem?",
        "odpoved": "Žatec"
      }
    }
  },
  {
    "tema": "Dějepis",
    "nazev": "Obecný dějepis 1",
    "otazky": {
      "A": {
        "otazka": "Makedonský král, který dobyl Perskou říši a založil města nesoucí jeho jméno.",
        "odpoved": "Alexandr Veliký"
      },
      "B": {
        "otazka": "Východní pokračovatelka Římské říše s hlavním městem Konstantinopolí.",
        "odpoved": "Byzantská říše"
      },
      "C": {
        "otazka": "Římský vojevůdce a politik zavražděný o březnových idách roku 44 př. n. l.",
        "odpoved": "Caesar"
      },
      "D": {
        "otazka": "Řada panovníků pocházejících z téhož rodu.",
        "odpoved": "Dynastie"
      },
      "E": {
        "otazka": "Starověká civilizace u řeky Nilu známá pyramidami a faraony.",
        "odpoved": "Egypt"
      },
      "F": {
        "otazka": "Titul panovníka starověkého Egypta.",
        "odpoved": "Faraon"
      },
      "G": {
        "otazka": "Bojovník, který ve starém Římě zápasil v aréně před diváky.",
        "odpoved": "Gladiátor"
      },
      "H": {
        "otazka": "Opevněné sídlo panovníka nebo šlechtice ve středověku.",
        "odpoved": "Hrad"
      },
      "CH": {
        "otazka": "Babylonský král známý jedním z nejstarších zachovaných zákoníků.",
        "odpoved": "Chammurapi"
      },
      "I": {
        "otazka": "Původní obyvatelé Ameriky před příchodem Evropanů.",
        "odpoved": "Indiáni"
      },
      "J": {
        "otazka": "Město posvátné pro judaismus, křesťanství i islám.",
        "odpoved": "Jeruzalém"
      },
      "K": {
        "otazka": "Poslední egyptská královna z rodu Ptolemaiovců.",
        "odpoved": "Kleopatra"
      },
      "L": {
        "otazka": "Italský renesanční umělec a vynálezce, autor Mony Lisy.",
        "odpoved": "Leonardo da Vinci"
      },
      "M": {
        "otazka": "Území mezi řekami Eufrat a Tigris, kolébka prvních měst.",
        "odpoved": "Mezopotámie"
      },
      "N": {
        "otazka": "Řeka, na jejímž břehu vznikla egyptská civilizace.",
        "odpoved": "Nil"
      },
      "O": {
        "otazka": "Sportovní slavnosti konané ve starém Řecku v Olympii.",
        "odpoved": "Olympijské hry"
      },
      "P": {
        "otazka": "Obrovská kamenná hrobka egyptských panovníků ve tvaru jehlanu.",
        "odpoved": "Pyramida"
      },
      "R": {
        "otazka": "Město, které se stalo centrem rozsáhlé starověké říše v Itálii.",
        "odpoved": "Řím"
      },
      "S": {
        "otazka": "Řecký městský stát proslulý přísnou vojenskou výchovou.",
        "odpoved": "Sparta"
      },
      "T": {
        "otazka": "Mladý egyptský faraon, jehož téměř neporušená hrobka byla objevena roku 1922.",
        "odpoved": "Tutanchamon"
      },
      "U": {
        "otazka": "Malby zvířat na stěnách pravěkých jeskyní jsou nejstarším dokladem lidského…",
        "odpoved": "Umění"
      },
      "V": {
        "otazka": "Severští mořeplavci a válečníci z raného středověku.",
        "odpoved": "Vikingové"
      },
      "W": {
        "otazka": "Normanský vévoda, který roku 1066 dobyl Anglii.",
        "odpoved": "Wilhelm Dobyvatel"
      },
      "Z": {
        "otazka": "Stupňovitá chrámová věž ve staré Mezopotámii.",
        "odpoved": "Zikkurat"
      },
      "Ž": {
        "otazka": "Kov, jehož zpracování dalo jméno době následující po době bronzové.",
        "odpoved": "Železo"
      }
    }
  },
  {
    "tema": "Dějepis",
    "nazev": "Obecný dějepis 2",
    "otazky": {
      "A": {
        "otazka": "Řecký městský stát, kde se rozvinula raná demokracie a filozofie.",
        "odpoved": "Athény"
      },
      "B": {
        "otazka": "Slitina mědi a cínu, z níž se vyráběly nástroje a zbraně doby bronzové.",
        "odpoved": "Bronz"
      },
      "C": {
        "otazka": "Země ve východní Asii, kde byl vynalezen papír i střelný prach.",
        "odpoved": "Čína"
      },
      "D": {
        "otazka": "Řecké posvátné místo s věštírnou boha Apollóna.",
        "odpoved": "Delfy"
      },
      "E": {
        "otazka": "Starověký národ v Itálii, který ovlivnil Římany stavbami i náboženstvím.",
        "odpoved": "Etruskové"
      },
      "F": {
        "otazka": "Starověký národ mořeplavců a obchodníků ze Středomoří, tvůrci hláskového písma.",
        "odpoved": "Féničané"
      },
      "G": {
        "otazka": "Keltští obyvatelé dnešní Francie, které dobyl Caesar.",
        "odpoved": "Galové"
      },
      "H": {
        "otazka": "Kartaginský vojevůdce, který převedl vojsko i slony přes Alpy.",
        "odpoved": "Hannibal"
      },
      "CH": {
        "otazka": "Egyptský faraon, pro něhož byla postavena největší pyramida v Gíze.",
        "odpoved": "Cheops"
      },
      "I": {
        "otazka": "Země v jižní Asii u řek Indus a Ganga, domov hinduismu a buddhismu.",
        "odpoved": "Indie"
      },
      "J": {
        "otazka": "Jedno z nejstarších měst světa u řeky Jordán.",
        "odpoved": "Jericho"
      },
      "K": {
        "otazka": "Mořeplavec, který roku 1492 doplul k Americe v domnění, že dosáhl Indie.",
        "odpoved": "Kryštof Kolumbus"
      },
      "L": {
        "otazka": "Starověký národ v Malé Asii, který jako první razil mince.",
        "odpoved": "Lydové"
      },
      "M": {
        "otazka": "Zabalzamované tělo zemřelého uchovávané zejména ve starém Egyptě.",
        "odpoved": "Mumie"
      },
      "N": {
        "otazka": "Severští válečníci, kteří roku 1066 dobývali Anglii a osídlili Normandii.",
        "odpoved": "Normané"
      },
      "O": {
        "otazka": "Objev, díky němuž pravěcí lidé vařili jídlo, zahřívali se a odháněli zvěř.",
        "odpoved": "Oheň"
      },
      "P": {
        "otazka": "Sumerové v Mezopotámii vynalezli klínové…",
        "odpoved": "Písmo"
      },
      "R": {
        "otazka": "Období znovuzrození umění a věd v Evropě v 15. a 16. století.",
        "odpoved": "Renesance"
      },
      "S": {
        "otazka": "Japonský válečník ve službách pána, vázaný přísným kodexem cti.",
        "odpoved": "Samuraj"
      },
      "T": {
        "otazka": "Starověké město, o jehož obléhání vypráví Homérova Ilias.",
        "odpoved": "Trója"
      },
      "U": {
        "otazka": "Starověké sumerské město v Mezopotámii se zikkuratem.",
        "odpoved": "Ur"
      },
      "V": {
        "otazka": "Ve středověkém lenním systému sliboval věrnost pánovi a dostával od něj půdu.",
        "odpoved": "Vazal"
      },
      "Z": {
        "otazka": "Pěstování plodin a chov zvířat, které lidem umožnily usadit se na jednom místě.",
        "odpoved": "Zemědělství"
      },
      "Ž": {
        "otazka": "Starověký národ, jehož dějiny a víru popisuje Starý zákon.",
        "odpoved": "Židé"
      }
    }
  },
  {
    "tema": "Dějepis",
    "nazev": "20. století 1",
    "otazky": {
      "A": {
        "otazka": "Americká vesmírná mise, při níž roku 1969 lidé poprvé přistáli na Měsíci.",
        "odpoved": "Apollo 11"
      },
      "B": {
        "otazka": "Stavba, která od roku 1961 do roku 1989 dělila hlavní město Německa.",
        "odpoved": "Berlínská zeď"
      },
      "C": {
        "otazka": "Ukrajinské město u jaderné elektrárny, kde roku 1986 došlo k havárii.",
        "odpoved": "Černobyl"
      },
      "D": {
        "otazka": "Největší válečný konflikt v dějinách, trvající v letech 1939–1945.",
        "odpoved": "Druhá světová válka"
      },
      "E": {
        "otazka": "Americký zpěvák přezdívaný král rokenrolu.",
        "odpoved": "Elvis Presley"
      },
      "F": {
        "otazka": "Americký automobil vyráběný od roku 1908 ve velkých sériích na pásové lince.",
        "odpoved": "Ford Model T"
      },
      "G": {
        "otazka": "První člověk ve vesmíru, sovětský kosmonaut z roku 1961.",
        "odpoved": "Gagarin"
      },
      "H": {
        "otazka": "Japonské město, na něž byla 6. srpna 1945 svržena atomová bomba.",
        "odpoved": "Hirošima"
      },
      "CH": {
        "otazka": "Britský premiér, který vedl Spojené království během druhé světové války.",
        "odpoved": "Churchill"
      },
      "I": {
        "otazka": "Celosvětová počítačová síť, která se v 90. letech rozšířila mezi veřejnost.",
        "odpoved": "Internet"
      },
      "J": {
        "otazka": "Zbraň nesmírné ničivé síly poprvé použitá roku 1945.",
        "odpoved": "Jaderná bomba"
      },
      "K": {
        "otazka": "Americký prezident zavražděný roku 1963 v Dallasu.",
        "odpoved": "Kennedy"
      },
      "L": {
        "otazka": "Americký pilot, který roku 1927 jako první sám přeletěl Atlantik.",
        "odpoved": "Lindbergh"
      },
      "M": {
        "otazka": "Jihoafrický bojovník proti apartheidu a pozdější prezident.",
        "odpoved": "Mandela"
      },
      "N": {
        "otazka": "Vojenská aliance založená roku 1949, jejímž členem je i Česko.",
        "odpoved": "NATO"
      },
      "O": {
        "otazka": "Mezinárodní organizace založená roku 1945 pro udržování míru, zkratkou OSN.",
        "odpoved": "Organizace spojených národů"
      },
      "P": {
        "otazka": "Válka v letech 1914–1918, po níž vzniklo Československo.",
        "odpoved": "První světová válka"
      },
      "R": {
        "otazka": "Vynález, díky němuž lidé od 20. let poslouchali zprávy a hudbu doma bez drátů.",
        "odpoved": "Rozhlas"
      },
      "S": {
        "otazka": "První umělá družice Země vypuštěná Sovětským svazem roku 1957.",
        "odpoved": "Sputnik"
      },
      "T": {
        "otazka": "Luxusní loď, která se roku 1912 potopila po srážce s ledovcem.",
        "odpoved": "Titanic"
      },
      "U": {
        "otazka": "Dokument o právech všech lidí přijatý OSN roku 1948.",
        "odpoved": "Univerzální deklarace lidských práv"
      },
      "V": {
        "otazka": "Hluboká hospodářská krize, která začala krachem na burze roku 1929.",
        "odpoved": "Velká hospodářská krize"
      },
      "W": {
        "otazka": "Slavný hudební festival roku 1969 v americkém státě New York.",
        "odpoved": "Woodstock"
      },
      "Z": {
        "otazka": "Stát vzniklý roku 1949 z americké, britské a francouzské okupační zóny Německa.",
        "odpoved": "Západní Německo"
      },
      "Ž": {
        "otazka": "Pomyslná hranice mezi demokratickým Západem a komunistickým Východem za studené války.",
        "odpoved": "Železná opona"
      }
    }
  },
  {
    "tema": "Dějepis",
    "nazev": "20. století 2",
    "otazky": {
      "A": {
        "otazka": "Politika oddělování obyvatel podle rasy v Jihoafrické republice.",
        "odpoved": "Apartheid"
      },
      "B": {
        "otazka": "Britská hudební skupina Johna Lennona a Paula McCartneyho.",
        "odpoved": "Beatles"
      },
      "C": {
        "otazka": "Stát vyhlášený Mao Ce-tungem roku 1949.",
        "odpoved": "Čínská lidová republika"
      },
      "D": {
        "otazka": "Proces, při němž kolonie získávaly nezávislost na evropských mocnostech.",
        "odpoved": "Dekolonizace"
      },
      "E": {
        "otazka": "Společenství evropských států, jehož členem je od roku 2004 i Česká republika.",
        "odpoved": "Evropská unie"
      },
      "F": {
        "otazka": "Totalitní směr založený na vůdci, nacionalismu a potlačování svobod.",
        "odpoved": "Fašismus"
      },
      "G": {
        "otazka": "Indický vůdce, který prosazoval nenásilný odpor proti britské nadvládě.",
        "odpoved": "Gándhí"
      },
      "H": {
        "otazka": "Diktátor nacistického Německa odpovědný za druhou světovou válku a holokaust.",
        "odpoved": "Hitler"
      },
      "CH": {
        "otazka": "Prohlášení československých disidentů z roku 1977 požadující dodržování lidských práv.",
        "odpoved": "Charta 77"
      },
      "I": {
        "otazka": "Země, která roku 1947 získala nezávislost na Británii.",
        "odpoved": "Indie"
      },
      "J": {
        "otazka": "Stát v Asii, který v prosinci 1941 zaútočil na Pearl Harbor.",
        "odpoved": "Japonsko"
      },
      "K": {
        "otazka": "Válka v letech 1950–1953 mezi severní a jižní částí asijského poloostrova.",
        "odpoved": "Korejská válka"
      },
      "L": {
        "otazka": "Vůdce bolševické revoluce v Rusku roku 1917.",
        "odpoved": "Lenin"
      },
      "M": {
        "otazka": "První československý prezident, zakladatel státu roku 1918.",
        "odpoved": "Masaryk"
      },
      "N": {
        "otazka": "Diktatura v Německu v letech 1933–1945 se nazývá…",
        "odpoved": "Nacismus"
      },
      "O": {
        "otazka": "Hnutí, které v listopadu 1989 vedlo pokojnou cestu Československa k demokracii.",
        "odpoved": "Občanské fórum"
      },
      "P": {
        "otazka": "Americký přístav na Havaji napadený Japonskem roku 1941.",
        "odpoved": "Pearl Harbor"
      },
      "R": {
        "otazka": "Událost roku 1991, po níž vznikla řada samostatných států včetně Ruska a Ukrajiny.",
        "odpoved": "Rozpad Sovětského svazu"
      },
      "S": {
        "otazka": "Diktátor Sovětského svazu, za něhož zahynuly miliony lidí v čistkách a hladomorech.",
        "odpoved": "Stalin"
      },
      "T": {
        "otazka": "Přístroj, který se v 50. letech rozšířil do domácností a přinášel pohyblivý obraz.",
        "odpoved": "Televize"
      },
      "U": {
        "otazka": "Měsíc a rok, kdy komunisté převzali moc v Československu.",
        "odpoved": "Únor 1948"
      },
      "V": {
        "otazka": "Dlouhá válka v jihovýchodní Asii, do níž se v 60. letech zapojily USA.",
        "odpoved": "Válka ve Vietnamu"
      },
      "Z": {
        "otazka": "Událost roku 1948, při níž vznikl židovský stát na Blízkém východě.",
        "odpoved": "Založení Izraele"
      },
      "Ž": {
        "otazka": "V Československu získaly volební právo roku 1920 stejně jako muži také…",
        "odpoved": "Ženy"
      }
    }
  },
  {
    "tema": "Dějepis",
    "nazev": "Demokracie 1",
    "otazky": {
      "A": {
        "otazka": "Starověké řecké město považované za kolébku demokracie.",
        "odpoved": "Athény"
      },
      "B": {
        "otazka": "Obyčejný zákon, který není ústavním zákonem.",
        "odpoved": "Běžný zákon"
      },
      "C": {
        "otazka": "Základní část ústavy označená číslem se nazývá…",
        "odpoved": "Článek"
      },
      "D": {
        "otazka": "Vláda lidu, v níž občané rozhodují prostřednictvím zvolených zástupců.",
        "odpoved": "Demokracie"
      },
      "E": {
        "otazka": "Zákonodárný orgán Evropské unie volený občany členských států.",
        "odpoved": "Evropský parlament"
      },
      "F": {
        "otazka": "Skupina poslanců se společným politickým zaměřením v parlamentu.",
        "odpoved": "Frakce"
      },
      "G": {
        "otazka": "Účelové překreslování volebních obvodů ve prospěch jedné strany.",
        "odpoved": "Gerrymandering"
      },
      "H": {
        "otazka": "Způsob rozhodování, při němž lidé vyjadřují souhlas nebo nesouhlas.",
        "odpoved": "Hlasování"
      },
      "CH": {
        "otazka": "Zakládající dokument Organizace spojených národů z roku 1945.",
        "odpoved": "Charta OSN"
      },
      "I": {
        "otazka": "Ochrana poslance před stíháním bez souhlasu sněmovny.",
        "odpoved": "Imunita"
      },
      "J": {
        "otazka": "Pravidla pro jednání sněmovny se nazývají…",
        "odpoved": "Jednací řád"
      },
      "K": {
        "otazka": "Spojení stran, které společně vytvoří vládu.",
        "odpoved": "Koalice"
      },
      "L": {
        "otazka": "Práva, která náleží každému člověku, například právo na život a svobodu.",
        "odpoved": "Lidská práva"
      },
      "M": {
        "otazka": "Oprávnění zvoleného zástupce zastupovat voliče po stanovenou dobu.",
        "odpoved": "Mandát"
      },
      "N": {
        "otazka": "Text nového zákona předložený parlamentu ke schválení.",
        "odpoved": "Návrh zákona"
      },
      "O": {
        "otazka": "Strany v parlamentu, které nejsou ve vládě a kontrolují ji.",
        "odpoved": "Opozice"
      },
      "P": {
        "otazka": "Zákonodárný sbor státu; v Česku se skládá z Poslanecké sněmovny a Senátu.",
        "odpoved": "Parlament"
      },
      "Q": {
        "otazka": "Nejmenší počet členů, který musí být přítomen, aby mohlo hlasování platit.",
        "odpoved": "Quorum"
      },
      "R": {
        "otazka": "Hlasování všech oprávněných občanů o důležité otázce.",
        "odpoved": "Referendum"
      },
      "S": {
        "otazka": "Horní komora Parlamentu České republiky.",
        "odpoved": "Senát"
      },
      "T": {
        "otazka": "Hlasování, při němž nikdo neví, jak kdo volil.",
        "odpoved": "Tajné hlasování"
      },
      "U": {
        "otazka": "Základní zákon České republiky přijatý roku 1992.",
        "odpoved": "Ústava"
      },
      "V": {
        "otazka": "Pravidelný způsob, jakým občané vybírají své zástupce.",
        "odpoved": "Volby"
      },
      "Z": {
        "otazka": "Pravidlo schválené parlamentem, které musí dodržovat všichni.",
        "odpoved": "Zákon"
      },
      "Ž": {
        "otazka": "Návrh Senátu proti prezidentovi, o němž rozhoduje Ústavní soud, je ústavní…",
        "odpoved": "Žaloba"
      }
    }
  },
  {
    "tema": "Dějepis",
    "nazev": "Demokracie 2",
    "otazky": {
      "A": {
        "otazka": "Více než polovina hlasů potřebná k rozhodnutí.",
        "odpoved": "Absolutní většina"
      },
      "B": {
        "otazka": "Město, kde sídlí hlavní orgány Evropské unie.",
        "odpoved": "Brusel"
      },
      "C": {
        "otazka": "Zákaz nebo omezování zveřejňování informací úřady.",
        "odpoved": "Cenzura"
      },
      "D": {
        "otazka": "Rozdělení státní moci na zákonodárnou, výkonnou a soudní.",
        "odpoved": "Dělba moci"
      },
      "E": {
        "otazka": "Výkonný orgán Evropské unie, který navrhuje evropské zákony.",
        "odpoved": "Evropská komise"
      },
      "F": {
        "otazka": "Stát složený z více samosprávných celků, například Německo nebo USA.",
        "odpoved": "Federace"
      },
      "G": {
        "otazka": "Protestní zastavení práce v celé zemi; v Československu proběhla 27. listopadu 1989.",
        "odpoved": "Generální stávka"
      },
      "H": {
        "otazka": "Nejvyšší představitel kraje v České republice.",
        "odpoved": "Hejtman"
      },
      "CH": {
        "otazka": "Prohlášení z roku 1977, v němž disidenti žádali dodržování lidských práv.",
        "odpoved": "Charta 77"
      },
      "I": {
        "otazka": "Podnět občanů k řešení veřejné věci, například petice nebo návrh.",
        "odpoved": "Iniciativa"
      },
      "J": {
        "otazka": "Soustava soudů a právního řádu státu.",
        "odpoved": "Justice"
      },
      "K": {
        "otazka": "Územní celek v Česku spravovaný hejtmanem a zastupitelstvem.",
        "odpoved": "Kraj"
      },
      "L": {
        "otazka": "Dokument zaručující základní práva a svobody občanů v Česku.",
        "odpoved": "Listina základních práv a svobod"
      },
      "M": {
        "otazka": "Správa obce jejími zvolenými zástupci.",
        "odpoved": "Místní samospráva"
      },
      "N": {
        "otazka": "Zásada, že soudci rozhodují bez zásahů vlády a politiků.",
        "odpoved": "Nezávislost soudů"
      },
      "O": {
        "otazka": "Základní jednotka místní samosprávy v Česku.",
        "odpoved": "Obec"
      },
      "P": {
        "otazka": "Předseda vlády České republiky.",
        "odpoved": "Premiér"
      },
      "R": {
        "otazka": "Plán příjmů a výdajů státu na jeden rok schvalovaný sněmovnou.",
        "odpoved": "Rozpočet"
      },
      "S": {
        "otazka": "Nejvyšší představitel obce volený zastupitelstvem.",
        "odpoved": "Starosta"
      },
      "T": {
        "otazka": "Otevřenost úřadů, aby občané viděli, jak rozhodují a utrácejí peníze.",
        "odpoved": "Transparentnost"
      },
      "U": {
        "otazka": "Soud, který hlídá soulad zákonů s ústavou.",
        "odpoved": "Ústavní soud"
      },
      "V": {
        "otazka": "Právo občana zúčastnit se voleb a být volen.",
        "odpoved": "Volební právo"
      },
      "Z": {
        "otazka": "Volený orgán obce nebo kraje.",
        "odpoved": "Zastupitelstvo"
      },
      "Ž": {
        "otazka": "Písemné podněty, které občané podávají úřadům.",
        "odpoved": "Žádosti"
      }
    }
  },
  {
    "tema": "Videohry",
    "nazev": "Videohry obecné 1",
    "otazky": {
      "A": {
        "otazka": "V jaké herní sérii se hráč vžívá do asasínů v různých historických obdobích?",
        "odpoved": "Assassin's Creed"
      },
      "B": {
        "otazka": "Jak se jmenuje hlavní záporák, obří želví král, který unáší princeznu Peach?",
        "odpoved": "Bowser"
      },
      "C": {
        "otazka": "Jak se jmenuje zelený vybuchující nepřítel z Minecraftu?",
        "odpoved": "Creeper"
      },
      "D": {
        "otazka": "Který opičí hrdina od Nintenda sbírá banány?",
        "odpoved": "Donkey Kong"
      },
      "E": {
        "otazka": "Jak se jmenuje finální drak z dimenze End v Minecraftu?",
        "odpoved": "Ender Dragon"
      },
      "F": {
        "otazka": "Která battle royale hra od Epicu je známá stavěním a tanečky?",
        "odpoved": "Fortnite"
      },
      "G": {
        "otazka": "Jak se jmenuje zaklínač z Rivie, hlavní hrdina série Zaklínač?",
        "odpoved": "Geralt z Rivie"
      },
      "H": {
        "otazka": "V jaké střílečkové sérii bojuje Master Chief proti mimozemskému Paktu?",
        "odpoved": "Halo"
      },
      "CH": {
        "otazka": "Jak se jmenuje velký žlutý pták, na kterém se jezdí ve Final Fantasy?",
        "odpoved": "Chocobo"
      },
      "I": {
        "otazka": "Jak se v Among Us říká zrádci mezi posádkou?",
        "odpoved": "Impostor"
      },
      "J": {
        "otazka": "Který růžový pokémon uspává ostatní svým zpěvem?",
        "odpoved": "Jigglypuff"
      },
      "K": {
        "otazka": "Jak se jmenuje spartský válečník ze série God of War?",
        "odpoved": "Kratos"
      },
      "L": {
        "otazka": "Jak se jmenuje archeoložka ze série Tomb Raider?",
        "odpoved": "Lara Croft"
      },
      "M": {
        "otazka": "Který instalatér v červeném je maskotem Nintenda?",
        "odpoved": "Mario"
      },
      "N": {
        "otazka": "Která hybridní konzole Nintenda z roku 2017 se dá hrát u televize i v ruce?",
        "odpoved": "Nintendo Switch"
      },
      "O": {
        "otazka": "Která týmová střílečka od Blizzardu má hrdiny jako Tracer a Reinhardt?",
        "odpoved": "Overwatch"
      },
      "P": {
        "otazka": "Který žlutý elektrický pokémon je maskotem celé série?",
        "odpoved": "Pikachu"
      },
      "R": {
        "otazka": "Který červený materiál v Minecraftu slouží ke stavbě obvodů a mechanismů?",
        "odpoved": "Redstone"
      },
      "S": {
        "otazka": "Který modrý ježek od Segy běhá nadzvukovou rychlostí?",
        "odpoved": "Sonic"
      },
      "T": {
        "otazka": "Ve které legendární hře skládáte padající kostky do řad?",
        "odpoved": "Tetris"
      },
      "U": {
        "otazka": "Jak se jmenuje herní engine od Epic Games, na kterém běží třeba Fortnite?",
        "odpoved": "Unreal Engine"
      },
      "V": {
        "otazka": "Jak se jmenuje usměvavý maskot série Fallout?",
        "odpoved": "Vault Boy"
      },
      "W": {
        "otazka": "Která konzole Nintenda z roku 2006 proslula pohybovými ovladači?",
        "odpoved": "Wii"
      },
      "X": {
        "otazka": "Jak se jmenuje herní konzole od Microsoftu?",
        "odpoved": "Xbox"
      },
      "Y": {
        "otazka": "Který zelený dinosaurus pomáhá Mariovi a polyká nepřátele?",
        "odpoved": "Yoshi"
      },
      "Z": {
        "otazka": "Jak se jmenuje princezna z království Hyrule?",
        "odpoved": "Zelda"
      },
      "Ž": {
        "otazka": "Jak se česky říká čtveřici mutantních hrdinů Leonarda, Michelangela, Donatella a Raphaela?",
        "odpoved": "Želvy ninja"
      }
    }
  },
  {
    "tema": "Videohry",
    "nazev": "Videohry obecné 2",
    "otazky": {
      "A": {
        "otazka": "Jak se jmenuje lovkyně z postapokalyptické série Horizon?",
        "odpoved": "Aloy"
      },
      "B": {
        "otazka": "Jak se říká žánru, kde na zmenšující se mapě přežije jen jeden hráč či tým?",
        "odpoved": "Battle royale"
      },
      "C": {
        "otazka": "Který vačnatec v džínách točí se jako tornádo a sbírá jablka wumpa?",
        "odpoved": "Crash Bandicoot"
      },
      "D": {
        "otazka": "Která akční RPG série od Blizzardu se točí kolem pekelných sil?",
        "odpoved": "Diablo"
      },
      "E": {
        "otazka": "Jak se jmenuje dívka, kterou v The Last of Us doprovází Joel?",
        "odpoved": "Ellie"
      },
      "F": {
        "otazka": "V jaké postapokalyptické sérii se vylézá z krytů Vault?",
        "odpoved": "Fallout"
      },
      "G": {
        "otazka": "Která kapesní konzole Nintenda z roku 1989 proslavila Tetris a Pokémony?",
        "odpoved": "Game Boy"
      },
      "H": {
        "otazka": "V jaké střílečce od Valve hraje vědec Gordon Freeman?",
        "odpoved": "Half-Life"
      },
      "CH": {
        "otazka": "Jak se říká tajnému kódu, kterým si hráč ve hře pomáhá?",
        "odpoved": "Cheat"
      },
      "I": {
        "otazka": "Jak se říká nezávisle vyvíjené hře od malého týmu?",
        "odpoved": "Indie hra"
      },
      "J": {
        "otazka": "Jak se jmenuje pašerák, který v The Last of Us chrání Ellie?",
        "odpoved": "Joel"
      },
      "K": {
        "otazka": "Která růžová koule od Nintenda vdechuje nepřátele a kopíruje jejich schopnosti?",
        "odpoved": "Kirby"
      },
      "L": {
        "otazka": "Jak se jmenuje hrdina v zeleném ze série The Legend of Zelda?",
        "odpoved": "Link"
      },
      "M": {
        "otazka": "Která kostičková sandboxová hra od Mojangu je nejprodávanější hrou světa?",
        "odpoved": "Minecraft"
      },
      "N": {
        "otazka": "Jak se jmenuje ohnivá dimenze v Minecraftu plná lávy?",
        "odpoved": "Nether"
      },
      "O": {
        "otazka": "Jaký podtitul má hra Super Mario pro Switch z roku 2017, kde Mario cestuje po královstvích?",
        "odpoved": "Odyssey (Super Mario Odyssey)"
      },
      "P": {
        "otazka": "Jak se jmenuje herní konzole od Sony?",
        "odpoved": "PlayStation"
      },
      "Q": {
        "otazka": "Která rychlá střílečka od id Software z roku 1996 proslavila hraní přes internet?",
        "odpoved": "Quake"
      },
      "R": {
        "otazka": "Který hrdina od Ubisoftu nemá ruce ani nohy spojené s tělem?",
        "odpoved": "Rayman"
      },
      "S": {
        "otazka": "Jak se jmenuje lovkyně odměn v brnění ze série Metroid?",
        "odpoved": "Samus Aran"
      },
      "T": {
        "otazka": "Jak se říká lišce se dvěma ocasy, kamarádovi Sonica?",
        "odpoved": "Tails"
      },
      "U": {
        "otazka": "Který francouzský vydavatel stojí za sériemi Assassin's Creed a Far Cry?",
        "odpoved": "Ubisoft"
      },
      "V": {
        "otazka": "Které studio vytvořilo Half-Life, Portal a platformu Steam?",
        "odpoved": "Valve"
      },
      "W": {
        "otazka": "Jak se anglicky jmenuje herní série Zaklínač?",
        "odpoved": "Witcher (The Witcher)"
      },
      "Y": {
        "otazka": "Která japonská série od Segy se odehrává v podsvětí a dnes nese název Like a Dragon?",
        "odpoved": "Yakuza"
      },
      "Z": {
        "otazka": "Jak se jmenuje hmyzí rasa ze StarCraftu, která zaplavuje nepřátele počtem?",
        "odpoved": "Zergové"
      }
    }
  },
  {
    "tema": "Videohry",
    "nazev": "Videohry klasiky",
    "otazky": {
      "A": {
        "otazka": "Která arkádová hra od Atari z roku 1979 vás nechává střílet vesmírné kameny?",
        "odpoved": "Asteroids"
      },
      "B": {
        "otazka": "Který hrdina pokládá bomby a ničí jimi zdi i protivníky?",
        "odpoved": "Bomberman"
      },
      "C": {
        "otazka": "Která akční hra od Konami proslula dvojicí vojáků a kódem na 30 životů?",
        "odpoved": "Contra"
      },
      "D": {
        "otazka": "Která střílečka od id Software z roku 1993 rozpoutala mánii FPS her?",
        "odpoved": "Doom"
      },
      "E": {
        "otazka": "Která žížala v obleku bojuje ve stejnojmenné plošinovce z roku 1994?",
        "odpoved": "Earthworm Jim"
      },
      "F": {
        "otazka": "Ve které arkádě převádíte žábu přes silnici a řeku?",
        "odpoved": "Frogger"
      },
      "G": {
        "otazka": "Která střílečka pro Nintendo 64 z roku 1997 se odehrává ve světě Jamese Bonda?",
        "odpoved": "GoldenEye 007"
      },
      "H": {
        "otazka": "Která fantasy střílečka z roku 1994 běží na enginu Doomu a má kouzelné zbraně?",
        "odpoved": "Heretic"
      },
      "CH": {
        "otazka": "Které japonské RPG z roku 1995 se točí kolem cestování časem?",
        "odpoved": "Chrono Trigger"
      },
      "I": {
        "otazka": "Která hra z roku 2001 vypráví o chlapci s rohy, který pomáhá dívce Yordě?",
        "odpoved": "Ico"
      },
      "J": {
        "otazka": "Který zelený králík od Epicu běhá s velkou zbraní v plošinovkách 90. let?",
        "odpoved": "Jazz Jackrabbit"
      },
      "K": {
        "otazka": "Která adventurní série od Sierry začala v roce 1984 králem Grahamem?",
        "odpoved": "King's Quest"
      },
      "L": {
        "otazka": "Ve které hře zachraňujete malé tvory tím, že jim přidělujete povolání?",
        "odpoved": "Lemmings"
      },
      "M": {
        "otazka": "Která bojovka proslula brutálními zakončeními zvanými Fatality?",
        "odpoved": "Mortal Kombat"
      },
      "N": {
        "otazka": "Jaká zkratka označuje konzoli Nintendo Entertainment System?",
        "odpoved": "NES"
      },
      "O": {
        "otazka": "Která závodní arkádová hra od Segy z roku 1986 se jezdí v červeném kabrioletu?",
        "odpoved": "OutRun"
      },
      "P": {
        "otazka": "Který žlutý kulatý hrdina pojídá tečky a utíká duchům?",
        "odpoved": "Pac-Man"
      },
      "Q": {
        "otazka": "Která postavička skáče po kostkách a mění jejich barvu?",
        "odpoved": "Q*bert"
      },
      "R": {
        "otazka": "Která hororová série od Capcomu z roku 1996 začala ve vile plné zombíků?",
        "odpoved": "Resident Evil"
      },
      "S": {
        "otazka": "Která bojovka z roku 1991 proslavila Ryua, Kena a Hadouken?",
        "odpoved": "Street Fighter II"
      },
      "T": {
        "otazka": "Která dobrodružná hra z roku 1996 představila Laru Croft?",
        "odpoved": "Tomb Raider"
      },
      "U": {
        "otazka": "Která RPG série od Lorda Britishe se odehrává v zemi Britannia?",
        "odpoved": "Ultima"
      },
      "V": {
        "otazka": "Která průkopnická 3D bojovka od Segy vyšla v roce 1993?",
        "odpoved": "Virtua Fighter"
      },
      "W": {
        "otazka": "Která střílečka z roku 1992 vás posílá na hrad plný nacistů?",
        "odpoved": "Wolfenstein 3D"
      },
      "X": {
        "otazka": "Která tahová strategie z roku 1994 vás nechává bránit Zemi před mimozemšťany?",
        "odpoved": "X-COM"
      },
      "Z": {
        "otazka": "Která textová adventura z roku 1980 proslavila větu o gruech ve tmě?",
        "odpoved": "Zork"
      }
    }
  },
  {
    "tema": "Videohry",
    "nazev": "Videohry nové a známé",
    "otazky": {
      "A": {
        "otazka": "Která plošinovka pro PlayStation 5 z roku 2024 má malého robůtka Astro?",
        "odpoved": "Astro Bot"
      },
      "B": {
        "otazka": "Která akční hra z roku 2024 vypráví příběh opičího krále podle čínské legendy?",
        "odpoved": "Black Myth: Wukong"
      },
      "C": {
        "otazka": "Která hra od CD Projektu se odehrává ve futuristickém Night City?",
        "odpoved": "Cyberpunk 2077"
      },
      "D": {
        "otazka": "Který čtvrtý díl temné RPG série od Blizzardu vyšel v roce 2023?",
        "odpoved": "Diablo IV"
      },
      "E": {
        "otazka": "Která hra od FromSoftware z roku 2022 se odehrává v Mezikraji?",
        "odpoved": "Elden Ring"
      },
      "F": {
        "otazka": "Které závody v otevřeném Mexiku vyšly v roce 2021 jako pátý díl série Horizon?",
        "odpoved": "Forza Horizon 5"
      },
      "G": {
        "otazka": "Která samurajská hra se odehrává na ostrově Cušima při mongolské invazi?",
        "odpoved": "Ghost of Tsushima"
      },
      "H": {
        "otazka": "Která hra vás nechá studovat v Bradavicích v 19. století?",
        "odpoved": "Hogwarts Legacy"
      },
      "CH": {
        "otazka": "Která středověká hra staví proti sobě velké týmy rytířů v bitvách o hrady?",
        "odpoved": "Chivalry 2"
      },
      "I": {
        "otazka": "Která dobrodružná hra z roku 2024 vás vžije do archeologa s bičem a kloboukem?",
        "odpoved": "Indiana Jones and the Great Circle"
      },
      "J": {
        "otazka": "Jak se jmenuje pokračování příběhu Cala Kestise ze světa Star Wars z roku 2023?",
        "odpoved": "Jedi Survivor (Star Wars Jedi: Survivor)"
      },
      "K": {
        "otazka": "Které české RPG z roku 2025 pokračuje příběhem Jindřicha ze Skalice?",
        "odpoved": "Kingdom Come: Deliverance II"
      },
      "L": {
        "otazka": "Která soulslike hra z roku 2023 převypravuje příběh Pinocchia?",
        "odpoved": "Lies of P"
      },
      "M": {
        "otazka": "Která hra z roku 2023 spojuje Petera Parkera a Milese Moralese v New Yorku?",
        "odpoved": "Marvel's Spider-Man 2"
      },
      "N": {
        "otazka": "Která konzole Nintenda vyšla v roce 2025 jako nástupce Switche?",
        "odpoved": "Nintendo Switch 2"
      },
      "O": {
        "otazka": "Která vesmírná hra vás nechá opakovaně prožívat 22minutovou časovou smyčku?",
        "odpoved": "Outer Wilds"
      },
      "P": {
        "otazka": "Která hra z roku 2024 kombinuje chytání roztomilých tvorů se stavěním základny?",
        "odpoved": "Palworld"
      },
      "R": {
        "otazka": "Který western od Rockstaru vypráví příběh Arthura Morgana?",
        "odpoved": "Red Dead Redemption 2"
      },
      "S": {
        "otazka": "Která vesmírná RPG od Bethesdy z roku 2023 vás posílá mezi hvězdy?",
        "odpoved": "Starfield"
      },
      "T": {
        "otazka": "Jak se jmenuje pokračování Breath of the Wild z roku 2023 s ostrovy na obloze?",
        "odpoved": "Tears of the Kingdom"
      },
      "U": {
        "otazka": "Která sbírka z roku 2024 obsahuje 50 her jako z fiktivní retro konzole?",
        "odpoved": "UFO 50"
      },
      "V": {
        "otazka": "Která taktická střílečka od Riotu z roku 2020 staví týmy agentů proti sobě?",
        "odpoved": "Valorant"
      },
      "W": {
        "otazka": "Která hra z roku 2024 vás vžije do vesmírného mariňáka Tita?",
        "odpoved": "Warhammer 40,000: Space Marine 2"
      },
      "X": {
        "otazka": "Která výkonnější konzole Microsoftu vyšla v roce 2020?",
        "odpoved": "Xbox Series X"
      },
      "Y": {
        "otazka": "Které RPG z roku 2020 přesunulo sérii Yakuza na tahové souboje s Ičibanem?",
        "odpoved": "Yakuza: Like a Dragon"
      },
      "Z": {
        "otazka": "Která akční hra od HoYoverse z roku 2024 se odehrává v Novém Eridu?",
        "odpoved": "Zenless Zone Zero"
      }
    }
  },
  {
    "tema": "Videohry",
    "nazev": "Hádání her podle obrázku 1",
    "otazky": {
      "A": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: posádka na vesmírné lodi hledá zrádce",
        "odpoved": "Among Us",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/945360/header.jpg"
      },
      "B": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: velké RPG podle Dungeons & Dragons",
        "odpoved": "Baldur's Gate 3",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/header.jpg"
      },
      "C": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: plošinovka o výstupu na horu",
        "odpoved": "Celeste",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/504230/header.jpg"
      },
      "D": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: roguelike akce s bezhlavým hrdinou",
        "odpoved": "Dead Cells",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/588650/header.jpg"
      },
      "E": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: temný otevřený svět od FromSoftware",
        "odpoved": "Elden Ring",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg"
      },
      "F": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: barevné překážkové dráhy pro desítky hráčů",
        "odpoved": "Fall Guys",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/1097150/header.jpg"
      },
      "G": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: otevřené město Los Santos",
        "odpoved": "Grand Theft Auto V",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg"
      },
      "H": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: hmyzí království Hallownest",
        "odpoved": "Hollow Knight",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/367520/header.jpg"
      },
      "I": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: kooperativní hra pro dva o manželích v panenkách",
        "odpoved": "It Takes Two",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/1426210/header.jpg"
      },
      "K": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: české středověké RPG o Jindřichovi",
        "odpoved": "Kingdom Come: Deliverance",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/379430/header.jpg"
      },
      "L": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: sbírání šrotu na opuštěných měsících",
        "odpoved": "Lethal Company",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/1966720/header.jpg"
      },
      "M": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: létání po celé planetě Zemi",
        "odpoved": "Microsoft Flight Simulator",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/1250410/header.jpg"
      },
      "N": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: průzkum nekonečného vesmíru",
        "odpoved": "No Man's Sky",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/275850/header.jpg"
      },
      "O": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: dojemná plošinovka o lesním duchu",
        "odpoved": "Ori and the Blind Forest",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/387290/header.jpg"
      },
      "P": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: hádanky s portálovou pistolí",
        "odpoved": "Portal",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/400/header.jpg"
      },
      "Q": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: rychlá temná střílečka z roku 1996",
        "odpoved": "Quake",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/2310/header.jpg"
      },
      "R": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: fotbal s auty s raketovým pohonem",
        "odpoved": "Rocket League",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/252950/header.jpg"
      },
      "S": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: farmaření a život v malém městě",
        "odpoved": "Stardew Valley",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/413150/header.jpg"
      },
      "T": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: 2D kopání, stavění a boje s bossy",
        "odpoved": "Terraria",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/105600/header.jpg"
      },
      "U": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: RPG, kde nemusíte nikoho zabít",
        "odpoved": "Undertale",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/391540/header.jpg"
      },
      "V": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: vikingské přežití a stavění",
        "odpoved": "Valheim",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/892970/header.jpg"
      },
      "W": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: vesmírní ninjové v biomechanických brněních",
        "odpoved": "Warframe",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/230410/header.jpg"
      },
      "X": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: tahová obrana Země před mimozemšťany",
        "odpoved": "XCOM 2",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/268500/header.jpg"
      },
      "Y": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: japonské podsvětí osmdesátých let",
        "odpoved": "Yakuza 0",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/638970/header.jpg"
      }
    }
  },
  {
    "tema": "Videohry",
    "nazev": "Hádání her podle obrázku 2",
    "otazky": {
      "A": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: battle royale s legendami od Respawnu",
        "odpoved": "Apex Legends",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/1172470/header.jpg"
      },
      "B": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: opičí král z čínské legendy",
        "odpoved": "Black Myth: Wukong",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/2358720/header.jpg"
      },
      "C": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: taktická střílečka teroristé proti zásahové jednotce",
        "odpoved": "Counter-Strike 2",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/730/header.jpg"
      },
      "D": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: MOBA bitvy pěti proti pěti",
        "odpoved": "Dota 2",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/570/header.jpg"
      },
      "E": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: řízení kamionu po Evropě",
        "odpoved": "Euro Truck Simulator 2",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/227300/header.jpg"
      },
      "F": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: stavba obří automatizované továrny",
        "odpoved": "Factorio",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/427520/header.jpg"
      },
      "G": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: pískoviště na fyzikální hrátky",
        "odpoved": "Garry's Mod",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/4000/header.jpg"
      },
      "H": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: útěk z podsvětí jako princ Zagreus",
        "odpoved": "Hades",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/1145360/header.jpg"
      },
      "I": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: bojovka s hrdiny DC Comics",
        "odpoved": "Injustice 2",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/627270/header.jpg"
      },
      "J": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: ničení a létání s padákem a hákem",
        "odpoved": "Just Cause 3",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/225540/header.jpg"
      },
      "K": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: stavba raket pro malé zelené Kerbaly",
        "odpoved": "Kerbal Space Program",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/220200/header.jpg"
      },
      "L": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: kooperativní boj proti hordám zombíků",
        "odpoved": "Left 4 Dead 2",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/550/header.jpg"
      },
      "M": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: česká gangsterka z města Lost Heaven",
        "odpoved": "Mafia: Definitive Edition",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/1030840/header.jpg"
      },
      "N": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: noční pouliční závody a policie",
        "odpoved": "Need for Speed Heat",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/1222680/header.jpg"
      },
      "O": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: týmová střílečka s hrdiny od Blizzardu",
        "odpoved": "Overwatch 2",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/2357570/header.jpg"
      },
      "P": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: chytání tvorů a stavění základny",
        "odpoved": "Palworld",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/1623730/header.jpg"
      },
      "R": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: westernový příběh Arthura Morgana",
        "odpoved": "Red Dead Redemption 2",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg"
      },
      "S": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: stavba továrny na cizí planetě z pohledu první osoby",
        "odpoved": "Satisfactory",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/526870/header.jpg"
      },
      "T": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: týmová střílečka s devíti třídami",
        "odpoved": "Team Fortress 2",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/440/header.jpg"
      },
      "U": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: dobrodružství Nathana Drakea",
        "odpoved": "Uncharted: Legacy of Thieves Collection",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/1659420/header.jpg"
      },
      "V": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: přežívání vln monster s automatickými zbraněmi",
        "odpoved": "Vampire Survivors",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/1794680/header.jpg"
      },
      "W": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: bitvy tanků, letadel a lodí",
        "odpoved": "War Thunder",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/236390/header.jpg"
      },
      "X": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: tahová obrana Země, první díl obnovené série",
        "odpoved": "XCOM: Enemy Unknown",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/200510/header.jpg"
      },
      "Y": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: remake prvního dílu o Kirjuovi",
        "odpoved": "Yakuza Kiwami",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/834530/header.jpg"
      },
      "CH": {
        "otazka": "Jaká známá hra je na obrázku? Nápověda: středověké bitvy rytířů",
        "odpoved": "Chivalry 2",
        "obrazek": "https://cdn.cloudflare.steamstatic.com/steam/apps/1824220/header.jpg"
      }
    }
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
