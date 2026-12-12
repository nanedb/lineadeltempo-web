"use strict";
(() => {
  // src/dati.ts
  var CATEGORIE = {
    natura: { nome: "Natura e cosmo", colore: "#9a8657" },
    storia: { nome: "Storia", colore: "#8b6b58" },
    scienza: { nome: "Scienza", colore: "#557785" },
    arte: { nome: "Arte", colore: "#a06f78" },
    musica: { nome: "Musica", colore: "#77729f" },
    letteratura: { nome: "Letteratura", colore: "#6a8763" },
    cinema: { nome: "Cinema", colore: "#b0805a" },
    personaggi: { nome: "Personaggi", colore: "#6c7c93" }
  };
  var ac = (n) => 1 - n;
  var fa = (n) => 2e3 - n;
  var EVENTI = [
    // ---------------- Cosmo e Terra ----------------
    {
      id: "terra",
      titolo: "Formazione della Terra",
      inizio: { a: fa(454e7) },
      circa: true,
      categoria: "natura",
      importanza: 1,
      testo: "La Terra si aggrega dal disco di gas e polveri che circonda il giovane Sole. Poco dopo, un impatto gigantesco d\xE0 origine alla [[luna|Luna]].",
      wiki: "Storia_della_Terra"
    },
    {
      id: "luna",
      titolo: "Formazione della Luna",
      inizio: { a: fa(45e8) },
      circa: true,
      categoria: "natura",
      importanza: 3,
      testo: "Secondo l'ipotesi pi\xF9 accreditata, la Luna nasce dai detriti dell'impatto tra la giovane Terra e un corpo grande come Marte, chiamato Theia.",
      wiki: "Luna"
    },
    {
      id: "vita",
      titolo: "Prime tracce di vita",
      inizio: { a: fa(37e8) },
      circa: true,
      categoria: "natura",
      importanza: 2,
      testo: "Le pi\xF9 antiche tracce probabili di vita microbica si trovano in rocce della Groenlandia. Le stromatoliti diventano comuni nei mari primordiali.",
      wiki: "Origine_della_vita"
    },
    {
      id: "ossidazione",
      titolo: "Grande ossidazione",
      inizio: { a: fa(24e8) },
      circa: true,
      categoria: "natura",
      importanza: 2,
      testo: "I cianobatteri, con la fotosintesi, riempiono di ossigeno l'atmosfera. \xC8 la premessa per gli [[eucarioti]] e, molto pi\xF9 tardi, per l'[[cambriano|esplosione cambriana]].",
      wiki: "Grande_ossidazione"
    },
    {
      id: "eucarioti",
      titolo: "Primi eucarioti",
      inizio: { a: fa(2e9) },
      circa: true,
      categoria: "natura",
      importanza: 3,
      testo: "Compaiono le cellule con nucleo, antenate di piante, funghi e animali.",
      wiki: "Eucarioti"
    },
    {
      id: "cambriano",
      titolo: "Esplosione cambriana",
      inizio: { a: fa(5388e5) },
      fine: { a: fa(515e6) },
      circa: true,
      categoria: "natura",
      importanza: 2,
      testo: "In pochi milioni di anni compaiono quasi tutti i grandi gruppi di animali attuali.",
      wiki: "Esplosione_cambriana"
    },
    {
      id: "piante",
      titolo: "Prime piante terrestri",
      inizio: { a: fa(47e7) },
      circa: true,
      categoria: "natura",
      importanza: 3,
      testo: "Piccole piante simili ai muschi colonizzano le terre emerse.",
      wiki: "Embryophyta"
    },
    {
      id: "permiano",
      titolo: "Estinzione di massa del Permiano",
      inizio: { a: fa(2519e5) },
      circa: true,
      categoria: "natura",
      importanza: 2,
      testo: "La pi\xF9 grave estinzione della storia della Terra: scompare circa il 90% delle specie marine. Apre la strada al [[mesozoico|Mesozoico]].",
      wiki: "Estinzione_di_massa_del_Permiano-Triassico"
    },
    {
      id: "mesozoico",
      titolo: "Era mesozoica, l'et\xE0 dei dinosauri",
      inizio: { a: fa(2519e5) },
      fine: { a: fa(66e6) },
      categoria: "natura",
      importanza: 1,
      testo: "Triassico, Giurassico e Cretaceo: dominano i dinosauri, compaiono i mammiferi e gli uccelli. Termina con l'[[kpg|estinzione del Cretaceo]].",
      wiki: "Mesozoico"
    },
    {
      id: "pangea",
      titolo: "La Pangea comincia a frammentarsi",
      inizio: { a: fa(175e6) },
      circa: true,
      categoria: "natura",
      importanza: 3,
      testo: "Il supercontinente si divide: nasce l'Atlantico e i continenti iniziano il viaggio verso le posizioni attuali.",
      wiki: "Pangea"
    },
    {
      id: "kpg",
      titolo: "Estinzione del Cretaceo",
      inizio: { a: fa(66e6) },
      categoria: "natura",
      importanza: 1,
      testo: "Un asteroide colpisce lo Yucat\xE1n, nel cratere di Chicxulub. Scompaiono i dinosauri non aviani e si apre l'era dei mammiferi.",
      wiki: "Estinzione_di_massa_del_Cretaceo-Paleocene",
      luogo: [21.4, -89.5]
    },
    {
      id: "primati",
      titolo: "Primi primati",
      inizio: { a: fa(55e6) },
      circa: true,
      categoria: "natura",
      importanza: 3,
      testo: "Piccoli mammiferi arboricoli, antenati di scimmie e uomini.",
      wiki: "Primates"
    },
    {
      id: "sapiens",
      titolo: "Homo sapiens",
      inizio: { a: fa(3e5) },
      circa: true,
      categoria: "natura",
      importanza: 1,
      testo: "I pi\xF9 antichi resti attribuiti alla nostra specie vengono da Jebel Irhoud, in Marocco. Decine di migliaia di anni dopo, i sapiens dipingeranno le grotte di [[chauvet|Chauvet]] e [[lascaux|Lascaux]].",
      wiki: "Homo_sapiens",
      luogo: [31.855, -8.872]
    },
    {
      id: "chauvet",
      titolo: "Pitture della grotta Chauvet",
      inizio: { a: fa(36e3) },
      circa: true,
      categoria: "arte",
      importanza: 2,
      testo: "Cavalli, leoni e rinoceronti dipinti con straordinaria maestria: tra le pi\xF9 antiche opere d'arte figurativa conosciute.",
      wiki: "Grotta_Chauvet",
      luogo: [44.388, 4.416]
    },
    {
      id: "glaciale",
      titolo: "Ultimo massimo glaciale",
      inizio: { a: fa(2e4) },
      circa: true,
      categoria: "natura",
      importanza: 3,
      testo: "I ghiacci coprono gran parte del Nord Europa e dell'America settentrionale; il livello del mare \xE8 di circa 120 metri pi\xF9 basso.",
      wiki: "Ultimo_massimo_glaciale"
    },
    {
      id: "lascaux",
      titolo: "Pitture di Lascaux",
      inizio: { a: fa(17e3) },
      circa: true,
      categoria: "arte",
      importanza: 3,
      testo: 'La "Cappella Sistina della preistoria", nella Dordogna.',
      wiki: "Grotta_di_Lascaux",
      luogo: [45.054, 1.169]
    },
    // ---------------- Antichità ----------------
    {
      id: "gobekli",
      titolo: "G\xF6bekli Tepe",
      inizio: { a: ac(9500) },
      circa: true,
      categoria: "storia",
      importanza: 3,
      testo: "Il pi\xF9 antico complesso monumentale conosciuto, costruito da cacciatori-raccoglitori prima dell'[[agricoltura]].",
      wiki: "G\xF6bekli_Tepe",
      luogo: [37.223, 38.922]
    },
    {
      id: "agricoltura",
      titolo: "Nascita dell'agricoltura",
      inizio: { a: ac(9e3) },
      circa: true,
      categoria: "storia",
      importanza: 1,
      testo: "Nella Mezzaluna fertile si coltivano i primi cereali e si addomesticano gli animali: comincia il Neolitico.",
      wiki: "Rivoluzione_neolitica"
    },
    {
      id: "scrittura",
      titolo: "Nasce la scrittura cuneiforme",
      inizio: { a: ac(3200) },
      circa: true,
      categoria: "letteratura",
      importanza: 1,
      testo: "A Uruk, in Mesopotamia, i segni incisi sull'argilla servono prima alla contabilit\xE0, poi alle leggi come il [[hammurabi|Codice di Hammurabi]] e ai poemi.",
      wiki: "Cuneiforme",
      luogo: [31.322, 45.636]
    },
    {
      id: "stonehenge",
      titolo: "Stonehenge",
      inizio: { a: ac(2500) },
      circa: true,
      categoria: "arte",
      importanza: 3,
      testo: "Vengono innalzati i grandi blocchi di arenaria (sarsen).",
      wiki: "Stonehenge",
      luogo: [51.1789, -1.8262]
    },
    {
      id: "cheope",
      titolo: "Piramide di Cheope",
      inizio: { a: ac(2560) },
      circa: true,
      categoria: "arte",
      importanza: 2,
      testo: "La pi\xF9 grande delle piramidi di Giza, unica superstite delle sette meraviglie del mondo antico.",
      wiki: "Piramide_di_Cheope",
      immagine: "Kheops-Pyramid.jpg",
      luogo: [29.9792, 31.1342]
    },
    {
      id: "hammurabi",
      titolo: "Codice di Hammurabi",
      inizio: { a: ac(1754) },
      circa: true,
      categoria: "storia",
      importanza: 3,
      testo: "Una delle pi\xF9 antiche raccolte di leggi scritte, in [[scrittura|cuneiforme]] su una stele di basalto.",
      wiki: "Codice_di_Hammurabi"
    },
    {
      id: "olimpiadi",
      titolo: "Prime Olimpiadi",
      inizio: { a: ac(776) },
      categoria: "storia",
      importanza: 3,
      testo: "Data tradizionale dei primi giochi a Olimpia, usata dai Greci per contare gli anni.",
      wiki: "Giochi_olimpici_antichi",
      luogo: [37.638, 21.63]
    },
    {
      id: "omero",
      titolo: "Iliade e Odissea",
      inizio: { a: ac(750) },
      circa: true,
      categoria: "letteratura",
      importanza: 2,
      testo: "I poemi attribuiti a Omero vengono fissati per iscritto.",
      wiki: "Iliade"
    },
    {
      id: "roma",
      titolo: "Fondazione di Roma",
      inizio: { a: ac(753), m: 4, g: 21 },
      categoria: "storia",
      importanza: 1,
      testo: "Secondo la tradizione Romolo fonda la citt\xE0 sul Palatino. Seguiranno la monarchia, la [[repubblica|Repubblica]] e l'[[impero|Impero]].",
      wiki: "Fondazione_di_Roma",
      luogo: [41.8892, 12.4875]
    },
    {
      id: "repubblica",
      titolo: "Repubblica romana",
      inizio: { a: ac(509) },
      fine: { a: ac(27) },
      categoria: "storia",
      importanza: 2,
      testo: "Dalla cacciata di Tarquinio il Superbo al principato di [[augusto|Augusto]].",
      wiki: "Repubblica_romana"
    },
    {
      id: "pitagora",
      titolo: "Pitagora",
      inizio: { a: ac(570) },
      fine: { a: ac(495) },
      circa: true,
      categoria: "personaggi",
      importanza: 3,
      testo: "Filosofo e matematico di Samo, fondatore di una scuola a Crotone.",
      wiki: "Pitagora"
    },
    {
      id: "partenone",
      titolo: "Partenone",
      inizio: { a: ac(447) },
      fine: { a: ac(432) },
      categoria: "arte",
      importanza: 3,
      testo: "Il tempio di Atena sull'Acropoli, voluto da Pericle, con le sculture di Fidia.",
      wiki: "Partenone",
      luogo: [37.9715, 23.7267]
    },
    {
      id: "socrate",
      titolo: "Socrate",
      inizio: { a: ac(470) },
      fine: { a: ac(399) },
      circa: true,
      categoria: "personaggi",
      importanza: 2,
      testo: "Non scrisse nulla: lo conosciamo soprattutto dai dialoghi di [[platone|Platone]].",
      wiki: "Socrate"
    },
    {
      id: "platone",
      titolo: "Platone",
      inizio: { a: ac(427) },
      fine: { a: ac(347) },
      categoria: "personaggi",
      importanza: 2,
      testo: "Allievo di [[socrate|Socrate]] e maestro di [[aristotele|Aristotele]], fonda l'Accademia di Atene.",
      wiki: "Platone"
    },
    {
      id: "aristotele",
      titolo: "Aristotele",
      inizio: { a: ac(384) },
      fine: { a: ac(322) },
      categoria: "personaggi",
      importanza: 2,
      testo: "Filosofo e naturalista, precettore di [[alessandro|Alessandro Magno]].",
      wiki: "Aristotele"
    },
    {
      id: "alessandro",
      titolo: "Alessandro Magno",
      inizio: { a: ac(356) },
      fine: { a: ac(323) },
      categoria: "personaggi",
      importanza: 2,
      testo: "Re di Macedonia, conquista l'impero persiano fino all'India.",
      wiki: "Alessandro_Magno"
    },
    {
      id: "euclide",
      titolo: "Gli Elementi di Euclide",
      inizio: { a: ac(300) },
      circa: true,
      categoria: "scienza",
      importanza: 2,
      testo: "Il trattato di geometria pi\xF9 influente della storia, scritto ad Alessandria d'Egitto.",
      wiki: "Elementi_(Euclide)"
    },
    {
      id: "archimede",
      titolo: "Archimede",
      inizio: { a: ac(287) },
      fine: { a: ac(212) },
      categoria: "personaggi",
      importanza: 3,
      testo: "Matematico e inventore di Siracusa, ucciso durante il sacco della citt\xE0 da parte dei Romani.",
      wiki: "Archimede",
      luogo: [37.075, 15.286]
    },
    {
      id: "eratostene",
      titolo: "Eratostene misura la Terra",
      inizio: { a: ac(240) },
      circa: true,
      categoria: "scienza",
      importanza: 3,
      testo: "Confrontando le ombre ad Alessandria e Siene stima la circonferenza terrestre con sorprendente precisione.",
      wiki: "Eratostene"
    },
    {
      id: "cesare",
      titolo: "Idi di marzo: assassinio di Cesare",
      inizio: { a: ac(44), m: 3, g: 15 },
      categoria: "storia",
      importanza: 2,
      testo: "Giulio Cesare viene ucciso in Senato. La guerra civile che segue porter\xE0 al potere [[augusto|Ottaviano]].",
      wiki: "Assassinio_di_Gaio_Giulio_Cesare"
    },
    {
      id: "augusto",
      titolo: "Augusto",
      inizio: { a: ac(63), m: 9, g: 23 },
      fine: { a: 14, m: 8, g: 19 },
      categoria: "personaggi",
      importanza: 3,
      testo: "Primo imperatore di Roma.",
      wiki: "Augusto"
    },
    {
      id: "impero",
      titolo: "Impero romano d'Occidente",
      inizio: { a: ac(27) },
      fine: { a: 476 },
      categoria: "storia",
      importanza: 1,
      testo: "Da [[augusto|Augusto]] a Romolo Augustolo. La [[caduta-roma|deposizione dell'ultimo imperatore]] segna convenzionalmente l'inizio del [[medioevo|Medioevo]].",
      wiki: "Impero_romano"
    },
    {
      id: "vesuvio",
      titolo: "Eruzione del Vesuvio",
      inizio: { a: 79 },
      categoria: "natura",
      importanza: 3,
      testo: "Pompei, Ercolano e Stabia vengono sepolte. Plinio il Vecchio muore cercando di soccorrere gli abitanti.",
      wiki: "Eruzione_del_Vesuvio_del_79",
      luogo: [40.7489, 14.4848]
    },
    {
      id: "tolomeo",
      titolo: "L'Almagesto di Tolomeo",
      inizio: { a: 150 },
      circa: true,
      categoria: "scienza",
      importanza: 3,
      testo: "Il sistema geocentrico che rester\xE0 il riferimento dell'astronomia fino a [[copernico|Copernico]].",
      wiki: "Almagesto"
    },
    // ---------------- Medioevo ----------------
    {
      id: "caduta-roma",
      titolo: "Fine dell'Impero d'Occidente",
      inizio: { a: 476, m: 9, g: 4 },
      categoria: "storia",
      importanza: 2,
      testo: "Odoacre depone Romolo Augustolo.",
      wiki: "Caduta_dell'Impero_romano_d'Occidente"
    },
    {
      id: "medioevo",
      titolo: "Medioevo",
      inizio: { a: 476 },
      fine: { a: 1492 },
      categoria: "storia",
      importanza: 1,
      testo: "Il millennio tra la [[caduta-roma|fine dell'Impero d'Occidente]] e la [[colombo|scoperta dell'America]], secondo la periodizzazione tradizionale.",
      wiki: "Medioevo"
    },
    {
      id: "egira",
      titolo: "Egira",
      inizio: { a: 622 },
      categoria: "storia",
      importanza: 3,
      testo: "Maometto lascia la Mecca per Medina: inizio del calendario islamico.",
      wiki: "Egira",
      luogo: [24.467, 39.611]
    },
    {
      id: "carlomagno",
      titolo: "Carlo Magno imperatore",
      inizio: { a: 800, m: 12, g: 25 },
      categoria: "storia",
      importanza: 2,
      testo: "Incoronato a Roma da papa Leone III nella notte di Natale.",
      wiki: "Carlo_Magno"
    },
    {
      id: "fibonacci",
      titolo: "Liber Abaci di Fibonacci",
      inizio: { a: 1202 },
      categoria: "scienza",
      importanza: 3,
      testo: "Diffonde in Europa le cifre indo-arabiche e lo zero.",
      wiki: "Liber_abbaci"
    },
    {
      id: "dante",
      titolo: "Dante Alighieri",
      inizio: { a: 1265 },
      fine: { a: 1321, m: 9, g: 14 },
      categoria: "personaggi",
      importanza: 2,
      testo: "Il padre della lingua italiana. Vedi la [[commedia|Divina Commedia]].",
      wiki: "Dante_Alighieri"
    },
    {
      id: "commedia",
      titolo: "La Divina Commedia",
      inizio: { a: 1304 },
      fine: { a: 1321 },
      circa: true,
      categoria: "letteratura",
      importanza: 1,
      testo: "Il viaggio di [[dante|Dante]] attraverso Inferno, Purgatorio e Paradiso, scritto in volgare fiorentino.",
      wiki: "Divina_Commedia"
    },
    {
      id: "scrovegni",
      titolo: "Giotto alla Cappella degli Scrovegni",
      inizio: { a: 1303 },
      fine: { a: 1305 },
      categoria: "arte",
      importanza: 3,
      testo: "Il ciclo di affreschi di Padova che rinnova la pittura occidentale.",
      wiki: "Cappella_degli_Scrovegni",
      luogo: [45.4116, 11.8796]
    },
    {
      id: "peste",
      titolo: "Peste nera",
      inizio: { a: 1347 },
      fine: { a: 1351 },
      categoria: "storia",
      importanza: 2,
      testo: "La pandemia uccide forse un terzo della popolazione europea. Fa da cornice al [[decameron|Decameron]].",
      wiki: "Peste_nera"
    },
    {
      id: "decameron",
      titolo: "Decameron di Boccaccio",
      inizio: { a: 1353 },
      circa: true,
      categoria: "letteratura",
      importanza: 3,
      testo: "Cento novelle raccontate da dieci giovani fuggiti da Firenze durante la [[peste|peste]].",
      wiki: "Decameron"
    },
    {
      id: "costantinopoli",
      titolo: "Caduta di Costantinopoli",
      inizio: { a: 1453, m: 5, g: 29 },
      categoria: "storia",
      importanza: 2,
      testo: "Gli Ottomani di Maometto II conquistano la capitale bizantina.",
      wiki: "Caduta_di_Costantinopoli",
      luogo: [41.0082, 28.9784]
    },
    {
      id: "gutenberg",
      titolo: "La Bibbia di Gutenberg",
      inizio: { a: 1455 },
      circa: true,
      categoria: "scienza",
      importanza: 2,
      testo: "Il primo grande libro stampato a caratteri mobili in Europa, a Magonza.",
      wiki: "Bibbia_di_Gutenberg"
    },
    // ---------------- Età moderna ----------------
    {
      id: "rinascimento",
      titolo: "Rinascimento",
      inizio: { a: 1400 },
      fine: { a: 1600 },
      categoria: "arte",
      importanza: 1,
      testo: "Da Firenze all'Europa: [[leonardo|Leonardo]], [[sistina|Michelangelo]], Raffaello.",
      wiki: "Rinascimento"
    },
    {
      id: "leonardo",
      titolo: "Leonardo da Vinci",
      inizio: { a: 1452, m: 4, g: 15 },
      fine: { a: 1519, m: 5, g: 2 },
      categoria: "personaggi",
      importanza: 2,
      testo: "Pittore, ingegnere, anatomista. Vedi la [[gioconda|Gioconda]].",
      wiki: "Leonardo_da_Vinci"
    },
    {
      id: "colombo",
      titolo: "Colombo raggiunge l'America",
      inizio: { a: 1492, m: 10, g: 12 },
      categoria: "storia",
      importanza: 1,
      testo: "Sbarco a Guanahani, nelle Bahamas. Data convenzionale della fine del [[medioevo|Medioevo]].",
      wiki: "Cristoforo_Colombo",
      luogo: [24.05, -74.5]
    },
    {
      id: "gioconda",
      titolo: "La Gioconda",
      inizio: { a: 1503 },
      circa: true,
      categoria: "arte",
      importanza: 2,
      testo: "Il ritratto di Lisa Gherardini, cominciato da [[leonardo|Leonardo]] a Firenze e oggi al Louvre.",
      wiki: "Gioconda",
      immagine: "Mona_Lisa,_by_Leonardo_da_Vinci,_from_C2RMF_retouched.jpg"
    },
    {
      id: "sistina",
      titolo: "Volta della Cappella Sistina",
      inizio: { a: 1508 },
      fine: { a: 1512 },
      categoria: "arte",
      importanza: 2,
      testo: "Michelangelo affresca la Genesi, con la celebre Creazione di Adamo.",
      wiki: "Volta_della_Cappella_Sistina",
      luogo: [41.9029, 12.4545]
    },
    {
      id: "lutero",
      titolo: "Le 95 tesi di Lutero",
      inizio: { a: 1517, m: 10, g: 31 },
      categoria: "storia",
      importanza: 2,
      testo: "Inizio della Riforma protestante a Wittenberg.",
      wiki: "95_tesi"
    },
    {
      id: "copernico",
      titolo: "De revolutionibus di Copernico",
      inizio: { a: 1543 },
      categoria: "scienza",
      importanza: 1,
      testo: "Il Sole al centro: comincia la rivoluzione astronomica che proseguir\xE0 con [[keplero|Keplero]], [[galileo|Galileo]] e [[newton|Newton]].",
      wiki: "De_revolutionibus_orbium_coelestium"
    },
    {
      id: "shakespeare",
      titolo: "William Shakespeare",
      inizio: { a: 1564, m: 4 },
      fine: { a: 1616, m: 4, g: 23 },
      categoria: "letteratura",
      importanza: 2,
      testo: "Drammaturgo e poeta inglese: Amleto, Romeo e Giulietta, La tempesta.",
      wiki: "William_Shakespeare"
    },
    {
      id: "galileo",
      titolo: "Galileo Galilei",
      inizio: { a: 1564, m: 2, g: 15 },
      fine: { a: 1642, m: 1, g: 8 },
      categoria: "personaggi",
      importanza: 2,
      testo: "Difende le idee di [[copernico|Copernico]] con il [[sidereus|cannocchiale]] e fonda il metodo sperimentale. La sua opera prepara quella di [[newton|Newton]].",
      wiki: "Galileo_Galilei"
    },
    {
      id: "orfeo",
      titolo: "L'Orfeo di Monteverdi",
      inizio: { a: 1607, m: 2, g: 24 },
      categoria: "musica",
      importanza: 3,
      testo: "Prima rappresentazione a Mantova: tra le prime opere liriche della storia.",
      wiki: "L'Orfeo",
      luogo: [45.16, 10.797]
    },
    {
      id: "keplero",
      titolo: "Leggi di Keplero",
      inizio: { a: 1609 },
      categoria: "scienza",
      importanza: 3,
      testo: "Nell'Astronomia nova le orbite dei pianeti diventano ellissi.",
      wiki: "Leggi_di_Keplero"
    },
    {
      id: "sidereus",
      titolo: "Sidereus Nuncius",
      inizio: { a: 1610, m: 3, g: 13 },
      categoria: "scienza",
      importanza: 2,
      testo: "[[galileo|Galileo]] annuncia i satelliti di Giove e i rilievi della Luna osservati con il cannocchiale.",
      wiki: "Sidereus_Nuncius"
    },
    {
      id: "newton",
      titolo: "Principia di Newton",
      inizio: { a: 1687, m: 7, g: 5 },
      categoria: "scienza",
      importanza: 1,
      testo: "La gravitazione universale e le leggi del moto. Unifica la fisica celeste di [[keplero|Keplero]] e quella terrestre di [[galileo|Galileo]].",
      wiki: "Philosophiae_Naturalis_Principia_Mathematica"
    },
    {
      id: "bach",
      titolo: "Johann Sebastian Bach",
      inizio: { a: 1685, m: 3, g: 31 },
      fine: { a: 1750, m: 7, g: 28 },
      categoria: "musica",
      importanza: 2,
      testo: "Il culmine del Barocco musicale: Passioni, Clavicembalo ben temperato, Variazioni Goldberg.",
      wiki: "Johann_Sebastian_Bach"
    },
    {
      id: "vivaldi",
      titolo: "Le quattro stagioni",
      inizio: { a: 1725 },
      categoria: "musica",
      importanza: 3,
      testo: "Pubblicate ad Amsterdam nella raccolta Il cimento dell'armonia e dell'inventione.",
      wiki: "Le_quattro_stagioni"
    },
    {
      id: "mozart",
      titolo: "Wolfgang Amadeus Mozart",
      inizio: { a: 1756, m: 1, g: 27 },
      fine: { a: 1791, m: 12, g: 5 },
      categoria: "musica",
      importanza: 2,
      testo: "Il genio di Salisburgo: Don Giovanni, Il flauto magico, il Requiem incompiuto.",
      wiki: "Wolfgang_Amadeus_Mozart"
    },
    {
      id: "indipendenza",
      titolo: "Dichiarazione d'indipendenza americana",
      inizio: { a: 1776, m: 7, g: 4 },
      categoria: "storia",
      importanza: 2,
      testo: "Le tredici colonie si proclamano indipendenti dalla Gran Bretagna.",
      wiki: "Dichiarazione_d'indipendenza_degli_Stati_Uniti_d'America"
    },
    {
      id: "bastiglia",
      titolo: "Presa della Bastiglia",
      inizio: { a: 1789, m: 7, g: 14 },
      categoria: "storia",
      importanza: 1,
      testo: "Simbolo dell'inizio della Rivoluzione francese. Ne verr\xE0, anni dopo, l'ascesa di [[napoleone|Napoleone]].",
      wiki: "Presa_della_Bastiglia",
      luogo: [48.8532, 2.3692]
    },
    {
      id: "napoleone",
      titolo: "Napoleone Bonaparte",
      inizio: { a: 1769, m: 8, g: 15 },
      fine: { a: 1821, m: 5, g: 5 },
      categoria: "personaggi",
      importanza: 2,
      testo: "Generale, primo console e imperatore dei Francesi.",
      wiki: "Napoleone_Bonaparte"
    },
    {
      id: "beethoven",
      titolo: "Ludwig van Beethoven",
      inizio: { a: 1770, m: 12 },
      fine: { a: 1827, m: 3, g: 26 },
      categoria: "musica",
      importanza: 2,
      testo: "Dal Classicismo al Romanticismo. Vedi la [[nona|Nona sinfonia]].",
      wiki: "Ludwig_van_Beethoven"
    },
    {
      id: "volta",
      titolo: "La pila di Volta",
      inizio: { a: 1800 },
      categoria: "scienza",
      importanza: 3,
      testo: "Alessandro Volta descrive la prima batteria elettrica in una lettera alla Royal Society.",
      wiki: "Pila_di_Volta"
    },
    {
      id: "nona",
      titolo: "Prima della Nona sinfonia",
      inizio: { a: 1824, m: 5, g: 7 },
      categoria: "musica",
      importanza: 3,
      testo: "A Vienna; il finale corale sull'Inno alla gioia di Schiller. [[beethoven|Beethoven]] \xE8 ormai completamente sordo.",
      wiki: "Sinfonia_n._9_(Beethoven)"
    },
    {
      id: "promessi",
      titolo: "I promessi sposi",
      inizio: { a: 1827 },
      categoria: "letteratura",
      importanza: 2,
      testo: "Prima edizione del romanzo di Manzoni; l'edizione definitiva, risciacquata in Arno, \xE8 del 1840.",
      wiki: "I_promessi_sposi"
    },
    // ---------------- Età contemporanea ----------------
    {
      id: "darwin",
      titolo: "L'origine delle specie",
      inizio: { a: 1859, m: 11, g: 24 },
      categoria: "scienza",
      importanza: 1,
      testo: "Charles Darwin pubblica la teoria dell'evoluzione per selezione naturale.",
      wiki: "L'origine_delle_specie"
    },
    {
      id: "unita",
      titolo: "Unit\xE0 d'Italia",
      inizio: { a: 1861, m: 3, g: 17 },
      categoria: "storia",
      importanza: 1,
      testo: "Proclamazione del Regno d'Italia a Torino.",
      wiki: "Unit\xE0_d'Italia",
      luogo: [45.0703, 7.6869]
    },
    {
      id: "maxwell",
      titolo: "Equazioni di Maxwell",
      inizio: { a: 1865 },
      categoria: "scienza",
      importanza: 3,
      testo: "Elettricit\xE0, magnetismo e luce in un'unica teoria.",
      wiki: "Equazioni_di_Maxwell"
    },
    {
      id: "mendeleev",
      titolo: "Tavola periodica",
      inizio: { a: 1869 },
      categoria: "scienza",
      importanza: 3,
      testo: "Mendeleev ordina gli elementi e prevede quelli ancora sconosciuti.",
      wiki: "Tavola_periodica_degli_elementi"
    },
    {
      id: "aida",
      titolo: "Prima dell'Aida",
      inizio: { a: 1871, m: 12, g: 24 },
      categoria: "musica",
      importanza: 3,
      testo: "L'opera di Verdi debutta al Cairo.",
      wiki: "Aida",
      luogo: [30.0444, 31.2357]
    },
    {
      id: "impressione",
      titolo: "Impressione, levar del sole",
      inizio: { a: 1872 },
      categoria: "arte",
      importanza: 3,
      testo: "Il quadro di Monet che dar\xE0 il nome all'Impressionismo.",
      wiki: "Impressione,_levar_del_sole"
    },
    {
      id: "einstein",
      titolo: "Albert Einstein",
      inizio: { a: 1879, m: 3, g: 14 },
      fine: { a: 1955, m: 4, g: 18 },
      categoria: "personaggi",
      importanza: 2,
      testo: "Vedi la [[relativita|relativit\xE0 ristretta]] e la [[relativita-generale|relativit\xE0 generale]].",
      wiki: "Albert_Einstein"
    },
    {
      id: "relativita",
      titolo: "Relativit\xE0 ristretta",
      inizio: { a: 1905 },
      categoria: "scienza",
      importanza: 2,
      testo: "L'annus mirabilis di [[einstein|Einstein]]: relativit\xE0, effetto fotoelettrico, moto browniano.",
      wiki: "Relativit\xE0_ristretta"
    },
    {
      id: "demoiselles",
      titolo: "Les Demoiselles d'Avignon",
      inizio: { a: 1907 },
      categoria: "arte",
      importanza: 3,
      testo: "Picasso apre la strada al cubismo.",
      wiki: "Les_Demoiselles_d'Avignon"
    },
    {
      id: "ww1",
      titolo: "Prima guerra mondiale",
      inizio: { a: 1914, m: 7, g: 28 },
      fine: { a: 1918, m: 11, g: 11 },
      categoria: "storia",
      importanza: 1,
      testo: "Dall'attentato di Sarajevo all'armistizio di Compi\xE8gne.",
      wiki: "Prima_guerra_mondiale"
    },
    {
      id: "relativita-generale",
      titolo: "Relativit\xE0 generale",
      inizio: { a: 1915, m: 11, g: 25 },
      categoria: "scienza",
      importanza: 3,
      testo: "La gravit\xE0 come curvatura dello spazio-tempo. Un secolo dopo verranno osservate le [[onde-gravitazionali|onde gravitazionali]].",
      wiki: "Relativit\xE0_generale"
    },
    {
      id: "russia",
      titolo: "Rivoluzione d'ottobre",
      inizio: { a: 1917, m: 11, g: 7 },
      categoria: "storia",
      importanza: 2,
      testo: "I bolscevichi prendono il potere a Pietrogrado (25 ottobre secondo il calendario giuliano).",
      wiki: "Rivoluzione_d'ottobre"
    },
    {
      id: "penicillina",
      titolo: "Scoperta della penicillina",
      inizio: { a: 1928, m: 9 },
      categoria: "scienza",
      importanza: 3,
      testo: "Alexander Fleming nota che una muffa uccide i batteri.",
      wiki: "Penicillina"
    },
    {
      id: "ww2",
      titolo: "Seconda guerra mondiale",
      inizio: { a: 1939, m: 9, g: 1 },
      fine: { a: 1945, m: 9, g: 2 },
      categoria: "storia",
      importanza: 1,
      testo: "Dall'invasione della Polonia alla resa del Giappone.",
      wiki: "Seconda_guerra_mondiale"
    },
    {
      id: "repubblica-it",
      titolo: "Referendum: nasce la Repubblica Italiana",
      inizio: { a: 1946, m: 6, g: 2 },
      categoria: "storia",
      importanza: 2,
      testo: "Gli italiani, e per la prima volta le italiane, scelgono la repubblica.",
      wiki: "Referendum_istituzionale_del_1946"
    },
    {
      id: "viaggio-luna",
      titolo: "Il viaggio nella Luna",
      inizio: { a: 1902, m: 9, g: 1 },
      categoria: "cinema",
      importanza: 3,
      testo: "Il cortometraggio di Georges M\xE9li\xE8s, con il celebre razzo nell'occhio della Luna: tra i primi film di fantascienza. Sessantasette anni dopo, l'[[allunaggio]] vero.",
      wiki: "Il_viaggio_nella_Luna"
    },
    {
      id: "metropolis",
      titolo: "Metropolis",
      inizio: { a: 1927, m: 1, g: 10 },
      categoria: "cinema",
      importanza: 3,
      testo: "Il capolavoro muto di Fritz Lang, citt\xE0 futuristica divisa tra padroni e operai.",
      wiki: "Metropolis_(film_1927)"
    },
    {
      id: "ladri-biciclette",
      titolo: "Ladri di biciclette",
      inizio: { a: 1948 },
      categoria: "cinema",
      importanza: 2,
      testo: "Vittorio De Sica gira nella Roma del dopoguerra uno dei film simbolo del neorealismo.",
      wiki: "Ladri_di_biciclette_(film)",
      luogo: [41.9028, 12.4964]
    },
    {
      id: "dolce-vita",
      titolo: "La dolce vita",
      inizio: { a: 1960, m: 2, g: 5 },
      categoria: "cinema",
      importanza: 3,
      testo: "Federico Fellini racconta la Roma mondana di via Veneto; Palma d'oro a Cannes.",
      wiki: "La_dolce_vita"
    },
    {
      id: "odissea-spazio",
      titolo: "2001: Odissea nello spazio",
      inizio: { a: 1968, m: 4, g: 2 },
      categoria: "cinema",
      importanza: 3,
      testo: "Stanley Kubrick porta al cinema l'era spaziale un anno prima dell'[[allunaggio]].",
      wiki: "2001:_Odissea_nello_spazio"
    },
    {
      id: "dna",
      titolo: "La doppia elica del DNA",
      inizio: { a: 1953, m: 4, g: 25 },
      categoria: "scienza",
      importanza: 2,
      testo: "Watson e Crick pubblicano su Nature la struttura del DNA, grazie anche alle immagini di Rosalind Franklin. Mezzo secolo dopo si completer\xE0 il [[genoma|genoma umano]].",
      wiki: "DNA"
    },
    {
      id: "sputnik",
      titolo: "Sputnik 1",
      inizio: { a: 1957, m: 10, g: 4 },
      categoria: "scienza",
      importanza: 3,
      testo: "Il primo satellite artificiale: comincia l'era spaziale che porter\xE0 all'[[allunaggio]].",
      wiki: "Sputnik_1"
    },
    {
      id: "apollo-lancio",
      titolo: "Lancio dell'Apollo 11",
      inizio: { a: 1969, m: 7, g: 16 },
      categoria: "scienza",
      importanza: 3,
      testo: "Il Saturn V parte da Cape Kennedy con Armstrong, Aldrin e Collins.",
      wiki: "Apollo_11",
      luogo: [28.6083, -80.6041]
    },
    {
      id: "allunaggio",
      titolo: "Il primo uomo sulla Luna",
      inizio: { a: 1969, m: 7, g: 20 },
      categoria: "scienza",
      importanza: 1,
      testo: "Neil Armstrong e Buzz Aldrin scendono nel Mare della Tranquillit\xE0. Prova a zoomare: [[apollo-lancio|lancio]] e [[apollo-rientro|rientro]] sono a pochi giorni di distanza.",
      wiki: "Apollo_11",
      immagine: "Aldrin_Apollo_11_original.jpg"
    },
    {
      id: "apollo-rientro",
      titolo: "Rientro dell'Apollo 11",
      inizio: { a: 1969, m: 7, g: 24 },
      categoria: "scienza",
      importanza: 3,
      testo: "Ammaraggio nell'oceano Pacifico.",
      wiki: "Apollo_11"
    },
    {
      id: "muro",
      titolo: "Caduta del Muro di Berlino",
      inizio: { a: 1989, m: 11, g: 9 },
      categoria: "storia",
      importanza: 1,
      testo: "Fine simbolica della Guerra fredda.",
      wiki: "Caduta_del_muro_di_Berlino",
      luogo: [52.5163, 13.3777]
    },
    {
      id: "web",
      titolo: "Il primo sito web",
      inizio: { a: 1991, m: 8, g: 6 },
      categoria: "scienza",
      importanza: 2,
      testo: "Tim Berners-Lee mette online al CERN la descrizione del World Wide Web.",
      wiki: "World_Wide_Web"
    },
    {
      id: "genoma",
      titolo: "Completato il genoma umano",
      inizio: { a: 2003, m: 4, g: 14 },
      categoria: "scienza",
      importanza: 3,
      testo: "Il Progetto genoma umano annuncia il sequenziamento quasi completo.",
      wiki: "Progetto_genoma_umano"
    },
    {
      id: "higgs",
      titolo: "Bosone di Higgs",
      inizio: { a: 2012, m: 7, g: 4 },
      categoria: "scienza",
      importanza: 3,
      testo: "Annunciata al CERN la scoperta della particella prevista nel 1964.",
      wiki: "Bosone_di_Higgs",
      luogo: [46.2333, 6.05]
    },
    {
      id: "onde-gravitazionali",
      titolo: "Prime onde gravitazionali",
      inizio: { a: 2015, m: 9, g: 14 },
      categoria: "scienza",
      importanza: 3,
      testo: "LIGO registra la fusione di due buchi neri, come previsto dalla [[relativita-generale|relativit\xE0 generale]].",
      wiki: "Onda_gravitazionale"
    },
    {
      id: "buco-nero",
      titolo: "Prima immagine di un buco nero",
      inizio: { a: 2019, m: 4, g: 10 },
      categoria: "scienza",
      importanza: 3,
      testo: "L'Event Horizon Telescope mostra l'ombra del buco nero al centro della galassia M87.",
      wiki: "Event_Horizon_Telescope",
      immagine: "Black_hole_-_Messier_87_crop_max_res.jpg"
    },
    {
      id: "covid",
      titolo: "Pandemia di COVID-19",
      inizio: { a: 2020, m: 3, g: 11 },
      categoria: "storia",
      importanza: 2,
      testo: "L'Organizzazione mondiale della sanit\xE0 dichiara la pandemia.",
      wiki: "Pandemia_di_COVID-19"
    },
    {
      id: "jwst",
      titolo: "Lancio del telescopio James Webb",
      inizio: { a: 2021, m: 12, g: 25 },
      categoria: "scienza",
      importanza: 3,
      testo: "Osserver\xE0 la luce delle prime galassie, poche centinaia di milioni di anni dopo il Big Bang.",
      wiki: "Telescopio_spaziale_James_Webb"
    }
  ];

  // src/archivio.ts
  var NOME = "linea-del-tempo";
  var CONTENITORI = ["base", "eventi", "cache", "immagini", "varie"];
  var aperto;
  function db() {
    return aperto ?? (aperto = new Promise((ok, ko) => {
      const r = indexedDB.open(NOME, 2);
      r.onupgradeneeded = () => {
        const d = r.result;
        for (const c of CONTENITORI) if (!d.objectStoreNames.contains(c)) d.createObjectStore(c);
      };
      r.onsuccess = () => ok(r.result);
      r.onerror = () => {
        aperto = void 0;
        ko(r.error ?? new Error("archivio non disponibile"));
      };
    }));
  }
  var attendi = (r) => new Promise((ok, ko) => {
    r.onsuccess = () => ok(r.result);
    r.onerror = () => ko(r.error);
  });
  var fine = (t) => new Promise((ok, ko) => {
    t.oncomplete = () => ok();
    t.onerror = () => ko(t.error);
    t.onabort = () => ko(t.error ?? new Error("operazione annullata"));
  });
  async function leggi(c, chiave2) {
    const d = await db();
    return attendi(d.transaction(c).objectStore(c).get(chiave2));
  }
  async function scrivi(c, chiave2, valore) {
    const d = await db();
    const t = d.transaction(c, "readwrite");
    t.objectStore(c).put(valore, chiave2);
    await fine(t);
  }
  async function togli(c, chiave2) {
    const d = await db();
    const t = d.transaction(c, "readwrite");
    t.objectStore(c).delete(chiave2);
    await fine(t);
  }
  async function tutti(c) {
    const d = await db();
    const s = d.transaction(c).objectStore(c);
    const [chiavi, valori2] = await Promise.all([attendi(s.getAllKeys()), attendi(s.getAll())]);
    return chiavi.map((k, i3) => ({ chiave: String(k), valore: valori2[i3] }));
  }
  async function conta(c) {
    const d = await db();
    return attendi(d.transaction(c).objectStore(c).count());
  }
  async function svuota(c) {
    const d = await db();
    const t = d.transaction(c, "readwrite");
    t.objectStore(c).clear();
    await fine(t);
  }
  async function scriviMolti(c, righe) {
    if (!righe.length) return;
    const d = await db();
    const t = d.transaction(c, "readwrite");
    const s = t.objectStore(c);
    for (const r of righe) s.put(r.valore, r.chiave);
    await fine(t);
  }
  var leggiBase = async () => (await tutti("base")).map((r) => r.valore);
  var leggiEventi = async () => (await tutti("eventi")).map((r) => r.valore);
  async function chiediPersistenza() {
    try {
      return await navigator.storage?.persist?.() ?? false;
    } catch {
      return false;
    }
  }

  // src/miei.ts
  async function spostaDaLocalStorage() {
    const s = localStorage.getItem("eventi-miei");
    if (!s) return;
    try {
      const v = JSON.parse(s);
      await scriviMolti("eventi", v.map((e) => ({ chiave: e.id, valore: e })));
      localStorage.removeItem("eventi-miei");
    } catch {
    }
  }
  async function leggiMiei() {
    await spostaDaLocalStorage();
    return leggiEventi();
  }
  var salvaMio = (e) => scrivi("eventi", e.id, e);
  var eliminaMio = (id) => togli("eventi", id);
  function nuovoId(titolo, esistenti) {
    const base = "mio-" + (titolo.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "evento");
    let id = base, n = 2;
    while (esistenti.has(id)) id = `${base}-${n++}`;
    return id;
  }

  // src/tempo.ts
  var ANNO_PRESENTE = 2e3;
  var SOGLIA_ANNI_FA = -1e4;
  var SOGLIA_FUTURO = 1e5;
  var MESI = [
    "gennaio",
    "febbraio",
    "marzo",
    "aprile",
    "maggio",
    "giugno",
    "luglio",
    "agosto",
    "settembre",
    "ottobre",
    "novembre",
    "dicembre"
  ];
  var MESI_BREVI = [
    "gen",
    "feb",
    "mar",
    "apr",
    "mag",
    "giu",
    "lug",
    "ago",
    "set",
    "ott",
    "nov",
    "dic"
  ];
  function giorniNelMese(a, m) {
    if (m === 2) {
      const bis = a % 4 === 0 && a % 100 !== 0 || a % 400 === 0;
      return bis ? 29 : 28;
    }
    return [4, 6, 9, 11].includes(m) ? 30 : 31;
  }
  function dataInT(d) {
    let t = d.a;
    if (d.m) {
      t += (d.m - 1) / 12;
      if (d.g) t += (d.g - 1) / (12 * giorniNelMese(d.a, d.m));
    }
    return t;
  }
  function tInData(t) {
    const a = Math.floor(t);
    const fm = (t - a) * 12;
    const m = Math.min(12, Math.floor(fm + 1e-9) + 1);
    const gm = giorniNelMese(a, m);
    const g = Math.min(gm, Math.floor((fm - (m - 1)) * gm + 1e-6) + 1);
    return { a, m, g };
  }
  function testoAnno(a) {
    if (a <= 0) return `${numero(1 - a)} a.C.`;
    return a < 1e3 ? `${a} d.C.` : `${a}`;
  }
  function numero(n) {
    return n.toLocaleString("it-IT", { maximumFractionDigits: 2 });
  }
  function testoAnniFa(t) {
    const eta = ANNO_PRESENTE - t;
    if (eta >= 1e9) return `${numero(+(eta / 1e9).toPrecision(3))} miliardi di anni fa`;
    if (eta >= 1e6) return `${numero(+(eta / 1e6).toPrecision(3))} milioni di anni fa`;
    return `${numero(Math.round(eta / 100) * 100)} anni fa`;
  }
  function testoTraAnni(t) {
    const d = t - ANNO_PRESENTE;
    if (d >= 1e9) return `tra ${numero(+(d / 1e9).toPrecision(3))} miliardi di anni`;
    if (d >= 1e6) return `tra ${numero(+(d / 1e6).toPrecision(3))} milioni di anni`;
    return `tra ${numero(Math.round(d / 100) * 100)} anni`;
  }
  function testoData(d, circa = false) {
    const c = circa ? "circa " : "";
    if (d.a > SOGLIA_FUTURO) return c + testoTraAnni(d.a);
    if (d.a < SOGLIA_ANNI_FA) return c + testoAnniFa(d.a);
    if (d.m && d.g) return `${c}${d.g} ${MESI[d.m - 1]} ${testoAnno(d.a)}`;
    if (d.m) return `${c}${MESI[d.m - 1]} ${testoAnno(d.a)}`;
    return c + testoAnno(d.a);
  }
  function testoIntervallo(da, a, circa = false) {
    if (!a) return testoData(da, circa);
    return `${testoData(da, circa)} \u2013 ${testoData(a, circa)}`;
  }
  var UNITA = (() => {
    const u = [
      { tipo: "giorno", passo: 1, anni: 1 / 365.25 },
      { tipo: "giorno", passo: 2, anni: 2 / 365.25 },
      { tipo: "giorno", passo: 5, anni: 5 / 365.25 },
      { tipo: "giorno", passo: 10, anni: 10 / 365.25 },
      { tipo: "mese", passo: 1, anni: 1 / 12 },
      { tipo: "mese", passo: 3, anni: 3 / 12 },
      { tipo: "mese", passo: 6, anni: 6 / 12 }
    ];
    for (let e = 0; e <= 10; e++) {
      for (const k of [1, 2, 5]) u.push({ tipo: "anno", passo: k * 10 ** e, anni: k * 10 ** e });
    }
    return u;
  })();
  function taccaSuccessiva(t, u) {
    if (u.tipo === "anno") {
      if (t < SOGLIA_ANNI_FA && u.passo >= 1e3) {
        const eta = ANNO_PRESENTE - t;
        const k = Math.ceil(eta / u.passo) - 1;
        const cand = ANNO_PRESENTE - k * u.passo;
        if (cand <= SOGLIA_ANNI_FA) return cand;
        t = Math.min(t, SOGLIA_ANNI_FA - 1);
      }
      if (t < 0 && u.passo >= 1) {
        const ac2 = 1 - t;
        const k = Math.ceil(ac2 / u.passo) - 1;
        if (k >= 1) return 1 - k * u.passo;
        return u.passo === 1 ? 1 : u.passo;
      }
      return (Math.floor(t / u.passo) + 1) * u.passo;
    }
    const d = tInData(t);
    if (u.tipo === "mese") {
      let m0 = d.m - 1;
      let a2 = d.a;
      m0 = (Math.floor(m0 / u.passo) + 1) * u.passo;
      if (m0 >= 12) {
        a2 += 1;
        m0 = 0;
      }
      return dataInT({ a: a2, m: m0 + 1 });
    }
    let { a, m, g } = d;
    g = (Math.floor((g - 1) / u.passo) + 1) * u.passo + 1;
    const gm = giorniNelMese(a, m);
    if (g > gm || u.passo > 1 && g > gm - u.passo / 2) {
      g = 1;
      m += 1;
      if (m > 12) {
        m = 1;
        a += 1;
      }
    }
    return dataInT({ a, m, g });
  }
  function etichettaTacca(t, u) {
    if (u.tipo === "anno") {
      if (t > SOGLIA_FUTURO) {
        const d2 = t - ANNO_PRESENTE;
        if (d2 >= 1e9) return `+${numero(+(d2 / 1e9).toPrecision(3))} mld`;
        if (d2 >= 1e6) return `+${numero(+(d2 / 1e6).toPrecision(3))} mln`;
        return `+${numero(Math.round(d2))} anni`;
      }
      if (t < SOGLIA_ANNI_FA) {
        const eta = ANNO_PRESENTE - t;
        if (eta >= 1e9) return `${numero(+(eta / 1e9).toPrecision(4))} mld anni fa`;
        if (eta >= 1e6) return `${numero(+(eta / 1e6).toPrecision(4))} mln anni fa`;
        return `${numero(Math.round(eta))} anni fa`;
      }
      const a = Math.round(t);
      return a <= 0 ? `${numero(1 - a)} a.C.` : `${a}`;
    }
    const d = tInData(t + 1e-9);
    if (u.tipo === "mese") return d.m === 1 ? `${testoAnno(d.a)}` : `${MESI_BREVI[d.m - 1]} ${d.a}`;
    return d.g === 1 ? `${MESI_BREVI[d.m - 1]} ${d.a}` : `${d.g} ${MESI_BREVI[d.m - 1]} ${d.a}`;
  }
  function testoT(t) {
    if (t > SOGLIA_FUTURO) return testoTraAnni(t);
    if (t < SOGLIA_ANNI_FA) return testoAnniFa(t);
    const a = Math.floor(t);
    return testoAnno(a);
  }

  // src/inserimento.ts
  var MESI2 = [
    "gennaio",
    "febbraio",
    "marzo",
    "aprile",
    "maggio",
    "giugno",
    "luglio",
    "agosto",
    "settembre",
    "ottobre",
    "novembre",
    "dicembre"
  ];
  var $ = (sel, dentro = document) => dentro.querySelector(sel);
  function inData(anno, era, mese, giorno) {
    if (era === "fa") return { a: 2e3 - anno };
    const a = era === "ac" ? 1 - anno : anno;
    const d = { a };
    if (mese) {
      d.m = mese;
      if (giorno) d.g = Math.min(giorno, giorniNelMese(a, mese));
    }
    return d;
  }
  function daData(d) {
    if (d.a < -1e4) return { anno: 2e3 - d.a, era: "fa" };
    if (d.a <= 0) return { anno: 1 - d.a, era: "ac", mese: d.m, giorno: d.g };
    return { anno: d.a, era: "dc", mese: d.m, giorno: d.g };
  }
  function creaInserimento(dip) {
    const velo2 = $("#inserimento");
    const modulo = $("#modulo-evento");
    const titolo = $("#ins-titolo");
    const testo = $("#ins-testo");
    const wiki = $("#ins-wiki");
    const wikiApri = $("#ins-wiki-apri");
    const altri = $("#ins-altri");
    const circa = $("#ins-circa");
    const errore = $("#ins-errore");
    const btnElimina = $("#ins-elimina");
    const righe = {
      inizio: $('.data-riga[data-quale="inizio"]'),
      fine: $('.data-riga[data-quale="fine"]')
    };
    let inModifica = null;
    for (const r of Object.values(righe)) {
      const sel = $(".mese", r);
      MESI2.forEach((m, i3) => {
        const o = document.createElement("option");
        o.value = String(i3 + 1);
        o.textContent = m;
        sel.appendChild(o);
      });
      const era = $(".era", r);
      const aggiornaEra = () => {
        const fa4 = era.value === "fa";
        sel.classList.toggle("vuoto", !sel.value);
        $(".mese", r).disabled = fa4;
        $(".giorno", r).disabled = fa4 || !$(".mese", r).value;
      };
      era.addEventListener("change", aggiornaEra);
      sel.addEventListener("change", aggiornaEra);
      r.aggiornaEra = aggiornaEra;
    }
    const boxCat = $("#ins-categorie");
    for (const [k, v] of Object.entries(CATEGORIE)) {
      const l = document.createElement("label");
      l.innerHTML = `<input type="radio" name="cat" value="${k}"><span><span class="pallino" style="background:${v.colore}"></span>${v.nome}</span>`;
      boxCat.appendChild(l);
    }
    const tipo = () => modulo.querySelector('input[name="tipo"]:checked').value;
    modulo.querySelectorAll('input[name="tipo"]').forEach((r) => r.addEventListener("change", () => {
      righe.fine.hidden = tipo() !== "periodo";
      $(".anno", righe.fine).required = tipo() === "periodo";
      anteprima();
    }));
    function leggiData2(r) {
      const anno = Number($(".anno", r).value);
      if (!anno || anno < 1) return null;
      const era = $(".era", r).value;
      const mese = Number($(".mese", r).value) || void 0;
      const giorno = Number($(".giorno", r).value) || void 0;
      return inData(anno, era, mese, giorno);
    }
    function scriviData(r, d) {
      const v = d ? daData(d) : void 0;
      $(".anno", r).value = v ? String(v.anno) : "";
      $(".era", r).value = v?.era ?? "dc";
      $(".mese", r).value = v?.mese ? String(v.mese) : "";
      $(".giorno", r).value = v?.giorno ? String(v.giorno) : "";
      r.aggiornaEra();
    }
    function raccogli() {
      const t = titolo.value.trim();
      if (!t) return "Manca il titolo.";
      const inizio = leggiData2(righe.inizio);
      if (!inizio) return "Manca l'anno di inizio.";
      let fine2;
      if (tipo() === "periodo") {
        fine2 = leggiData2(righe.fine) ?? void 0;
        if (!fine2) return "Manca l'anno di fine del periodo.";
        const ti = inizio.a + ((inizio.m ?? 1) - 1) / 12, tf = fine2.a + ((fine2.m ?? 1) - 1) / 12;
        if (tf < ti) return "La fine viene prima dell'inizio.";
      }
      const cat = modulo.querySelector('input[name="cat"]:checked')?.value;
      if (!cat) return "Scegli una categoria.";
      const imp = Number(modulo.querySelector('input[name="imp"]:checked').value);
      const ev = {
        id: inModifica?.id ?? nuovoId(t, new Set(dip.eventi().map((e) => e.id))),
        titolo: t,
        inizio,
        categoria: cat,
        importanza: imp,
        testo: testo.value.trim()
      };
      if (fine2) ev.fine = fine2;
      if (circa.checked) ev.circa = true;
      const w = wiki.value.trim().replace(/ /g, "_");
      if (w) ev.wiki = w;
      const al = altri.value.split(";").map((s) => s.trim().replace(/ /g, "_")).filter(Boolean);
      if (al.length) ev.altri = al;
      if (inModifica?.luogo) ev.luogo = inModifica.luogo;
      return ev;
    }
    function anteprima() {
      const r = raccogli();
      const ev = typeof r === "string" ? null : r;
      const cat = CATEGORIE[modulo.querySelector('input[name="cat"]:checked')?.value ?? "storia"];
      const ini = leggiData2(righe.inizio), fin = tipo() === "periodo" ? leggiData2(righe.fine) ?? void 0 : void 0;
      const data = ini ? testoIntervallo(ini, fin, circa.checked) : "data da scegliere";
      const tit = titolo.value.trim() || "Titolo";
      $("#ins-chip").innerHTML = `<span class="pallino" style="background:${cat.colore}"></span><b>${dip.esc(tit)}</b><span>${dip.esc(data)}</span>`;
      $("#ins-chip").style.setProperty("--col", cat.colore);
      let h = `<span class="categoria" style="--col:${cat.colore}">${cat.nome}</span><h2>${dip.esc(tit)}</h2><p class="data">${dip.esc(data)}</p>`;
      h += testo.value.trim() ? `<p class="testo">${dip.ipertesto(testo.value.trim())}</p>` : `<p class="nota">Il testo della scheda comparir\xE0 qui.</p>`;
      const voci = [wiki.value.trim(), ...altri.value.split(";").map((s) => s.trim())].filter(Boolean);
      if (voci.length) h += `<ul class="link">${voci.map((v) => `<li>Wikipedia: ${dip.esc(v)}</li>`).join("")}</ul>`;
      $("#ins-scheda").innerHTML = h;
      wikiApri.hidden = !wiki.value.trim();
      wikiApri.href = `https://it.wikipedia.org/wiki/${encodeURIComponent(wiki.value.trim().replace(/ /g, "_"))}`;
      if (ev || !errore.dataset.mostra) errore.textContent = "";
    }
    modulo.addEventListener("input", anteprima);
    modulo.addEventListener("change", anteprima);
    function inserisci(prima, sel, dopo) {
      const a = testo.selectionStart, b = testo.selectionEnd;
      const scelto = testo.value.slice(a, b) || sel;
      testo.setRangeText(prima + scelto + dopo, a, b, "end");
      const inizioSel = a + prima.length;
      testo.focus();
      testo.setSelectionRange(inizioSel, inizioSel + scelto.length);
      anteprima();
    }
    $("#ins-link").addEventListener("click", () => {
      const a = testo.selectionStart;
      inserisci("[", "testo del link", "](https://)");
      const p = testo.value.indexOf("](https://)", a) + 10;
      testo.setSelectionRange(p, p);
    });
    const collega = $("#ins-collega");
    const collegaRis = $("#ins-collega-ris");
    collega.addEventListener("input", () => {
      const q = collega.value.trim().toLowerCase();
      collegaRis.innerHTML = "";
      if (q.length < 2) {
        collegaRis.hidden = true;
        return;
      }
      const trovati = dip.eventi().filter((e) => e.titolo.toLowerCase().includes(q)).slice(0, 8);
      for (const e of trovati) {
        const li = document.createElement("li");
        li.innerHTML = `<span class="pallino" style="background:${CATEGORIE[e.categoria].colore}"></span>${dip.esc(e.titolo)}`;
        li.addEventListener("pointerdown", (ev) => {
          ev.preventDefault();
          inserisci(`[[${e.id}|`, e.titolo, "]]");
          collega.value = "";
          collegaRis.hidden = true;
        });
        collegaRis.appendChild(li);
      }
      collegaRis.hidden = !trovati.length;
    });
    collega.addEventListener("blur", () => setTimeout(() => collegaRis.hidden = true, 120));
    function apri2(ev) {
      inModifica = ev ?? null;
      errore.textContent = "";
      delete errore.dataset.mostra;
      $("#tit-ins").textContent = ev ? "Modifica evento" : "Nuovo evento";
      btnElimina.hidden = !ev;
      titolo.value = ev?.titolo ?? "";
      const periodo = !!ev?.fine;
      modulo.querySelector(`input[name="tipo"][value="${periodo ? "periodo" : "momento"}"]`).checked = true;
      righe.fine.hidden = !periodo;
      $(".anno", righe.fine).required = periodo;
      scriviData(righe.inizio, ev?.inizio);
      scriviData(righe.fine, ev?.fine);
      circa.checked = !!ev?.circa;
      modulo.querySelectorAll('input[name="cat"]').forEach((r) => r.checked = r.value === ev?.categoria);
      modulo.querySelector(`input[name="imp"][value="${ev?.importanza ?? 2}"]`).checked = true;
      testo.value = ev?.testo ?? "";
      wiki.value = (ev?.wiki ?? "").replace(/_/g, " ");
      altri.value = (ev?.altri ?? []).map((s) => s.replace(/_/g, " ")).join("; ");
      anteprima();
      velo2.hidden = false;
      setTimeout(() => (ev ? testo : titolo).focus(), 30);
    }
    function chiudi2() {
      velo2.hidden = true;
      inModifica = null;
    }
    modulo.addEventListener("submit", async (e) => {
      e.preventDefault();
      const r = raccogli();
      if (typeof r === "string") {
        errore.textContent = r;
        errore.dataset.mostra = "1";
        return;
      }
      const nuovo = !inModifica;
      try {
        await dip.salva(r, nuovo);
      } catch {
        errore.textContent = "Non \xE8 stato possibile salvare.";
        return;
      }
      chiudi2();
    });
    let confermaElimina = false;
    btnElimina.addEventListener("click", async () => {
      if (!inModifica) return;
      if (!confermaElimina) {
        confermaElimina = true;
        btnElimina.textContent = "Cancella davvero?";
        setTimeout(() => {
          confermaElimina = false;
          btnElimina.textContent = "Cancella evento";
        }, 3e3);
        return;
      }
      confermaElimina = false;
      btnElimina.textContent = "Cancella evento";
      await dip.elimina(inModifica.id);
      chiudi2();
    });
    $("#chiudi-inserimento").addEventListener("click", chiudi2);
    $("#ins-annulla").addEventListener("click", chiudi2);
    velo2.addEventListener("pointerdown", (e) => {
      if (e.target === velo2) chiudi2();
    });
    return { apri: apri2, chiudi: chiudi2, aperta: () => !velo2.hidden };
  }

  // node_modules/docx/dist/index.mjs
  var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);
  function _typeof(o) {
    "@babel/helpers - typeof";
    return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
      return typeof o2;
    } : function(o2) {
      return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
    }, _typeof(o);
  }
  function toPrimitive(t, r) {
    if ("object" != _typeof(t) || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
      var i3 = e.call(t, r || "default");
      if ("object" != _typeof(i3)) return i3;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
  }
  function toPropertyKey(t) {
    var i3 = toPrimitive(t, "string");
    return "symbol" == _typeof(i3) ? i3 : i3 + "";
  }
  function _defineProperty(e, r, t) {
    return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
      value: t,
      enumerable: true,
      configurable: true,
      writable: true
    }) : e[r] = t, e;
  }
  var BaseXmlComponent = class {
    /**
    * Creates a new BaseXmlComponent with the specified XML element name.
    *
    * @param rootKey - The XML element name (e.g., "w:p", "w:r", "w:t")
    */
    constructor(rootKey) {
      _defineProperty(
        this,
        /** The XML element name for this component (e.g., "w:p" for paragraph). */
        "rootKey",
        void 0
      );
      this.rootKey = rootKey;
    }
    /**
    * The components written in this one's place, one after another, when it can't be written as a single element,
    * such as a run with another run in its children. Undefined when it is written as itself.
    *
    * @internal
    */
    get writtenAs() {
    }
  };
  var isXmlComponent = (value) => value instanceof BaseXmlComponent || typeof value === "object" && value !== null && typeof value.prepForXml === "function";
  var elementOf = (value) => isXmlComponent(value) ? value.rootKey : void 0;
  var EMPTY_OBJECT = Object.seal({});
  var addChild = (children, written) => {
    if (written !== void 0) children.push(written);
  };
  var XmlComponent = class extends BaseXmlComponent {
    /**
    * Creates a new XmlComponent.
    *
    * @param rootKey - The XML element name (e.g., "w:p", "w:r", "w:t")
    */
    constructor(rootKey) {
      super(rootKey);
      _defineProperty(
        this,
        /**
        * Array of child components, text nodes, and attributes.
        *
        * This array forms the content of the XML element. It can contain other
        * XmlComponents, string values (text nodes), or attribute components.
        */
        "root",
        void 0
      );
      this.root = new Array();
    }
    /**
    * Prepares this component and its children for XML serialization.
    *
    * This method is called by the Formatter to convert the component tree into
    * an object structure compatible with the xml library (https://www.npmjs.com/package/xml).
    * It recursively processes all children and handles special cases like
    * attribute-only elements and empty elements.
    *
    * The method can be overridden by subclasses to customize XML representation
    * or execute side effects during serialization (e.g., creating relationships).
    *
    * @param context - The serialization context containing document state
    * @returns The XML-serializable object, or undefined to exclude from output
    *
    * @example
    * ```typescript
    * // Override to add custom serialization logic
    * prepForXml(context: IContext): IXmlableObject | undefined {
    *   // Custom logic here
    *   return super.prepForXml(context);
    * }
    * ```
    */
    prepForXml(context) {
      var _children$;
      context.stack.push(this);
      const children = [];
      for (const comp of this.root) {
        const parts = isXmlComponent(comp) ? comp.writtenAs : void 0;
        const written = parts ? parts.map((part) => part.prepForXml(context)) : isXmlComponent(comp) ? comp.prepForXml(context) : comp;
        if (Array.isArray(written)) for (const item of written) addChild(children, item);
        else addChild(children, written);
      }
      context.stack.pop();
      return { [this.rootKey]: children.length ? children.length === 1 && ((_children$ = children[0]) === null || _children$ === void 0 ? void 0 : _children$._attr) ? children[0] : children : EMPTY_OBJECT };
    }
    /**
    * Adds a child element to this component.
    *
    * @deprecated Do not use this method. It is only used internally by the library. It will be removed in a future version.
    * @param child - The child component or text string to add
    * @returns This component (for chaining)
    */
    addChildElement(child2) {
      this.root.push(child2);
      return this;
    }
  };
  var IgnoreIfEmptyXmlComponent = class extends XmlComponent {
    constructor(rootKey, includeIfEmpty) {
      super(rootKey);
      _defineProperty(this, "includeIfEmpty", void 0);
      this.includeIfEmpty = includeIfEmpty;
    }
    /**
    * Prepares the component for XML serialization, excluding it if empty.
    *
    * @param context - The serialization context
    * @returns The XML-serializable object, or undefined if empty
    */
    prepForXml(context) {
      const result = super.prepForXml(context);
      if (this.includeIfEmpty) return result;
      return result && (typeof result[this.rootKey] !== "object" || Object.keys(result[this.rootKey]).length) ? result : void 0;
    }
  };
  var XmlAttributeComponent = class extends BaseXmlComponent {
    /**
    * Creates a new attribute component.
    *
    * @param root - The attribute data object
    */
    constructor(root) {
      super("_attr");
      _defineProperty(this, "root", void 0);
      _defineProperty(
        this,
        /** Optional mapping from property names to XML attribute names. */
        "xmlKeys",
        void 0
      );
      this.root = root;
    }
    /**
    * Converts the attribute data to an XML-serializable object.
    *
    * This method transforms the property names using xmlKeys (if defined)
    * and filters out undefined values.
    *
    * @param _ - Context (unused for attributes)
    * @returns Object with _attr key containing the mapped attributes
    */
    prepForXml(_) {
      const attrs = {};
      for (const key of Object.keys(this.root)) {
        const value = this.root[key];
        if (value !== void 0) {
          const newKey = this.xmlKeys && this.xmlKeys[key] || key;
          attrs[newKey] = value;
        }
      }
      return { _attr: attrs };
    }
  };
  var NextAttributeComponent = class extends BaseXmlComponent {
    /**
    * Creates a new NextAttributeComponent.
    *
    * @param root - Attribute payload with explicit key-value mappings
    */
    constructor(root) {
      super("_attr");
      _defineProperty(this, "root", void 0);
      this.root = root;
    }
    /**
    * Converts the attribute payload to an XML-serializable object.
    *
    * Extracts the key and value from each property and filters out
    * undefined values.
    *
    * @param _ - Context (unused for attributes)
    * @returns Object with _attr key containing the attributes
    */
    prepForXml(_) {
      const attrs = {};
      for (const { key, value } of Object.values(this.root)) {
        if (value === void 0) continue;
        if (key === "__proto__") Object.defineProperty(attrs, key, {
          value,
          enumerable: true,
          writable: true,
          configurable: true
        });
        else attrs[key] = value;
      }
      return { _attr: attrs };
    }
  };
  var Attributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        val: "w:val",
        color: "w:color",
        fill: "w:fill",
        space: "w:space",
        sz: "w:sz",
        type: "w:type",
        rsidR: "w:rsidR",
        rsidRPr: "w:rsidRPr",
        rsidSect: "w:rsidSect",
        w: "w:w",
        h: "w:h",
        top: "w:top",
        right: "w:right",
        bottom: "w:bottom",
        left: "w:left",
        header: "w:header",
        footer: "w:footer",
        gutter: "w:gutter",
        linePitch: "w:linePitch",
        pos: "w:pos"
      });
    }
  };
  function _objectWithoutPropertiesLoose(r, e) {
    if (null == r) return {};
    var t = {};
    for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
      if (e.includes(n)) continue;
      t[n] = r[n];
    }
    return t;
  }
  function _objectWithoutProperties(e, t) {
    if (null == e) return {};
    var o, r, i3 = _objectWithoutPropertiesLoose(e, t);
    if (Object.getOwnPropertySymbols) {
      var s = Object.getOwnPropertySymbols(e);
      for (r = 0; r < s.length; r++) o = s[r], t.includes(o) || {}.propertyIsEnumerable.call(e, o) && (i3[o] = e[o]);
    }
    return i3;
  }
  function ownKeys(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var o = Object.getOwnPropertySymbols(e);
      r && (o = o.filter(function(r2) {
        return Object.getOwnPropertyDescriptor(e, r2).enumerable;
      })), t.push.apply(t, o);
    }
    return t;
  }
  function _objectSpread2(e) {
    for (var r = 1; r < arguments.length; r++) {
      var t = null != arguments[r] ? arguments[r] : {};
      r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
        _defineProperty(e, r2, t[r2]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
        Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
      });
    }
    return e;
  }
  var _excluded$4 = ["elements"];
  var PREDEFINED_ENTITIES = /* @__PURE__ */ new Map([
    ["amp", "&"],
    ["lt", "<"],
    ["gt", ">"],
    ["quot", '"'],
    ["apos", "'"]
  ]);
  var ENTITY_REFERENCE = /&([^;]*);?/g;
  var decodeEntities = (raw) => raw.indexOf("&") === -1 ? raw : raw.replace(ENTITY_REFERENCE, (reference, name) => {
    if (!reference.endsWith(";")) throw new Error(`Invalid XML: "&" that starts no entity, in "${raw}"`);
    const predefined = PREDEFINED_ENTITIES.get(name);
    if (predefined !== void 0) return predefined;
    const codePoint = /^#x[0-9a-f]+$/i.test(name) ? parseInt(name.slice(2), 16) : /^#[0-9]+$/.test(name) ? parseInt(name.slice(1), 10) : NaN;
    if (!(codePoint > 0 && codePoint <= 1114111)) throw new Error(`Invalid XML: unknown entity "${reference}"`);
    return String.fromCodePoint(codePoint);
  });
  var isWhitespace = (char) => char === " " || char === "\n" || char === "	" || char === "\r";
  var DECLARATION_ATTRIBUTE = /([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
  var parseDeclarationAttributes = (body) => Object.fromEntries([...body.matchAll(DECLARATION_ATTRIBUTE)].map(([, name, doubleQuoted, singleQuoted]) => [name, doubleQuoted !== null && doubleQuoted !== void 0 ? doubleQuoted : singleQuoted]));
  var parseXml = (text, { keepWhitespaceText = false } = {}) => {
    const document2 = {};
    const open = [];
    let position = text.charCodeAt(0) === 65279 ? 1 : 0;
    while (position < text.length && isWhitespace(text[position])) position++;
    const append = (node) => {
      var _parent$elements;
      const parent = open.length === 0 ? document2 : open[open.length - 1];
      ((_parent$elements = parent.elements) !== null && _parent$elements !== void 0 ? _parent$elements : parent.elements = []).push(node);
    };
    const appendText = (raw) => {
      if (raw.trim() === "") {
        if (raw !== "" && keepWhitespaceText) append({
          type: "text",
          text: raw
        });
        return;
      }
      if (open.length === 0) throw new Error(`Invalid XML: text outside of the root element, "${raw.trim()}"`);
      append({
        type: "text",
        text: decodeEntities(raw)
      });
    };
    const indexOfOrThrow = (search, from, what) => {
      const index = text.indexOf(search, from);
      if (index === -1) throw new Error(`Invalid XML: ${what} that isn't closed`);
      return index;
    };
    while (position < text.length) {
      const tagStart = text.indexOf("<", position);
      appendText(text.slice(position, tagStart === -1 ? text.length : tagStart));
      if (tagStart === -1) break;
      if (text.startsWith("<?", tagStart)) {
        const end = indexOfOrThrow("?>", tagStart + 2, "processing instruction");
        const content = text.slice(tagStart + 2, end);
        const nameEnd = content.search(/\s/);
        const name = nameEnd === -1 ? content : content.slice(0, nameEnd);
        const body = nameEnd === -1 ? "" : content.slice(nameEnd).trimStart();
        if (name.toLowerCase() === "xml") {
          const attributes = parseDeclarationAttributes(body);
          document2.declaration = Object.keys(attributes).length > 0 ? { attributes } : {};
        } else append({
          type: "instruction",
          name,
          instruction: body
        });
        position = end + 2;
      } else if (text.startsWith("<!--", tagStart)) {
        const end = indexOfOrThrow("-->", tagStart + 4, "comment");
        const comment = text.slice(tagStart + 4, end);
        if (comment !== "") append({
          type: "comment",
          comment
        });
        position = end + 3;
      } else if (text.startsWith("<![CDATA[", tagStart)) {
        const end = indexOfOrThrow("]]>", tagStart + 9, "CDATA section");
        const cdata = text.slice(tagStart + 9, end);
        if (cdata !== "") append({
          type: "cdata",
          cdata
        });
        position = end + 3;
      } else if (text.startsWith("<!DOCTYPE", tagStart)) {
        let end = tagStart + 9;
        let quote;
        let inSubset = false;
        for (; end < text.length; end++) {
          const char = text[end];
          if (quote !== void 0) quote = char === quote ? void 0 : quote;
          else if (char === '"' || char === "'") quote = char;
          else if (char === "[") inSubset = true;
          else if (char === "]") inSubset = false;
          else if (char === ">" && !inSubset) break;
        }
        if (end === text.length) throw new Error("Invalid XML: DOCTYPE that isn't closed");
        append({
          type: "doctype",
          doctype: text.slice(tagStart + 9, end).replace(/^ /, "")
        });
        position = end + 1;
      } else if (text.startsWith("</", tagStart)) {
        const end = indexOfOrThrow(">", tagStart + 2, "closing tag");
        const name = text.slice(tagStart + 2, end).trimEnd();
        const element = open.pop();
        if ((element === null || element === void 0 ? void 0 : element.name) !== name) {
          var _element$name;
          throw new Error(`Invalid XML: closing tag </${name}> doesn't match <${(_element$name = element === null || element === void 0 ? void 0 : element.name) !== null && _element$name !== void 0 ? _element$name : ""}>`);
        }
        position = end + 1;
      } else position = parseStartTag(text, tagStart + 1, (element, selfClosing) => {
        append(element);
        if (!selfClosing) open.push(element);
      });
    }
    if (open.length > 0) throw new Error(`Invalid XML: <${open[open.length - 1].name}> isn't closed`);
    const { elements } = document2, rest = _objectWithoutProperties(document2, _excluded$4);
    return elements === void 0 ? rest : _objectSpread2(_objectSpread2({}, rest), {}, { elements });
  };
  var parseStartTag = (text, from, onElement) => {
    let nameEnd = from;
    while (nameEnd < text.length && !isWhitespace(text[nameEnd]) && text[nameEnd] !== "/" && text[nameEnd] !== ">") nameEnd++;
    const name = text.slice(from, nameEnd);
    if (name === "") throw new Error("Invalid XML: tag without a name");
    const attributes = [];
    let position = nameEnd;
    for (; ; ) {
      while (position < text.length && isWhitespace(text[position])) position++;
      if (position >= text.length) throw new Error(`Invalid XML: <${name}> that isn't closed`);
      if (text[position] === ">" || text.startsWith("/>", position)) {
        const selfClosing = text[position] === "/";
        onElement(_objectSpread2({
          type: "element",
          name
        }, attributes.length > 0 ? { attributes: Object.fromEntries(attributes) } : {}), selfClosing);
        return position + (selfClosing ? 2 : 1);
      }
      const equals = text.indexOf("=", position);
      const attributeName = text.slice(position, equals === -1 ? text.length : equals).trimEnd();
      if (equals === -1 || attributeName === "" || /[\s/>]/.test(attributeName)) throw new Error(`Invalid XML: attribute of <${name}> without a value`);
      let valueStart = equals + 1;
      while (valueStart < text.length && isWhitespace(text[valueStart])) valueStart++;
      const quote = text[valueStart];
      if (quote !== '"' && quote !== "'") throw new Error(`Invalid XML: value of ${attributeName} on <${name}> isn't quoted`);
      const valueEnd = text.indexOf(quote, valueStart + 1);
      if (valueEnd === -1) throw new Error(`Invalid XML: value of ${attributeName} on <${name}> isn't closed`);
      if (!attributes.some(([existing]) => existing === attributeName)) attributes.push([attributeName, decodeEntities(text.slice(valueStart + 1, valueEnd))]);
      position = valueEnd + 1;
    }
  };
  var ESCAPES = /* @__PURE__ */ new Map([
    ["&", "&amp;"],
    ['"', "&quot;"],
    ["'", "&apos;"],
    ["<", "&lt;"],
    [">", "&gt;"]
  ]);
  var escapeAll = (value) => value.replace(/[&"'<>\x00-\x08\x0B\x0C\x0E-\x1F]/g, (char) => {
    var _ESCAPES$get;
    return (_ESCAPES$get = ESCAPES.get(char)) !== null && _ESCAPES$get !== void 0 ? _ESCAPES$get : "";
  });
  var escapeText = (value) => value.replace(/[&<>\x00-\x08\x0B\x0C\x0E-\x1F]/g, (char) => {
    var _ESCAPES$get2;
    return (_ESCAPES$get2 = ESCAPES.get(char)) !== null && _ESCAPES$get2 !== void 0 ? _ESCAPES$get2 : "";
  });
  var escapeValue = (value) => typeof value === "string" ? escapeAll(value) : value;
  var writeText = (value) => value === void 0 ? "" : String(escapeValue(value));
  var write = (data, indent, indents, isLast, out) => {
    const name = Object.keys(data)[0];
    const values = name === void 0 ? void 0 : data[name];
    const start = out.length;
    out.push("");
    let attributes = "";
    let length = 0;
    const addAttributes = (attr) => {
      for (const key of Object.keys(attr)) attributes += ` ${key}="${String(escapeValue(attr[key]))}"`;
    };
    if (typeof values === "object") {
      if (values !== null) {
        const { _attr: attr, _cdata: cdata } = values;
        if (attr) addAttributes(attr);
        if (cdata) {
          out.push(`<![CDATA[${cdata.replace(/\]\]>/g, "]]]]><![CDATA[>")}]]>`);
          length++;
        }
        if (Array.isArray(values)) {
          let isStringContent = false;
          const childIndents = indents + indent;
          let lastStart = out.length;
          length++;
          for (const value of values) if (typeof value === "object") {
            if (Object.keys(value)[0] === "_attr") addAttributes(value._attr);
            else {
              lastStart = out.length;
              length++;
              write(value, indent, childIndents, false, out);
            }
          } else {
            out.length = lastStart;
            isStringContent = true;
            out.push(writeText(value));
          }
          if (!isStringContent) length++;
        }
      }
    } else {
      out.push(writeText(values));
      length++;
    }
    const open = indents + (name ? `<${name}` : "") + attributes + (length > 0 ? name ? ">" : "" : "/>") + (indent && length > 1 ? "\n" : "");
    if (length === 0) {
      out[start] = open + (indent ? "\n" : "");
      return;
    }
    out[start] = open;
    out.push((length > 1 ? indents : "") + (name ? `</${name}>` : "") + (indent && !isLast ? "\n" : ""));
  };
  var stringifyXmlable = (input, { indent = "", declaration } = {}) => {
    const items = Array.isArray(input) ? input : [input];
    const standalone = (declaration === null || declaration === void 0 ? void 0 : declaration.standalone) ? ` standalone="${escapeAll(declaration.standalone)}"` : "";
    const out = [declaration === void 0 ? "" : `<?xml version="1.0" encoding="${escapeAll(declaration.encoding || "UTF-8")}"${standalone}?>${indent ? "\n" : ""}`];
    items.forEach((item, i3) => write(item, indent, "", i3 === items.length - 1, out));
    return out.join("");
  };
  var stringifyAttributes = (attributes) => Object.entries(attributes !== null && attributes !== void 0 ? attributes : {}).flatMap(([key, value]) => value === void 0 || value === null ? [] : [` ${key}="${escapeAll(String(value))}"`]).join("");
  var stringifyNode = (node) => {
    switch (node.type) {
      case "element": {
        var _node$elements, _node$attributes;
        const elements = (_node$elements = node.elements) !== null && _node$elements !== void 0 ? _node$elements : [];
        const open = `<${node.name}${stringifyAttributes(node.attributes)}`;
        return elements.length > 0 || ((_node$attributes = node.attributes) === null || _node$attributes === void 0 ? void 0 : _node$attributes["xml:space"]) === "preserve" ? `${open}>${elements.map(stringifyNode).join("")}</${node.name}>` : `${open}/>`;
      }
      case "text":
        return escapeText(String(node.text));
      case "cdata":
        return `<![CDATA[${String(node.cdata).replace(/\]\]>/g, "]]]]><![CDATA[>")}]]>`;
      case "comment":
        return `<!--${node.comment}-->`;
      case "doctype":
        return `<!DOCTYPE ${node.doctype}>`;
      case "instruction":
        return `<?${node.name}${node.instruction ? ` ${node.instruction}` : ""}?>`;
      default:
        return "";
    }
  };
  var stringifyElement = (document2) => {
    var _document$elements;
    return (document2.declaration ? `<?xml${stringifyAttributes(document2.declaration.attributes)}?>` : "") + ((_document$elements = document2.elements) !== null && _document$elements !== void 0 ? _document$elements : []).map(stringifyNode).join("");
  };
  var convertToXmlComponent = (element) => {
    switch (element.type) {
      case void 0:
      case "element":
        const xmlComponent = new ImportedXmlComponent(element.name, element.attributes);
        const childElements2 = element.elements || [];
        for (const childElm of childElements2) {
          const child2 = convertToXmlComponent(childElm);
          if (child2 !== void 0) xmlComponent.push(child2);
        }
        return xmlComponent;
      case "text":
        return element.text;
      default:
        return;
    }
  };
  var ImportedXmlComponentAttributes = class extends XmlAttributeComponent {
  };
  var ImportedXmlComponent = class extends XmlComponent {
    /**
    * Parses an XML string and converts it to an ImportedXmlComponent tree.
    *
    * This static method is the primary way to import external XML content.
    * It parses the XML string into an {@link XmlElement} tree,
    * then converts that into a tree of XmlComponent objects.
    *
    * The component is for the parsed document, with the XML's element in it, and is written as that element, with no
    * element of its own around it.
    *
    * @param importedContent - The XML content as a string
    * @returns An ImportedXmlComponent representing the parsed XML
    *
    * @example
    * ```typescript
    * const xml = '<w:p><w:r><w:t>Hello</w:t></w:r></w:p>';
    * const component = ImportedXmlComponent.fromXmlString(xml);
    * ```
    */
    static fromXmlString(importedContent) {
      return convertToXmlComponent(parseXml(importedContent));
    }
    /**
    * Creates an ImportedXmlComponent.
    *
    * @param rootKey - The XML element name
    * @param _attr - Optional attributes for the root element
    */
    constructor(rootKey, _attr) {
      super(rootKey);
      if (_attr) this.root.push(new ImportedXmlComponentAttributes(_attr));
    }
    /**
    * Adds a child component or text to this element.
    *
    * @param xmlComponent - The child component or text string to add
    */
    push(xmlComponent) {
      this.root.push(xmlComponent);
    }
    /**
    * A component of no element, such as the one {@link fromXmlString} gives for the parsed document, is written as the
    * elements in it. Written as itself, it would be an `<undefined>` element, which Word can't open.
    *
    * The component itself is still returned, rather than its element, because code written for earlier versions takes
    * the element from its children.
    *
    * @internal
    */
    get writtenAs() {
      return this.rootKey === void 0 ? this.root.filter((child2) => typeof child2 !== "string") : void 0;
    }
    /**
    * Prepares this element for XML serialization. A component of no element written by itself, rather than among a
    * parent's children, such as by the formatter or by an earlier copy of docx, is written as the one element in it.
    *
    * @param context - The serialization context
    * @returns The XML-serializable object
    */
    prepForXml(context) {
      const parts = this.writtenAs;
      return (parts === null || parts === void 0 ? void 0 : parts.length) === 1 ? parts[0].prepForXml(context) : super.prepForXml(context);
    }
  };
  var ImportedRootElementAttributes = class extends XmlComponent {
    /**
    * Creates an ImportedRootElementAttributes component.
    *
    * @param _attr - The attributes object to pass through
    */
    constructor(_attr) {
      super("");
      _defineProperty(this, "_attr", void 0);
      this._attr = _attr;
    }
    /**
    * Prepares the attributes for XML serialization.
    *
    * @param _ - Context (unused)
    * @returns Object with _attr key containing the raw attributes
    */
    prepForXml(_) {
      return { _attr: this._attr };
    }
  };
  var InitializableXmlComponent = class extends XmlComponent {
    /**
    * Creates a new InitializableXmlComponent.
    *
    * @param rootKey - The XML element name
    * @param initComponent - Optional component to copy children from
    */
    constructor(rootKey, initComponent) {
      super(rootKey);
      if (initComponent) this.root = initComponent.root;
    }
  };
  var decimalNumber = (val) => {
    if (!Number.isFinite(val)) throw new Error(`Invalid value '${val}' specified. Must be an integer.`);
    return Math.floor(val);
  };
  var unsignedDecimalNumber = (val) => {
    const value = decimalNumber(val);
    if (value < 0) throw new Error(`Invalid value '${val}' specified. Must be a positive integer.`);
    return value;
  };
  var hexBinary = (val, length) => {
    const expectedLength = length * 2;
    if (val.length !== expectedLength || isNaN(Number(`0x${val}`))) throw new Error(`Invalid hex value '${val}'. Expected ${expectedLength} digit hex value`);
    return val;
  };
  var uCharHexNumber = (val) => hexBinary(val, 1);
  var universalMeasureValue = (val) => {
    const unit = val.slice(-2);
    const amount = val.substring(0, val.length - 2);
    return `${Number(amount)}${unit}`;
  };
  var TWIPS_PER_UNIT = {
    in: 1440,
    cm: 1440 / 2.54,
    mm: 1440 / 25.4,
    pt: 20,
    pc: 240,
    pi: 240
  };
  var universalMeasureToTwips = (val) => {
    if (typeof val === "number") return val;
    const unit = val.slice(-2);
    const amount = Number(val.substring(0, val.length - 2));
    const twipsPerUnit = TWIPS_PER_UNIT[unit];
    if (twipsPerUnit === void 0 || Number.isNaN(amount)) throw new Error(`Invalid universal measure '${val}'. Expected a number followed by mm, cm, in, pt, pc or pi.`);
    return amount * twipsPerUnit;
  };
  var positiveUniversalMeasureValue = (val) => {
    const value = universalMeasureValue(val);
    if (parseFloat(value) < 0) throw new Error(`Invalid value '${value}' specified. Expected a positive number.`);
    return value;
  };
  var hexColorValue = (val) => {
    if (val === "auto") return val;
    return hexBinary(val.charAt(0) === "#" ? val.substring(1) : val, 3);
  };
  var signedTwipsMeasureValue = (val) => typeof val === "string" ? universalMeasureValue(val) : decimalNumber(val);
  var hpsMeasureValue = (val) => typeof val === "string" ? positiveUniversalMeasureValue(val) : unsignedDecimalNumber(val);
  var twipsMeasureValue = (val) => typeof val === "string" ? positiveUniversalMeasureValue(val) : unsignedDecimalNumber(val);
  var percentageValue = (val) => {
    const percent = val.substring(0, val.length - 1);
    return `${Number(percent)}%`;
  };
  var measurementOrPercentValue = (val) => {
    if (typeof val === "number") return decimalNumber(val);
    return val.slice(-1) === "%" ? percentageValue(val) : universalMeasureValue(val);
  };
  var eighthPointMeasureValue = unsignedDecimalNumber;
  var pointMeasureValue = unsignedDecimalNumber;
  var dateTimeValue = (val) => val.toISOString();
  var OnOffElement = class extends XmlComponent {
    /**
    * Creates an OnOffElement.
    *
    * @param name - The XML element name (e.g., "w:b", "w:i")
    * @param val - The boolean value (defaults to true)
    */
    constructor(name, val = true) {
      super(name);
      if (val !== true) this.root.push(new Attributes({ val }));
    }
  };
  var HpsMeasureElement = class extends XmlComponent {
    /**
    * Creates an HpsMeasureElement.
    *
    * @param name - The XML element name
    * @param val - The measurement value (number in half-points or string with units)
    */
    constructor(name, val) {
      super(name);
      this.root.push(new Attributes({ val: hpsMeasureValue(val) }));
    }
  };
  var EmptyElement = class extends XmlComponent {
  };
  var StringValueElement = class extends XmlComponent {
    /**
    * Creates a StringValueElement.
    *
    * @param name - The XML element name
    * @param val - The string value
    */
    constructor(name, val) {
      super(name);
      this.root.push(new Attributes({ val }));
    }
  };
  var createStringElement = (name, value) => new BuilderElement({
    name,
    attributes: { value: {
      key: "w:val",
      value
    } }
  });
  var NumberValueElement = class extends XmlComponent {
    /**
    * Creates a NumberValueElement.
    *
    * @param name - The XML element name
    * @param val - The numeric value
    */
    constructor(name, val) {
      super(name);
      this.root.push(new Attributes({ val }));
    }
  };
  var StringContainer = class extends XmlComponent {
    /**
    * Creates a StringContainer.
    *
    * @param name - The XML element name
    * @param val - The text content
    */
    constructor(name, val) {
      super(name);
      this.root.push(val);
    }
  };
  var BuilderElement = class extends XmlComponent {
    /**
    * Creates a BuilderElement with the specified configuration.
    *
    * @param config - Element configuration
    * @param config.name - The XML element name
    * @param config.attributes - Optional attributes with explicit key-value pairs
    * @param config.children - Optional child elements
    */
    constructor({ name, attributes, children }) {
      super(name);
      if (attributes) this.root.push(new NextAttributeComponent(attributes));
      if (children) this.root.push(...children);
    }
  };
  var AlignmentType = {
    /** Align Start: the left in a left-to-right paragraph, and the right in a `bidirectional` (right-to-left) paragraph */
    START: "start",
    /** Align Center */
    CENTER: "center",
    /** Align End: the right in a left-to-right paragraph, and the left in a `bidirectional` (right-to-left) paragraph */
    END: "end",
    /** Justified */
    BOTH: "both",
    /** Medium Kashida Length */
    MEDIUM_KASHIDA: "mediumKashida",
    /** Distribute All Characters Equally */
    DISTRIBUTE: "distribute",
    /** Align to List Tab */
    NUM_TAB: "numTab",
    /** Widest Kashida Length */
    HIGH_KASHIDA: "highKashida",
    /** Low Kashida Length */
    LOW_KASHIDA: "lowKashida",
    /** Thai Language Justification */
    THAI_DISTRIBUTE: "thaiDistribute",
    /** Align Left: a paragraph stays on the left of the page even when it is `bidirectional` (right-to-left) */
    LEFT: "left",
    /** Align Right: a paragraph stays on the right of the page even when it is `bidirectional` (right-to-left) */
    RIGHT: "right",
    /** Justified */
    JUSTIFIED: "both"
  };
  var createAlignment = (type) => new BuilderElement({
    name: "w:jc",
    attributes: { val: {
      key: "w:val",
      value: type
    } }
  });
  var COLOR_OOXML_NAMES = {
    dark1: "dk1",
    light1: "lt1",
    dark2: "dk2",
    light2: "lt2",
    accent1: "accent1",
    accent2: "accent2",
    accent3: "accent3",
    accent4: "accent4",
    accent5: "accent5",
    accent6: "accent6",
    hyperlink: "hlink",
    followedHyperlink: "folHlink"
  };
  var OFFICE_COLORS = {
    dark2: "44546A",
    light2: "E7E6E6",
    accent1: "4472C4",
    accent2: "ED7D31",
    accent3: "A5A5A5",
    accent4: "FFC000",
    accent5: "5B9BD5",
    accent6: "70AD47",
    hyperlink: "0563C1",
    followedHyperlink: "954F72"
  };
  var OFFICE_SYSTEM_COLORS = {
    dark1: {
      value: "windowText",
      lastColor: "000000"
    },
    light1: {
      value: "window",
      lastColor: "FFFFFF"
    }
  };
  var rgbColorValue = (name, color) => {
    if (color === "auto") throw new Error(`Invalid theme color ${name} 'auto'. Expected 6 digit hex value`);
    return hexColorValue(color);
  };
  var themeColorValues = (colors = {}) => Object.fromEntries(Object.keys(COLOR_OOXML_NAMES).map((name) => {
    const color = colors[name];
    const office = name === "dark1" || name === "light1" ? OFFICE_SYSTEM_COLORS[name].lastColor : OFFICE_COLORS[name];
    return [name, color === void 0 ? office : rgbColorValue(name, color)];
  }));
  var createRgbColor = (name, color) => new BuilderElement({
    name: "a:srgbClr",
    attributes: { value: {
      key: "val",
      value: rgbColorValue(name, color)
    } }
  });
  var createColor = (name, colors) => {
    const color = colors[name];
    const system = name === "dark1" || name === "light1" ? OFFICE_SYSTEM_COLORS[name] : void 0;
    return new BuilderElement({
      name: `a:${COLOR_OOXML_NAMES[name]}`,
      children: [color === void 0 && system ? new BuilderElement({
        name: "a:sysClr",
        attributes: {
          value: {
            key: "val",
            value: system.value
          },
          lastColor: {
            key: "lastClr",
            value: system.lastColor
          }
        }
      }) : createRgbColor(name, color !== null && color !== void 0 ? color : OFFICE_COLORS[name])]
    });
  };
  var createColorScheme = (name, colors = {}) => new BuilderElement({
    name: "a:clrScheme",
    attributes: { name: {
      key: "name",
      value: name
    } },
    children: Object.keys(COLOR_OOXML_NAMES).map((color) => createColor(color, colors))
  });
  var THEME_COLOR_NAMES = /* @__PURE__ */ new Set([
    "dark1",
    "light1",
    "dark2",
    "light2",
    "accent1",
    "accent2",
    "accent3",
    "accent4",
    "accent5",
    "accent6",
    "hyperlink",
    "followedHyperlink"
  ]);
  var THEME_COLOR_SUGGESTIONS = /* @__PURE__ */ new Map([
    ["dk1", "dark1"],
    ["lt1", "light1"],
    ["dk2", "dark2"],
    ["lt2", "light2"],
    ["hlink", "hyperlink"],
    ["folHlink", "followedHyperlink"],
    ["text1", "dark1"],
    ["background1", "light1"],
    ["text2", "dark2"],
    ["background2", "light2"]
  ]);
  var changeValue = (value, option) => {
    if (!(value >= 0 && value <= 100)) throw new Error(`Invalid ${option} ${value}. Expected a number from 0 to 100`);
    return Math.round(255 * (1 - value / 100));
  };
  var themeColorChange = ({ theme, lighter, darker }) => {
    if (!THEME_COLOR_NAMES.has(theme)) {
      const suggestion = THEME_COLOR_SUGGESTIONS.get(theme);
      throw new Error(`Invalid theme color "${theme}". ${suggestion ? `Did you mean "${suggestion}"?` : `Expected one of ${[...THEME_COLOR_NAMES].join(", ")}`}`);
    }
    if (lighter !== void 0 && darker !== void 0) throw new Error("Invalid theme color. Expected lighter or darker, not both");
    const tint = lighter === void 0 ? void 0 : changeValue(lighter, "lighter");
    const shade = darker === void 0 ? void 0 : changeValue(darker, "darker");
    return {
      tint: tint === 255 ? void 0 : tint,
      shade: shade === 255 ? void 0 : shade
    };
  };
  var toHsl = (hex) => {
    const [red, green, blue] = [
      0,
      2,
      4
    ].map((index) => parseInt(hex.slice(index, index + 2), 16) / 255);
    const max3 = Math.max(red, green, blue);
    const min = Math.min(red, green, blue);
    const lightness = (max3 + min) / 2;
    const range = max3 - min;
    if (range === 0) return {
      hue: 0,
      saturation: 0,
      lightness
    };
    return {
      hue: (max3 === red ? ((green - blue) / range + 6) % 6 : max3 === green ? (blue - red) / range + 2 : (red - green) / range + 4) * 60,
      saturation: range / (1 - Math.abs(2 * lightness - 1)),
      lightness
    };
  };
  var toHex = ({ hue, saturation, lightness }) => {
    const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
    const second = chroma * (1 - Math.abs(hue / 60 % 2 - 1));
    const [red, green, blue] = hue < 60 ? [
      chroma,
      second,
      0
    ] : hue < 120 ? [
      second,
      chroma,
      0
    ] : hue < 180 ? [
      0,
      chroma,
      second
    ] : hue < 240 ? [
      0,
      second,
      chroma
    ] : hue < 300 ? [
      second,
      0,
      chroma
    ] : [
      chroma,
      0,
      second
    ];
    const lowest = lightness - chroma / 2;
    return [
      red,
      green,
      blue
    ].map((value) => Math.floor((value + lowest) * 255 + 1e-9).toString(16).padStart(2, "0")).join("").toUpperCase();
  };
  var applyChange = (hex, { tint, shade }) => {
    if (tint === void 0 && shade === void 0) return hex;
    const hsl = toHsl(hex);
    const lightness = tint === void 0 ? hsl.lightness * shade / 255 : hsl.lightness * tint / 255 + (1 - tint / 255);
    return toHex(_objectSpread2(_objectSpread2({}, hsl), {}, { lightness }));
  };
  var hexByte = (value) => value === void 0 ? void 0 : value.toString(16).padStart(2, "0").toUpperCase();
  var checkColor = (color) => typeof color === "string" ? {
    type: "hex",
    value: hexColorValue(color)
  } : {
    type: "theme",
    color,
    change: themeColorChange(color)
  };
  var colorValues = (checked, colors) => checked.type === "hex" ? { color: checked.value } : {
    color: applyChange(colors[checked.color.theme], checked.change),
    theme: checked.color.theme,
    tint: hexByte(checked.change.tint),
    shade: hexByte(checked.change.shade)
  };
  var OFFICE_THEME_COLORS = themeColorValues();
  var ColorAttributeComponent = class extends BaseXmlComponent {
    /**
    * @throws If a color isn't valid
    */
    constructor(attributes) {
      super("_attr");
      _defineProperty(this, "attributes", void 0);
      this.attributes = attributes.map((attribute2) => "keys" in attribute2 ? {
        keys: attribute2.keys,
        color: attribute2.color === void 0 ? void 0 : checkColor(attribute2.color)
      } : attribute2);
    }
    prepForXml(context) {
      var _context$file$Theme$C, _context$file;
      const themeColors = (_context$file$Theme$C = (_context$file = context.file) === null || _context$file === void 0 || (_context$file = _context$file.Theme) === null || _context$file === void 0 ? void 0 : _context$file.Colors) !== null && _context$file$Theme$C !== void 0 ? _context$file$Theme$C : OFFICE_THEME_COLORS;
      const entries = this.attributes.flatMap((attribute2) => {
        if (!("keys" in attribute2)) return [[attribute2.key, attribute2.value]];
        if (attribute2.color === void 0) return [];
        const { keys } = attribute2;
        const values = colorValues(attribute2.color, themeColors);
        return [
          [keys.color, values.color],
          [keys.theme, values.theme],
          [keys.tint, values.tint],
          [keys.shade, values.shade]
        ];
      });
      return { _attr: Object.fromEntries(entries.filter(([, value]) => value !== void 0)) };
    }
  };
  var ColorElement = class extends XmlComponent {
    constructor(name, attributes) {
      super(name);
      this.root.push(new ColorAttributeComponent(attributes));
    }
  };
  var createColorElement = (name, attributes) => new ColorElement(name, attributes);
  var COLOR_ATTRIBUTES = {
    color: "w:color",
    theme: "w:themeColor",
    tint: "w:themeTint",
    shade: "w:themeShade"
  };
  var createBorderElement = (elementName, { color, size, space, style }) => createColorElement(elementName, [
    {
      key: "w:val",
      value: style
    },
    {
      keys: COLOR_ATTRIBUTES,
      color
    },
    {
      key: "w:sz",
      value: size === void 0 ? void 0 : eighthPointMeasureValue(size)
    },
    {
      key: "w:space",
      value: space === void 0 ? void 0 : pointMeasureValue(space)
    }
  ]);
  var BorderStyle = {
    /** a single line */
    SINGLE: "single",
    /** a line with a series of alternating thin and thick strokes */
    DASH_DOT_STROKED: "dashDotStroked",
    /** a dashed line */
    DASHED: "dashed",
    /** a dashed line with small gaps */
    DASH_SMALL_GAP: "dashSmallGap",
    /** a line with alternating dots and dashes */
    DOT_DASH: "dotDash",
    /** a line with a repeating dot - dot - dash sequence */
    DOT_DOT_DASH: "dotDotDash",
    /** a dotted line */
    DOTTED: "dotted",
    /** a double line */
    DOUBLE: "double",
    /** a double wavy line */
    DOUBLE_WAVE: "doubleWave",
    /** an inset set of lines */
    INSET: "inset",
    /** no border */
    NIL: "nil",
    /** no border */
    NONE: "none",
    /** an outset set of lines */
    OUTSET: "outset",
    /** a single line */
    THICK: "thick",
    /** a thick line contained within a thin line with a large-sized intermediate gap */
    THICK_THIN_LARGE_GAP: "thickThinLargeGap",
    /** a thick line contained within a thin line with a medium-sized intermediate gap */
    THICK_THIN_MEDIUM_GAP: "thickThinMediumGap",
    /** a thick line contained within a thin line with a small intermediate gap */
    THICK_THIN_SMALL_GAP: "thickThinSmallGap",
    /** a thin line contained within a thick line with a large-sized intermediate gap */
    THIN_THICK_LARGE_GAP: "thinThickLargeGap",
    /** a thick line contained within a thin line with a medium-sized intermediate gap */
    THIN_THICK_MEDIUM_GAP: "thinThickMediumGap",
    /** a thick line contained within a thin line with a small intermediate gap */
    THIN_THICK_SMALL_GAP: "thinThickSmallGap",
    /** a thin-thick-thin line with a large gap */
    THIN_THICK_THIN_LARGE_GAP: "thinThickThinLargeGap",
    /** a thin-thick-thin line with a medium gap */
    THIN_THICK_THIN_MEDIUM_GAP: "thinThickThinMediumGap",
    /** a thin-thick-thin line with a small gap */
    THIN_THICK_THIN_SMALL_GAP: "thinThickThinSmallGap",
    /** a three-staged gradient line, getting darker towards the paragraph */
    THREE_D_EMBOSS: "threeDEmboss",
    /** a three-staged gradient like, getting darker away from the paragraph */
    THREE_D_ENGRAVE: "threeDEngrave",
    /** a triple line */
    TRIPLE: "triple",
    /** a wavy line */
    WAVE: "wave"
  };
  var Border = class extends IgnoreIfEmptyXmlComponent {
    constructor(options) {
      super("w:pBdr");
      if (options.top) this.root.push(createBorderElement("w:top", options.top));
      if (options.left) this.root.push(createBorderElement("w:left", options.left));
      if (options.bottom) this.root.push(createBorderElement("w:bottom", options.bottom));
      if (options.right) this.root.push(createBorderElement("w:right", options.right));
      if (options.between) this.root.push(createBorderElement("w:between", options.between));
    }
  };
  var ThematicBreak = class extends Border {
    /**
    * @param borders - The paragraph's other borders. A `bottom` among them, as in a paragraph's `border`, gives way to
    * the line
    */
    constructor(borders = {}) {
      super(_objectSpread2(_objectSpread2({}, borders), {}, { bottom: {
        color: "auto",
        space: 1,
        style: BorderStyle.SINGLE,
        size: 6
      } }));
    }
  };
  var createIndent = ({ start, end, left, right, hanging, firstLine, firstLineChars }) => new BuilderElement({
    name: "w:ind",
    attributes: {
      start: {
        key: "w:start",
        value: start === void 0 ? void 0 : signedTwipsMeasureValue(start)
      },
      end: {
        key: "w:end",
        value: end === void 0 ? void 0 : signedTwipsMeasureValue(end)
      },
      left: {
        key: "w:left",
        value: left === void 0 ? void 0 : signedTwipsMeasureValue(left)
      },
      right: {
        key: "w:right",
        value: right === void 0 ? void 0 : signedTwipsMeasureValue(right)
      },
      hanging: {
        key: "w:hanging",
        value: hanging === void 0 ? void 0 : twipsMeasureValue(hanging)
      },
      firstLine: {
        key: "w:firstLine",
        value: firstLine === void 0 ? void 0 : twipsMeasureValue(firstLine)
      },
      firstLineChars: {
        key: "w:firstLineChars",
        value: firstLineChars === void 0 ? void 0 : decimalNumber(firstLineChars)
      }
    }
  });
  var createBreak = () => new BuilderElement({ name: "w:br" });
  var FieldCharacterType = {
    BEGIN: "begin",
    END: "end",
    SEPARATE: "separate"
  };
  var createFieldChar = (type, dirty, locked) => new BuilderElement({
    name: "w:fldChar",
    attributes: {
      type: {
        key: "w:fldCharType",
        value: type
      },
      dirty: {
        key: "w:dirty",
        value: dirty
      },
      locked: {
        key: "w:fldLock",
        value: locked
      }
    }
  });
  var createBegin = (dirty, locked) => createFieldChar(FieldCharacterType.BEGIN, dirty, locked);
  var dirtyWithoutPageNumbers = /* @__PURE__ */ new WeakSet();
  var BeginDirtyWithoutPageNumbers = class extends BuilderElement {
    constructor() {
      super({
        name: "w:fldChar",
        attributes: {
          type: {
            key: "w:fldCharType",
            value: FieldCharacterType.BEGIN
          },
          dirty: {
            key: "w:dirty",
            value: true
          }
        }
      });
    }
    prepForXml(context) {
      const xml = super.prepForXml(context);
      dirtyWithoutPageNumbers.add(xml);
      return xml;
    }
  };
  var createBeginDirtyWithoutPageNumbers = () => new BeginDirtyWithoutPageNumbers();
  var isDirtyWithoutPageNumbers = (element) => typeof element === "object" && element !== null && dirtyWithoutPageNumbers.has(element);
  var createSeparate = (dirty) => createFieldChar(FieldCharacterType.SEPARATE, dirty);
  var createEnd = (dirty) => createFieldChar(FieldCharacterType.END, dirty);
  var SpaceType = {
    DEFAULT: "default",
    PRESERVE: "preserve"
  };
  var TextAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", { space: "xml:space" });
    }
  };
  var Page = class extends XmlComponent {
    constructor() {
      super("w:instrText");
      this.root.push(new TextAttributes({ space: SpaceType.PRESERVE }));
      this.root.push("PAGE");
    }
  };
  var NumberOfPages = class extends XmlComponent {
    constructor() {
      super("w:instrText");
      this.root.push(new TextAttributes({ space: SpaceType.PRESERVE }));
      this.root.push("NUMPAGES");
    }
  };
  var NumberOfPagesSection = class extends XmlComponent {
    constructor() {
      super("w:instrText");
      this.root.push(new TextAttributes({ space: SpaceType.PRESERVE }));
      this.root.push("SECTIONPAGES");
    }
  };
  var CurrentSection = class extends XmlComponent {
    constructor() {
      super("w:instrText");
      this.root.push(new TextAttributes({ space: SpaceType.PRESERVE }));
      this.root.push("SECTION");
    }
  };
  var createShading = ({ fill, color, type }) => createColorElement("w:shd", [
    {
      keys: {
        color: "w:fill",
        theme: "w:themeFill",
        tint: "w:themeFillTint",
        shade: "w:themeFillShade"
      },
      color: fill
    },
    {
      keys: COLOR_ATTRIBUTES,
      color
    },
    {
      key: "w:val",
      value: type !== null && type !== void 0 ? type : ShadingType.CLEAR
    }
  ]);
  var ShadingType = {
    /** Clear shading - no pattern, fill color only */
    CLEAR: "clear",
    DIAGONAL_CROSS: "diagCross",
    DIAGONAL_STRIPE: "diagStripe",
    HORIZONTAL_CROSS: "horzCross",
    HORIZONTAL_STRIPE: "horzStripe",
    NIL: "nil",
    PERCENT_5: "pct5",
    PERCENT_10: "pct10",
    PERCENT_12: "pct12",
    PERCENT_15: "pct15",
    PERCENT_20: "pct20",
    PERCENT_25: "pct25",
    PERCENT_30: "pct30",
    PERCENT_35: "pct35",
    PERCENT_37: "pct37",
    PERCENT_40: "pct40",
    PERCENT_45: "pct45",
    PERCENT_50: "pct50",
    PERCENT_55: "pct55",
    PERCENT_60: "pct60",
    PERCENT_62: "pct62",
    PERCENT_65: "pct65",
    PERCENT_70: "pct70",
    PERCENT_75: "pct75",
    PERCENT_80: "pct80",
    PERCENT_85: "pct85",
    PERCENT_87: "pct87",
    PERCENT_90: "pct90",
    PERCENT_95: "pct95",
    REVERSE_DIAGONAL_STRIPE: "reverseDiagStripe",
    SOLID: "solid",
    THIN_DIAGONAL_CROSS: "thinDiagCross",
    THIN_DIAGONAL_STRIPE: "thinDiagStripe",
    THIN_HORIZONTAL_CROSS: "thinHorzCross",
    THIN_REVERSE_DIAGONAL_STRIPE: "thinReverseDiagStripe",
    THIN_VERTICAL_STRIPE: "thinVertStripe",
    VERTICAL_STRIPE: "vertStripe"
  };
  var ChangeAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        id: "w:id",
        author: "w:author",
        date: "w:date"
      });
    }
  };
  var DeletionTrackChange = class extends XmlComponent {
    constructor(options) {
      super("w:del");
      this.root.push(new ChangeAttributes({
        id: options.id,
        author: options.author,
        date: options.date
      }));
    }
  };
  var InsertionTrackChange = class extends XmlComponent {
    constructor(options) {
      super("w:ins");
      this.root.push(new ChangeAttributes({
        id: options.id,
        author: options.author,
        date: options.date
      }));
    }
  };
  var createEastAsianLayout = ({ twoLinesInOne, brackets, horizontalInVertical, fitToLine, group }) => new BuilderElement({
    name: "w:eastAsianLayout",
    attributes: {
      id: {
        key: "w:id",
        value: group === void 0 ? void 0 : decimalNumber(group)
      },
      combine: {
        key: "w:combine",
        value: twoLinesInOne
      },
      combineBrackets: {
        key: "w:combineBrackets",
        value: brackets
      },
      vert: {
        key: "w:vert",
        value: horizontalInVertical
      },
      vertCompress: {
        key: "w:vertCompress",
        value: fitToLine
      }
    }
  });
  var EmphasisMarkType = {
    /** Dot emphasis mark */
    DOT: "dot"
  };
  var createEmphasisMark = (emphasisMarkType = EmphasisMarkType.DOT) => new BuilderElement({
    name: "w:em",
    attributes: { val: {
      key: "w:val",
      value: emphasisMarkType
    } }
  });
  var urlAlphabet = "57X6y3wQZNzYjJB2L_10pxbackgroundhimselfUTF-8DEMOGRAPHICSVqvt4KW9";
  var customAlphabet = (alphabet, defaultSize = 21) => {
    return (size = defaultSize) => {
      let id = "";
      let i3 = size | 0;
      while (i3-- > 0) id += alphabet[Math.random() * alphabet.length | 0];
      return id;
    };
  };
  var nanoid = (size = 21) => {
    let id = "";
    let i3 = size | 0;
    while (i3-- > 0) id += urlAlphabet[Math.random() * 64 | 0];
    return id;
  };
  var paddedWords = (data) => {
    const words = new Int32Array(Math.ceil((data.length + 9) / 64) * 16);
    for (let index = 0; index < data.length; index++) words[index >> 2] |= data[index] << 24 - (index & 3) * 8;
    words[data.length >> 2] |= 128 << 24 - (data.length & 3) * 8;
    words[words.length - 2] = Math.floor(data.length / 536870912);
    words[words.length - 1] = data.length * 8;
    return words;
  };
  var bytesOfWords = (words) => {
    const bytes = new Uint8Array(words.length * 4);
    for (let index = 0; index < bytes.length; index++) bytes[index] = words[index >> 2] >>> 24 - (index & 3) * 8;
    return bytes;
  };
  var rotateLeft = (word, bits3) => word << bits3 | word >>> 32 - bits3;
  var rotateRight = (word, bits3) => word >>> bits3 | word << 32 - bits3;
  var SHA1_INITIAL_HASH = [
    1732584193,
    4023233417,
    2562383102,
    271733878,
    3285377520
  ];
  var SHA1_ROUND_CONSTANTS = Int32Array.of(1518500249, 1859775393, 2400959708, 3395469782);
  var sha1Schedule = /* @__PURE__ */ new Int32Array(80);
  var sha1 = (data) => {
    const words = paddedWords(data);
    const schedule = sha1Schedule;
    let [h0, h1, h2, h3, h4] = SHA1_INITIAL_HASH;
    for (let block = 0; block < words.length; block += 16) {
      schedule.set(words.subarray(block, block + 16));
      for (let t = 16; t < 80; t++) schedule[t] = rotateLeft(schedule[t - 3] ^ schedule[t - 8] ^ schedule[t - 14] ^ schedule[t - 16], 1);
      let [a, b, c, d, e] = [
        h0,
        h1,
        h2,
        h3,
        h4
      ];
      for (let t = 0; t < 80; t++) {
        const f = t < 20 ? b & c | ~b & d : t >= 40 && t < 60 ? b & c | b & d | c & d : b ^ c ^ d;
        const next = rotateLeft(a, 5) + f + e + SHA1_ROUND_CONSTANTS[Math.floor(t / 20)] + schedule[t] | 0;
        e = d;
        d = c;
        c = rotateLeft(b, 30);
        b = a;
        a = next;
      }
      [h0, h1, h2, h3, h4] = [
        h0 + a | 0,
        h1 + b | 0,
        h2 + c | 0,
        h3 + d | 0,
        h4 + e | 0
      ];
    }
    return bytesOfWords([
      h0,
      h1,
      h2,
      h3,
      h4
    ]);
  };
  var SHA256_ROUND_CONSTANTS = Int32Array.of(1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298);
  var SHA256_INITIAL_HASH = [
    1779033703,
    3144134277,
    1013904242,
    2773480762,
    1359893119,
    2600822924,
    528734635,
    1541459225
  ];
  var sha256Schedule = /* @__PURE__ */ new Int32Array(64);
  var sha256 = (data) => {
    const words = paddedWords(data);
    const schedule = sha256Schedule;
    let [h0, h1, h2, h3, h4, h5, h6, h7] = SHA256_INITIAL_HASH;
    for (let block = 0; block < words.length; block += 16) {
      schedule.set(words.subarray(block, block + 16));
      for (let t = 16; t < 64; t++) {
        const early = schedule[t - 15];
        const late = schedule[t - 2];
        schedule[t] = schedule[t - 16] + (rotateRight(early, 7) ^ rotateRight(early, 18) ^ early >>> 3) + schedule[t - 7] + (rotateRight(late, 17) ^ rotateRight(late, 19) ^ late >>> 10);
      }
      let [a, b, c, d, e, f, g, h] = [
        h0,
        h1,
        h2,
        h3,
        h4,
        h5,
        h6,
        h7
      ];
      for (let t = 0; t < 64; t++) {
        const first = h + (rotateRight(e, 6) ^ rotateRight(e, 11) ^ rotateRight(e, 25)) + (e & f ^ ~e & g) + SHA256_ROUND_CONSTANTS[t] + schedule[t] | 0;
        const second = (rotateRight(a, 2) ^ rotateRight(a, 13) ^ rotateRight(a, 22)) + (a & b ^ a & c ^ b & c) | 0;
        h = g;
        g = f;
        f = e;
        e = d + first | 0;
        d = c;
        c = b;
        b = a;
        a = first + second | 0;
      }
      [h0, h1, h2, h3, h4, h5, h6, h7] = [
        h0 + a | 0,
        h1 + b | 0,
        h2 + c | 0,
        h3 + d | 0,
        h4 + e | 0,
        h5 + f | 0,
        h6 + g | 0,
        h7 + h | 0
      ];
    }
    return bytesOfWords([
      h0,
      h1,
      h2,
      h3,
      h4,
      h5,
      h6,
      h7
    ]);
  };
  var convertInchesToTwip = (inches) => Math.floor(inches * 72 * 20);
  var uniqueNumericIdCreator = (initial = 0) => {
    let currentCount = initial;
    return () => ++currentCount;
  };
  var abstractNumUniqueNumericIdGen = () => uniqueNumericIdCreator();
  var concreteNumUniqueNumericIdGen = () => uniqueNumericIdCreator(1);
  var docPropertiesUniqueNumericIdGen = () => uniqueNumericIdCreator();
  var docPropertiesUniqueNumericId = docPropertiesUniqueNumericIdGen();
  var bookmarkUniqueNumericIdGen = () => uniqueNumericIdCreator();
  var bookmarkUniqueNumericId = bookmarkUniqueNumericIdGen();
  var fitTextUniqueNumericIdGen = uniqueNumericIdCreator();
  var fitTextUniqueNumericId = () => -fitTextUniqueNumericIdGen();
  var uniqueId = () => nanoid().toLowerCase();
  var hashedId = (data) => Array.from(sha1(typeof data === "string" ? encodeUtf8(data) : ArrayBuffer.isView(data) ? data : new Uint8Array(data)), (byte) => byte.toString(16).padStart(2, "0")).join("");
  var generateUuidPart = (count) => customAlphabet("1234567890abcdef", count)();
  var uniqueUuid = () => `${generateUuidPart(8)}-${generateUuidPart(4)}-${generateUuidPart(4)}-${generateUuidPart(4)}-${generateUuidPart(12)}`;
  var encodeUtf8 = (str) => new Uint8Array(new TextEncoder().encode(str));
  var createFitText = ({ width, group }) => new BuilderElement({
    name: "w:fitText",
    attributes: {
      val: {
        key: "w:val",
        value: Math.round(universalMeasureToTwips(twipsMeasureValue(width)))
      },
      id: {
        key: "w:id",
        value: group === void 0 ? fitTextUniqueNumericId() : decimalNumber(group)
      }
    }
  });
  var CharacterSpacing = class extends XmlComponent {
    constructor(value) {
      super("w:spacing");
      this.root.push(new Attributes({ val: signedTwipsMeasureValue(value) }));
    }
  };
  var Color = class extends XmlComponent {
    constructor(color) {
      super("w:color");
      this.root.push(new ColorAttributeComponent([{
        keys: _objectSpread2(_objectSpread2({}, COLOR_ATTRIBUTES), {}, { color: "w:val" }),
        color
      }]));
    }
  };
  var Highlight = class extends XmlComponent {
    constructor(color) {
      super("w:highlight");
      this.root.push(new Attributes({ val: color }));
    }
  };
  var createLanguageComponent = (options) => new BuilderElement({
    name: "w:lang",
    attributes: {
      value: {
        key: "w:val",
        value: options.value
      },
      eastAsia: {
        key: "w:eastAsia",
        value: options.eastAsia
      },
      bidirectional: {
        key: "w:bidi",
        value: options.bidirectional
      }
    }
  });
  var createRunFonts = (nameOrAttrs, hint) => {
    if (typeof nameOrAttrs === "string") {
      const name = nameOrAttrs;
      return new BuilderElement({
        name: "w:rFonts",
        attributes: {
          ascii: {
            key: "w:ascii",
            value: name
          },
          cs: {
            key: "w:cs",
            value: name
          },
          eastAsia: {
            key: "w:eastAsia",
            value: name
          },
          hAnsi: {
            key: "w:hAnsi",
            value: name
          },
          hint: {
            key: "w:hint",
            value: hint
          }
        }
      });
    }
    if ("theme" in nameOrAttrs) {
      const theme = nameOrAttrs.theme === "headings" ? "major" : "minor";
      return new BuilderElement({
        name: "w:rFonts",
        attributes: {
          ascii: {
            key: "w:asciiTheme",
            value: `${theme}HAnsi`
          },
          eastAsia: {
            key: "w:eastAsiaTheme",
            value: `${theme}EastAsia`
          },
          hAnsi: {
            key: "w:hAnsiTheme",
            value: `${theme}HAnsi`
          },
          cs: {
            key: "w:cstheme",
            value: `${theme}Bidi`
          }
        }
      });
    }
    const attrs = nameOrAttrs;
    return new BuilderElement({
      name: "w:rFonts",
      attributes: {
        ascii: {
          key: "w:ascii",
          value: attrs.ascii
        },
        cs: {
          key: "w:cs",
          value: attrs.cs
        },
        eastAsia: {
          key: "w:eastAsia",
          value: attrs.eastAsia
        },
        hAnsi: {
          key: "w:hAnsi",
          value: attrs.hAnsi
        },
        hint: {
          key: "w:hint",
          value: attrs.hint
        }
      }
    });
  };
  var createVerticalAlignRun = (type) => new BuilderElement({
    name: "w:vertAlign",
    attributes: { val: {
      key: "w:val",
      value: type
    } }
  });
  var createSuperScript = () => createVerticalAlignRun("superscript");
  var createSubScript = () => createVerticalAlignRun("subscript");
  var UnderlineType = {
    /** Single underline */
    SINGLE: "single",
    /** Underline words only (not spaces) */
    WORDS: "words",
    /** Double underline */
    DOUBLE: "double",
    /** Thick single underline */
    THICK: "thick",
    /** Dotted underline */
    DOTTED: "dotted",
    /** Heavy dotted underline */
    DOTTEDHEAVY: "dottedHeavy",
    /** Dashed underline */
    DASH: "dash",
    /** Heavy dashed underline */
    DASHEDHEAVY: "dashedHeavy",
    /** Long dashed underline */
    DASHLONG: "dashLong",
    /** Heavy long dashed underline */
    DASHLONGHEAVY: "dashLongHeavy",
    /** Dot-dash underline */
    DOTDASH: "dotDash",
    /** Heavy dot-dash underline */
    DASHDOTHEAVY: "dashDotHeavy",
    /** Dot-dot-dash underline */
    DOTDOTDASH: "dotDotDash",
    /** Heavy dot-dot-dash underline */
    DASHDOTDOTHEAVY: "dashDotDotHeavy",
    /** Wave underline */
    WAVE: "wave",
    /** Heavy wave underline */
    WAVYHEAVY: "wavyHeavy",
    /** Double wave underline */
    WAVYDOUBLE: "wavyDouble",
    /** No underline */
    NONE: "none"
  };
  var createUnderline = (underlineType = UnderlineType.SINGLE, color) => createColorElement("w:u", [{
    key: "w:val",
    value: underlineType
  }, {
    keys: COLOR_ATTRIBUTES,
    color
  }]);
  var RunProperties = class extends IgnoreIfEmptyXmlComponent {
    constructor(options) {
      super("w:rPr");
      if (!options) return;
      if (options.style) this.push(new StringValueElement("w:rStyle", options.style));
      if (options.font) {
        if (typeof options.font === "string") this.push(createRunFonts(options.font));
        else if ("name" in options.font) this.push(createRunFonts(options.font.name, options.font.hint));
        else this.push(createRunFonts(options.font));
      }
      if (options.bold !== void 0) this.push(new OnOffElement("w:b", options.bold));
      if (options.boldComplexScript === void 0 && options.bold !== void 0 || options.boldComplexScript) {
        var _options$boldComplexS;
        this.push(new OnOffElement("w:bCs", (_options$boldComplexS = options.boldComplexScript) !== null && _options$boldComplexS !== void 0 ? _options$boldComplexS : options.bold));
      }
      if (options.italics !== void 0) this.push(new OnOffElement("w:i", options.italics));
      if (options.italicsComplexScript === void 0 && options.italics !== void 0 || options.italicsComplexScript) {
        var _options$italicsCompl;
        this.push(new OnOffElement("w:iCs", (_options$italicsCompl = options.italicsComplexScript) !== null && _options$italicsCompl !== void 0 ? _options$italicsCompl : options.italics));
      }
      if (options.smallCaps !== void 0) this.push(new OnOffElement("w:smallCaps", options.smallCaps));
      else if (options.allCaps !== void 0) this.push(new OnOffElement("w:caps", options.allCaps));
      if (options.strike !== void 0) this.push(new OnOffElement("w:strike", options.strike));
      if (options.doubleStrike !== void 0) this.push(new OnOffElement("w:dstrike", options.doubleStrike));
      if (options.emboss !== void 0) this.push(new OnOffElement("w:emboss", options.emboss));
      if (options.imprint !== void 0) this.push(new OnOffElement("w:imprint", options.imprint));
      if (options.noProof !== void 0) this.push(new OnOffElement("w:noProof", options.noProof));
      if (options.snapToGrid !== void 0) this.push(new OnOffElement("w:snapToGrid", options.snapToGrid));
      if (options.vanish !== void 0) this.push(new OnOffElement("w:vanish", options.vanish));
      if (options.color) this.push(new Color(options.color));
      if (options.characterSpacing) this.push(new CharacterSpacing(options.characterSpacing));
      if (options.scale !== void 0) this.push(new NumberValueElement("w:w", options.scale));
      if (options.kern) this.push(new HpsMeasureElement("w:kern", options.kern));
      if (options.position) this.push(new StringValueElement("w:position", options.position));
      if (options.size !== void 0) this.push(new HpsMeasureElement("w:sz", options.size));
      const szCs = options.sizeComplexScript === void 0 || options.sizeComplexScript === true ? options.size : options.sizeComplexScript;
      if (szCs) this.push(new HpsMeasureElement("w:szCs", szCs));
      if (options.highlight) this.push(new Highlight(options.highlight));
      if (options.underline) this.push(createUnderline(options.underline.type, options.underline.color));
      if (options.effect) this.push(new StringValueElement("w:effect", options.effect));
      if (options.border) this.push(createBorderElement("w:bdr", options.border));
      if (options.shading) this.push(createShading(options.shading));
      if (options.fitText) this.push(createFitText(options.fitText));
      if (options.subScript) this.push(createSubScript());
      if (options.superScript) this.push(createSuperScript());
      if (options.rightToLeft !== void 0) this.push(new OnOffElement("w:rtl", options.rightToLeft));
      if (options.emphasisMark) this.push(createEmphasisMark(options.emphasisMark.type));
      if (options.language) this.push(createLanguageComponent(options.language));
      if (options.eastAsianLayout) this.push(createEastAsianLayout(options.eastAsianLayout));
      if (options.specVanish !== void 0) this.push(new OnOffElement("w:specVanish", options.specVanish));
      if (options.math !== void 0) this.push(new OnOffElement("w:oMath", options.math));
      if (options.revision) this.push(new RunPropertiesChange(options.revision));
    }
    push(item) {
      this.root.push(item);
    }
  };
  var ParagraphRunProperties = class extends RunProperties {
    constructor(options) {
      super(options);
      this.root.unshift(...(options === null || options === void 0 ? void 0 : options.insertion) ? [new InsertionTrackChange(options.insertion)] : [], ...(options === null || options === void 0 ? void 0 : options.deletion) ? [new DeletionTrackChange(options.deletion)] : []);
    }
  };
  var RunPropertiesChange = class extends XmlComponent {
    constructor(options) {
      super("w:rPrChange");
      this.root.push(new ChangeAttributes({
        id: options.id,
        author: options.author,
        date: options.date
      }));
      this.addChildElement(new RunProperties(options));
    }
  };
  var Text = class extends XmlComponent {
    constructor(options) {
      super("w:t");
      if (typeof options === "string") {
        this.root.push(new TextAttributes({ space: SpaceType.PRESERVE }));
        this.root.push(options);
      } else {
        var _options$space;
        this.root.push(new TextAttributes({ space: (_options$space = options.space) !== null && _options$space !== void 0 ? _options$space : SpaceType.DEFAULT }));
        this.root.push(options.text);
      }
    }
  };
  var PageNumber = {
    /** Inserts the current page number */
    CURRENT: "CURRENT",
    /** Inserts the total number of pages in the document */
    TOTAL_PAGES: "TOTAL_PAGES",
    /** Inserts the total number of pages in the current section */
    TOTAL_PAGES_IN_SECTION: "TOTAL_PAGES_IN_SECTION",
    /** Inserts the current section number */
    CURRENT_SECTION: "SECTION"
  };
  var pageNumberFieldOf = (child2) => {
    switch (child2) {
      case PageNumber.CURRENT:
        return [
          createBegin(),
          new Page(),
          createSeparate(),
          createEnd()
        ];
      case PageNumber.TOTAL_PAGES:
        return [
          createBegin(),
          new NumberOfPages(),
          createSeparate(),
          createEnd()
        ];
      case PageNumber.TOTAL_PAGES_IN_SECTION:
        return [
          createBegin(),
          new NumberOfPagesSection(),
          createSeparate(),
          createEnd()
        ];
      case PageNumber.CURRENT_SECTION:
        return [
          createBegin(),
          new CurrentSection(),
          createSeparate(),
          createEnd()
        ];
      default:
        return;
    }
  };
  var Run = class Run2 extends XmlComponent {
    constructor(options) {
      super("w:r");
      _defineProperty(this, "properties", void 0);
      _defineProperty(this, "following", []);
      this.properties = new RunProperties(options);
      this.root.push(this.properties);
      if (options.break) for (let i3 = 0; i3 < options.break; i3++) this.root.push(createBreak());
      if (options.children) for (const [index, child2] of options.children.entries()) {
        if (elementOf(child2) === "w:r") {
          const rest = options.children.slice(index + 1);
          this.following = [child2, ...rest.length > 0 ? [new Run2(_objectSpread2(_objectSpread2({}, options), {}, {
            break: void 0,
            children: rest
          }))] : []];
          break;
        }
        if (typeof child2 === "string") {
          const field = pageNumberFieldOf(child2);
          if (field) {
            const rest = options.children.slice(index + 1);
            const runOf = (children) => new Run2(_objectSpread2(_objectSpread2({}, options), {}, {
              break: void 0,
              children
            }));
            const beginsHere = this.root.length === 1;
            if (beginsHere) this.root.push(field[0]);
            const parts = beginsHere ? field.slice(1) : field;
            this.following = [...parts.map((part) => runOf([part])), ...rest.length > 0 ? [runOf(rest)] : []];
            break;
          }
          this.root.push(new Text(child2));
          continue;
        }
        this.root.push(child2);
      }
      else if (options.text !== void 0) this.root.push(new Text(options.text));
    }
    get writtenAs() {
      return this.following.length > 0 ? [this, ...this.following.flatMap((run) => {
        var _run$writtenAs;
        return (_run$writtenAs = run.writtenAs) !== null && _run$writtenAs !== void 0 ? _run$writtenAs : run;
      })] : void 0;
    }
  };
  var TextRun = class extends Run {
    constructor(options) {
      super(typeof options === "string" ? { text: options } : options);
    }
  };
  var HorizontalPositionRelativeFrom = {
    /**
    * ## Character
    *
    * Specifies that the horizontal positioning shall be relative to the position of the anchor within its run content.
    */
    CHARACTER: "character",
    /**
    * ## Column
    *
    * Specifies that the horizontal positioning shall be relative to the extents of the column which contains its anchor.
    */
    COLUMN: "column",
    /**
    * ## Inside Margin
    *
    * Specifies that the horizontal positioning shall be relative to the inside margin of the current page (the left margin on odd pages, right on even pages).
    */
    INSIDE_MARGIN: "insideMargin",
    /**
    * ## Left Margin
    *
    * Specifies that the horizontal positioning shall be relative to the left margin of the page.
    */
    LEFT_MARGIN: "leftMargin",
    /**
    * ## Page Margin
    *
    * Specifies that the horizontal positioning shall be relative to the page margins.
    */
    MARGIN: "margin",
    /**
    * ## Outside Margin
    *
    * Specifies that the horizontal positioning shall be relative to the outside margin of the current page (the right margin on odd pages, left on even pages).
    */
    OUTSIDE_MARGIN: "outsideMargin",
    /**
    * ## Page Edge
    *
    * Specifies that the horizontal positioning shall be relative to the edge of the page.
    */
    PAGE: "page",
    /**
    * ## Right Margin
    *
    * Specifies that the horizontal positioning shall be relative to the right margin of the page.
    */
    RIGHT_MARGIN: "rightMargin"
  };
  var VerticalPositionRelativeFrom = {
    /**
    * ## Bottom Margin
    *
    * Specifies that the vertical positioning shall be relative to the bottom margin of the current page.
    */
    BOTTOM_MARGIN: "bottomMargin",
    /**
    * ## Inside Margin
    *
    * Specifies that the vertical positioning shall be relative to the inside margin of the current page.
    */
    INSIDE_MARGIN: "insideMargin",
    /**
    * ## Line
    *
    * Specifies that the vertical positioning shall be relative to the line containing the anchor character.
    */
    LINE: "line",
    /**
    * ## Page Margin
    *
    * Specifies that the vertical positioning shall be relative to the page margins.
    */
    MARGIN: "margin",
    /**
    * ## Outside Margin
    *
    * Specifies that the vertical positioning shall be relative to the outside margin of the current page.
    */
    OUTSIDE_MARGIN: "outsideMargin",
    /**
    * ## Page Edge
    *
    * Specifies that the vertical positioning shall be relative to the edge of the page.
    */
    PAGE: "page",
    /**
    * ## Paragraph
    *
    * Specifies that the vertical positioning shall be relative to the paragraph which contains the drawing anchor.
    */
    PARAGRAPH: "paragraph",
    /**
    * ## Top Margin
    *
    * Specifies that the vertical positioning shall be relative to the top margin of the current page.
    */
    TOP_MARGIN: "topMargin"
  };
  var createSimplePos = () => new BuilderElement({
    name: "wp:simplePos",
    attributes: {
      x: {
        key: "x",
        value: 0
      },
      y: {
        key: "y",
        value: 0
      }
    }
  });
  var createAlign = (value) => new BuilderElement({
    name: "wp:align",
    children: [value]
  });
  var createPositionOffset = (offsetValue) => new BuilderElement({
    name: "wp:posOffset",
    children: [offsetValue.toString()]
  });
  var createHorizontalPosition = ({ relative, align, offset }) => new BuilderElement({
    name: "wp:positionH",
    attributes: { relativeFrom: {
      key: "relativeFrom",
      value: relative !== null && relative !== void 0 ? relative : HorizontalPositionRelativeFrom.PAGE
    } },
    children: [(() => {
      if (align) return createAlign(align);
      else if (offset !== void 0) return createPositionOffset(offset);
      else throw new Error("There is no configuration provided for floating position (Align or offset)");
    })()]
  });
  var createVerticalPosition = ({ relative, align, offset }) => new BuilderElement({
    name: "wp:positionV",
    attributes: { relativeFrom: {
      key: "relativeFrom",
      value: relative !== null && relative !== void 0 ? relative : VerticalPositionRelativeFrom.PAGE
    } },
    children: [(() => {
      if (align) return createAlign(align);
      else if (offset !== void 0) return createPositionOffset(offset);
      else throw new Error("There is no configuration provided for floating position (Align or offset)");
    })()]
  });
  var ExtentsAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        cx: "cx",
        cy: "cy"
      });
    }
  };
  var Extents = class extends XmlComponent {
    constructor(x3, y) {
      super("a:ext");
      _defineProperty(this, "attributes", void 0);
      this.attributes = new ExtentsAttributes({
        cx: x3,
        cy: y
      });
      this.root.push(this.attributes);
    }
  };
  var OffsetAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        x: "x",
        y: "y"
      });
    }
  };
  var Offset = class extends XmlComponent {
    constructor(x3, y) {
      super("a:off");
      this.root.push(new OffsetAttributes({
        x: x3 !== null && x3 !== void 0 ? x3 : 0,
        y: y !== null && y !== void 0 ? y : 0
      }));
    }
  };
  var FormAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        flipVertical: "flipV",
        flipHorizontal: "flipH",
        rotation: "rot"
      });
    }
  };
  var Form = class extends XmlComponent {
    constructor(options) {
      var _options$flip, _options$flip2, _options$offset, _options$offset2;
      super("a:xfrm");
      _defineProperty(this, "extents", void 0);
      _defineProperty(this, "offset", void 0);
      this.root.push(new FormAttributes({
        flipVertical: (_options$flip = options.flip) === null || _options$flip === void 0 ? void 0 : _options$flip.vertical,
        flipHorizontal: (_options$flip2 = options.flip) === null || _options$flip2 === void 0 ? void 0 : _options$flip2.horizontal,
        rotation: options.rotation
      }));
      this.offset = new Offset((_options$offset = options.offset) === null || _options$offset === void 0 || (_options$offset = _options$offset.emus) === null || _options$offset === void 0 ? void 0 : _options$offset.x, (_options$offset2 = options.offset) === null || _options$offset2 === void 0 || (_options$offset2 = _options$offset2.emus) === null || _options$offset2 === void 0 ? void 0 : _options$offset2.y);
      this.extents = new Extents(options.emus.x, options.emus.y);
      this.root.push(this.offset);
      this.root.push(this.extents);
    }
  };
  var createNoFill = () => new BuilderElement({ name: "a:noFill" });
  var createSolidRgbColor = (options) => new BuilderElement({
    name: "a:srgbClr",
    attributes: { value: {
      key: "val",
      value: options.value
    } }
  });
  var createSchemeColor = (options) => new BuilderElement({
    name: "a:schemeClr",
    attributes: { value: {
      key: "val",
      value: options.value
    } }
  });
  var createSolidFill$1 = (options) => new BuilderElement({
    name: "a:solidFill",
    children: [options.type === "rgb" ? createSolidRgbColor(options) : createSchemeColor(options)]
  });
  var LineCap = {
    /** Round cap style */
    ROUND: "rnd",
    /** Square cap style */
    SQUARE: "sq",
    /** Flat cap style */
    FLAT: "flat"
  };
  var CompoundLine = {
    /** Single line */
    SINGLE: "sng",
    /** Double line */
    DOUBLE: "dbl",
    /** Thick-thin double line */
    THICK_THIN: "thickThin",
    /** Thin-thick double line */
    THIN_THICK: "thinThick",
    /** Triple line */
    TRI: "tri"
  };
  var PenAlignment = {
    /** Center alignment */
    CENTER: "ctr",
    /** Inset alignment */
    INSET: "in"
  };
  var createOutline = (options) => new BuilderElement({
    name: "a:ln",
    attributes: {
      width: {
        key: "w",
        value: options.width
      },
      cap: {
        key: "cap",
        value: options.cap === void 0 ? void 0 : LineCap[options.cap]
      },
      compoundLine: {
        key: "cmpd",
        value: options.compoundLine === void 0 ? void 0 : CompoundLine[options.compoundLine]
      },
      align: {
        key: "algn",
        value: options.align === void 0 ? void 0 : PenAlignment[options.align]
      }
    },
    children: [options.type === "noFill" ? createNoFill() : options.solidFillType === "rgb" ? createSolidFill$1({
      type: "rgb",
      value: options.value
    }) : createSolidFill$1({
      type: "scheme",
      value: options.value
    })]
  });
  var AdjustmentValues = class extends XmlComponent {
    constructor() {
      super("a:avLst");
    }
  };
  var PresetGeometryAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", { prst: "prst" });
    }
  };
  var PresetGeometry = class extends XmlComponent {
    constructor() {
      super("a:prstGeom");
      this.root.push(new PresetGeometryAttributes({ prst: "rect" }));
      this.root.push(new AdjustmentValues());
    }
  };
  var ShapePropertiesAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", { bwMode: "bwMode" });
    }
  };
  var ShapeProperties = class extends XmlComponent {
    constructor({ element, outline, solidFill, transform }) {
      super(`${element}:spPr`);
      _defineProperty(this, "form", void 0);
      this.root.push(new ShapePropertiesAttributes({ bwMode: "auto" }));
      this.form = new Form(transform);
      this.root.push(this.form);
      this.root.push(new PresetGeometry());
      if (solidFill) this.root.push(createSolidFill$1(solidFill));
      else if (outline) this.root.push(createNoFill());
      if (outline) this.root.push(createOutline(outline));
    }
  };
  var createBodyProperties = (options = {}) => {
    var _options$margins, _options$margins2, _options$margins3, _options$margins4;
    return new BuilderElement({
      name: "wps:bodyPr",
      attributes: {
        lIns: {
          key: "lIns",
          value: (_options$margins = options.margins) === null || _options$margins === void 0 ? void 0 : _options$margins.left
        },
        rIns: {
          key: "rIns",
          value: (_options$margins2 = options.margins) === null || _options$margins2 === void 0 ? void 0 : _options$margins2.right
        },
        tIns: {
          key: "tIns",
          value: (_options$margins3 = options.margins) === null || _options$margins3 === void 0 ? void 0 : _options$margins3.top
        },
        bIns: {
          key: "bIns",
          value: (_options$margins4 = options.margins) === null || _options$margins4 === void 0 ? void 0 : _options$margins4.bottom
        },
        anchor: {
          key: "anchor",
          value: options.verticalAnchor
        }
      },
      children: [...options.noAutoFit ? [new OnOffElement("a:noAutofit", options.noAutoFit)] : []]
    });
  };
  var createNonVisualShapeProperties = (options = { txBox: "1" }) => new BuilderElement({
    name: "wps:cNvSpPr",
    attributes: { txBox: {
      key: "txBox",
      value: options.txBox
    } }
  });
  var createTextBoxContent = (children) => new BuilderElement({
    name: "w:txbxContent",
    children: [...children]
  });
  var createWpsTextBox = (children) => new BuilderElement({
    name: "wps:txbx",
    children: [createTextBoxContent(children)]
  });
  var createWpsShape = (options) => new BuilderElement({
    name: "wps:wsp",
    children: [
      createNonVisualShapeProperties(options.nonVisualProperties),
      new ShapeProperties({
        element: "wps",
        transform: options.transformation,
        outline: options.outline,
        solidFill: options.solidFill
      }),
      createWpsTextBox(options.children),
      createBodyProperties(options.bodyProperties)
    ]
  });
  var GraphicDataAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", { uri: "uri" });
    }
  };
  var createSvgBlip = (mediaData) => new BuilderElement({
    name: "asvg:svgBlip",
    attributes: {
      asvg: {
        key: "xmlns:asvg",
        value: "http://schemas.microsoft.com/office/drawing/2016/SVG/main"
      },
      embed: {
        key: "r:embed",
        value: `rId{${mediaData.fileName}}`
      }
    }
  });
  var createExtention = (mediaData) => new BuilderElement({
    name: "a:ext",
    attributes: { uri: {
      key: "uri",
      value: "{96DAC541-7B7A-43D3-8B79-37D633B846F1}"
    } },
    children: [createSvgBlip(mediaData)]
  });
  var createExtentionList = (mediaData) => new BuilderElement({
    name: "a:extLst",
    children: [createExtention(mediaData)]
  });
  var createBlip = (mediaData) => new BuilderElement({
    name: "a:blip",
    attributes: {
      embed: {
        key: "r:embed",
        value: `rId{${mediaData.type === "svg" ? mediaData.fallback.fileName : mediaData.fileName}}`
      },
      cstate: {
        key: "cstate",
        value: "none"
      }
    },
    children: mediaData.type === "svg" ? [createExtentionList(mediaData)] : []
  });
  var SourceRectangleAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        left: "l",
        top: "t",
        right: "r",
        bottom: "b"
      });
    }
  };
  var cropValue = (value, edge) => {
    if (value === void 0) return;
    if (!(value >= 0 && value <= 100)) throw new Error(`Invalid crop ${edge} ${value}. Expected a number from 0 to 100`);
    return Math.round(value * 1e3);
  };
  var SourceRectangle = class extends XmlComponent {
    constructor(crop) {
      super("a:srcRect");
      if (crop) this.root.push(new SourceRectangleAttributes({
        left: cropValue(crop.left, "left"),
        top: cropValue(crop.top, "top"),
        right: cropValue(crop.right, "right"),
        bottom: cropValue(crop.bottom, "bottom")
      }));
    }
  };
  var FillRectangle = class extends XmlComponent {
    constructor() {
      super("a:fillRect");
    }
  };
  var Stretch = class extends XmlComponent {
    constructor() {
      super("a:stretch");
      this.root.push(new FillRectangle());
    }
  };
  var BlipFill = class extends XmlComponent {
    constructor(mediaData, crop) {
      super("pic:blipFill");
      this.root.push(createBlip(mediaData));
      this.root.push(new SourceRectangle(crop));
      this.root.push(new Stretch());
    }
  };
  var PicLocksAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        noChangeAspect: "noChangeAspect",
        noChangeArrowheads: "noChangeArrowheads"
      });
    }
  };
  var PicLocks = class extends XmlComponent {
    constructor() {
      super("a:picLocks");
      this.root.push(new PicLocksAttributes({
        noChangeAspect: 1,
        noChangeArrowheads: 1
      }));
    }
  };
  var ChildNonVisualProperties = class extends XmlComponent {
    constructor() {
      super("pic:cNvPicPr");
      this.root.push(new PicLocks());
    }
  };
  var NonVisualPropertiesAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        id: "id",
        name: "name",
        descr: "descr"
      });
    }
  };
  var NonVisualProperties = class extends XmlComponent {
    constructor() {
      super("pic:cNvPr");
      this.root.push(new NonVisualPropertiesAttributes({
        id: 0,
        name: "",
        descr: ""
      }));
    }
    prepForXml(context) {
      for (let i3 = context.stack.length - 1; i3 >= 0; i3--) {
        const element = context.stack[i3];
        if (!(element instanceof ConcreteHyperlink)) continue;
        this.root.push(element.createDrawingClick(context, false));
        break;
      }
      const result = super.prepForXml(context);
      this.root.splice(1);
      return result;
    }
  };
  var NonVisualPicProperties = class extends XmlComponent {
    constructor() {
      super("pic:nvPicPr");
      this.root.push(new NonVisualProperties());
      this.root.push(new ChildNonVisualProperties());
    }
  };
  var PicAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", { xmlns: "xmlns:pic" });
    }
  };
  var Pic = class extends XmlComponent {
    constructor({ mediaData, transform, outline, solidFill, crop }) {
      super("pic:pic");
      this.root.push(new PicAttributes({ xmlns: "http://schemas.openxmlformats.org/drawingml/2006/picture" }));
      this.root.push(new NonVisualPicProperties());
      this.root.push(new BlipFill(mediaData, crop));
      this.root.push(new ShapeProperties({
        element: "pic",
        transform,
        outline,
        solidFill
      }));
    }
  };
  var createGroupTransform = (transformation) => {
    var _transformation$flip, _transformation$flip2, _transformation$offse, _transformation$offse2;
    return new BuilderElement({
      name: "a:xfrm",
      attributes: {
        flipVertical: {
          key: "flipV",
          value: (_transformation$flip = transformation.flip) === null || _transformation$flip === void 0 ? void 0 : _transformation$flip.vertical
        },
        flipHorizontal: {
          key: "flipH",
          value: (_transformation$flip2 = transformation.flip) === null || _transformation$flip2 === void 0 ? void 0 : _transformation$flip2.horizontal
        },
        rotation: {
          key: "rot",
          value: transformation.rotation
        }
      },
      children: [
        new Offset((_transformation$offse = transformation.offset) === null || _transformation$offse === void 0 || (_transformation$offse = _transformation$offse.emus) === null || _transformation$offse === void 0 ? void 0 : _transformation$offse.x, (_transformation$offse2 = transformation.offset) === null || _transformation$offse2 === void 0 || (_transformation$offse2 = _transformation$offse2.emus) === null || _transformation$offse2 === void 0 ? void 0 : _transformation$offse2.y),
        new Extents(transformation.emus.x, transformation.emus.y),
        new BuilderElement({
          name: "a:chOff",
          attributes: {
            x: {
              key: "x",
              value: 0
            },
            y: {
              key: "y",
              value: 0
            }
          }
        }),
        new BuilderElement({
          name: "a:chExt",
          attributes: {
            x: {
              key: "cx",
              value: transformation.emus.x
            },
            y: {
              key: "cy",
              value: transformation.emus.y
            }
          }
        })
      ]
    });
  };
  var createNonVisualGroupProperties = () => new BuilderElement({ name: "wpg:cNvGrpSpPr" });
  var createWpgGroup = (options) => new BuilderElement({
    name: "wpg:wgp",
    children: [
      createNonVisualGroupProperties(),
      new BuilderElement({
        name: "wpg:grpSpPr",
        children: [createGroupTransform(options.transformation)]
      }),
      ...options.children
    ]
  });
  var GraphicData = class extends XmlComponent {
    constructor({ mediaData, transform, outline, solidFill, crop }) {
      super("a:graphicData");
      if (mediaData.type === "graphic") {
        this.root.push(new GraphicDataAttributes({ uri: mediaData.uri }));
        this.root.push(mediaData.content);
      } else if (mediaData.type === "wps") {
        this.root.push(new GraphicDataAttributes({ uri: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape" }));
        const wps = createWpsShape(_objectSpread2(_objectSpread2({}, mediaData.data), {}, {
          transformation: transform,
          outline,
          solidFill
        }));
        this.root.push(wps);
      } else if (mediaData.type === "wpg") {
        this.root.push(new GraphicDataAttributes({ uri: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup" }));
        const wpg = createWpgGroup({
          children: mediaData.children.map((child2) => {
            if (child2.type === "wps") return createWpsShape(_objectSpread2(_objectSpread2({}, child2.data), {}, {
              transformation: child2.transformation,
              outline: child2.outline,
              solidFill: child2.solidFill
            }));
            else return new Pic({
              mediaData: child2,
              transform: child2.transformation,
              outline: child2.outline,
              solidFill: child2.solidFill
            });
          }),
          transformation: transform
        });
        this.root.push(wpg);
      } else {
        this.root.push(new GraphicDataAttributes({ uri: "http://schemas.openxmlformats.org/drawingml/2006/picture" }));
        const pic = new Pic({
          mediaData,
          transform,
          outline,
          solidFill,
          crop
        });
        this.root.push(pic);
      }
    }
  };
  var GraphicAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", { a: "xmlns:a" });
    }
  };
  var Graphic = class extends XmlComponent {
    constructor({ mediaData, transform, outline, solidFill, crop }) {
      super("a:graphic");
      _defineProperty(this, "data", void 0);
      this.root.push(new GraphicAttributes({ a: "http://schemas.openxmlformats.org/drawingml/2006/main" }));
      this.data = new GraphicData({
        mediaData,
        transform,
        outline,
        solidFill,
        crop
      });
      this.root.push(this.data);
    }
  };
  var TextWrappingType = {
    /** Text doesn't wrap around the drawing. It is drawn in front of or behind the text */
    NONE: 0,
    /** Text wraps around the drawing's box */
    SQUARE: 1,
    /** Text wraps closely around the drawing's outline */
    TIGHT: 2,
    /** Text sits above and below the drawing, not beside it */
    TOP_AND_BOTTOM: 3,
    /** Text wraps closely around the drawing's outline, and fills any open space inside it */
    THROUGH: 4
  };
  var TextWrappingSide = {
    /** Text wraps on both sides of the drawing */
    BOTH_SIDES: "bothSides",
    /** Text wraps only on the left side */
    LEFT: "left",
    /** Text wraps only on the right side */
    RIGHT: "right",
    /** Text wraps on the side with more space */
    LARGEST: "largest"
  };
  var createWrapNone = () => new BuilderElement({ name: "wp:wrapNone" });
  var createWrapSquare = (textWrapping, margins = {
    top: 0,
    bottom: 0,
    left: 0,
    right: 0
  }) => new BuilderElement({
    name: "wp:wrapSquare",
    attributes: {
      wrapText: {
        key: "wrapText",
        value: textWrapping.side || TextWrappingSide.BOTH_SIDES
      },
      distT: {
        key: "distT",
        value: margins.top
      },
      distB: {
        key: "distB",
        value: margins.bottom
      },
      distL: {
        key: "distL",
        value: margins.left
      },
      distR: {
        key: "distR",
        value: margins.right
      }
    }
  });
  var WRAP_POLYGON_SIZE = 21600;
  var createPoint = (name, { x: x3, y }) => new BuilderElement({
    name,
    attributes: {
      x: {
        key: "x",
        value: x3
      },
      y: {
        key: "y",
        value: y
      }
    }
  });
  var createWrapPolygon = () => new BuilderElement({
    name: "wp:wrapPolygon",
    attributes: { edited: {
      key: "edited",
      value: false
    } },
    children: [
      createPoint("wp:start", {
        x: 0,
        y: 0
      }),
      createPoint("wp:lineTo", {
        x: 0,
        y: WRAP_POLYGON_SIZE
      }),
      createPoint("wp:lineTo", {
        x: WRAP_POLYGON_SIZE,
        y: WRAP_POLYGON_SIZE
      }),
      createPoint("wp:lineTo", {
        x: WRAP_POLYGON_SIZE,
        y: 0
      }),
      createPoint("wp:lineTo", {
        x: 0,
        y: 0
      })
    ]
  });
  var createPolygonWrap = (name, margins = {}, textWrapping) => {
    var _textWrapping$side;
    return new BuilderElement({
      name,
      attributes: {
        wrapText: {
          key: "wrapText",
          value: (_textWrapping$side = textWrapping === null || textWrapping === void 0 ? void 0 : textWrapping.side) !== null && _textWrapping$side !== void 0 ? _textWrapping$side : TextWrappingSide.BOTH_SIDES
        },
        distL: {
          key: "distL",
          value: margins.left
        },
        distR: {
          key: "distR",
          value: margins.right
        }
      },
      children: [createWrapPolygon()]
    });
  };
  var createWrapTight = (margins, textWrapping) => createPolygonWrap("wp:wrapTight", margins, textWrapping);
  var createWrapThrough = (margins, textWrapping) => createPolygonWrap("wp:wrapThrough", margins, textWrapping);
  var createWrapTopAndBottom = (margins = {
    top: 0,
    bottom: 0
  }) => new BuilderElement({
    name: "wp:wrapTopAndBottom",
    attributes: {
      distT: {
        key: "distT",
        value: margins.top
      },
      distB: {
        key: "distB",
        value: margins.bottom
      }
    }
  });
  var TargetModeType = {
    /** Target is external to the package (e.g., hyperlink to a URL) */
    EXTERNAL: "External"
  };
  var createRelationship = (id, type, target, targetMode) => new BuilderElement({
    name: "Relationship",
    attributes: {
      id: {
        key: "Id",
        value: id
      },
      type: {
        key: "Type",
        value: type
      },
      target: {
        key: "Target",
        value: target
      },
      targetMode: {
        key: "TargetMode",
        value: targetMode
      }
    }
  });
  var createHyperlinkClick = (linkId, hasXmlNs) => new BuilderElement({
    name: "a:hlinkClick",
    attributes: _objectSpread2(_objectSpread2({}, hasXmlNs ? { xmlns: {
      key: "xmlns:a",
      value: "http://schemas.openxmlformats.org/drawingml/2006/main"
    } } : {}), {}, { id: {
      key: "r:id",
      value: `rId${linkId}`
    } })
  });
  var DECORATIVE_EXTENSION_URI = "{C183D7F6-B498-43B3-948B-1728B52AA6E4}";
  var createDecorativeExtensionList = (declareNamespace) => new BuilderElement({
    name: "a:extLst",
    attributes: { namespace: {
      key: "xmlns:a",
      value: declareNamespace ? "http://schemas.openxmlformats.org/drawingml/2006/main" : void 0
    } },
    children: [new BuilderElement({
      name: "a:ext",
      attributes: { uri: {
        key: "uri",
        value: DECORATIVE_EXTENSION_URI
      } },
      children: [new BuilderElement({
        name: "adec:decorative",
        attributes: {
          namespace: {
            key: "xmlns:adec",
            value: "http://schemas.microsoft.com/office/drawing/2017/decorative"
          },
          value: {
            key: "val",
            value: 1
          }
        }
      })]
    })]
  });
  var DrawingLink = class {
    constructor(link) {
      _defineProperty(this, "link", void 0);
      _defineProperty(this, "linkId", uniqueId());
      _defineProperty(this, "addedTo", /* @__PURE__ */ new WeakSet());
      this.link = link;
    }
    createClick(declareNamespace) {
      return createHyperlinkClick(this.linkId, declareNamespace);
    }
    addRelationship(context) {
      const relationships = context.viewWrapper.Relationships;
      if (this.addedTo.has(relationships)) return;
      this.addedTo.add(relationships);
      relationships.addRelationship(this.linkId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", this.link, TargetModeType.EXTERNAL);
    }
  };
  var DocProperties = class extends XmlComponent {
    constructor({ name = "", description, title, id } = {}, { link, decorative } = {}) {
      super("wp:docPr");
      _defineProperty(this, "link", void 0);
      _defineProperty(this, "decorative", void 0);
      const attributes = {
        id: {
          key: "id",
          value: id !== null && id !== void 0 ? id : docPropertiesUniqueNumericId()
        },
        name: {
          key: "name",
          value: name
        }
      };
      if (description) attributes.description = {
        key: "descr",
        value: description
      };
      if (title) attributes.title = {
        key: "title",
        value: title
      };
      this.root.push(new NextAttributeComponent(attributes));
      this.link = link === void 0 ? void 0 : new DrawingLink(link);
      this.decorative = decorative;
    }
    prepForXml(context) {
      if (this.link) {
        this.link.addRelationship(context);
        this.root.push(this.link.createClick(true));
      } else for (let i3 = context.stack.length - 1; i3 >= 0; i3--) {
        const element = context.stack[i3];
        if (!(element instanceof ConcreteHyperlink)) continue;
        this.root.push(element.createDrawingClick(context, true));
        break;
      }
      if (this.decorative) this.root.push(createDecorativeExtensionList(true));
      const result = super.prepForXml(context);
      this.root.splice(1);
      return result;
    }
  };
  var createEffectExtent = ({ top, right, bottom, left }) => new BuilderElement({
    name: "wp:effectExtent",
    attributes: {
      top: {
        key: "t",
        value: top
      },
      right: {
        key: "r",
        value: right
      },
      bottom: {
        key: "b",
        value: bottom
      },
      left: {
        key: "l",
        value: left
      }
    }
  });
  var MAX_EXTENT = 2147483647;
  var EMUS_PER_PIXEL$1 = 9525;
  var checkExtent = (dimension, value) => {
    if (value !== void 0 && value > MAX_EXTENT) throw new Error(`Invalid drawing ${dimension} ${value} EMUs (${Math.round(value / EMUS_PER_PIXEL$1)} pixels). Word won't open a drawing with a ${dimension} over ${MAX_EXTENT} EMUs (${Math.floor(MAX_EXTENT / EMUS_PER_PIXEL$1)} pixels). Sizes such as an ImageRun's transformation are in pixels, not EMUs`);
    return value;
  };
  var createExtent = ({ x: x3, y }) => new BuilderElement({
    name: "wp:extent",
    attributes: {
      x: {
        key: "cx",
        value: checkExtent("width", x3)
      },
      y: {
        key: "cy",
        value: checkExtent("height", y)
      }
    }
  });
  var GraphicFrameLockAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        xmlns: "xmlns:a",
        noChangeAspect: "noChangeAspect"
      });
    }
  };
  var GraphicFrameLocks = class extends XmlComponent {
    constructor() {
      super("a:graphicFrameLocks");
      this.root.push(new GraphicFrameLockAttributes({
        xmlns: "http://schemas.openxmlformats.org/drawingml/2006/main",
        noChangeAspect: 1
      }));
    }
  };
  var createGraphicFrameProperties = (lockAspectRatio = true) => new BuilderElement({
    name: "wp:cNvGraphicFramePr",
    children: lockAspectRatio ? [new GraphicFrameLocks()] : []
  });
  var AnchorAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        distT: "distT",
        distB: "distB",
        distL: "distL",
        distR: "distR",
        allowOverlap: "allowOverlap",
        behindDoc: "behindDoc",
        layoutInCell: "layoutInCell",
        locked: "locked",
        relativeHeight: "relativeHeight",
        simplePos: "simplePos"
      });
    }
  };
  var Anchor = class extends XmlComponent {
    constructor({ mediaData, transform, drawingOptions }) {
      var _drawingOptions$effec;
      super("wp:anchor");
      const floating = _objectSpread2({
        allowOverlap: true,
        behindDocument: false,
        lockAnchor: false,
        layoutInCell: true,
        verticalPosition: {},
        horizontalPosition: {}
      }, drawingOptions.floating);
      this.root.push(new AnchorAttributes({
        distT: floating.margins ? floating.margins.top || 0 : 0,
        distB: floating.margins ? floating.margins.bottom || 0 : 0,
        distL: floating.margins ? floating.margins.left || 0 : 0,
        distR: floating.margins ? floating.margins.right || 0 : 0,
        simplePos: "0",
        allowOverlap: floating.allowOverlap === true ? "1" : "0",
        behindDoc: floating.behindDocument === true ? "1" : "0",
        locked: floating.lockAnchor === true ? "1" : "0",
        layoutInCell: floating.layoutInCell === true ? "1" : "0",
        relativeHeight: floating.zIndex ? floating.zIndex : transform.emus.y
      }));
      this.root.push(createSimplePos());
      this.root.push(createHorizontalPosition(floating.horizontalPosition));
      this.root.push(createVerticalPosition(floating.verticalPosition));
      this.root.push(createExtent({
        x: transform.emus.x,
        y: transform.emus.y
      }));
      this.root.push(createEffectExtent((_drawingOptions$effec = drawingOptions.effectExtent) !== null && _drawingOptions$effec !== void 0 ? _drawingOptions$effec : {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }));
      if (drawingOptions.floating !== void 0 && drawingOptions.floating.wrap !== void 0) switch (drawingOptions.floating.wrap.type) {
        case TextWrappingType.SQUARE:
          this.root.push(createWrapSquare(drawingOptions.floating.wrap, drawingOptions.floating.margins));
          break;
        case TextWrappingType.TIGHT:
          this.root.push(createWrapTight(drawingOptions.floating.margins, drawingOptions.floating.wrap));
          break;
        case TextWrappingType.THROUGH:
          this.root.push(createWrapThrough(drawingOptions.floating.margins, drawingOptions.floating.wrap));
          break;
        case TextWrappingType.TOP_AND_BOTTOM:
          this.root.push(createWrapTopAndBottom(drawingOptions.floating.margins));
          break;
        case TextWrappingType.NONE:
        default:
          this.root.push(createWrapNone());
      }
      else this.root.push(createWrapNone());
      this.root.push(new DocProperties(drawingOptions.docProperties, {
        link: drawingOptions.link,
        decorative: drawingOptions.decorative
      }));
      this.root.push(createGraphicFrameProperties(mediaData.type !== "graphic" || mediaData.lockAspectRatio !== false));
      this.root.push(new Graphic({
        mediaData,
        transform,
        outline: drawingOptions.outline,
        solidFill: drawingOptions.solidFill,
        crop: drawingOptions.crop
      }));
    }
  };
  var createInline = ({ mediaData, transform, docProperties, outline, solidFill, crop, effectExtent, link, decorative }) => {
    var _outline$width, _outline$width2, _outline$width3, _outline$width4;
    return new BuilderElement({
      name: "wp:inline",
      attributes: {
        distanceTop: {
          key: "distT",
          value: 0
        },
        distanceBottom: {
          key: "distB",
          value: 0
        },
        distanceLeft: {
          key: "distL",
          value: 0
        },
        distanceRight: {
          key: "distR",
          value: 0
        }
      },
      children: [
        createExtent({
          x: transform.emus.x,
          y: transform.emus.y
        }),
        createEffectExtent(effectExtent !== null && effectExtent !== void 0 ? effectExtent : outline ? {
          top: ((_outline$width = outline.width) !== null && _outline$width !== void 0 ? _outline$width : 9525) * 2,
          right: ((_outline$width2 = outline.width) !== null && _outline$width2 !== void 0 ? _outline$width2 : 9525) * 2,
          bottom: ((_outline$width3 = outline.width) !== null && _outline$width3 !== void 0 ? _outline$width3 : 9525) * 2,
          left: ((_outline$width4 = outline.width) !== null && _outline$width4 !== void 0 ? _outline$width4 : 9525) * 2
        } : {
          top: 0,
          right: 0,
          bottom: 0,
          left: 0
        }),
        new DocProperties(docProperties, {
          link,
          decorative
        }),
        createGraphicFrameProperties(mediaData.type !== "graphic" || mediaData.lockAspectRatio !== false),
        new Graphic({
          mediaData,
          transform,
          outline,
          solidFill,
          crop
        })
      ]
    });
  };
  var Drawing = class extends XmlComponent {
    constructor(imageData, drawingOptions = {}) {
      super("w:drawing");
      if (!drawingOptions.floating) this.root.push(createInline({
        mediaData: imageData,
        transform: imageData.transformation,
        docProperties: drawingOptions.docProperties,
        outline: drawingOptions.outline,
        solidFill: drawingOptions.solidFill,
        crop: drawingOptions.crop,
        effectExtent: drawingOptions.effectExtent,
        link: drawingOptions.link,
        decorative: drawingOptions.decorative
      }));
      else this.root.push(new Anchor({
        mediaData: imageData,
        transform: imageData.transformation,
        drawingOptions
      }));
    }
  };
  var convertDataURIToBinary = (dataURI) => {
    const base64Index = dataURI.indexOf(";base64,");
    const base64IndexWithOffset = base64Index === -1 ? 0 : base64Index + 8;
    return new Uint8Array(atob(dataURI.substring(base64IndexWithOffset)).split("").map((c) => c.charCodeAt(0)));
  };
  var standardizeData = (data) => typeof data === "string" ? convertDataURIToBinary(data) : data;
  var SIGNATURES = [
    ["png", [
      137,
      80,
      78,
      71,
      13,
      10,
      26,
      10
    ]],
    ["jpg", [
      255,
      216,
      255
    ]],
    ["gif", [
      71,
      73,
      70,
      56,
      55,
      97
    ]],
    ["gif", [
      71,
      73,
      70,
      56,
      57,
      97
    ]],
    ["bmp", [66, 77]]
  ];
  var imageTypeOf = ({ type, data }, name) => {
    if (type !== void 0) return type;
    const standardized = standardizeData(data);
    const bytes = ArrayBuffer.isView(standardized) ? new Uint8Array(standardized.buffer, standardized.byteOffset, standardized.byteLength) : new Uint8Array(standardized);
    const signature = SIGNATURES.find(([, start]) => start.every((byte, index) => bytes[index] === byte));
    if (signature === void 0) throw new Error(`${name}: type isn't given, and data isn't a PNG, JPEG, GIF or BMP file to read it from. Give its type`);
    return signature[0];
  };
  var createImageData = (options, key) => ({
    data: standardizeData(options.data),
    fileName: key,
    transformation: {
      pixels: {
        x: Math.round(options.transformation.width),
        y: Math.round(options.transformation.height)
      },
      emus: {
        x: Math.round(options.transformation.width * 9525),
        y: Math.round(options.transformation.height * 9525)
      },
      flip: options.transformation.flip,
      rotation: options.transformation.rotation ? options.transformation.rotation * 6e4 : void 0
    }
  });
  var createRegularImageData = (options, transformation, name) => {
    const type = imageTypeOf(options, name);
    return _objectSpread2({ type }, createImageData(_objectSpread2(_objectSpread2({}, options), {}, { transformation }), `${hashedId(options.data)}.${type}`));
  };
  var createDeletion = ({ id, author, date }, run) => new BuilderElement({
    name: "w:del",
    attributes: {
      id: {
        key: "w:id",
        value: id
      },
      author: {
        key: "w:author",
        value: author
      },
      date: {
        key: "w:date",
        value: date
      }
    },
    children: [run]
  });
  var ImageRun = class extends XmlComponent {
    constructor(options) {
      var _options$insertion;
      const imageData = options.type === "svg" ? _objectSpread2(_objectSpread2({ type: options.type }, createImageData(options, `${hashedId(options.data)}.svg`)), {}, { fallback: createRegularImageData(options.fallback, options.transformation, "ImageRun fallback") }) : createRegularImageData(options, options.transformation, "ImageRun");
      const drawing = new Drawing(imageData, {
        floating: options.floating,
        docProperties: options.altText,
        outline: options.outline,
        solidFill: options.solidFill,
        crop: options.crop,
        link: options.link,
        decorative: options.decorative
      });
      const properties = new RunProperties(options.run);
      const revision = (_options$insertion = options.insertion) !== null && _options$insertion !== void 0 ? _options$insertion : options.deletion;
      const rootName = options.insertion ? "w:ins" : options.deletion ? "w:del" : "w:r";
      super(rootName);
      _defineProperty(this, "imageData", void 0);
      if (revision) {
        this.root.push(new ChangeAttributes({
          id: revision.id,
          author: revision.author,
          date: revision.date
        }));
        const run = new BuilderElement({
          name: "w:r",
          children: [properties, drawing]
        });
        this.addChildElement(options.insertion && options.deletion ? createDeletion(options.deletion, run) : run);
      } else {
        this.root.push(properties);
        this.root.push(drawing);
      }
      this.imageData = imageData;
    }
    prepForXml(context) {
      context.file.Media.addImage(this.imageData.fileName, this.imageData);
      if (this.imageData.type === "svg") context.file.Media.addImage(this.imageData.fallback.fileName, this.imageData.fallback);
      return super.prepForXml(context);
    }
  };
  var LARGEST_ROMAN = 32767;
  var LARGEST_LETTERS = 780;
  var ROMAN = [
    [1e3, "M"],
    [900, "CM"],
    [500, "D"],
    [400, "CD"],
    [100, "C"],
    [90, "XC"],
    [50, "L"],
    [40, "XL"],
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"]
  ];
  var roman = (value) => value <= LARGEST_ROMAN ? ROMAN.reduce(({ rest, text }, [amount, numeral]) => ({
    rest: rest % amount,
    text: text + numeral.repeat(Math.floor(rest / amount))
  }), {
    rest: value,
    text: ""
  }).text : void 0;
  var letters = (value) => value === 0 ? "" : value <= LARGEST_LETTERS ? String.fromCharCode(65 + (value - 1) % 26).repeat(Math.ceil(value / 26)) : void 0;
  var ordinal = (value) => {
    var _ref;
    return `${value}${value % 100 >= 11 && value % 100 <= 13 ? "th" : (_ref = [
      "th",
      "st",
      "nd",
      "rd"
    ][value % 10]) !== null && _ref !== void 0 ? _ref : "th"}`;
  };
  var numberWriterOf = (format) => {
    const small = format.charAt(0) !== format.charAt(0).toUpperCase();
    const inCase = (write2) => (value) => {
      var _write;
      return small ? (_write = write2(value)) === null || _write === void 0 ? void 0 : _write.toLowerCase() : write2(value);
    };
    switch (format.toLowerCase()) {
      case "arabic":
        return String;
      case "roman":
        return inCase(roman);
      case "alphabetic":
        return inCase(letters);
      case "ordinal":
        return (value) => value > 0 ? ordinal(value) : void 0;
      case "arabicdash":
        return (value) => `- ${value} -`;
      default:
        return;
    }
  };
  var PLAIN_FORMATS = /* @__PURE__ */ new Set([
    "mergeformat",
    "charformat",
    "mergeformatinet"
  ]);
  var CASE_FORMATS = /* @__PURE__ */ new Set([
    "upper",
    "lower",
    "firstcap",
    "caps"
  ]);
  var isNumberPicture = (picture) => /^[#0,]*[#0][#0,]*$/.test(picture);
  var inNumberPicture = (value, picture) => {
    const zeros = [...picture].filter((character) => character === "0").length;
    const places = zeros + [...picture].filter((character) => character === "#").length;
    const digits = String(value).padStart(zeros, "0");
    if (digits.length < places || zeros === 0 && value === 0) return;
    return picture.includes(",") ? digits.replace(/\B(?=(\d{3})+$)/g, ",") : digits;
  };
  var inCapitals = (text, capitals) => {
    switch (capitals) {
      case "upper":
        return text.toUpperCase();
      case "lower":
        return text.toLowerCase();
      case "firstcap":
        return text.charAt(0).toUpperCase() + text.slice(1);
      default:
        return text;
    }
  };
  var numberFieldOf = (instruction) => {
    var _match;
    const field = new RegExp("^\\s*(PAGEREF|NUMPAGES|SECTIONPAGES)\\b(.*)$", "is").exec(instruction);
    const reference = (field === null || field === void 0 ? void 0 : field[1].toUpperCase()) === "PAGEREF" ? new RegExp('^\\s*("?)([^\\s"\\\\]+)\\1(.*)$', "s").exec(field[2]) : void 0;
    if (!field || field[1].toUpperCase() === "PAGEREF" && !reference) return;
    const parts = (_match = (reference ? reference[3] : field[2]).match(/"[^"]*"|\S+/g)) !== null && _match !== void 0 ? _match : [];
    let numberFormat;
    let picture;
    const capitals = [];
    let relative = false;
    let written = true;
    for (let index = 0; index < parts.length; index++) {
      const part = parts[index];
      const argument = () => {
        var _parts$index;
        return (part.length > 2 ? part.slice(2) : (_parts$index = parts[++index]) !== null && _parts$index !== void 0 ? _parts$index : "").replace(/^"(.*)"$/, "$1");
      };
      if (/^\\p$/i.test(part)) relative = true;
      else if (part.startsWith("\\#")) {
        var _picture;
        const value = argument();
        written && (written = picture === void 0 && isNumberPicture(value));
        (_picture = picture) !== null && _picture !== void 0 || (picture = value);
      } else if (part.startsWith("\\*")) {
        const name = argument();
        const lower = name.toLowerCase();
        if (CASE_FORMATS.has(lower)) capitals.push(lower);
        else if (name !== "" && !PLAIN_FORMATS.has(lower)) {
          var _numberFormat;
          written && (written = numberFormat === void 0 && numberWriterOf(name) !== void 0);
          (_numberFormat = numberFormat) !== null && _numberFormat !== void 0 || (numberFormat = name);
        }
      }
    }
    const own = _objectSpread2(_objectSpread2(_objectSpread2(_objectSpread2({}, numberFormat === void 0 ? {} : { numberFormat }), picture === void 0 ? {} : { picture }), capitals.length === 0 ? {} : { capitals: capitals[0] }), {}, { written: written && capitals.length <= 1 && capitals[0] !== "caps" && (numberFormat === void 0 || picture === void 0) });
    return reference ? _objectSpread2({
      type: "pageReference",
      bookmark: reference[2],
      relative
    }, own) : _objectSpread2({
      type: "pageCount",
      scope: field[1].toUpperCase() === "NUMPAGES" ? "document" : "section"
    }, own);
  };
  var prefixesPageNumbers = (instruction) => new RegExp("^\\s*TOC\\b.*\\\\s\\b", "is").test(instruction);
  var resultFrom = (instruction, { enclosing, within, inTextBox }, { estimate, sectionPageCount, blank, relativeTo }) => {
    const field = numberFieldOf(instruction);
    if (field === void 0) return;
    const { bookmarks, pageCount, bookmarkPageNumbers } = estimate;
    const { numberFormat, picture, capitals, written } = field;
    const writesNumber = numberFormat !== void 0 || picture !== void 0;
    const inFormat = (value) => value === void 0 ? void 0 : picture === void 0 ? numberWriterOf(numberFormat !== null && numberFormat !== void 0 ? numberFormat : "arabic")(value) : inNumberPicture(value, picture);
    const position = field.type === "pageReference" && field.relative && within === "counted" && !inTextBox ? relativeTo === null || relativeTo === void 0 ? void 0 : relativeTo(field.bookmark) : void 0;
    let result;
    if (!written) result = void 0;
    else if (field.type === "pageCount") result = inFormat(field.scope === "document" ? pageCount : sectionPageCount);
    else if (enclosing.some(prefixesPageNumbers)) result = void 0;
    else if (writesNumber) result = inFormat(bookmarkPageNumbers === null || bookmarkPageNumbers === void 0 ? void 0 : bookmarkPageNumbers.get(field.bookmark));
    else result = field.relative ? position : bookmarks.get(field.bookmark);
    return result === void 0 ? blank ? "" : void 0 : inCapitals(result, capitals);
  };
  var placeIn = (name, within) => name === "mc:Fallback" || within === "fallback" ? "fallback" : name === "w:del" || name === "w:moveFrom" ? "deleted" : within;
  var fillFields = (tree, elements, open, filling, within = "counted", inTextBox = false) => {
    for (let index = 0; index < elements.length; index++) {
      const element = elements[index];
      const name = tree.nameOf(element);
      if (name === void 0) continue;
      const current = open[open.length - 1];
      if (name === "w:fldChar") {
        const type = tree.attributeOf(element, "w:fldCharType");
        if (type === "begin") open.push({
          begin: element,
          instruction: "",
          inResult: false
        });
        else if (type === "separate" && current) {
          tree.writeClean(current.begin, current.instruction);
          current.inResult = true;
          current.result = filling.resultOf(current.instruction, {
            within,
            enclosing: open.slice(0, -1).map((field) => field.instruction),
            inTextBox
          });
          if (current.result !== void 0) {
            elements.splice(index + 1, 0, tree.textElement(current.result));
            index++;
          }
        } else if (type === "end") open.pop();
      } else if (name === "w:instrText" && current && !current.inResult) current.instruction += tree.textOf(element);
      else if ((name === "w:t" || name === "w:tab" || name === "w:br" || name === "w:cr") && (current === null || current === void 0 ? void 0 : current.result) !== void 0) {
        elements.splice(index, 1);
        index--;
      } else if (name === "w:fldSimple") {
        const result = filling.resultOf(String(tree.attributeOf(element, "w:instr")), {
          within,
          enclosing: open.map((field) => field.instruction),
          inTextBox
        });
        if (result === void 0) {
          var _tree$contentOf;
          fillFields(tree, (_tree$contentOf = tree.contentOf(element)) !== null && _tree$contentOf !== void 0 ? _tree$contentOf : [], [], filling, within, inTextBox);
        } else tree.setSimpleFieldResult(element, result);
      } else {
        var _tree$contentOf2;
        if (name === "w:p") {
          var _filling$beforeParagr;
          (_filling$beforeParagr = filling.beforeParagraph) === null || _filling$beforeParagr === void 0 || _filling$beforeParagr.call(filling, element);
        }
        fillFields(tree, (_tree$contentOf2 = tree.contentOf(element)) !== null && _tree$contentOf2 !== void 0 ? _tree$contentOf2 : [], open, filling, placeIn(name, within), inTextBox || name === "w:txbxContent");
        if (name === "w:p") filling.afterParagraph(element);
      }
    }
  };
  var sectionPropertiesIn = (tree, elements) => elements.flatMap((element) => {
    var _tree$contentOf3;
    const name = tree.nameOf(element);
    if (name === void 0) return [];
    return name === "w:sectPr" ? [element] : sectionPropertiesIn(tree, (_tree$contentOf3 = tree.contentOf(element)) !== null && _tree$contentOf3 !== void 0 ? _tree$contentOf3 : []);
  });
  var endsSection = (tree, paragraph) => {
    var _tree$contentOf4;
    return ((_tree$contentOf4 = tree.contentOf(paragraph)) !== null && _tree$contentOf4 !== void 0 ? _tree$contentOf4 : []).some((child2) => {
      var _tree$contentOf5;
      return tree.nameOf(child2) === "w:pPr" && ((_tree$contentOf5 = tree.contentOf(child2)) !== null && _tree$contentOf5 !== void 0 ? _tree$contentOf5 : []).some((part) => tree.nameOf(part) === "w:sectPr");
    });
  };
  var partPageCountsOf = (tree, body, sectionPageCounts) => {
    const countsOfParts = sectionPropertiesIn(tree, [body]).reduce((all, properties) => {
      var _tree$contentOf6, _all;
      const references = ((_tree$contentOf6 = tree.contentOf(properties)) !== null && _tree$contentOf6 !== void 0 ? _tree$contentOf6 : []).flatMap((child2) => {
        const name = tree.nameOf(child2);
        return name === "w:headerReference" || name === "w:footerReference" ? [[`${name} ${String(tree.attributeOf(child2, "w:type"))}`, String(tree.attributeOf(child2, "r:id"))]] : [];
      });
      return [...all, new Map([...(_all = all[all.length - 1]) !== null && _all !== void 0 ? _all : [], ...references])];
    }, []).reduce((counts, parts, section) => {
      for (const id of parts.values()) {
        var _counts$get;
        counts.set(id, [...(_counts$get = counts.get(id)) !== null && _counts$get !== void 0 ? _counts$get : [], sectionPageCounts[section]]);
      }
      return counts;
    }, /* @__PURE__ */ new Map());
    return new Map([...countsOfParts].flatMap(([id, [first, ...rest]]) => first !== void 0 && rest.every((count) => count === first) ? [[id, first]] : []));
  };
  var fillBodyFields = (tree, body, estimate, { blank }) => {
    const { sectionPageCounts = [], relativePositions } = estimate;
    let section = 0;
    const relativeCounts = /* @__PURE__ */ new Map();
    const relativeTo = (bookmark2) => {
      var _relativeCounts$get, _relativePositions$ge;
      const count = (_relativeCounts$get = relativeCounts.get(bookmark2)) !== null && _relativeCounts$get !== void 0 ? _relativeCounts$get : 0;
      relativeCounts.set(bookmark2, count + 1);
      return relativePositions === null || relativePositions === void 0 || (_relativePositions$ge = relativePositions.get(bookmark2)) === null || _relativePositions$ge === void 0 ? void 0 : _relativePositions$ge[count];
    };
    fillFields(tree, [body], [], {
      resultOf: (instruction, place) => resultFrom(instruction, place, {
        estimate,
        sectionPageCount: sectionPageCounts[section],
        blank,
        relativeTo
      }),
      afterParagraph: (paragraph) => {
        section += endsSection(tree, paragraph) ? 1 : 0;
      }
    });
    return partPageCountsOf(tree, body, sectionPageCounts);
  };
  var fillPartFields = (tree, part, estimate, { blank, sectionPageCount, notes = false }) => {
    const onPage = (bookmark2) => {
      const page = estimate.bookmarks.get(bookmark2);
      return page === void 0 ? void 0 : `on page ${page}`;
    };
    fillFields(tree, [part], [], {
      resultOf: (instruction, place) => resultFrom(instruction, place, _objectSpread2({
        estimate,
        sectionPageCount,
        blank
      }, notes ? { relativeTo: onPage } : {})),
      afterParagraph: () => void 0
    });
  };
  var fillSequenceFields = (tree, body, { beforeParagraph, resultOf }) => fillFields(tree, [body], [], {
    resultOf: (instruction, { within }) => resultOf(instruction, within),
    beforeParagraph,
    afterParagraph: () => void 0
  });
  var FieldInstruction = class extends XmlComponent {
    constructor(properties = {}) {
      super("w:instrText");
      _defineProperty(this, "properties", void 0);
      this.properties = properties;
      this.root.push(new TextAttributes({ space: SpaceType.PRESERVE }));
      let instruction = "TOC";
      if (this.properties.captionLabel) instruction = `${instruction} \\a "${this.properties.captionLabel}"`;
      if (this.properties.entriesFromBookmark) instruction = `${instruction} \\b "${this.properties.entriesFromBookmark}"`;
      if (this.properties.captionLabelIncludingNumbers) instruction = `${instruction} \\c "${this.properties.captionLabelIncludingNumbers}"`;
      if (this.properties.sequenceAndPageNumbersSeparator) instruction = `${instruction} \\d "${this.properties.sequenceAndPageNumbersSeparator}"`;
      if (this.properties.tcFieldIdentifier) instruction = `${instruction} \\f "${this.properties.tcFieldIdentifier}"`;
      if (this.properties.hyperlink) instruction = `${instruction} \\h`;
      if (this.properties.tcFieldLevelRange) instruction = `${instruction} \\l "${this.properties.tcFieldLevelRange}"`;
      if (this.properties.pageNumbersEntryLevelsRange) instruction = `${instruction} \\n "${this.properties.pageNumbersEntryLevelsRange}"`;
      if (this.properties.headingStyleRange) instruction = `${instruction} \\o "${this.properties.headingStyleRange}"`;
      if (this.properties.entryAndPageNumberSeparator) instruction = `${instruction} \\p "${this.properties.entryAndPageNumberSeparator}"`;
      if (this.properties.seqFieldIdentifierForPrefix) instruction = `${instruction} \\s "${this.properties.seqFieldIdentifierForPrefix}"`;
      if (this.properties.stylesWithLevels && this.properties.stylesWithLevels.length) {
        const styles = this.properties.stylesWithLevels.map((sl) => `${sl.styleName},${sl.level}`).join(",");
        instruction = `${instruction} \\t "${styles}"`;
      }
      if (this.properties.useAppliedParagraphOutlineLevel) instruction = `${instruction} \\u`;
      if (this.properties.preserveTabInEntries) instruction = `${instruction} \\w`;
      if (this.properties.preserveNewLineInEntries) instruction = `${instruction} \\x`;
      if (this.properties.hideTabAndPageNumbersInWebView) instruction = `${instruction} \\z`;
      this.root.push(instruction);
    }
  };
  var StructuredDocumentTagContent = class extends XmlComponent {
    constructor() {
      super("w:sdtContent");
    }
  };
  var beginOf = (beginDirty) => beginDirty === void 0 ? createBeginDirtyWithoutPageNumbers() : createBegin(beginDirty);
  var writtenTables = /* @__PURE__ */ new WeakMap();
  var HeadingBookmarkIds = class {
    constructor() {
      _defineProperty(this, "ids", []);
    }
    get(index) {
      var _this$ids, _this$ids$index;
      (_this$ids$index = (_this$ids = this.ids)[index]) !== null && _this$ids$index !== void 0 || (_this$ids[index] = bookmarkUniqueNumericId());
      return this.ids[index];
    }
  };
  var nameOf$4 = (element) => typeof element === "object" && element !== null ? Object.keys(element)[0] : void 0;
  var childrenOf$1 = (element) => {
    const name = nameOf$4(element);
    const content = name === void 0 ? void 0 : element[name];
    return Array.isArray(content) ? content : content === void 0 ? [] : [content];
  };
  var childOf$2 = (element, name) => childrenOf$1(element).find((child2) => nameOf$4(child2) === name);
  var attributeOf = (element, attribute2) => {
    var _childOf;
    return (_childOf = childOf$2(element, "_attr")) === null || _childOf === void 0 || (_childOf = _childOf._attr) === null || _childOf === void 0 ? void 0 : _childOf[attribute2];
  };
  var numberAttributeOf = (element, attribute2) => {
    const value = attributeOf(element, attribute2);
    return value === void 0 ? void 0 : Number(value);
  };
  var BLOCK_CONTAINERS = /* @__PURE__ */ new Set([
    "w:tbl",
    "w:tr",
    "w:tc",
    "w:sdt",
    "w:sdtContent",
    "w:customXml"
  ]);
  var blocksOf = (elements) => elements.flatMap((element) => {
    const name = nameOf$4(element);
    if (name === "w:p" || writtenTables.has(element)) return [element];
    return name !== void 0 && BLOCK_CONTAINERS.has(name) ? blocksOf(childrenOf$1(element)) : [];
  });
  var TEXT_CONTAINERS = /* @__PURE__ */ new Set([
    "w:r",
    "w:hyperlink",
    "w:ins",
    "w:moveTo",
    "w:smartTag",
    "w:customXml",
    "w:sdt",
    "w:sdtContent",
    "w:fldSimple",
    "w:dir",
    "w:bdo"
  ]);
  var textOfRunContent = (element) => {
    switch (nameOf$4(element)) {
      case "w:t":
        return childrenOf$1(element).filter((child2) => typeof child2 === "string").join("");
      case "w:tab":
        return "	";
      case "w:br":
        return [void 0, "textWrapping"].includes(attributeOf(element, "w:type")) ? "\n" : "";
      case "w:cr":
        return "\n";
      case "w:noBreakHyphen":
        return "-";
      default:
        return "";
    }
  };
  var textOf$1 = (paragraph) => {
    const fields = [];
    const read = (element) => {
      const name = nameOf$4(element);
      if (name !== void 0 && TEXT_CONTAINERS.has(name)) return childrenOf$1(element).map(read).join("");
      if (name === "w:fldChar") {
        const type = attributeOf(element, "w:fldCharType");
        if (type === "begin") fields.push(false);
        else if (type === "separate") fields[fields.length - 1] = true;
        else fields.pop();
        return "";
      }
      return fields.every(Boolean) ? textOfRunContent(element) : "";
    };
    return childrenOf$1(paragraph).map(read).join("");
  };
  var bookmarkMarksOf = (element) => {
    const name = nameOf$4(element);
    if (name === "w:bookmarkStart") return [{
      start: true,
      id: attributeOf(element, "w:id"),
      name: attributeOf(element, "w:name")
    }];
    if (name === "w:bookmarkEnd") return [{
      start: false,
      id: attributeOf(element, "w:id")
    }];
    return name === void 0 || name === "_attr" ? [] : childrenOf$1(element).flatMap(bookmarkMarksOf);
  };
  var bookmarksOf = (paragraphs) => {
    const open = /* @__PURE__ */ new Map();
    return paragraphs.map((paragraph) => {
      const marks = bookmarkMarksOf(paragraph);
      const names = /* @__PURE__ */ new Set([...open.values(), ...marks.flatMap((mark) => mark.start ? [mark.name] : [])]);
      for (const mark of marks) if (mark.start) open.set(mark.id, mark.name);
      else open.delete(mark.id);
      return names;
    });
  };
  var paragraphDetailsOf = (paragraphs, followBookmarks) => {
    const bookmarks = followBookmarks ? bookmarksOf(paragraphs) : [];
    return paragraphs.map((element, index) => {
      var _bookmarks$index;
      const properties = childOf$2(element, "w:pPr");
      return {
        element,
        styleId: attributeOf(childOf$2(properties, "w:pStyle"), "w:val"),
        outlineLevel: numberAttributeOf(childOf$2(properties, "w:outlineLvl"), "w:val"),
        text: textOf$1(element),
        bookmarks: (_bookmarks$index = bookmarks[index]) !== null && _bookmarks$index !== void 0 ? _bookmarks$index : /* @__PURE__ */ new Set()
      };
    });
  };
  var stylesOf = (context) => {
    var _context$file;
    const styles = (_context$file = context.file) === null || _context$file === void 0 || (_context$file = _context$file.Styles) === null || _context$file === void 0 ? void 0 : _context$file.prepForXml(context);
    return new Map(childrenOf$1(styles).filter((style) => nameOf$4(style) === "w:style" && ["paragraph", void 0].includes(attributeOf(style, "w:type"))).map((style) => [attributeOf(style, "w:styleId"), {
      name: attributeOf(childOf$2(style, "w:name"), "w:val"),
      basedOn: attributeOf(childOf$2(style, "w:basedOn"), "w:val"),
      outlineLevel: numberAttributeOf(childOf$2(childOf$2(style, "w:pPr"), "w:outlineLvl"), "w:val")
    }]));
  };
  var parseRange = (range) => {
    const match = /^\s*(\d+)\s*-\s*(\d+)\s*$/.exec(range);
    return match ? [Number(match[1]), Number(match[2])] : void 0;
  };
  var isWithin = (level, [from, to]) => level >= from && level <= to;
  var headingLevelOf = (styleId, styles) => {
    var _styles$get$name, _styles$get;
    if (styleId === void 0) return;
    const match = /^heading ?([1-9])$/i.exec((_styles$get$name = (_styles$get = styles.get(styleId)) === null || _styles$get === void 0 ? void 0 : _styles$get.name) !== null && _styles$get$name !== void 0 ? _styles$get$name : styleId);
    return match ? Number(match[1]) : void 0;
  };
  var styleOutlineLevelOf = (styleId, styles, depth = 0) => {
    var _style$outlineLevel;
    if (styleId === void 0 || depth > styles.size) return;
    const style = styles.get(styleId);
    const heading = headingLevelOf(styleId, styles);
    return (_style$outlineLevel = style === null || style === void 0 ? void 0 : style.outlineLevel) !== null && _style$outlineLevel !== void 0 ? _style$outlineLevel : heading === void 0 ? styleOutlineLevelOf(style === null || style === void 0 ? void 0 : style.basedOn, styles, depth + 1) : heading - 1;
  };
  var headingLevels = (context) => {
    const styles = stylesOf(context);
    return (paragraph) => {
      const properties = childOf$2(paragraph, "w:pPr");
      const styleId = attributeOf(childOf$2(properties, "w:pStyle"), "w:val");
      const heading = headingLevelOf(styleId, styles);
      const outlineLevel = outlineLevelOf({
        styleId,
        outlineLevel: numberAttributeOf(childOf$2(properties, "w:outlineLvl"), "w:val")
      }, styles);
      const outline = outlineLevel === void 0 || outlineLevel >= 9 ? void 0 : outlineLevel + 1;
      if (heading !== void 0 && (outline === void 0 || outline === heading)) return heading;
      return outline === void 0 ? void 0 : "unclear";
    };
  };
  var outlineLevelOf = (paragraph, styles) => {
    var _paragraph$outlineLev;
    return (_paragraph$outlineLev = paragraph.outlineLevel) !== null && _paragraph$outlineLev !== void 0 ? _paragraph$outlineLev : styleOutlineLevelOf(paragraph.styleId, styles);
  };
  var levelIn = (properties, paragraph, styles) => {
    var _styles$get2;
    const { entriesFromBookmark, headingStyleRange, stylesWithLevels = [], useAppliedParagraphOutlineLevel } = properties;
    if (paragraph.text.trim() === "" || entriesFromBookmark && !paragraph.bookmarks.has(entriesFromBookmark)) return;
    const names = [paragraph.styleId, paragraph.styleId === void 0 ? void 0 : (_styles$get2 = styles.get(paragraph.styleId)) === null || _styles$get2 === void 0 ? void 0 : _styles$get2.name].filter((name) => name !== void 0).map((name) => name.toLowerCase());
    const listed = stylesWithLevels.find((style) => names.includes(style.styleName.toLowerCase()));
    if (listed) return listed.level;
    const namesItsEntries = Boolean(headingStyleRange) || stylesWithLevels.length > 0 || Boolean(useAppliedParagraphOutlineLevel) || Boolean(properties.tcFieldIdentifier) || Boolean(properties.tcFieldLevelRange) || Boolean(properties.captionLabel) || Boolean(properties.captionLabelIncludingNumbers);
    const headingRange = headingStyleRange ? parseRange(headingStyleRange) : namesItsEntries ? void 0 : [1, 9];
    const heading = headingLevelOf(paragraph.styleId, styles);
    if (headingRange && heading !== void 0 && isWithin(heading, headingRange)) return heading;
    const outlineLevel = useAppliedParagraphOutlineLevel ? outlineLevelOf(paragraph, styles) : void 0;
    return outlineLevel !== void 0 && isWithin(outlineLevel + 1, headingRange !== null && headingRange !== void 0 ? headingRange : [1, 9]) ? outlineLevel + 1 : void 0;
  };
  var titleRunsOf = (title, properties) => {
    const text = properties.preserveTabInEntries ? title : title.replace(/\t/g, " ");
    return (properties.preserveNewLineInEntries ? text.split("\n") : [text.replace(/\n/g, " ")]).map((line, index) => new TextRun({
      break: index > 0 ? 1 : void 0,
      children: line.split("	").flatMap((part, partIndex) => [...partIndex > 0 ? [new Tab()] : [], ...part === "" ? [] : [part]])
    }));
  };
  var numberRunsOf = ({ text, separator }) => separator === "tab" ? [new TextRun(text), new TextRun({ children: [new Tab()] })] : [new TextRun(`${text} `)];
  var numberTabStopOf = (level, width) => {
    const end = 240 * (level - 1) + width + 240;
    return end <= 1920 ? Math.ceil(end / 240) * 240 : Math.round(end);
  };
  var entryStyleOf = (level, styles) => {
    var _find$, _find;
    return (_find$ = (_find = [...styles].find(([, style]) => {
      var _style$name;
      return ((_style$name = style.name) === null || _style$name === void 0 ? void 0 : _style$name.toLowerCase()) === `toc ${level}`;
    })) === null || _find === void 0 ? void 0 : _find[0]) !== null && _find$ !== void 0 ? _find$ : `TOC${level}`;
  };
  var contentOf = ({ properties, beginDirty, textWidth, tabLeader }, entries, styles, context) => {
    var _parseRange;
    const withoutPageNumbers = properties.pageNumbersEntryLevelsRange ? (_parseRange = parseRange(properties.pageNumbersEntryLevelsRange)) !== null && _parseRange !== void 0 ? _parseRange : [1, 9] : void 0;
    const content = new StructuredDocumentTagContent();
    entries.forEach((entry, index) => {
      var _entry$listNumber;
      const hasPageNumber = withoutPageNumbers === void 0 || !isWithin(entry.level, withoutPageNumbers);
      const children = [
        ...entry.listNumber ? numberRunsOf(entry.listNumber) : [],
        ...titleRunsOf(entry.title, properties),
        ...hasPageNumber ? [new TextRun({ children: [properties.entryAndPageNumberSeparator || new Tab()] }), new PageReference(entry.bookmark, { hyperlink: properties.hyperlink })] : []
      ];
      content.addChildElement(new Paragraph({
        style: entryStyleOf(entry.level, styles),
        tabStops: [...((_entry$listNumber = entry.listNumber) === null || _entry$listNumber === void 0 ? void 0 : _entry$listNumber.separator) === "tab" ? [{
          type: "left",
          position: numberTabStopOf(entry.level, entry.listNumber.width)
        }] : [], {
          type: "right",
          position: textWidth,
          leader: tabLeader
        }],
        children: [...index === 0 ? [new Run({ children: [
          beginOf(beginDirty),
          new FieldInstruction(properties),
          createSeparate()
        ] })] : [], ...properties.hyperlink ? [new InternalHyperlink({
          anchor: entry.bookmark,
          children
        })] : children]
      }));
    });
    content.addChildElement(new Paragraph({ children: [new Run({ children: [createEnd()] })] }));
    return content.prepForXml(context);
  };
  var bookmark = (paragraph, name, id, context) => {
    const children = childrenOf$1(paragraph);
    const start = children.findIndex((child2) => nameOf$4(child2) === "w:pPr") + 1;
    paragraph["w:p"] = [
      ...children.slice(0, start),
      new BookmarkStart(name, id).prepForXml(context),
      ...children.slice(start),
      new BookmarkEnd(id).prepForXml(context)
    ];
  };
  var fillTablesOfContents = (body, context, bookmarkIds, listNumbersOf) => {
    const blocks = blocksOf(childrenOf$1(body));
    const tables = blocks.flatMap((block) => {
      const options = writtenTables.get(block);
      return options ? [[block, options]] : [];
    });
    if (tables.length === 0) return;
    const styles = stylesOf(context);
    const followBookmarks = tables.some(([, { properties }]) => Boolean(properties.entriesFromBookmark));
    const paragraphs = paragraphDetailsOf(blocks.filter((block) => nameOf$4(block) === "w:p"), followBookmarks);
    const takenNames = new Set(bookmarkMarksOf(body).flatMap((mark) => mark.start ? [mark.name] : []));
    let place = 0;
    const nextName = () => {
      do
        place++;
      while (takenNames.has(`_Toc${place}`));
      return `_Toc${place}`;
    };
    const headings = paragraphs.map((paragraph) => ({
      paragraph,
      levels: tables.map(([, { properties }]) => levelIn(properties, paragraph, styles))
    })).filter(({ levels }) => levels.some((level) => level !== void 0)).map((heading, index) => _objectSpread2(_objectSpread2({}, heading), {}, {
      id: bookmarkIds.get(index),
      name: nextName()
    }));
    for (const { paragraph, id, name } of headings) bookmark(paragraph.element, name, id, context);
    const listNumbers = headings.length > 0 ? listNumbersOf === null || listNumbersOf === void 0 ? void 0 : listNumbersOf(body) : void 0;
    tables.forEach(([table, options], index) => {
      const entries = headings.flatMap(({ paragraph, levels, name }) => {
        const level = levels[index];
        const listNumber = listNumbers === null || listNumbers === void 0 ? void 0 : listNumbers.get(name);
        return level === void 0 ? [] : [_objectSpread2({
          title: paragraph.text,
          level,
          bookmark: name
        }, listNumber ? { listNumber } : {})];
      });
      if (entries.length === 0) return;
      table["w:sdt"] = childrenOf$1(table).map((child2) => nameOf$4(child2) === "w:sdtContent" ? contentOf(options, entries, styles, context) : child2);
    });
  };
  var IDENTIFIER = new RegExp("^\\p{L}[\\p{L}\\p{N}_]*$", "u");
  var sequenceOf = (switches) => {
    var _step, _format;
    let step;
    let hidden = false;
    let format;
    let caseFormat = false;
    let picture = false;
    for (let index = 0; index < switches.length; index++) {
      var _switches, _next;
      const name = switches[index];
      const argument = (_switches = switches[index + 1]) !== null && _switches !== void 0 ? _switches : "";
      let next;
      if (index === 0 && !name.startsWith("\\")) next = { type: "bookmark" };
      else if (name === "\\c" || name === "\\n") next = { type: name === "\\c" ? "repeat" : "next" };
      else if ((name === "\\r" || name === "\\s") && /^\d+$/.test(argument)) {
        index++;
        next = name === "\\r" ? {
          type: "reset",
          to: Number(argument)
        } : {
          type: "heading",
          level: Number(argument)
        };
      } else if (name === "\\h") hidden = true;
      else if (name === "\\#" && index + 1 < switches.length) {
        index++;
        picture = true;
      } else if (name === "\\*" && index + 1 < switches.length) {
        const value = switches[++index];
        if (CASE_FORMATS.has(value.toLowerCase())) caseFormat = true;
        else if (!PLAIN_FORMATS.has(value.toLowerCase())) {
          if (format !== void 0) return;
          format = value;
        }
      } else return;
      if (next && step) return;
      step = (_next = next) !== null && _next !== void 0 ? _next : step;
    }
    if ((step === null || step === void 0 ? void 0 : step.type) === "bookmark" && switches.length > 1) return;
    const written = !picture && !(caseFormat && format !== void 0 && format.toLowerCase() !== "arabic");
    return {
      step: (_step = step) !== null && _step !== void 0 ? _step : { type: "next" },
      hidden: hidden && format === void 0,
      format: written ? (_format = format) !== null && _format !== void 0 ? _format : "ARABIC" : ""
    };
  };
  var sequenceFieldOf = (instruction) => {
    var _match$1$match;
    const match = new RegExp("^\\s*SEQ\\b(.*)$", "is").exec(instruction);
    if (!match) return;
    const [written, ...switches] = (_match$1$match = match[1].match(/"[^"]*"|\S+/g)) !== null && _match$1$match !== void 0 ? _match$1$match : [];
    if (written === void 0) return {};
    const identifier = written.replace(/^"(.*)"$/, "$1");
    return IDENTIFIER.test(identifier) ? {
      identifier,
      sequence: sequenceOf(switches)
    } : { identifier };
  };
  var isSequenceField = (instruction) => sequenceFieldOf(instruction) !== void 0;
  var identifiersIn = (element) => {
    if (typeof element !== "object" || element === null) return [];
    if (Array.isArray(element)) return element.flatMap(identifiersIn);
    return Object.entries(element).flatMap(([name, content]) => {
      return [...(name === "w:instrText" && Array.isArray(content) ? content : name === "_attr" ? [content["w:instr"]] : []).flatMap((instruction) => {
        const field = typeof instruction === "string" ? sequenceFieldOf(instruction) : void 0;
        return (field === null || field === void 0 ? void 0 : field.identifier) === void 0 ? [] : [field.identifier.toLowerCase()];
      }), ...identifiersIn(content)];
    });
  };
  var identifiersInCommentsOf = (context) => {
    var _context$file;
    const comments = (_context$file = context.file) === null || _context$file === void 0 ? void 0 : _context$file.Comments;
    if (!comments) return /* @__PURE__ */ new Set();
    const wrapper = {
      View: comments,
      Relationships: comments.Relationships
    };
    return new Set(identifiersIn(comments.prepForXml(_objectSpread2(_objectSpread2({}, context), {}, {
      viewWrapper: wrapper,
      stack: []
    }))));
  };
  var sequenceNumbering = (context) => {
    const levelOf = headingLevels(context);
    const numbers = /* @__PURE__ */ new Map();
    const counted = /* @__PURE__ */ new Map();
    const headingsAt = [];
    let unclearAt = -1;
    let paragraph = -1;
    let unknown;
    const afterHeading = (key, level) => {
      var _counted$get;
      const headingAt = Math.max(-1, ...headingsAt.slice(1, level + 1).filter((at) => at !== void 0));
      const since = ((_counted$get = counted.get(key)) !== null && _counted$get !== void 0 ? _counted$get : []).filter((field) => field.paragraph >= headingAt);
      const followed = since.every(({ step }) => (step === null || step === void 0 ? void 0 : step.type) === "next" || (step === null || step === void 0 ? void 0 : step.type) === "heading" && step.level === level);
      return unclearAt > headingAt || !followed ? void 0 : since.length + 1;
    };
    return {
      startParagraph: (element) => {
        paragraph++;
        const level = levelOf(element);
        if (level === "unclear") unclearAt = paragraph;
        else if (level !== void 0) headingsAt[level] = paragraph;
      },
      numberOf: (instruction, place) => {
        var _unknown, _counted$get2, _numberWriterOf;
        const { identifier, sequence } = sequenceFieldOf(instruction);
        if (identifier === void 0 || place === "fallback") return;
        (_unknown = unknown) !== null && _unknown !== void 0 || (unknown = identifiersInCommentsOf(context));
        const key = identifier.toLowerCase();
        if ((sequence === null || sequence === void 0 ? void 0 : sequence.step.type) === "bookmark" && place === "counted" && !unknown.has(key)) return;
        const before = numbers.has(key) ? numbers.get(key) : 0;
        const step = unknown.has(key) || place === "deleted" ? void 0 : sequence === null || sequence === void 0 ? void 0 : sequence.step;
        const value = (step === null || step === void 0 ? void 0 : step.type) === "reset" ? step.to : (step === null || step === void 0 ? void 0 : step.type) === "repeat" ? before : (step === null || step === void 0 ? void 0 : step.type) === "heading" ? afterHeading(key, step.level) : (step === null || step === void 0 ? void 0 : step.type) === "next" && before !== void 0 ? before + 1 : void 0;
        numbers.set(key, value);
        counted.set(key, [...(_counted$get2 = counted.get(key)) !== null && _counted$get2 !== void 0 ? _counted$get2 : [], _objectSpread2({ paragraph }, value === void 0 ? {} : { step })]);
        return value === void 0 || sequence === void 0 ? void 0 : sequence.hidden ? "" : (_numberWriterOf = numberWriterOf(sequence.format)) === null || _numberWriterOf === void 0 ? void 0 : _numberWriterOf(value);
      }
    };
  };
  var nameOf$3 = (element) => {
    const name = typeof element === "object" && element !== null && !Array.isArray(element) ? Object.keys(element)[0] : void 0;
    return name === "_attr" ? void 0 : name;
  };
  var textElement = (text) => ({ "w:t": [{ _attr: { "xml:space": "preserve" } }, text] });
  var FORMATTED = {
    nameOf: nameOf$3,
    contentOf: (element) => {
      const content = element[nameOf$3(element)];
      return Array.isArray(content) ? content : void 0;
    },
    attributeOf: (element, attribute2) => {
      var _holder$_attr;
      const content = element[nameOf$3(element)];
      const holder = Array.isArray(content) ? content.find((child2) => typeof child2 === "object" && child2 !== null && "_attr" in child2) : content;
      return holder === null || holder === void 0 || (_holder$_attr = holder._attr) === null || _holder$_attr === void 0 ? void 0 : _holder$_attr[attribute2];
    },
    textOf: (element) => FORMATTED.contentOf(element).filter((part) => typeof part === "string").join(""),
    textElement,
    writeClean: (begin) => {
      if (isDirtyWithoutPageNumbers(begin)) {
        const attributes = begin["w:fldChar"]._attr;
        begin["w:fldChar"] = { _attr: Object.fromEntries(Object.entries(attributes).filter(([key]) => key !== "w:dirty")) };
      }
    },
    setSimpleFieldResult: (element, text) => {
      const content = element["w:fldSimple"];
      element["w:fldSimple"] = [...(Array.isArray(content) ? content : [content]).filter((child2) => typeof child2 === "object" && child2 !== null && "_attr" in child2), { "w:r": [textElement(text)] }];
    }
  };
  var estimates = /* @__PURE__ */ new WeakMap();
  var fillSequenceNumbers = (body, context) => {
    const { startParagraph, numberOf } = sequenceNumbering(context);
    fillSequenceFields(FORMATTED, body, {
      beforeParagraph: (paragraph) => startParagraph(paragraph),
      resultOf: (instruction, within) => isSequenceField(instruction) ? numberOf(instruction, within) : void 0
    });
  };
  var fillPageNumbers = (body, context, estimator) => {
    const estimate = estimator(body, context);
    const partPageCounts = fillBodyFields(FORMATTED, body, estimate, { blank: false });
    if (context.file) estimates.set(context.file, {
      estimate,
      partPageCounts
    });
  };
  var fillPartPageNumbers = (part, context, referenceId) => {
    const written = context.file && estimates.get(context.file);
    if (!part || !written) return;
    const sectionPageCount = referenceId === void 0 ? void 0 : written.partPageCounts.get(`rId${referenceId}`);
    const notes = "w:footnotes" in part || "w:endnotes" in part;
    fillPartFields(FORMATTED, part, written.estimate, {
      blank: false,
      sectionPageCount,
      notes
    });
  };
  var RelationshipsAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", { xmlns: "xmlns" });
    }
  };
  var Relationships = class Relationships2 extends XmlComponent {
    constructor() {
      super("Relationships");
      this.root.push(new RelationshipsAttributes({ xmlns: "http://schemas.openxmlformats.org/package/2006/relationships" }));
    }
    /**
    * Creates a new relationship to another part in the package.
    *
    * @param id - Unique identifier for this relationship (will be prefixed with "rId")
    * @param type - Relationship type URI (e.g., image, header, hyperlink)
    * @param target - Path to the target part
    * @param targetMode - Optional mode indicating if target is external
    */
    addRelationship(id, type, target, targetMode) {
      this.root.push(createRelationship(`rId${id}`, type, target, targetMode));
    }
    /**
    * Creates a copy of the relationships given. Relationships added to the copy aren't added to them, so the compiler
    * adds the ones it writes for a part, such as to its images, to a copy, and packing a document again doesn't add
    * them a second time.
    *
    * Static, as `IContext` is public and has `Relationships`, so a new instance member would change the public API.
    *
    * @param relationships - The relationships to copy
    */
    static copy(relationships) {
      const copy = new Relationships2();
      copy.root.push(...relationships.root.slice(1));
      return copy;
    }
    /**
    * Gets the count of relationships in this collection.
    * Excludes the attributes element from the count.
    */
    get RelationshipCount() {
      return this.root.length - 1;
    }
  };
  var CommentAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        id: "w:id",
        initials: "w:initials",
        author: "w:author",
        date: "w:date"
      });
    }
  };
  var RootCommentsAttributes = class extends XmlAttributeComponent {
    constructor(..._args3) {
      super(..._args3);
      _defineProperty(this, "xmlKeys", {
        "xmlns:wpc": "xmlns:wpc",
        "xmlns:cx": "xmlns:cx",
        "xmlns:cx1": "xmlns:cx1",
        "xmlns:cx2": "xmlns:cx2",
        "xmlns:cx3": "xmlns:cx3",
        "xmlns:cx4": "xmlns:cx4",
        "xmlns:cx5": "xmlns:cx5",
        "xmlns:cx6": "xmlns:cx6",
        "xmlns:cx7": "xmlns:cx7",
        "xmlns:cx8": "xmlns:cx8",
        "xmlns:mc": "xmlns:mc",
        "xmlns:aink": "xmlns:aink",
        "xmlns:am3d": "xmlns:am3d",
        "xmlns:o": "xmlns:o",
        "xmlns:r": "xmlns:r",
        "xmlns:m": "xmlns:m",
        "xmlns:v": "xmlns:v",
        "xmlns:wp14": "xmlns:wp14",
        "xmlns:wp": "xmlns:wp",
        "xmlns:w10": "xmlns:w10",
        "xmlns:w": "xmlns:w",
        "xmlns:w14": "xmlns:w14",
        "xmlns:w15": "xmlns:w15",
        "xmlns:w16cex": "xmlns:w16cex",
        "xmlns:w16cid": "xmlns:w16cid",
        "xmlns:w16": "xmlns:w16",
        "xmlns:w16sdtdh": "xmlns:w16sdtdh",
        "xmlns:w16se": "xmlns:w16se",
        "xmlns:wpg": "xmlns:wpg",
        "xmlns:wpi": "xmlns:wpi",
        "xmlns:wne": "xmlns:wne",
        "xmlns:wps": "xmlns:wps",
        "mc:Ignorable": "mc:Ignorable"
      });
    }
  };
  var Comment = class extends XmlComponent {
    constructor({ id, initials, author, date = /* @__PURE__ */ new Date(), children }, paraId) {
      super("w:comment");
      _defineProperty(this, "paraId", void 0);
      this.paraId = paraId;
      this.root.push(new CommentAttributes({
        id,
        initials,
        author,
        date: date.toISOString()
      }));
      for (const child2 of children) this.root.push(child2);
    }
    /**
    * Serializes this comment to XML, injecting w14:paraId and w14:textId into the last
    * paragraph when threading is active. These attributes link the comment to its
    * corresponding w15:commentEx entry in commentsExtended.xml.
    */
    prepForXml(context) {
      const result = super.prepForXml(context);
      if (!result || !this.paraId) return result;
      const commentChildren = result["w:comment"];
      if (!Array.isArray(commentChildren)) return result;
      for (let i3 = commentChildren.length - 1; i3 >= 0; i3--) {
        const child2 = commentChildren[i3];
        if (child2 && typeof child2 === "object" && "w:p" in child2) {
          const pChildren = child2["w:p"];
          if (Array.isArray(pChildren)) pChildren.unshift({ _attr: {
            "w14:paraId": this.paraId,
            "w14:textId": this.paraId
          } });
          break;
        }
      }
      return result;
    }
  };
  var commentIdToParaId = (id) => (id + 1).toString(16).toUpperCase().padStart(8, "0");
  var Comments = class extends XmlComponent {
    constructor({ children }) {
      super("w:comments");
      _defineProperty(this, "relationships", void 0);
      _defineProperty(this, "threadData", void 0);
      _defineProperty(this, "commentIdsData", void 0);
      _defineProperty(this, "isEmpty", void 0);
      this.isEmpty = children.length === 0;
      this.root.push(new RootCommentsAttributes({
        "xmlns:wpc": "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
        "xmlns:cx": "http://schemas.microsoft.com/office/drawing/2014/chartex",
        "xmlns:cx1": "http://schemas.microsoft.com/office/drawing/2015/9/8/chartex",
        "xmlns:cx2": "http://schemas.microsoft.com/office/drawing/2015/10/21/chartex",
        "xmlns:cx3": "http://schemas.microsoft.com/office/drawing/2016/5/9/chartex",
        "xmlns:cx4": "http://schemas.microsoft.com/office/drawing/2016/5/10/chartex",
        "xmlns:cx5": "http://schemas.microsoft.com/office/drawing/2016/5/11/chartex",
        "xmlns:cx6": "http://schemas.microsoft.com/office/drawing/2016/5/12/chartex",
        "xmlns:cx7": "http://schemas.microsoft.com/office/drawing/2016/5/13/chartex",
        "xmlns:cx8": "http://schemas.microsoft.com/office/drawing/2016/5/14/chartex",
        "xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
        "xmlns:aink": "http://schemas.microsoft.com/office/drawing/2016/ink",
        "xmlns:am3d": "http://schemas.microsoft.com/office/drawing/2017/model3d",
        "xmlns:o": "urn:schemas-microsoft-com:office:office",
        "xmlns:r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
        "xmlns:m": "http://schemas.openxmlformats.org/officeDocument/2006/math",
        "xmlns:v": "urn:schemas-microsoft-com:vml",
        "xmlns:wp14": "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
        "xmlns:wp": "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
        "xmlns:w10": "urn:schemas-microsoft-com:office:word",
        "xmlns:w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
        "xmlns:w14": "http://schemas.microsoft.com/office/word/2010/wordml",
        "xmlns:w15": "http://schemas.microsoft.com/office/word/2012/wordml",
        "xmlns:w16cex": "http://schemas.microsoft.com/office/word/2018/wordml/cex",
        "xmlns:w16cid": "http://schemas.microsoft.com/office/word/2016/wordml/cid",
        "xmlns:w16": "http://schemas.microsoft.com/office/word/2018/wordml",
        "xmlns:w16sdtdh": "http://schemas.microsoft.com/office/word/2020/wordml/sdtdatahash",
        "xmlns:w16se": "http://schemas.microsoft.com/office/word/2015/wordml/symex",
        "xmlns:wpg": "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
        "xmlns:wpi": "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
        "xmlns:wne": "http://schemas.microsoft.com/office/word/2006/wordml",
        "xmlns:wps": "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
        "mc:Ignorable": "w14 w15 wp14"
      }));
      const hasThreading = children.some((child2) => child2.parentId !== void 0);
      const hasDurableIds = children.some((child2) => child2.durableId !== void 0);
      if (hasThreading || hasDurableIds) {
        const idToParaId = new Map(children.map((child2) => [child2.id, commentIdToParaId(child2.id)]));
        for (const child2 of children) this.root.push(new Comment(child2, idToParaId.get(child2.id)));
        if (hasThreading) this.threadData = children.map((child2) => ({
          paraId: idToParaId.get(child2.id),
          parentParaId: child2.parentId !== void 0 ? idToParaId.get(child2.parentId) : void 0,
          done: child2.resolved
        }));
        if (hasDurableIds) this.commentIdsData = children.map((child2) => {
          var _child$durableId;
          return {
            paraId: idToParaId.get(child2.id),
            durableId: (_child$durableId = child2.durableId) !== null && _child$durableId !== void 0 ? _child$durableId : idToParaId.get(child2.id)
          };
        });
      } else for (const child2 of children) this.root.push(new Comment(child2));
      this.relationships = new Relationships();
    }
    get Relationships() {
      return this.relationships;
    }
    /** Thread data for commentsExtended.xml, or undefined when no comments use parentId. */
    get ThreadData() {
      return this.threadData;
    }
    /** Comment id data for commentsIds.xml, or undefined when no comments carry a durableId. */
    get CommentIdsData() {
      return this.commentIdsData;
    }
    /** Whether there are no comments, in which case the document has no comments.xml part. */
    get IsEmpty() {
      return this.isEmpty;
    }
    /**
    * Formats the comments, with the page numbers worked out for their document written into their fields, when the
    * document's body is written with an estimate of its pages.
    */
    prepForXml(context) {
      const xml = super.prepForXml(context);
      fillPartPageNumbers(xml, context);
      return xml;
    }
  };
  var CommentsExtendedAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        "xmlns:wpc": "xmlns:wpc",
        "xmlns:mc": "xmlns:mc",
        "xmlns:w15": "xmlns:w15",
        "mc:Ignorable": "mc:Ignorable"
      });
    }
  };
  var CommentExAttributes = class extends XmlAttributeComponent {
    constructor(..._args2) {
      super(..._args2);
      _defineProperty(this, "xmlKeys", {
        paraId: "w15:paraId",
        paraIdParent: "w15:paraIdParent",
        done: "w15:done"
      });
    }
  };
  var CommentEx = class extends XmlComponent {
    constructor(options) {
      super("w15:commentEx");
      this.root.push(new CommentExAttributes({
        paraId: options.paraId,
        paraIdParent: options.parentParaId,
        done: options.done !== void 0 ? options.done ? "1" : "0" : void 0
      }));
    }
  };
  var CommentsExtended = class extends XmlComponent {
    constructor(threadData) {
      super("w15:commentsEx");
      this.root.push(new CommentsExtendedAttributes({
        "xmlns:wpc": "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
        "xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
        "xmlns:w15": "http://schemas.microsoft.com/office/word/2012/wordml",
        "mc:Ignorable": "w15"
      }));
      for (const data of threadData) this.root.push(new CommentEx(data));
    }
  };
  var CommentIdAttributes = class extends XmlAttributeComponent {
    constructor(..._args3) {
      super(..._args3);
      _defineProperty(this, "xmlKeys", {
        paraId: "w16cid:paraId",
        durableId: "w16cid:durableId"
      });
    }
  };
  var CommentId = class extends XmlComponent {
    constructor(options) {
      super("w16cid:commentId");
      this.root.push(new CommentIdAttributes({
        paraId: options.paraId,
        durableId: options.durableId
      }));
    }
  };
  var CommentsIdsAttributes = class extends XmlAttributeComponent {
    constructor(..._args4) {
      super(..._args4);
      _defineProperty(this, "xmlKeys", {
        "xmlns:w16cid": "xmlns:w16cid",
        "xmlns:mc": "xmlns:mc",
        "mc:Ignorable": "mc:Ignorable"
      });
    }
  };
  var CommentsIds = class extends XmlComponent {
    constructor(commentIdsData) {
      super("w16cid:commentsIds");
      this.root.push(new CommentsIdsAttributes({
        "xmlns:w16cid": "http://schemas.microsoft.com/office/word/2016/wordml/cid",
        "xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
        "mc:Ignorable": "w16cid"
      }));
      for (const data of commentIdsData) this.root.push(new CommentId(data));
    }
  };
  var EndnoteReference = class extends EmptyElement {
    constructor() {
      super("w:endnoteRef");
    }
  };
  var Tab = class extends EmptyElement {
    constructor() {
      super("w:tab");
    }
  };
  var PageBreakBefore = class extends XmlComponent {
    constructor() {
      super("w:pageBreakBefore");
    }
  };
  var LineRuleType = {
    /** Line spacing is at least the specified value */
    AT_LEAST: "atLeast",
    /** Writes `exactly`, which isn't a value the schema allows, so Word ignores it. Use {@link LineRuleType.EXACT} for an exact line height. */
    EXACTLY: "exactly",
    /** Line spacing is exactly the specified value */
    EXACT: "exact",
    /** Line spacing is automatically determined based on content */
    AUTO: "auto"
  };
  var createSpacing = ({ after, before, line, lineRule, beforeAutoSpacing, afterAutoSpacing }) => new BuilderElement({
    name: "w:spacing",
    attributes: {
      after: {
        key: "w:after",
        value: after
      },
      before: {
        key: "w:before",
        value: before
      },
      line: {
        key: "w:line",
        value: line
      },
      lineRule: {
        key: "w:lineRule",
        value: lineRule
      },
      beforeAutoSpacing: {
        key: "w:beforeAutospacing",
        value: beforeAutoSpacing
      },
      afterAutoSpacing: {
        key: "w:afterAutospacing",
        value: afterAutoSpacing
      }
    }
  });
  var HeadingLevel = {
    /** Heading 1 style */
    HEADING_1: "Heading1",
    /** Heading 2 style */
    HEADING_2: "Heading2",
    /** Heading 3 style */
    HEADING_3: "Heading3",
    /** Heading 4 style */
    HEADING_4: "Heading4",
    /** Heading 5 style */
    HEADING_5: "Heading5",
    /** Heading 6 style */
    HEADING_6: "Heading6",
    /** Title style */
    TITLE: "Title"
  };
  var createParagraphStyle = (styleId) => new BuilderElement({
    name: "w:pStyle",
    attributes: { val: {
      key: "w:val",
      value: styleId
    } }
  });
  var TabStopType = {
    /** Left-aligned tab stop */
    LEFT: "left",
    /** Right-aligned tab stop */
    RIGHT: "right",
    /** Center-aligned tab stop */
    CENTER: "center",
    /** Bar tab stop - inserts a vertical bar at the position */
    BAR: "bar",
    /** Clears a tab stop at the specified position */
    CLEAR: "clear",
    /** Decimal-aligned tab stop - aligns on decimal point */
    DECIMAL: "decimal",
    /** End-aligned tab stop (right-to-left equivalent) */
    END: "end",
    /** List tab stop for numbered lists */
    NUM: "num",
    /** Start-aligned tab stop (left-to-right equivalent) */
    START: "start"
  };
  var createTabStopItem = ({ type, position, leader }) => new BuilderElement({
    name: "w:tab",
    attributes: {
      val: {
        key: "w:val",
        value: type
      },
      pos: {
        key: "w:pos",
        value: signedTwipsMeasureValue(position)
      },
      leader: {
        key: "w:leader",
        value: leader
      }
    }
  });
  var createTabStop = (tabDefinitions) => new BuilderElement({
    name: "w:tabs",
    children: tabDefinitions.map((tabDefinition) => createTabStopItem(tabDefinition))
  });
  var NumberProperties = class extends XmlComponent {
    constructor(numberId, indentLevel) {
      super("w:numPr");
      this.root.push(new IndentLevel(indentLevel));
      this.root.push(new NumberId(numberId));
    }
  };
  var IndentLevel = class extends XmlComponent {
    constructor(level) {
      super("w:ilvl");
      if (level > 9) throw new Error("Level cannot be greater than 9. Read more here: https://answers.microsoft.com/en-us/msoffice/forum/all/does-word-support-more-than-9-list-levels/d130fdcd-1781-446d-8c84-c6c79124e4d7");
      this.root.push(new Attributes({ val: level }));
    }
  };
  var NumberId = class extends XmlComponent {
    constructor(id) {
      super("w:numId");
      this.root.push(new Attributes({ val: typeof id === "string" ? `{${id}}` : id }));
    }
  };
  var FileChild = class extends XmlComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(
        this,
        /** Marker property identifying this as a FileChild */
        "fileChild",
        /* @__PURE__ */ Symbol()
      );
    }
  };
  var HyperlinkAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        id: "r:id",
        history: "w:history",
        anchor: "w:anchor"
      });
    }
  };
  var ConcreteHyperlink = class extends XmlComponent {
    /**
    * @param children - Inline content of the hyperlink
    * @param relationshipId - Id of the external relationship, without the rId prefix
    * @param anchor - Bookmark name or external URL fragment
    * @param externalLink - The full address of an external hyperlink, so the relationship id is kept alongside its anchor
    */
    constructor(children, relationshipId, anchor, externalLink) {
      super("w:hyperlink");
      _defineProperty(this, "linkId", void 0);
      _defineProperty(this, "drawingLink", void 0);
      this.linkId = relationshipId;
      this.drawingLink = anchor && externalLink !== void 0 ? new DrawingLink(externalLink) : void 0;
      const attributes = new HyperlinkAttributes({
        history: 1,
        anchor: anchor ? anchor : void 0,
        id: !anchor || externalLink !== void 0 ? `rId${this.linkId}` : void 0
      });
      this.root.push(attributes);
      children.forEach((child2) => {
        this.root.push(child2);
      });
    }
    /**
    * Creates the `a:hlinkClick` of a picture in the hyperlink, which links to the same address.
    *
    * The hyperlink decides which relationship its pictures use, rather than the pictures reading `linkId`, because only it
    * knows whether that relationship has lost the fragment to `w:anchor`. The picture's relationship is added as the
    * picture is written, through the context's relationships, so it lands in the part the picture is in, both when
    * packing and when patching.
    *
    * @param context - The context the picture is written in, whose relationships get the picture's link if it has its own
    * @param declareNamespace - Declares the DrawingML namespace, for elements outside `a:graphic` such as `wp:docPr`
    */
    createDrawingClick(context, declareNamespace) {
      if (!this.drawingLink) return createHyperlinkClick(this.linkId, declareNamespace);
      this.drawingLink.addRelationship(context);
      return this.drawingLink.createClick(declareNamespace);
    }
  };
  var InternalHyperlink = class extends ConcreteHyperlink {
    constructor(options) {
      super(options.children, uniqueId(), options.anchor);
    }
  };
  var ExternalHyperlink = class extends XmlComponent {
    constructor(options) {
      super("w:externalHyperlink");
      _defineProperty(this, "options", void 0);
      this.options = options;
    }
  };
  var BookmarkStartAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        id: "w:id",
        name: "w:name"
      });
    }
  };
  var BookmarkEndAttributes = class extends XmlAttributeComponent {
    constructor(..._args2) {
      super(..._args2);
      _defineProperty(this, "xmlKeys", { id: "w:id" });
    }
  };
  var Bookmark = class Bookmark2 {
    constructor(options) {
      _defineProperty(this, "start", void 0);
      _defineProperty(this, "children", void 0);
      _defineProperty(this, "end", void 0);
      const linkId = bookmarkUniqueNumericId();
      this.start = new BookmarkStart(options.id, linkId);
      this.children = options.children;
      this.end = new BookmarkEnd(linkId);
    }
    /**
    * The components written in this bookmark's place: its start, its children and its end. A bookmark in its
    * children is written the same way, so one bookmark can hold another.
    *
    * @internal
    */
    get writtenAs() {
      return [
        this.start,
        ...this.children.flatMap((child2) => child2 instanceof Bookmark2 ? child2.writtenAs : [child2]),
        this.end
      ];
    }
  };
  var BookmarkStart = class extends XmlComponent {
    constructor(id, linkId) {
      super("w:bookmarkStart");
      const attributes = new BookmarkStartAttributes({
        name: id,
        id: linkId
      });
      this.root.push(attributes);
    }
  };
  var BookmarkEnd = class extends XmlComponent {
    constructor(linkId) {
      super("w:bookmarkEnd");
      const attributes = new BookmarkEndAttributes({ id: linkId });
      this.root.push(attributes);
    }
  };
  var createOutlineLevel = (level) => new BuilderElement({
    name: "w:outlineLvl",
    attributes: { val: {
      key: "w:val",
      value: level
    } }
  });
  var PageReferenceFieldInstruction = class extends XmlComponent {
    constructor(bookmarkId, options = {}) {
      super("w:instrText");
      this.root.push(new TextAttributes({ space: SpaceType.PRESERVE }));
      let instruction = `PAGEREF ${bookmarkId}`;
      if (options.hyperlink) instruction = `${instruction} \\h`;
      if (options.useRelativePosition) instruction = `${instruction} \\p`;
      this.root.push(instruction);
    }
  };
  var PageReference = class extends Run {
    constructor(bookmarkId, options = {}) {
      super({ children: [
        createBeginDirtyWithoutPageNumbers(),
        new PageReferenceFieldInstruction(bookmarkId, options),
        createSeparate(),
        createEnd()
      ] });
    }
  };
  var MAX_ANCHOR_LENGTH = 255;
  var externalHyperlinkTarget = (link) => {
    const index = link.indexOf("#");
    const fragmentLength = link.length - index - 1;
    return index > 0 && fragmentLength > 0 && fragmentLength <= MAX_ANCHOR_LENGTH ? {
      target: link.slice(0, index),
      anchor: link.slice(index + 1)
    } : { target: link };
  };
  var listKey = (reference, instance, restartedListId) => restartedListId === void 0 ? `${reference}-${instance}` : `${reference}-restart ${restartedListId}`;
  var createFontRelationship = ({ id, fontKey, subsetted }, name) => new BuilderElement({
    name,
    attributes: _objectSpread2({ id: {
      key: "r:id",
      value: id
    } }, fontKey ? { fontKey: {
      key: "w:fontKey",
      value: `{${fontKey.toUpperCase()}}`
    } } : {}),
    children: [...subsetted ? [new OnOffElement("w:subsetted", subsetted)] : []]
  });
  var createFont = ({ name, altName, panose1, charset, family, notTrueType, pitch, sig, embedRegular, embedBold, embedItalic, embedBoldItalic }) => new BuilderElement({
    name: "w:font",
    attributes: { name: {
      key: "w:name",
      value: name
    } },
    children: [
      ...altName ? [createStringElement("w:altName", altName)] : [],
      ...panose1 ? [createStringElement("w:panose1", panose1)] : [],
      ...charset ? [createStringElement("w:charset", charset)] : [],
      ...family ? [createStringElement("w:family", family)] : [],
      ...notTrueType ? [new OnOffElement("w:notTrueType", notTrueType)] : [],
      ...pitch ? [createStringElement("w:pitch", pitch)] : [],
      ...sig ? [new BuilderElement({
        name: "w:sig",
        attributes: {
          usb0: {
            key: "w:usb0",
            value: sig.usb0
          },
          usb1: {
            key: "w:usb1",
            value: sig.usb1
          },
          usb2: {
            key: "w:usb2",
            value: sig.usb2
          },
          usb3: {
            key: "w:usb3",
            value: sig.usb3
          },
          csb0: {
            key: "w:csb0",
            value: sig.csb0
          },
          csb1: {
            key: "w:csb1",
            value: sig.csb1
          }
        }
      })] : [],
      ...embedRegular ? [createFontRelationship(embedRegular, "w:embedRegular")] : [],
      ...embedBold ? [createFontRelationship(embedBold, "w:embedBold")] : [],
      ...embedItalic ? [createFontRelationship(embedItalic, "w:embedItalic")] : [],
      ...embedBoldItalic ? [createFontRelationship(embedBoldItalic, "w:embedBoldItalic")] : []
    ]
  });
  var createEmbeddedFont = ({ name, characterSet, embedRegular, embedBold, embedItalic, embedBoldItalic }) => createFont({
    name,
    sig: {
      usb0: "E0002AFF",
      usb1: "C000247B",
      usb2: "00000009",
      usb3: "00000000",
      csb0: "000001FF",
      csb1: "00000000"
    },
    charset: characterSet,
    family: "auto",
    pitch: "variable",
    embedRegular,
    embedBold,
    embedItalic,
    embedBoldItalic
  });
  var createFontTable = (fonts) => new BuilderElement({
    name: "w:fonts",
    attributes: {
      mc: {
        key: "xmlns:mc",
        value: "http://schemas.openxmlformats.org/markup-compatibility/2006"
      },
      r: {
        key: "xmlns:r",
        value: "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
      },
      w: {
        key: "xmlns:w",
        value: "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
      },
      w14: {
        key: "xmlns:w14",
        value: "http://schemas.microsoft.com/office/word/2010/wordml"
      },
      w15: {
        key: "xmlns:w15",
        value: "http://schemas.microsoft.com/office/word/2012/wordml"
      },
      w16cex: {
        key: "xmlns:w16cex",
        value: "http://schemas.microsoft.com/office/word/2018/wordml/cex"
      },
      w16cid: {
        key: "xmlns:w16cid",
        value: "http://schemas.microsoft.com/office/word/2016/wordml/cid"
      },
      w16: {
        key: "xmlns:w16",
        value: "http://schemas.microsoft.com/office/word/2018/wordml"
      },
      w16sdtdh: {
        key: "xmlns:w16sdtdh",
        value: "http://schemas.microsoft.com/office/word/2020/wordml/sdtdatahash"
      },
      w16se: {
        key: "xmlns:w16se",
        value: "http://schemas.microsoft.com/office/word/2015/wordml/symex"
      },
      Ignorable: {
        key: "mc:Ignorable",
        value: "w14 w15 w16se w16cid w16 w16cex w16sdtdh"
      }
    },
    children: fonts.map(createEmbeddedFont)
  });
  var FACES = [
    {
      option: "data",
      element: "embedRegular",
      bold: false,
      italic: false
    },
    {
      option: "bold",
      element: "embedBold",
      bold: true,
      italic: false
    },
    {
      option: "italic",
      element: "embedItalic",
      bold: false,
      italic: true
    },
    {
      option: "boldItalic",
      element: "embedBoldItalic",
      bold: true,
      italic: true
    }
  ];
  var FontWrapper = class {
    constructor(options) {
      _defineProperty(this, "options", void 0);
      _defineProperty(this, "fontTable", void 0);
      _defineProperty(this, "relationships", void 0);
      _defineProperty(
        this,
        /** @deprecated Use `files`, which has the file and key of each face a font embeds, not only the regular face's key */
        "fontOptionsWithKey",
        []
      );
      _defineProperty(
        this,
        /** The files of the faces the fonts embed, in order: the Nth is `fonts/font<N>.odttf`, with the relationship `rId<N>` */
        "files",
        []
      );
      this.options = options;
      const faces = options.map((font) => FACES.flatMap(({ option, element, bold, italic }) => {
        const data = font[option];
        return data ? [{
          element,
          file: {
            name: font.name,
            data,
            bold,
            italic,
            fontKey: uniqueUuid()
          }
        }] : [];
      }));
      this.files = faces.flatMap((ofFont) => ofFont.map(({ file }) => file));
      this.fontOptionsWithKey = options.map((font, index) => _objectSpread2(_objectSpread2({}, font), {}, { fontKey: faces[index][0].file.fontKey }));
      this.fontTable = createFontTable(options.map((font, index) => _objectSpread2({
        name: font.name,
        characterSet: font.characterSet
      }, Object.fromEntries(faces[index].map(({ element, file }) => [element, {
        id: `rId${this.files.indexOf(file) + 1}`,
        fontKey: file.fontKey
      }])))));
      this.relationships = new Relationships();
      for (let i3 = 0; i3 < this.files.length; i3++) this.relationships.addRelationship(i3 + 1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/font", `fonts/font${i3 + 1}.odttf`);
    }
    get View() {
      return this.fontTable;
    }
    get Relationships() {
      return this.relationships;
    }
  };
  var createWordWrap = () => new BuilderElement({
    name: "w:wordWrap",
    attributes: { val: {
      key: "w:val",
      value: 0
    } }
  });
  var createFrameProperties = (options) => {
    var _options$space, _options$space2;
    return new BuilderElement({
      name: "w:framePr",
      attributes: {
        anchorLock: {
          key: "w:anchorLock",
          value: options.anchorLock
        },
        dropCap: {
          key: "w:dropCap",
          value: options.dropCap
        },
        width: {
          key: "w:w",
          value: options.width
        },
        height: {
          key: "w:h",
          value: options.height
        },
        x: {
          key: "w:x",
          value: options.position ? options.position.x : void 0
        },
        y: {
          key: "w:y",
          value: options.position ? options.position.y : void 0
        },
        anchorHorizontal: {
          key: "w:hAnchor",
          value: options.anchor.horizontal
        },
        anchorVertical: {
          key: "w:vAnchor",
          value: options.anchor.vertical
        },
        spaceHorizontal: {
          key: "w:hSpace",
          value: (_options$space = options.space) === null || _options$space === void 0 ? void 0 : _options$space.horizontal
        },
        spaceVertical: {
          key: "w:vSpace",
          value: (_options$space2 = options.space) === null || _options$space2 === void 0 ? void 0 : _options$space2.vertical
        },
        rule: {
          key: "w:hRule",
          value: options.rule
        },
        alignmentX: {
          key: "w:xAlign",
          value: options.alignment ? options.alignment.x : void 0
        },
        alignmentY: {
          key: "w:yAlign",
          value: options.alignment ? options.alignment.y : void 0
        },
        lines: {
          key: "w:lines",
          value: options.lines
        },
        wrap: {
          key: "w:wrap",
          value: options.wrap
        }
      }
    });
  };
  var currentRestartedLists = /* @__PURE__ */ new WeakMap();
  var restartedListIds = uniqueNumericIdCreator();
  var RIGHT_TO_LEFT_ALIGNMENTS = {
    left: "right",
    right: "left"
  };
  var ParagraphProperties = class extends IgnoreIfEmptyXmlComponent {
    /**
    * Creates paragraph properties.
    *
    * @param options - The paragraph formatting to emit
    * @param config - Controls how the element is assembled; see {@link IParagraphPropertiesConfig}
    */
    constructor(options, { implicitListParagraphStyle = true, inListOrder = true } = {}) {
      super("w:pPr", options === null || options === void 0 ? void 0 : options.includeIfEmpty);
      _defineProperty(this, "numbering", void 0);
      _defineProperty(
        this,
        /** The paragraph's `w:numPr`, which is written again with its list's id each time the paragraph is written */
        "numberProperties",
        void 0
      );
      if (!options) return this;
      if (options.style) this.push(createParagraphStyle(options.style));
      else if (options.heading) this.push(createParagraphStyle(options.heading));
      else if (implicitListParagraphStyle && (options.bullet || options.numbering && !options.numbering.custom)) this.push(createParagraphStyle("ListParagraph"));
      if (options.keepNext !== void 0) this.push(new OnOffElement("w:keepNext", options.keepNext));
      if (options.keepLines !== void 0) this.push(new OnOffElement("w:keepLines", options.keepLines));
      if (options.pageBreakBefore) this.push(new PageBreakBefore());
      if (options.frame) this.push(createFrameProperties(options.frame));
      if (options.widowControl !== void 0) this.push(new OnOffElement("w:widowControl", options.widowControl));
      if (options.bullet) this.push(new NumberProperties(1, options.bullet.level));
      if (options.numbering) {
        const { reference: list, instance, level, restart } = options.numbering;
        const reference = typeof list === "string" ? list : list.reference;
        const numberProperties = new NumberProperties(listKey(reference, instance !== null && instance !== void 0 ? instance : 0), level);
        this.numbering = {
          reference,
          level,
          instance,
          restartedListId: restart && inListOrder && instance === void 0 ? restartedListIds() : void 0,
          definition: typeof list === "string" ? void 0 : list
        };
        this.numberProperties = numberProperties;
        this.push(numberProperties);
      } else if (options.numbering === false) this.push(new NumberProperties(0, 0));
      if (options.suppressLineNumbers !== void 0) this.push(new OnOffElement("w:suppressLineNumbers", options.suppressLineNumbers));
      if (options.thematicBreak) this.push(new ThematicBreak(options.border));
      else if (options.border) this.push(new Border(options.border));
      if (options.shading) this.push(createShading(options.shading));
      const tabDefinitions = [
        ...options.rightTabStop !== void 0 ? [{
          type: TabStopType.RIGHT,
          position: options.rightTabStop
        }] : [],
        ...options.tabStops ? options.tabStops : [],
        ...options.leftTabStop !== void 0 ? [{
          type: TabStopType.LEFT,
          position: options.leftTabStop
        }] : []
      ];
      if (tabDefinitions.length > 0) this.push(createTabStop(tabDefinitions));
      if (options.wordWrap) this.push(createWordWrap());
      if (options.overflowPunctuation) this.push(new OnOffElement("w:overflowPunct", options.overflowPunctuation));
      if (options.autoSpaceLatinAndEastAsianText !== void 0) this.push(new OnOffElement("w:autoSpaceDE", options.autoSpaceLatinAndEastAsianText));
      if (options.autoSpaceEastAsianText !== void 0) this.push(new OnOffElement("w:autoSpaceDN", options.autoSpaceEastAsianText));
      if (options.bidirectional !== void 0) this.push(new OnOffElement("w:bidi", options.bidirectional));
      if (options.spacing) this.push(createSpacing(options.spacing));
      if (options.indent) this.push(createIndent(options.indent));
      if (options.contextualSpacing !== void 0) this.push(new OnOffElement("w:contextualSpacing", options.contextualSpacing));
      if (options.alignment) this.push(createAlignment(options.bidirectional && RIGHT_TO_LEFT_ALIGNMENTS[options.alignment] || options.alignment));
      if (options.outlineLevel !== void 0) this.push(createOutlineLevel(options.outlineLevel));
      if (options.run) this.push(new ParagraphRunProperties(options.run));
      if (options.revision) this.push(new ParagraphPropertiesChange(options.revision));
    }
    /**
    * Adds a property element to the paragraph properties.
    *
    * @param item - The XML component to add to the paragraph properties
    */
    push(item) {
      this.root.push(item);
    }
    /**
    * Adds the section properties (`w:sectPr`) of the section this paragraph ends.
    *
    * They go after the paragraph's run properties and before its revision (`w:pPrChange`),
    * the order CT_PPr gives them.
    *
    * @param sectionProperties - The properties of the section the paragraph ends
    */
    addSectionProperties(sectionProperties) {
      const revisionIndex = this.root.findIndex((item) => item instanceof ParagraphPropertiesChange);
      if (revisionIndex === -1) {
        this.root.push(sectionProperties);
        return;
      }
      this.root.splice(revisionIndex, 0, sectionProperties);
    }
    /**
    * Removes the section properties added with {@link addSectionProperties}.
    *
    * @param sectionProperties - The properties of the section to remove
    */
    removeSectionProperties(sectionProperties) {
      const index = this.root.indexOf(sectionProperties);
      if (index !== -1) this.root.splice(index, 1);
    }
    /**
    * Prepares the paragraph properties for XML serialization.
    *
    * This method works out which list instance a numbered paragraph is in, from where it is in its part when it
    * leaves out `instance`, and creates the concrete numbering instance for it before the properties are converted to XML.
    *
    * @param context - The XML context containing document and file information
    * @returns The prepared XML object, or undefined if the component should be ignored
    */
    prepForXml(context) {
      var _this$numbering;
      if (this.numbering) {
        var _this$numbering$resta, _currentRestartedList;
        const { reference, level, instance = 0, definition } = this.numbering;
        const restartedListId = this.numbering.instance === void 0 ? (_this$numbering$resta = this.numbering.restartedListId) !== null && _this$numbering$resta !== void 0 ? _this$numbering$resta : (_currentRestartedList = currentRestartedLists.get(context)) === null || _currentRestartedList === void 0 ? void 0 : _currentRestartedList.get(reference) : void 0;
        if (!(context.viewWrapper instanceof FontWrapper)) context.file.Numbering.createConcreteNumberingInstance(reference, instance, definition, restartedListId);
        const numberProperties = new NumberProperties(listKey(reference, instance, restartedListId), level);
        this.root.splice(this.root.indexOf(this.numberProperties), 1, numberProperties);
        this.numberProperties = numberProperties;
      }
      const result = super.prepForXml(context);
      if (((_this$numbering = this.numbering) === null || _this$numbering === void 0 ? void 0 : _this$numbering.restartedListId) !== void 0) {
        var _currentRestartedList2;
        currentRestartedLists.set(context, new Map([...(_currentRestartedList2 = currentRestartedLists.get(context)) !== null && _currentRestartedList2 !== void 0 ? _currentRestartedList2 : [], [this.numbering.reference, this.numbering.restartedListId]]));
      }
      return result;
    }
  };
  var ParagraphPropertiesChange = class extends XmlComponent {
    constructor(options) {
      super("w:pPrChange");
      this.root.push(new ChangeAttributes({
        id: options.id,
        author: options.author,
        date: options.date
      }));
      this.root.push(new ParagraphProperties(_objectSpread2(_objectSpread2({}, options), {}, {
        run: void 0,
        includeIfEmpty: true
      }), { inListOrder: false }));
    }
  };
  var Paragraph = class Paragraph2 extends FileChild {
    constructor(options) {
      super("w:p");
      _defineProperty(
        this,
        /** The options the paragraph was made with. A paragraph made from a string has it as its `text` */
        "options",
        void 0
      );
      _defineProperty(this, "properties", void 0);
      _defineProperty(this, "alignment", void 0);
      this.options = typeof options === "string" ? { text: options } : options;
      if (typeof options === "string") {
        this.alignment = {};
        this.properties = new ParagraphProperties({});
        this.root.push(this.properties);
        this.root.push(new TextRun(options));
        return this;
      }
      this.alignment = {
        alignment: options.alignment,
        bidirectional: options.bidirectional
      };
      this.properties = new ParagraphProperties(options);
      this.root.push(this.properties);
      if (options.text) this.root.push(new TextRun(options.text));
      if (options.children) for (const child2 of options.children) {
        if (child2 instanceof Bookmark) {
          this.root.push(...child2.writtenAs);
          continue;
        }
        this.root.push(child2);
      }
    }
    prepForXml(context) {
      for (const element of this.root) if (elementOf(element) === "w:externalHyperlink") {
        const index = this.root.indexOf(element);
        const { options } = element;
        const { target, anchor } = externalHyperlinkTarget(options.link);
        const concreteHyperlink = new ConcreteHyperlink(options.children, uniqueId(), anchor, options.link);
        context.viewWrapper.Relationships.addRelationship(concreteHyperlink.linkId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", target, TargetModeType.EXTERNAL);
        this.root[index] = concreteHyperlink;
      }
      return super.prepForXml(context);
    }
    /**
    * Ends a section at this paragraph by adding the section's properties to the paragraph's properties,
    * as Word does with the last paragraph of each section but the last.
    *
    * The body adds them only while it is written and removes them afterwards with
    * {@link removeSectionProperties}, so the same paragraph can be used in other documents.
    *
    * @internal
    * @param sectionProperties - The properties of the section the paragraph ends
    */
    addSectionProperties(sectionProperties) {
      this.properties.addSectionProperties(sectionProperties);
    }
    /**
    * Removes the section properties added with {@link addSectionProperties}.
    *
    * @internal
    * @param sectionProperties - The properties of the section to remove
    */
    removeSectionProperties(sectionProperties) {
      this.properties.removeSectionProperties(sectionProperties);
    }
    /**
    * The paragraph's alignment and direction, which a table gives the empty paragraphs of the cells it adds below a
    * cell merged down rows (`rowSpan`), so that the merged cell is aligned as one.
    *
    * @internal
    */
    get Alignment() {
      return this.alignment;
    }
    /**
    * Makes a new paragraph with the paragraph's options and these, which take the place of its own, such as to indent
    * the paragraphs a parser made. The paragraph itself is left as it is, and the new one has the same children.
    *
    * Each option given replaces the paragraph's whole option: to keep the rest of its spacing, give
    * `spacing: { ...paragraph.options.spacing, before: 240 }`. An option given as `undefined` is removed.
    *
    * @example
    * ```typescript
    * const indented = paragraphs.map((paragraph) => paragraph.with({ indent: { left: 720, right: 720 } }));
    * ```
    */
    with(options) {
      return new Paragraph2(_objectSpread2(_objectSpread2({}, this.options), options));
    }
    addRunToFront(run) {
      this.root.splice(1, 0, run);
      return this;
    }
  };
  var VerticalAlignTable = {
    TOP: "top",
    CENTER: "center",
    BOTTOM: "bottom"
  };
  var VerticalAlignSection = _objectSpread2(_objectSpread2({}, VerticalAlignTable), {}, { BOTH: "both" });
  var createVerticalAlign = (value) => new BuilderElement({
    name: "w:vAlign",
    attributes: { verticalAlign: {
      key: "w:val",
      value
    } }
  });
  var createColumns = ({ space, count, separate, equalWidth, children }) => new BuilderElement({
    name: "w:cols",
    attributes: {
      space: {
        key: "w:space",
        value: space === void 0 ? void 0 : twipsMeasureValue(space)
      },
      count: {
        key: "w:num",
        value: count === void 0 ? void 0 : decimalNumber(count)
      },
      separate: {
        key: "w:sep",
        value: separate
      },
      equalWidth: {
        key: "w:equalWidth",
        value: equalWidth
      }
    },
    children: !equalWidth && children ? children : void 0
  });
  var createDocumentGrid = ({ type, linePitch, charSpace }) => new BuilderElement({
    name: "w:docGrid",
    attributes: {
      type: {
        key: "w:type",
        value: type
      },
      linePitch: {
        key: "w:linePitch",
        value: decimalNumber(linePitch)
      },
      charSpace: {
        key: "w:charSpace",
        value: charSpace ? decimalNumber(charSpace) : void 0
      }
    }
  });
  var HeaderFooterReferenceType = {
    /** Specifies that this header or footer shall appear on every page in this section which is not overridden with a specific `even` or `first` page header/footer. In a section with all three types specified, this type shall be used on all odd numbered pages (counting from the `first` page in the section, not the section numbering). */
    DEFAULT: "default",
    /** Specifies that this header or footer shall appear on the first page in this section. The appearance of this header or footer is contingent on the setting of the `titlePg` element (§2.10.6). */
    FIRST: "first",
    /** Specifies that this header or footer shall appear on all even numbered pages in this section (counting from the first page in the section, not the section numbering). The appearance of this header or footer is contingent on the setting of the `evenAndOddHeaders` element (§2.10.1). */
    EVEN: "even"
  };
  var HeaderFooterType = {
    HEADER: "w:headerReference",
    FOOTER: "w:footerReference"
  };
  var createHeaderFooterReference = (type, options) => new BuilderElement({
    name: type,
    attributes: {
      type: {
        key: "w:type",
        value: options.type || HeaderFooterReferenceType.DEFAULT
      },
      id: {
        key: "r:id",
        value: `rId${options.id}`
      }
    }
  });
  var createLineNumberType = ({ countBy, start, restart, distance }) => new BuilderElement({
    name: "w:lnNumType",
    attributes: {
      countBy: {
        key: "w:countBy",
        value: countBy === void 0 ? void 0 : decimalNumber(countBy)
      },
      start: {
        key: "w:start",
        value: start === void 0 ? void 0 : decimalNumber(start)
      },
      restart: {
        key: "w:restart",
        value: restart
      },
      distance: {
        key: "w:distance",
        value: distance === void 0 ? void 0 : twipsMeasureValue(distance)
      }
    }
  });
  var createNoteProperties = ({ name, position, numberFormat, start, restart }) => new BuilderElement({
    name,
    children: [
      ...position === void 0 ? [] : [new BuilderElement({
        name: "w:pos",
        attributes: { val: {
          key: "w:val",
          value: position
        } }
      })],
      ...numberFormat ? [new BuilderElement({
        name: "w:numFmt",
        attributes: {
          val: {
            key: "w:val",
            value: numberFormat.type
          },
          format: {
            key: "w:format",
            value: numberFormat.format
          }
        }
      })] : [],
      ...start === void 0 ? [] : [new BuilderElement({
        name: "w:numStart",
        attributes: { val: {
          key: "w:val",
          value: decimalNumber(start)
        } }
      })],
      ...restart === void 0 ? [] : [new BuilderElement({
        name: "w:numRestart",
        attributes: { val: {
          key: "w:val",
          value: restart
        } }
      })]
    ]
  });
  var createFootnoteProperties = (options) => createNoteProperties(_objectSpread2({ name: "w:footnotePr" }, options));
  var createEndnoteProperties = (options) => createNoteProperties(_objectSpread2({ name: "w:endnotePr" }, options));
  var PageBordersAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        display: "w:display",
        offsetFrom: "w:offsetFrom",
        zOrder: "w:zOrder"
      });
    }
  };
  var PageBorders = class extends IgnoreIfEmptyXmlComponent {
    constructor(options) {
      super("w:pgBorders");
      if (!options) return this;
      if (options.pageBorders) this.root.push(new PageBordersAttributes({
        display: options.pageBorders.display,
        offsetFrom: options.pageBorders.offsetFrom,
        zOrder: options.pageBorders.zOrder
      }));
      else this.root.push(new PageBordersAttributes({}));
      if (options.pageBorderTop) this.root.push(createBorderElement("w:top", options.pageBorderTop));
      if (options.pageBorderLeft) this.root.push(createBorderElement("w:left", options.pageBorderLeft));
      if (options.pageBorderBottom) this.root.push(createBorderElement("w:bottom", options.pageBorderBottom));
      if (options.pageBorderRight) this.root.push(createBorderElement("w:right", options.pageBorderRight));
    }
  };
  var createPageMargin = (top, right, bottom, left, header, footer, gutter) => new BuilderElement({
    name: "w:pgMar",
    attributes: {
      top: {
        key: "w:top",
        value: signedTwipsMeasureValue(top)
      },
      right: {
        key: "w:right",
        value: twipsMeasureValue(right)
      },
      bottom: {
        key: "w:bottom",
        value: signedTwipsMeasureValue(bottom)
      },
      left: {
        key: "w:left",
        value: twipsMeasureValue(left)
      },
      header: {
        key: "w:header",
        value: twipsMeasureValue(header)
      },
      footer: {
        key: "w:footer",
        value: twipsMeasureValue(footer)
      },
      gutter: {
        key: "w:gutter",
        value: twipsMeasureValue(gutter)
      }
    }
  });
  var PageNumberSeparator = {
    /** Hyphen separator (-) */
    HYPHEN: "hyphen",
    /** Period separator (.) */
    PERIOD: "period",
    /** Colon separator (:) */
    COLON: "colon",
    /** Em dash separator (—) */
    EM_DASH: "emDash",
    /** En dash separator (–), written as `enDash` */
    EN_DASH: "endash"
  };
  var createPageNumberType = ({ start, formatType, separator, chapterHeadingLevel }) => new BuilderElement({
    name: "w:pgNumType",
    attributes: {
      start: {
        key: "w:start",
        value: start === void 0 ? void 0 : decimalNumber(start)
      },
      formatType: {
        key: "w:fmt",
        value: formatType
      },
      separator: {
        key: "w:chapSep",
        value: separator === PageNumberSeparator.EN_DASH ? "enDash" : separator
      },
      chapterHeadingLevel: {
        key: "w:chapStyle",
        value: chapterHeadingLevel === void 0 ? void 0 : decimalNumber(chapterHeadingLevel)
      }
    }
  });
  var PageOrientation = {
    /**
    * ## Portrait Mode
    *
    * Specifies that pages in this section shall be printed in portrait mode.
    */
    PORTRAIT: "portrait",
    /**
    * ## Landscape Mode
    *
    * Specifies that pages in this section shall be printed in landscape mode, which prints the page contents with a 90 degree rotation with respect to the normal page orientation.
    */
    LANDSCAPE: "landscape"
  };
  var createPageSize = ({ width, height, orientation, code }) => {
    const widthTwips = twipsMeasureValue(width);
    const heightTwips = twipsMeasureValue(height);
    return new BuilderElement({
      name: "w:pgSz",
      attributes: {
        width: {
          key: "w:w",
          value: orientation === PageOrientation.LANDSCAPE ? heightTwips : widthTwips
        },
        height: {
          key: "w:h",
          value: orientation === PageOrientation.LANDSCAPE ? widthTwips : heightTwips
        },
        orientation: {
          key: "w:orient",
          value: orientation
        },
        code: {
          key: "w:code",
          value: code
        }
      }
    });
  };
  var PageTextDirectionAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", { val: "w:val" });
    }
  };
  var PageTextDirection = class extends XmlComponent {
    constructor(value) {
      super("w:textDirection");
      this.root.push(new PageTextDirectionAttributes({ val: value }));
    }
  };
  var createSectionType = (value) => new BuilderElement({
    name: "w:type",
    attributes: { val: {
      key: "w:val",
      value
    } }
  });
  var sectionMarginDefaults = {
    /** Top margin: 1440 twips (1 inch) */
    TOP: 1440,
    /** Right margin: 1440 twips (1 inch) */
    RIGHT: 1440,
    /** Bottom margin: 1440 twips (1 inch) */
    BOTTOM: 1440,
    /** Left margin: 1440 twips (1 inch) */
    LEFT: 1440,
    /** Header margin from top: 708 twips (0.5 inches) */
    HEADER: 708,
    /** Footer margin from bottom: 708 twips (0.5 inches) */
    FOOTER: 708,
    /** Gutter margin for binding: 0 twips */
    GUTTER: 0
  };
  var sectionPageSizeDefaults = {
    /** Page width: 11906 twips (8.27 inches, 210mm) */
    WIDTH: 11906,
    /** Page height: 16838 twips (11.69 inches, 297mm) */
    HEIGHT: 16838,
    /** Page orientation: portrait */
    ORIENTATION: PageOrientation.PORTRAIT
  };
  var SectionProperties = class SectionProperties2 extends XmlComponent {
    constructor({ page: { size: { width = sectionPageSizeDefaults.WIDTH, height = sectionPageSizeDefaults.HEIGHT, orientation = sectionPageSizeDefaults.ORIENTATION, code } = {}, margin: { top = sectionMarginDefaults.TOP, right = sectionMarginDefaults.RIGHT, bottom = sectionMarginDefaults.BOTTOM, left = sectionMarginDefaults.LEFT, header = sectionMarginDefaults.HEADER, footer = sectionMarginDefaults.FOOTER, gutter = sectionMarginDefaults.GUTTER } = {}, pageNumbers = {}, borders, textDirection } = {}, grid: { linePitch = 360, charSpace, type: gridType } = {}, headerWrapperGroup = {}, footerWrapperGroup = {}, lineNumbers, titlePage, verticalAlign, column, type, footnoteProperties, endnoteProperties, revision } = {}) {
      super("w:sectPr");
      _defineProperty(
        this,
        /**
        * Width, in twips, available to block-level content in this section.
        *
        * This is the page width (accounting for orientation) minus the left and right
        * margins and the gutter. When the section is laid out in several columns, it is
        * the width of a single column. Percentage table widths are resolved against it.
        */
        "availableTextWidth",
        void 0
      );
      this.availableTextWidth = SectionProperties2.calculateAvailableTextWidth({
        pageWidth: orientation === PageOrientation.LANDSCAPE ? height : width,
        left,
        right,
        gutter,
        column
      });
      this.addHeaderFooterGroup(HeaderFooterType.HEADER, headerWrapperGroup);
      this.addHeaderFooterGroup(HeaderFooterType.FOOTER, footerWrapperGroup);
      if (footnoteProperties) this.root.push(createFootnoteProperties(footnoteProperties));
      if (endnoteProperties) this.root.push(createEndnoteProperties(endnoteProperties));
      if (type) this.root.push(createSectionType(type));
      this.root.push(createPageSize({
        width,
        height,
        orientation,
        code
      }));
      this.root.push(createPageMargin(top, right, bottom, left, header, footer, gutter));
      if (borders) this.root.push(new PageBorders(borders));
      if (lineNumbers) this.root.push(createLineNumberType(lineNumbers));
      this.root.push(createPageNumberType(pageNumbers));
      if (column) this.root.push(createColumns(column));
      if (verticalAlign) this.root.push(createVerticalAlign(verticalAlign));
      if (titlePage !== void 0) this.root.push(new OnOffElement("w:titlePg", titlePage));
      if (textDirection) this.root.push(new PageTextDirection(textDirection));
      this.root.push(createDocumentGrid({
        linePitch,
        charSpace,
        type: gridType
      }));
      if (revision) this.root.push(new SectionPropertiesChange(revision));
    }
    /**
    * Width, in twips, available to block-level content (paragraphs and tables) in this section.
    *
    * Page width minus the left and right margins and the gutter, divided among the
    * section's columns when there is more than one. Tables use this to resolve
    * percentage widths into the absolute twip grid that Google Docs, Apple Pages and
    * other consumers lay tables out from.
    *
    * @example
    * ```typescript
    * // A4 portrait with 1 inch margins
    * new SectionProperties().AvailableTextWidth; // 11906 - 1440 - 1440 = 9026
    * ```
    */
    get AvailableTextWidth() {
      return this.availableTextWidth;
    }
    static calculateAvailableTextWidth({ pageWidth, left, right, gutter, column }) {
      var _column$count, _column$space;
      const textWidth = universalMeasureToTwips(pageWidth) - universalMeasureToTwips(left) - universalMeasureToTwips(right) - universalMeasureToTwips(gutter);
      const columnCount = (_column$count = column === null || column === void 0 ? void 0 : column.count) !== null && _column$count !== void 0 ? _column$count : 1;
      if (columnCount <= 1) return textWidth;
      return (textWidth - universalMeasureToTwips((_column$space = column === null || column === void 0 ? void 0 : column.space) !== null && _column$space !== void 0 ? _column$space : 720) * (columnCount - 1)) / columnCount;
    }
    addHeaderFooterGroup(type, group) {
      if (group.default) this.root.push(createHeaderFooterReference(type, {
        type: HeaderFooterReferenceType.DEFAULT,
        id: group.default.View.ReferenceId
      }));
      if (group.first) this.root.push(createHeaderFooterReference(type, {
        type: HeaderFooterReferenceType.FIRST,
        id: group.first.View.ReferenceId
      }));
      if (group.even) this.root.push(createHeaderFooterReference(type, {
        type: HeaderFooterReferenceType.EVEN,
        id: group.even.View.ReferenceId
      }));
    }
  };
  var SectionPropertiesChange = class extends XmlComponent {
    constructor(options) {
      super("w:sectPrChange");
      this.root.push(new ChangeAttributes({
        id: options.id,
        author: options.author,
        date: options.date
      }));
      this.root.push(new SectionProperties(options));
    }
  };
  var Body = class extends XmlComponent {
    constructor({ pageNumbers } = {}) {
      super("w:body");
      _defineProperty(this, "sections", []);
      _defineProperty(
        this,
        /**
        * Section properties that were moved into a paragraph at the end of their section
        * by {@link addSection}, keyed by that paragraph. Used to find the section that
        * governs a given child of the body, and to write each section's properties into
        * its paragraph while the body is written.
        */
        "sectionParagraphs",
        /* @__PURE__ */ new Map()
      );
      _defineProperty(this, "headingBookmarkIds", new HeadingBookmarkIds());
      _defineProperty(this, "pageNumbers", void 0);
      this.pageNumbers = pageNumbers;
    }
    /**
    * Finds the section properties that govern a top-level child of the body.
    *
    * A section's properties are stored after its content (either in the closing
    * paragraph of the section or, for the last section, at the end of the body), so
    * the governing section is the first one found at or after the child. When no
    * child is given (or it is not a direct child of the body), the first section is
    * returned.
    *
    * @param child - A direct child of the body (paragraph, table, etc.)
    * @returns The governing section properties, or undefined if the body has no sections
    */
    getSectionPropertiesFor(child2) {
      const start = child2 ? Math.max(this.root.indexOf(child2), 0) : 0;
      for (let i3 = start; i3 < this.root.length; i3++) {
        const component = this.root[i3];
        if (component instanceof SectionProperties) return component;
        const section = this.sectionParagraphs.get(component);
        if (section) return section;
      }
      return this.sections[this.sections.length - 1];
    }
    /**
    * Adds new section properties to the document body.
    *
    * Creates a new section by moving the previous section's properties into the last
    * paragraph of that section, and then adding the new section as the current section.
    * When that section doesn't end with a paragraph of its own (it ends with a table, or
    * it is empty), an empty paragraph is added to hold its properties.
    *
    * According to the OOXML specification:
    * - Section properties for all sections except the last must be stored in a paragraph's
    *   properties (pPr/sectPr) at the end of each section
    * - The last section's properties are stored as a direct child of the body element (w:body/w:sectPr)
    *
    * @param options - Section properties configuration (page size, margins, headers, footers, etc.)
    */
    addSection(options) {
      const currentSection = this.sections.pop();
      const lastParagraph = this.lastParagraphOfSection();
      if (currentSection && lastParagraph) this.sectionParagraphs.set(lastParagraph, currentSection);
      else {
        const sectionParagraph = this.createSectionParagraph();
        this.root.push(sectionParagraph);
        if (currentSection) this.sectionParagraphs.set(sectionParagraph, currentSection);
      }
      this.sections.push(new SectionProperties(options));
    }
    /**
    * Prepares the body element for XML serialization.
    *
    * Ensures that the last section's properties are placed as a direct child of the body
    * element, as required by the OOXML specification. Once the body is written, its tables
    * of contents are filled in from its headings, and, when the body has a page number
    * estimator, its page references are given their page numbers. Its SEQ fields are given
    * their numbers after the tables of contents are filled in, as Word leaves a heading's SEQ
    * number out of its entry.
    *
    * @param context - The XML serialization context
    * @returns The prepared XML object or undefined
    */
    prepForXml(context) {
      var _this$pageNumbers;
      if (this.sections.length === 1) {
        this.root.splice(0, 1);
        this.root.push(this.sections.pop());
      }
      for (const [paragraph, section] of this.sectionParagraphs) paragraph.addSectionProperties(section);
      let xml;
      try {
        xml = super.prepForXml(context);
      } finally {
        for (const [paragraph, section] of this.sectionParagraphs) paragraph.removeSectionProperties(section);
      }
      const listNumbers = (_this$pageNumbers = this.pageNumbers) === null || _this$pageNumbers === void 0 ? void 0 : _this$pageNumbers.listNumbers;
      fillTablesOfContents(xml, context, this.headingBookmarkIds, listNumbers && ((body) => listNumbers(body, context)));
      if (this.pageNumbers) {
        fillSequenceNumbers(xml, context);
        fillPageNumbers(xml, context, this.pageNumbers);
      }
      return xml;
    }
    /**
    * Adds a block-level component to the body.
    *
    * This method is used internally by the Document class to add paragraphs,
    * tables, and other block-level elements to the document body.
    *
    * @param component - The XML component to add (paragraph, table, etc.)
    */
    push(component) {
      const section = component instanceof Paragraph ? this.sectionParagraphs.get(component) : void 0;
      if (section) {
        const sectionParagraph = this.createSectionParagraph();
        this.root.splice(this.root.indexOf(component) + 1, 0, sectionParagraph);
        this.sectionParagraphs.delete(component);
        this.sectionParagraphs.set(sectionParagraph, section);
      }
      this.root.push(component);
    }
    /**
    * The paragraph the current section ends with, which can hold its properties.
    *
    * There is none when the section ends with something other than a paragraph, or is empty:
    * its last child is then the placeholder at the start of the body (removed when the body is
    * written) or the paragraph that ends the section before, which has properties of its own.
    */
    lastParagraphOfSection() {
      const last = this.root[this.root.length - 1];
      return last instanceof Paragraph && last !== this.root[0] && !this.sectionParagraphs.has(last) && this.root.indexOf(last) === this.root.length - 1 ? last : void 0;
    }
    /**
    * An empty paragraph to end a section that has no paragraph of its own to end it. The section's
    * properties are written into it with the others, when the body is written.
    */
    createSectionParagraph() {
      return new Paragraph({});
    }
  };
  var WidthType = {
    /** Auto. */
    AUTO: "auto",
    /** Value is in twentieths of a point */
    DXA: "dxa",
    /** No (empty) value. */
    NIL: "nil",
    /** Value is in percentage. */
    PERCENTAGE: "pct"
  };
  var createTableWidthElement = (name, { type = WidthType.AUTO, size }) => {
    let tableWidthValue = size;
    if (type === WidthType.PERCENTAGE && typeof size === "number") tableWidthValue = Math.round(size * 50);
    return new BuilderElement({
      name,
      attributes: {
        type: {
          key: "w:type",
          value: type
        },
        size: {
          key: "w:w",
          value: measurementOrPercentValue(tableWidthValue)
        }
      }
    });
  };
  var DEFAULT_AVAILABLE_WIDTH = sectionPageSizeDefaults.WIDTH - sectionMarginDefaults.LEFT - sectionMarginDefaults.RIGHT - sectionMarginDefaults.GUTTER;
  var columnSpanOf = (cell) => cell.options.columnSpan || 1;
  var resolvePreferredWidth = (width, referenceWidth) => {
    if (!width) return;
    const { type = WidthType.AUTO, size } = width;
    if (type !== WidthType.PERCENTAGE && type !== WidthType.DXA) return;
    const twips = typeof size === "number" ? type === WidthType.PERCENTAGE ? size / 100 * referenceWidth : size : size.endsWith("%") ? Number(size.slice(0, -1)) / 100 * referenceWidth : universalMeasureToTwips(size);
    return twips > 0 ? twips : void 0;
  };
  var resolveTableWidth = (width, availableWidth) => {
    var _resolvePreferredWidt;
    return (_resolvePreferredWidt = resolvePreferredWidth(width, availableWidth)) !== null && _resolvePreferredWidt !== void 0 ? _resolvePreferredWidt : availableWidth;
  };
  var countGridColumns = (rows) => Math.max(0, ...rows.map((row) => row.cells.reduce((count, cell) => count + columnSpanOf(cell), 0)));
  var resolveColumnWidths = ({ rows, width, availableWidth }) => {
    const columnCount = countGridColumns(rows);
    if (columnCount === 0) return [];
    const tableWidth = resolveTableWidth(width, availableWidth);
    const widths = Array.from({ length: columnCount }, () => void 0);
    const spanningCells = [];
    for (const row of rows) {
      let column = 0;
      for (const cell of row.cells) {
        const span = columnSpanOf(cell);
        const cellWidth = resolvePreferredWidth(cell.options.width, tableWidth);
        if (cellWidth !== void 0) {
          if (span === 1) {
            var _column, _widths$_column;
            (_widths$_column = widths[_column = column]) !== null && _widths$_column !== void 0 || (widths[_column] = cellWidth);
          } else spanningCells.push({
            start: column,
            span,
            width: cellWidth
          });
        }
        column += span;
      }
    }
    for (const { start, span, width: cellWidth } of spanningCells) {
      const columns = Array.from({ length: span }, (_, i3) => start + i3).filter((column) => column < columnCount);
      const unresolvedSpanColumns = columns.filter((column) => widths[column] === void 0);
      const remaining = cellWidth - columns.reduce((sum, column) => {
        var _widths$column;
        return sum + ((_widths$column = widths[column]) !== null && _widths$column !== void 0 ? _widths$column : 0);
      }, 0);
      if (unresolvedSpanColumns.length > 0 && remaining > 0) for (const column of unresolvedSpanColumns) widths[column] = remaining / unresolvedSpanColumns.length;
    }
    const unresolvedColumns = widths.flatMap((columnWidth, column) => columnWidth === void 0 ? [column] : []);
    if (unresolvedColumns.length > 0) {
      const remaining = tableWidth - widths.reduce((sum, columnWidth) => sum + (columnWidth !== null && columnWidth !== void 0 ? columnWidth : 0), 0);
      const share = remaining > 0 ? remaining / unresolvedColumns.length : tableWidth / columnCount;
      for (const column of unresolvedColumns) widths[column] = share;
    }
    return widths.map((columnWidth) => Math.round(columnWidth));
  };
  var createGridCol = (width) => new BuilderElement({
    name: "w:gridCol",
    attributes: width !== void 0 ? { width: {
      key: "w:w",
      value: twipsMeasureValue(width)
    } } : void 0
  });
  var TableGrid = class extends XmlComponent {
    constructor(widths, revision) {
      super("w:tblGrid");
      for (const width of widths) this.root.push(createGridCol(width));
      if (revision) this.root.push(new TableGridChange(revision));
    }
  };
  var TableGridChangeAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", { id: "w:id" });
    }
  };
  var TableGridChange = class extends XmlComponent {
    constructor(options) {
      super("w:tblGridChange");
      this.root.push(new TableGridChangeAttributes({ id: options.id }));
      this.root.push(new TableGrid(options.columnWidths));
    }
  };
  var InsertedTableRow = class extends XmlComponent {
    constructor(options) {
      super("w:ins");
      this.root.push(new ChangeAttributes({
        id: options.id,
        author: options.author,
        date: options.date
      }));
    }
  };
  var DeletedTableRow = class extends XmlComponent {
    constructor(options) {
      super("w:del");
      this.root.push(new ChangeAttributes({
        id: options.id,
        author: options.author,
        date: options.date
      }));
    }
  };
  var InsertedTableCell = class extends XmlComponent {
    constructor(options) {
      super("w:cellIns");
      this.root.push(new ChangeAttributes({
        id: options.id,
        author: options.author,
        date: options.date
      }));
    }
  };
  var DeletedTableCell = class extends XmlComponent {
    constructor(options) {
      super("w:cellDel");
      this.root.push(new ChangeAttributes({
        id: options.id,
        author: options.author,
        date: options.date
      }));
    }
  };
  var CellMergeAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        id: "w:id",
        author: "w:author",
        date: "w:date",
        verticalMerge: "w:vMerge",
        verticalMergeOriginal: "w:vMergeOrig"
      });
    }
  };
  var CellMerge = class extends XmlComponent {
    constructor(options) {
      super("w:cellMerge");
      this.root.push(new CellMergeAttributes(options));
    }
  };
  var buildMarginChildren = ({ marginUnitType = WidthType.DXA, top, left, bottom, right }) => [
    {
      name: "w:top",
      size: top
    },
    {
      name: "w:left",
      size: left
    },
    {
      name: "w:bottom",
      size: bottom
    },
    {
      name: "w:right",
      size: right
    }
  ].filter((entry) => entry.size !== void 0).map(({ name, size }) => createTableWidthElement(name, {
    type: marginUnitType,
    size
  }));
  var createTableCellMargin = (options) => {
    const children = buildMarginChildren(options);
    if (children.length === 0) return;
    return new BuilderElement({
      name: "w:tblCellMar",
      children
    });
  };
  var createCellMargin = (options) => {
    const children = buildMarginChildren(options);
    if (children.length === 0) return;
    return new BuilderElement({
      name: "w:tcMar",
      children
    });
  };
  var TableCellBorders = class extends IgnoreIfEmptyXmlComponent {
    constructor(options) {
      super("w:tcBorders");
      if (options.top) this.root.push(createBorderElement("w:top", options.top));
      if (options.start) this.root.push(createBorderElement("w:start", options.start));
      if (options.left) this.root.push(createBorderElement("w:left", options.left));
      if (options.bottom) this.root.push(createBorderElement("w:bottom", options.bottom));
      if (options.end) this.root.push(createBorderElement("w:end", options.end));
      if (options.right) this.root.push(createBorderElement("w:right", options.right));
      if (options.diagonalDown) this.root.push(createBorderElement("w:tl2br", options.diagonalDown));
      if (options.diagonalUp) this.root.push(createBorderElement("w:tr2bl", options.diagonalUp));
    }
  };
  var GridSpanAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", { val: "w:val" });
    }
  };
  var GridSpan = class extends XmlComponent {
    constructor(value) {
      super("w:gridSpan");
      this.root.push(new GridSpanAttributes({ val: decimalNumber(value) }));
    }
  };
  var VerticalMergeType = {
    /**
    * Cell that is merged with upper one.
    * This cell continues a vertical merge started by a cell above it.
    */
    CONTINUE: "continue",
    /**
    * Cell that is starting the vertical merge.
    * This cell begins a new vertical merge region.
    */
    RESTART: "restart"
  };
  var VerticalMergeAttributes = class extends XmlAttributeComponent {
    constructor(..._args2) {
      super(..._args2);
      _defineProperty(this, "xmlKeys", { val: "w:val" });
    }
  };
  var VerticalMerge = class extends XmlComponent {
    constructor(value) {
      super("w:vMerge");
      this.root.push(new VerticalMergeAttributes({ val: value }));
    }
  };
  var TDirectionAttributes = class extends XmlAttributeComponent {
    constructor(..._args3) {
      super(..._args3);
      _defineProperty(this, "xmlKeys", { val: "w:val" });
    }
  };
  var TDirection = class extends XmlComponent {
    constructor(value) {
      super("w:textDirection");
      this.root.push(new TDirectionAttributes({ val: value }));
    }
  };
  var TableCellProperties = class extends IgnoreIfEmptyXmlComponent {
    constructor(options) {
      super("w:tcPr", options.includeIfEmpty);
      _defineProperty(this, "hasWidth", void 0);
      _defineProperty(this, "hasColumnWidth", false);
      this.hasWidth = options.width !== void 0;
      if (options.width) this.root.push(createTableWidthElement("w:tcW", options.width));
      if (options.columnSpan) this.root.push(new GridSpan(options.columnSpan));
      if (options.verticalMerge) this.root.push(new VerticalMerge(options.verticalMerge));
      else if (options.rowSpan && options.rowSpan > 1) this.root.push(new VerticalMerge(VerticalMergeType.RESTART));
      if (options.borders) this.root.push(new TableCellBorders(options.borders));
      if (options.shading) this.root.push(createShading(options.shading));
      if (options.margins) {
        const cellMargin = createCellMargin(options.margins);
        if (cellMargin) this.root.push(cellMargin);
      }
      if (options.textDirection) this.root.push(new TDirection(options.textDirection));
      if (options.verticalAlign) this.root.push(createVerticalAlign(options.verticalAlign));
      if (options.insertion) this.root.push(new InsertedTableCell(options.insertion));
      if (options.deletion) this.root.push(new DeletedTableCell(options.deletion));
      if (options.cellMerge) this.root.push(new CellMerge(options.cellMerge));
      if (options.revision) this.root.push(new TableCellPropertiesChange(options.revision));
    }
    /**
    * Gives a cell without a width of its own the width of the table's columns it spans, in twips.
    *
    * @internal
    */
    setColumnWidth(twips) {
      if (this.hasWidth) return;
      this.root.splice(0, this.hasColumnWidth ? 1 : 0, createTableWidthElement("w:tcW", {
        size: twips,
        type: WidthType.DXA
      }));
      this.hasColumnWidth = true;
    }
  };
  var TableCellPropertiesChange = class extends XmlComponent {
    constructor(options) {
      super("w:tcPrChange");
      this.root.push(new ChangeAttributes({
        id: options.id,
        author: options.author,
        date: options.date
      }));
      this.root.push(new TableCellProperties(_objectSpread2(_objectSpread2({}, options), {}, { includeIfEmpty: true })));
    }
  };
  var TableCell = class extends XmlComponent {
    constructor(options) {
      super("w:tc");
      _defineProperty(
        this,
        /**
        * The options the cell was created with.
        *
        * Its borders and shading are declared with hex colors, as they were before they took colors of the document's
        * theme, so that code reading them still compiles. A cell given a theme color has it here as it was given.
        */
        "options",
        void 0
      );
      _defineProperty(this, "properties", void 0);
      this.options = options;
      this.properties = new TableCellProperties(options);
      this.root.push(this.properties);
      for (const child2 of options.children) this.root.push(child2);
    }
    /**
    * Gives the cell, unless it has a width of its own, the width of the table's columns it spans, in twips.
    *
    * @internal
    */
    setColumnWidth(twips) {
      this.properties.setColumnWidth(twips);
    }
    prepForXml(context) {
      if (elementOf(this.root[this.root.length - 1]) !== "w:p") this.root.push(new Paragraph({}));
      return super.prepForXml(context);
    }
  };
  var createOnOffOnlyElement = (name, value) => value ? new OnOffElement(name) : new StringValueElement(name, "off");
  var CellSpacingType = {
    /** Value is in twentieths of a point */
    DXA: "dxa",
    /** No (empty) value. */
    NIL: "nil"
  };
  var createTableCellSpacing = ({ type = CellSpacingType.DXA, value }) => new BuilderElement({
    name: "w:tblCellSpacing",
    attributes: {
      type: {
        key: "w:type",
        value: type
      },
      value: {
        key: "w:w",
        value: measurementOrPercentValue(value)
      }
    }
  });
  var NONE_BORDER = {
    style: BorderStyle.NONE,
    size: 0,
    color: "auto"
  };
  var DEFAULT_BORDER = {
    style: BorderStyle.SINGLE,
    size: 4,
    color: "auto"
  };
  var TableBorders = class extends IgnoreIfEmptyXmlComponent {
    constructor(options, { fillMissingSides = true } = {}) {
      super("w:tblBorders");
      const sides = [
        ["w:top", options.top],
        ["w:left", options.left],
        ["w:bottom", options.bottom],
        ["w:right", options.right],
        ["w:insideH", options.insideHorizontal],
        ["w:insideV", options.insideVertical]
      ];
      for (const [elementName, border] of sides) {
        const resolved = border !== null && border !== void 0 ? border : fillMissingSides ? DEFAULT_BORDER : void 0;
        if (resolved) this.root.push(createBorderElement(elementName, resolved));
      }
    }
  };
  _defineProperty(TableBorders, "NONE", {
    top: NONE_BORDER,
    bottom: NONE_BORDER,
    left: NONE_BORDER,
    right: NONE_BORDER,
    insideHorizontal: NONE_BORDER,
    insideVertical: NONE_BORDER
  });
  var RelativeHorizontalPosition = {
    CENTER: "center",
    INSIDE: "inside",
    LEFT: "left",
    OUTSIDE: "outside",
    RIGHT: "right"
  };
  var RelativeVerticalPosition = {
    CENTER: "center",
    INSIDE: "inside",
    BOTTOM: "bottom",
    OUTSIDE: "outside",
    /**
    * In line with the text, with no text beside it. Word places a floating table lined up inline at the top of the
    * paragraph after it, with text beside it, so the table is written in line with the text instead.
    */
    INLINE: "inline",
    TOP: "top"
  };
  var createTableFloatProperties = ({ horizontalAnchor, verticalAnchor, absoluteHorizontalPosition, relativeHorizontalPosition, absoluteVerticalPosition, relativeVerticalPosition, bottomFromText, topFromText, leftFromText, rightFromText }) => new BuilderElement({
    name: "w:tblpPr",
    attributes: {
      leftFromText: {
        key: "w:leftFromText",
        value: leftFromText === void 0 ? void 0 : twipsMeasureValue(leftFromText)
      },
      rightFromText: {
        key: "w:rightFromText",
        value: rightFromText === void 0 ? void 0 : twipsMeasureValue(rightFromText)
      },
      topFromText: {
        key: "w:topFromText",
        value: topFromText === void 0 ? void 0 : twipsMeasureValue(topFromText)
      },
      bottomFromText: {
        key: "w:bottomFromText",
        value: bottomFromText === void 0 ? void 0 : twipsMeasureValue(bottomFromText)
      },
      absoluteHorizontalPosition: {
        key: "w:tblpX",
        value: absoluteHorizontalPosition === void 0 ? void 0 : signedTwipsMeasureValue(absoluteHorizontalPosition)
      },
      absoluteVerticalPosition: {
        key: "w:tblpY",
        value: absoluteVerticalPosition === void 0 ? void 0 : signedTwipsMeasureValue(absoluteVerticalPosition)
      },
      horizontalAnchor: {
        key: "w:horzAnchor",
        value: horizontalAnchor
      },
      relativeHorizontalPosition: {
        key: "w:tblpXSpec",
        value: relativeHorizontalPosition
      },
      relativeVerticalPosition: {
        key: "w:tblpYSpec",
        value: relativeVerticalPosition
      },
      verticalAnchor: {
        key: "w:vertAnchor",
        value: verticalAnchor
      }
    }
  });
  var createTableLayout = (type) => new BuilderElement({
    name: "w:tblLayout",
    attributes: { type: {
      key: "w:type",
      value: type
    } }
  });
  var createTableLook = ({ firstRow, lastRow, firstColumn, lastColumn, noHBand, noVBand }) => new BuilderElement({
    name: "w:tblLook",
    attributes: {
      firstRow: {
        key: "w:firstRow",
        value: firstRow
      },
      lastRow: {
        key: "w:lastRow",
        value: lastRow
      },
      firstColumn: {
        key: "w:firstColumn",
        value: firstColumn
      },
      lastColumn: {
        key: "w:lastColumn",
        value: lastColumn
      },
      noHBand: {
        key: "w:noHBand",
        value: noHBand
      },
      noVBand: {
        key: "w:noVBand",
        value: noVBand
      }
    }
  });
  var createTableOverlap = (overlap) => new BuilderElement({
    name: "w:tblOverlap",
    attributes: { val: {
      key: "w:val",
      value: overlap
    } }
  });
  var INLINE_ALIGNMENTS = {
    [RelativeHorizontalPosition.LEFT]: AlignmentType.LEFT,
    [RelativeHorizontalPosition.CENTER]: AlignmentType.CENTER,
    [RelativeHorizontalPosition.RIGHT]: AlignmentType.RIGHT
  };
  var TableProperties = class extends IgnoreIfEmptyXmlComponent {
    constructor(options) {
      var _options$float, _options$alignment, _options$float2;
      super("w:tblPr", options.includeIfEmpty);
      if (options.style) this.root.push(new StringValueElement("w:tblStyle", options.style));
      const inline = ((_options$float = options.float) === null || _options$float === void 0 ? void 0 : _options$float.relativeVerticalPosition) === RelativeVerticalPosition.INLINE;
      const float = inline ? void 0 : options.float;
      if (float) this.root.push(createTableFloatProperties(float));
      if (float === null || float === void 0 ? void 0 : float.overlap) this.root.push(createTableOverlap(float.overlap));
      if (options.visuallyRightToLeft !== void 0) this.root.push(createOnOffOnlyElement("w:bidiVisual", options.visuallyRightToLeft));
      if (options.width) this.root.push(createTableWidthElement("w:tblW", options.width));
      const alignment = (_options$alignment = options.alignment) !== null && _options$alignment !== void 0 ? _options$alignment : inline && ((_options$float2 = options.float) === null || _options$float2 === void 0 ? void 0 : _options$float2.relativeHorizontalPosition) ? INLINE_ALIGNMENTS[options.float.relativeHorizontalPosition] : void 0;
      if (alignment) this.root.push(createAlignment(alignment));
      if (options.cellSpacing) this.root.push(createTableCellSpacing(options.cellSpacing));
      if (options.indent) this.root.push(createTableWidthElement("w:tblInd", options.indent));
      if (options.borders) this.root.push(new TableBorders(options.borders, { fillMissingSides: !options.style }));
      if (options.shading) this.root.push(createShading(options.shading));
      if (options.layout) this.root.push(createTableLayout(options.layout));
      if (options.cellMargin) {
        const cellMargin = createTableCellMargin(options.cellMargin);
        if (cellMargin) this.root.push(cellMargin);
      }
      if (options.tableLook) this.root.push(createTableLook(options.tableLook));
      if (options.revision) this.root.push(new TablePropertiesChange(options.revision));
    }
  };
  var TablePropertiesChange = class extends XmlComponent {
    constructor(options) {
      super("w:tblPrChange");
      this.root.push(new ChangeAttributes({
        id: options.id,
        author: options.author,
        date: options.date
      }));
      this.root.push(new TableProperties(_objectSpread2(_objectSpread2({}, options), {}, { includeIfEmpty: true })));
    }
  };
  var createTableRowHeight = (value, rule) => new BuilderElement({
    name: "w:trHeight",
    attributes: {
      value: {
        key: "w:val",
        value: twipsMeasureValue(value)
      },
      rule: {
        key: "w:hRule",
        value: rule
      }
    }
  });
  var TableRowProperties = class extends IgnoreIfEmptyXmlComponent {
    constructor(options) {
      super("w:trPr", options.includeIfEmpty);
      if (options.cantSplit !== void 0) this.root.push(createOnOffOnlyElement("w:cantSplit", options.cantSplit));
      if (options.tableHeader !== void 0) this.root.push(createOnOffOnlyElement("w:tblHeader", options.tableHeader));
      if (options.height) this.root.push(createTableRowHeight(options.height.value, options.height.rule));
      if (options.cellSpacing) this.root.push(createTableCellSpacing(options.cellSpacing));
      if (options.insertion) this.root.push(new InsertedTableRow(options.insertion));
      if (options.deletion) this.root.push(new DeletedTableRow(options.deletion));
      if (options.revision) this.root.push(new TableRowPropertiesChange(options.revision));
    }
  };
  var TableRowPropertiesChange = class extends XmlComponent {
    constructor(options) {
      super("w:trPrChange");
      this.root.push(new ChangeAttributes({
        id: options.id,
        author: options.author,
        date: options.date
      }));
      this.root.push(new TableRowProperties(_objectSpread2(_objectSpread2({}, options), {}, { includeIfEmpty: true })));
    }
  };
  var childrenOf = (element, name) => {
    const content = element[name];
    return Array.isArray(content) ? content : [];
  };
  var nameOf$2 = (element) => Object.keys(element)[0];
  var withKeepNext = (paragraph, keepNext) => {
    const children = childrenOf(paragraph, "w:p");
    const properties = children.find((child2) => nameOf$2(child2) === "w:pPr");
    if (!properties) return { "w:p": [{ "w:pPr": [keepNext] }, ...children] };
    const settings = childrenOf(properties, "w:pPr");
    if (settings.some((setting) => nameOf$2(setting) === "w:keepNext")) return paragraph;
    const before = settings.filter((setting) => nameOf$2(setting) === "w:pStyle").length;
    const newProperties = { "w:pPr": [
      ...settings.slice(0, before),
      keepNext,
      ...settings.slice(before)
    ] };
    return { "w:p": children.map((child2) => child2 === properties ? newProperties : child2) };
  };
  var TableRow = class extends XmlComponent {
    constructor(options) {
      super("w:tr");
      _defineProperty(this, "options", void 0);
      this.options = options;
      this.root.push(new TableRowProperties(options));
      for (const child2 of options.children) this.root.push(child2);
    }
    prepForXml(context) {
      if (this.cells.length === 0) return;
      const xml = super.prepForXml(context);
      if (!xml || this.options.keepNext === void 0) return xml;
      const keepNext = new OnOffElement("w:keepNext", this.options.keepNext).prepForXml(context);
      return { "w:tr": childrenOf(xml, "w:tr").map((child2) => nameOf$2(child2) === "w:tc" ? { "w:tc": childrenOf(child2, "w:tc").map((content) => nameOf$2(content) === "w:p" ? withKeepNext(content, keepNext) : content) } : child2) };
    }
    get CellCount() {
      return this.options.children.length;
    }
    get cells() {
      return this.root.filter((xmlComponent) => elementOf(xmlComponent) === "w:tc");
    }
    addCellToIndex(cell, index) {
      this.root.splice(index + 1, 0, cell);
    }
    addCellToColumnIndex(cell, columnIndex) {
      const rootIndex = this.columnIndexToRootIndex(columnIndex, true);
      this.addCellToIndex(cell, rootIndex - 1);
    }
    rootIndexToColumnIndex(rootIndex) {
      if (rootIndex < 1 || rootIndex >= this.root.length) throw new Error(`cell 'rootIndex' should between 1 to ${this.root.length - 1}`);
      let colIdx = 0;
      for (let rootIdx = 1; rootIdx < rootIndex; rootIdx++) {
        const cell = this.root[rootIdx];
        colIdx += cell.options.columnSpan || 1;
      }
      return colIdx;
    }
    columnIndexToRootIndex(columnIndex, allowEndNewCell = false) {
      if (columnIndex < 0) throw new Error(`cell 'columnIndex' should not less than zero`);
      let colIdx = 0;
      let rootIdx = 1;
      while (colIdx <= columnIndex) {
        if (rootIdx >= this.root.length) {
          if (allowEndNewCell) return this.root.length;
          else throw new Error(`cell 'columnIndex' should not great than ${colIdx - 1}`);
        }
        const cell = this.root[rootIdx];
        rootIdx += 1;
        colIdx += cell && cell.options.columnSpan || 1;
      }
      return rootIdx - 1;
    }
  };
  var Table = class Table2 extends FileChild {
    constructor({ rows, width, columnWidths, columnWidthsRevision, margins, indent, float, layout, style, borders, alignment, visuallyRightToLeft, tableLook, cellSpacing, revision }) {
      super("w:tbl");
      _defineProperty(this, "rows", void 0);
      _defineProperty(this, "width", void 0);
      _defineProperty(this, "columnWidths", void 0);
      _defineProperty(this, "columnWidthsRevision", void 0);
      _defineProperty(
        this,
        /**
        * Grid column widths in twips: the explicit `columnWidths`, or the widths derived
        * from the table and cell widths (re-resolved against the actual page or parent
        * cell every time the table is serialized).
        */
        "resolvedColumnWidths",
        void 0
      );
      this.rows = rows;
      this.width = width !== null && width !== void 0 ? width : { size: 100 };
      this.columnWidths = columnWidths;
      this.columnWidthsRevision = columnWidthsRevision;
      rows.forEach((row, rowIndex) => {
        if (rowIndex === rows.length - 1) return;
        let columnIndex = 0;
        row.cells.forEach((cell) => {
          if (cell.options.rowSpan && cell.options.rowSpan > 1) {
            const lastChild = cell.options.children[cell.options.children.length - 1];
            const continueCell = new TableCell({
              rowSpan: cell.options.rowSpan - 1,
              columnSpan: cell.options.columnSpan,
              width: cell.options.width,
              borders: cell.options.borders,
              shading: cell.options.shading,
              margins: cell.options.margins,
              textDirection: cell.options.textDirection,
              verticalAlign: cell.options.verticalAlign,
              children: lastChild instanceof Paragraph ? [new Paragraph(lastChild.Alignment)] : [],
              verticalMerge: VerticalMergeType.CONTINUE
            });
            rows[rowIndex + 1].addCellToColumnIndex(continueCell, columnIndex);
          }
          columnIndex += cell.options.columnSpan || 1;
        });
      });
      this.setCellWidths(DEFAULT_AVAILABLE_WIDTH);
      this.resolvedColumnWidths = columnWidths !== null && columnWidths !== void 0 ? columnWidths : resolveColumnWidths({
        rows,
        width: this.width,
        availableWidth: DEFAULT_AVAILABLE_WIDTH
      });
      this.root.push(new TableProperties({
        borders: style ? borders : borders !== null && borders !== void 0 ? borders : {},
        width: this.width,
        indent,
        float,
        layout,
        style,
        alignment,
        cellMargin: margins,
        visuallyRightToLeft,
        tableLook,
        cellSpacing,
        revision
      }));
      this.root.push(new TableGrid(this.resolvedColumnWidths, columnWidthsRevision));
      for (const row of rows) this.root.push(row);
    }
    /**
    * Widths of the grid columns in twips, as they will be written to `w:tblGrid`.
    *
    * These are the explicit `columnWidths` when given, otherwise the widths derived
    * from the table and cell widths. Derived widths are resolved against the page (or
    * the parent cell for nested tables) during serialization, so before that they
    * reflect the default page size.
    */
    get ColumnWidths() {
      return this.resolvedColumnWidths;
    }
    /**
    * Width in twips, according to the grid, of a cell in one of this table's rows.
    *
    * Used by nested tables to resolve their own widths against the cell they sit in.
    *
    * @param row - A row of this table
    * @param cell - A cell of that row
    * @returns The summed width of the grid columns the cell spans, or undefined if the cell cannot be located on the grid
    */
    getCellWidth(row, cell) {
      const { cells } = row;
      const cellIndex = cells.indexOf(cell);
      if (cellIndex === -1) return;
      const start = cells.slice(0, cellIndex).reduce((column, previous) => column + (previous.options.columnSpan || 1), 0);
      const columns = this.resolvedColumnWidths.slice(start, start + (cell.options.columnSpan || 1));
      return columns.length === 0 ? void 0 : columns.reduce((sum, columnWidth) => sum + columnWidth, 0);
    }
    /**
    * Resolves derived grid column widths against the width actually available to the
    * table (the section's text width, or the parent cell for nested tables) before
    * serializing.
    */
    prepForXml(context) {
      this.setCellWidths(this.resolveAvailableWidth(context));
      if (this.columnWidths === void 0) {
        this.resolvedColumnWidths = resolveColumnWidths({
          rows: this.rows,
          width: this.width,
          availableWidth: this.resolveAvailableWidth(context)
        });
        const gridIndex = this.root.findIndex((component) => component instanceof TableGrid);
        this.root[gridIndex] = new TableGrid(this.resolvedColumnWidths, this.columnWidthsRevision);
      }
      return super.prepForXml(context);
    }
    /**
    * Gives each cell without a width of its own the width of the `columnWidths` it spans, as Word sizes the columns of
    * cells without a width to their content, whatever the grid says. When the table's width is wider than the columns
    * add up to, they are scaled up to fill it, as Word and LibreOffice lay them out, so columns given as proportions
    * keep them.
    */
    setCellWidths(availableWidth) {
      var _resolvePreferredWidt;
      if (this.columnWidths === void 0) return;
      const total = this.columnWidths.reduce((sum, columnWidth) => sum + columnWidth, 0);
      const tableWidth = (_resolvePreferredWidt = resolvePreferredWidth(this.width, availableWidth)) !== null && _resolvePreferredWidt !== void 0 ? _resolvePreferredWidt : 0;
      const scale = total > 0 && tableWidth > total ? tableWidth / total : 1;
      for (const row of this.rows) {
        let column = 0;
        for (const cell of row.cells) {
          const span = cell.options.columnSpan || 1;
          const spanned = this.columnWidths.slice(column, column + span);
          const cellWidth = Math.round(spanned.reduce((sum, columnWidth) => sum + columnWidth, 0) * scale);
          if (spanned.length === span && cellWidth > 0) cell.setColumnWidth(cellWidth);
          column += span;
        }
      }
    }
    /**
    * Finds the width in twips available to this table from the serialization context:
    * the parent cell for a nested table, otherwise the text width of the section the
    * table belongs to (the first section for headers, footers and other parts). Falls
    * back to the default page when the context carries no document.
    */
    resolveAvailableWidth(context) {
      var _context$file, _stack, _section$AvailableTex;
      const { stack } = context;
      const cell = stack[stack.length - 1];
      const row = stack[stack.length - 2];
      const parentTable = stack[stack.length - 3];
      if (cell instanceof TableCell && row instanceof TableRow && parentTable instanceof Table2) {
        const cellWidth = parentTable.getCellWidth(row, cell);
        if (cellWidth !== void 0) return cellWidth;
      }
      const bodyIndex = stack.findIndex((component) => component instanceof Body);
      const documentBody = (_context$file = context.file) === null || _context$file === void 0 || (_context$file = _context$file.Document) === null || _context$file === void 0 ? void 0 : _context$file.View.Body;
      const section = bodyIndex >= 0 ? stack[bodyIndex].getSectionPropertiesFor((_stack = stack[bodyIndex + 1]) !== null && _stack !== void 0 ? _stack : this) : documentBody === null || documentBody === void 0 ? void 0 : documentBody.getSectionPropertiesFor();
      return (_section$AvailableTex = section === null || section === void 0 ? void 0 : section.AvailableTextWidth) !== null && _section$AvailableTex !== void 0 ? _section$AvailableTex : DEFAULT_AVAILABLE_WIDTH;
    }
  };
  var AppPropertiesAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        xmlns: "xmlns",
        vt: "xmlns:vt"
      });
    }
  };
  var AppProperties = class extends XmlComponent {
    constructor() {
      super("Properties");
      this.root.push(new AppPropertiesAttributes({
        xmlns: "http://schemas.openxmlformats.org/officeDocument/2006/extended-properties",
        vt: "http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"
      }));
    }
  };
  var ContentTypeAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", { xmlns: "xmlns" });
    }
  };
  var createDefault = (contentType, extension) => new BuilderElement({
    name: "Default",
    attributes: {
      contentType: {
        key: "ContentType",
        value: contentType
      },
      extension: {
        key: "Extension",
        value: extension
      }
    }
  });
  var createOverride = (contentType, partName) => new BuilderElement({
    name: "Override",
    attributes: {
      contentType: {
        key: "ContentType",
        value: contentType
      },
      partName: {
        key: "PartName",
        value: partName
      }
    }
  });
  var ContentTypes = class extends XmlComponent {
    /**
    * @param options.macros - Whether the document has VBA macros, which makes its main part a macro-enabled document
    * and adds the VBA project (word/vbaProject.bin)
    */
    constructor({ macros = false } = {}) {
      super("Types");
      this.root.push(new ContentTypeAttributes({ xmlns: "http://schemas.openxmlformats.org/package/2006/content-types" }));
      this.root.push(createDefault("image/png", "png"));
      this.root.push(createDefault("image/jpeg", "jpeg"));
      this.root.push(createDefault("image/jpeg", "jpg"));
      this.root.push(createDefault("image/bmp", "bmp"));
      this.root.push(createDefault("image/gif", "gif"));
      this.root.push(createDefault("image/svg+xml", "svg"));
      this.root.push(createDefault("application/vnd.openxmlformats-package.relationships+xml", "rels"));
      this.root.push(createDefault("application/xml", "xml"));
      this.root.push(createDefault("application/vnd.openxmlformats-officedocument.obfuscatedFont", "odttf"));
      this.root.push(createOverride(macros ? "application/vnd.ms-word.document.macroEnabled.main+xml" : "application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml", "/word/document.xml"));
      this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml", "/word/styles.xml"));
      this.root.push(createOverride("application/vnd.openxmlformats-package.core-properties+xml", "/docProps/core.xml"));
      this.root.push(createOverride("application/vnd.openxmlformats-officedocument.custom-properties+xml", "/docProps/custom.xml"));
      this.root.push(createOverride("application/vnd.openxmlformats-officedocument.extended-properties+xml", "/docProps/app.xml"));
      this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml", "/word/numbering.xml"));
      this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.footnotes+xml", "/word/footnotes.xml"));
      this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.endnotes+xml", "/word/endnotes.xml"));
      this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml", "/word/settings.xml"));
      this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.fontTable+xml", "/word/fontTable.xml"));
      this.root.push(createOverride("application/vnd.openxmlformats-officedocument.theme+xml", "/word/theme/theme1.xml"));
      if (macros) this.root.push(createOverride("application/vnd.ms-office.vbaProject", "/word/vbaProject.bin"));
    }
    /**
    * Registers the comments part in the content types.
    */
    addComments() {
      this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.comments+xml", "/word/comments.xml"));
    }
    /**
    * Registers the commentsExtended part in the content types.
    */
    addCommentsExtended() {
      this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.commentsExtended+xml", "/word/commentsExtended.xml"));
    }
    /**
    * Registers the commentsIds part in the content types.
    */
    addCommentsIds() {
      this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.commentsIds+xml", "/word/commentsIds.xml"));
    }
    /**
    * Registers a footer part in the content types.
    *
    * @param index - Footer index number (e.g., 1 for footer1.xml)
    */
    addFooter(index) {
      this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml", `/word/footer${index}.xml`));
    }
    /**
    * Registers a part by its name, such as a chart or an embedded workbook that a drawing adds to the package.
    *
    * @param contentType - The part's content type
    * @param partName - The part's name, from the root of the package, such as "/word/charts/chart1.xml"
    */
    addOverride(contentType, partName) {
      this.root.push(createOverride(contentType, partName));
    }
    /**
    * Registers a header part in the content types.
    *
    * @param index - Header index number (e.g., 1 for header1.xml)
    */
    addHeader(index) {
      this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml", `/word/header${index}.xml`));
    }
  };
  var DocumentAttributeNamespaces = {
    wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
    mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
    o: "urn:schemas-microsoft-com:office:office",
    r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
    m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
    v: "urn:schemas-microsoft-com:vml",
    wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
    wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
    w10: "urn:schemas-microsoft-com:office:word",
    w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
    w14: "http://schemas.microsoft.com/office/word/2010/wordml",
    w15: "http://schemas.microsoft.com/office/word/2012/wordml",
    wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
    wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
    wne: "http://schemas.microsoft.com/office/word/2006/wordml",
    wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
    cp: "http://schemas.openxmlformats.org/package/2006/metadata/core-properties",
    dc: "http://purl.org/dc/elements/1.1/",
    dcterms: "http://purl.org/dc/terms/",
    dcmitype: "http://purl.org/dc/dcmitype/",
    xsi: "http://www.w3.org/2001/XMLSchema-instance",
    cx: "http://schemas.microsoft.com/office/drawing/2014/chartex",
    cx1: "http://schemas.microsoft.com/office/drawing/2015/9/8/chartex",
    cx2: "http://schemas.microsoft.com/office/drawing/2015/10/21/chartex",
    cx3: "http://schemas.microsoft.com/office/drawing/2016/5/9/chartex",
    cx4: "http://schemas.microsoft.com/office/drawing/2016/5/10/chartex",
    cx5: "http://schemas.microsoft.com/office/drawing/2016/5/11/chartex",
    cx6: "http://schemas.microsoft.com/office/drawing/2016/5/12/chartex",
    cx7: "http://schemas.microsoft.com/office/drawing/2016/5/13/chartex",
    cx8: "http://schemas.microsoft.com/office/drawing/2016/5/14/chartex",
    aink: "http://schemas.microsoft.com/office/drawing/2016/ink",
    am3d: "http://schemas.microsoft.com/office/drawing/2017/model3d",
    w16cex: "http://schemas.microsoft.com/office/word/2018/wordml/cex",
    w16cid: "http://schemas.microsoft.com/office/word/2016/wordml/cid",
    w16: "http://schemas.microsoft.com/office/word/2018/wordml",
    w16sdtdh: "http://schemas.microsoft.com/office/word/2020/wordml/sdtdatahash",
    w16se: "http://schemas.microsoft.com/office/word/2015/wordml/symex"
  };
  var DocumentAttributes = class extends XmlAttributeComponent {
    constructor(ns, Ignorable) {
      super(_objectSpread2({ Ignorable }, Object.fromEntries(ns.map((n) => [n, DocumentAttributeNamespaces[n]]))));
      _defineProperty(this, "xmlKeys", _objectSpread2({ Ignorable: "mc:Ignorable" }, Object.fromEntries(Object.keys(DocumentAttributeNamespaces).map((key) => [key, `xmlns:${key}`]))));
    }
  };
  var CoreProperties = class extends XmlComponent {
    constructor(options) {
      super("cp:coreProperties");
      this.root.push(new DocumentAttributes([
        "cp",
        "dc",
        "dcterms",
        "dcmitype",
        "xsi"
      ]));
      if (options.title) this.root.push(new StringContainer("dc:title", options.title));
      if (options.subject) this.root.push(new StringContainer("dc:subject", options.subject));
      if (options.creator) this.root.push(new StringContainer("dc:creator", options.creator));
      if (options.keywords) this.root.push(new StringContainer("cp:keywords", options.keywords));
      if (options.description) this.root.push(new StringContainer("dc:description", options.description));
      if (options.lastModifiedBy) this.root.push(new StringContainer("cp:lastModifiedBy", options.lastModifiedBy));
      if (options.revision) this.root.push(new StringContainer("cp:revision", String(options.revision)));
      this.root.push(new TimestampElement("dcterms:created"));
      this.root.push(new TimestampElement("dcterms:modified"));
    }
  };
  var TimestampElementProperties = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", { type: "xsi:type" });
    }
  };
  var TimestampElement = class extends XmlComponent {
    constructor(name) {
      super(name);
      this.root.push(new TimestampElementProperties({ type: "dcterms:W3CDTF" }));
      this.root.push(dateTimeValue(/* @__PURE__ */ new Date()));
    }
  };
  var CustomPropertiesAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        xmlns: "xmlns",
        vt: "xmlns:vt"
      });
    }
  };
  var CustomPropertyAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        formatId: "fmtid",
        pid: "pid",
        name: "name"
      });
    }
  };
  var CustomProperty = class extends XmlComponent {
    constructor(id, properties) {
      super("property");
      this.root.push(new CustomPropertyAttributes({
        formatId: "{D5CDD505-2E9C-101B-9397-08002B2CF9AE}",
        pid: id.toString(),
        name: properties.name
      }));
      this.root.push(new CustomPropertyValue(properties.value));
    }
  };
  var CustomPropertyValue = class extends XmlComponent {
    constructor(value) {
      super("vt:lpwstr");
      this.root.push(value);
    }
  };
  var CustomProperties = class extends XmlComponent {
    constructor(properties) {
      super("Properties");
      _defineProperty(this, "nextId", void 0);
      _defineProperty(this, "properties", []);
      this.root.push(new CustomPropertiesAttributes({
        xmlns: "http://schemas.openxmlformats.org/officeDocument/2006/custom-properties",
        vt: "http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"
      }));
      this.nextId = 2;
      for (const property of properties) this.addCustomProperty(property);
    }
    prepForXml(context) {
      this.root.splice(1, this.root.length - 1, ...this.properties);
      return super.prepForXml(context);
    }
    addCustomProperty(property) {
      this.properties.push(new CustomProperty(this.nextId++, property));
    }
  };
  var createSourcesProperties = (itemId) => new BuilderElement({
    name: "ds:datastoreItem",
    attributes: {
      itemId: {
        key: "ds:itemID",
        value: itemId
      },
      namespace: {
        key: "xmlns:ds",
        value: "http://schemas.openxmlformats.org/officeDocument/2006/customXml"
      }
    },
    children: [new BuilderElement({
      name: "ds:schemaRefs",
      children: [new BuilderElement({
        name: "ds:schemaRef",
        attributes: { uri: {
          key: "ds:uri",
          value: "http://schemas.openxmlformats.org/officeDocument/2006/bibliography"
        } }
      })]
    })]
  });
  var EVENT_ELEMENTS = {
    new: "wne:eventDocNew",
    open: "wne:eventDocOpen",
    close: "wne:eventDocClose",
    sync: "wne:eventDocSync",
    xmlAfterInsert: "wne:eventDocXmlAfterInsert",
    xmlBeforeDelete: "wne:eventDocXmlBeforeDelete",
    contentControlAfterAdd: "wne:eventDocContentControlAfterInsert",
    contentControlBeforeDelete: "wne:eventDocContentControlBeforeDelete",
    contentControlOnExit: "wne:eventDocContentControlOnExit",
    contentControlOnEnter: "wne:eventDocContentControlOnEnter",
    contentControlBeforeStoreUpdate: "wne:eventDocStoreUpdate",
    contentControlBeforeContentUpdate: "wne:eventDocContentControlContentUpdate",
    buildingBlockInsert: "wne:eventDocBuildingBlockAfterInsert"
  };
  var createMacroEvents = (events) => new BuilderElement({
    name: "wne:vbaSuppData",
    attributes: { namespace: {
      key: "xmlns:wne",
      value: "http://schemas.microsoft.com/office/word/2006/wordml"
    } },
    children: [new BuilderElement({
      name: "wne:docEvents",
      children: Object.entries(EVENT_ELEMENTS).filter(([event]) => events.includes(event)).map(([, name]) => new BuilderElement({ name }))
    })]
  });
  var DocumentBackground = class extends XmlComponent {
    /**
    * @throws If a color isn't valid, or `color` is a theme color and `themeColor`, `themeShade` or `themeTint` is given
    */
    constructor({ color, themeColor, themeShade, themeTint }) {
      super("w:background");
      if (typeof color === "object" && (themeColor !== void 0 || themeShade !== void 0 || themeTint !== void 0)) throw new Error("Invalid background. Expected a theme color in color, or themeColor, themeShade and themeTint, not both");
      this.root.push(new ColorAttributeComponent([
        {
          keys: COLOR_ATTRIBUTES,
          color
        },
        {
          key: "w:themeColor",
          value: themeColor
        },
        {
          key: "w:themeShade",
          value: themeShade === void 0 ? void 0 : uCharHexNumber(themeShade)
        },
        {
          key: "w:themeTint",
          value: themeTint === void 0 ? void 0 : uCharHexNumber(themeTint)
        }
      ]));
    }
  };
  var Document = class extends XmlComponent {
    constructor(options) {
      super("w:document");
      _defineProperty(this, "body", void 0);
      this.root.push(new DocumentAttributes([
        "wpc",
        "mc",
        "o",
        "r",
        "m",
        "v",
        "wp14",
        "wp",
        "w10",
        "w",
        "w14",
        "w15",
        "wpg",
        "wpi",
        "wne",
        "wps",
        "cx",
        "cx1",
        "cx2",
        "cx3",
        "cx4",
        "cx5",
        "cx6",
        "cx7",
        "cx8",
        "aink",
        "am3d",
        "w16cex",
        "w16cid",
        "w16",
        "w16sdtdh",
        "w16se"
      ], "w14 w15 wp14"));
      this.body = new Body({ pageNumbers: options.pageNumbers });
      if (options.background) this.root.push(new DocumentBackground(options.background));
      this.root.push(this.body);
    }
    /**
    * Adds a block-level element to the document body.
    *
    * @param item - The element to add (paragraph, table, table of contents, hyperlink, or any other file child)
    * @returns The Document instance for method chaining
    */
    add(item) {
      this.body.push(item);
      return this;
    }
    /**
    * Gets the document body element.
    *
    * @returns The Body instance containing all document content
    */
    get Body() {
      return this.body;
    }
  };
  var DocumentWrapper = class {
    constructor(options) {
      _defineProperty(this, "document", void 0);
      _defineProperty(this, "relationships", void 0);
      this.document = new Document(options);
      this.relationships = new Relationships();
    }
    get View() {
      return this.document;
    }
    get Relationships() {
      return this.relationships;
    }
  };
  var ContinuationSeperator = class extends XmlComponent {
    constructor() {
      super("w:continuationSeparator");
    }
  };
  var ContinuationSeperatorRun = class extends Run {
    constructor() {
      super({});
      this.root.push(new ContinuationSeperator());
    }
  };
  var Seperator = class extends XmlComponent {
    constructor() {
      super("w:separator");
    }
  };
  var SeperatorRun = class extends Run {
    constructor() {
      super({});
      this.root.push(new Seperator());
    }
  };
  var FirstNoteParagraph = class extends XmlComponent {
    constructor(paragraph, mark) {
      super("w:p");
      _defineProperty(this, "paragraph", void 0);
      _defineProperty(this, "mark", void 0);
      this.paragraph = paragraph;
      this.mark = mark;
    }
    prepForXml(context) {
      const content = this.paragraph.prepForXml(context)["w:p"];
      const children = Array.isArray(content) ? content : [];
      const index = children.length > 0 && "w:pPr" in children[0] ? 1 : 0;
      return { "w:p": [
        ...children.slice(0, index),
        this.mark.prepForXml(context),
        ...children.slice(index)
      ] };
    }
  };
  var EndnoteAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        type: "w:type",
        id: "w:id"
      });
    }
  };
  var EndnoteRefRun = class extends Run {
    constructor() {
      super({ style: "EndnoteReference" });
      this.root.push(new EndnoteReference());
    }
  };
  var EndnoteType = {
    SEPARATOR: "separator",
    CONTINUATION_SEPARATOR: "continuationSeparator"
  };
  var Endnote = class extends XmlComponent {
    constructor(options) {
      super("w:endnote");
      this.root.push(new EndnoteAttributes({
        type: options.type,
        id: options.id
      }));
      for (const [index, child2] of options.children.entries()) this.root.push(index === 0 ? new FirstNoteParagraph(child2, new EndnoteRefRun()) : child2);
    }
  };
  var EndnotesAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        wpc: "xmlns:wpc",
        mc: "xmlns:mc",
        o: "xmlns:o",
        r: "xmlns:r",
        m: "xmlns:m",
        v: "xmlns:v",
        wp14: "xmlns:wp14",
        wp: "xmlns:wp",
        w10: "xmlns:w10",
        w: "xmlns:w",
        w14: "xmlns:w14",
        w15: "xmlns:w15",
        wpg: "xmlns:wpg",
        wpi: "xmlns:wpi",
        wne: "xmlns:wne",
        wps: "xmlns:wps",
        Ignorable: "mc:Ignorable"
      });
    }
  };
  var Endnotes = class extends XmlComponent {
    constructor() {
      super("w:endnotes");
      _defineProperty(this, "ownNotes", /* @__PURE__ */ new Map());
      _defineProperty(this, "highestId", 0);
      this.root.push(new EndnotesAttributes({
        wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
        mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
        o: "urn:schemas-microsoft-com:office:office",
        r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
        m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
        v: "urn:schemas-microsoft-com:vml",
        wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
        wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
        w10: "urn:schemas-microsoft-com:office:word",
        w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
        w14: "http://schemas.microsoft.com/office/word/2010/wordml",
        w15: "http://schemas.microsoft.com/office/word/2012/wordml",
        wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
        wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
        wne: "http://schemas.microsoft.com/office/word/2006/wordml",
        wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
        Ignorable: "w14 w15 wp14"
      }));
      const begin = new Endnote({
        id: -1,
        type: EndnoteType.SEPARATOR,
        children: [new Paragraph({
          spacing: {
            after: 0,
            line: 240,
            lineRule: LineRuleType.AUTO
          },
          children: [new SeperatorRun()]
        })]
      });
      this.root.push(begin);
      const spacing = new Endnote({
        id: 0,
        type: EndnoteType.CONTINUATION_SEPARATOR,
        children: [new Paragraph({
          spacing: {
            after: 0,
            line: 240,
            lineRule: LineRuleType.AUTO
          },
          children: [new ContinuationSeperatorRun()]
        })]
      });
      this.root.push(spacing);
    }
    createEndnote(id, paragraph) {
      const endnote = new Endnote({
        id,
        children: paragraph
      });
      this.root.push(endnote);
      if (Number.isFinite(id)) this.highestId = Math.max(this.highestId, Math.floor(id));
    }
    /**
    * The id of the endnote that a reference run brings with it, which is added to the endnotes the first time the run
    * is written, with an id no other endnote has. Word has endnotes only in a document's body, so a run written
    * anywhere else, such as in a header, has none, and its endnote isn't added.
    *
    * @internal
    * @param reference - The run, which has the same endnote each time it is written
    * @param endnote - The endnote's content
    * @param context - The context the run is written in
    * @returns The endnote's id, or undefined outside the document's body
    */
    idOf(reference, endnote, context) {
      if (context.viewWrapper !== context.file.Document) return;
      const existing = this.ownNotes.get(reference);
      if (existing !== void 0) return existing;
      const id = this.highestId + 1;
      this.createEndnote(id, endnote.children);
      this.ownNotes.set(reference, id);
      return id;
    }
    /**
    * Formats the endnotes, with the page numbers worked out for their document written into their fields, when the
    * document's body is written with an estimate of its pages.
    */
    prepForXml(context) {
      const xml = super.prepForXml(context);
      fillPartPageNumbers(xml, context);
      return xml;
    }
  };
  var EndnotesWrapper = class {
    constructor() {
      _defineProperty(this, "endnotes", void 0);
      _defineProperty(this, "relationships", void 0);
      this.endnotes = new Endnotes();
      this.relationships = new Relationships();
    }
    get View() {
      return this.endnotes;
    }
    get Relationships() {
      return this.relationships;
    }
  };
  var FooterAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        wpc: "xmlns:wpc",
        mc: "xmlns:mc",
        o: "xmlns:o",
        r: "xmlns:r",
        m: "xmlns:m",
        v: "xmlns:v",
        wp14: "xmlns:wp14",
        wp: "xmlns:wp",
        w10: "xmlns:w10",
        w: "xmlns:w",
        w14: "xmlns:w14",
        w15: "xmlns:w15",
        wpg: "xmlns:wpg",
        wpi: "xmlns:wpi",
        wne: "xmlns:wne",
        wps: "xmlns:wps",
        cp: "xmlns:cp",
        dc: "xmlns:dc",
        dcterms: "xmlns:dcterms",
        dcmitype: "xmlns:dcmitype",
        xsi: "xmlns:xsi",
        type: "xsi:type"
      });
    }
  };
  var Footer$1 = class extends InitializableXmlComponent {
    constructor(referenceNumber, initContent) {
      super("w:ftr", initContent);
      _defineProperty(this, "refId", void 0);
      this.refId = referenceNumber;
      if (!initContent) this.root.push(new FooterAttributes({
        wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
        mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
        o: "urn:schemas-microsoft-com:office:office",
        r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
        m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
        v: "urn:schemas-microsoft-com:vml",
        wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
        wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
        w10: "urn:schemas-microsoft-com:office:word",
        w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
        w14: "http://schemas.microsoft.com/office/word/2010/wordml",
        w15: "http://schemas.microsoft.com/office/word/2012/wordml",
        wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
        wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
        wne: "http://schemas.microsoft.com/office/word/2006/wordml",
        wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape"
      }));
    }
    get ReferenceId() {
      return this.refId;
    }
    add(item) {
      this.root.push(item);
    }
    /**
    * Formats the footer, with the page numbers worked out for its document written into its fields, when the document's
    * body is written with an estimate of its pages.
    */
    prepForXml(context) {
      const xml = super.prepForXml(context);
      fillPartPageNumbers(xml, context, this.refId);
      return xml;
    }
  };
  var FooterWrapper = class {
    constructor(media, referenceId, initContent) {
      _defineProperty(this, "media", void 0);
      _defineProperty(this, "footer", void 0);
      _defineProperty(this, "relationships", void 0);
      this.media = media;
      this.footer = new Footer$1(referenceId, initContent);
      this.relationships = new Relationships();
    }
    add(item) {
      this.footer.add(item);
    }
    addChildElement(childElement) {
      this.footer.addChildElement(childElement);
    }
    get View() {
      return this.footer;
    }
    get Relationships() {
      return this.relationships;
    }
    get Media() {
      return this.media;
    }
  };
  var FootnoteAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        type: "w:type",
        id: "w:id"
      });
    }
  };
  var FootnoteRef = class extends XmlComponent {
    constructor() {
      super("w:footnoteRef");
    }
  };
  var FootnoteRefRun = class extends Run {
    constructor() {
      super({ style: "FootnoteReference" });
      this.root.push(new FootnoteRef());
    }
  };
  var FootnoteType = {
    /** Separator line between body text and footnotes */
    SEPERATOR: "separator",
    /** Continuation separator for footnotes spanning pages */
    CONTINUATION_SEPERATOR: "continuationSeparator"
  };
  var Footnote = class extends XmlComponent {
    constructor(options) {
      super("w:footnote");
      this.root.push(new FootnoteAttributes({
        type: options.type,
        id: options.id
      }));
      for (const [index, child2] of options.children.entries()) this.root.push(index === 0 ? new FirstNoteParagraph(child2, new FootnoteRefRun()) : child2);
    }
  };
  var FootnotesAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        wpc: "xmlns:wpc",
        mc: "xmlns:mc",
        o: "xmlns:o",
        r: "xmlns:r",
        m: "xmlns:m",
        v: "xmlns:v",
        wp14: "xmlns:wp14",
        wp: "xmlns:wp",
        w10: "xmlns:w10",
        w: "xmlns:w",
        w14: "xmlns:w14",
        w15: "xmlns:w15",
        wpg: "xmlns:wpg",
        wpi: "xmlns:wpi",
        wne: "xmlns:wne",
        wps: "xmlns:wps",
        Ignorable: "mc:Ignorable"
      });
    }
  };
  var FootNotes = class extends XmlComponent {
    constructor() {
      super("w:footnotes");
      _defineProperty(this, "ownNotes", /* @__PURE__ */ new Map());
      _defineProperty(this, "highestId", 0);
      this.root.push(new FootnotesAttributes({
        wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
        mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
        o: "urn:schemas-microsoft-com:office:office",
        r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
        m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
        v: "urn:schemas-microsoft-com:vml",
        wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
        wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
        w10: "urn:schemas-microsoft-com:office:word",
        w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
        w14: "http://schemas.microsoft.com/office/word/2010/wordml",
        w15: "http://schemas.microsoft.com/office/word/2012/wordml",
        wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
        wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
        wne: "http://schemas.microsoft.com/office/word/2006/wordml",
        wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
        Ignorable: "w14 w15 wp14"
      }));
      const begin = new Footnote({
        id: -1,
        type: FootnoteType.SEPERATOR,
        children: [new Paragraph({
          spacing: {
            after: 0,
            line: 240,
            lineRule: LineRuleType.AUTO
          },
          children: [new SeperatorRun()]
        })]
      });
      this.root.push(begin);
      const spacing = new Footnote({
        id: 0,
        type: FootnoteType.CONTINUATION_SEPERATOR,
        children: [new Paragraph({
          spacing: {
            after: 0,
            line: 240,
            lineRule: LineRuleType.AUTO
          },
          children: [new ContinuationSeperatorRun()]
        })]
      });
      this.root.push(spacing);
    }
    /**
    * Creates and adds a new footnote to the collection.
    *
    * @param id - Unique numeric identifier for the footnote
    * @param paragraph - Array of paragraphs that make up the footnote content
    */
    createFootNote(id, paragraph) {
      const footnote = new Footnote({
        id,
        children: paragraph
      });
      this.root.push(footnote);
      if (Number.isFinite(id)) this.highestId = Math.max(this.highestId, Math.floor(id));
    }
    /**
    * The id of the footnote that a reference run brings with it, which is added to the footnotes the first time the
    * run is written, with an id no other footnote has. Word has footnotes only in a document's body, so a run written
    * anywhere else, such as in a header, has none, and its footnote isn't added.
    *
    * @internal
    * @param reference - The run, which has the same footnote each time it is written
    * @param footnote - The footnote's content
    * @param context - The context the run is written in
    * @returns The footnote's id, or undefined outside the document's body
    */
    idOf(reference, footnote, context) {
      if (context.viewWrapper !== context.file.Document) return;
      const existing = this.ownNotes.get(reference);
      if (existing !== void 0) return existing;
      const id = this.highestId + 1;
      this.createFootNote(id, footnote.children);
      this.ownNotes.set(reference, id);
      return id;
    }
    /**
    * Formats the footnotes, with the page numbers worked out for their document written into their fields, when the
    * document's body is written with an estimate of its pages.
    */
    prepForXml(context) {
      const xml = super.prepForXml(context);
      fillPartPageNumbers(xml, context);
      return xml;
    }
  };
  var FootnotesWrapper = class {
    constructor() {
      _defineProperty(this, "footnotess", void 0);
      _defineProperty(this, "relationships", void 0);
      this.footnotess = new FootNotes();
      this.relationships = new Relationships();
    }
    get View() {
      return this.footnotess;
    }
    get Relationships() {
      return this.relationships;
    }
  };
  var HeaderAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        wpc: "xmlns:wpc",
        mc: "xmlns:mc",
        o: "xmlns:o",
        r: "xmlns:r",
        m: "xmlns:m",
        v: "xmlns:v",
        wp14: "xmlns:wp14",
        wp: "xmlns:wp",
        w10: "xmlns:w10",
        w: "xmlns:w",
        w14: "xmlns:w14",
        w15: "xmlns:w15",
        wpg: "xmlns:wpg",
        wpi: "xmlns:wpi",
        wne: "xmlns:wne",
        wps: "xmlns:wps",
        cp: "xmlns:cp",
        dc: "xmlns:dc",
        dcterms: "xmlns:dcterms",
        dcmitype: "xmlns:dcmitype",
        xsi: "xmlns:xsi",
        type: "xsi:type",
        cx: "xmlns:cx",
        cx1: "xmlns:cx1",
        cx2: "xmlns:cx2",
        cx3: "xmlns:cx3",
        cx4: "xmlns:cx4",
        cx5: "xmlns:cx5",
        cx6: "xmlns:cx6",
        cx7: "xmlns:cx7",
        cx8: "xmlns:cx8",
        w16cid: "xmlns:w16cid",
        w16se: "xmlns:w16se"
      });
    }
  };
  var Header$1 = class extends InitializableXmlComponent {
    constructor(referenceNumber, initContent) {
      super("w:hdr", initContent);
      _defineProperty(this, "refId", void 0);
      this.refId = referenceNumber;
      if (!initContent) this.root.push(new HeaderAttributes({
        wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
        mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
        o: "urn:schemas-microsoft-com:office:office",
        r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
        m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
        v: "urn:schemas-microsoft-com:vml",
        wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
        wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
        w10: "urn:schemas-microsoft-com:office:word",
        w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
        w14: "http://schemas.microsoft.com/office/word/2010/wordml",
        w15: "http://schemas.microsoft.com/office/word/2012/wordml",
        wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
        wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
        wne: "http://schemas.microsoft.com/office/word/2006/wordml",
        wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
        cx: "http://schemas.microsoft.com/office/drawing/2014/chartex",
        cx1: "http://schemas.microsoft.com/office/drawing/2015/9/8/chartex",
        cx2: "http://schemas.microsoft.com/office/drawing/2015/10/21/chartex",
        cx3: "http://schemas.microsoft.com/office/drawing/2016/5/9/chartex",
        cx4: "http://schemas.microsoft.com/office/drawing/2016/5/10/chartex",
        cx5: "http://schemas.microsoft.com/office/drawing/2016/5/11/chartex",
        cx6: "http://schemas.microsoft.com/office/drawing/2016/5/12/chartex",
        cx7: "http://schemas.microsoft.com/office/drawing/2016/5/13/chartex",
        cx8: "http://schemas.microsoft.com/office/drawing/2016/5/14/chartex",
        w16cid: "http://schemas.microsoft.com/office/word/2016/wordml/cid",
        w16se: "http://schemas.microsoft.com/office/word/2015/wordml/symex"
      }));
    }
    get ReferenceId() {
      return this.refId;
    }
    add(item) {
      this.root.push(item);
    }
    /**
    * Formats the header, with the page numbers worked out for its document written into its fields, when the document's
    * body is written with an estimate of its pages.
    */
    prepForXml(context) {
      const xml = super.prepForXml(context);
      fillPartPageNumbers(xml, context, this.refId);
      return xml;
    }
  };
  var HeaderWrapper = class {
    constructor(media, referenceId, initContent) {
      _defineProperty(this, "media", void 0);
      _defineProperty(this, "header", void 0);
      _defineProperty(this, "relationships", void 0);
      this.media = media;
      this.header = new Header$1(referenceId, initContent);
      this.relationships = new Relationships();
    }
    add(item) {
      this.header.add(item);
      return this;
    }
    addChildElement(childElement) {
      this.header.addChildElement(childElement);
    }
    get View() {
      return this.header;
    }
    get Relationships() {
      return this.relationships;
    }
    get Media() {
      return this.media;
    }
  };
  var sequentialMediaPaths = () => {
    const counts = /* @__PURE__ */ new Map();
    return (extension) => {
      var _counts$get;
      const count = ((_counts$get = counts.get(extension)) !== null && _counts$get !== void 0 ? _counts$get : 0) + 1;
      counts.set(extension, count);
      return `media/image${count}.${extension}`;
    };
  };
  var Media = class {
    /**
    * @param takePath - Gives each image its path under word/, by its extension, so that it doesn't take the path of
    * another part of the package, such as a template's image. Default numbers them by type, media/image1.png,
    * media/image2.png and so on
    */
    constructor(takePath = sequentialMediaPaths()) {
      _defineProperty(this, "map", /* @__PURE__ */ new Map());
      _defineProperty(this, "takePath", void 0);
      this.takePath = takePath;
    }
    /**
    * Adds an image to the media collection, once: an image added again under the same key, such as one used in the
    * body and in a header, keeps the file name it was given the first time.
    *
    * @param key - Unique identifier for this image, which the XML refers to it by until it is packed
    * @param mediaData - Complete image data including type, transformation, and raw data
    */
    addImage(key, mediaData) {
      if (this.map.has(key)) return;
      const path = this.takePath(mediaData.type);
      this.map.set(key, _objectSpread2(_objectSpread2({}, mediaData), {}, { fileName: path.slice(path.lastIndexOf("/") + 1) }));
    }
    /**
    * Gets all images as an array, in the order they were added, each with the file name it is written with.
    *
    * @returns Read-only array of all media data in the collection
    */
    get Array() {
      return Array.from(this.map.values());
    }
    /**
    * Gets all images with the keys they were added under, in the order they were added.
    *
    * @returns Read-only array of each image's key and media data, whose file name is the one it is written with
    */
    get Entries() {
      return Array.from(this.map.entries());
    }
  };
  var LevelFormat = {
    /** Decimal numbering (1, 2, 3...). */
    DECIMAL: "decimal",
    /** Uppercase roman numerals (I, II, III...). */
    UPPER_ROMAN: "upperRoman",
    /** Lowercase roman numerals (i, ii, iii...). */
    LOWER_ROMAN: "lowerRoman",
    /** Uppercase letters (A, B, C...). */
    UPPER_LETTER: "upperLetter",
    /** Lowercase letters (a, b, c...). */
    LOWER_LETTER: "lowerLetter",
    /** Ordinal numbers (1st, 2nd, 3rd...). */
    ORDINAL: "ordinal",
    /** Cardinal text (one, two, three...). */
    CARDINAL_TEXT: "cardinalText",
    /** Ordinal text (first, second, third...). */
    ORDINAL_TEXT: "ordinalText",
    /** Hexadecimal numbering. */
    HEX: "hex",
    /** Chicago Manual of Style numbering. */
    CHICAGO: "chicago",
    /** Ideograph digital numbering. */
    IDEOGRAPH__DIGITAL: "ideographDigital",
    /** Japanese counting system. */
    JAPANESE_COUNTING: "japaneseCounting",
    /** Japanese aiueo ordering. */
    AIUEO: "aiueo",
    /** Japanese iroha ordering. */
    IROHA: "iroha",
    /** Full-width decimal numbering. */
    DECIMAL_FULL_WIDTH: "decimalFullWidth",
    /** Half-width decimal numbering. */
    DECIMAL_HALF_WIDTH: "decimalHalfWidth",
    /** Japanese legal numbering. */
    JAPANESE_LEGAL: "japaneseLegal",
    /** Japanese digital ten thousand numbering. */
    JAPANESE_DIGITAL_TEN_THOUSAND: "japaneseDigitalTenThousand",
    /** Decimal numbers enclosed in circles. */
    DECIMAL_ENCLOSED_CIRCLE: "decimalEnclosedCircle",
    /** Full-width decimal numbering variant 2. */
    DECIMAL_FULL_WIDTH2: "decimalFullWidth2",
    /** Full-width aiueo ordering. */
    AIUEO_FULL_WIDTH: "aiueoFullWidth",
    /** Full-width iroha ordering. */
    IROHA_FULL_WIDTH: "irohaFullWidth",
    /** Decimal with leading zeros. */
    DECIMAL_ZERO: "decimalZero",
    /** Bullet points. */
    BULLET: "bullet",
    /** Korean ganada ordering. */
    GANADA: "ganada",
    /** Korean chosung ordering. */
    CHOSUNG: "chosung",
    /** Decimal enclosed with fullstop. */
    DECIMAL_ENCLOSED_FULLSTOP: "decimalEnclosedFullstop",
    /** Decimal enclosed in parentheses. */
    DECIMAL_ENCLOSED_PARENTHESES: "decimalEnclosedParen",
    /** Decimal enclosed in circles (Chinese). */
    DECIMAL_ENCLOSED_CIRCLE_CHINESE: "decimalEnclosedCircleChinese",
    /** Ideograph enclosed in circles. */
    IDEOGRAPH_ENCLOSED_CIRCLE: "ideographEnclosedCircle",
    /** Traditional ideograph numbering. */
    IDEOGRAPH_TRADITIONAL: "ideographTraditional",
    /** Ideograph zodiac numbering. */
    IDEOGRAPH_ZODIAC: "ideographZodiac",
    /** Traditional ideograph zodiac numbering. */
    IDEOGRAPH_ZODIAC_TRADITIONAL: "ideographZodiacTraditional",
    /** Taiwanese counting system. */
    TAIWANESE_COUNTING: "taiwaneseCounting",
    /** Traditional ideograph legal numbering. */
    IDEOGRAPH_LEGAL_TRADITIONAL: "ideographLegalTraditional",
    /** Taiwanese counting thousand system. */
    TAIWANESE_COUNTING_THOUSAND: "taiwaneseCountingThousand",
    /** Taiwanese digital numbering. */
    TAIWANESE_DIGITAL: "taiwaneseDigital",
    /** Chinese counting system. */
    CHINESE_COUNTING: "chineseCounting",
    /** Simplified Chinese legal numbering. */
    CHINESE_LEGAL_SIMPLIFIED: "chineseLegalSimplified",
    /** Chinese counting thousand system. */
    CHINESE_COUNTING_THOUSAND: "chineseCountingThousand",
    /** Korean digital numbering. */
    KOREAN_DIGITAL: "koreanDigital",
    /** Korean counting system. */
    KOREAN_COUNTING: "koreanCounting",
    /** Korean legal numbering. */
    KOREAN_LEGAL: "koreanLegal",
    /** Korean digital numbering variant 2. */
    KOREAN_DIGITAL2: "koreanDigital2",
    /** Vietnamese counting system. */
    VIETNAMESE_COUNTING: "vietnameseCounting",
    /** Russian lowercase numbering. */
    RUSSIAN_LOWER: "russianLower",
    /** Russian uppercase numbering. */
    RUSSIAN_UPPER: "russianUpper",
    /** No numbering. */
    NONE: "none",
    /** Number enclosed in dashes. */
    NUMBER_IN_DASH: "numberInDash",
    /** Hebrew numbering variant 1. */
    HEBREW1: "hebrew1",
    /** Hebrew numbering variant 2. */
    HEBREW2: "hebrew2",
    /** Arabic alpha numbering. */
    ARABIC_ALPHA: "arabicAlpha",
    /** Arabic abjad numbering. */
    ARABIC_ABJAD: "arabicAbjad",
    /** Hindi vowels. */
    HINDI_VOWELS: "hindiVowels",
    /** Hindi consonants. */
    HINDI_CONSONANTS: "hindiConsonants",
    /** Hindi numbers. */
    HINDI_NUMBERS: "hindiNumbers",
    /** Hindi counting system. */
    HINDI_COUNTING: "hindiCounting",
    /** Thai letters. */
    THAI_LETTERS: "thaiLetters",
    /** Thai numbers. */
    THAI_NUMBERS: "thaiNumbers",
    /** Thai counting system. */
    THAI_COUNTING: "thaiCounting",
    /** Thai Baht text. */
    BAHT_TEXT: "bahtText",
    /** Dollar text. */
    DOLLAR_TEXT: "dollarText",
    /** Custom numbering format. */
    CUSTOM: "custom"
  };
  var LevelAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        ilvl: "w:ilvl",
        tentative: "w:tentative"
      });
    }
  };
  var NumberFormat$1 = class extends XmlComponent {
    constructor(value) {
      super("w:numFmt");
      this.root.push(new Attributes({ val: value }));
    }
  };
  var LevelText = class extends XmlComponent {
    constructor(value) {
      super("w:lvlText");
      this.root.push(new Attributes({ val: value }));
    }
  };
  var levelAlignment = (value) => {
    switch (value) {
      case AlignmentType.CENTER:
        return "center";
      case AlignmentType.END:
      case AlignmentType.RIGHT:
        return "right";
      default:
        return "left";
    }
  };
  var LevelJc = class extends XmlComponent {
    constructor(value) {
      super("w:lvlJc");
      this.root.push(new Attributes({ val: levelAlignment(value) }));
    }
  };
  var Suffix = class extends XmlComponent {
    constructor(value) {
      super("w:suff");
      this.root.push(new Attributes({ val: value }));
    }
  };
  var IsLegalNumberingStyle = class extends XmlComponent {
    constructor() {
      super("w:isLgl");
    }
  };
  var LevelBase = class extends XmlComponent {
    /**
    * Creates a new numbering level.
    *
    * @param options - Level configuration options
    * @throws Error if level is greater than 9 (Word limitation)
    */
    constructor({ level, format, text, alignment = AlignmentType.START, start = 1, style, suffix, isLegalNumberingStyle }) {
      super("w:lvl");
      _defineProperty(this, "paragraphProperties", void 0);
      _defineProperty(this, "runProperties", void 0);
      this.root.push(new NumberValueElement("w:start", decimalNumber(start)));
      if (format) this.root.push(new NumberFormat$1(format));
      if (style === null || style === void 0 ? void 0 : style.style) this.root.push(createParagraphStyle(style.style));
      if (isLegalNumberingStyle) this.root.push(new IsLegalNumberingStyle());
      if (suffix) this.root.push(new Suffix(suffix));
      if (text) this.root.push(new LevelText(text));
      this.root.push(new LevelJc(alignment));
      this.paragraphProperties = new ParagraphProperties(style && style.paragraph, {
        implicitListParagraphStyle: false,
        inListOrder: false
      });
      this.runProperties = new RunProperties((style === null || style === void 0 ? void 0 : style.run) && _objectSpread2(_objectSpread2({}, style.run), {}, {
        highlight: void 0,
        math: void 0,
        revision: void 0
      }));
      this.root.push(this.paragraphProperties);
      this.root.push(this.runProperties);
      if (level > 9) throw new Error("Level cannot be greater than 9. Read more here: https://answers.microsoft.com/en-us/msoffice/forum/all/does-word-support-more-than-9-list-levels/d130fdcd-1781-446d-8c84-c6c79124e4d7");
      this.root.push(new LevelAttributes({
        ilvl: decimalNumber(level),
        tentative: 1
      }));
    }
  };
  var Level = class extends LevelBase {
  };
  var MultiLevelType = class extends XmlComponent {
    /**
    * Creates a new multi-level type specification.
    *
    * @param value - The multi-level type: "singleLevel", "multilevel", or "hybridMultilevel"
    */
    constructor(value) {
      super("w:multiLevelType");
      this.root.push(new Attributes({ val: value }));
    }
  };
  var AbstractNumberingAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        abstractNumId: "w:abstractNumId",
        restartNumberingAfterBreak: "w15:restartNumberingAfterBreak"
      });
    }
  };
  var AbstractNumbering = class extends XmlComponent {
    /**
    * Creates a new abstract numbering definition.
    *
    * @param id - Unique identifier for this abstract numbering definition
    * @param levelOptions - Array of level definitions (up to 9 levels)
    */
    constructor(id, levelOptions) {
      super("w:abstractNum");
      _defineProperty(
        this,
        /** The unique identifier for this abstract numbering definition. */
        "id",
        void 0
      );
      this.root.push(new AbstractNumberingAttributes({
        abstractNumId: decimalNumber(id),
        restartNumberingAfterBreak: 0
      }));
      this.root.push(new MultiLevelType("hybridMultilevel"));
      this.id = id;
      for (const option of levelOptions) this.root.push(new Level(option));
    }
  };
  var AbstractNumId = class extends XmlComponent {
    constructor(value) {
      super("w:abstractNumId");
      this.root.push(new Attributes({ val: value }));
    }
  };
  var NumAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", { numId: "w:numId" });
    }
  };
  var ConcreteNumbering = class extends XmlComponent {
    /**
    * Creates a new concrete numbering instance.
    *
    * @param options - Configuration options for the numbering instance
    */
    constructor(options) {
      super("w:num");
      _defineProperty(
        this,
        /** The unique identifier for this numbering instance. */
        "numId",
        void 0
      );
      _defineProperty(
        this,
        /** The reference name for this numbering instance. */
        "reference",
        void 0
      );
      _defineProperty(
        this,
        /** The instance number for tracking multiple uses. */
        "instance",
        void 0
      );
      _defineProperty(
        this,
        /** For a list a paragraph restarts, the id of that restart, as {@link IConcreteNumberingOptions.restartedListId} describes. */
        "restartedListId",
        void 0
      );
      this.numId = options.numId;
      this.reference = options.reference;
      this.instance = options.instance;
      this.restartedListId = options.restartedListId;
      this.root.push(new NumAttributes({ numId: decimalNumber(options.numId) }));
      this.root.push(new AbstractNumId(decimalNumber(options.abstractNumId)));
      if (options.overrideLevels && options.overrideLevels.length) for (const level of options.overrideLevels) this.root.push(new LevelOverride(level.num, level.start));
    }
  };
  var LevelOverrideAttributes = class extends XmlAttributeComponent {
    constructor(..._args2) {
      super(..._args2);
      _defineProperty(this, "xmlKeys", { ilvl: "w:ilvl" });
    }
  };
  var LevelOverride = class extends XmlComponent {
    /**
    * Creates a new level override.
    *
    * @param levelNum - The level number to override (0-8)
    * @param start - Optional starting number for the level
    */
    constructor(levelNum, start) {
      super("w:lvlOverride");
      this.root.push(new LevelOverrideAttributes({ ilvl: levelNum }));
      if (start !== void 0) this.root.push(new StartOverride(start));
    }
  };
  var StartOverrideAttributes = class extends XmlAttributeComponent {
    constructor(..._args3) {
      super(..._args3);
      _defineProperty(this, "xmlKeys", { val: "w:val" });
    }
  };
  var StartOverride = class extends XmlComponent {
    /**
    * Creates a new start override.
    *
    * @param start - The starting number
    */
    constructor(start) {
      super("w:startOverride");
      this.root.push(new StartOverrideAttributes({ val: start }));
    }
  };
  var Numbering = class extends XmlComponent {
    /**
    * Creates a new numbering definition collection.
    *
    * Initializes the numbering with a default bullet list configuration and
    * any custom numbering configurations provided in the options.
    *
    * @param options - Configuration options for numbering definitions
    */
    constructor(options) {
      super("w:numbering");
      _defineProperty(this, "abstractNumberingMap", /* @__PURE__ */ new Map());
      _defineProperty(this, "concreteNumberingMap", /* @__PURE__ */ new Map());
      _defineProperty(this, "referenceConfigMap", /* @__PURE__ */ new Map());
      _defineProperty(this, "abstractNumUniqueNumericId", abstractNumUniqueNumericIdGen());
      _defineProperty(this, "concreteNumUniqueNumericId", concreteNumUniqueNumericIdGen());
      this.root.push(new DocumentAttributes([
        "wpc",
        "mc",
        "o",
        "r",
        "m",
        "v",
        "wp14",
        "wp",
        "w10",
        "w",
        "w14",
        "w15",
        "wpg",
        "wpi",
        "wne",
        "wps"
      ], "w14 w15 wp14"));
      const abstractNumbering = new AbstractNumbering(this.abstractNumUniqueNumericId(), [
        {
          level: 0,
          format: LevelFormat.BULLET,
          text: "\u25CF",
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: {
            left: convertInchesToTwip(0.5),
            hanging: convertInchesToTwip(0.25)
          } } }
        },
        {
          level: 1,
          format: LevelFormat.BULLET,
          text: "\u25CB",
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: {
            left: convertInchesToTwip(1),
            hanging: convertInchesToTwip(0.25)
          } } }
        },
        {
          level: 2,
          format: LevelFormat.BULLET,
          text: "\u25A0",
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: {
            left: 2160,
            hanging: convertInchesToTwip(0.25)
          } } }
        },
        {
          level: 3,
          format: LevelFormat.BULLET,
          text: "\u25CF",
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: {
            left: 2880,
            hanging: convertInchesToTwip(0.25)
          } } }
        },
        {
          level: 4,
          format: LevelFormat.BULLET,
          text: "\u25CB",
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: {
            left: 3600,
            hanging: convertInchesToTwip(0.25)
          } } }
        },
        {
          level: 5,
          format: LevelFormat.BULLET,
          text: "\u25A0",
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: {
            left: 4320,
            hanging: convertInchesToTwip(0.25)
          } } }
        },
        {
          level: 6,
          format: LevelFormat.BULLET,
          text: "\u25CF",
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: {
            left: 5040,
            hanging: convertInchesToTwip(0.25)
          } } }
        },
        {
          level: 7,
          format: LevelFormat.BULLET,
          text: "\u25CF",
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: {
            left: 5760,
            hanging: convertInchesToTwip(0.25)
          } } }
        },
        {
          level: 8,
          format: LevelFormat.BULLET,
          text: "\u25CF",
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: {
            left: 6480,
            hanging: convertInchesToTwip(0.25)
          } } }
        }
      ]);
      this.concreteNumberingMap.set("default-bullet-numbering", new ConcreteNumbering({
        numId: 1,
        abstractNumId: abstractNumbering.id,
        reference: "default-bullet-numbering",
        instance: 0,
        overrideLevels: [{
          num: 0,
          start: 1
        }]
      }));
      this.abstractNumberingMap.set("default-bullet-numbering", abstractNumbering);
      for (const con of options.config) {
        this.abstractNumberingMap.set(con.reference, new AbstractNumbering(this.abstractNumUniqueNumericId(), con.levels));
        this.referenceConfigMap.set(con.reference, con.levels);
      }
    }
    /**
    * Prepares the numbering definitions for XML serialization.
    *
    * Adds all abstract and concrete numbering definitions to the XML tree.
    *
    * @param context - The XML context
    * @returns The prepared XML object
    */
    prepForXml(context) {
      this.root.splice(1, this.root.length - 1, ...this.abstractNumberingMap.values(), ...this.concreteNumberingMap.values());
      return super.prepForXml(context);
    }
    /**
    * Creates a concrete numbering instance from an abstract numbering definition.
    *
    * This method creates a new concrete numbering instance that references an
    * abstract numbering definition. It's used internally when paragraphs reference
    * numbering configurations.
    *
    * @param reference - The reference name of the abstract numbering definition
    * @param instance - The instance number for this concrete numbering
    * @param definition - The list's definition, for a list a paragraph gives its own definition of. It is added with
    * its reference, unless the numbering already has a list with that reference, such as one of the document's
    * `numbering` option, which is kept
    * @param restartedListId - For a list a paragraph starts again with `restart`, the id of that restart. The list is
    * then that restart's own, not the `instance`'s
    */
    createConcreteNumberingInstance(reference, instance, definition, restartedListId) {
      var _this$referenceConfig;
      if (definition && !this.abstractNumberingMap.has(definition.reference)) {
        this.abstractNumberingMap.set(definition.reference, new AbstractNumbering(this.abstractNumUniqueNumericId(), definition.levels));
        this.referenceConfigMap.set(definition.reference, definition.levels);
      }
      const abstractNumbering = this.abstractNumberingMap.get(reference);
      if (!abstractNumbering) return;
      const fullReference = listKey(reference, instance, restartedListId);
      if (this.concreteNumberingMap.has(fullReference)) return;
      const referenceConfigLevels = (_this$referenceConfig = this.referenceConfigMap.get(reference)) !== null && _this$referenceConfig !== void 0 ? _this$referenceConfig : [{ level: 0 }];
      const concreteNumberingSettings = {
        numId: this.concreteNumUniqueNumericId(),
        abstractNumId: abstractNumbering.id,
        reference,
        instance,
        restartedListId,
        overrideLevels: referenceConfigLevels.map(({ level, start = 1 }) => ({
          num: level,
          start: decimalNumber(start)
        }))
      };
      this.concreteNumberingMap.set(fullReference, new ConcreteNumbering(concreteNumberingSettings));
    }
    /**
    * Gets all concrete numbering instances.
    *
    * @returns An array of all concrete numbering instances
    */
    get ConcreteNumbering() {
      return Array.from(this.concreteNumberingMap.values());
    }
    /**
    * Gets all reference configurations.
    *
    * @returns An array of all numbering reference configurations
    */
    get ReferenceConfig() {
      return Array.from(this.referenceConfigMap.values());
    }
  };
  var PackageParts = class {
    /**
    * @param contentTypes - Where each part's content type is added
    * @param existingPaths - The paths under word/ of the parts the package already has, such as a template's charts
    * and images, which new parts don't take
    */
    constructor(contentTypes, existingPaths = /* @__PURE__ */ new Set()) {
      _defineProperty(this, "contentTypes", void 0);
      _defineProperty(this, "paths", /* @__PURE__ */ new Map());
      _defineProperty(this, "taken", void 0);
      _defineProperty(this, "folders", /* @__PURE__ */ new WeakMap());
      this.contentTypes = contentTypes;
      this.taken = new Set(existingPaths);
    }
    /**
    * Adds a part, and its content type, once.
    *
    * @returns The part's path under word/, such as "charts/chart1.xml"
    */
    add(part) {
      const added = this.paths.get(part);
      if (added !== void 0) return added;
      const { folder, name, extension, contentType } = part.options;
      const path = this.takePath(folder, name, extension);
      this.paths.set(part, path);
      this.contentTypes.addOverride(contentType, `/word/${path}`);
      return path;
    }
    /**
    * Takes the lowest-numbered path in a folder that nothing has yet, so that nothing else is written there: the
    * package's own parts, the parts added, and the document's images, which `Media` names with this, as Word names
    * them: media/image1.png, media/image2.png and so on.
    *
    * @param folder - The folder under word/, such as "media"
    * @param name - The start of the file name, such as "image"
    * @param extension - The file name's extension, such as "png"
    * @returns The path under word/, such as "media/image1.png"
    */
    takePath(folder, name, extension) {
      let index = 1;
      while (this.taken.has(`${folder}/${name}${index}.${extension}`)) index++;
      const path = `${folder}/${name}${index}.${extension}`;
      this.taken.add(path);
      return path;
    }
    /**
    * Each part added, with its path under word/, in the order they were added.
    *
    * A part related as an OLE object is listed too, though the parts are typed as they were before a part could be:
    * `File`, whose type is public, has these parts, and the compiler only writes their content.
    */
    get Array() {
      return [...this.paths].map(([part, path]) => ({
        part,
        path
      }));
    }
    /**
    * Creates the relationships of a part whose XML is being written, so the parts its XML refers to are found from its
    * folder.
    *
    * @param path - The part's path under word/
    */
    createRelationships(path) {
      const relationships = new Relationships();
      this.folders.set(relationships, path.slice(0, path.indexOf("/")));
      return relationships;
    }
    /**
    * The target of a relationship to a part, relative to the part the relationships are from. The document, headers,
    * footers, footnotes, endnotes and comments are all in word/.
    *
    * @param path - The part's path under word/
    */
    getTarget(relationships, path) {
      const from = this.folders.get(relationships);
      if (from === void 0) return path;
      return path.startsWith(`${from}/`) ? path.slice(from.length + 1) : `../${path}`;
    }
  };
  var createCompatibilitySetting = (version) => new BuilderElement({
    name: "w:compatSetting",
    attributes: {
      version: {
        key: "w:val",
        value: version
      },
      name: {
        key: "w:name",
        value: "compatibilityMode"
      },
      uri: {
        key: "w:uri",
        value: "http://schemas.microsoft.com/office/word"
      }
    }
  });
  var Compatibility = class extends XmlComponent {
    constructor(options) {
      super("w:compat");
      if (options.useSingleBorderforContiguousCells) this.root.push(new OnOffElement("w:useSingleBorderforContiguousCells", options.useSingleBorderforContiguousCells));
      if (options.wordPerfectJustification) this.root.push(new OnOffElement("w:wpJustification", options.wordPerfectJustification));
      if (options.noTabStopForHangingIndent) this.root.push(new OnOffElement("w:noTabHangInd", options.noTabStopForHangingIndent));
      if (options.noLeading) this.root.push(new OnOffElement("w:noLeading", options.noLeading));
      if (options.spaceForUnderline) this.root.push(new OnOffElement("w:spaceForUL", options.spaceForUnderline));
      if (options.noColumnBalance) this.root.push(new OnOffElement("w:noColumnBalance", options.noColumnBalance));
      if (options.balanceSingleByteDoubleByteWidth) this.root.push(new OnOffElement("w:balanceSingleByteDoubleByteWidth", options.balanceSingleByteDoubleByteWidth));
      if (options.noExtraLineSpacing) this.root.push(new OnOffElement("w:noExtraLineSpacing", options.noExtraLineSpacing));
      if (options.doNotLeaveBackslashAlone) this.root.push(new OnOffElement("w:doNotLeaveBackslashAlone", options.doNotLeaveBackslashAlone));
      if (options.underlineTrailingSpaces) this.root.push(new OnOffElement("w:ulTrailSpace", options.underlineTrailingSpaces));
      if (options.doNotExpandShiftReturn) this.root.push(new OnOffElement("w:doNotExpandShiftReturn", options.doNotExpandShiftReturn));
      if (options.spacingInWholePoints) this.root.push(new OnOffElement("w:spacingInWholePoints", options.spacingInWholePoints));
      if (options.lineWrapLikeWord6) this.root.push(new OnOffElement("w:lineWrapLikeWord6", options.lineWrapLikeWord6));
      if (options.printBodyTextBeforeHeader) this.root.push(new OnOffElement("w:printBodyTextBeforeHeader", options.printBodyTextBeforeHeader));
      if (options.printColorsBlack) this.root.push(new OnOffElement("w:printColBlack", options.printColorsBlack));
      if (options.spaceWidth) this.root.push(new OnOffElement("w:wpSpaceWidth", options.spaceWidth));
      if (options.showBreaksInFrames) this.root.push(new OnOffElement("w:showBreaksInFrames", options.showBreaksInFrames));
      if (options.subFontBySize) this.root.push(new OnOffElement("w:subFontBySize", options.subFontBySize));
      if (options.suppressBottomSpacing) this.root.push(new OnOffElement("w:suppressBottomSpacing", options.suppressBottomSpacing));
      if (options.suppressTopSpacing) this.root.push(new OnOffElement("w:suppressTopSpacing", options.suppressTopSpacing));
      if (options.suppressSpacingAtTopOfPage) this.root.push(new OnOffElement("w:suppressSpacingAtTopOfPage", options.suppressSpacingAtTopOfPage));
      if (options.suppressTopSpacingWP) this.root.push(new OnOffElement("w:suppressTopSpacingWP", options.suppressTopSpacingWP));
      if (options.suppressSpBfAfterPgBrk) this.root.push(new OnOffElement("w:suppressSpBfAfterPgBrk", options.suppressSpBfAfterPgBrk));
      if (options.swapBordersFacingPages) this.root.push(new OnOffElement("w:swapBordersFacingPages", options.swapBordersFacingPages));
      if (options.convertMailMergeEsc) this.root.push(new OnOffElement("w:convMailMergeEsc", options.convertMailMergeEsc));
      if (options.truncateFontHeightsLikeWP6) this.root.push(new OnOffElement("w:truncateFontHeightsLikeWP6", options.truncateFontHeightsLikeWP6));
      if (options.macWordSmallCaps) this.root.push(new OnOffElement("w:mwSmallCaps", options.macWordSmallCaps));
      if (options.usePrinterMetrics) this.root.push(new OnOffElement("w:usePrinterMetrics", options.usePrinterMetrics));
      if (options.doNotSuppressParagraphBorders) this.root.push(new OnOffElement("w:doNotSuppressParagraphBorders", options.doNotSuppressParagraphBorders));
      if (options.wrapTrailSpaces) this.root.push(new OnOffElement("w:wrapTrailSpaces", options.wrapTrailSpaces));
      if (options.footnoteLayoutLikeWW8) this.root.push(new OnOffElement("w:footnoteLayoutLikeWW8", options.footnoteLayoutLikeWW8));
      if (options.shapeLayoutLikeWW8) this.root.push(new OnOffElement("w:shapeLayoutLikeWW8", options.shapeLayoutLikeWW8));
      if (options.alignTablesRowByRow) this.root.push(new OnOffElement("w:alignTablesRowByRow", options.alignTablesRowByRow));
      if (options.forgetLastTabAlignment) this.root.push(new OnOffElement("w:forgetLastTabAlignment", options.forgetLastTabAlignment));
      if (options.adjustLineHeightInTable) this.root.push(new OnOffElement("w:adjustLineHeightInTable", options.adjustLineHeightInTable));
      if (options.autoSpaceLikeWord95) this.root.push(new OnOffElement("w:autoSpaceLikeWord95", options.autoSpaceLikeWord95));
      if (options.noSpaceRaiseLower) this.root.push(new OnOffElement("w:noSpaceRaiseLower", options.noSpaceRaiseLower));
      if (options.doNotUseHTMLParagraphAutoSpacing) this.root.push(new OnOffElement("w:doNotUseHTMLParagraphAutoSpacing", options.doNotUseHTMLParagraphAutoSpacing));
      if (options.layoutRawTableWidth) this.root.push(new OnOffElement("w:layoutRawTableWidth", options.layoutRawTableWidth));
      if (options.layoutTableRowsApart) this.root.push(new OnOffElement("w:layoutTableRowsApart", options.layoutTableRowsApart));
      if (options.useWord97LineBreakRules) this.root.push(new OnOffElement("w:useWord97LineBreakRules", options.useWord97LineBreakRules));
      if (options.doNotBreakWrappedTables) this.root.push(new OnOffElement("w:doNotBreakWrappedTables", options.doNotBreakWrappedTables));
      if (options.doNotSnapToGridInCell) this.root.push(new OnOffElement("w:doNotSnapToGridInCell", options.doNotSnapToGridInCell));
      if (options.selectFieldWithFirstOrLastCharacter) this.root.push(new OnOffElement("w:selectFldWithFirstOrLastChar", options.selectFieldWithFirstOrLastCharacter));
      if (options.applyBreakingRules) this.root.push(new OnOffElement("w:applyBreakingRules", options.applyBreakingRules));
      if (options.doNotWrapTextWithPunctuation) this.root.push(new OnOffElement("w:doNotWrapTextWithPunct", options.doNotWrapTextWithPunctuation));
      if (options.doNotUseEastAsianBreakRules) this.root.push(new OnOffElement("w:doNotUseEastAsianBreakRules", options.doNotUseEastAsianBreakRules));
      if (options.useWord2002TableStyleRules) this.root.push(new OnOffElement("w:useWord2002TableStyleRules", options.useWord2002TableStyleRules));
      if (options.growAutofit) this.root.push(new OnOffElement("w:growAutofit", options.growAutofit));
      if (options.useFELayout) this.root.push(new OnOffElement("w:useFELayout", options.useFELayout));
      if (options.useNormalStyleForList) this.root.push(new OnOffElement("w:useNormalStyleForList", options.useNormalStyleForList));
      if (options.doNotUseIndentAsNumberingTabStop) this.root.push(new OnOffElement("w:doNotUseIndentAsNumberingTabStop", options.doNotUseIndentAsNumberingTabStop));
      if (options.useAlternateEastAsianLineBreakRules) this.root.push(new OnOffElement("w:useAltKinsokuLineBreakRules", options.useAlternateEastAsianLineBreakRules));
      if (options.allowSpaceOfSameStyleInTable) this.root.push(new OnOffElement("w:allowSpaceOfSameStyleInTable", options.allowSpaceOfSameStyleInTable));
      if (options.doNotSuppressIndentation) this.root.push(new OnOffElement("w:doNotSuppressIndentation", options.doNotSuppressIndentation));
      if (options.doNotAutofitConstrainedTables) this.root.push(new OnOffElement("w:doNotAutofitConstrainedTables", options.doNotAutofitConstrainedTables));
      if (options.autofitToFirstFixedWidthCell) this.root.push(new OnOffElement("w:autofitToFirstFixedWidthCell", options.autofitToFirstFixedWidthCell));
      if (options.underlineTabInNumberingList) this.root.push(new OnOffElement("w:underlineTabInNumList", options.underlineTabInNumberingList));
      if (options.displayHangulFixedWidth) this.root.push(new OnOffElement("w:displayHangulFixedWidth", options.displayHangulFixedWidth));
      if (options.splitPgBreakAndParaMark) this.root.push(new OnOffElement("w:splitPgBreakAndParaMark", options.splitPgBreakAndParaMark));
      if (options.doNotVerticallyAlignCellWithSp) this.root.push(new OnOffElement("w:doNotVertAlignCellWithSp", options.doNotVerticallyAlignCellWithSp));
      if (options.doNotBreakConstrainedForcedTable) this.root.push(new OnOffElement("w:doNotBreakConstrainedForcedTable", options.doNotBreakConstrainedForcedTable));
      if (options.ignoreVerticalAlignmentInTextboxes) this.root.push(new OnOffElement("w:doNotVertAlignInTxbx", options.ignoreVerticalAlignmentInTextboxes));
      if (options.useAnsiKerningPairs) this.root.push(new OnOffElement("w:useAnsiKerningPairs", options.useAnsiKerningPairs));
      if (options.cachedColumnBalance) this.root.push(new OnOffElement("w:cachedColBalance", options.cachedColumnBalance));
      if (options.version) this.root.push(createCompatibilitySetting(options.version));
    }
  };
  var PROTECTION_PASSWORD_SPIN_COUNT = 1e5;
  var MAX_PASSWORD_LENGTH = 15;
  var INITIAL_CODES = [
    57840,
    7439,
    52380,
    33984,
    4364,
    3600,
    61902,
    12606,
    6258,
    57657,
    54287,
    34041,
    10252,
    43370,
    20163
  ];
  var ENCRYPTION_MATRIX = [
    [
      44796,
      19929,
      39858,
      10053,
      20106,
      40212,
      10761
    ],
    [
      31585,
      63170,
      64933,
      60267,
      50935,
      40399,
      11199
    ],
    [
      17763,
      35526,
      1453,
      2906,
      5812,
      11624,
      23248
    ],
    [
      885,
      1770,
      3540,
      7080,
      14160,
      28320,
      56640
    ],
    [
      55369,
      41139,
      20807,
      41614,
      21821,
      43642,
      17621
    ],
    [
      28485,
      56970,
      44341,
      19019,
      38038,
      14605,
      29210
    ],
    [
      60195,
      50791,
      40175,
      10751,
      21502,
      43004,
      24537
    ],
    [
      18387,
      36774,
      3949,
      7898,
      15796,
      31592,
      63184
    ],
    [
      47201,
      24803,
      49606,
      37805,
      14203,
      28406,
      56812
    ],
    [
      17824,
      35648,
      1697,
      3394,
      6788,
      13576,
      27152
    ],
    [
      43601,
      17539,
      35078,
      557,
      1114,
      2228,
      4456
    ],
    [
      30388,
      60776,
      51953,
      34243,
      7079,
      14158,
      28316
    ],
    [
      14128,
      28256,
      56512,
      43425,
      17251,
      34502,
      7597
    ],
    [
      13105,
      26210,
      52420,
      35241,
      883,
      1766,
      3532
    ],
    [
      4129,
      8258,
      16516,
      33032,
      4657,
      9314,
      18628
    ]
  ];
  var rotateLeft15 = (value) => value >> 14 & 1 | value << 1 & 32767;
  var legacyPasswordKey = (password) => {
    const bytes = password.slice(0, MAX_PASSWORD_LENGTH).split("").map((character) => {
      const code = character.charCodeAt(0);
      return (code & 255) !== 0 ? code & 255 : code >> 8 & 255;
    });
    const highOrderWord = bytes.reduce((word, byte, index) => ENCRYPTION_MATRIX[MAX_PASSWORD_LENGTH - bytes.length + index].reduce((current, code, bit) => byte >> bit & 1 ? current ^ code : current, word), INITIAL_CODES[bytes.length - 1]);
    const lowOrderWord = (rotateLeft15(bytes.reduceRight((word, byte) => rotateLeft15(word) ^ byte, 0)) ^ bytes.length ^ 52811) & 65535;
    return [
      lowOrderWord & 255,
      lowOrderWord >> 8,
      highOrderWord & 255,
      highOrderWord >> 8
    ].map((byte) => byte.toString(16).toUpperCase().padStart(2, "0")).join("");
  };
  var hashProtectionPassword = (password, salt, spinCount) => {
    const key = [...legacyPasswordKey(password)].flatMap((character) => [character.charCodeAt(0), 0]);
    let digest = sha256(Uint8Array.from([...salt, ...key]));
    const block = new Uint8Array(digest.length + 4);
    const view = new DataView(block.buffer);
    for (let iteration = 0; iteration < spinCount; iteration++) {
      block.set(digest);
      view.setUint32(digest.length, iteration, true);
      digest = sha256(block);
    }
    return Array.from(digest);
  };
  var randomSalt = (length) => {
    var _globalThis$crypto;
    const bytes = new Uint8Array(length);
    if (typeof ((_globalThis$crypto = globalThis.crypto) === null || _globalThis$crypto === void 0 ? void 0 : _globalThis$crypto.getRandomValues) === "function") {
      globalThis.crypto.getRandomValues(bytes);
      return [...bytes];
    }
    return [...bytes].map(() => Math.floor(Math.random() * 256));
  };
  var DocumentProtectionAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        edit: "w:edit",
        enforcement: "w:enforcement",
        cryptProviderType: "w:cryptProviderType",
        cryptAlgorithmClass: "w:cryptAlgorithmClass",
        cryptAlgorithmType: "w:cryptAlgorithmType",
        cryptAlgorithmSid: "w:cryptAlgorithmSid",
        cryptSpinCount: "w:cryptSpinCount",
        hash: "w:hash",
        salt: "w:salt"
      });
    }
  };
  var toBase64 = (bytes) => btoa(String.fromCharCode(...bytes));
  var DocumentProtection = class extends XmlComponent {
    constructor({ type, password }) {
      super("w:documentProtection");
      if (password === void 0 || password === "") {
        this.root.push(new DocumentProtectionAttributes({
          edit: type,
          enforcement: true
        }));
        return;
      }
      const salt = randomSalt(16);
      this.root.push(new DocumentProtectionAttributes({
        edit: type,
        enforcement: true,
        cryptProviderType: "rsaAES",
        cryptAlgorithmClass: "hash",
        cryptAlgorithmType: "typeAny",
        cryptAlgorithmSid: 12,
        cryptSpinCount: PROTECTION_PASSWORD_SPIN_COUNT,
        hash: toBase64(hashProtectionPassword(password, salt, PROTECTION_PASSWORD_SPIN_COUNT)),
        salt: toBase64(salt)
      }));
    }
  };
  var SettingsAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        wpc: "xmlns:wpc",
        mc: "xmlns:mc",
        o: "xmlns:o",
        r: "xmlns:r",
        m: "xmlns:m",
        v: "xmlns:v",
        wp14: "xmlns:wp14",
        wp: "xmlns:wp",
        w10: "xmlns:w10",
        w: "xmlns:w",
        w14: "xmlns:w14",
        w15: "xmlns:w15",
        wpg: "xmlns:wpg",
        wpi: "xmlns:wpi",
        wne: "xmlns:wne",
        wps: "xmlns:wps",
        Ignorable: "mc:Ignorable"
      });
    }
  };
  var Settings = class extends XmlComponent {
    constructor(options) {
      var _options$defaultTabSt, _options$hyphenation, _options$hyphenation2, _options$hyphenation3, _options$hyphenation4, _options$compatibilit, _ref, _options$compatibilit2, _options$compatibilit3;
      super("w:settings");
      this.root.push(new SettingsAttributes({
        wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
        mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
        o: "urn:schemas-microsoft-com:office:office",
        r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
        m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
        v: "urn:schemas-microsoft-com:vml",
        wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
        wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
        w10: "urn:schemas-microsoft-com:office:word",
        w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
        w14: "http://schemas.microsoft.com/office/word/2010/wordml",
        w15: "http://schemas.microsoft.com/office/word/2012/wordml",
        wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
        wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
        wne: "http://schemas.microsoft.com/office/word/2006/wordml",
        wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
        Ignorable: "w14 w15 wp14"
      }));
      this.root.push(new OnOffElement("w:displayBackgroundShape", true));
      if (options.embedFonts !== void 0) this.root.push(new OnOffElement("w:embedTrueTypeFonts", options.embedFonts));
      if (options.trackRevisions !== void 0) this.root.push(new OnOffElement("w:trackRevisions", options.trackRevisions));
      if (options.protection !== void 0) this.root.push(new DocumentProtection(options.protection));
      this.root.push(new NumberValueElement("w:defaultTabStop", (_options$defaultTabSt = options.defaultTabStop) !== null && _options$defaultTabSt !== void 0 ? _options$defaultTabSt : 720));
      if (((_options$hyphenation = options.hyphenation) === null || _options$hyphenation === void 0 ? void 0 : _options$hyphenation.autoHyphenation) !== void 0) this.root.push(new OnOffElement("w:autoHyphenation", options.hyphenation.autoHyphenation));
      if (((_options$hyphenation2 = options.hyphenation) === null || _options$hyphenation2 === void 0 ? void 0 : _options$hyphenation2.consecutiveHyphenLimit) !== void 0) this.root.push(new NumberValueElement("w:consecutiveHyphenLimit", options.hyphenation.consecutiveHyphenLimit));
      if (((_options$hyphenation3 = options.hyphenation) === null || _options$hyphenation3 === void 0 ? void 0 : _options$hyphenation3.hyphenationZone) !== void 0) this.root.push(new NumberValueElement("w:hyphenationZone", options.hyphenation.hyphenationZone));
      if (((_options$hyphenation4 = options.hyphenation) === null || _options$hyphenation4 === void 0 ? void 0 : _options$hyphenation4.doNotHyphenateCaps) !== void 0) this.root.push(new OnOffElement("w:doNotHyphenateCaps", options.hyphenation.doNotHyphenateCaps));
      if (options.evenAndOddHeaders !== void 0) this.root.push(new OnOffElement("w:evenAndOddHeaders", options.evenAndOddHeaders));
      if (options.updateFields !== void 0) this.root.push(new OnOffElement("w:updateFields", options.updateFields));
      this.root.push(new Compatibility(_objectSpread2(_objectSpread2({}, (_options$compatibilit = options.compatibility) !== null && _options$compatibilit !== void 0 ? _options$compatibilit : {}), {}, { version: (_ref = (_options$compatibilit2 = (_options$compatibilit3 = options.compatibility) === null || _options$compatibilit3 === void 0 ? void 0 : _options$compatibilit3.version) !== null && _options$compatibilit2 !== void 0 ? _options$compatibilit2 : options.compatibilityModeVersion) !== null && _ref !== void 0 ? _ref : 15 })));
    }
  };
  var ComponentAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", { val: "w:val" });
    }
  };
  var Name = class extends XmlComponent {
    constructor(value) {
      super("w:name");
      this.root.push(new ComponentAttributes({ val: value }));
    }
  };
  var UiPriority = class extends XmlComponent {
    constructor(value) {
      super("w:uiPriority");
      this.root.push(new ComponentAttributes({ val: decimalNumber(value) }));
    }
  };
  var StyleAttributes = class extends XmlAttributeComponent {
    constructor(..._args) {
      super(..._args);
      _defineProperty(this, "xmlKeys", {
        type: "w:type",
        styleId: "w:styleId",
        default: "w:default",
        customStyle: "w:customStyle"
      });
    }
  };
  var Style = class extends XmlComponent {
    constructor(attributes, options) {
      super("w:style");
      this.root.push(new StyleAttributes(attributes));
      if (options.name) this.root.push(new Name(options.name));
      if (options.basedOn && options.basedOn !== attributes.styleId) this.root.push(new StringValueElement("w:basedOn", options.basedOn));
      if (options.next) this.root.push(new StringValueElement("w:next", options.next));
      if (options.link) this.root.push(new StringValueElement("w:link", options.link));
      if (options.uiPriority !== void 0) this.root.push(new UiPriority(options.uiPriority));
      if (options.semiHidden !== void 0) this.root.push(new OnOffElement("w:semiHidden", options.semiHidden));
      if (options.unhideWhenUsed !== void 0) this.root.push(new OnOffElement("w:unhideWhenUsed", options.unhideWhenUsed));
      if (options.quickFormat !== void 0) this.root.push(new OnOffElement("w:qFormat", options.quickFormat));
    }
  };
  var StyleForParagraph = class extends Style {
    constructor(options) {
      super({
        type: "paragraph",
        styleId: options.id
      }, options);
      _defineProperty(this, "paragraphProperties", void 0);
      _defineProperty(this, "runProperties", void 0);
      this.paragraphProperties = new ParagraphProperties(options.paragraph, {
        implicitListParagraphStyle: false,
        inListOrder: false
      });
      this.runProperties = new RunProperties(options.run);
      this.root.push(this.paragraphProperties);
      this.root.push(this.runProperties);
    }
  };
  var StyleForCharacter = class extends Style {
    constructor(options) {
      super({
        type: "character",
        styleId: options.id
      }, _objectSpread2({
        uiPriority: 99,
        unhideWhenUsed: true
      }, options));
      _defineProperty(this, "runProperties", void 0);
      this.runProperties = new RunProperties(options.run);
      this.root.push(this.runProperties);
    }
  };
  var HeadingStyle = class extends StyleForParagraph {
    constructor(options) {
      super(_objectSpread2({
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true
      }, options));
    }
  };
  var TitleStyle = class extends HeadingStyle {
    constructor(options) {
      super(_objectSpread2({
        id: "Title",
        name: "Title"
      }, options));
    }
  };
  var Heading1Style = class extends HeadingStyle {
    constructor(options) {
      super(_objectSpread2({
        id: "Heading1",
        name: "Heading 1"
      }, options));
    }
  };
  var Heading2Style = class extends HeadingStyle {
    constructor(options) {
      super(_objectSpread2({
        id: "Heading2",
        name: "Heading 2"
      }, options));
    }
  };
  var Heading3Style = class extends HeadingStyle {
    constructor(options) {
      super(_objectSpread2({
        id: "Heading3",
        name: "Heading 3"
      }, options));
    }
  };
  var Heading4Style = class extends HeadingStyle {
    constructor(options) {
      super(_objectSpread2({
        id: "Heading4",
        name: "Heading 4"
      }, options));
    }
  };
  var Heading5Style = class extends HeadingStyle {
    constructor(options) {
      super(_objectSpread2({
        id: "Heading5",
        name: "Heading 5"
      }, options));
    }
  };
  var Heading6Style = class extends HeadingStyle {
    constructor(options) {
      super(_objectSpread2({
        id: "Heading6",
        name: "Heading 6"
      }, options));
    }
  };
  var StrongStyle = class extends HeadingStyle {
    constructor(options) {
      super(_objectSpread2({
        id: "Strong",
        name: "Strong"
      }, options));
    }
  };
  var ListParagraph = class extends StyleForParagraph {
    constructor(options) {
      super(_objectSpread2({
        id: "ListParagraph",
        name: "List Paragraph",
        basedOn: "Normal",
        quickFormat: true
      }, options));
    }
  };
  var CaptionStyle = class extends StyleForParagraph {
    constructor(options) {
      super(_objectSpread2({
        id: "Caption",
        name: "caption",
        basedOn: "Normal",
        next: "Normal",
        uiPriority: 35,
        semiHidden: true,
        unhideWhenUsed: true,
        quickFormat: true,
        paragraph: { spacing: { after: 200 } },
        run: {
          italics: true,
          color: { theme: "dark2" },
          size: 18
        }
      }, options));
    }
  };
  var BibliographyStyle = class extends StyleForParagraph {
    constructor(options) {
      super(_objectSpread2({
        id: "Bibliography",
        name: "Bibliography",
        basedOn: "Normal",
        next: "Normal",
        uiPriority: 37,
        unhideWhenUsed: true
      }, options));
    }
  };
  var tableOfContentsStyles = /* @__PURE__ */ new WeakSet();
  var isDefaultTableOfContentsStyle = (style) => tableOfContentsStyles.has(style);
  var TableOfContentsStyle = class extends StyleForParagraph {
    /**
    * @param level - The level of the entries, 1 to 9
    * @param levelIndent - How much more each level is indented than the level above, in twips
    */
    constructor(level, levelIndent) {
      super({
        id: `TOC${level}`,
        name: `toc ${level}`,
        basedOn: "Normal",
        next: "Normal",
        uiPriority: 39,
        semiHidden: true,
        unhideWhenUsed: true,
        paragraph: _objectSpread2({ spacing: { after: 100 } }, level > 1 ? { indent: { left: (level - 1) * levelIndent } } : {})
      });
    }
    prepForXml(context) {
      const xml = super.prepForXml(context);
      tableOfContentsStyles.add(xml);
      return xml;
    }
  };
  var FootnoteText = class extends StyleForParagraph {
    constructor(options) {
      super(_objectSpread2({
        id: "FootnoteText",
        name: "footnote text",
        link: "FootnoteTextChar",
        basedOn: "Normal",
        uiPriority: 99,
        semiHidden: true,
        unhideWhenUsed: true,
        paragraph: { spacing: {
          after: 0,
          line: 240,
          lineRule: LineRuleType.AUTO
        } },
        run: { size: 20 }
      }, options));
    }
  };
  var FootnoteReferenceStyle = class extends StyleForCharacter {
    constructor(options) {
      super(_objectSpread2({
        id: "FootnoteReference",
        name: "footnote reference",
        basedOn: "DefaultParagraphFont",
        semiHidden: true,
        run: { superScript: true }
      }, options));
    }
  };
  var FootnoteTextChar = class extends StyleForCharacter {
    constructor(options) {
      super(_objectSpread2({
        id: "FootnoteTextChar",
        name: "Footnote Text Char",
        basedOn: "DefaultParagraphFont",
        link: "FootnoteText",
        semiHidden: true,
        run: { size: 20 }
      }, options));
    }
  };
  var EndnoteText = class extends StyleForParagraph {
    constructor(options) {
      super(_objectSpread2({
        id: "EndnoteText",
        name: "endnote text",
        link: "EndnoteTextChar",
        basedOn: "Normal",
        uiPriority: 99,
        semiHidden: true,
        unhideWhenUsed: true,
        paragraph: { spacing: {
          after: 0,
          line: 240,
          lineRule: LineRuleType.AUTO
        } },
        run: { size: 20 }
      }, options));
    }
  };
  var EndnoteReferenceStyle = class extends StyleForCharacter {
    constructor(options) {
      super(_objectSpread2({
        id: "EndnoteReference",
        name: "endnote reference",
        basedOn: "DefaultParagraphFont",
        semiHidden: true,
        run: { superScript: true }
      }, options));
    }
  };
  var EndnoteTextChar = class extends StyleForCharacter {
    constructor(options) {
      super(_objectSpread2({
        id: "EndnoteTextChar",
        name: "Endnote Text Char",
        basedOn: "DefaultParagraphFont",
        link: "EndnoteText",
        semiHidden: true,
        run: { size: 20 }
      }, options));
    }
  };
  var HyperlinkStyle = class extends StyleForCharacter {
    constructor(options) {
      super(_objectSpread2({
        id: "Hyperlink",
        name: "Hyperlink",
        basedOn: "DefaultParagraphFont",
        run: {
          color: "0563C1",
          underline: { type: UnderlineType.SINGLE }
        }
      }, options));
    }
  };
  var LineNumberStyle = class extends StyleForCharacter {
    constructor(options) {
      super(_objectSpread2({
        id: "LineNumber",
        name: "line number",
        basedOn: "DefaultParagraphFont",
        semiHidden: true
      }, options));
    }
  };
  var NormalTableStyle = class extends Style {
    constructor() {
      super({
        type: "table",
        styleId: "TableNormal",
        default: true
      }, {
        name: "Normal Table",
        uiPriority: 99,
        semiHidden: true,
        unhideWhenUsed: true
      });
      this.root.push(new TableProperties({
        indent: {
          size: 0,
          type: WidthType.DXA
        },
        cellMargin: {
          top: 0,
          left: 108,
          bottom: 0,
          right: 108
        }
      }));
    }
  };
  var nameOf$1 = (child2) => typeof child2 === "object" ? Object.keys(child2)[0] : void 0;
  var attributesOf = (style) => {
    var _flat$find;
    return (_flat$find = [style["w:style"]].flat().find((part) => part._attr)) === null || _flat$find === void 0 ? void 0 : _flat$find._attr;
  };
  var styleIdOf = (style) => {
    var _attributesOf;
    return (_attributesOf = attributesOf(style)) === null || _attributesOf === void 0 ? void 0 : _attributesOf["w:styleId"];
  };
  var styleNameOf = (style) => {
    var _flat$find2;
    const name = (_flat$find2 = [style["w:style"]].flat().find((part) => nameOf$1(part) === "w:name")) === null || _flat$find2 === void 0 || (_flat$find2 = _flat$find2["w:name"]) === null || _flat$find2 === void 0 || (_flat$find2 = _flat$find2._attr) === null || _flat$find2 === void 0 ? void 0 : _flat$find2["w:val"];
    return name === void 0 ? void 0 : String(name).toLowerCase();
  };
  var isParagraphStyle = (child2) => {
    var _attributesOf$wType, _attributesOf2;
    return nameOf$1(child2) === "w:style" && ((_attributesOf$wType = (_attributesOf2 = attributesOf(child2)) === null || _attributesOf2 === void 0 ? void 0 : _attributesOf2["w:type"]) !== null && _attributesOf$wType !== void 0 ? _attributesOf$wType : "paragraph") === "paragraph";
  };
  var isDefaultParagraphStyle = (child2) => {
    const attributes = isParagraphStyle(child2) ? attributesOf(child2) : void 0;
    return (attributes === null || attributes === void 0 ? void 0 : attributes["w:default"]) !== void 0 && ![
      "0",
      "false",
      "off"
    ].includes(String(attributes["w:default"]));
  };
  var markedAsDefault = (style) => ({ "w:style": [style["w:style"]].flat().map((part) => part._attr ? { _attr: _objectSpread2(_objectSpread2({}, part._attr), {}, { "w:default": "1" }) } : part) });
  var Styles = class extends XmlComponent {
    constructor(options) {
      super("w:styles");
      if (options.initialStyles) this.root.push(options.initialStyles);
      if (options.importedStyles) for (const style of options.importedStyles) this.root.push(style);
      if (options.paragraphStyles) for (const style of options.paragraphStyles) this.root.push(new StyleForParagraph(style));
      if (options.characterStyles) for (const style of options.characterStyles) this.root.push(new StyleForCharacter(style));
    }
    /**
    * Writes the styles in the schema's order: the document defaults, the latent styles, then the styles. A style id
    * can only be used once, so a style replaces an earlier one with its id. That way external styles replace docx's
    * default styles, and paragraph and character styles replace the default and imported ones. docx's TOC 1 to TOC 9
    * styles are also replaced by a paragraph style with their name, such as a template's in another language, with an id
    * of its own. Of several document defaults, or several latent styles, the last is kept. Normal is marked as the
    * default paragraph style when no style is.
    */
    prepForXml(context) {
      const xml = super.prepForXml(context);
      const children = xml["w:styles"];
      if (!Array.isArray(children)) return xml;
      const named = (name) => children.filter((child2) => nameOf$1(child2) === name);
      const ids = children.map((child2) => nameOf$1(child2) === "w:style" ? styleIdOf(child2) : void 0);
      const unique = children.filter((child2, index) => ![
        "_attr",
        "w:docDefaults",
        "w:latentStyles"
      ].includes(nameOf$1(child2)) && (ids[index] === void 0 || ids.lastIndexOf(ids[index]) === index));
      const otherNames = new Set(unique.filter((child2) => isParagraphStyle(child2) && !isDefaultTableOfContentsStyle(child2)).map(styleNameOf));
      const kept = unique.filter((child2) => !isDefaultTableOfContentsStyle(child2) || !otherNames.has(styleNameOf(child2)));
      const styles = kept.some(isDefaultParagraphStyle) ? kept : kept.map((child2) => isParagraphStyle(child2) && styleIdOf(child2) === "Normal" ? markedAsDefault(child2) : child2);
      return { "w:styles": [
        ...named("_attr"),
        ...named("w:docDefaults").slice(-1),
        ...named("w:latentStyles").slice(-1),
        ...styles
      ] };
    }
  };
  var ParagraphPropertiesDefaults = class extends XmlComponent {
    constructor(options) {
      super("w:pPrDefault");
      this.root.push(new ParagraphProperties(options, {
        implicitListParagraphStyle: false,
        inListOrder: false
      }));
    }
  };
  var RunPropertiesDefaults = class extends XmlComponent {
    constructor(options) {
      super("w:rPrDefault");
      this.root.push(new RunProperties(options));
    }
  };
  var DocumentDefaults = class extends XmlComponent {
    constructor(options) {
      super("w:docDefaults");
      _defineProperty(this, "runPropertiesDefaults", void 0);
      _defineProperty(this, "paragraphPropertiesDefaults", void 0);
      this.runPropertiesDefaults = new RunPropertiesDefaults(options.run);
      this.paragraphPropertiesDefaults = new ParagraphPropertiesDefaults(options.paragraph);
      this.root.push(this.runPropertiesDefaults);
      this.root.push(this.paragraphPropertiesDefaults);
    }
  };
  var ExternalStylesFactory = class {
    /**
    * Creates new Styles based on the given XML data.
    *
    * Parses the styles XML and converts them to XmlComponent instances.
    *
    * Example content from styles.xml:
    * ```xml
    * <?xml version="1.0"?>
    * <w:styles xmlns:mc="some schema" ...>
    *   <w:style w:type="paragraph" w:styleId="Heading1">
    *     <w:name w:val="heading 1"/>
    *     ...
    *   </w:style>
    *   <w:style w:type="paragraph" w:styleId="Heading2">
    *     <w:name w:val="heading 2"/>
    *     ...
    *   </w:style>
    *   <w:docDefaults>...</w:docDefaults>
    * </w:styles>
    * ```
    *
    * @param xmlData - XML string containing styles data from styles.xml
    * @returns Styles object containing all parsed styles
    * @throws Error if styles element cannot be found in the XML
    */
    newInstance(xmlData) {
      const xmlObj = parseXml(xmlData);
      let stylesXmlElement;
      for (const xmlElm of xmlObj.elements || []) if (xmlElm.name === "w:styles") stylesXmlElement = xmlElm;
      if (stylesXmlElement === void 0) throw new Error("can not find styles element");
      const stylesElements = stylesXmlElement.elements || [];
      return {
        initialStyles: new ImportedRootElementAttributes(stylesXmlElement.attributes),
        importedStyles: stylesElements.map((childElm) => convertToXmlComponent(childElm))
      };
    }
  };
  var tableOfContentsLevelIndentOf = (options) => {
    var _options$document;
    const size = (_options$document = options.document) === null || _options$document === void 0 || (_options$document = _options$document.run) === null || _options$document === void 0 ? void 0 : _options$document.size;
    if (size === void 0) return 200;
    return Math.round(typeof size === "number" ? size * 10 : universalMeasureToTwips(size));
  };
  var createTableOfContentsStyles = (levelIndent) => ({
    tableOfContents1: new TableOfContentsStyle(1, levelIndent),
    tableOfContents2: new TableOfContentsStyle(2, levelIndent),
    tableOfContents3: new TableOfContentsStyle(3, levelIndent),
    tableOfContents4: new TableOfContentsStyle(4, levelIndent),
    tableOfContents5: new TableOfContentsStyle(5, levelIndent),
    tableOfContents6: new TableOfContentsStyle(6, levelIndent),
    tableOfContents7: new TableOfContentsStyle(7, levelIndent),
    tableOfContents8: new TableOfContentsStyle(8, levelIndent),
    tableOfContents9: new TableOfContentsStyle(9, levelIndent)
  });
  var createDefaultStyles = (options = {}) => {
    var _options$document2;
    return _objectSpread2(_objectSpread2({
      normal: new StyleForParagraph({
        id: "Normal",
        name: "Normal",
        quickFormat: true
      }),
      normalTable: new NormalTableStyle(),
      document: new DocumentDefaults((_options$document2 = options.document) !== null && _options$document2 !== void 0 ? _options$document2 : {}),
      title: new TitleStyle(_objectSpread2({ run: { size: 56 } }, options.title)),
      heading1: new Heading1Style(_objectSpread2({ run: {
        color: "2E74B5",
        size: 32
      } }, options.heading1)),
      heading2: new Heading2Style(_objectSpread2({ run: {
        color: "2E74B5",
        size: 26
      } }, options.heading2)),
      heading3: new Heading3Style(_objectSpread2({ run: {
        color: "1F4D78",
        size: 24
      } }, options.heading3)),
      heading4: new Heading4Style(_objectSpread2({ run: {
        color: "2E74B5",
        italics: true
      } }, options.heading4)),
      heading5: new Heading5Style(_objectSpread2({ run: { color: "2E74B5" } }, options.heading5)),
      heading6: new Heading6Style(_objectSpread2({ run: { color: "1F4D78" } }, options.heading6)),
      strong: new StrongStyle(_objectSpread2({ run: { bold: true } }, options.strong)),
      listParagraph: new ListParagraph(options.listParagraph || {}),
      caption: new CaptionStyle(options.caption || {}),
      bibliography: new BibliographyStyle(options.bibliography || {})
    }, createTableOfContentsStyles(tableOfContentsLevelIndentOf(options))), {}, {
      hyperlink: new HyperlinkStyle(options.hyperlink || {}),
      footnoteReference: new FootnoteReferenceStyle(options.footnoteReference || {}),
      footnoteText: new FootnoteText(options.footnoteText || {}),
      footnoteTextChar: new FootnoteTextChar(options.footnoteTextChar || {}),
      endnoteReference: new EndnoteReferenceStyle(options.endnoteReference || {}),
      endnoteText: new EndnoteText(options.endnoteText || {}),
      endnoteTextChar: new EndnoteTextChar(options.endnoteTextChar || {}),
      lineNumber: new LineNumberStyle(options.lineNumber || {})
    });
  };
  var DefaultStylesFactory = class {
    newInstance(options = {}) {
      return {
        initialStyles: new DocumentAttributes([
          "mc",
          "r",
          "w",
          "w14",
          "w15"
        ], "w14 w15"),
        importedStyles: Object.values(createDefaultStyles(options))
      };
    }
  };
  var OFFICE_FONTS = {
    headings: {
      latin: "Calibri Light",
      panose: "020F0302020204030204"
    },
    body: {
      latin: "Calibri",
      panose: "020F0502020204030204"
    }
  };
  var OFFICE_SCRIPT_FONTS = [
    [
      "Jpan",
      "\u6E38\u30B4\u30B7\u30C3\u30AF Light",
      "\u6E38\u660E\u671D"
    ],
    ["Hang", "\uB9D1\uC740 \uACE0\uB515"],
    [
      "Hans",
      "\u7B49\u7EBF Light",
      "\u7B49\u7EBF"
    ],
    ["Hant", "\u65B0\u7D30\u660E\u9AD4"],
    [
      "Arab",
      "Times New Roman",
      "Arial"
    ],
    [
      "Hebr",
      "Times New Roman",
      "Arial"
    ],
    [
      "Thai",
      "Angsana New",
      "Cordia New"
    ],
    ["Ethi", "Nyala"],
    ["Beng", "Vrinda"],
    ["Gujr", "Shruti"],
    [
      "Khmr",
      "MoolBoran",
      "DaunPenh"
    ],
    ["Knda", "Tunga"],
    ["Guru", "Raavi"],
    ["Cans", "Euphemia"],
    ["Cher", "Plantagenet Cherokee"],
    ["Yiii", "Microsoft Yi Baiti"],
    ["Tibt", "Microsoft Himalaya"],
    ["Thaa", "MV Boli"],
    ["Deva", "Mangal"],
    ["Telu", "Gautami"],
    ["Taml", "Latha"],
    ["Syrc", "Estrangelo Edessa"],
    ["Orya", "Kalinga"],
    ["Mlym", "Kartika"],
    ["Laoo", "DokChampa"],
    ["Sinh", "Iskoola Pota"],
    ["Mong", "Mongolian Baiti"],
    [
      "Viet",
      "Times New Roman",
      "Arial"
    ],
    ["Uigh", "Microsoft Uighur"],
    ["Geor", "Sylfaen"],
    ["Armn", "Arial"],
    ["Bugi", "Leelawadee UI"],
    ["Bopo", "Microsoft JhengHei"],
    ["Java", "Javanese Text"],
    ["Lisu", "Segoe UI"],
    ["Mymr", "Myanmar Text"],
    ["Nkoo", "Ebrima"],
    ["Olck", "Nirmala UI"],
    ["Osma", "Ebrima"],
    ["Phag", "Phagspa"],
    ["Syrn", "Estrangelo Edessa"],
    ["Syrj", "Estrangelo Edessa"],
    ["Syre", "Estrangelo Edessa"],
    ["Sora", "Nirmala UI"],
    ["Tale", "Microsoft Tai Le"],
    ["Talu", "Microsoft New Tai Lue"],
    ["Tfng", "Ebrima"]
  ];
  var createTextFont = (name, typeface, panose) => new BuilderElement({
    name,
    attributes: {
      typeface: {
        key: "typeface",
        value: typeface
      },
      panose: {
        key: "panose",
        value: panose
      }
    }
  });
  var themeLatinFont = (use, fonts) => {
    const font = fonts[use];
    const latin = typeof font === "string" ? font : font === null || font === void 0 ? void 0 : font.latin;
    return latin !== null && latin !== void 0 ? latin : OFFICE_FONTS[use].latin;
  };
  var themeScriptFonts = (use, scripts = {}) => {
    const office = OFFICE_SCRIPT_FONTS.map(([script, headings, body = headings]) => {
      var _scripts$script;
      return [script, (_scripts$script = scripts[script]) !== null && _scripts$script !== void 0 ? _scripts$script : use === "headings" ? headings : body];
    });
    const officeScripts = new Set(office.map(([script]) => script));
    return [...office, ...Object.entries(scripts).filter(([script]) => !officeScripts.has(script))];
  };
  var createFontCollection = (use, fonts) => {
    const font = fonts[use];
    const { eastAsia = "", complexScript = "", scripts } = typeof font === "object" ? font : {};
    const latin = themeLatinFont(use, fonts);
    const office = OFFICE_FONTS[use];
    return new BuilderElement({
      name: use === "headings" ? "a:majorFont" : "a:minorFont",
      children: [
        createTextFont("a:latin", latin, latin === office.latin ? office.panose : void 0),
        createTextFont("a:ea", eastAsia),
        createTextFont("a:cs", complexScript),
        ...themeScriptFonts(use, scripts).map(([script, typeface]) => new BuilderElement({
          name: "a:font",
          attributes: {
            script: {
              key: "script",
              value: script
            },
            typeface: {
              key: "typeface",
              value: typeface
            }
          }
        }))
      ]
    });
  };
  var createFontScheme = (name, fonts = {}) => new BuilderElement({
    name: "a:fontScheme",
    attributes: { name: {
      key: "name",
      value: name
    } },
    children: [createFontCollection("headings", fonts), createFontCollection("body", fonts)]
  });
  var createStyleColor = (changes = []) => new BuilderElement({
    name: "a:schemeClr",
    attributes: { value: {
      key: "val",
      value: "phClr"
    } },
    children: changes.map(([name, value]) => new BuilderElement({
      name: `a:${name}`,
      attributes: { value: {
        key: "val",
        value
      } }
    }))
  });
  var createSolidFill = (changes) => new BuilderElement({
    name: "a:solidFill",
    children: [createStyleColor(changes)]
  });
  var createGradientFill = (stops) => new BuilderElement({
    name: "a:gradFill",
    attributes: { rotateWithShape: {
      key: "rotWithShape",
      value: true
    } },
    children: [new BuilderElement({
      name: "a:gsLst",
      children: stops.map((changes, index) => new BuilderElement({
        name: "a:gs",
        attributes: { position: {
          key: "pos",
          value: index * 5e4
        } },
        children: [createStyleColor(changes)]
      }))
    }), new BuilderElement({
      name: "a:lin",
      attributes: {
        angle: {
          key: "ang",
          value: 54e5
        },
        scaled: {
          key: "scaled",
          value: false
        }
      }
    })]
  });
  var createLine = (width) => new BuilderElement({
    name: "a:ln",
    attributes: {
      width: {
        key: "w",
        value: width
      },
      cap: {
        key: "cap",
        value: "flat"
      },
      compound: {
        key: "cmpd",
        value: "sng"
      },
      alignment: {
        key: "algn",
        value: "ctr"
      }
    },
    children: [
      createSolidFill(),
      new BuilderElement({
        name: "a:prstDash",
        attributes: { value: {
          key: "val",
          value: "solid"
        } }
      }),
      new BuilderElement({
        name: "a:miter",
        attributes: { limit: {
          key: "lim",
          value: 8e5
        } }
      })
    ]
  });
  var createEffectStyle = (effects) => new BuilderElement({
    name: "a:effectStyle",
    children: [new BuilderElement({
      name: "a:effectLst",
      children: effects
    })]
  });
  var createShadow = () => new BuilderElement({
    name: "a:outerShdw",
    attributes: {
      blurRadius: {
        key: "blurRad",
        value: 57150
      },
      distance: {
        key: "dist",
        value: 19050
      },
      direction: {
        key: "dir",
        value: 54e5
      },
      alignment: {
        key: "algn",
        value: "ctr"
      },
      rotateWithShape: {
        key: "rotWithShape",
        value: false
      }
    },
    children: [new BuilderElement({
      name: "a:srgbClr",
      attributes: { value: {
        key: "val",
        value: "000000"
      } },
      children: [new BuilderElement({
        name: "a:alpha",
        attributes: { value: {
          key: "val",
          value: 63e3
        } }
      })]
    })]
  });
  var createFormatScheme = () => new BuilderElement({
    name: "a:fmtScheme",
    attributes: { name: {
      key: "name",
      value: "Office"
    } },
    children: [
      new BuilderElement({
        name: "a:fillStyleLst",
        children: [
          createSolidFill(),
          createGradientFill([
            [
              ["lumMod", 11e4],
              ["satMod", 105e3],
              ["tint", 67e3]
            ],
            [
              ["lumMod", 105e3],
              ["satMod", 103e3],
              ["tint", 73e3]
            ],
            [
              ["lumMod", 105e3],
              ["satMod", 109e3],
              ["tint", 81e3]
            ]
          ]),
          createGradientFill([
            [
              ["satMod", 103e3],
              ["lumMod", 102e3],
              ["tint", 94e3]
            ],
            [
              ["satMod", 11e4],
              ["lumMod", 1e5],
              ["shade", 1e5]
            ],
            [
              ["lumMod", 99e3],
              ["satMod", 12e4],
              ["shade", 78e3]
            ]
          ])
        ]
      }),
      new BuilderElement({
        name: "a:lnStyleLst",
        children: [
          createLine(6350),
          createLine(12700),
          createLine(19050)
        ]
      }),
      new BuilderElement({
        name: "a:effectStyleLst",
        children: [
          createEffectStyle([]),
          createEffectStyle([]),
          createEffectStyle([createShadow()])
        ]
      }),
      new BuilderElement({
        name: "a:bgFillStyleLst",
        children: [
          createSolidFill(),
          createSolidFill([["tint", 95e3], ["satMod", 17e4]]),
          createGradientFill([
            [
              ["tint", 93e3],
              ["satMod", 15e4],
              ["shade", 98e3],
              ["lumMod", 102e3]
            ],
            [
              ["tint", 98e3],
              ["satMod", 13e4],
              ["shade", 9e4],
              ["lumMod", 103e3]
            ],
            [["shade", 63e3], ["satMod", 12e4]]
          ])
        ]
      })
    ]
  });
  var Theme = class extends XmlComponent {
    constructor({ name = "Office Theme", colors, fonts } = {}) {
      super("a:theme");
      _defineProperty(this, "colors", void 0);
      this.colors = themeColorValues(colors);
      this.root.push(new NextAttributeComponent({
        namespace: {
          key: "xmlns:a",
          value: "http://schemas.openxmlformats.org/drawingml/2006/main"
        },
        name: {
          key: "name",
          value: name
        }
      }));
      this.root.push(new BuilderElement({
        name: "a:themeElements",
        children: [
          createColorScheme(colors ? name : "Office", colors),
          createFontScheme(fonts ? name : "Office", fonts),
          createFormatScheme()
        ]
      }));
      this.root.push(new BuilderElement({ name: "a:objectDefaults" }));
      this.root.push(new BuilderElement({ name: "a:extraClrSchemeLst" }));
    }
    /**
    * The hex color of each of the theme's colors. The system's window text and window colors are black and white.
    */
    get Colors() {
      return this.colors;
    }
  };
  var relationshipsPathOf = (path) => {
    const slash = path.lastIndexOf("/");
    return `${path.slice(0, slash + 1)}_rels/${path.slice(slash + 1)}.rels`;
  };
  var sourceOfRelationships = (path) => path.replace(/(^|\/)_rels\/([^/]*)\.rels$/, "$1$2");
  var folderOf = (path) => path.slice(0, path.lastIndexOf("/") + 1);
  var resolveTarget = (from, target) => {
    const normalized = target.replace(/\\/g, "/");
    return (normalized.startsWith("/") ? normalized : `${folderOf(from)}${normalized}`).split("/").reduce((segments, segment) => {
      if (segment === "" || segment === ".") return segments;
      return segment === ".." ? segments.slice(0, -1) : [...segments, segment];
    }, []).join("/");
  };
  var relativeTarget = (from, to) => {
    const folders = folderOf(from).split("/").filter(Boolean);
    const segments = to.split("/");
    const common = folders.findIndex((folder, index) => index >= segments.length - 1 || segments[index] !== folder);
    const shared = common === -1 ? folders.length : common;
    return [...folders.slice(shared).map(() => ".."), ...segments.slice(shared)].join("/");
  };
  var isSamePart = (path, other) => path.toLowerCase() === other.toLowerCase();
  var u8 = Uint8Array;
  var u16 = Uint16Array;
  var i32 = Int32Array;
  var fleb = new u8([
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    1,
    1,
    1,
    1,
    2,
    2,
    2,
    2,
    3,
    3,
    3,
    3,
    4,
    4,
    4,
    4,
    5,
    5,
    5,
    5,
    0,
    0,
    0,
    0
  ]);
  var fdeb = new u8([
    0,
    0,
    0,
    0,
    1,
    1,
    2,
    2,
    3,
    3,
    4,
    4,
    5,
    5,
    6,
    6,
    7,
    7,
    8,
    8,
    9,
    9,
    10,
    10,
    11,
    11,
    12,
    12,
    13,
    13,
    0,
    0
  ]);
  var clim = new u8([
    16,
    17,
    18,
    0,
    8,
    7,
    9,
    6,
    10,
    5,
    11,
    4,
    12,
    3,
    13,
    2,
    14,
    1,
    15
  ]);
  var freb = function(eb, start) {
    var b = new u16(31);
    for (var i3 = 0; i3 < 31; ++i3) b[i3] = start += 1 << eb[i3 - 1];
    var r = new i32(b[30]);
    for (var i3 = 1; i3 < 30; ++i3) for (var j = b[i3]; j < b[i3 + 1]; ++j) r[j] = j - b[i3] << 5 | i3;
    return {
      b,
      r
    };
  };
  var _a = freb(fleb, 2);
  var fl = _a.b;
  var revfl = _a.r;
  fl[28] = 258, revfl[258] = 28;
  var _b = freb(fdeb, 0);
  var fd = _b.b;
  var revfd = _b.r;
  var rev = new u16(32768);
  for (i = 0; i < 32768; ++i) {
    x = (i & 43690) >> 1 | (i & 21845) << 1;
    x = (x & 52428) >> 2 | (x & 13107) << 2;
    x = (x & 61680) >> 4 | (x & 3855) << 4;
    rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
  }
  var x;
  var i;
  var hMap = (function(cd, mb, r) {
    var s = cd.length;
    var i3 = 0;
    var l = new u16(mb);
    for (; i3 < s; ++i3) if (cd[i3]) ++l[cd[i3] - 1];
    var le = new u16(mb);
    for (i3 = 1; i3 < mb; ++i3) le[i3] = le[i3 - 1] + l[i3 - 1] << 1;
    var co;
    if (r) {
      co = new u16(1 << mb);
      var rvb = 15 - mb;
      for (i3 = 0; i3 < s; ++i3) if (cd[i3]) {
        var sv = i3 << 4 | cd[i3];
        var r_1 = mb - cd[i3];
        var v = le[cd[i3] - 1]++ << r_1;
        for (var m = v | (1 << r_1) - 1; v <= m; ++v) co[rev[v] >> rvb] = sv;
      }
    } else {
      co = new u16(s);
      for (i3 = 0; i3 < s; ++i3) if (cd[i3]) co[i3] = rev[le[cd[i3] - 1]++] >> 15 - cd[i3];
    }
    return co;
  });
  var flt = new u8(288);
  for (i = 0; i < 144; ++i) flt[i] = 8;
  var i;
  for (i = 144; i < 256; ++i) flt[i] = 9;
  var i;
  for (i = 256; i < 280; ++i) flt[i] = 7;
  var i;
  for (i = 280; i < 288; ++i) flt[i] = 8;
  var i;
  var fdt = new u8(32);
  for (i = 0; i < 32; ++i) fdt[i] = 5;
  var i;
  var flm = /* @__PURE__ */ hMap(flt, 9, 0);
  var flrm = /* @__PURE__ */ hMap(flt, 9, 1);
  var fdm = /* @__PURE__ */ hMap(fdt, 5, 0);
  var fdrm = /* @__PURE__ */ hMap(fdt, 5, 1);
  var max = function(a) {
    var m = a[0];
    for (var i3 = 1; i3 < a.length; ++i3) if (a[i3] > m) m = a[i3];
    return m;
  };
  var bits = function(d, p, m) {
    var o = p / 8 | 0;
    return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
  };
  var bits16 = function(d, p) {
    var o = p / 8 | 0;
    return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
  };
  var shft = function(p) {
    return (p + 7) / 8 | 0;
  };
  var slc = function(v, s, e) {
    if (s == null || s < 0) s = 0;
    if (e == null || e > v.length) e = v.length;
    return new u8(v.subarray(s, e));
  };
  var ec = [
    "unexpected EOF",
    "invalid block type",
    "invalid length/literal",
    "invalid distance",
    "stream finished",
    "no stream handler",
    ,
    "no callback",
    "invalid UTF-8 data",
    "extra field too long",
    "date not in range 1980-2099",
    "filename too long",
    "stream finishing",
    "invalid zip data"
  ];
  var err = function(ind, msg, nt) {
    var e = new Error(msg || ec[ind]);
    e.code = ind;
    if (Error.captureStackTrace) Error.captureStackTrace(e, err);
    if (!nt) throw e;
    return e;
  };
  var inflt = function(dat, st, buf, dict) {
    var sl = dat.length, dl = dict ? dict.length : 0;
    if (!sl || st.f && !st.l) return buf || new u8(0);
    var noBuf = !buf;
    var resize = noBuf || st.i != 2;
    var noSt = st.i;
    if (noBuf) buf = new u8(sl * 3);
    var cbuf = function(l2) {
      var bl = buf.length;
      if (l2 > bl) {
        var nbuf = new u8(Math.max(bl * 2, l2));
        nbuf.set(buf);
        buf = nbuf;
      }
    };
    var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
    var tbts = sl * 8;
    do {
      if (!lm) {
        final = bits(dat, pos, 1);
        var type = bits(dat, pos + 1, 3);
        pos += 3;
        if (!type) {
          var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
          if (t > sl) {
            if (noSt) err(0);
            break;
          }
          if (resize) cbuf(bt + l);
          buf.set(dat.subarray(s, t), bt);
          st.b = bt += l, st.p = pos = t * 8, st.f = final;
          continue;
        } else if (type == 1) lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
        else if (type == 2) {
          var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
          var tl = hLit + bits(dat, pos + 5, 31) + 1;
          pos += 14;
          var ldt = new u8(tl);
          var clt = new u8(19);
          for (var i3 = 0; i3 < hcLen; ++i3) clt[clim[i3]] = bits(dat, pos + i3 * 3, 7);
          pos += hcLen * 3;
          var clb = max(clt), clbmsk = (1 << clb) - 1;
          var clm = hMap(clt, clb, 1);
          for (var i3 = 0; i3 < tl; ) {
            var r = clm[bits(dat, pos, clbmsk)];
            pos += r & 15;
            var s = r >> 4;
            if (s < 16) ldt[i3++] = s;
            else {
              var c = 0, n = 0;
              if (s == 16) n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i3 - 1];
              else if (s == 17) n = 3 + bits(dat, pos, 7), pos += 3;
              else if (s == 18) n = 11 + bits(dat, pos, 127), pos += 7;
              while (n--) ldt[i3++] = c;
            }
          }
          var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
          lbt = max(lt);
          dbt = max(dt);
          lm = hMap(lt, lbt, 1);
          dm = hMap(dt, dbt, 1);
        } else err(1);
        if (pos > tbts) {
          if (noSt) err(0);
          break;
        }
      }
      if (resize) cbuf(bt + 131072);
      var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
      var lpos = pos;
      for (; ; lpos = pos) {
        var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
        pos += c & 15;
        if (pos > tbts) {
          if (noSt) err(0);
          break;
        }
        if (!c) err(2);
        if (sym < 256) buf[bt++] = sym;
        else if (sym == 256) {
          lpos = pos, lm = null;
          break;
        } else {
          var add = sym - 254;
          if (sym > 264) {
            var i3 = sym - 257, b = fleb[i3];
            add = bits(dat, pos, (1 << b) - 1) + fl[i3];
            pos += b;
          }
          var d = dm[bits16(dat, pos) & dms], dsym = d >> 4;
          if (!d) err(3);
          pos += d & 15;
          var dt = fd[dsym];
          if (dsym > 3) {
            var b = fdeb[dsym];
            dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
          }
          if (pos > tbts) {
            if (noSt) err(0);
            break;
          }
          if (resize) cbuf(bt + 131072);
          var end = bt + add;
          if (bt < dt) {
            var shift = dl - dt, dend = Math.min(dt, end);
            if (shift + bt < 0) err(3);
            for (; bt < dend; ++bt) buf[bt] = dict[shift + bt];
          }
          for (; bt < end; ++bt) buf[bt] = buf[bt - dt];
        }
      }
      st.l = lm, st.p = lpos, st.b = bt, st.f = final;
      if (lm) final = 1, st.m = lbt, st.d = dm, st.n = dbt;
    } while (!final);
    return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
  };
  var wbits = function(d, p, v) {
    v <<= p & 7;
    var o = p / 8 | 0;
    d[o] |= v;
    d[o + 1] |= v >> 8;
  };
  var wbits16 = function(d, p, v) {
    v <<= p & 7;
    var o = p / 8 | 0;
    d[o] |= v;
    d[o + 1] |= v >> 8;
    d[o + 2] |= v >> 16;
  };
  var hTree = function(d, mb) {
    var t = [];
    for (var i3 = 0; i3 < d.length; ++i3) if (d[i3]) t.push({
      s: i3,
      f: d[i3]
    });
    var s = t.length;
    var t2 = t.slice();
    if (!s) return {
      t: et,
      l: 0
    };
    if (s == 1) {
      var v = new u8(t[0].s + 1);
      v[t[0].s] = 1;
      return {
        t: v,
        l: 1
      };
    }
    t.sort(function(a, b) {
      return a.f - b.f;
    });
    t.push({
      s: -1,
      f: 25001
    });
    var l = t[0], r = t[1], i0 = 0, i1 = 1, i22 = 2;
    t[0] = {
      s: -1,
      f: l.f + r.f,
      l,
      r
    };
    while (i1 != s - 1) {
      l = t[t[i0].f < t[i22].f ? i0++ : i22++];
      r = t[i0 != i1 && t[i0].f < t[i22].f ? i0++ : i22++];
      t[i1++] = {
        s: -1,
        f: l.f + r.f,
        l,
        r
      };
    }
    var maxSym = t2[0].s;
    for (var i3 = 1; i3 < s; ++i3) if (t2[i3].s > maxSym) maxSym = t2[i3].s;
    var tr = new u16(maxSym + 1);
    var mbt = ln(t[i1 - 1], tr, 0);
    if (mbt > mb) {
      var i3 = 0, dt = 0;
      var lft = mbt - mb, cst = 1 << lft;
      t2.sort(function(a, b) {
        return tr[b.s] - tr[a.s] || a.f - b.f;
      });
      for (; i3 < s; ++i3) {
        var i2_1 = t2[i3].s;
        if (tr[i2_1] > mb) {
          dt += cst - (1 << mbt - tr[i2_1]);
          tr[i2_1] = mb;
        } else break;
      }
      dt >>= lft;
      while (dt > 0) {
        var i2_2 = t2[i3].s;
        if (tr[i2_2] < mb) dt -= 1 << mb - tr[i2_2]++ - 1;
        else ++i3;
      }
      for (; i3 >= 0 && dt; --i3) {
        var i2_3 = t2[i3].s;
        if (tr[i2_3] == mb) {
          --tr[i2_3];
          ++dt;
        }
      }
      mbt = mb;
    }
    return {
      t: new u8(tr),
      l: mbt
    };
  };
  var ln = function(n, l, d) {
    return n.s == -1 ? Math.max(ln(n.l, l, d + 1), ln(n.r, l, d + 1)) : l[n.s] = d;
  };
  var lc = function(c) {
    var s = c.length;
    while (s && !c[--s]) ;
    var cl = new u16(++s);
    var cli = 0, cln = c[0], cls = 1;
    var w = function(v) {
      cl[cli++] = v;
    };
    for (var i3 = 1; i3 <= s; ++i3) if (c[i3] == cln && i3 != s) ++cls;
    else {
      if (!cln && cls > 2) {
        for (; cls > 138; cls -= 138) w(32754);
        if (cls > 2) {
          w(cls > 10 ? cls - 11 << 5 | 28690 : cls - 3 << 5 | 12305);
          cls = 0;
        }
      } else if (cls > 3) {
        w(cln), --cls;
        for (; cls > 6; cls -= 6) w(8304);
        if (cls > 2) w(cls - 3 << 5 | 8208), cls = 0;
      }
      while (cls--) w(cln);
      cls = 1;
      cln = c[i3];
    }
    return {
      c: cl.subarray(0, cli),
      n: s
    };
  };
  var clen = function(cf, cl) {
    var l = 0;
    for (var i3 = 0; i3 < cl.length; ++i3) l += cf[i3] * cl[i3];
    return l;
  };
  var wfblk = function(out, pos, dat) {
    var s = dat.length;
    var o = shft(pos + 2);
    out[o] = s & 255;
    out[o + 1] = s >> 8;
    out[o + 2] = out[o] ^ 255;
    out[o + 3] = out[o + 1] ^ 255;
    for (var i3 = 0; i3 < s; ++i3) out[o + i3 + 4] = dat[i3];
    return (o + 4 + s) * 8;
  };
  var wblk = function(dat, out, final, syms, lf, df, eb, li, bs, bl, p) {
    wbits(out, p++, final);
    ++lf[256];
    var _a3 = hTree(lf, 15), dlt = _a3.t, mlb = _a3.l;
    var _b3 = hTree(df, 15), ddt = _b3.t, mdb = _b3.l;
    var _c = lc(dlt), lclt = _c.c, nlc = _c.n;
    var _d = lc(ddt), lcdt = _d.c, ndc = _d.n;
    var lcfreq = new u16(19);
    for (var i3 = 0; i3 < lclt.length; ++i3) ++lcfreq[lclt[i3] & 31];
    for (var i3 = 0; i3 < lcdt.length; ++i3) ++lcfreq[lcdt[i3] & 31];
    var _e = hTree(lcfreq, 7), lct = _e.t, mlcb = _e.l;
    var nlcc = 19;
    for (; nlcc > 4 && !lct[clim[nlcc - 1]]; --nlcc) ;
    var flen = bl + 5 << 3;
    var ftlen = clen(lf, flt) + clen(df, fdt) + eb;
    var dtlen = clen(lf, dlt) + clen(df, ddt) + eb + 14 + 3 * nlcc + clen(lcfreq, lct) + 2 * lcfreq[16] + 3 * lcfreq[17] + 7 * lcfreq[18];
    if (bs >= 0 && flen <= ftlen && flen <= dtlen) return wfblk(out, p, dat.subarray(bs, bs + bl));
    var lm, ll, dm, dl;
    wbits(out, p, 1 + (dtlen < ftlen)), p += 2;
    if (dtlen < ftlen) {
      lm = hMap(dlt, mlb, 0), ll = dlt, dm = hMap(ddt, mdb, 0), dl = ddt;
      var llm = hMap(lct, mlcb, 0);
      wbits(out, p, nlc - 257);
      wbits(out, p + 5, ndc - 1);
      wbits(out, p + 10, nlcc - 4);
      p += 14;
      for (var i3 = 0; i3 < nlcc; ++i3) wbits(out, p + 3 * i3, lct[clim[i3]]);
      p += 3 * nlcc;
      var lcts = [lclt, lcdt];
      for (var it = 0; it < 2; ++it) {
        var clct = lcts[it];
        for (var i3 = 0; i3 < clct.length; ++i3) {
          var len = clct[i3] & 31;
          wbits(out, p, llm[len]), p += lct[len];
          if (len > 15) wbits(out, p, clct[i3] >> 5 & 127), p += clct[i3] >> 12;
        }
      }
    } else lm = flm, ll = flt, dm = fdm, dl = fdt;
    for (var i3 = 0; i3 < li; ++i3) {
      var sym = syms[i3];
      if (sym > 255) {
        var len = sym >> 18 & 31;
        wbits16(out, p, lm[len + 257]), p += ll[len + 257];
        if (len > 7) wbits(out, p, sym >> 23 & 31), p += fleb[len];
        var dst = sym & 31;
        wbits16(out, p, dm[dst]), p += dl[dst];
        if (dst > 3) wbits16(out, p, sym >> 5 & 8191), p += fdeb[dst];
      } else wbits16(out, p, lm[sym]), p += ll[sym];
    }
    wbits16(out, p, lm[256]);
    return p + ll[256];
  };
  var deo = /* @__PURE__ */ new i32([
    65540,
    131080,
    131088,
    131104,
    262176,
    1048704,
    1048832,
    2114560,
    2117632
  ]);
  var et = /* @__PURE__ */ new u8(0);
  var dflt = function(dat, lvl, plvl, pre, post, st) {
    var s = st.z || dat.length;
    var o = new u8(pre + s + 5 * (1 + Math.ceil(s / 7e3)) + post);
    var w = o.subarray(pre, o.length - post);
    var lst = st.l;
    var pos = (st.r || 0) & 7;
    if (lvl) {
      if (pos) w[0] = st.r >> 3;
      var opt = deo[lvl - 1];
      var n = opt >> 13, c = opt & 8191;
      var msk_1 = (1 << plvl) - 1;
      var prev = st.p || new u16(32768), head = st.h || new u16(msk_1 + 1);
      var bs1_1 = Math.ceil(plvl / 3), bs2_1 = 2 * bs1_1;
      var hsh = function(i4) {
        return (dat[i4] ^ dat[i4 + 1] << bs1_1 ^ dat[i4 + 2] << bs2_1) & msk_1;
      };
      var syms = new i32(25e3);
      var lf = new u16(288), df = new u16(32);
      var lc_1 = 0, eb = 0, i3 = st.i || 0, li = 0, wi = st.w || 0, bs = 0;
      for (; i3 + 2 < s; ++i3) {
        var hv = hsh(i3);
        var imod = i3 & 32767, pimod = head[hv];
        prev[imod] = pimod;
        head[hv] = imod;
        if (wi <= i3) {
          var rem = s - i3;
          if ((lc_1 > 7e3 || li > 24576) && (rem > 423 || !lst)) {
            pos = wblk(dat, w, 0, syms, lf, df, eb, li, bs, i3 - bs, pos);
            li = lc_1 = eb = 0, bs = i3;
            for (var j = 0; j < 286; ++j) lf[j] = 0;
            for (var j = 0; j < 30; ++j) df[j] = 0;
          }
          var l = 2, d = 0, ch_1 = c, dif = imod - pimod & 32767;
          if (rem > 2 && hv == hsh(i3 - dif)) {
            var maxn = Math.min(n, rem) - 1;
            var maxd = Math.min(32767, i3);
            var ml = Math.min(258, rem);
            while (dif <= maxd && --ch_1 && imod != pimod) {
              if (dat[i3 + l] == dat[i3 + l - dif]) {
                var nl = 0;
                for (; nl < ml && dat[i3 + nl] == dat[i3 + nl - dif]; ++nl) ;
                if (nl > l) {
                  l = nl, d = dif;
                  if (nl > maxn) break;
                  var mmd = Math.min(dif, nl - 2);
                  var md = 0;
                  for (var j = 0; j < mmd; ++j) {
                    var ti = i3 - dif + j & 32767;
                    var cd = ti - prev[ti] & 32767;
                    if (cd > md) md = cd, pimod = ti;
                  }
                }
              }
              imod = pimod, pimod = prev[imod];
              dif += imod - pimod & 32767;
            }
          }
          if (d) {
            syms[li++] = 268435456 | revfl[l] << 18 | revfd[d];
            var lin = revfl[l] & 31, din = revfd[d] & 31;
            eb += fleb[lin] + fdeb[din];
            ++lf[257 + lin];
            ++df[din];
            wi = i3 + l;
            ++lc_1;
          } else {
            syms[li++] = dat[i3];
            ++lf[dat[i3]];
          }
        }
      }
      for (i3 = Math.max(i3, wi); i3 < s; ++i3) {
        syms[li++] = dat[i3];
        ++lf[dat[i3]];
      }
      pos = wblk(dat, w, lst, syms, lf, df, eb, li, bs, i3 - bs, pos);
      if (!lst) {
        st.r = pos & 7 | w[pos / 8 | 0] << 3;
        pos -= 7;
        st.h = head, st.p = prev, st.i = i3, st.w = wi;
      }
    } else {
      for (var i3 = st.w || 0; i3 < s + lst; i3 += 65535) {
        var e = i3 + 65535;
        if (e >= s) {
          w[pos / 8 | 0] = lst;
          e = s;
        }
        pos = wfblk(w, pos + 1, dat.subarray(i3, e));
      }
      st.i = s;
    }
    return slc(o, 0, pre + shft(pos) + post);
  };
  var crct = /* @__PURE__ */ (function() {
    var t = /* @__PURE__ */ new Int32Array(256);
    for (var i3 = 0; i3 < 256; ++i3) {
      var c = i3, k = 9;
      while (--k) c = (c & 1 && -306674912) ^ c >>> 1;
      t[i3] = c;
    }
    return t;
  })();
  var crc = function() {
    var c = -1;
    return {
      p: function(d) {
        var cr = c;
        for (var i3 = 0; i3 < d.length; ++i3) cr = crct[cr & 255 ^ d[i3]] ^ cr >>> 8;
        c = cr;
      },
      d: function() {
        return ~c;
      }
    };
  };
  var dopt = function(dat, opt, pre, post, st) {
    if (!st) {
      st = { l: 1 };
      if (opt.dictionary) {
        var dict = opt.dictionary.subarray(-32768);
        var newDat = new u8(dict.length + dat.length);
        newDat.set(dict);
        newDat.set(dat, dict.length);
        dat = newDat;
        st.w = dict.length;
      }
    }
    return dflt(dat, opt.level == null ? 6 : opt.level, opt.mem == null ? st.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(dat.length))) * 1.5) : 20 : 12 + opt.mem, pre, post, st);
  };
  var mrg = function(a, b) {
    var o = {};
    for (var k in a) o[k] = a[k];
    for (var k in b) o[k] = b[k];
    return o;
  };
  var b2 = function(d, b) {
    return d[b] | d[b + 1] << 8;
  };
  var b4 = function(d, b) {
    return (d[b] | d[b + 1] << 8 | d[b + 2] << 16 | d[b + 3] << 24) >>> 0;
  };
  var b8 = function(d, b) {
    return b4(d, b) + b4(d, b + 4) * 4294967296;
  };
  var wbytes = function(d, b, v) {
    for (; v; ++b) d[b] = v, v >>>= 8;
  };
  function deflateSync(data, opts) {
    return dopt(data, opts || {}, 0, 0);
  }
  function inflateSync(data, opts) {
    return inflt(data, { i: 2 }, opts && opts.out, opts && opts.dictionary);
  }
  var fltn = function(d, p, t, o) {
    for (var k in d) {
      var val = d[k], n = p + k, op = o;
      if (Array.isArray(val)) op = mrg(o, val[1]), val = val[0];
      if (ArrayBuffer.isView(val)) t[n] = [val, op];
      else {
        t[n += "/"] = [new u8(0), op];
        fltn(val, n, t, o);
      }
    }
  };
  var te = typeof TextEncoder != "undefined" && /* @__PURE__ */ new TextEncoder();
  var td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
  try {
    td.decode(et, { stream: true });
  } catch (e) {
  }
  var dutf8 = function(d) {
    for (var r = "", i3 = 0; ; ) {
      var c = d[i3++];
      var eb = (c > 127) + (c > 223) + (c > 239);
      if (i3 + eb > d.length) return {
        s: r,
        r: slc(d, i3 - 1)
      };
      if (!eb) r += String.fromCharCode(c);
      else if (eb == 3) c = ((c & 15) << 18 | (d[i3++] & 63) << 12 | (d[i3++] & 63) << 6 | d[i3++] & 63) - 65536, r += String.fromCharCode(55296 | c >> 10, 56320 | c & 1023);
      else if (eb & 1) r += String.fromCharCode((c & 31) << 6 | d[i3++] & 63);
      else r += String.fromCharCode((c & 15) << 12 | (d[i3++] & 63) << 6 | d[i3++] & 63);
    }
  };
  function strToU8(str, latin1) {
    if (latin1) {
      var ar_1 = new u8(str.length);
      for (var i3 = 0; i3 < str.length; ++i3) ar_1[i3] = str.charCodeAt(i3);
      return ar_1;
    }
    if (te) return te.encode(str);
    var l = str.length;
    var ar = new u8(str.length + (str.length >> 1));
    var ai = 0;
    var w = function(v) {
      ar[ai++] = v;
    };
    for (var i3 = 0; i3 < l; ++i3) {
      if (ai + 5 > ar.length) {
        var n = new u8(ai + 8 + (l - i3 << 1));
        n.set(ar);
        ar = n;
      }
      var c = str.charCodeAt(i3);
      if (c < 128 || latin1) w(c);
      else if (c < 2048) w(192 | c >> 6), w(128 | c & 63);
      else if (c > 55295 && c < 57344) c = 65536 + (c & 1047552) | str.charCodeAt(++i3) & 1023, w(240 | c >> 18), w(128 | c >> 12 & 63), w(128 | c >> 6 & 63), w(128 | c & 63);
      else w(224 | c >> 12), w(128 | c >> 6 & 63), w(128 | c & 63);
    }
    return slc(ar, 0, ai);
  }
  function strFromU8(dat, latin1) {
    if (latin1) {
      var r = "";
      for (var i3 = 0; i3 < dat.length; i3 += 16384) r += String.fromCharCode.apply(null, dat.subarray(i3, i3 + 16384));
      return r;
    } else if (td) return td.decode(dat);
    else {
      var _a3 = dutf8(dat), s = _a3.s, r = _a3.r;
      if (r.length) err(8);
      return s;
    }
  }
  var slzh = function(d, b) {
    return b + 30 + b2(d, b + 26) + b2(d, b + 28);
  };
  var zh = function(d, b, z) {
    var fnl = b2(d, b + 28), efl = b2(d, b + 30), fn = strFromU8(d.subarray(b + 46, b + 46 + fnl), !(b2(d, b + 8) & 2048)), es = b + 46 + fnl;
    var _a3 = z64hs(d, es, efl, z, b4(d, b + 20), b4(d, b + 24), b4(d, b + 42)), sc = _a3[0], su = _a3[1], off = _a3[2];
    return [
      b2(d, b + 10),
      sc,
      su,
      fn,
      es + efl + b2(d, b + 32),
      off
    ];
  };
  var z64hs = function(d, b, l, z, sc, su, off) {
    var nsc = sc == 4294967295, nsu = su == 4294967295, noff = off == 4294967295, e = b + l;
    var nf = nsc + nsu + noff;
    if (z && nf) {
      for (; b + 4 < e; b += 4 + b2(d, b + 2)) if (b2(d, b) == 1) return [
        nsc ? b8(d, b + 4 + 8 * nsu) : sc,
        nsu ? b8(d, b + 4) : su,
        noff ? b8(d, b + 4 + 8 * (nsu + nsc)) : off,
        1
      ];
      if (z < 2) err(13);
    }
    return [
      sc,
      su,
      off,
      0
    ];
  };
  var exfl = function(ex) {
    var le = 0;
    if (ex) for (var k in ex) {
      var l = ex[k].length;
      if (l > 65535) err(9);
      le += l + 4;
    }
    return le;
  };
  var wzh = function(d, b, f, fn, u, c, ce, co) {
    var fl3 = fn.length, ex = f.extra, col = co && co.length;
    var exl = exfl(ex);
    wbytes(d, b, ce != null ? 33639248 : 67324752), b += 4;
    if (ce != null) d[b++] = 20, d[b++] = f.os;
    d[b] = 20, b += 2;
    d[b++] = f.flag << 1 | (c < 0 && 8), d[b++] = u && 8;
    d[b++] = f.compression & 255, d[b++] = f.compression >> 8;
    var dt = new Date(f.mtime == null ? Date.now() : f.mtime), y = dt.getFullYear() - 1980;
    if (y < 0 || y > 119) err(10);
    wbytes(d, b, y << 25 | dt.getMonth() + 1 << 21 | dt.getDate() << 16 | dt.getHours() << 11 | dt.getMinutes() << 5 | dt.getSeconds() >> 1), b += 4;
    if (c != -1) {
      wbytes(d, b, f.crc);
      wbytes(d, b + 4, c < 0 ? -c - 2 : c);
      wbytes(d, b + 8, f.size);
    }
    wbytes(d, b + 12, fl3);
    wbytes(d, b + 14, exl), b += 16;
    if (ce != null) {
      wbytes(d, b, col);
      wbytes(d, b + 6, f.attrs);
      wbytes(d, b + 10, ce), b += 14;
    }
    d.set(fn, b);
    b += fl3;
    if (exl) for (var k in ex) {
      var exf = ex[k], l = exf.length;
      wbytes(d, b, +k);
      wbytes(d, b + 2, l);
      d.set(exf, b + 4), b += 4 + l;
    }
    if (col) d.set(co, b), b += col;
    return b;
  };
  var wzf = function(o, b, c, d, e) {
    wbytes(o, b, 101010256);
    wbytes(o, b + 8, c);
    wbytes(o, b + 10, c);
    wbytes(o, b + 12, d);
    wbytes(o, b + 16, e);
  };
  function zipSync(data, opts) {
    if (!opts) opts = {};
    var r = {};
    var files = [];
    fltn(data, "", r, opts);
    var o = 0;
    var tot = 0;
    for (var fn in r) {
      var _a3 = r[fn], file = _a3[0], p = _a3[1];
      var compression = p.level == 0 ? 0 : 8;
      var f = strToU8(fn), s = f.length;
      var com = p.comment, m = com && strToU8(com), ms = m && m.length;
      var exl = exfl(p.extra);
      if (s > 65535) err(11);
      var d = compression ? deflateSync(file, p) : file, l = d.length;
      var c = crc();
      c.p(file);
      files.push(mrg(p, {
        size: file.length,
        crc: c.d(),
        c: d,
        f,
        m,
        u: s != fn.length || m && com.length != ms,
        o,
        compression
      }));
      o += 30 + s + exl + l;
      tot += 76 + 2 * (s + exl) + (ms || 0) + l;
    }
    var out = new u8(tot + 22), oe = o, cdl = tot - o;
    for (var i3 = 0; i3 < files.length; ++i3) {
      var f = files[i3];
      wzh(out, f.o, f, f.f, f.u, f.c.length);
      var badd = 30 + f.f.length + exfl(f.extra);
      out.set(f.c, f.o + badd);
      wzh(out, o, f, f.f, f.u, f.c.length, f.o, f.m), o += 16 + badd + (f.m ? f.m.length : 0);
    }
    wzf(out, o, files.length, cdl, oe);
    return out;
  }
  function unzipSync(data, opts) {
    var files = {};
    var e = data.length - 22;
    for (; b4(data, e) != 101010256; --e) if (!e || data.length - e > 65558) err(13);
    var c = b2(data, e + 8);
    if (!c) return {};
    var o = b4(data, e + 16);
    var z = b4(data, e - 20) == 117853008;
    if (z) {
      var ze = b4(data, e - 12);
      z = b4(data, ze) == 101075792;
      if (z) {
        c = b4(data, ze + 32);
        o = b4(data, ze + 48);
      }
    }
    var fltr = opts && opts.filter;
    for (var i3 = 0; i3 < c; ++i3) {
      var _a3 = zh(data, o, z), c_2 = _a3[0], sc = _a3[1], su = _a3[2], fn = _a3[3], no = _a3[4], off = _a3[5], b = slzh(data, off);
      o = no;
      if (!fltr || fltr({
        name: fn,
        size: sc,
        originalSize: su,
        compression: c_2
      })) {
        if (!c_2) files[fn] = slc(data, b, b + sc);
        else if (c_2 == 8) files[fn] = inflateSync(data.subarray(b, b + sc), { out: new u8(su) });
        else err(14, "unknown compression type " + c_2);
      }
    }
    return files;
  }
  var bytesOf$2 = (data) => typeof data === "string" ? encodeUtf8(data) : ArrayBuffer.isView(data) ? new Uint8Array(data.buffer, data.byteOffset, data.byteLength) : new Uint8Array(data);
  var zipFiles = (files) => zipSync(Object.fromEntries([...files].map(([path, data]) => [path, bytesOf$2(data)])));
  var MAX_DEFLATE_RATIO = 1032;
  var wrongSize = (path) => /* @__PURE__ */ new Error(`Corrupted zip: ${path} isn't the size the zip file gives it`);
  var unzipFiles = (data, include = () => true) => {
    const sizes = /* @__PURE__ */ new Map();
    let compressed = 0;
    const files = unzipSync(data, { filter: ({ name, size, originalSize }) => {
      if (name.endsWith("/") || !include(name)) return false;
      compressed += size;
      if (compressed > data.length || originalSize > size * MAX_DEFLATE_RATIO) throw wrongSize(name);
      sizes.set(name, originalSize);
      return true;
    } });
    const wrong = Object.entries(files).find(([path, file]) => file.length !== sizes.get(path));
    if (wrong !== void 0) throw wrongSize(wrong[0]);
    return new Map(Object.entries(files));
  };
  var binaryStringOf = (data) => {
    let text = "";
    for (let start = 0; start < data.length; start += 32768) text += String.fromCharCode(...data.subarray(start, start + 32768));
    return text;
  };
  var unsupported = (type) => /* @__PURE__ */ new Error(`${type} is not supported by this platform`);
  var OUTPUTS = {
    uint8array: (data) => data,
    arraybuffer: (data) => data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength),
    array: (data) => Array.from(data),
    string: binaryStringOf,
    binarystring: binaryStringOf,
    base64: (data) => btoa(binaryStringOf(data)),
    blob: (data, mimeType) => {
      if (typeof Blob === "undefined") throw unsupported("blob");
      return new Blob([data], { type: mimeType });
    },
    nodebuffer: (data) => {
      if (typeof Buffer === "undefined") throw unsupported("nodebuffer");
      return Buffer.from(data.buffer, data.byteOffset, data.byteLength);
    },
    text: () => {
      throw unsupported("text");
    }
  };
  var zipOutput = (data, type, mimeType) => {
    const output = Object.prototype.hasOwnProperty.call(OUTPUTS, type.toLowerCase()) ? OUTPUTS[type.toLowerCase()] : void 0;
    if (output === void 0) throw unsupported(type);
    return output(data, mimeType);
  };
  var COLOR_NAMES = /* @__PURE__ */ new Map([
    ["dk1", "dark1"],
    ["lt1", "light1"],
    ["dk2", "dark2"],
    ["lt2", "light2"],
    ["accent1", "accent1"],
    ["accent2", "accent2"],
    ["accent3", "accent3"],
    ["accent4", "accent4"],
    ["accent5", "accent5"],
    ["accent6", "accent6"],
    ["hlink", "hyperlink"],
    ["folHlink", "followedHyperlink"]
  ]);
  var DEFAULT_SYSTEM_COLORS = /* @__PURE__ */ new Map([["dark1", "windowText"], ["light1", "window"]]);
  var THEME_TYPES = /* @__PURE__ */ new Set(["http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme", "http://purl.oclc.org/ooxml/officeDocument/relationships/theme"]);
  var localName$1 = (element) => {
    var _element$name$slice, _element$name;
    return (_element$name$slice = element === null || element === void 0 || (_element$name = element.name) === null || _element$name === void 0 ? void 0 : _element$name.slice(element.name.indexOf(":") + 1)) !== null && _element$name$slice !== void 0 ? _element$name$slice : "";
  };
  var childElements = (element) => {
    var _element$elements$fil, _element$elements;
    return (_element$elements$fil = element === null || element === void 0 || (_element$elements = element.elements) === null || _element$elements === void 0 ? void 0 : _element$elements.filter((item) => item.type === "element")) !== null && _element$elements$fil !== void 0 ? _element$elements$fil : [];
  };
  var child = (element, name) => childElements(element).find((item) => localName$1(item) === name);
  var attribute = (element, name) => {
    var _element$attributes;
    const value = element === null || element === void 0 || (_element$attributes = element.attributes) === null || _element$attributes === void 0 ? void 0 : _element$attributes[name];
    return value === void 0 ? void 0 : String(value);
  };
  var decode$1 = (bytes) => new TextDecoder(bytes[0] === 255 && bytes[1] === 254 ? "utf-16le" : bytes[0] === 254 && bytes[1] === 255 ? "utf-16be" : "utf-8").decode(bytes);
  var relatedPart = (files, from, types) => {
    const relationships = files.get(relationshipsPathOf(from));
    const target = attribute(relationships && childElements(child(parseXml(decode$1(relationships)), "Relationships")).find((item) => {
      var _attribute;
      return types.has((_attribute = attribute(item, "Type")) !== null && _attribute !== void 0 ? _attribute : "");
    }), "Target");
    return target === void 0 ? void 0 : resolveTarget(from, target);
  };
  var themePathOf = (files, part) => relatedPart(files, part, THEME_TYPES);
  var colorValue = (name, color, withSystemColors) => {
    const [value] = childElements(color);
    const hex = localName$1(value) === "srgbClr" ? attribute(value, "val") : localName$1(value) === "sysClr" && (withSystemColors || attribute(value, "val") !== DEFAULT_SYSTEM_COLORS.get(name)) ? attribute(value, "lastClr") : void 0;
    return hex !== void 0 && /^[0-9A-Fa-f]{6}$/.test(hex) ? hex.toUpperCase() : void 0;
  };
  var readColors = (scheme, withSystemColors = false) => Object.fromEntries(childElements(scheme).flatMap((color) => {
    const name = COLOR_NAMES.get(localName$1(color));
    const value = name && colorValue(name, color, withSystemColors);
    return name && value ? [[name, value]] : [];
  }));
  var readThemeColorValues = (xml) => {
    const [root] = childElements(parseXml(xml));
    const scheme = localName$1(root) === "theme" ? child(child(root, "themeElements"), "clrScheme") : void 0;
    return scheme ? readColors(scheme, true) : {};
  };
  var COMPOUND_FILE_SIGNATURE = [
    208,
    207,
    17,
    224,
    161,
    177,
    26,
    225
  ];
  var File = class {
    constructor(options) {
      var _options$creator, _options$revision, _options$lastModified, _options$comments, _options$customProper, _this$macros, _options$features, _options$features2, _options$fonts, _options$hyphenation, _options$hyphenation2, _options$hyphenation3, _options$hyphenation4, _options$fonts2;
      _defineProperty(this, "currentRelationshipId", 1);
      _defineProperty(this, "documentWrapper", void 0);
      _defineProperty(this, "headers", []);
      _defineProperty(this, "footers", []);
      _defineProperty(this, "coreProperties", void 0);
      _defineProperty(this, "numbering", void 0);
      _defineProperty(this, "media", void 0);
      _defineProperty(this, "fileRelationships", void 0);
      _defineProperty(this, "footnotesWrapper", void 0);
      _defineProperty(this, "endnotesWrapper", void 0);
      _defineProperty(this, "settings", void 0);
      _defineProperty(this, "contentTypes", void 0);
      _defineProperty(this, "customProperties", void 0);
      _defineProperty(this, "appProperties", void 0);
      _defineProperty(this, "styles", void 0);
      _defineProperty(this, "comments", void 0);
      _defineProperty(
        this,
        /** Extended comment data for reply threading and resolved state (word/commentsExtended.xml). */
        "commentsExtended",
        void 0
      );
      _defineProperty(
        this,
        /** Durable comment id mapping (word/commentsIds.xml). */
        "commentsIds",
        void 0
      );
      _defineProperty(this, "fontWrapper", void 0);
      _defineProperty(this, "theme", void 0);
      _defineProperty(this, "packageParts", void 0);
      _defineProperty(this, "macros", void 0);
      _defineProperty(this, "bibliography", void 0);
      if (options.macros !== void 0) {
        const { project, events = [] } = options.macros;
        const bytes = project instanceof Uint8Array ? project : new Uint8Array(project);
        if (!COMPOUND_FILE_SIGNATURE.every((byte, index) => bytes[index] === byte)) throw new Error("macros.project isn't a VBA project. Use createMacros from docx/macros, or the word/vbaProject.bin in a .docm rather than the .docm itself");
        const relationships = new Relationships();
        if (events.length > 0) relationships.addRelationship(1, "http://schemas.microsoft.com/office/2006/relationships/wordVbaData", "vbaData.xml");
        this.macros = {
          project: bytes,
          events: events.length > 0 ? createMacroEvents(events) : void 0,
          relationships
        };
      }
      this.coreProperties = new CoreProperties(_objectSpread2(_objectSpread2({}, options), {}, {
        creator: (_options$creator = options.creator) !== null && _options$creator !== void 0 ? _options$creator : "Un-named",
        revision: (_options$revision = options.revision) !== null && _options$revision !== void 0 ? _options$revision : 1,
        lastModifiedBy: (_options$lastModified = options.lastModifiedBy) !== null && _options$lastModified !== void 0 ? _options$lastModified : "Un-named"
      }));
      this.numbering = new Numbering(options.numbering ? options.numbering : { config: [] });
      this.comments = new Comments((_options$comments = options.comments) !== null && _options$comments !== void 0 ? _options$comments : { children: [] });
      if (this.comments.ThreadData) this.commentsExtended = new CommentsExtended(this.comments.ThreadData);
      if (this.comments.CommentIdsData) this.commentsIds = new CommentsIds(this.comments.CommentIdsData);
      this.fileRelationships = new Relationships();
      this.customProperties = new CustomProperties((_options$customProper = options.customProperties) !== null && _options$customProper !== void 0 ? _options$customProper : []);
      this.appProperties = new AppProperties();
      this.footnotesWrapper = new FootnotesWrapper();
      this.endnotesWrapper = new EndnotesWrapper();
      this.contentTypes = new ContentTypes({ macros: this.macros !== void 0 });
      if (((_this$macros = this.macros) === null || _this$macros === void 0 ? void 0 : _this$macros.events) !== void 0) this.contentTypes.addOverride("application/vnd.ms-word.vbaData+xml", "/word/vbaData.xml");
      if (options.bibliography !== void 0) {
        const relationships = new Relationships();
        relationships.addRelationship(1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/customXmlProps", "itemProps1.xml");
        this.bibliography = {
          sources: options.bibliography.sources,
          properties: createSourcesProperties(`{${uniqueUuid().toUpperCase()}}`),
          relationships
        };
        this.contentTypes.addOverride("application/vnd.openxmlformats-officedocument.customXmlProperties+xml", "/customXml/itemProps1.xml");
      }
      this.packageParts = new PackageParts(this.contentTypes);
      this.documentWrapper = new DocumentWrapper({
        background: options.background,
        pageNumbers: options.pageNumbers
      });
      this.settings = new Settings({
        compatibilityModeVersion: options.compatabilityModeVersion,
        compatibility: options.compatibility,
        evenAndOddHeaders: options.evenAndOddHeaderAndFooters ? true : false,
        trackRevisions: (_options$features = options.features) === null || _options$features === void 0 ? void 0 : _options$features.trackRevisions,
        updateFields: (_options$features2 = options.features) === null || _options$features2 === void 0 ? void 0 : _options$features2.updateFields,
        embedFonts: ((_options$fonts = options.fonts) === null || _options$fonts === void 0 ? void 0 : _options$fonts.length) ? true : void 0,
        defaultTabStop: options.defaultTabStop,
        protection: options.protection,
        hyphenation: {
          autoHyphenation: (_options$hyphenation = options.hyphenation) === null || _options$hyphenation === void 0 ? void 0 : _options$hyphenation.autoHyphenation,
          hyphenationZone: (_options$hyphenation2 = options.hyphenation) === null || _options$hyphenation2 === void 0 ? void 0 : _options$hyphenation2.hyphenationZone,
          consecutiveHyphenLimit: (_options$hyphenation3 = options.hyphenation) === null || _options$hyphenation3 === void 0 ? void 0 : _options$hyphenation3.consecutiveHyphenLimit,
          doNotHyphenateCaps: (_options$hyphenation4 = options.hyphenation) === null || _options$hyphenation4 === void 0 ? void 0 : _options$hyphenation4.doNotHyphenateCaps
        }
      });
      this.media = new Media((extension) => this.packageParts.takePath("media", "image", extension));
      if (options.externalStyles !== void 0) {
        var _options$styles$defau, _options$styles, _options$styles2, _options$styles3;
        const given = (_options$styles$defau = (_options$styles = options.styles) === null || _options$styles === void 0 ? void 0 : _options$styles.default) !== null && _options$styles$defau !== void 0 ? _options$styles$defau : {};
        const defaultStyles = Object.entries(createDefaultStyles(given));
        const isGiven = ([key]) => given[key] !== void 0;
        const externalStyles = new ExternalStylesFactory().newInstance(options.externalStyles);
        this.styles = new Styles(_objectSpread2(_objectSpread2({}, externalStyles), {}, {
          paragraphStyles: (_options$styles2 = options.styles) === null || _options$styles2 === void 0 ? void 0 : _options$styles2.paragraphStyles,
          characterStyles: (_options$styles3 = options.styles) === null || _options$styles3 === void 0 ? void 0 : _options$styles3.characterStyles,
          importedStyles: [
            ...defaultStyles.filter((entry) => !isGiven(entry)).map(([, style]) => style),
            ...externalStyles.importedStyles,
            ...defaultStyles.filter(isGiven).map(([, style]) => style)
          ]
        }));
      } else if (options.styles) {
        const defaultStyles = new DefaultStylesFactory().newInstance(options.styles.default);
        this.styles = new Styles(_objectSpread2(_objectSpread2({}, defaultStyles), options.styles));
      } else {
        const stylesFactory = new DefaultStylesFactory();
        this.styles = new Styles(stylesFactory.newInstance());
      }
      this.addDefaultRelationships();
      for (const section of options.sections) this.addSection(section);
      if (options.footnotes) for (const key in options.footnotes) this.footnotesWrapper.View.createFootNote(parseFloat(key), options.footnotes[key].children);
      if (options.endnotes) for (const key in options.endnotes) this.endnotesWrapper.View.createEndnote(parseFloat(key), options.endnotes[key].children);
      this.fontWrapper = new FontWrapper((_options$fonts2 = options.fonts) !== null && _options$fonts2 !== void 0 ? _options$fonts2 : []);
      this.theme = new Theme(options.theme);
      this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme", "theme/theme1.xml");
      if (this.macros !== void 0) this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.microsoft.com/office/2006/relationships/vbaProject", "vbaProject.bin");
      if (this.bibliography !== void 0) this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/customXml", "../customXml/item1.xml");
    }
    addSection({ headers = {}, footers = {}, children, properties }) {
      this.documentWrapper.View.Body.addSection(_objectSpread2(_objectSpread2({}, properties), {}, {
        headerWrapperGroup: {
          default: headers.default ? this.createHeader(headers.default) : void 0,
          first: headers.first ? this.createHeader(headers.first) : void 0,
          even: headers.even ? this.createHeader(headers.even) : void 0
        },
        footerWrapperGroup: {
          default: footers.default ? this.createFooter(footers.default) : void 0,
          first: footers.first ? this.createFooter(footers.first) : void 0,
          even: footers.even ? this.createFooter(footers.even) : void 0
        }
      }));
      for (const child2 of children) this.documentWrapper.View.add(child2);
    }
    createHeader(header) {
      const wrapper = new HeaderWrapper(this.media, this.currentRelationshipId++);
      for (const child2 of header.options.children) wrapper.add(child2);
      this.addHeaderToDocument(wrapper);
      return wrapper;
    }
    createFooter(footer) {
      const wrapper = new FooterWrapper(this.media, this.currentRelationshipId++);
      for (const child2 of footer.options.children) wrapper.add(child2);
      this.addFooterToDocument(wrapper);
      return wrapper;
    }
    addHeaderToDocument(header, type = HeaderFooterReferenceType.DEFAULT) {
      this.headers.push({
        header,
        type
      });
      this.documentWrapper.Relationships.addRelationship(header.View.ReferenceId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/header", `header${this.headers.length}.xml`);
      this.contentTypes.addHeader(this.headers.length);
    }
    addFooterToDocument(footer, type = HeaderFooterReferenceType.DEFAULT) {
      this.footers.push({
        footer,
        type
      });
      this.documentWrapper.Relationships.addRelationship(footer.View.ReferenceId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer", `footer${this.footers.length}.xml`);
      this.contentTypes.addFooter(this.footers.length);
    }
    addDefaultRelationships() {
      this.fileRelationships.addRelationship(1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument", "word/document.xml");
      this.fileRelationships.addRelationship(2, "http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties", "docProps/core.xml");
      this.fileRelationships.addRelationship(3, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties", "docProps/app.xml");
      this.fileRelationships.addRelationship(4, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/custom-properties", "docProps/custom.xml");
      this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles", "styles.xml");
      this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering", "numbering.xml");
      this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/footnotes", "footnotes.xml");
      this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/endnotes", "endnotes.xml");
      this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings", "settings.xml");
      if (!this.comments.IsEmpty) {
        this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/comments", "comments.xml");
        this.contentTypes.addComments();
      }
      if (this.commentsExtended) {
        this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.microsoft.com/office/2011/relationships/commentsExtended", "commentsExtended.xml");
        this.contentTypes.addCommentsExtended();
      }
      if (this.commentsIds) {
        this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.microsoft.com/office/2016/09/relationships/commentsIds", "commentsIds.xml");
        this.contentTypes.addCommentsIds();
      }
    }
    get Document() {
      return this.documentWrapper;
    }
    get Styles() {
      return this.styles;
    }
    get CoreProperties() {
      return this.coreProperties;
    }
    get Numbering() {
      return this.numbering;
    }
    get Media() {
      return this.media;
    }
    get FileRelationships() {
      return this.fileRelationships;
    }
    get Headers() {
      return this.headers.map((item) => item.header);
    }
    get Footers() {
      return this.footers.map((item) => item.footer);
    }
    get ContentTypes() {
      return this.contentTypes;
    }
    get CustomProperties() {
      return this.customProperties;
    }
    get AppProperties() {
      return this.appProperties;
    }
    get FootNotes() {
      return this.footnotesWrapper;
    }
    get Endnotes() {
      return this.endnotesWrapper;
    }
    get Settings() {
      return this.settings;
    }
    get Comments() {
      return this.comments;
    }
    /** Extended comments part for reply threading. Undefined when no comment threads exist. */
    get CommentsExtended() {
      return this.commentsExtended;
    }
    /** Durable comment id part. Undefined when no comment carries a durableId. */
    get CommentsIds() {
      return this.commentsIds;
    }
    get FontTable() {
      return this.fontWrapper;
    }
    /** The document's theme (word/theme/theme1.xml). */
    get Theme() {
      return this.theme;
    }
    /** The parts that drawings, such as charts, add to the package when it is written. */
    get PackageParts() {
      return this.packageParts;
    }
    /**
    * The document's macros, when it has any: its VBA project (word/vbaProject.bin), the events of the document it
    * handles (word/vbaData.xml), and the project's relationships, to the events.
    */
    get Macros() {
      return this.macros;
    }
    /**
    * The document's sources, when it has a bibliography: the part they're in (customXml/item1.xml), its properties
    * (customXml/itemProps1.xml), and its relationships, to its properties.
    */
    get Bibliography() {
      return this.bibliography;
    }
  };
  var Footer = class {
    constructor(options = { children: [] }) {
      _defineProperty(this, "options", void 0);
      this.options = options;
    }
  };
  var obfuscatedStartOffset = 0;
  var obfuscatedEndOffset = 32;
  var guidSize = 32;
  var obfuscate = (buf, fontKey) => {
    const guid = fontKey.replace(/-/g, "");
    if (guid.length !== guidSize) throw new Error(`Error: Cannot extract GUID from font filename: ${fontKey}`);
    const hexNumbers = guid.replace(/(..)/g, "$1 ").trim().split(" ").map((hexString) => parseInt(hexString, 16));
    hexNumbers.reverse();
    const obfuscatedBytes = buf.slice(obfuscatedStartOffset, obfuscatedEndOffset).map((byte, i3) => byte ^ hexNumbers[i3 % hexNumbers.length]);
    const out = new Uint8Array(obfuscatedStartOffset + obfuscatedBytes.length + Math.max(0, buf.length - obfuscatedEndOffset));
    out.set(buf.slice(0, obfuscatedStartOffset));
    out.set(obfuscatedBytes, obfuscatedStartOffset);
    out.set(buf.slice(obfuscatedEndOffset), obfuscatedStartOffset + obfuscatedBytes.length);
    return out;
  };
  var Formatter = class {
    /**
    * Formats an XML component into a serializable object.
    *
    * @param input - The XML component to format
    * @param context - The context containing file state and relationships
    * @returns A serializable XML object structure
    * @throws Error if the component cannot be formatted correctly
    */
    format(input, context = { stack: [] }) {
      const output = input.prepForXml(context);
      if (output) return output;
      else throw Error("XMLComponent did not format correctly");
    }
  };
  var TAG$2 = /<(w:bookmarkStart|w:bookmarkEnd)(?=[\s/>])[^>]*>/g;
  var ID$2 = /(\sw:id=")(-?\d+)(")/;
  var createBookmarkNumbering = () => {
    let lastId = 0;
    const open = /* @__PURE__ */ new Map();
    return (xml) => xml.replace(TAG$2, (tag, name) => {
      var _open$get;
      const match = ID$2.exec(tag);
      if (!match) return tag;
      const id = Number(match[2]);
      const started = (_open$get = open.get(id)) !== null && _open$get !== void 0 ? _open$get : [];
      if (name === "w:bookmarkEnd" && started.length > 0) {
        open.set(id, started.slice(0, -1));
        return tag.replace(ID$2, `$1${started[started.length - 1]}$3`);
      }
      lastId++;
      if (name === "w:bookmarkStart") open.set(id, [...started, lastId]);
      return tag.replace(ID$2, `$1${lastId}$3`);
    });
  };
  var TAG$1 = /<(\/?)(wp:inline|wp:anchor|wp:docPr|wps:cNvPr|wpg:cNvPr|pic:cNvPr|a:stCxn|a:endCxn)(?=[\s/>])[^>]*>/g;
  var ID$1 = /(\s)id="(\d+)"/;
  var createDrawingNumbering = () => {
    let lastId = 0;
    return (xml) => {
      const newIds = /* @__PURE__ */ new Map();
      const drawings = [];
      const ends = [];
      for (const { 0: tag, 1: closing, 2: name, index: offset } of xml.matchAll(TAG$1)) {
        var _ID$exec;
        if (name === "wp:inline" || name === "wp:anchor") {
          if (closing) drawings.pop();
          else drawings.push(/* @__PURE__ */ new Map());
          continue;
        }
        const shapes = drawings[drawings.length - 1];
        const id = Number((_ID$exec = ID$1.exec(tag)) === null || _ID$exec === void 0 ? void 0 : _ID$exec[2]);
        if (closing || !shapes || !Number.isInteger(id) || name === "pic:cNvPr" && id === 0) continue;
        if (name === "a:stCxn" || name === "a:endCxn") {
          ends.push({
            offset,
            shapes,
            id
          });
          continue;
        }
        lastId++;
        newIds.set(offset, lastId);
        if (name !== "wp:docPr" && !shapes.has(id)) shapes.set(id, lastId);
      }
      for (const { offset, shapes, id } of ends) {
        const shape = shapes.get(id);
        if (shape !== void 0) newIds.set(offset, shape);
      }
      return newIds.size === 0 ? xml : xml.replace(TAG$1, (tag, _closing, _name, offset) => {
        const id = newIds.get(offset);
        return id === void 0 ? tag : tag.replace(ID$1, `$1id="${id}"`);
      });
    };
  };
  var TAG = /<w:fitText(?=[\s/>])[^>]*>/g;
  var ID = /(\sw:id=")(-\d+)(")/;
  var createFitTextNumbering = () => {
    const newIds = /* @__PURE__ */ new Map();
    return (xml) => xml.replace(TAG, (tag) => tag.replace(ID, (_match, before, id, after) => {
      var _newIds$get;
      const newId = (_newIds$get = newIds.get(Number(id))) !== null && _newIds$get !== void 0 ? _newIds$get : -(newIds.size + 1);
      newIds.set(Number(id), newId);
      return `${before}${newId}${after}`;
    }));
  };
  var PLACEHOLDER = /\{([^{}]+)\}/g;
  var replacePlaceholders = (xmlData, values) => values.size === 0 ? xmlData : xmlData.replace(PLACEHOLDER, (placeholder, key) => {
    var _values$get;
    return (_values$get = values.get(key)) !== null && _values$get !== void 0 ? _values$get : placeholder;
  });
  var findPlaceholders = (xmlData) => new Set(Array.from(xmlData.matchAll(PLACEHOLDER), ([, key]) => key));
  var ImageReplacer = class {
    /**
    * Replaces image placeholder tokens with relationship IDs.
    *
    * @param xmlData - The XML string containing image placeholders
    * @param images - The images the XML refers to, in the order their relationships are numbered
    * @param offset - Starting offset for relationship IDs
    * @returns XML string with placeholders replaced by relationship IDs
    */
    replace(xmlData, images, offset) {
      return replacePlaceholders(xmlData, new Map(images.map((image, i3) => [image.key, (offset + i3).toString()])));
    }
    /**
    * Finds the images referenced in the XML content.
    *
    * @param xmlData - The XML string to search for image references
    * @param media - The media collection to search within
    * @returns The images found in the XML, in the order they were added to the media
    */
    getMediaData(xmlData, media) {
      const placeholders = findPlaceholders(xmlData);
      return media.Entries.filter(([key]) => placeholders.has(key)).map(([key, { fileName }]) => ({
        key,
        fileName
      }));
    }
  };
  var NumberingReplacer = class {
    /**
    * Replaces numbering placeholder tokens with actual numbering IDs.
    *
    * Placeholder format: {reference-instance} where reference identifies the
    * numbering definition and instance is the specific usage.
    *
    * @param xmlData - The XML string containing numbering placeholders
    * @param concreteNumberings - Array of concrete numbering instances to replace
    * @returns XML string with placeholders replaced by numbering IDs
    */
    replace(xmlData, concreteNumberings) {
      return replacePlaceholders(xmlData, new Map(concreteNumberings.map(({ reference, instance, restartedListId, numId }) => [listKey(reference, instance, restartedListId), numId.toString()])));
    }
  };
  var formatter$4 = new Formatter();
  var xmlifyPart = (file, content, prettify, relationships, standalone = true) => stringifyXmlable(formatter$4.format(content, {
    viewWrapper: {
      View: content,
      Relationships: relationships
    },
    file,
    stack: []
  }), {
    indent: prettify,
    declaration: standalone ? {
      standalone: "yes",
      encoding: "UTF-8"
    } : { encoding: "UTF-8" }
  });
  var xmlifyPackagePart = (file, part, path, prettify) => {
    const { content } = part.options;
    if (content instanceof Uint8Array) return [{
      data: content,
      path: `word/${path}`
    }];
    if ("files" in content) return [{
      data: zipFiles(content.files.map(({ path: filePath2, content: fileContent }) => [filePath2, fileContent instanceof Uint8Array ? fileContent : xmlifyPart(file, fileContent, prettify, new Relationships())])),
      path: `word/${path}`
    }];
    const relationships = file.PackageParts.createRelationships(path);
    const data = xmlifyPart(file, content, prettify, relationships);
    const folder = path.slice(0, path.lastIndexOf("/"));
    const name = path.slice(path.lastIndexOf("/") + 1);
    return [{
      data,
      path: `word/${path}`
    }, ...relationships.RelationshipCount > 0 ? [{
      data: xmlifyPart(file, relationships, prettify, relationships, false),
      path: `word/${folder}/_rels/${name}.rels`
    }] : []];
  };
  var xmlifyPackageParts = (file, prettify, from = 0) => {
    const parts = file.PackageParts.Array.slice(from);
    if (parts.length === 0) return [];
    return [...parts.flatMap(({ part, path }) => xmlifyPackagePart(file, part, path, prettify)), ...xmlifyPackageParts(file, prettify, from + parts.length)];
  };
  var _excluded = ["PackageParts"];
  var Compiler = class {
    /**
    * Creates a new Compiler instance.
    *
    * Initializes the formatter and replacer utilities used during compilation.
    */
    constructor() {
      _defineProperty(this, "formatter", void 0);
      _defineProperty(this, "imageReplacer", void 0);
      _defineProperty(this, "numberingReplacer", void 0);
      this.formatter = new Formatter();
      this.imageReplacer = new ImageReplacer();
      this.numberingReplacer = new NumberingReplacer();
    }
    /**
    * Compiles a File object into the files of the complete OOXML package, which the Packer zips.
    *
    * This method orchestrates the entire compilation process:
    * - Converts all document components to XML
    * - Manages image and numbering placeholder replacements
    * - Creates relationship files
    * - Packages fonts and media files
    *
    * @param file - The document to compile
    * @param prettifyXml - Optional XML formatting style
    * @param overrides - Optional custom XML file overrides
    * @returns The package's files by their paths, in the order they are zipped
    */
    compile(file, prettifyXml, overrides = []) {
      const _this$xmlifyFile = this.xmlifyFile(file, prettifyXml), { PackageParts: packageParts } = _this$xmlifyFile, xmlifiedFileMapping = _objectWithoutProperties(_this$xmlifyFile, _excluded);
      const xmlifiedFiles = Object.values(xmlifiedFileMapping).flatMap((obj) => Array.isArray(obj) ? obj : [obj]);
      return new Map([
        ...xmlifiedFiles.map(({ path, data }) => [path, data]),
        ...packageParts.map(({ path, data }) => [path, data]),
        ...overrides.map(({ path, data }) => [path, data]),
        ...file.Macros === void 0 ? [] : [["word/vbaProject.bin", file.Macros.project]],
        ...file.Media.Array.map((data) => [`word/media/${data.fileName}`, data.data]),
        ...file.FontTable.files.map(({ data: buffer, fontKey }, i3) => [`word/fonts/font${i3 + 1}.odttf`, obfuscate(buffer, fontKey)])
      ]);
    }
    xmlifyFile(file, prettify) {
      var _file$Macros;
      const documentXmlData = stringifyXmlable(this.formatter.format(file.Document.View, {
        viewWrapper: file.Document,
        file,
        stack: []
      }), {
        indent: prettify,
        declaration: {
          standalone: "yes",
          encoding: "UTF-8"
        }
      });
      const commentXmlData = stringifyXmlable(this.formatter.format(file.Comments, {
        viewWrapper: {
          View: file.Comments,
          Relationships: file.Comments.Relationships
        },
        file,
        stack: []
      }), {
        indent: prettify,
        declaration: {
          standalone: "yes",
          encoding: "UTF-8"
        }
      });
      const footnoteXmlData = stringifyXmlable(this.formatter.format(file.FootNotes.View, {
        viewWrapper: file.FootNotes,
        file,
        stack: []
      }), {
        indent: prettify,
        declaration: {
          standalone: "yes",
          encoding: "UTF-8"
        }
      });
      const endnoteXmlData = stringifyXmlable(this.formatter.format(file.Endnotes.View, {
        viewWrapper: file.Endnotes,
        file,
        stack: []
      }), {
        indent: prettify,
        declaration: { encoding: "UTF-8" }
      });
      const documentRelationshipCount = file.Document.Relationships.RelationshipCount + 1;
      const commentRelationshipCount = file.Comments.Relationships.RelationshipCount + 1;
      const footnoteRelationshipCount = file.FootNotes.Relationships.RelationshipCount + 1;
      const endnoteRelationshipCount = file.Endnotes.Relationships.RelationshipCount + 1;
      const numberDrawings = createDrawingNumbering();
      const numberBookmarks = createBookmarkNumbering();
      const numberFitText = createFitTextNumbering();
      const numberIds = (xml) => numberFitText(numberBookmarks(numberDrawings(xml)));
      const documentMediaDatas = this.imageReplacer.getMediaData(documentXmlData, file.Media);
      const commentMediaDatas = this.imageReplacer.getMediaData(commentXmlData, file.Media);
      const footnoteMediaDatas = this.imageReplacer.getMediaData(footnoteXmlData, file.Media);
      const endnoteMediaDatas = this.imageReplacer.getMediaData(endnoteXmlData, file.Media);
      return _objectSpread2(_objectSpread2(_objectSpread2(_objectSpread2(_objectSpread2(_objectSpread2({
        Relationships: {
          data: (() => {
            const relationships = Relationships.copy(file.Document.Relationships);
            documentMediaDatas.forEach((mediaData, i3) => {
              relationships.addRelationship(documentRelationshipCount + i3, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${mediaData.fileName}`);
            });
            relationships.addRelationship(relationships.RelationshipCount + 1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/fontTable", "fontTable.xml");
            return stringifyXmlable(this.formatter.format(relationships, {
              viewWrapper: file.Document,
              file,
              stack: []
            }), {
              indent: prettify,
              declaration: { encoding: "UTF-8" }
            });
          })(),
          path: "word/_rels/document.xml.rels"
        },
        Document: {
          data: (() => {
            const xmlData = this.imageReplacer.replace(numberIds(documentXmlData), documentMediaDatas, documentRelationshipCount);
            return this.numberingReplacer.replace(xmlData, file.Numbering.ConcreteNumbering);
          })(),
          path: "word/document.xml"
        },
        Styles: {
          data: (() => {
            const xmlStyles = stringifyXmlable(this.formatter.format(file.Styles, {
              viewWrapper: file.Document,
              file,
              stack: []
            }), {
              indent: prettify,
              declaration: {
                standalone: "yes",
                encoding: "UTF-8"
              }
            });
            return this.numberingReplacer.replace(numberFitText(xmlStyles), file.Numbering.ConcreteNumbering);
          })(),
          path: "word/styles.xml"
        },
        Properties: {
          data: stringifyXmlable(this.formatter.format(file.CoreProperties, {
            viewWrapper: file.Document,
            file,
            stack: []
          }), {
            indent: prettify,
            declaration: {
              standalone: "yes",
              encoding: "UTF-8"
            }
          }),
          path: "docProps/core.xml"
        },
        FileRelationships: {
          data: stringifyXmlable(this.formatter.format(file.FileRelationships, {
            viewWrapper: file.Document,
            file,
            stack: []
          }), {
            indent: prettify,
            declaration: { encoding: "UTF-8" }
          }),
          path: "_rels/.rels"
        },
        HeaderRelationships: file.Headers.map((headerWrapper, index) => {
          const xmlData = stringifyXmlable(this.formatter.format(headerWrapper.View, {
            viewWrapper: headerWrapper,
            file,
            stack: []
          }), {
            indent: prettify,
            declaration: { encoding: "UTF-8" }
          });
          const mediaDatas = this.imageReplacer.getMediaData(xmlData, file.Media);
          const relationships = Relationships.copy(headerWrapper.Relationships);
          mediaDatas.forEach((mediaData, i3) => {
            relationships.addRelationship(i3, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${mediaData.fileName}`);
          });
          return {
            data: stringifyXmlable(this.formatter.format(relationships, {
              viewWrapper: headerWrapper,
              file,
              stack: []
            }), {
              indent: prettify,
              declaration: { encoding: "UTF-8" }
            }),
            path: `word/_rels/header${index + 1}.xml.rels`
          };
        }),
        FooterRelationships: file.Footers.map((footerWrapper, index) => {
          const xmlData = stringifyXmlable(this.formatter.format(footerWrapper.View, {
            viewWrapper: footerWrapper,
            file,
            stack: []
          }), {
            indent: prettify,
            declaration: { encoding: "UTF-8" }
          });
          const mediaDatas = this.imageReplacer.getMediaData(xmlData, file.Media);
          const relationships = Relationships.copy(footerWrapper.Relationships);
          mediaDatas.forEach((mediaData, i3) => {
            relationships.addRelationship(i3, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${mediaData.fileName}`);
          });
          return {
            data: stringifyXmlable(this.formatter.format(relationships, {
              viewWrapper: footerWrapper,
              file,
              stack: []
            }), {
              indent: prettify,
              declaration: { encoding: "UTF-8" }
            }),
            path: `word/_rels/footer${index + 1}.xml.rels`
          };
        }),
        Headers: file.Headers.map((headerWrapper, index) => {
          const tempXmlData = stringifyXmlable(this.formatter.format(headerWrapper.View, {
            viewWrapper: headerWrapper,
            file,
            stack: []
          }), {
            indent: prettify,
            declaration: { encoding: "UTF-8" }
          });
          const mediaDatas = this.imageReplacer.getMediaData(tempXmlData, file.Media);
          const xmlData = this.imageReplacer.replace(numberIds(tempXmlData), mediaDatas, 0);
          return {
            data: this.numberingReplacer.replace(xmlData, file.Numbering.ConcreteNumbering),
            path: `word/header${index + 1}.xml`
          };
        }),
        Footers: file.Footers.map((footerWrapper, index) => {
          const tempXmlData = stringifyXmlable(this.formatter.format(footerWrapper.View, {
            viewWrapper: footerWrapper,
            file,
            stack: []
          }), {
            indent: prettify,
            declaration: { encoding: "UTF-8" }
          });
          const mediaDatas = this.imageReplacer.getMediaData(tempXmlData, file.Media);
          const xmlData = this.imageReplacer.replace(numberIds(tempXmlData), mediaDatas, 0);
          return {
            data: this.numberingReplacer.replace(xmlData, file.Numbering.ConcreteNumbering),
            path: `word/footer${index + 1}.xml`
          };
        }),
        CustomProperties: {
          data: stringifyXmlable(this.formatter.format(file.CustomProperties, {
            viewWrapper: file.Document,
            file,
            stack: []
          }), {
            indent: prettify,
            declaration: {
              standalone: "yes",
              encoding: "UTF-8"
            }
          }),
          path: "docProps/custom.xml"
        },
        AppProperties: {
          data: stringifyXmlable(this.formatter.format(file.AppProperties, {
            viewWrapper: file.Document,
            file,
            stack: []
          }), {
            indent: prettify,
            declaration: {
              standalone: "yes",
              encoding: "UTF-8"
            }
          }),
          path: "docProps/app.xml"
        },
        FootNotes: {
          data: (() => {
            const xmlData = this.imageReplacer.replace(numberIds(footnoteXmlData), footnoteMediaDatas, footnoteRelationshipCount);
            return this.numberingReplacer.replace(xmlData, file.Numbering.ConcreteNumbering);
          })(),
          path: "word/footnotes.xml"
        },
        FootNotesRelationships: {
          data: (() => {
            const relationships = Relationships.copy(file.FootNotes.Relationships);
            footnoteMediaDatas.forEach((mediaData, i3) => {
              relationships.addRelationship(footnoteRelationshipCount + i3, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${mediaData.fileName}`);
            });
            return stringifyXmlable(this.formatter.format(relationships, {
              viewWrapper: file.FootNotes,
              file,
              stack: []
            }), {
              indent: prettify,
              declaration: { encoding: "UTF-8" }
            });
          })(),
          path: "word/_rels/footnotes.xml.rels"
        },
        Endnotes: {
          data: (() => {
            const xmlData = this.imageReplacer.replace(numberIds(endnoteXmlData), endnoteMediaDatas, endnoteRelationshipCount);
            return this.numberingReplacer.replace(xmlData, file.Numbering.ConcreteNumbering);
          })(),
          path: "word/endnotes.xml"
        },
        EndnotesRelationships: {
          data: (() => {
            const relationships = Relationships.copy(file.Endnotes.Relationships);
            endnoteMediaDatas.forEach((mediaData, i3) => {
              relationships.addRelationship(endnoteRelationshipCount + i3, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${mediaData.fileName}`);
            });
            return stringifyXmlable(this.formatter.format(relationships, {
              viewWrapper: file.Endnotes,
              file,
              stack: []
            }), {
              indent: prettify,
              declaration: { encoding: "UTF-8" }
            });
          })(),
          path: "word/_rels/endnotes.xml.rels"
        },
        Settings: {
          data: stringifyXmlable(this.formatter.format(file.Settings, {
            viewWrapper: file.Document,
            file,
            stack: []
          }), {
            indent: prettify,
            declaration: {
              standalone: "yes",
              encoding: "UTF-8"
            }
          }),
          path: "word/settings.xml"
        }
      }, file.Comments.IsEmpty ? {} : {
        Comments: {
          data: (() => {
            const xmlData = this.imageReplacer.replace(numberIds(commentXmlData), commentMediaDatas, commentRelationshipCount);
            return this.numberingReplacer.replace(xmlData, file.Numbering.ConcreteNumbering);
          })(),
          path: "word/comments.xml"
        },
        CommentsRelationships: {
          data: (() => {
            const relationships = Relationships.copy(file.Comments.Relationships);
            commentMediaDatas.forEach((mediaData, i3) => {
              relationships.addRelationship(commentRelationshipCount + i3, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${mediaData.fileName}`);
            });
            return stringifyXmlable(this.formatter.format(relationships, {
              viewWrapper: {
                View: file.Comments,
                Relationships: file.Comments.Relationships
              },
              file,
              stack: []
            }), {
              indent: prettify,
              declaration: { encoding: "UTF-8" }
            });
          })(),
          path: "word/_rels/comments.xml.rels"
        }
      }), file.CommentsExtended ? { CommentsExtended: {
        data: stringifyXmlable(this.formatter.format(file.CommentsExtended, {
          viewWrapper: {
            View: file.CommentsExtended,
            Relationships: file.Comments.Relationships
          },
          file,
          stack: []
        }), {
          indent: prettify,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "word/commentsExtended.xml"
      } } : {}), file.CommentsIds ? { CommentsIds: {
        data: stringifyXmlable(this.formatter.format(file.CommentsIds, {
          viewWrapper: {
            View: file.CommentsIds,
            Relationships: file.Comments.Relationships
          },
          file,
          stack: []
        }), {
          indent: prettify,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "word/commentsIds.xml"
      } } : {}), {}, {
        FontTable: {
          data: stringifyXmlable(this.formatter.format(file.FontTable.View, {
            viewWrapper: file.Document,
            file,
            stack: []
          }), {
            indent: prettify,
            declaration: {
              standalone: "yes",
              encoding: "UTF-8"
            }
          }),
          path: "word/fontTable.xml"
        },
        FontTableRelationships: {
          data: (() => stringifyXmlable(this.formatter.format(file.FontTable.Relationships, {
            viewWrapper: file.Document,
            file,
            stack: []
          }), {
            indent: prettify,
            declaration: { encoding: "UTF-8" }
          }))(),
          path: "word/_rels/fontTable.xml.rels"
        },
        Theme: {
          data: stringifyXmlable(this.formatter.format(file.Theme, {
            viewWrapper: file.Document,
            file,
            stack: []
          }), {
            indent: prettify,
            declaration: {
              standalone: "yes",
              encoding: "UTF-8"
            }
          }),
          path: "word/theme/theme1.xml"
        }
      }, ((_file$Macros = file.Macros) === null || _file$Macros === void 0 ? void 0 : _file$Macros.events) ? {
        MacroEvents: {
          data: stringifyXmlable(this.formatter.format(file.Macros.events, {
            viewWrapper: file.Document,
            file,
            stack: []
          }), {
            indent: prettify,
            declaration: {
              standalone: "yes",
              encoding: "UTF-8"
            }
          }),
          path: "word/vbaData.xml"
        },
        MacroRelationships: {
          data: stringifyXmlable(this.formatter.format(file.Macros.relationships, {
            viewWrapper: file.Document,
            file,
            stack: []
          }), {
            indent: prettify,
            declaration: { encoding: "UTF-8" }
          }),
          path: "word/_rels/vbaProject.bin.rels"
        }
      } : {}), file.Bibliography ? {
        BibliographySources: {
          data: stringifyXmlable(this.formatter.format(file.Bibliography.sources, {
            viewWrapper: file.Document,
            file,
            stack: []
          }), {
            indent: prettify,
            declaration: {
              standalone: "yes",
              encoding: "UTF-8"
            }
          }),
          path: "customXml/item1.xml"
        },
        BibliographySourcesProperties: {
          data: stringifyXmlable(this.formatter.format(file.Bibliography.properties, {
            viewWrapper: file.Document,
            file,
            stack: []
          }), {
            indent: prettify,
            declaration: {
              standalone: "no",
              encoding: "UTF-8"
            }
          }),
          path: "customXml/itemProps1.xml"
        },
        BibliographySourcesRelationships: {
          data: stringifyXmlable(this.formatter.format(file.Bibliography.relationships, {
            viewWrapper: file.Document,
            file,
            stack: []
          }), {
            indent: prettify,
            declaration: {
              standalone: "yes",
              encoding: "UTF-8"
            }
          }),
          path: "customXml/_rels/item1.xml.rels"
        }
      } : {}), {}, {
        PackageParts: xmlifyPackageParts(file, prettify),
        Numbering: {
          data: numberFitText(stringifyXmlable(this.formatter.format(file.Numbering, {
            viewWrapper: file.Document,
            file,
            stack: []
          }), {
            indent: prettify,
            declaration: {
              standalone: "yes",
              encoding: "UTF-8"
            }
          })),
          path: "word/numbering.xml"
        },
        ContentTypes: {
          data: stringifyXmlable(this.formatter.format(file.ContentTypes, {
            viewWrapper: file.Document,
            file,
            stack: []
          }), {
            indent: prettify,
            declaration: { encoding: "UTF-8" }
          }),
          path: "[Content_Types].xml"
        }
      });
    }
  };
  var import_events = (/* @__PURE__ */ __commonJSMin(((exports, module) => {
    var R2 = typeof Reflect === "object" ? Reflect : null;
    var ReflectApply = R2 && typeof R2.apply === "function" ? R2.apply : function ReflectApply2(target, receiver, args) {
      return Function.prototype.apply.call(target, receiver, args);
    };
    var ReflectOwnKeys;
    if (R2 && typeof R2.ownKeys === "function") ReflectOwnKeys = R2.ownKeys;
    else if (Object.getOwnPropertySymbols) ReflectOwnKeys = function ReflectOwnKeys2(target) {
      return Object.getOwnPropertyNames(target).concat(Object.getOwnPropertySymbols(target));
    };
    else ReflectOwnKeys = function ReflectOwnKeys2(target) {
      return Object.getOwnPropertyNames(target);
    };
    function ProcessEmitWarning(warning) {
      if (console && console.warn) console.warn(warning);
    }
    var NumberIsNaN = Number.isNaN || function NumberIsNaN2(value) {
      return value !== value;
    };
    function EventEmitter() {
      EventEmitter.init.call(this);
    }
    module.exports = EventEmitter;
    module.exports.once = once;
    EventEmitter.EventEmitter = EventEmitter;
    EventEmitter.prototype._events = void 0;
    EventEmitter.prototype._eventsCount = 0;
    EventEmitter.prototype._maxListeners = void 0;
    var defaultMaxListeners = 10;
    function checkListener(listener) {
      if (typeof listener !== "function") throw new TypeError('The "listener" argument must be of type Function. Received type ' + typeof listener);
    }
    Object.defineProperty(EventEmitter, "defaultMaxListeners", {
      enumerable: true,
      get: function() {
        return defaultMaxListeners;
      },
      set: function(arg) {
        if (typeof arg !== "number" || arg < 0 || NumberIsNaN(arg)) throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + arg + ".");
        defaultMaxListeners = arg;
      }
    });
    EventEmitter.init = function() {
      if (this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) {
        this._events = /* @__PURE__ */ Object.create(null);
        this._eventsCount = 0;
      }
      this._maxListeners = this._maxListeners || void 0;
    };
    EventEmitter.prototype.setMaxListeners = function setMaxListeners(n) {
      if (typeof n !== "number" || n < 0 || NumberIsNaN(n)) throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + n + ".");
      this._maxListeners = n;
      return this;
    };
    function _getMaxListeners(that) {
      if (that._maxListeners === void 0) return EventEmitter.defaultMaxListeners;
      return that._maxListeners;
    }
    EventEmitter.prototype.getMaxListeners = function getMaxListeners() {
      return _getMaxListeners(this);
    };
    EventEmitter.prototype.emit = function emit(type) {
      var args = [];
      for (var i3 = 1; i3 < arguments.length; i3++) args.push(arguments[i3]);
      var doError = type === "error";
      var events = this._events;
      if (events !== void 0) doError = doError && events.error === void 0;
      else if (!doError) return false;
      if (doError) {
        var er;
        if (args.length > 0) er = args[0];
        if (er instanceof Error) throw er;
        var err3 = /* @__PURE__ */ new Error("Unhandled error." + (er ? " (" + er.message + ")" : ""));
        err3.context = er;
        throw err3;
      }
      var handler = events[type];
      if (handler === void 0) return false;
      if (typeof handler === "function") ReflectApply(handler, this, args);
      else {
        var len = handler.length;
        var listeners = arrayClone(handler, len);
        for (var i3 = 0; i3 < len; ++i3) ReflectApply(listeners[i3], this, args);
      }
      return true;
    };
    function _addListener(target, type, listener, prepend) {
      var m;
      var events;
      var existing;
      checkListener(listener);
      events = target._events;
      if (events === void 0) {
        events = target._events = /* @__PURE__ */ Object.create(null);
        target._eventsCount = 0;
      } else {
        if (events.newListener !== void 0) {
          target.emit("newListener", type, listener.listener ? listener.listener : listener);
          events = target._events;
        }
        existing = events[type];
      }
      if (existing === void 0) {
        existing = events[type] = listener;
        ++target._eventsCount;
      } else {
        if (typeof existing === "function") existing = events[type] = prepend ? [listener, existing] : [existing, listener];
        else if (prepend) existing.unshift(listener);
        else existing.push(listener);
        m = _getMaxListeners(target);
        if (m > 0 && existing.length > m && !existing.warned) {
          existing.warned = true;
          var w = /* @__PURE__ */ new Error("Possible EventEmitter memory leak detected. " + existing.length + " " + String(type) + " listeners added. Use emitter.setMaxListeners() to increase limit");
          w.name = "MaxListenersExceededWarning";
          w.emitter = target;
          w.type = type;
          w.count = existing.length;
          ProcessEmitWarning(w);
        }
      }
      return target;
    }
    EventEmitter.prototype.addListener = function addListener(type, listener) {
      return _addListener(this, type, listener, false);
    };
    EventEmitter.prototype.on = EventEmitter.prototype.addListener;
    EventEmitter.prototype.prependListener = function prependListener(type, listener) {
      return _addListener(this, type, listener, true);
    };
    function onceWrapper() {
      if (!this.fired) {
        this.target.removeListener(this.type, this.wrapFn);
        this.fired = true;
        if (arguments.length === 0) return this.listener.call(this.target);
        return this.listener.apply(this.target, arguments);
      }
    }
    function _onceWrap(target, type, listener) {
      var state = {
        fired: false,
        wrapFn: void 0,
        target,
        type,
        listener
      };
      var wrapped = onceWrapper.bind(state);
      wrapped.listener = listener;
      state.wrapFn = wrapped;
      return wrapped;
    }
    EventEmitter.prototype.once = function once2(type, listener) {
      checkListener(listener);
      this.on(type, _onceWrap(this, type, listener));
      return this;
    };
    EventEmitter.prototype.prependOnceListener = function prependOnceListener(type, listener) {
      checkListener(listener);
      this.prependListener(type, _onceWrap(this, type, listener));
      return this;
    };
    EventEmitter.prototype.removeListener = function removeListener(type, listener) {
      var list, events, position, i3, originalListener;
      checkListener(listener);
      events = this._events;
      if (events === void 0) return this;
      list = events[type];
      if (list === void 0) return this;
      if (list === listener || list.listener === listener) {
        if (--this._eventsCount === 0) this._events = /* @__PURE__ */ Object.create(null);
        else {
          delete events[type];
          if (events.removeListener) this.emit("removeListener", type, list.listener || listener);
        }
      } else if (typeof list !== "function") {
        position = -1;
        for (i3 = list.length - 1; i3 >= 0; i3--) if (list[i3] === listener || list[i3].listener === listener) {
          originalListener = list[i3].listener;
          position = i3;
          break;
        }
        if (position < 0) return this;
        if (position === 0) list.shift();
        else spliceOne(list, position);
        if (list.length === 1) events[type] = list[0];
        if (events.removeListener !== void 0) this.emit("removeListener", type, originalListener || listener);
      }
      return this;
    };
    EventEmitter.prototype.off = EventEmitter.prototype.removeListener;
    EventEmitter.prototype.removeAllListeners = function removeAllListeners(type) {
      var listeners, events = this._events, i3;
      if (events === void 0) return this;
      if (events.removeListener === void 0) {
        if (arguments.length === 0) {
          this._events = /* @__PURE__ */ Object.create(null);
          this._eventsCount = 0;
        } else if (events[type] !== void 0) {
          if (--this._eventsCount === 0) this._events = /* @__PURE__ */ Object.create(null);
          else delete events[type];
        }
        return this;
      }
      if (arguments.length === 0) {
        var keys = Object.keys(events);
        var key;
        for (i3 = 0; i3 < keys.length; ++i3) {
          key = keys[i3];
          if (key === "removeListener") continue;
          this.removeAllListeners(key);
        }
        this.removeAllListeners("removeListener");
        this._events = /* @__PURE__ */ Object.create(null);
        this._eventsCount = 0;
        return this;
      }
      listeners = events[type];
      if (typeof listeners === "function") this.removeListener(type, listeners);
      else if (listeners !== void 0) for (i3 = listeners.length - 1; i3 >= 0; i3--) this.removeListener(type, listeners[i3]);
      return this;
    };
    function _listeners(target, type, unwrap) {
      var events = target._events;
      if (events === void 0) return [];
      var evlistener = events[type];
      if (evlistener === void 0) return [];
      if (typeof evlistener === "function") return unwrap ? [evlistener.listener || evlistener] : [evlistener];
      return unwrap ? unwrapListeners(evlistener) : arrayClone(evlistener, evlistener.length);
    }
    EventEmitter.prototype.listeners = function listeners(type) {
      return _listeners(this, type, true);
    };
    EventEmitter.prototype.rawListeners = function rawListeners(type) {
      return _listeners(this, type, false);
    };
    EventEmitter.listenerCount = function(emitter, type) {
      if (typeof emitter.listenerCount === "function") return emitter.listenerCount(type);
      else return listenerCount.call(emitter, type);
    };
    EventEmitter.prototype.listenerCount = listenerCount;
    function listenerCount(type) {
      var events = this._events;
      if (events !== void 0) {
        var evlistener = events[type];
        if (typeof evlistener === "function") return 1;
        else if (evlistener !== void 0) return evlistener.length;
      }
      return 0;
    }
    EventEmitter.prototype.eventNames = function eventNames() {
      return this._eventsCount > 0 ? ReflectOwnKeys(this._events) : [];
    };
    function arrayClone(arr, n) {
      var copy = new Array(n);
      for (var i3 = 0; i3 < n; ++i3) copy[i3] = arr[i3];
      return copy;
    }
    function spliceOne(list, index) {
      for (; index + 1 < list.length; index++) list[index] = list[index + 1];
      list.pop();
    }
    function unwrapListeners(arr) {
      var ret = new Array(arr.length);
      for (var i3 = 0; i3 < ret.length; ++i3) ret[i3] = arr[i3].listener || arr[i3];
      return ret;
    }
    function once(emitter, name) {
      return new Promise(function(resolve, reject) {
        function errorListener(err3) {
          emitter.removeListener(name, resolver);
          reject(err3);
        }
        function resolver() {
          if (typeof emitter.removeListener === "function") emitter.removeListener("error", errorListener);
          resolve([].slice.call(arguments));
        }
        eventTargetAgnosticAddListener(emitter, name, resolver, { once: true });
        if (name !== "error") addErrorHandlerIfEventEmitter(emitter, errorListener, { once: true });
      });
    }
    function addErrorHandlerIfEventEmitter(emitter, handler, flags) {
      if (typeof emitter.on === "function") eventTargetAgnosticAddListener(emitter, "error", handler, flags);
    }
    function eventTargetAgnosticAddListener(emitter, name, listener, flags) {
      if (typeof emitter.on === "function") {
        if (flags.once) emitter.once(name, listener);
        else emitter.on(name, listener);
      } else if (typeof emitter.addEventListener === "function") emitter.addEventListener(name, function wrapListener(arg) {
        if (flags.once) emitter.removeEventListener(name, wrapListener);
        listener(arg);
      });
      else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof emitter);
    }
  })))();
  var Stream = class extends import_events.EventEmitter {
    pipe(destination, options) {
      const source = this;
      const dest = destination;
      const ondata = (chunk) => {
        if (dest.writable) {
          if (false === dest.write(chunk) && source.pause) source.pause();
        }
      };
      source.on("data", ondata);
      const ondrain = () => {
        if (source.readable && source.resume) source.resume();
      };
      dest.on("drain", ondrain);
      if (!dest._isStdio && (!options || options.end !== false)) {
        source.on("end", onend);
        source.on("close", onclose);
      }
      let didOnEnd = false;
      function onend() {
        if (didOnEnd) return;
        didOnEnd = true;
        dest.end();
      }
      function onclose() {
        if (didOnEnd) return;
        didOnEnd = true;
        if (typeof dest.destroy === "function") dest.destroy();
      }
      function onerror(error) {
        cleanup();
        if (import_events.EventEmitter.listenerCount(this, "error") === 0) throw error;
      }
      source.on("error", onerror);
      dest.on("error", onerror);
      function cleanup() {
        source.removeListener("data", ondata);
        dest.removeListener("drain", ondrain);
        source.removeListener("end", onend);
        source.removeListener("close", onclose);
        source.removeListener("error", onerror);
        dest.removeListener("error", onerror);
        source.removeListener("end", cleanup);
        source.removeListener("close", cleanup);
        dest.removeListener("close", cleanup);
      }
      source.on("end", cleanup);
      source.on("close", cleanup);
      dest.on("close", cleanup);
      dest.emit("pipe", source);
      return dest;
    }
  };
  function asyncGeneratorStep(n, t, e, r, o, a, c) {
    try {
      var i3 = n[a](c), u = i3.value;
    } catch (n2) {
      e(n2);
      return;
    }
    i3.done ? t(u) : Promise.resolve(u).then(r, o);
  }
  function _asyncToGenerator(n) {
    return function() {
      var t = this, e = arguments;
      return new Promise(function(r, o) {
        var a = n.apply(t, e);
        function _next(n2) {
          asyncGeneratorStep(a, r, o, _next, _throw, "next", n2);
        }
        function _throw(n2) {
          asyncGeneratorStep(a, r, o, _next, _throw, "throw", n2);
        }
        _next(void 0);
      });
    };
  }
  var PrettifyType = {
    /** No prettification (smallest file size) */
    NONE: "",
    /** Indent with 2 spaces */
    WITH_2_BLANKS: "  ",
    /** Indent with 4 spaces */
    WITH_4_BLANKS: "    ",
    /** Indent with tab character */
    WITH_TAB: "	"
  };
  var convertPrettifyType = (prettify) => prettify === true ? PrettifyType.WITH_2_BLANKS : prettify === false ? void 0 : prettify;
  var mimeTypeOf = (file) => file.Macros === void 0 ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document" : "application/vnd.ms-word.document.macroEnabled.12";
  var Packer = class Packer2 {
    /**
    * Exports a document to the specified output format.
    *
    * @param file - The document to export
    * @param type - The output format type (e.g., "nodebuffer", "blob", "string")
    * @param prettify - Whether to prettify the XML output (boolean or PrettifyType)
    * @param overrides - Optional array of file overrides for custom XML content
    * @returns A promise resolving to the exported document in the specified format
    */
    static pack(_x, _x2, _x3) {
      var _this = this;
      return _asyncToGenerator(function* (file, type, prettify, overrides = []) {
        return zipOutput(zipFiles(_this.compiler.compile(file, convertPrettifyType(prettify), overrides)), type, mimeTypeOf(file));
      }).apply(this, arguments);
    }
    /**
    * Exports a document to a string representation.
    *
    * @param file - The document to export
    * @param prettify - Whether to prettify the XML output
    * @param overrides - Optional array of file overrides
    * @returns A promise resolving to the document as a string
    */
    static toString(file, prettify, overrides = []) {
      return Packer2.pack(file, "string", prettify, overrides);
    }
    /**
    * Exports a document to a Node.js Buffer.
    *
    * @param file - The document to export
    * @param prettify - Whether to prettify the XML output
    * @param overrides - Optional array of file overrides
    * @returns A promise resolving to the document as a Buffer
    */
    static toBuffer(file, prettify, overrides = []) {
      return Packer2.pack(file, "nodebuffer", prettify, overrides);
    }
    /**
    * Exports a document to a base64-encoded string.
    *
    * @param file - The document to export
    * @param prettify - Whether to prettify the XML output
    * @param overrides - Optional array of file overrides
    * @returns A promise resolving to the document as a base64 string
    */
    static toBase64String(file, prettify, overrides = []) {
      return Packer2.pack(file, "base64", prettify, overrides);
    }
    /**
    * Exports a document to a Blob (for browser environments).
    *
    * @param file - The document to export
    * @param prettify - Whether to prettify the XML output
    * @param overrides - Optional array of file overrides
    * @returns A promise resolving to the document as a Blob
    */
    static toBlob(file, prettify, overrides = []) {
      return Packer2.pack(file, "blob", prettify, overrides);
    }
    /**
    * Exports a document to an ArrayBuffer.
    *
    * @param file - The document to export
    * @param prettify - Whether to prettify the XML output
    * @param overrides - Optional array of file overrides
    * @returns A promise resolving to the document as an ArrayBuffer
    */
    static toArrayBuffer(file, prettify, overrides = []) {
      return Packer2.pack(file, "arraybuffer", prettify, overrides);
    }
    /**
    * Exports a document to a Node.js Stream.
    *
    * The stream gives the document as one Node.js Buffer, then ends. Where there's no Buffer, as in a browser, it
    * emits an `error` event instead, so use `toBlob` there.
    *
    * @param file - The document to export
    * @param prettify - Whether to prettify the XML output
    * @param overrides - Optional array of file overrides
    * @returns A readable stream containing the document data
    */
    static toStream(file, prettify, overrides = []) {
      const stream = new Stream();
      const files = this.compiler.compile(file, convertPrettifyType(prettify), overrides);
      new Promise((resolve) => setTimeout(resolve)).then(() => zipOutput(zipFiles(files), "nodebuffer", mimeTypeOf(file))).then((data) => {
        stream.emit("data", data);
        stream.emit("end");
      }, (error) => stream.emit("error", error));
      return stream;
    }
  };
  _defineProperty(Packer, "compiler", new Compiler());
  var bookmarkIdOf = (element) => {
    var _element$attributes;
    if (element.name !== "w:bookmarkStart" && element.name !== "w:bookmarkEnd") return;
    const id = Number((_element$attributes = element.attributes) === null || _element$attributes === void 0 ? void 0 : _element$attributes["w:id"]);
    return Number.isInteger(id) ? id : void 0;
  };
  var findBookmarkIds = (element) => {
    var _element$elements;
    const id = bookmarkIdOf(element);
    return [...id === void 0 ? [] : [id], ...((_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : []).flatMap(findBookmarkIds)];
  };
  var renumberBookmarksAvoiding = (idsInDocument) => {
    const newIds = /* @__PURE__ */ new Map();
    let highestId = idsInDocument.reduce((highest, id) => Math.max(highest, id), 0);
    const newIdFor = (id) => {
      const knownId = newIds.get(id);
      if (knownId !== void 0) return knownId;
      highestId++;
      newIds.set(id, highestId);
      return highestId;
    };
    const renumber = (element) => {
      const id = bookmarkIdOf(element);
      return _objectSpread2(_objectSpread2(_objectSpread2({}, element), id === void 0 ? {} : { attributes: _objectSpread2(_objectSpread2({}, element.attributes), {}, { "w:id": String(newIdFor(id)) }) }), element.elements === void 0 ? {} : { elements: element.elements.map(renumber) });
    };
    return (elements) => elements.map(renumber);
  };
  var formatter$3 = new Formatter();
  var decodeUtf8 = (bytes) => new TextDecoder("utf-8", { ignoreBOM: true }).decode(bytes);
  var toJson = (xmlData) => {
    return parseXml(xmlData, { keepWhitespaceText: true });
  };
  var createTextElementContents = (text) => {
    var _textJson$elements$0$;
    return (_textJson$elements$0$ = toJson(stringifyXmlable(formatter$3.format(new Text({ text })))).elements[0].elements) !== null && _textJson$elements$0$ !== void 0 ? _textJson$elements$0$ : [];
  };
  var patchSpaceAttribute = (element) => _objectSpread2(_objectSpread2({}, element), {}, { attributes: { "xml:space": "preserve" } });
  var getFirstLevelElements = (relationships, id) => {
    var _relationships$elemen, _parent$elements;
    const parent = (_relationships$elemen = relationships.elements) === null || _relationships$elemen === void 0 ? void 0 : _relationships$elemen.find((e) => e.name === id);
    if (parent === void 0) return [];
    (_parent$elements = parent.elements) !== null && _parent$elements !== void 0 || (parent.elements = []);
    return parent.elements;
  };
  var checkPlaceholderDelimiters = (delimiters) => {
    if (!(delimiters === null || delimiters === void 0 ? void 0 : delimiters.start.trim()) || !(delimiters === null || delimiters === void 0 ? void 0 : delimiters.end.trim())) throw new Error("Both start and end delimiters must be non-empty strings.");
  };
  var appendContentType = (element, contentType, extension) => {
    const relationshipElements = getFirstLevelElements(element, "Types");
    if (relationshipElements.some((el) => {
      var _el$attributes, _el$attributes2;
      return el.type === "element" && el.name === "Default" && (el === null || el === void 0 || (_el$attributes = el.attributes) === null || _el$attributes === void 0 ? void 0 : _el$attributes.ContentType) === contentType && (el === null || el === void 0 || (_el$attributes2 = el.attributes) === null || _el$attributes2 === void 0 ? void 0 : _el$attributes2.Extension) === extension;
    })) return;
    relationshipElements.push({
      attributes: {
        ContentType: contentType,
        Extension: extension
      },
      name: "Default",
      type: "element"
    });
  };
  var appendContentTypeOverride = (element, contentType, partName) => {
    const contentTypeElements = getFirstLevelElements(element, "Types");
    if (contentTypeElements.some((el) => {
      var _el$attributes3;
      return el.type === "element" && el.name === "Override" && ((_el$attributes3 = el.attributes) === null || _el$attributes3 === void 0 ? void 0 : _el$attributes3.PartName) === partName;
    })) return;
    contentTypeElements.push({
      attributes: {
        ContentType: contentType,
        PartName: partName
      },
      name: "Override",
      type: "element"
    });
  };
  var removeContentTypeOverride = (element, partName) => {
    var _element$elements;
    const types = (_element$elements = element.elements) === null || _element$elements === void 0 ? void 0 : _element$elements.find((el) => el.name === "Types");
    if ((types === null || types === void 0 ? void 0 : types.elements) === void 0) return;
    types.elements = types.elements.filter((el) => {
      var _el$attributes$PartNa, _el$attributes4;
      return !(el.name === "Override" && String((_el$attributes$PartNa = (_el$attributes4 = el.attributes) === null || _el$attributes4 === void 0 ? void 0 : _el$attributes4.PartName) !== null && _el$attributes$PartNa !== void 0 ? _el$attributes$PartNa : "").toLowerCase() === partName.toLowerCase());
    });
  };
  var getIdFromRelationshipId = (relationshipId) => {
    const output = parseInt(relationshipId.substring(3), 10);
    return isNaN(output) ? 0 : output;
  };
  var getNextRelationshipIndex = (relationships) => {
    return getFirstLevelElements(relationships, "Relationships").map((e) => {
      var _e$attributes$Id$toSt, _e$attributes;
      return getIdFromRelationshipId((_e$attributes$Id$toSt = (_e$attributes = e.attributes) === null || _e$attributes === void 0 || (_e$attributes = _e$attributes.Id) === null || _e$attributes === void 0 ? void 0 : _e$attributes.toString()) !== null && _e$attributes$Id$toSt !== void 0 ? _e$attributes$Id$toSt : "");
    }).reduce((acc, curr) => Math.max(acc, curr), 0) + 1;
  };
  var appendRelationship = (relationships, id, type, target, targetMode) => {
    const relationshipElements = getFirstLevelElements(relationships, "Relationships");
    relationshipElements.push({
      attributes: {
        Id: `rId${id}`,
        Type: type,
        Target: target,
        TargetMode: targetMode
      },
      name: "Relationship",
      type: "element"
    });
    return relationshipElements;
  };
  var createRelationshipFile = () => ({
    declaration: { attributes: {
      version: "1.0",
      encoding: "UTF-8",
      standalone: "yes"
    } },
    elements: [{
      type: "element",
      name: "Relationships",
      attributes: { xmlns: "http://schemas.openxmlformats.org/package/2006/relationships" },
      elements: []
    }]
  });
  var CORE_PROPERTIES_RELATIONSHIP_TYPE = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties";
  var CORE_PROPERTIES_CONTENT_TYPE = "application/vnd.openxmlformats-package.core-properties+xml";
  var PACKAGE_RELATIONSHIPS_PATH = "_rels/.rels";
  var CORE_PROPERTIES_PATH = "docProps/core.xml";
  var NAMESPACES = {
    cp: "http://schemas.openxmlformats.org/package/2006/metadata/core-properties",
    dc: "http://purl.org/dc/elements/1.1/"
  };
  var ELEMENTS = {
    title: {
      namespace: "dc",
      name: "title"
    },
    subject: {
      namespace: "dc",
      name: "subject"
    },
    creator: {
      namespace: "dc",
      name: "creator"
    },
    keywords: {
      namespace: "cp",
      name: "keywords"
    },
    description: {
      namespace: "dc",
      name: "description"
    },
    lastModifiedBy: {
      namespace: "cp",
      name: "lastModifiedBy"
    },
    revision: {
      namespace: "cp",
      name: "revision"
    }
  };
  var textOf = (value) => value === "" ? [] : [{
    type: "text",
    text: String(value)
  }];
  var localName = (element) => {
    var _element$name;
    return (_element$name = element.name) === null || _element$name === void 0 ? void 0 : _element$name.slice(element.name.indexOf(":") + 1);
  };
  var prefixOf = (root, namespace) => {
    var _Object$entries$find;
    const declaration = (_Object$entries$find = Object.entries(_objectSpread2({}, root.attributes)).find(([name, value]) => (name === "xmlns" || name.startsWith("xmlns:")) && value === NAMESPACES[namespace])) === null || _Object$entries$find === void 0 ? void 0 : _Object$entries$find[0];
    if (declaration === void 0) {
      root.attributes = _objectSpread2(_objectSpread2({}, root.attributes), {}, { [`xmlns:${namespace}`]: NAMESPACES[namespace] });
      return `${namespace}:`;
    }
    return declaration === "xmlns" ? "" : `${declaration.slice(6)}:`;
  };
  var decode = (bytes) => {
    const encoding = bytes[0] === 255 && bytes[1] === 254 ? "utf-16le" : bytes[0] === 254 && bytes[1] === 255 ? "utf-16be" : "utf-8";
    return new TextDecoder(encoding).decode(bytes);
  };
  var readPart = (parts, binaryParts, path) => {
    var _part$declaration;
    const bytes = binaryParts.get(path);
    if (bytes === void 0) return parts.get(path);
    const part = toJson(decode(bytes));
    if ((_part$declaration = part.declaration) === null || _part$declaration === void 0 ? void 0 : _part$declaration.attributes) part.declaration.attributes.encoding = "UTF-8";
    binaryParts.delete(path);
    parts.set(path, part);
    return part;
  };
  var corePropertiesPathOf = (parts) => {
    var _parts$get, _getFirstLevelElement;
    const relationships = (_parts$get = parts.get(PACKAGE_RELATIONSHIPS_PATH)) !== null && _parts$get !== void 0 ? _parts$get : createRelationshipFile();
    const target = (_getFirstLevelElement = getFirstLevelElements(relationships, "Relationships").find((relationship) => {
      var _relationship$attribu;
      return ((_relationship$attribu = relationship.attributes) === null || _relationship$attribu === void 0 ? void 0 : _relationship$attribu.Type) === CORE_PROPERTIES_RELATIONSHIP_TYPE;
    })) === null || _getFirstLevelElement === void 0 || (_getFirstLevelElement = _getFirstLevelElement.attributes) === null || _getFirstLevelElement === void 0 ? void 0 : _getFirstLevelElement.Target;
    if (typeof target === "string") return resolveTarget("", target);
    appendRelationship(relationships, getNextRelationshipIndex(relationships), CORE_PROPERTIES_RELATIONSHIP_TYPE, CORE_PROPERTIES_PATH);
    parts.set(PACKAGE_RELATIONSHIPS_PATH, relationships);
    return CORE_PROPERTIES_PATH;
  };
  var patchCoreProperties = (parts, binaryParts, properties, { addContentTypeOverride }) => {
    var _part$elements, _root$elements;
    const path = corePropertiesPathOf(parts);
    const existing = readPart(parts, binaryParts, path);
    const part = existing !== null && existing !== void 0 ? existing : {
      declaration: { attributes: {
        version: "1.0",
        encoding: "UTF-8",
        standalone: "yes"
      } },
      elements: [{
        type: "element",
        name: "cp:coreProperties",
        attributes: { "xmlns:cp": NAMESPACES.cp },
        elements: []
      }]
    };
    if (existing === void 0) {
      parts.set(path, part);
      addContentTypeOverride(CORE_PROPERTIES_CONTENT_TYPE, `/${path}`);
    }
    const root = (_part$elements = part.elements) === null || _part$elements === void 0 ? void 0 : _part$elements.find((element) => localName(element) === "coreProperties");
    if (root === void 0) throw new Error(`Could not find the core properties in ${path}`);
    (_root$elements = root.elements) !== null && _root$elements !== void 0 || (root.elements = []);
    for (const [key, { namespace, name }] of Object.entries(ELEMENTS)) {
      const value = properties[key];
      if (value === void 0) continue;
      const element = root.elements.find((item) => localName(item) === name);
      if (element) element.elements = textOf(value);
      else root.elements.push({
        type: "element",
        name: `${prefixOf(root, namespace)}${name}`,
        elements: textOf(value)
      });
    }
  };
  var DRAWINGS = /* @__PURE__ */ new Set(["wp:inline", "wp:anchor"]);
  var ID_ELEMENTS = /* @__PURE__ */ new Set([
    "wp:docPr",
    "wps:cNvPr",
    "wpg:cNvPr",
    "pic:cNvPr"
  ]);
  var REFERENCE_ELEMENTS = /* @__PURE__ */ new Set(["a:stCxn", "a:endCxn"]);
  var idOf$1 = (element, names) => {
    var _element$name, _element$attributes;
    if (!names.has((_element$name = element.name) !== null && _element$name !== void 0 ? _element$name : "")) return;
    const id = Number((_element$attributes = element.attributes) === null || _element$attributes === void 0 ? void 0 : _element$attributes.id);
    return Number.isInteger(id) && !(element.name === "pic:cNvPr" && id === 0) ? id : void 0;
  };
  var findDrawingIds = (element) => {
    var _element$elements;
    const id = idOf$1(element, ID_ELEMENTS);
    return [...id === void 0 ? [] : [id], ...((_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : []).flatMap(findDrawingIds)];
  };
  var ownIdsOf = (drawing) => {
    const idsIn = (element) => {
      var _element$elements2;
      const id = idOf$1(element, ID_ELEMENTS);
      return [...id === void 0 ? [] : [id], ...((_element$elements2 = element.elements) !== null && _element$elements2 !== void 0 ? _element$elements2 : []).flatMap((child2) => {
        var _child$name;
        return DRAWINGS.has((_child$name = child2.name) !== null && _child$name !== void 0 ? _child$name : "") ? [] : idsIn(child2);
      })];
    };
    return idsIn(drawing);
  };
  var renumberDrawingsAvoiding = (idsInDocument) => {
    let highestId = idsInDocument.reduce((highest, id) => Math.max(highest, id), 0);
    const renumberDrawing = (drawing) => {
      const newIds = new Map([...new Set(ownIdsOf(drawing))].map((id) => [id, ++highestId]));
      const renumberIn = (element) => {
        var _element$name2, _idOf;
        if (element !== drawing && DRAWINGS.has((_element$name2 = element.name) !== null && _element$name2 !== void 0 ? _element$name2 : "")) return renumberDrawing(element);
        const id = (_idOf = idOf$1(element, ID_ELEMENTS)) !== null && _idOf !== void 0 ? _idOf : idOf$1(element, REFERENCE_ELEMENTS);
        const newId = id === void 0 ? void 0 : newIds.get(id);
        return _objectSpread2(_objectSpread2(_objectSpread2({}, element), newId === void 0 ? {} : { attributes: _objectSpread2(_objectSpread2({}, element.attributes), {}, { id: String(newId) }) }), element.elements === void 0 ? {} : { elements: element.elements.map(renumberIn) });
      };
      return renumberIn(drawing);
    };
    const renumber = (element) => {
      var _element$name3;
      return DRAWINGS.has((_element$name3 = element.name) !== null && _element$name3 !== void 0 ? _element$name3 : "") ? renumberDrawing(element) : _objectSpread2(_objectSpread2({}, element), element.elements === void 0 ? {} : { elements: element.elements.map(renumber) });
    };
    return (elements) => elements.map(renumber);
  };
  var PatchType = {
    /** Replace entire file-level elements (e.g., whole paragraphs) */
    DOCUMENT: "file",
    /** Replace content within paragraphs (inline replacement) */
    PARAGRAPH: "paragraph",
    /**
    * Repeat the rows of a table that hold the placeholder's fields, such as `{{items.name}}`, once for each row of
    * data. See {@link TableRowsPatch}
    */
    TABLE_ROWS: "tableRows",
    /**
    * Change a drawing whose alt text holds the placeholder, and the parts it refers to, such as the data of a chart made
    * in Word. See {@link DrawingPatch}
    */
    DRAWING: "drawing"
  };
  var DRAWING_PROPERTIES = /* @__PURE__ */ new Map([
    ["wp:inline", "wp:docPr"],
    ["wp:anchor", "wp:docPr"],
    ["wpg:graphicFrame", "wpg:cNvPr"],
    ["wpc:graphicFrame", "wpg:cNvPr"]
  ]);
  var findDrawings = (element) => {
    var _element$elements;
    return ((_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : []).flatMap((child2) => {
      var _child$elements;
      const name = child2.name === void 0 ? void 0 : DRAWING_PROPERTIES.get(child2.name);
      const properties = name === void 0 ? void 0 : (_child$elements = child2.elements) === null || _child$elements === void 0 ? void 0 : _child$elements.find((e) => e.name === name);
      return [...properties ? [{
        element: child2,
        properties
      }] : [], ...findDrawings(child2)];
    });
  };
  var altTextOf = (properties) => {
    var _properties$attribute, _properties$attribute2;
    return [(_properties$attribute = properties.attributes) === null || _properties$attribute === void 0 ? void 0 : _properties$attribute.descr, (_properties$attribute2 = properties.attributes) === null || _properties$attribute2 === void 0 ? void 0 : _properties$attribute2.title].flatMap((text) => text === void 0 ? [] : [String(text)]);
  };
  var CONTENT_TYPES$1 = "[Content_Types].xml";
  var relationshipsIn = (relationships) => {
    var _relationships$elemen;
    if (!((_relationships$elemen = relationships.elements) === null || _relationships$elemen === void 0 ? void 0 : _relationships$elemen.some((element) => element.name === "Relationships"))) {
      var _relationships$elemen2;
      relationships.elements = [...(_relationships$elemen2 = relationships.elements) !== null && _relationships$elemen2 !== void 0 ? _relationships$elemen2 : [], ...createRelationshipFile().elements];
    }
    return getFirstLevelElements(relationships, "Relationships");
  };
  var RELATIONSHIPS_NAMESPACE = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
  var relationshipPrefixesIn = (element) => {
    var _element$attributes, _element$elements2;
    return /* @__PURE__ */ new Set([
      "r",
      ...Object.entries((_element$attributes = element.attributes) !== null && _element$attributes !== void 0 ? _element$attributes : {}).flatMap(([name, value]) => name.startsWith("xmlns:") && value === RELATIONSHIPS_NAMESPACE ? [name.slice(6)] : []),
      ...((_element$elements2 = element.elements) !== null && _element$elements2 !== void 0 ? _element$elements2 : []).flatMap((child2) => [...relationshipPrefixesIn(child2)])
    ]);
  };
  var relationshipIdsIn = (element, prefixes) => {
    var _element$attributes2, _element$elements3;
    return /* @__PURE__ */ new Set([...Object.entries((_element$attributes2 = element.attributes) !== null && _element$attributes2 !== void 0 ? _element$attributes2 : {}).flatMap(([name, value]) => name.includes(":") && prefixes.has(name.slice(0, name.indexOf(":"))) ? [String(value)] : []), ...((_element$elements3 = element.elements) !== null && _element$elements3 !== void 0 ? _element$elements3 : []).flatMap((child2) => [...relationshipIdsIn(child2, prefixes)])]);
  };
  var contentsOf = (parts, binaryParts) => {
    const has = (path) => parts.has(path) || binaryParts.has(path);
    const findPath = (path) => {
      if (has(path)) return path;
      const decoded = (() => {
        try {
          return decodeURI(path);
        } catch (_unused) {
          return;
        }
      })();
      if (decoded !== void 0 && has(decoded)) return decoded;
      const lower = path.toLowerCase();
      return [...parts.keys(), ...binaryParts.keys()].find((key) => key.toLowerCase() === lower);
    };
    const findRelationship = (from, id) => {
      const relationships = parts.get(relationshipsPathOf(from));
      return relationships === void 0 ? void 0 : getFirstLevelElements(relationships, "Relationships").find((relationship) => {
        var _relationship$attribu;
        return relationship.name === "Relationship" && ((_relationship$attribu = relationship.attributes) === null || _relationship$attribu === void 0 ? void 0 : _relationship$attribu.Id) === id;
      });
    };
    const pathOf = (from, relationship) => {
      var _relationship$attribu2, _relationship$attribu3;
      const target = (_relationship$attribu2 = relationship.attributes) === null || _relationship$attribu2 === void 0 ? void 0 : _relationship$attribu2.Target;
      return ((_relationship$attribu3 = relationship.attributes) === null || _relationship$attribu3 === void 0 ? void 0 : _relationship$attribu3.TargetMode) === "External" || target === void 0 ? void 0 : findPath(resolveTarget(from, String(target)));
    };
    const isReferenced = (path) => [...parts].some(([relationshipsPath, relationships]) => relationshipsPath.endsWith(".rels") && getFirstLevelElements(relationships, "Relationships").some((relationship) => pathOf(sourceOfRelationships(relationshipsPath), relationship) === path));
    const removeIfUnreferenced = (from, path) => {
      if (path === void 0 || path === from || path === CONTENT_TYPES$1 || path.endsWith(".rels") || isReferenced(path)) return;
      const relationships = parts.get(relationshipsPathOf(path));
      parts.delete(path);
      binaryParts.delete(path);
      parts.delete(relationshipsPathOf(path));
      const contentTypes = parts.get(CONTENT_TYPES$1);
      if (contentTypes !== void 0) removeContentTypeOverride(contentTypes, `/${path}`);
      for (const relationship of relationships === void 0 ? [] : getFirstLevelElements(relationships, "Relationships")) removeIfUnreferenced(path, pathOf(path, relationship));
    };
    const removeRelationships = (from, ids) => {
      var _parts$get, _relationships$elemen3;
      const relationships = (_parts$get = parts.get(relationshipsPathOf(from))) === null || _parts$get === void 0 || (_parts$get = _parts$get.elements) === null || _parts$get === void 0 ? void 0 : _parts$get.find((element) => element.name === "Relationships");
      const removed = ((_relationships$elemen3 = relationships === null || relationships === void 0 ? void 0 : relationships.elements) !== null && _relationships$elemen3 !== void 0 ? _relationships$elemen3 : []).filter((relationship) => {
        var _relationship$attribu4;
        return relationship.name === "Relationship" && ids.has(String((_relationship$attribu4 = relationship.attributes) === null || _relationship$attribu4 === void 0 ? void 0 : _relationship$attribu4.Id));
      });
      if (relationships === void 0 || removed.length === 0) return;
      relationships.elements = relationships.elements.filter((element) => !removed.includes(element));
      for (const relationship of removed) removeIfUnreferenced(from, pathOf(from, relationship));
    };
    return {
      findRelationship,
      pathOf,
      removeIfUnreferenced,
      removeRelationships
    };
  };
  var createTemplatePackage = (parts, { findRelationship, pathOf, removeIfUnreferenced }, file, context) => {
    const formatter2 = new Formatter();
    return {
      getRelatedPart: (from, relationshipId) => {
        const relationship = findRelationship(from.path, relationshipId);
        const path = relationship === void 0 ? void 0 : pathOf(from.path, relationship);
        return path === void 0 ? void 0 : {
          path,
          xml: parts.get(path)
        };
      },
      replaceRelatedPart: (from, relationshipId, part) => {
        const path = `word/${file.PackageParts.add(part)}`;
        const { relationshipType } = part.options;
        const target = relativeTarget(from.path, path);
        const relationship = relationshipId === void 0 ? void 0 : findRelationship(from.path, relationshipId);
        if (relationship === void 0) {
          var _parts$get2;
          const relationshipsPath = relationshipsPathOf(from.path);
          const relationships = (_parts$get2 = parts.get(relationshipsPath)) !== null && _parts$get2 !== void 0 ? _parts$get2 : createRelationshipFile();
          parts.set(relationshipsPath, relationships);
          const id = relationshipId !== null && relationshipId !== void 0 ? relationshipId : `rId${getNextRelationshipIndex(relationships)}`;
          relationshipsIn(relationships).push({
            type: "element",
            name: "Relationship",
            attributes: {
              Id: id,
              Type: relationshipType,
              Target: target
            }
          });
          return id;
        }
        const previous = pathOf(from.path, relationship);
        relationship.attributes = _objectSpread2(_objectSpread2({}, Object.fromEntries(Object.entries(relationship.attributes).filter(([name]) => name !== "TargetMode"))), {}, {
          Type: relationshipType,
          Target: target
        });
        removeIfUnreferenced(from.path, previous);
        return String(relationship.attributes.Id);
      },
      format: (content) => toJson(stringifyXmlable(formatter2.format(content, context))).elements[0]
    };
  };
  var patchDrawings = ({ parts, binaryParts, file, patches, delimiters }, createContext) => {
    const placeholders = patches.map(([key, patch]) => ({
      placeholder: `${delimiters.start}${key}${delimiters.end}`,
      patch
    }));
    const found = [...parts].filter(([path]) => path.startsWith("word/") && !path.endsWith(".rels")).flatMap(([path, xmlPart]) => findDrawings(xmlPart).flatMap((drawing) => {
      const altText = altTextOf(drawing.properties);
      const matches = placeholders.filter(({ placeholder }) => altText.some((text) => text.includes(placeholder)));
      if (matches.length > 1) {
        var _drawing$properties$a, _drawing$properties$a2;
        throw new Error(`The drawing "${(_drawing$properties$a = (_drawing$properties$a2 = drawing.properties.attributes) === null || _drawing$properties$a2 === void 0 ? void 0 : _drawing$properties$a2.name) !== null && _drawing$properties$a !== void 0 ? _drawing$properties$a : ""}" in ${path} has the placeholders ${matches.map(({ placeholder }) => placeholder).join(" and ")} in its alt text. A drawing can only be patched once`);
      }
      return matches.map(({ placeholder, patch }) => ({
        drawing: _objectSpread2(_objectSpread2({ placeholder }, drawing), {}, { part: {
          path,
          xml: xmlPart
        } }),
        patch
      }));
    }));
    const contents = contentsOf(parts, binaryParts);
    for (const { drawing, patch } of found) {
      const referenced = relationshipIdsIn(drawing.element, relationshipPrefixesIn(drawing.part.xml));
      patch.patch(drawing, createTemplatePackage(parts, contents, file, createContext(drawing.part.path)));
      const used = relationshipIdsIn(drawing.part.xml, relationshipPrefixesIn(drawing.part.xml));
      contents.removeRelationships(drawing.part.path, new Set([...referenced].filter((id) => !used.has(id))));
    }
  };
  var fitTextIdOf = (element) => {
    var _element$attributes;
    if (element.name !== "w:fitText") return;
    const id = Number((_element$attributes = element.attributes) === null || _element$attributes === void 0 ? void 0 : _element$attributes["w:id"]);
    return Number.isInteger(id) && id < 0 ? id : void 0;
  };
  var findFitTextIds = (element) => {
    var _element$elements;
    const id = fitTextIdOf(element);
    return [...id === void 0 ? [] : [id], ...((_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : []).flatMap(findFitTextIds)];
  };
  var renumberFitTextAvoiding = (idsInDocument) => {
    const newIds = /* @__PURE__ */ new Map();
    let lowestId = idsInDocument.reduce((lowest, id) => Math.min(lowest, id), 0);
    const newIdFor = (id) => {
      const knownId = newIds.get(id);
      if (knownId !== void 0) return knownId;
      lowestId--;
      newIds.set(id, lowestId);
      return lowestId;
    };
    const renumber = (element) => {
      const id = fitTextIdOf(element);
      return _objectSpread2(_objectSpread2(_objectSpread2({}, element), id === void 0 ? {} : { attributes: _objectSpread2(_objectSpread2({}, element.attributes), {}, { "w:id": String(newIdFor(id)) }) }), element.elements === void 0 ? {} : { elements: element.elements.map(renumber) });
    };
    return (elements) => elements.map(renumber);
  };
  var isStream = (data) => typeof data === "object" && data !== null && "on" in data && typeof data.on === "function";
  var isZipArchive = (data) => typeof data === "object" && data !== null && "generateAsync" in data && typeof data.generateAsync === "function";
  var isBlob = (data) => ["[object Blob]", "[object File]"].includes(Object.prototype.toString.call(data));
  var readStream = (stream) => new Promise((resolve, reject) => {
    const chunks = [];
    stream.on("data", (chunk) => {
      if (ArrayBuffer.isView(chunk)) chunks.push(new Uint8Array(chunk.buffer, chunk.byteOffset, chunk.byteLength));
      else if (typeof chunk === "number") chunks.push(chunk);
      else reject(/* @__PURE__ */ new TypeError(`A template stream must give bytes, but it gave a ${typeof chunk}. A stream with an encoding set gives text, so do not set one.`));
    });
    stream.on("error", reject);
    stream.on("end", () => {
      const bytes = new Uint8Array(chunks.reduce((length, chunk) => length + (typeof chunk === "number" ? 1 : chunk.length), 0));
      chunks.reduce((offset, chunk) => {
        if (typeof chunk === "number") {
          bytes[offset] = chunk;
          return offset + 1;
        }
        bytes.set(chunk, offset);
        return offset + chunk.length;
      }, 0);
      resolve(bytes);
    });
  });
  var bytesOf$1 = (function() {
    var _ref = _asyncToGenerator(function* (data) {
      if (isZipArchive(data)) return data.generateAsync({ type: "uint8array" });
      if (isStream(data)) return readStream(data);
      if (isBlob(data)) return new Uint8Array(yield data.arrayBuffer());
      if (typeof data === "string") return Uint8Array.from({ length: data.length }, (_, index) => data.charCodeAt(index));
      if (Array.isArray(data)) return Uint8Array.from(data);
      return ArrayBuffer.isView(data) ? new Uint8Array(data.buffer, data.byteOffset, data.byteLength) : new Uint8Array(data);
    });
    return function bytesOf(_x) {
      return _ref.apply(this, arguments);
    };
  })();
  var loadZip = (function() {
    var _ref2 = _asyncToGenerator(function* (data, include) {
      return unzipFiles(yield bytesOf$1(data), include);
    });
    return function loadZip2(_x2, _x3) {
      return _ref2.apply(this, arguments);
    };
  })();
  var formatter$2 = new Formatter();
  var DOCUMENT_PATH$1 = "word/document.xml";
  var FOOTNOTES = {
    path: "word/footnotes.xml",
    rootName: "w:footnotes",
    noteName: "w:footnote",
    referenceName: "w:footnoteReference",
    contentType: "application/vnd.openxmlformats-officedocument.wordprocessingml.footnotes+xml",
    relationshipType: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/footnotes",
    create: {
      part: () => new FootNotes(),
      mark: () => new FootnoteRefRun(),
      styles: () => [
        new FootnoteText({}),
        new FootnoteTextChar({}),
        new FootnoteReferenceStyle({})
      ]
    }
  };
  var ENDNOTES = {
    path: "word/endnotes.xml",
    rootName: "w:endnotes",
    noteName: "w:endnote",
    referenceName: "w:endnoteReference",
    contentType: "application/vnd.openxmlformats-officedocument.wordprocessingml.endnotes+xml",
    relationshipType: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/endnotes",
    create: {
      part: () => new Endnotes(),
      mark: () => new EndnoteRefRun(),
      styles: () => [
        new EndnoteText({}),
        new EndnoteTextChar({}),
        new EndnoteReferenceStyle({})
      ]
    }
  };
  var formatElement$1 = (component, context) => toJson(stringifyXmlable(formatter$2.format(component, context))).elements[0];
  var findIds = (element, names) => {
    var _element$name, _element$attributes, _element$elements;
    const id = names.includes((_element$name = element.name) !== null && _element$name !== void 0 ? _element$name : "") ? Number((_element$attributes = element.attributes) === null || _element$attributes === void 0 ? void 0 : _element$attributes["w:id"]) : NaN;
    return [...Number.isInteger(id) ? [id] : [], ...((_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : []).flatMap((child2) => findIds(child2, names))];
  };
  var withMark = (paragraph, mark) => {
    var _paragraph$elements, _elements$;
    const elements = (_paragraph$elements = paragraph.elements) !== null && _paragraph$elements !== void 0 ? _paragraph$elements : [];
    const index = ((_elements$ = elements[0]) === null || _elements$ === void 0 ? void 0 : _elements$.name) === "w:pPr" ? 1 : 0;
    return _objectSpread2(_objectSpread2({}, paragraph), {}, { elements: [
      ...elements.slice(0, index),
      mark,
      ...elements.slice(index)
    ] });
  };
  var patchNotesOfKind = (kind, notes, parts, { createContext, addContentTypeOverride, renumberBookmarks, renumberDrawings, renumberFitText, renumberLists, useStyles }) => {
    const givenNotes = new Map(Object.entries(notes).map(([id, note]) => [Number(id), note]));
    const carriedIds = /* @__PURE__ */ new Map();
    let highestGivenId = [...givenNotes.keys()].filter(Number.isFinite).reduce((highest, id) => Math.max(highest, Math.floor(id)), 0);
    const noteOfId = /* @__PURE__ */ new Map();
    let highestId;
    const renumber = (element) => {
      var _element$attributes2, _highestId;
      const note = element.name === kind.referenceName ? givenNotes.get(Number((_element$attributes2 = element.attributes) === null || _element$attributes2 === void 0 ? void 0 : _element$attributes2["w:id"])) : void 0;
      if (note === void 0) return element.elements === void 0 ? element : _objectSpread2(_objectSpread2({}, element), {}, { elements: element.elements.map(renumber) });
      highestId = ((_highestId = highestId) !== null && _highestId !== void 0 ? _highestId : [...parts.values()].flatMap((part) => findIds(part, [kind.noteName, kind.referenceName])).reduce((highest, id) => Math.max(highest, id), 0)) + 1;
      noteOfId.set(highestId, note);
      return _objectSpread2(_objectSpread2({}, element), {}, { attributes: _objectSpread2(_objectSpread2({}, element.attributes), {}, { "w:id": String(highestId) }) });
    };
    const findOrAddPart = () => {
      var _parts$get;
      const relationship = getFirstLevelElements((_parts$get = parts.get(relationshipsPathOf(DOCUMENT_PATH$1))) !== null && _parts$get !== void 0 ? _parts$get : {}, "Relationships").find((element) => {
        var _element$attributes3;
        return ((_element$attributes3 = element.attributes) === null || _element$attributes3 === void 0 ? void 0 : _element$attributes3.Type) === kind.relationshipType;
      });
      const path = relationship ? resolveTarget(DOCUMENT_PATH$1, String(relationship.attributes.Target)) : kind.path;
      if (!parts.has(path)) {
        parts.set(path, {
          declaration: { attributes: {
            version: "1.0",
            encoding: "UTF-8",
            standalone: "yes"
          } },
          elements: [formatElement$1(kind.create.part(), createContext(path))]
        });
        addContentTypeOverride(kind.contentType, `/${path}`);
      }
      if (!relationship) createContext(DOCUMENT_PATH$1).viewWrapper.Relationships.addRelationship(uniqueId(), kind.relationshipType, relativeTarget(DOCUMENT_PATH$1, path));
      return path;
    };
    const write2 = () => {
      if (noteOfId.size === 0) return;
      const path = findOrAddPart();
      const context = createContext(path);
      const contentOfNote = new Map([...new Set(noteOfId.values())].map((note) => {
        const mark = formatElement$1(kind.create.mark(), context);
        return [note, useStyles(renumberLists(renumberFitText(renumberBookmarks(note.children.map((paragraph) => formatElement$1(paragraph, context)).map((paragraph, index) => index === 0 ? withMark(paragraph, mark) : paragraph)))))];
      }));
      getFirstLevelElements(parts.get(path), kind.rootName).push(...[...noteOfId].map(([id, note]) => ({
        type: "element",
        name: kind.noteName,
        attributes: { "w:id": String(id) },
        elements: [...renumberDrawings(contentOfNote.get(note))]
      })));
      const stylesPart = parts.get("word/styles.xml");
      if (stylesPart) {
        const styles = getFirstLevelElements(stylesPart, "w:styles");
        const styleIds = new Set(styles.map((style) => {
          var _style$attributes;
          return (_style$attributes = style.attributes) === null || _style$attributes === void 0 ? void 0 : _style$attributes["w:styleId"];
        }));
        styles.push(...kind.create.styles().map((style) => formatElement$1(style, context)).filter((style) => {
          var _style$attributes2;
          return !styleIds.has((_style$attributes2 = style.attributes) === null || _style$attributes2 === void 0 ? void 0 : _style$attributes2["w:styleId"]);
        }));
      }
    };
    const carry = (reference, note) => {
      const existing = carriedIds.get(reference);
      if (existing !== void 0) return existing;
      highestGivenId++;
      givenNotes.set(highestGivenId, note);
      carriedIds.set(reference, highestGivenId);
      return highestGivenId;
    };
    return {
      renumber: (elements) => elements.map(renumber),
      write: write2,
      carry
    };
  };
  var patchNotes = ({ footnotes = {}, endnotes = {} }, parts, helpers) => {
    const patchers = {
      footnotes: patchNotesOfKind(FOOTNOTES, footnotes, parts, helpers),
      endnotes: patchNotesOfKind(ENDNOTES, endnotes, parts, helpers)
    };
    return {
      carry: (kind, reference, note) => patchers[kind].carry(reference, note),
      renumber: (elements) => Object.values(patchers).reduce((renumbered, patcher) => patcher.renumber(renumbered), elements),
      write: () => {
        for (const patcher of Object.values(patchers)) patcher.write();
      }
    };
  };
  var formatter$1 = new Formatter();
  var DOCUMENT_PATH = "word/document.xml";
  var NUMBERING_PATH = "word/numbering.xml";
  var NUMBERING_CONTENT_TYPE = "application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml";
  var NUMBERING_RELATIONSHIP = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering";
  var BULLET_REFERENCE = "default-bullet-numbering";
  var BULLET_NUM_ID = "1";
  var formatElement = (component, context) => toJson(stringifyXmlable(formatter$1.format(component, context))).elements[0];
  var highestOf = (ids) => ids.reduce((highest, id) => Math.max(highest, id), 0);
  var patchNumbering = (numbering, parts, { createContext, addContentTypeOverride }) => {
    const newNumIds = /* @__PURE__ */ new Map();
    let highestNumId;
    const numberingRelationship = () => {
      var _parts$get;
      return getFirstLevelElements((_parts$get = parts.get(relationshipsPathOf(DOCUMENT_PATH))) !== null && _parts$get !== void 0 ? _parts$get : {}, "Relationships").find((element) => {
        var _element$attributes;
        return ((_element$attributes = element.attributes) === null || _element$attributes === void 0 ? void 0 : _element$attributes.Type) === NUMBERING_RELATIONSHIP;
      });
    };
    const numberingPath = (relationship = numberingRelationship()) => relationship ? resolveTarget(DOCUMENT_PATH, String(relationship.attributes.Target)) : NUMBERING_PATH;
    const idsInTemplate = (name, attribute2) => {
      var _parts$get2;
      return getFirstLevelElements((_parts$get2 = parts.get(numberingPath())) !== null && _parts$get2 !== void 0 ? _parts$get2 : {}, "w:numbering").filter((element) => element.name === name).map((element) => Number(element.attributes[attribute2]));
    };
    const listOf = (numId) => {
      if (numId === BULLET_NUM_ID) return numbering.ConcreteNumbering.find(({ reference }) => reference === BULLET_REFERENCE);
      if (!numId.startsWith("{")) return;
      const list = numbering.ConcreteNumbering.find(({ reference, instance }) => numId === `{${reference}-${instance}}`);
      if (!list) {
        const reference = numId.slice(1, -1).replace(/-\d+$/, "");
        throw new Error(`A paragraph in a patch uses the numbering "${reference}", which isn't in the numbering option of patchDocument. Add it there with its levels, as in a Document`);
      }
      return list;
    };
    const newNumIdOf = (list) => {
      var _highestNumId;
      const knownId = newNumIds.get(list.numId);
      if (knownId !== void 0) return knownId;
      highestNumId = ((_highestNumId = highestNumId) !== null && _highestNumId !== void 0 ? _highestNumId : highestOf(idsInTemplate("w:num", "w:numId"))) + 1;
      newNumIds.set(list.numId, highestNumId);
      return highestNumId;
    };
    const renumber = (element) => {
      const list = element.name === "w:numId" ? listOf(String(element.attributes["w:val"])) : void 0;
      if (list === void 0) return element.elements === void 0 ? element : _objectSpread2(_objectSpread2({}, element), {}, { elements: element.elements.map(renumber) });
      return _objectSpread2(_objectSpread2({}, element), {}, { attributes: _objectSpread2(_objectSpread2({}, element.attributes), {}, { "w:val": String(newNumIdOf(list)) }) });
    };
    const findOrAddPart = (written) => {
      const relationship = numberingRelationship();
      const path = numberingPath(relationship);
      if (!parts.has(path)) {
        parts.set(path, {
          declaration: { attributes: {
            version: "1.0",
            encoding: "UTF-8",
            standalone: "yes"
          } },
          elements: [_objectSpread2(_objectSpread2({}, written), {}, { elements: [] })]
        });
        addContentTypeOverride(NUMBERING_CONTENT_TYPE, `/${path}`);
      }
      if (!relationship) createContext(DOCUMENT_PATH).viewWrapper.Relationships.addRelationship(uniqueId(), NUMBERING_RELATIONSHIP, relativeTarget(DOCUMENT_PATH, path));
      return path;
    };
    const write2 = () => {
      var _root$attributes$mcI, _root$attributes;
      if (newNumIds.size === 0) return;
      const written = formatElement(numbering, createContext(numberingPath()));
      const abstractNumIdOf = (list) => Number(list.elements.find((element) => element.name === "w:abstractNumId").attributes["w:val"]);
      const lists = written.elements.filter((element) => element.name === "w:num" && newNumIds.has(Number(element.attributes["w:numId"])));
      const highestAbstractNumId = highestOf(idsInTemplate("w:abstractNum", "w:abstractNumId"));
      const newAbstractNumIds = new Map([...new Set(lists.map(abstractNumIdOf))].map((id, index) => [id, highestAbstractNumId + index + 1]));
      const abstractLists = written.elements.flatMap((element) => {
        const newId = element.name === "w:abstractNum" ? newAbstractNumIds.get(Number(element.attributes["w:abstractNumId"])) : void 0;
        return newId === void 0 ? [] : [_objectSpread2(_objectSpread2({}, element), {}, { attributes: _objectSpread2(_objectSpread2({}, element.attributes), {}, { "w:abstractNumId": String(newId) }) })];
      });
      const path = findOrAddPart(written);
      const root = parts.get(path).elements.find((element) => element.name === "w:numbering");
      root.attributes = _objectSpread2(_objectSpread2(_objectSpread2({}, Object.fromEntries(Object.entries(written.attributes).filter(([name]) => name.startsWith("xmlns:")))), root.attributes), {}, { "mc:Ignorable": [.../* @__PURE__ */ new Set([...String((_root$attributes$mcI = (_root$attributes = root.attributes) === null || _root$attributes === void 0 ? void 0 : _root$attributes["mc:Ignorable"]) !== null && _root$attributes$mcI !== void 0 ? _root$attributes$mcI : "").split(" "), ...String(written.attributes["mc:Ignorable"]).split(" ")])].filter((prefix) => prefix !== "").join(" ") });
      const elements = getFirstLevelElements(parts.get(path), "w:numbering");
      const firstIndexOf = (names) => {
        const index = elements.findIndex((element) => names.includes(element.name));
        return index === -1 ? elements.length : index;
      };
      elements.splice(firstIndexOf(["w:num", "w:numIdMacAtCleanup"]), 0, ...abstractLists);
      elements.splice(firstIndexOf(["w:numIdMacAtCleanup"]), 0, ...lists.map((list) => _objectSpread2(_objectSpread2({}, list), {}, {
        attributes: _objectSpread2(_objectSpread2({}, list.attributes), {}, { "w:numId": String(newNumIds.get(Number(list.attributes["w:numId"]))) }),
        elements: list.elements.map((element) => element.name === "w:abstractNumId" ? _objectSpread2(_objectSpread2({}, element), {}, { attributes: { "w:val": String(newAbstractNumIds.get(abstractNumIdOf(list))) } }) : element)
      })));
    };
    return {
      renumber: (elements) => elements.map(renumber),
      write: write2
    };
  };
  var PARSED = {
    nameOf: (element) => element.type === "element" ? element.name : void 0,
    contentOf: (element) => element.elements,
    attributeOf: (element, attribute2) => {
      var _element$attributes;
      return (_element$attributes = element.attributes) === null || _element$attributes === void 0 ? void 0 : _element$attributes[attribute2];
    },
    textOf: (element) => {
      var _element$elements;
      return ((_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : []).filter(({ type }) => type === "text").map(({ text }) => String(text)).join("");
    },
    textElement: (text) => ({
      type: "element",
      name: "w:t",
      attributes: { "xml:space": "preserve" },
      elements: [{
        type: "text",
        text
      }]
    }),
    writeClean: (begin, instruction) => {
      var _begin$attributes;
      if (/^\s*(PAGEREF|TOC)\b/i.test(instruction) && ((_begin$attributes = begin.attributes) === null || _begin$attributes === void 0 ? void 0 : _begin$attributes["w:dirty"]) !== void 0) begin.attributes = Object.fromEntries(Object.entries(begin.attributes).filter(([key]) => key !== "w:dirty"));
    },
    setSimpleFieldResult: (element, text) => {
      element.elements = [{
        type: "element",
        name: "w:r",
        elements: [PARSED.textElement(text)]
      }];
    }
  };
  var DOCUMENT = "word/document.xml";
  var IMPORT = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/aFChunk";
  var ZIP = [
    80,
    75,
    3,
    4
  ];
  var readPackage = (function() {
    var _ref = _asyncToGenerator(function* (data) {
      if (!ZIP.every((byte, index) => data[index] === byte)) return;
      try {
        const parts = /* @__PURE__ */ new Map();
        const binaryParts = /* @__PURE__ */ new Map();
        for (const [path, file] of unzipFiles(data)) if (/\.(xml|rels)$/.test(path)) parts.set(path, toJson(decodeUtf8(file)));
        else binaryParts.set(path, file);
        const importedDocuments = yield readImportedDocuments(parts, binaryParts);
        return _objectSpread2({
          parts,
          binaryParts
        }, importedDocuments.size > 0 ? { importedDocuments } : {});
      } catch (_unused) {
        return;
      }
    });
    return function readPackage2(_x) {
      return _ref.apply(this, arguments);
    };
  })();
  var readImportedDocuments = (function() {
    var _ref2 = _asyncToGenerator(function* (parts, binaryParts) {
      const imported = /* @__PURE__ */ new Map();
      for (const [path, relationships] of parts) {
        var _rootOf$elements, _rootOf;
        if (!path.endsWith(".rels")) continue;
        for (const { attributes = {} } of (_rootOf$elements = (_rootOf = rootOf(relationships)) === null || _rootOf === void 0 ? void 0 : _rootOf.elements) !== null && _rootOf$elements !== void 0 ? _rootOf$elements : []) {
          const target = resolveTarget(sourceOfRelationships(path), String(attributes.Target));
          const data = binaryParts.get(target);
          const read = attributes.Type === IMPORT && attributes.TargetMode !== "External" && data ? yield readPackage(data) : void 0;
          if (read) imported.set(target, read);
        }
      }
      return imported;
    });
    return function readImportedDocuments2(_x2, _x3) {
      return _ref2.apply(this, arguments);
    };
  })();
  var rootOf = (part) => {
    var _part$elements;
    return part === null || part === void 0 || (_part$elements = part.elements) === null || _part$elements === void 0 ? void 0 : _part$elements.find(({ type }) => type === "element");
  };
  var fillTemplatePageNumbers = (function() {
    var _ref3 = _asyncToGenerator(function* (parts, estimator, binaryParts = /* @__PURE__ */ new Map()) {
      var _rootOf$elements2, _rootOf2;
      const document2 = rootOf(parts.get(DOCUMENT));
      if (!document2) return;
      const importedDocuments = yield readImportedDocuments(parts, binaryParts);
      const estimate = estimator(_objectSpread2({
        parts,
        binaryParts
      }, importedDocuments.size > 0 ? { importedDocuments } : {}));
      const partPageCounts = fillBodyFields(PARSED, document2, estimate, { blank: true });
      const relationships = (_rootOf$elements2 = (_rootOf2 = rootOf(parts.get(relationshipsPathOf(DOCUMENT)))) === null || _rootOf2 === void 0 ? void 0 : _rootOf2.elements) !== null && _rootOf$elements2 !== void 0 ? _rootOf$elements2 : [];
      for (const { attributes = {} } of relationships) {
        const part = /\/(header|footer)$/.test(String(attributes.Type)) ? rootOf(parts.get(resolveTarget(DOCUMENT, String(attributes.Target)))) : void 0;
        if (part) fillPartFields(PARSED, part, estimate, {
          blank: true,
          sectionPageCount: partPageCounts.get(String(attributes.Id))
        });
      }
    });
    return function fillTemplatePageNumbers2(_x4, _x5) {
      return _ref3.apply(this, arguments);
    };
  })();
  var RUN_CONTAINERS = /* @__PURE__ */ new Set([
    "w:hyperlink",
    "w:sdt",
    "w:sdtContent",
    "w:ins",
    "w:moveTo",
    "w:smartTag",
    "w:customXml",
    "w:fldSimple",
    "w:dir",
    "w:bdo"
  ]);
  var runsIn = (element, path) => {
    var _element$elements;
    return ((_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : []).flatMap((child2, i3) => {
      var _child$name;
      if (child2.name === "w:r") return [{
        element: child2,
        path: [...path, i3]
      }];
      return RUN_CONTAINERS.has((_child$name = child2.name) !== null && _child$name !== void 0 ? _child$name : "") ? runsIn(child2, [...path, i3]) : [];
    });
  };
  var elementAtPath = (element, path) => path.reduce((parent, index) => parent.elements[index], element);
  var renderParagraphNode = (node) => {
    if (node.element.name !== "w:p") throw new Error(`Invalid node type: ${node.element.name}`);
    if (!node.element.elements) return {
      text: "",
      runs: [],
      index: -1,
      pathToParagraph: []
    };
    let currentRunStringLength = 0;
    const runs = runsIn(node.element, []).map(({ element, path }) => {
      const renderedRunNode = renderRunNode(element, path, currentRunStringLength);
      currentRunStringLength += renderedRunNode.text.length;
      return renderedRunNode;
    });
    return {
      text: runs.reduce((acc, curr) => acc + curr.text, ""),
      runs,
      index: node.index,
      pathToParagraph: buildNodePath(node)
    };
  };
  var renderRunNode = (node, path, currentRunStringIndex) => {
    if (!node.elements) return {
      text: "",
      parts: [],
      path,
      start: currentRunStringIndex,
      end: currentRunStringIndex
    };
    let currentTextStringIndex = currentRunStringIndex;
    const parts = node.elements.map((element, i3) => {
      var _element$elements$0$t, _element$elements$0$t2;
      if (element.name !== "w:t" || !element.elements || element.elements.length === 0) return;
      const partText = (_element$elements$0$t = (_element$elements$0$t2 = element.elements[0].text) === null || _element$elements$0$t2 === void 0 ? void 0 : _element$elements$0$t2.toString()) !== null && _element$elements$0$t !== void 0 ? _element$elements$0$t : "";
      const start = currentTextStringIndex;
      currentTextStringIndex += partText.length;
      return {
        text: partText,
        index: i3,
        start,
        end: start + partText.length - 1
      };
    }).filter((e) => !!e).map((e) => e);
    return {
      text: parts.reduce((acc, curr) => acc + curr.text, ""),
      parts,
      path,
      start: currentRunStringIndex,
      end: parts.length > 0 ? parts[parts.length - 1].end : currentRunStringIndex
    };
  };
  var buildNodePath = (node) => node.parent ? [...buildNodePath(node.parent), node.index] : [node.index];
  var TokenNotFoundError = class extends Error {
    constructor(token) {
      super(`Token ${token} not found`);
      this.name = "TokenNotFoundError";
    }
  };
  var findRunElementPathWithToken = (paragraphElement, token) => {
    const run = renderParagraphNode({
      element: paragraphElement,
      index: 0,
      parent: void 0
    }).runs.find(({ parts }) => parts.some(({ text }) => text.includes(token)));
    if (!run) throw new TokenNotFoundError(token);
    return run.path;
  };
  var splitRunElement = (runElement, token) => {
    var _runElement$elements$, _runElement$elements;
    let splitIndex = -1;
    const splitElements = (_runElement$elements$ = (_runElement$elements = runElement.elements) === null || _runElement$elements === void 0 ? void 0 : _runElement$elements.map((e, i3) => {
      if (splitIndex !== -1) return e;
      if (e.type === "element" && e.name === "w:t") {
        var _e$elements$0$text, _e$elements;
        const splitText = ((_e$elements$0$text = (_e$elements = e.elements) === null || _e$elements === void 0 || (_e$elements = _e$elements[0]) === null || _e$elements === void 0 ? void 0 : _e$elements.text) !== null && _e$elements$0$text !== void 0 ? _e$elements$0$text : "").split(token);
        const newElements = splitText.map((t) => _objectSpread2(_objectSpread2(_objectSpread2({}, e), patchSpaceAttribute(e)), {}, { elements: createTextElementContents(t) }));
        if (splitText.length > 1) splitIndex = i3;
        return newElements;
      } else return e;
    }).flat()) !== null && _runElement$elements$ !== void 0 ? _runElement$elements$ : [];
    return {
      left: _objectSpread2(_objectSpread2({}, JSON.parse(JSON.stringify(runElement))), {}, { elements: splitElements.slice(0, splitIndex + 1) }),
      right: _objectSpread2(_objectSpread2({}, JSON.parse(JSON.stringify(runElement))), {}, { elements: splitElements.slice(splitIndex + 1) })
    };
  };
  var ReplaceMode = {
    /** Looking for the start of the replacement text */
    START: 0,
    /** Processing runs in the middle of the replacement text */
    MIDDLE: 1,
    /** Reached the end of the replacement text */
    END: 2
  };
  var replaceTokenInParagraphElement = ({ paragraphElement, renderedParagraph, originalText, replacementText, fromIndex = 0 }) => {
    const startIndex = renderedParagraph.text.indexOf(originalText, fromIndex);
    const endIndex = startIndex + originalText.length - 1;
    let replaceMode = ReplaceMode.START;
    for (const run of renderedParagraph.runs) {
      const runElement = elementAtPath(paragraphElement, run.path);
      for (const { text, index, start, end } of run.parts) switch (replaceMode) {
        case ReplaceMode.START:
          if (startIndex >= start && startIndex <= end) {
            const offsetStartIndex = startIndex - start;
            const offsetEndIndex = Math.min(endIndex, end) - start;
            if (text.substring(offsetStartIndex, offsetEndIndex + 1) === "") continue;
            const firstPart = text.substring(0, offsetStartIndex) + replacementText + text.substring(offsetEndIndex + 1);
            patchTextElement(runElement.elements[index], firstPart);
            replaceMode = ReplaceMode.MIDDLE;
            continue;
          }
          break;
        case ReplaceMode.MIDDLE:
          if (endIndex <= end) {
            const lastPart = text.substring(endIndex - start + 1);
            patchTextElement(runElement.elements[index], lastPart);
            const currentElement = runElement.elements[index];
            runElement.elements[index] = patchSpaceAttribute(currentElement);
            replaceMode = ReplaceMode.END;
          } else patchTextElement(runElement.elements[index], "");
      }
    }
    return paragraphElement;
  };
  var patchTextElement = (element, text) => {
    element.elements = createTextElementContents(text);
    return element;
  };
  var elementsToWrapper = (wrapper) => {
    var _wrapper$element$elem, _wrapper$element$elem2;
    return (_wrapper$element$elem = (_wrapper$element$elem2 = wrapper.element.elements) === null || _wrapper$element$elem2 === void 0 ? void 0 : _wrapper$element$elem2.map((e, i3) => ({
      element: e,
      index: i3,
      parent: wrapper
    }))) !== null && _wrapper$element$elem !== void 0 ? _wrapper$element$elem : [];
  };
  var traverse = (node) => {
    const renderedParagraphs = [];
    const queue = [...elementsToWrapper({
      element: node,
      index: 0,
      parent: void 0
    })];
    for (const currentNode of queue) {
      if (currentNode.element.name === "w:p") renderedParagraphs.push(renderParagraphNode(currentNode));
      for (const child2 of elementsToWrapper(currentNode)) queue.push(child2);
    }
    return renderedParagraphs;
  };
  var findLocationOfText = (node, text) => traverse(node).filter((p) => p.text.includes(text));
  var SPLIT_TOKEN = "\uFFFF";
  var replacer = ({ json: json2, patch, patchText, context, keepOriginalStyles = true, recursive = true, renumberIds = (elements) => elements }) => {
    const renderedParagraphs = findLocationOfText(json2, patchText);
    if (renderedParagraphs.length === 0) return {
      element: json2,
      didFindOccurrence: false
    };
    const paragraphsInPatchOrder = [...renderedParagraphs].reverse();
    const paragraphsToPatch = patch.type === PatchType.DOCUMENT ? withoutNestedParagraphs(paragraphsInPatchOrder) : paragraphsInPatchOrder;
    let highestId;
    const newTrackedChangeId = () => {
      var _highestId;
      highestId = ((_highestId = highestId) !== null && _highestId !== void 0 ? _highestId : highestIdIn(json2)) + 1;
      return String(highestId);
    };
    for (const renderedParagraph of paragraphsToPatch) switch (patch.type) {
      case PatchType.DOCUMENT: {
        var _children;
        const parentElement = goToParentElementFromPath(json2, renderedParagraph.pathToParagraph);
        const elementIndex = getLastElementIndexFromPath(renderedParagraph.pathToParagraph);
        const children = formatChildren(patch, context, renumberIds);
        const endParagraph = parentElement.name === "w:tc" && elementIndex === parentElement.elements.length - 1 && ((_children = children[children.length - 1]) === null || _children === void 0 ? void 0 : _children.name) !== "w:p" ? [{
          type: "element",
          name: "w:p"
        }] : [];
        parentElement.elements.splice(elementIndex, 1, ...children, ...endParagraph);
        break;
      }
      case PatchType.PARAGRAPH:
      default: {
        const paragraphElement = goToElementFromPath(json2, renderedParagraph.pathToParagraph);
        let paragraph = renderedParagraph;
        let fromIndex = 0;
        do {
          fromIndex = replaceOccurrenceInParagraph({
            paragraphElement,
            renderedParagraph: paragraph,
            patchText,
            fromIndex,
            children: formatChildren(patch, context, renumberIds),
            keepOriginalStyles,
            newTrackedChangeId
          });
          paragraph = renderParagraphNode({
            element: paragraphElement,
            index: renderedParagraph.index,
            parent: void 0
          });
        } while (recursive && paragraph.text.includes(patchText, fromIndex));
        break;
      }
    }
    return {
      element: json2,
      didFindOccurrence: true
    };
  };
  var formatChildren = (patch, context, renumberIds) => renumberIds(patch.children.flatMap((c) => {
    var _c$writtenAs;
    return (_c$writtenAs = c.writtenAs) !== null && _c$writtenAs !== void 0 ? _c$writtenAs : c;
  }).flatMap((c) => {
    const formatted = c.prepForXml(context);
    return formatted ? [toJson(stringifyXmlable(formatted)).elements[0]] : [];
  }));
  var replaceOccurrenceInParagraph = ({ paragraphElement, renderedParagraph, patchText, fromIndex, children, keepOriginalStyles, newTrackedChangeId }) => {
    const start = renderedParagraph.text.indexOf(patchText, fromIndex);
    replaceTokenInParagraphElement({
      paragraphElement,
      renderedParagraph,
      originalText: patchText,
      replacementText: SPLIT_TOKEN,
      fromIndex
    });
    const runPath = findRunElementPathWithToken(paragraphElement, SPLIT_TOKEN);
    const containerPath = runPath.slice(0, -1);
    const container = elementAtPath(paragraphElement, containerPath);
    const index = runPath[runPath.length - 1];
    const contentControls = containerPath.map((_, depth) => elementAtPath(paragraphElement, containerPath.slice(0, depth + 1))).filter((e) => e.name === "w:sdt");
    const controlShowingPlaceholder = [...contentControls].reverse().find(isShowingPlaceholder);
    const runElementToBeReplaced = container.elements[index];
    const { left, right } = splitRunElement(runElementToBeReplaced, SPLIT_TOKEN);
    const runProperties = runElementToBeReplaced.elements.find((e) => e.type === "element" && e.name === "w:rPr");
    const contentRunProperties = controlShowingPlaceholder ? runPropertiesOfContentControl(controlShowingPlaceholder) : runProperties;
    const newRunElements = keepOriginalStyles && contentRunProperties ? children.map((e) => withRunPropertiesOnRuns(e, contentRunProperties)) : children;
    const patchedRightElement = runProperties ? _objectSpread2(_objectSpread2({}, right), {}, { elements: [runProperties, ...right.elements] }) : right;
    container.elements.splice(index, 1, left, ...newRunElements, patchedRightElement);
    contentControls.forEach((contentControl) => fillContentControl(contentControl, newRunElements));
    liftOutOfContainers(paragraphElement, containerPath, newTrackedChangeId);
    return start + renderParagraphNode({
      element: {
        name: "w:p",
        elements: [...newRunElements]
      },
      index: 0,
      parent: void 0
    }).text.length;
  };
  var propertiesOfContentControl = (contentControl) => {
    var _contentControl$eleme;
    return (_contentControl$eleme = contentControl.elements) === null || _contentControl$eleme === void 0 ? void 0 : _contentControl$eleme.find((e) => e.name === "w:sdtPr");
  };
  var isShowingPlaceholder = (contentControl) => {
    var _propertiesOfContentC;
    return !!((_propertiesOfContentC = propertiesOfContentControl(contentControl)) === null || _propertiesOfContentC === void 0 || (_propertiesOfContentC = _propertiesOfContentC.elements) === null || _propertiesOfContentC === void 0 ? void 0 : _propertiesOfContentC.some((e) => e.name === "w:showingPlcHdr"));
  };
  var runPropertiesOfContentControl = (contentControl) => {
    var _propertiesOfContentC2;
    return (_propertiesOfContentC2 = propertiesOfContentControl(contentControl)) === null || _propertiesOfContentC2 === void 0 || (_propertiesOfContentC2 = _propertiesOfContentC2.elements) === null || _propertiesOfContentC2 === void 0 ? void 0 : _propertiesOfContentC2.find((e) => e.name === "w:rPr");
  };
  var PLAIN_TEXT_RUN_CONTENT = /* @__PURE__ */ new Set([
    "w:rPr",
    "w:t",
    "w:tab",
    "w:br"
  ]);
  var isPlainText = (element) => element.name === "w:bookmarkStart" || element.name === "w:bookmarkEnd" || element.name === "w:r" && childElementsOf(element).every((e) => PLAIN_TEXT_RUN_CONTENT.has(e.name));
  var fillContentControl = (contentControl, insertedElements) => {
    const properties = propertiesOfContentControl(contentControl);
    if (!(properties === null || properties === void 0 ? void 0 : properties.elements)) return;
    const needsRichText = properties.elements.some((e) => e.name === "w:text") && !insertedElements.every(isPlainText);
    properties.elements = properties.elements.filter((e) => e.name !== "w:showingPlcHdr" && e.name !== "w:dataBinding" && !(needsRichText && e.name === "w:text"));
  };
  var NOT_IN_TRACKED_CHANGES = /* @__PURE__ */ new Set([
    "w:hyperlink",
    "w:fldSimple",
    "w:subDoc"
  ]);
  var NOT_IN_CONTAINER = /* @__PURE__ */ new Map([
    ["w:ins", NOT_IN_TRACKED_CHANGES],
    ["w:moveTo", NOT_IN_TRACKED_CHANGES],
    ["w:hyperlink", /* @__PURE__ */ new Set(["w:hyperlink"])]
  ]);
  var liftOutOfContainers = (paragraphElement, containerPath, newTrackedChangeId) => {
    for (let depth = containerPath.length; depth > 0; depth--) {
      var _container$elements;
      const parent = elementAtPath(paragraphElement, containerPath.slice(0, depth - 1));
      const index = containerPath[depth - 1];
      const container = parent.elements[index];
      const cantHold = NOT_IN_CONTAINER.get(container.name);
      const isLifted = (element) => !!(cantHold === null || cantHold === void 0 ? void 0 : cantHold.has(element.name));
      if (!((_container$elements = container.elements) === null || _container$elements === void 0 ? void 0 : _container$elements.some(isLifted))) continue;
      const { elements } = container;
      const starts = elements.flatMap((element, i3) => i3 === 0 || isLifted(element) || isLifted(elements[i3 - 1]) ? [i3] : []);
      const stretches = starts.map((start, i3) => elements.slice(start, starts[i3 + 1]));
      const isTrackedChange = cantHold === NOT_IN_TRACKED_CHANGES;
      let isFirstCopy = true;
      const pieces = stretches.map((stretch) => {
        if (isLifted(stretch[0])) return stretch[0];
        const attributes = isTrackedChange && !isFirstCopy ? _objectSpread2(_objectSpread2({}, container.attributes), {}, { "w:id": newTrackedChangeId() }) : container.attributes;
        isFirstCopy = false;
        return _objectSpread2(_objectSpread2({}, container), {}, {
          attributes,
          elements: [...stretch]
        });
      });
      parent.elements.splice(index, 1, ...pieces);
    }
  };
  var withRunPropertiesOnRuns = (element, originalRunProperties) => {
    if (element.name === "w:r") return withRunProperties(element, originalRunProperties);
    return element.elements ? _objectSpread2(_objectSpread2({}, element), {}, { elements: element.elements.map((e) => withRunPropertiesOnRuns(e, originalRunProperties)) }) : element;
  };
  var withRunProperties = (runElement, originalRunProperties) => {
    const ownRunProperties = childElementsOf(runElement).find((e) => e.type === "element" && e.name === "w:rPr");
    if (!ownRunProperties) return _objectSpread2(_objectSpread2({}, runElement), {}, { elements: [originalRunProperties, ...childElementsOf(runElement)] });
    const ownPropertyNames = new Set(childElementsOf(ownRunProperties).map((e) => e.name));
    const properties = [...childElementsOf(originalRunProperties).filter((e) => !ownPropertyNames.has(e.name)), ...childElementsOf(ownRunProperties)];
    const mergedRunProperties = _objectSpread2(_objectSpread2({}, ownRunProperties), {}, { elements: [...properties].sort((a, b) => runPropertyRank(a) - runPropertyRank(b)) });
    return _objectSpread2(_objectSpread2({}, runElement), {}, { elements: childElementsOf(runElement).map((e) => e === ownRunProperties ? mergedRunProperties : e) });
  };
  var RUN_PROPERTY_ORDER = [
    "w:rStyle",
    "w:rFonts",
    "w:b",
    "w:bCs",
    "w:i",
    "w:iCs",
    "w:caps",
    "w:smallCaps",
    "w:strike",
    "w:dstrike",
    "w:outline",
    "w:shadow",
    "w:emboss",
    "w:imprint",
    "w:noProof",
    "w:snapToGrid",
    "w:vanish",
    "w:webHidden",
    "w:color",
    "w:spacing",
    "w:w",
    "w:kern",
    "w:position",
    "w:sz",
    "w:szCs",
    "w:highlight",
    "w:u",
    "w:effect",
    "w:bdr",
    "w:shd",
    "w:fitText",
    "w:vertAlign",
    "w:rtl",
    "w:cs",
    "w:em",
    "w:lang",
    "w:eastAsianLayout",
    "w:specVanish",
    "w:oMath",
    "w14:glow",
    "w14:shadow",
    "w14:reflection",
    "w14:textOutline",
    "w14:textFill",
    "w14:scene3d",
    "w14:props3d",
    "w14:ligatures",
    "w14:numForm",
    "w14:numSpacing",
    "w14:stylisticSets",
    "w14:cntxtAlts"
  ];
  var runPropertyRank = (element) => {
    var _element$name;
    if (element.name === "w:rPrChange") return RUN_PROPERTY_ORDER.length + 1;
    const index = RUN_PROPERTY_ORDER.indexOf((_element$name = element.name) !== null && _element$name !== void 0 ? _element$name : "");
    return index === -1 ? RUN_PROPERTY_ORDER.length : index;
  };
  var childElementsOf = (element) => {
    var _element$elements;
    return (_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : [];
  };
  var highestIdIn = (element) => {
    var _element$attributes, _element$elements2;
    const id = Number((_element$attributes = element.attributes) === null || _element$attributes === void 0 ? void 0 : _element$attributes["w:id"]);
    return ((_element$elements2 = element.elements) !== null && _element$elements2 !== void 0 ? _element$elements2 : []).reduce((highest, child2) => Math.max(highest, highestIdIn(child2)), Number.isInteger(id) ? id : 0);
  };
  var isInsideElementAtPath = (path, ancestorPath) => path.length > ancestorPath.length && ancestorPath.every((index, i3) => path[i3] === index);
  var withoutNestedParagraphs = (paragraphs) => paragraphs.filter((paragraph) => !paragraphs.some((other) => isInsideElementAtPath(paragraph.pathToParagraph, other.pathToParagraph)));
  var goToElementFromPath = (json2, path) => {
    let element = json2;
    for (let i3 = 1; i3 < path.length; i3++) {
      const index = path[i3];
      element = element.elements[index];
    }
    return element;
  };
  var goToParentElementFromPath = (json2, path) => goToElementFromPath(json2, path.slice(0, path.length - 1));
  var getLastElementIndexFromPath = (path) => path[path.length - 1];
  var formatter = new Formatter();
  var STYLES_PATH = "word/styles.xml";
  var REFERENCES = /* @__PURE__ */ new Set([
    "w:pStyle",
    "w:rStyle",
    "w:tblStyle",
    "w:basedOn",
    "w:next",
    "w:link"
  ]);
  var idOf = (style) => {
    var _style$attributes;
    return String((_style$attributes = style.attributes) === null || _style$attributes === void 0 ? void 0 : _style$attributes["w:styleId"]);
  };
  var nameOf = (style) => {
    var _style$elements;
    const name = (_style$elements = style.elements) === null || _style$elements === void 0 || (_style$elements = _style$elements.find((element) => element.name === "w:name")) === null || _style$elements === void 0 || (_style$elements = _style$elements.attributes) === null || _style$elements === void 0 ? void 0 : _style$elements["w:val"];
    return name === void 0 ? void 0 : String(name).toLowerCase();
  };
  var childOf$1 = (element, name) => {
    var _element$elements;
    return element === null || element === void 0 || (_element$elements = element.elements) === null || _element$elements === void 0 ? void 0 : _element$elements.find((child2) => child2.name === name);
  };
  var sizeIn = (runProperties) => {
    var _childOf;
    const size = Number((_childOf = childOf$1(runProperties, "w:sz")) === null || _childOf === void 0 || (_childOf = _childOf.attributes) === null || _childOf === void 0 ? void 0 : _childOf["w:val"]);
    return Number.isNaN(size) ? void 0 : size;
  };
  var normalSizeOf = (elements) => {
    var _styles$find, _sizeIn;
    const styles = elements.filter((element) => element.name === "w:style");
    const normal = (_styles$find = styles.find((style) => idOf(style) === "Normal")) !== null && _styles$find !== void 0 ? _styles$find : styles.find((style) => {
      var _style$attributes2;
      return ((_style$attributes2 = style.attributes) === null || _style$attributes2 === void 0 ? void 0 : _style$attributes2["w:type"]) === "paragraph" && nameOf(style) === "normal";
    });
    const defaults = elements.find((element) => element.name === "w:docDefaults");
    return (_sizeIn = sizeIn(childOf$1(normal, "w:rPr"))) !== null && _sizeIn !== void 0 ? _sizeIn : sizeIn(childOf$1(childOf$1(defaults, "w:rPrDefault"), "w:rPr"));
  };
  var formatDefaultStyles = (context, normalSize) => new Map(Object.values(createDefaultStyles({ document: { run: { size: normalSize } } })).map((style) => toJson(stringifyXmlable(formatter.format(style, context))).elements[0]).filter((style) => style.name === "w:style").map((style) => [idOf(style), style]));
  var patchStyles = (parts, createContext) => {
    var _parts$get;
    const templateElements = getFirstLevelElements((_parts$get = parts.get(STYLES_PATH)) !== null && _parts$get !== void 0 ? _parts$get : {}, "w:styles");
    const templateStyles = templateElements.filter((element) => element.name === "w:style");
    const templateIds = new Set(templateStyles.map(idOf));
    let defaultStyles;
    const defaultStyleOf = (id) => {
      var _defaultStyles;
      (_defaultStyles = defaultStyles) !== null && _defaultStyles !== void 0 || (defaultStyles = formatDefaultStyles(createContext(STYLES_PATH), normalSizeOf(templateElements)));
      return defaultStyles.get(id);
    };
    const missingIds = /* @__PURE__ */ new Set();
    const idsInDocument = /* @__PURE__ */ new Map();
    const findIdInDocument = (id) => {
      const style = templateIds.has(id) ? void 0 : defaultStyleOf(id);
      if (style === void 0) return id;
      const sameStyle = templateStyles.find((templateStyle) => {
        var _templateStyle$attrib, _style$attributes3;
        return ((_templateStyle$attrib = templateStyle.attributes) === null || _templateStyle$attrib === void 0 ? void 0 : _templateStyle$attrib["w:type"]) === ((_style$attributes3 = style.attributes) === null || _style$attributes3 === void 0 ? void 0 : _style$attributes3["w:type"]) && nameOf(templateStyle) === nameOf(style);
      });
      if (sameStyle !== void 0) return idOf(sameStyle);
      missingIds.add(id);
      return id;
    };
    const idInDocument = (id) => {
      if (!idsInDocument.has(id)) idsInDocument.set(id, findIdInDocument(id));
      return idsInDocument.get(id);
    };
    const withIdsInDocument = (element) => {
      var _element$name;
      if (REFERENCES.has((_element$name = element.name) !== null && _element$name !== void 0 ? _element$name : "")) return _objectSpread2(_objectSpread2({}, element), {}, { attributes: _objectSpread2(_objectSpread2({}, element.attributes), {}, { "w:val": idInDocument(String(element.attributes["w:val"])) }) });
      return element.elements === void 0 ? element : _objectSpread2(_objectSpread2({}, element), {}, { elements: element.elements.map(withIdsInDocument) });
    };
    const write2 = () => {
      const stylesPart = parts.get(STYLES_PATH);
      if (!stylesPart) return;
      const styles = getFirstLevelElements(stylesPart, "w:styles");
      const ids = new Set(styles.map(idOf));
      for (const id of missingIds) if (!ids.has(id)) {
        ids.add(id);
        styles.push(withIdsInDocument(defaultStyleOf(id)));
      }
    };
    return {
      use: (elements) => elements.map(withIdsInDocument),
      write: write2
    };
  };
  var EMPTY = {
    type: PatchType.PARAGRAPH,
    children: []
  };
  var patchTableRows = ({ json: json2, key, patch, delimiters: { start, end }, patchPlaceholder, renumberDrawings }) => {
    const fieldStart = `${start}${key}.`;
    for (const rows of findRowsToRepeat(json2, fieldStart)) {
      const fields = fieldsIn(rows.elements, fieldStart, end);
      const copies = patch.rows.flatMap((row, index) => {
        const copy = {
          type: "element",
          name: "w:tbl",
          elements: [...index === 0 ? rows.elements.map(copyOf) : renumberDrawings(withoutIds(rows.elements))]
        };
        const fieldPatches = new Map(Object.entries(row).flatMap(([field, p]) => p === void 0 ? [] : [[field, p]]));
        for (const [field, fieldPatch] of fieldPatches) patchPlaceholder(copy, `${key}.${field}`, fieldPatch);
        for (const field of fields.filter((f) => !fieldPatches.has(f))) patchPlaceholder(copy, `${key}.${field}`, EMPTY);
        return copy.elements;
      });
      rows.parent.elements.splice(rows.parent.elements.indexOf(rows.elements[0]), rows.elements.length, ...copies);
      if (rows.table && !hasRows(rows.table.element)) rows.table.parent.elements.splice(rows.table.parent.elements.indexOf(rows.table.element), 1);
    }
  };
  var findRowsToRepeat = (json2, fieldStart) => {
    const found = findLocationOfText(json2, fieldStart).flatMap((paragraph) => {
      const row = rowHolding(json2, paragraph.pathToParagraph);
      return row ? [row] : [];
    });
    const rows = found.filter((row) => !found.some((other) => isInside(row.path, other.path))).filter((row, index, all) => all.findIndex((other) => other.row === row.row) === index);
    return [...new Set(rows.map((row) => row.parent))].flatMap((parent) => {
      const siblingRows = parent.elements.filter((e) => e.name === "w:tr");
      const positions = rows.filter((row) => row.parent === parent).map((row) => siblingRows.indexOf(row.row)).sort((a, b) => a - b);
      const { table } = rows.find((row) => row.parent === parent);
      return positions.reduce((all, position) => {
        const previous = all[all.length - 1];
        return (previous === null || previous === void 0 ? void 0 : previous[previous.length - 1]) === position - 1 ? [...all.slice(0, -1), [...previous, position]] : [...all, [position]];
      }, []).map((group) => {
        const first = parent.elements.indexOf(siblingRows[group[0]]);
        const last = parent.elements.indexOf(siblingRows[group[group.length - 1]]);
        return {
          parent,
          table,
          elements: parent.elements.slice(first, last + 1)
        };
      });
    });
  };
  var rowHolding = (json2, pathToParagraph) => {
    let element = json2;
    let row;
    let table;
    for (let i3 = 1; i3 < pathToParagraph.length; i3++) {
      const child2 = element.elements[pathToParagraph[i3]];
      if (child2.name === "w:tbl") table = {
        element: child2,
        parent: element
      };
      if (child2.name === "w:tr") row = {
        parent: element,
        table,
        row: child2,
        path: pathToParagraph.slice(0, i3 + 1)
      };
      element = child2;
    }
    return row;
  };
  var isInside = (path, ancestorPath) => path.length > ancestorPath.length && ancestorPath.every((index, i3) => path[i3] === index);
  var hasRows = (table) => {
    var _table$elements;
    return ((_table$elements = table.elements) !== null && _table$elements !== void 0 ? _table$elements : []).some((e) => e.name === "w:tr" || e.name !== "w:tblPr" && e.name !== "w:tblGrid" && hasRows(e));
  };
  var fieldsIn = (elements, fieldStart, end) => {
    const fields = findLocationOfText({ elements: [...elements] }, fieldStart).flatMap(({ text }) => text.split(fieldStart).slice(1).flatMap((after) => {
      const fieldEnd = after.indexOf(end);
      return fieldEnd > 0 ? [after.slice(0, fieldEnd)] : [];
    }));
    return [...new Set(fields)];
  };
  var copyOf = (element) => JSON.parse(JSON.stringify(element));
  var ATTRIBUTES_TO_REMOVE = ["w14:paraId", "w14:textId"];
  var ELEMENTS_TO_REMOVE = ["w:bookmarkStart", "w:bookmarkEnd"];
  var withoutIds = (elements, parent) => elements.filter((e) => {
    var _e$name;
    return !ELEMENTS_TO_REMOVE.includes((_e$name = e.name) !== null && _e$name !== void 0 ? _e$name : "") && !((parent === null || parent === void 0 ? void 0 : parent.name) === "w:sdtPr" && e.name === "w:id");
  }).map((e) => _objectSpread2(_objectSpread2(_objectSpread2({}, e), e.attributes === void 0 ? {} : { attributes: Object.fromEntries(Object.entries(e.attributes).filter(([name]) => !ATTRIBUTES_TO_REMOVE.includes(name))) }), e.elements === void 0 ? {} : { elements: [...withoutIds(e.elements, e)] }));
  var isUtf16 = (bytes) => bytes[0] === 255 && bytes[1] === 254 || bytes[0] === 254 && bytes[1] === 255;
  var readThemeColors = (files) => {
    var _find;
    const path = themePathOf(files, "word/document.xml");
    const theme = path === void 0 ? void 0 : (_find = [...files].find(([name]) => isSamePart(name, path))) === null || _find === void 0 ? void 0 : _find[1];
    return theme === void 0 || isUtf16(theme) ? void 0 : themeColorValues(readThemeColorValues(decodeUtf8(theme)));
  };
  var findSpacedPlaceholder = (text, from, { start, end }, isKey) => {
    for (let index = text.indexOf(start, from); index !== -1; index = text.indexOf(start, index + 1)) {
      const endIndex = text.indexOf(end, index + start.length);
      if (endIndex === -1) return;
      const content = text.slice(index + start.length, endIndex);
      const key = content.trim();
      if (key !== content && isKey(key)) return {
        index,
        placeholder: text.slice(index, endIndex + end.length),
        trimmed: `${start}${key}${end}`
      };
    }
  };
  var trimInText = (text, delimiters, isKey) => {
    let trimmed = text;
    for (let found = findSpacedPlaceholder(trimmed, 0, delimiters, isKey); found !== void 0; found = findSpacedPlaceholder(trimmed, found.index + found.trimmed.length, delimiters, isKey)) trimmed = `${trimmed.slice(0, found.index)}${found.trimmed}${trimmed.slice(found.index + found.placeholder.length)}`;
    return trimmed;
  };
  var paragraphsIn = (element) => {
    var _element$elements;
    return ((_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : []).flatMap((child2) => [...child2.name === "w:p" ? [child2] : [], ...paragraphsIn(child2)]);
  };
  var trimInParagraph = (paragraph, delimiters, isKey) => {
    const render = () => renderParagraphNode({
      element: paragraph,
      index: 0,
      parent: void 0
    });
    for (let rendered = render(), found = findSpacedPlaceholder(rendered.text, 0, delimiters, isKey); found !== void 0; rendered = render(), found = findSpacedPlaceholder(rendered.text, found.index + found.trimmed.length, delimiters, isKey)) replaceTokenInParagraphElement({
      paragraphElement: paragraph,
      renderedParagraph: rendered,
      originalText: found.placeholder,
      replacementText: found.trimmed,
      fromIndex: found.index
    });
  };
  var trimPlaceholders = (json2, { delimiters, textKeys, tableRowsKeys, drawingKeys }) => {
    const isTextKey = (key) => textKeys.has(key) || tableRowsKeys.some((tableRowsKey) => key.startsWith(`${tableRowsKey}.`));
    for (const paragraph of paragraphsIn(json2)) trimInParagraph(paragraph, delimiters, isTextKey);
    const isDrawingKey = (key) => drawingKeys.has(key);
    for (const { properties } of findDrawings(json2)) for (const name of ["descr", "title"]) {
      var _properties$attribute;
      const text = (_properties$attribute = properties.attributes) === null || _properties$attribute === void 0 ? void 0 : _properties$attribute[name];
      if (text !== void 0) properties.attributes[name] = trimInText(String(text), delimiters, isDrawingKey);
    }
  };
  var shapeTypeIdOf = (element) => {
    var _element$attributes;
    return element.name === "v:shapetype" && ((_element$attributes = element.attributes) === null || _element$attributes === void 0 ? void 0 : _element$attributes.id) !== void 0 ? String(element.attributes.id) : void 0;
  };
  var findShapeTypeIds = (element) => {
    var _element$elements;
    const id = shapeTypeIdOf(element);
    return [...id === void 0 ? [] : [id], ...((_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : []).flatMap(findShapeTypeIds)];
  };
  var removeShapeTypesIn = (part) => {
    const idsInPart = new Set(findShapeTypeIds(part));
    const remove = (element) => {
      const id = shapeTypeIdOf(element);
      if (id !== void 0) {
        if (idsInPart.has(id)) return [];
        idsInPart.add(id);
        return [element];
      }
      return [element.elements === void 0 ? element : _objectSpread2(_objectSpread2({}, element), {}, { elements: element.elements.flatMap(remove) })];
    };
    return (elements) => elements.flatMap(remove);
  };
  var assertValidPatch = (key, patch, { inTableRow }) => {
    if ((patch === null || patch === void 0 ? void 0 : patch.type) === PatchType.TABLE_ROWS && Array.isArray(patch.rows)) {
      for (const row of patch.rows) {
        if (typeof row !== "object" || row === null) throw new Error(`Invalid patch "${key}". Expected each of its rows to be an object of patches, by the name of their field`);
        for (const [field, fieldPatch] of Object.entries(row)) if (fieldPatch !== void 0) assertValidPatch(`${key}.${field}`, fieldPatch, { inTableRow: true });
      }
      return;
    }
    if (!((patch === null || patch === void 0 ? void 0 : patch.type) === PatchType.DRAWING ? !inTableRow && typeof patch.patch === "function" : (patch === null || patch === void 0 ? void 0 : patch.type) !== PatchType.TABLE_ROWS && Array.isArray(patch === null || patch === void 0 ? void 0 : patch.children))) throw new Error(`Invalid patch "${key}". Expected { type: PatchType.PARAGRAPH or PatchType.DOCUMENT, children: [...] }, ${inTableRow ? "or { type: PatchType.TABLE_ROWS, rows: [...] }" : "{ type: PatchType.TABLE_ROWS, rows: [...] }, or a drawing patch such as ImagePatch, or ChartDataPatch from docx/charts"}`);
  };
  var imageReplacer = new ImageReplacer();
  var UTF16LE = new Uint8Array([255, 254]);
  var UTF16BE = new Uint8Array([254, 255]);
  var PATCHED_PART_ROOTS = /* @__PURE__ */ new Set([
    "w:document",
    "w:hdr",
    "w:ftr",
    "w:footnotes",
    "w:endnotes",
    "w:comments"
  ]);
  var compareByteArrays = (a, b) => {
    if (a.length !== b.length) return false;
    for (let i3 = 0; i3 < a.length; i3++) if (a[i3] !== b[i3]) return false;
    return true;
  };
  var patchDocument = (function() {
    var _ref = _asyncToGenerator(function* ({ outputType, data, patches, keepOriginalStyles, placeholderDelimiters = {
      start: "{{",
      end: "}}"
    }, recursive = true, trimPlaceholders: trimPlaceholders$1 = false, footnotes, endnotes, numbering = { config: [] }, pageNumbers, properties }) {
      const zipContent = yield loadZip(data);
      const contexts = /* @__PURE__ */ new Map();
      const themeColors = readThemeColors(zipContent);
      const contentTypeOverrides = [];
      const parts = new PackageParts({ addOverride: (contentType, partName) => contentTypeOverrides.push({
        contentType,
        partName
      }) }, new Set([...zipContent.keys()].filter((path) => path.startsWith("word/")).map((path) => path.slice(5))));
      const file = {
        Media: new Media((extension) => parts.takePath("media", "image", extension)),
        Numbering: new Numbering(numbering),
        Theme: themeColors && { Colors: themeColors },
        FootNotes: { View: { idOf: (reference, note, context) => carryNote("footnotes", reference, note, context) } },
        Endnotes: { View: { idOf: (reference, note, context) => carryNote("endnotes", reference, note, context) } },
        PackageParts: parts
      };
      const map = /* @__PURE__ */ new Map();
      const imageRelationshipAdditions = [];
      const relationshipAdditions = [];
      let hasMedia = false;
      const binaryContentMap = /* @__PURE__ */ new Map();
      checkPlaceholderDelimiters(placeholderDelimiters);
      const { start, end } = placeholderDelimiters;
      for (const [key, patch] of Object.entries(patches)) assertValidPatch(key, patch, { inTableRow: false });
      for (const [key, binaryValue] of zipContent) {
        var _json$elements;
        const startBytes = binaryValue.slice(0, 2);
        if (compareByteArrays(startBytes, UTF16LE) || compareByteArrays(startBytes, UTF16BE)) {
          binaryContentMap.set(key, binaryValue);
          continue;
        }
        if (!key.endsWith(".xml") && !key.endsWith(".rels")) {
          binaryContentMap.set(key, binaryValue);
          continue;
        }
        const json2 = toJson(decodeUtf8(binaryValue));
        const root = (_json$elements = json2.elements) === null || _json$elements === void 0 ? void 0 : _json$elements.find((i3) => {
          var _i$name;
          return PATCHED_PART_ROOTS.has((_i$name = i3.name) !== null && _i$name !== void 0 ? _i$name : "");
        });
        if (root && root.attributes) {
          for (const ns of [
            "mc",
            "wp",
            "r",
            "w15",
            "m",
            "v",
            "o"
          ]) root.attributes[`xmlns:${ns}`] = DocumentAttributeNamespaces[ns];
          root.attributes["mc:Ignorable"] = `${root.attributes["mc:Ignorable"] || ""} w15`.trim();
        }
        map.set(key, json2);
      }
      const renumberBookmarks = renumberBookmarksAvoiding([...map.values()].flatMap(findBookmarkIds));
      const renumberDrawings = renumberDrawingsAvoiding([...map.values()].flatMap(findDrawingIds));
      const renumberFitText = renumberFitTextAvoiding([...map.values()].flatMap(findFitTextIds));
      const viewWrappers = /* @__PURE__ */ new Map();
      const viewWrapperOf = (key) => {
        const existing = viewWrappers.get(key);
        if (existing) return existing;
        const viewWrapper = { Relationships: { addRelationship: (id, type, target, targetMode) => {
          relationshipAdditions.push({
            key,
            id,
            type,
            target,
            targetMode
          });
        } } };
        viewWrappers.set(key, viewWrapper);
        return viewWrapper;
      };
      const createContext = (key) => ({
        file,
        viewWrapper: viewWrapperOf(key),
        stack: []
      });
      const addContentTypeOverride = (contentType, partName) => {
        contentTypeOverrides.push({
          contentType,
          partName
        });
      };
      const styles = patchStyles(map, createContext);
      const lists = patchNumbering(file.Numbering, map, {
        createContext,
        addContentTypeOverride
      });
      const notes = patchNotes({
        footnotes,
        endnotes
      }, map, {
        createContext,
        addContentTypeOverride,
        renumberBookmarks,
        renumberDrawings,
        renumberFitText,
        renumberLists: lists.renumber,
        useStyles: styles.use
      });
      const carryNote = (kind, reference, note, context) => context.viewWrapper === viewWrapperOf("word/document.xml") ? notes.carry(kind, reference, note) : void 0;
      if (trimPlaceholders$1) {
        const keysWhere = (test) => Object.entries(patches).flatMap(([key, patch]) => test(patch.type) ? [key] : []);
        const keys = {
          delimiters: {
            start,
            end
          },
          textKeys: new Set(keysWhere((type) => type !== PatchType.TABLE_ROWS && type !== PatchType.DRAWING)),
          tableRowsKeys: keysWhere((type) => type === PatchType.TABLE_ROWS),
          drawingKeys: new Set(keysWhere((type) => type === PatchType.DRAWING))
        };
        for (const [key, json2] of map) if (key.startsWith("word/") && !key.endsWith(".rels")) trimPlaceholders(json2, keys);
      }
      patchDrawings({
        parts: map,
        binaryParts: binaryContentMap,
        file,
        patches: Object.entries(patches).flatMap(([key, patch]) => patch.type === PatchType.DRAWING ? [[key, patch]] : []),
        delimiters: {
          start,
          end
        }
      }, createContext);
      const textPatches = Object.entries(patches).flatMap(([key, patch]) => patch.type === PatchType.DRAWING ? [] : [[key, patch]]);
      const patchesInOrder = [...textPatches.filter(([, patch]) => patch.type === PatchType.TABLE_ROWS), ...textPatches.filter(([, patch]) => patch.type !== PatchType.TABLE_ROWS)];
      for (const [key, json2] of [...map]) {
        if (!key.startsWith("word/") || key.endsWith(".xml.rels")) continue;
        const context = createContext(key);
        contexts.set(key, context);
        const removeShapeTypes = removeShapeTypesIn(json2);
        const patchPlaceholder = (element, patchKey, patchValue) => {
          if (patchValue.type === PatchType.TABLE_ROWS) {
            patchTableRows({
              json: element,
              key: patchKey,
              patch: patchValue,
              delimiters: {
                start,
                end
              },
              patchPlaceholder,
              renumberDrawings
            });
            return;
          }
          const hyperlinkRelationships = [];
          const { didFindOccurrence } = replacer({
            json: element,
            patch: _objectSpread2(_objectSpread2({}, patchValue), {}, { children: patchValue.children.flatMap((child2) => child2 instanceof Bookmark ? child2.writtenAs : [child2]).map((child2) => {
              if (child2 instanceof ExternalHyperlink) {
                const { target, anchor } = externalHyperlinkTarget(child2.options.link);
                const concreteHyperlink = new ConcreteHyperlink(child2.options.children, uniqueId(), anchor, child2.options.link);
                hyperlinkRelationships.push({
                  key,
                  id: concreteHyperlink.linkId,
                  type: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink",
                  target,
                  targetMode: TargetModeType.EXTERNAL
                });
                return concreteHyperlink;
              } else return child2;
            }) }),
            patchText: `${start}${patchKey}${end}`,
            context,
            keepOriginalStyles,
            recursive,
            renumberIds: (elements) => styles.use(lists.renumber(notes.renumber(renumberFitText(renumberBookmarks(renumberDrawings(removeShapeTypes(elements)))))))
          });
          if (didFindOccurrence) relationshipAdditions.push(...hyperlinkRelationships);
        };
        for (const [patchKey, patchValue] of patchesInOrder) patchPlaceholder(json2, patchKey, patchValue);
      }
      notes.write();
      lists.write();
      styles.write();
      for (const [key, json2] of map) {
        if (!key.startsWith("word/") || key.endsWith(".xml.rels")) continue;
        const mediaDatas = imageReplacer.getMediaData(JSON.stringify(json2), file.Media);
        if (mediaDatas.length > 0) {
          hasMedia = true;
          imageRelationshipAdditions.push({
            key,
            mediaDatas
          });
        }
      }
      for (const { key, mediaDatas } of imageRelationshipAdditions) {
        var _map$get;
        const relationshipKey = relationshipsPathOf(key);
        const relationshipsJson = (_map$get = map.get(relationshipKey)) !== null && _map$get !== void 0 ? _map$get : createRelationshipFile();
        map.set(relationshipKey, relationshipsJson);
        const index = getNextRelationshipIndex(relationshipsJson);
        const newJson = imageReplacer.replace(JSON.stringify(map.get(key)), mediaDatas, index);
        map.set(key, JSON.parse(newJson));
        for (let i3 = 0; i3 < mediaDatas.length; i3++) {
          const { fileName } = mediaDatas[i3];
          appendRelationship(relationshipsJson, index + i3, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${fileName}`);
        }
      }
      for (const { key, id, type, target, targetMode } of relationshipAdditions) {
        var _map$get2;
        const relationshipKey = relationshipsPathOf(key);
        const relationshipsJson = (_map$get2 = map.get(relationshipKey)) !== null && _map$get2 !== void 0 ? _map$get2 : createRelationshipFile();
        map.set(relationshipKey, relationshipsJson);
        appendRelationship(relationshipsJson, id, type, target, targetMode);
      }
      if (pageNumbers) yield fillTemplatePageNumbers(map, pageNumbers, binaryContentMap);
      if (properties) patchCoreProperties(map, binaryContentMap, properties, { addContentTypeOverride });
      const packageParts = xmlifyPackageParts(file, void 0);
      if (hasMedia || contentTypeOverrides.length > 0) {
        const contentTypesJson = map.get("[Content_Types].xml");
        if (!contentTypesJson) throw new Error("Could not find content types file");
        if (hasMedia) {
          appendContentType(contentTypesJson, "image/png", "png");
          appendContentType(contentTypesJson, "image/jpeg", "jpeg");
          appendContentType(contentTypesJson, "image/jpeg", "jpg");
          appendContentType(contentTypesJson, "image/bmp", "bmp");
          appendContentType(contentTypesJson, "image/gif", "gif");
          appendContentType(contentTypesJson, "image/svg+xml", "svg");
        }
        for (const { contentType, partName } of contentTypeOverrides) appendContentTypeOverride(contentTypesJson, contentType, partName);
      }
      return zipOutput(zipFiles([
        ...[...map].map(([key, value]) => [key, stringifyElement(value)]),
        ...binaryContentMap,
        ...file.Media.Array.map(({ data: media, fileName }) => [`word/media/${fileName}`, media]),
        ...packageParts.map(({ path, data: partData }) => [path, partData])
      ]), outputType, "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
    });
    return function patchDocument2(_x) {
      return _ref.apply(this, arguments);
    };
  })();
  var isSearched = (path) => path.startsWith("word/") && /\.(xml|rels)$/.test(path) && !path.endsWith(".xml.rels");
  var patchDetector = (function() {
    var _ref = _asyncToGenerator(function* ({ data, placeholderDelimiters = {
      start: "{{",
      end: "}}"
    }, trimPlaceholders: trimPlaceholders2 = false }) {
      checkPlaceholderDelimiters(placeholderDelimiters);
      const pattern = placeholderPattern(placeholderDelimiters);
      const zipContent = yield loadZip(data, isSearched);
      const patches = /* @__PURE__ */ new Set();
      for (const [, value] of zipContent) {
        const json2 = toJson(decodeUtf8(value));
        [...traverse(json2).map((p) => p.text), ...findDrawings(json2).flatMap(({ properties }) => altTextOf(properties))].flatMap((text) => {
          var _text$match;
          return (_text$match = text.match(pattern)) !== null && _text$match !== void 0 ? _text$match : [];
        }).map((patch) => trimPlaceholders2 ? patch.trim() : patch).filter((patch) => patch !== "").forEach((patch) => patches.add(patch));
      }
      return Array.from(patches);
    });
    return function patchDetector2(_x) {
      return _ref.apply(this, arguments);
    };
  })();
  var escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  var placeholderPattern = ({ start, end }) => new RegExp(`(?<=${escapeRegExp(start)})(?:(?!${escapeRegExp(start)}).)+?(?=${escapeRegExp(end)})`, "gs");

  // src/periodi.ts
  var fa2 = (n) => 2e3 - n;
  function romano(n) {
    const v = [
      [1e3, "M"],
      [900, "CM"],
      [500, "D"],
      [400, "CD"],
      [100, "C"],
      [90, "XC"],
      [50, "L"],
      [40, "XL"],
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];
    let s = "";
    for (const [k, r] of v) while (n >= k) {
      s += r;
      n -= k;
    }
    return s;
  }
  var NOMI_SECOLI = {
    13: "'200, Duecento",
    14: "'300, Trecento",
    15: "'400, Quattrocento",
    16: "'500, Cinquecento",
    17: "'600, Seicento",
    18: "'700, Settecento",
    19: "'800, Ottocento",
    20: "'900, Novecento"
  };
  function gruppiPeriodi(annoOggi) {
    const ere = [
      { nome: "Precambriano", t0: fa2(454e7), t1: fa2(5388e5) },
      { nome: "Paleozoico", t0: fa2(5388e5), t1: fa2(2519e5) },
      { nome: "Mesozoico", t0: fa2(2519e5), t1: fa2(66e6) },
      { nome: "Cenozoico", t0: fa2(66e6), t1: annoOggi },
      { nome: "Preistoria umana", t0: fa2(3e5), t1: 1 - 3200 },
      { nome: "Storia antica", t0: 1 - 3200, t1: 476 },
      { nome: "Medioevo", t0: 476, t1: 1492 },
      { nome: "Et\xE0 moderna", t0: 1492, t1: 1789 },
      { nome: "Et\xE0 contemporanea", t0: 1789, t1: annoOggi }
    ];
    const millenni = [];
    for (let m = 10; m >= 1; m--) millenni.push({ nome: `${romano(m)} millennio a.C.`, t0: 1 - m * 1e3, t1: 1 - (m - 1) * 1e3 });
    for (let m = 1; m <= 3; m++) millenni.push({ nome: `${romano(m)} millennio d.C.`, t0: (m - 1) * 1e3 + 1, t1: Math.min(m * 1e3 + 1, annoOggi) });
    const secoliAC = [];
    for (let n = 30; n >= 1; n--) secoliAC.push({ nome: `${romano(n)} sec. a.C.`, t0: 1 - n * 100, t1: 1 - (n - 1) * 100 });
    const secoliDC = [];
    const ultimo = Math.floor((annoOggi - 1) / 100) + 1;
    for (let n = 1; n <= ultimo; n++) {
      const extra = NOMI_SECOLI[n] ? ` (${NOMI_SECOLI[n]})` : "";
      secoliDC.push({ nome: `${romano(n)} sec.${extra}`, t0: (n - 1) * 100 + 1, t1: Math.min(n * 100 + 1, annoOggi) });
    }
    return [
      { nome: "Ere e grandi periodi", periodi: ere },
      { nome: "Millenni", periodi: millenni },
      { nome: "Secoli avanti Cristo", periodi: secoliAC },
      { nome: "Secoli dopo Cristo", periodi: secoliDC }
    ];
  }
  function testoDurata(anni) {
    const a = Math.abs(anni);
    const tondo = (x3) => numero(+x3.toPrecision(x3 >= 100 ? 3 : 2));
    if (a >= 1e9) return `${tondo(a / 1e9)} miliardi di anni`;
    if (a >= 1e6) return `${tondo(a / 1e6)} milioni di anni`;
    if (a >= 1.5) return `${tondo(a)} anni`;
    if (a >= 2 / 12) return `${Math.round(a * 12)} mesi`;
    const g = Math.max(1, Math.round(a * 365.25));
    return g === 1 ? "1 giorno" : `${g} giorni`;
  }

  // src/media.ts
  function ancoraValido(m, id, titoloWiki) {
    if (m.richiesta === void 0) return !id.startsWith("mio-");
    return m.richiesta === (titoloWiki ?? "");
  }
  var VERSIONE = "v4";
  var chiave = (lingua, id) => `${lingua}:${id}`;
  async function pulisciVersioniVecchie() {
    const da = [];
    for (let i3 = 0; i3 < localStorage.length; i3++) {
      const k = localStorage.key(i3);
      if (k.startsWith("media:")) da.push(k);
    }
    da.forEach((k) => localStorage.removeItem(k));
    try {
      for (const r of await tutti("cache")) if (r.valore.versione !== VERSIONE) await togli("cache", r.chiave);
    } catch {
    }
  }
  async function svuotaCache() {
    const n = await conta("cache");
    await svuota("cache");
    await svuota("immagini");
    oggettiUrl.forEach((u) => URL.revokeObjectURL(u));
    oggettiUrl.clear();
    return n;
  }
  var oggettiUrl = /* @__PURE__ */ new Map();
  async function conImmagineLocale(m) {
    const url = m.immagine?.url;
    if (!url) return m;
    let locale = oggettiUrl.get(url);
    if (!locale) {
      const b = await leggi("immagini", url).catch(() => void 0);
      if (!b) return m;
      locale = URL.createObjectURL(b);
      oggettiUrl.set(url, locale);
    }
    return { ...m, immagine: { ...m.immagine, url: locale, grande: m.immagine.grande ?? url } };
  }
  async function salvaImmagine(url) {
    if (await leggi("immagini", url).catch(() => void 0)) return;
    const r = await fetch(url);
    if (!r.ok) return;
    const b = await r.blob();
    if (!b.type.startsWith("image/") || b.size > 8 * 1024 * 1024) return;
    await scrivi("immagini", url, b);
  }
  async function leggiCache(lingua, id) {
    const r = await leggi("cache", chiave(lingua, id));
    return r && r.versione === VERSIONE ? JSON.parse(r.json) : void 0;
  }
  async function json(url) {
    const r = await fetch(url);
    if (!r.ok) throw new Error(`${r.status} ${url}`);
    return r.json();
  }
  var filePath = (nome, larghezza) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(nome.replace(/ /g, "_"))}${larghezza ? `?width=${larghezza}` : ""}`;
  function valori(entita, prop) {
    return (entita?.claims?.[prop] ?? []).map((c) => c?.mainsnak?.datavalue?.value).filter((v) => v !== void 0).map((v) => typeof v === "string" ? v : v.id ?? "");
  }
  var SINTETICO = /\b(midi|synth\w*|sintetizz\w*|computer[- ]generated|musescore|lilypond|sibelius|finale \d|noteworthy|chiptune|8[- ]bit|ringtone|soundfont|vocaloid|rosegarden)\b/i;
  function registrazioneVera(p, tipo) {
    const info = p?.imageinfo?.[0];
    if (!info?.url) return false;
    const mime = String(info.mime ?? "");
    if (/midi/i.test(mime) || /\.(mid|midi|kar)$/i.test(info.url)) return false;
    if (tipo === "audio" && !/^(audio|application\/ogg|video\/webm)/.test(mime)) return false;
    const categorie = (p.categories ?? []).map((c) => c.title).join(" ");
    if (SINTETICO.test(String(p.title)) || SINTETICO.test(categorie)) return false;
    const durata = Number(info.duration ?? 0);
    if (durata && durata < 20) return false;
    return true;
  }
  async function fileCommons(parametri, tipo) {
    const url = `https://commons.wikimedia.org/w/api.php?action=query&${parametri}&prop=imageinfo|categories&iiprop=url|mime|size&cllimit=50&format=json&origin=*`;
    const d = await json(url);
    return Object.values(d?.query?.pages ?? {}).sort((a, b) => (a.index ?? 0) - (b.index ?? 0)).filter((p) => registrazioneVera(p, tipo));
  }
  var daPagina = (p) => ({ url: p.imageinfo[0].url, titolo: String(p.title).replace(/^File:/, "").replace(/\.[a-z0-9]+$/i, "") });
  async function verificaFile(nomi, tipo) {
    if (!nomi.length) return [];
    const titoli = nomi.map((n) => "File:" + n).join("|");
    return (await fileCommons(`titles=${encodeURIComponent(titoli)}`, tipo)).map(daPagina);
  }
  async function cercaSuCommons(testo, tipo, quanti = 2) {
    const q = `${testo} filetype:${tipo} -midi -synth -musescore`;
    const pagine = await fileCommons(`generator=search&gsrnamespace=6&gsrlimit=12&gsrsearch=${encodeURIComponent(q)}`, tipo);
    return pagine.slice(0, quanti).map(daPagina);
  }
  var LINGUE = {
    Q652: ["it", "italiano"],
    Q1860: ["en", "inglese"],
    Q397: ["la", "latino"],
    Q35497: ["el", "greco antico"],
    Q36510: ["el", "greco"],
    Q9129: ["el", "greco"],
    Q150: ["fr", "francese"],
    Q35222: ["fr", "francese antico"],
    Q188: ["de", "tedesco"],
    Q1321: ["es", "spagnolo"],
    Q5146: ["pt", "portoghese"],
    Q7737: ["ru", "russo"],
    Q36395: ["en", "inglese medio"],
    Q9288: ["he", "ebraico"],
    Q13955: ["ar", "arabo"],
    Q7850: ["zh", "cinese"],
    Q11059: ["sa", "sanscrito"],
    Q5287: ["ja", "giapponese"],
    Q9168: ["fa", "persiano"],
    Q809: ["pl", "polacco"],
    Q7411: ["nl", "olandese"],
    Q9610: ["bn", "bengalese"],
    Q9027: ["sv", "svedese"],
    Q9035: ["da", "danese"],
    Q9043: ["no", "norvegese"],
    Q1412: ["fi", "finlandese"],
    Q9056: ["cs", "ceco"],
    Q9067: ["hu", "ungherese"],
    Q256: ["tr", "turco"],
    Q8798: ["uk", "ucraino"],
    Q7026: ["ca", "catalano"]
  };
  var urlWikisource = (codice, titolo) => `https://${codice}.wikisource.org/wiki/${encodeURIComponent(titolo.replace(/ /g, "_"))}`;
  var cercaWikisource = (codice, testo) => `https://${codice}.wikisource.org/w/index.php?search=${encodeURIComponent(testo)}`;
  async function testiLetterari(opera, nomeEvento) {
    const out = [];
    const lingue = [...valori(opera, "P407"), ...valori(opera, "P364")].filter((q) => LINGUE[q]);
    const originale = lingue[0];
    const [codOrig, nomeOrig] = originale ? LINGUE[originale] : ["", ""];
    const titoloOriginale = opera?.claims?.P1476?.[0]?.mainsnak?.datavalue?.value?.text;
    const idEdizioni = valori(opera, "P747").slice(0, 50);
    let edizioni = [];
    if (idEdizioni.length) {
      try {
        const d = await json(`https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${idEdizioni.join("|")}&props=claims|sitelinks&format=json&origin=*`);
        edizioni = Object.values(d?.entities ?? {});
      } catch {
      }
    }
    const trovaSuWikisource = (q) => {
      const cod = LINGUE[q]?.[0];
      if (!cod) return void 0;
      const sito = `${cod}wikisource`;
      const diretto = opera?.sitelinks?.[sito]?.title;
      if (diretto && (q === originale || !originale || lingue.includes(q))) return urlWikisource(cod, diretto);
      for (const e of edizioni) {
        const t = e?.sitelinks?.[sito]?.title;
        if (t && valori(e, "P407").includes(q)) return urlWikisource(cod, t);
      }
      if (diretto) return urlWikisource(cod, diretto);
      return void 0;
    };
    if (originale) {
      const url = trovaSuWikisource(originale);
      if (url) out.push({ tipo: "testo", titolo: `Testo originale (${nomeOrig}) su Wikisource`, url });
      else if (codOrig) out.push({ tipo: "ricerca", titolo: `Cerca il testo originale (${nomeOrig}) su Wikisource`, url: cercaWikisource(codOrig, titoloOriginale ?? nomeEvento) });
    }
    if (originale !== "Q652" && originale !== "Q1860") {
      const it = trovaSuWikisource("Q652");
      const en = it ? void 0 : trovaSuWikisource("Q1860");
      if (it) out.push({ tipo: "testo", titolo: "Traduzione italiana su Wikisource", url: it });
      else if (en) out.push({ tipo: "testo", titolo: "Traduzione inglese su Wikisource", url: en });
      else out.push({ tipo: "ricerca", titolo: "Cerca una traduzione italiana su Wikisource", url: cercaWikisource("it", nomeEvento) });
    }
    for (const g of valori(opera, "P2034").slice(0, 1)) out.push({ tipo: "testo", titolo: "Project Gutenberg", url: `https://www.gutenberg.org/ebooks/${g}` });
    for (const a of valori(opera, "P724").slice(0, 1)) out.push({ tipo: "testo", titolo: "Internet Archive", url: `https://archive.org/details/${a}` });
    if (!out.some((c) => c.tipo === "testo") && (originale === "Q652" || !originale)) {
      out.push({ tipo: "ricerca", titolo: "Cerca il testo su Liber Liber", url: `https://liberliber.it/?s=${encodeURIComponent(nomeEvento)}` });
    }
    return out;
  }
  var VERBI = /^(nasce|nascono|muore|vive|esce|escono|prima (pubblicazione|rappresentazione|esecuzione|edizione)( de(l|lla|i|gli|lle)?| di)?|viene (fondat[oa]|pubblicat[oa]|eletto)|inizio|fine|si sviluppa|compaiono)\s+/i;
  async function cercaVoce(nomeEvento, testo) {
    const link = testo.match(/\]\(https:\/\/it\.wikipedia\.org\/wiki\/([^)#?]+)\)/);
    if (link) return decodeURIComponent(link[1]).replace(/_/g, " ");
    const q = nomeEvento.replace(/…$/, "").replace(VERBI, "");
    const d = await json(`https://it.wikipedia.org/w/api.php?action=query&list=search&srlimit=1&srsearch=${encodeURIComponent(q)}&format=json&origin=*`);
    return d?.query?.search?.[0]?.title;
  }
  async function contenutoSalvato(id, titoloWiki, lingua) {
    try {
      const v = await leggiCache(lingua, id);
      return v && ancoraValido(v, id, titoloWiki) ? await conImmagineLocale(v) : void 0;
    } catch {
      return void 0;
    }
  }
  async function scaricaMedia(id, titoloWiki, categoria2, lingua, nomeEvento, testo = "") {
    const salvato = await contenutoSalvato(id, titoloWiki, lingua);
    if (salvato) return salvato;
    const m = { audio: [], video: [], collegamenti: [], scaricatoIl: Date.now(), richiesta: titoloWiki ?? "" };
    if (!titoloWiki) {
      titoloWiki = await cercaVoce(nomeEvento, testo);
      if (!titoloWiki) throw new Error("nessuna voce trovata");
      m.cercata = true;
    }
    const cercaEntita = async (titolo) => {
      const wd = await json(`https://www.wikidata.org/w/api.php?action=wbgetentities&sites=itwiki&titles=${encodeURIComponent(titolo)}&props=claims|sitelinks&format=json&origin=*`);
      return Object.values(wd?.entities ?? {}).find((e) => !("missing" in e));
    };
    let entita = await cercaEntita(titoloWiki);
    if (!entita) {
      const trovato = await cercaVoce(titoloWiki.replace(/_/g, " "), "");
      if (trovato) {
        titoloWiki = trovato;
        entita = await cercaEntita(trovato);
        m.cercata = true;
      }
    }
    const sitelink = (sito) => entita?.sitelinks?.[sito]?.title;
    const linguaPagina = lingua === "en" && sitelink("enwiki") ? "en" : "it";
    const titoloPagina = linguaPagina === "en" ? sitelink("enwiki") : titoloWiki;
    try {
      const s = await json(`https://${linguaPagina}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(titoloPagina.replace(/ /g, "_"))}`);
      m.pagina = { titolo: s.title, url: s.content_urls?.desktop?.page ?? `https://${linguaPagina}.wikipedia.org/wiki/${encodeURIComponent(titoloPagina)}`, estratto: s.extract };
      if (s.thumbnail?.source) m.immagine = { url: s.thumbnail.source, grande: s.originalimage?.source };
    } catch {
    }
    const umano = valori(entita, "P31").includes("Q5");
    const immagineWD = valori(entita, "P18")[0];
    if (immagineWD && (categoria2 === "arte" || !m.immagine)) m.immagine = { url: filePath(immagineWD, 900), grande: filePath(immagineWD) };
    const nomeRicerca = m.pagina?.titolo ?? nomeEvento;
    if (!umano && categoria2 === "letteratura") {
      m.collegamenti.push(...await testiLetterari(entita, nomeEvento));
    }
    if (!umano && categoria2 === "musica") {
      try {
        m.audio = await verificaFile(valori(entita, "P51").slice(0, 4), "audio");
      } catch {
        m.audio = [];
      }
      m.audio = m.audio.slice(0, 2);
      if (!m.audio.length) {
        try {
          m.audio = await cercaSuCommons(nomeRicerca, "audio");
        } catch {
        }
      }
      for (const s of valori(entita, "P839").slice(0, 1)) m.collegamenti.push({ tipo: "testo", titolo: "Partitura su IMSLP", url: `https://imslp.org/wiki/${encodeURIComponent(s)}` });
      for (const y of valori(entita, "P1651").slice(0, 1)) m.collegamenti.push({ tipo: "video", titolo: "Ascolta su YouTube", url: `https://www.youtube.com/watch?v=${y}` });
      if (!m.audio.length && !valori(entita, "P1651").length) {
        m.collegamenti.push({ tipo: "ricerca", titolo: "Cerca un ascolto su YouTube", url: `https://www.youtube.com/results?search_query=${encodeURIComponent(nomeRicerca)}` });
      }
    }
    if (!umano && categoria2 === "cinema") {
      try {
        m.video = (await verificaFile(valori(entita, "P10").slice(0, 2), "video")).slice(0, 1);
      } catch {
        m.video = [];
      }
      if (!m.video.length) {
        try {
          m.video = await cercaSuCommons(nomeRicerca, "video", 1);
        } catch {
        }
      }
      for (const a of valori(entita, "P724").slice(0, 1)) m.collegamenti.push({ tipo: "video", titolo: "Film completo su Internet Archive", url: `https://archive.org/details/${a}` });
      for (const y of valori(entita, "P1651").slice(0, 1)) m.collegamenti.push({ tipo: "video", titolo: "Guarda su YouTube", url: `https://www.youtube.com/watch?v=${y}` });
      m.collegamenti.push({ tipo: "ricerca", titolo: "Cerca il trailer su YouTube", url: `https://www.youtube.com/results?search_query=${encodeURIComponent(nomeRicerca + " trailer")}` });
    }
    const midi = (u) => /\.(mid|midi|kar)(\?|#|$)/i.test(u) || /midi/i.test(decodeURIComponent(u));
    m.audio = m.audio.filter((a) => !midi(a.url));
    m.video = m.video.filter((v) => !midi(v.url));
    m.collegamenti = m.collegamenti.filter((c) => !midi(c.url));
    try {
      const vecchio = await leggiCache(lingua, id).catch(() => void 0);
      if (m.immagine?.url) await salvaImmagine(m.immagine.url).catch(() => {
      });
      await scrivi("cache", chiave(lingua, id), { versione: VERSIONE, json: JSON.stringify(m) });
      const prima = vecchio?.immagine?.url;
      if (prima && prima !== m.immagine?.url) {
        const usata = (await tutti("cache")).some((r) => r.valore.json.includes(JSON.stringify(prima)));
        if (!usata) await togli("immagini", prima);
      }
    } catch {
    }
    return conImmagineLocale(m);
  }

  // src/esporta.ts
  var PREF_BASE = {
    importanza: 3,
    contenuto: "testo",
    ordine: "epoca",
    formato: "pdf",
    estratto: false,
    collegamenti: true,
    scarica: false,
    inCorso: true,
    apri: true
  };
  var fa3 = (n) => 2e3 - n;
  var MESI3 = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
  function epoca(t) {
    if (t < fa3(5388e5)) return { chiave: -1e12, nome: "Precambriano" };
    if (t < fa3(2519e5)) return { chiave: -1e11, nome: "Paleozoico" };
    if (t < fa3(66e6)) return { chiave: -1e10, nome: "Mesozoico" };
    if (t < fa3(3e5)) return { chiave: -1e9, nome: "Cenozoico" };
    if (t < 1 - 3e3) return { chiave: -1e8, nome: "Preistoria" };
    const a = Math.floor(t);
    if (a <= 0) {
      const n2 = Math.ceil((1 - a) / 100);
      return { chiave: -n2, nome: `${romano(n2)} secolo a.C.` };
    }
    const n = Math.ceil(a / 100);
    return { chiave: n, nome: `${romano(n)} secolo${NOMI_SECOLI[n] ? ` (${NOMI_SECOLI[n].split(", ")[1]})` : ""}` };
  }
  function decennio(t) {
    const a = Math.floor(t);
    if (a <= 0) return epoca(t);
    const d = Math.floor(a / 10) * 10;
    return { chiave: d, nome: `${d}\u2013${d + 9}` };
  }
  function pezzi(s, titoli, ancore) {
    return s.split(/\n+/).filter((r) => r.trim()).map((riga) => {
      const out = [];
      const re = /\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]|\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;
      let ultimo = 0, m;
      while (m = re.exec(riga)) {
        if (m.index > ultimo) out.push({ t: riga.slice(ultimo, m.index) });
        if (m[1]) out.push({ t: m[2] ?? titoli.get(m[1]) ?? m[1], interno: ancore.get(m[1]) });
        else out.push({ t: m[3], url: m[4] });
        ultimo = m.index + m[0].length;
      }
      if (ultimo < riga.length) out.push({ t: riga.slice(ultimo) });
      return out;
    });
  }
  function base64(b) {
    let s = "";
    for (let i3 = 0; i3 < b.length; i3 += 32768) s += String.fromCharCode(...b.subarray(i3, i3 + 32768));
    return btoa(s);
  }
  async function caricaImmagine(url) {
    try {
      const r = await fetch(url);
      if (!r.ok) return void 0;
      const bmp = await createImageBitmap(await r.blob());
      const k = Math.min(1, 1e3 / Math.max(bmp.width, bmp.height));
      const w = Math.max(1, Math.round(bmp.width * k)), h = Math.max(1, Math.round(bmp.height * k));
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(bmp, 0, 0, w, h);
      bmp.close();
      const blob = await new Promise((ok) => c.toBlob(ok, "image/jpeg", 0.85));
      if (!blob) return void 0;
      const dati = new Uint8Array(await blob.arrayBuffer());
      return { dati, w, h, dataUrl: "data:image/jpeg;base64," + base64(dati) };
    } catch {
      return void 0;
    }
  }
  async function aGruppi(v, n, f, fermo) {
    let prossimo = 0;
    const lavora = async () => {
      while (prossimo < v.length && !fermo()) {
        const i3 = prossimo++;
        await f(v[i3], i3);
      }
    };
    await Promise.all(Array.from({ length: Math.min(n, v.length) }, lavora));
  }
  var esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  function inHtml(d) {
    const riga = (p) => p.map((x3) => x3.url ? `<a href="${esc(x3.url)}">${esc(x3.t)}</a>` : x3.interno ? `<a href="#${x3.interno}">${esc(x3.t)}</a>` : esc(x3.t)).join("");
    const cat = (c) => `<span class="cat" style="color:${CATEGORIE[c].colore}">${esc(CATEGORIE[c].nome)}</span>`;
    let corpo2 = "";
    for (const s of d.sezioni) {
      if (s.titolo) corpo2 += `<h2>${esc(s.titolo)}</h2>`;
      if (d.compatto) {
        corpo2 += `<table class="elenco">` + s.voci.map((v) => `<tr id="${v.ancora}"><td class="d">${esc(v.data)}</td><td><span class="pal" style="background:${CATEGORIE[v.categoria].colore}"></span>${esc(v.titolo)}</td></tr>`).join("") + `</table>`;
        continue;
      }
      for (const v of s.voci) {
        corpo2 += `<article class="voce" id="${v.ancora}"><h3>${esc(v.titolo)}</h3><p class="meta">${cat(v.categoria)} \xB7 ${esc(v.data)}</p>`;
        if (v.immagine) corpo2 += `<img src="${v.immagine.dataUrl}" alt="">`;
        corpo2 += v.paragrafi.map((p) => `<p>${riga(p)}</p>`).join("");
        if (v.estratto) corpo2 += `<blockquote>${esc(v.estratto.testo)} <a href="${esc(v.estratto.url)}">Wikipedia</a></blockquote>`;
        if (v.link.length) corpo2 += `<p class="link">${v.link.map((l) => `<a href="${esc(l.url)}">${esc(l.titolo)}</a>`).join(" \xB7 ")}</p>`;
        corpo2 += `</article>`;
      }
    }
    return `<!DOCTYPE html><html lang="it"><head><meta charset="utf-8"><title>${esc(d.titolo)}</title><style>
@page { size: A4; margin: 16mm 17mm 16mm 17mm; }
* { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font-family: "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif; color: #2e2c29; font-size: 11pt; line-height: 1.45; margin: 0; }
h1 { font-weight: 500; font-size: 26pt; line-height: 1.15; margin: 0 0 6pt; }
.sotto { font-size: 13pt; margin: 0 0 4pt; }
.nota { font-family: "Segoe UI", system-ui, sans-serif; color: #8c857b; font-size: 9pt; margin: 0 0 18pt; padding-bottom: 12pt; border-bottom: 1px solid #e2ddd4; }
h2 { font-weight: 500; font-size: 16pt; margin: 20pt 0 8pt; padding-bottom: 3pt; border-bottom: 1px solid #e2ddd4; break-after: avoid; }
.voce { margin: 0 0 13pt; display: flow-root; }
.voce h3 { font-size: 12.5pt; font-weight: 600; margin: 0; break-after: avoid; }
.meta { font-family: "Segoe UI", system-ui, sans-serif; font-size: 8.5pt; color: #8c857b; margin: 1pt 0 4pt; break-after: avoid; }
.cat { text-transform: uppercase; letter-spacing: .5pt; font-weight: 600; }
.voce p { margin: 0 0 4pt; }
.voce img { float: right; max-width: 42%; max-height: 62mm; margin: 2pt 0 6pt 12pt; border-radius: 3pt; }
blockquote { margin: 4pt 0; padding: 0 0 0 9pt; border-left: 2pt solid #e2ddd4; color: #5e5850; font-size: 10pt; }
.link { font-family: "Segoe UI", system-ui, sans-serif; font-size: 8.5pt; }
a { color: #557785; text-decoration: none; }
table.elenco { border-collapse: collapse; width: 100%; }
.elenco td { padding: 3pt 6pt 3pt 0; border-bottom: 1px solid #eeeae3; vertical-align: top; }
.elenco tr { break-inside: avoid; }
.elenco td.d { width: 34%; color: #6f685f; font-size: 10pt; }
.pal { display: inline-block; width: 7pt; height: 7pt; border-radius: 50%; margin-right: 6pt; }
</style></head><body>
<h1>${esc(d.titolo)}</h1>${d.sottotitolo ? `<p class="sotto">${esc(d.sottotitolo)}</p>` : ""}<p class="nota">${esc(d.nota)}</p>
${corpo2}
</body></html>`;
  }
  var SERIF = "Palatino Linotype";
  var SANS = "Segoe UI";
  var colore = (c) => c.replace("#", "").toUpperCase();
  function inDocx(d) {
    const link = (t, url, size) => new ExternalHyperlink({
      link: url,
      children: [new TextRun({ text: t, color: "557785", size, font: size ? SANS : void 0 })]
    });
    const riga = (p) => p.map((x3) => x3.url ? link(x3.t, x3.url) : x3.interno ? new InternalHyperlink({ anchor: x3.interno, children: [new TextRun({ text: x3.t, color: "557785" })] }) : new TextRun(x3.t));
    const figli = [
      new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun(d.titolo)] })
    ];
    if (d.sottotitolo) figli.push(new Paragraph({ style: "Sottotitolo", children: [new TextRun(d.sottotitolo)] }));
    figli.push(new Paragraph({
      style: "Nota",
      children: [new TextRun(d.nota)],
      border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "E2DDD4", space: 8 } }
    }));
    const bordo = { style: BorderStyle.SINGLE, size: 2, color: "EEEAE3" };
    const nessuno = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
    for (const s of d.sezioni) {
      if (s.titolo) figli.push(new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(s.titolo)] }));
      if (d.compatto) {
        figli.push(new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          columnWidths: [3200, 6200],
          borders: { top: nessuno, bottom: bordo, left: nessuno, right: nessuno, insideHorizontal: bordo, insideVertical: nessuno },
          rows: s.voci.map((v) => new TableRow({ cantSplit: true, children: [
            new TableCell({ width: { size: 3200, type: WidthType.DXA }, children: [new Paragraph({ style: "Data", children: [new TextRun(v.data)] })] }),
            new TableCell({ width: { size: 6200, type: WidthType.DXA }, children: [new Paragraph({ spacing: { before: 40, after: 40 }, children: [
              new TextRun({ text: "\u25CF ", color: colore(CATEGORIE[v.categoria].colore), size: 18 }),
              new Bookmark({ id: v.ancora, children: [new TextRun(v.titolo)] })
            ] })] })
          ] }))
        }));
        continue;
      }
      for (const v of s.voci) {
        figli.push(new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new Bookmark({ id: v.ancora, children: [new TextRun(v.titolo)] })] }));
        figli.push(new Paragraph({ style: "Meta", children: [
          new TextRun({ text: CATEGORIE[v.categoria].nome.toUpperCase(), color: colore(CATEGORIE[v.categoria].colore), bold: true }),
          new TextRun(`  \xB7  ${v.data}`)
        ] }));
        if (v.immagine) {
          const k = Math.min(1, 240 / v.immagine.w, 180 / v.immagine.h);
          figli.push(new Paragraph({ spacing: { before: 60, after: 100 }, children: [new ImageRun({
            type: "jpg",
            data: v.immagine.dati,
            transformation: { width: Math.round(v.immagine.w * k), height: Math.round(v.immagine.h * k) }
          })] }));
        }
        for (const p of v.paragrafi) figli.push(new Paragraph({ children: riga(p) }));
        if (v.estratto) figli.push(new Paragraph({ style: "Estratto", children: [new TextRun(v.estratto.testo + " "), link("Wikipedia", v.estratto.url)] }));
        if (v.link.length) figli.push(new Paragraph({
          style: "Link",
          children: v.link.flatMap((l, i3) => [...i3 ? [new TextRun({ text: "  \xB7  ", font: SANS, size: 17 })] : [], link(l.titolo, l.url, 17)])
        }));
      }
    }
    return new File({
      title: d.titolo,
      creator: "Linea del tempo",
      styles: {
        default: {
          document: { run: { font: SERIF, size: 22, color: "2E2C29" }, paragraph: { spacing: { after: 80, line: 276, lineRule: LineRuleType.AUTO } } },
          title: { run: { font: SERIF, size: 52, color: "2E2C29" }, paragraph: { spacing: { after: 120 } } },
          heading1: {
            run: { font: SERIF, size: 32, color: "2E2C29" },
            paragraph: {
              spacing: { before: 400, after: 160 },
              keepNext: true,
              border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "E2DDD4", space: 3 } }
            }
          },
          heading2: { run: { font: SERIF, size: 25, bold: true, color: "2E2C29" }, paragraph: { spacing: { before: 240, after: 20 }, keepNext: true } }
        },
        paragraphStyles: [
          { id: "Sottotitolo", name: "Sottotitolo", basedOn: "Normal", run: { size: 26 }, paragraph: { spacing: { after: 60 } } },
          { id: "Nota", name: "Nota", basedOn: "Normal", run: { font: SANS, size: 18, color: "8C857B" }, paragraph: { spacing: { after: 300 } } },
          { id: "Meta", name: "Data evento", basedOn: "Normal", run: { font: SANS, size: 17, color: "8C857B" }, paragraph: { spacing: { after: 80 }, keepNext: true } },
          { id: "Data", name: "Data elenco", basedOn: "Normal", run: { size: 20, color: "6F685F" }, paragraph: { spacing: { before: 40, after: 40 } } },
          {
            id: "Estratto",
            name: "Estratto",
            basedOn: "Normal",
            run: { size: 20, color: "5E5850" },
            paragraph: {
              indent: { left: 200 },
              spacing: { before: 60, after: 80 },
              border: { left: { style: BorderStyle.SINGLE, size: 12, color: "E2DDD4", space: 8 } }
            }
          },
          { id: "Link", name: "Collegamenti", basedOn: "Normal", run: { font: SANS, size: 17 } }
        ]
      },
      sections: [{
        properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1e3, bottom: 1e3, left: 1020, right: 1020 } } },
        footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [
          new TextRun({ children: [PageNumber.CURRENT, " / ", PageNumber.TOTAL_PAGES], font: SANS, size: 16, color: "8C857B" })
        ] })] }) },
        children: figli
      }]
    });
  }
  var $2 = (sel) => document.querySelector(sel);
  function creaEsportazione(dip) {
    const velo2 = $2("#esportazione");
    const scelta = $2("#esp-scelta");
    const titolo = $2("#esp-titolo");
    const conteggio = $2("#esp-conteggio");
    const btnEsporta = $2("#esp-esporta");
    const btnAnnulla = $2("#esp-annulla");
    const boxCat = $2("#esp-categorie");
    const spunta = (id) => $2(id);
    let titoloToccato = false;
    let inCorso = false, fermo = false;
    const pref = { ...PREF_BASE, ...JSON.parse(localStorage.getItem("esportazione") ?? "{}") };
    const salvaPref = () => localStorage.setItem("esportazione", JSON.stringify(pref));
    const oggi2 = /* @__PURE__ */ new Date();
    const gruppi2 = gruppiPeriodi(oggi2.getFullYear() + oggi2.getMonth() / 12);
    gruppi2.forEach((g, gi) => {
      const og = document.createElement("optgroup");
      og.label = g.nome;
      g.periodi.forEach((p, pi) => {
        const o = document.createElement("option");
        o.value = `${gi}:${pi}`;
        o.textContent = p.nome;
        og.appendChild(o);
      });
      scelta.appendChild(og);
    });
    for (const [k, v] of Object.entries(CATEGORIE)) {
      const l = document.createElement("label");
      l.innerHTML = `<input type="checkbox" value="${k}"><span><span class="pallino" style="background:${v.colore}"></span>${v.nome}</span>`;
      boxCat.appendChild(l);
    }
    const caselleCat = () => [...boxCat.querySelectorAll("input")];
    const valore = (nome) => velo2.querySelector(`input[name="${nome}"]:checked`)?.value ?? "";
    const imposta = (nome, v) => {
      const r = velo2.querySelector(`input[name="${nome}"][value="${v}"]`);
      if (r) r.checked = true;
    };
    const leggiAnno = (quale) => {
      const anno = parseFloat(spunta(`#esp-${quale}-anno`).value.replace(",", "."));
      if (!isFinite(anno) || anno < 0) return void 0;
      const era = $2(`#esp-${quale}-era`).value;
      const mult = era === "fa" ? Number($2(`#esp-${quale}-unita`).value) : 1;
      if (era === "fa") return 2e3 - anno * mult;
      const a = era === "ac" ? 1 - Math.round(anno) : Math.round(anno);
      return quale === "a" ? a + 1 : a;
    };
    function intervallo() {
      switch (valore("esp-periodo")) {
        case "tutta":
          return { t0: -Infinity, t1: Infinity, nome: "" };
        case "vista": {
          const [a, b] = dip.vista();
          const ta = testoT(a), tb = testoT(b);
          return { t0: a, t1: b, nome: ta === tb ? ta : `${ta} \u2013 ${tb}` };
        }
        case "periodo": {
          const [gi, pi] = scelta.value.split(":").map(Number);
          const p = gruppi2[gi].periodi[pi];
          return { t0: p.t0, t1: p.t1, nome: p.nome };
        }
        default: {
          const t0 = leggiAnno("da"), t1 = leggiAnno("a");
          if (t0 === void 0 && t1 === void 0) return { t0: 0, t1: 0, nome: "", errore: "Scrivi almeno uno dei due anni." };
          const a = t0 ?? -Infinity, b = t1 ?? Infinity;
          if (b <= a) return { t0: 0, t1: 0, nome: "", errore: "L'anno finale viene prima di quello iniziale." };
          const nome = t0 === void 0 ? `Fino al ${testoT(b - 1)}` : t1 === void 0 ? `Dal ${testoT(a)} a oggi` : `${testoT(a)} \u2013 ${testoT(b - 1)}`;
          return { t0: a, t1: b, nome };
        }
      }
    }
    function scelti() {
      const r = intervallo();
      if (r.errore) return { ...r, eventi: [] };
      const cat = new Set(caselleCat().filter((c) => c.checked).map((c) => c.value));
      const eventi = dip.eventi().filter((e) => cat.has(e.categoria) && e.importanza <= pref.importanza && (e.t >= r.t0 && e.t < r.t1 || pref.inCorso && e.tFine !== void 0 && e.t < r.t0 && e.tFine > r.t0 && // niente ere geologiche dentro un secolo: solo ciò che dura al massimo dieci volte il periodo scelto
      e.tFine - e.t <= 10 * (r.t1 - r.t0)));
      return { ...r, eventi };
    }
    function aggiorna() {
      const r = scelti();
      $2("#esp-vista").textContent = (() => {
        const [a, b] = dip.vista();
        const ta = testoT(a), tb = testoT(b);
        return ta === tb ? ta : `${ta} \u2013 ${tb}`;
      })();
      if (!titoloToccato) titolo.value = r.nome ? `Linea del tempo \xB7 ${r.nome}` : "Linea del tempo";
      const pesante = pref.contenuto === "immagini" || pref.estratto;
      $2("#esp-riga-scarica").classList.toggle("spento", !pesante);
      spunta("#esp-scarica").disabled = !pesante;
      $2("#esp-riga-estratto").classList.toggle("spento", pref.contenuto === "elenco");
      spunta("#esp-estratto").disabled = pref.contenuto === "elenco";
      $2("#esp-riga-collegamenti").classList.toggle("spento", pref.contenuto === "elenco");
      spunta("#esp-collegamenti").disabled = pref.contenuto === "elenco";
      if (inCorso) return;
      conteggio.classList.toggle("errore", !!r.errore);
      conteggio.textContent = r.errore ?? (r.eventi.length === 1 ? "1 evento" : `${r.eventi.length} eventi`);
      btnEsporta.disabled = !!r.errore || !r.eventi.length;
    }
    velo2.querySelectorAll('input[name="esp-periodo"]').forEach((x3) => x3.addEventListener("change", aggiorna));
    scelta.addEventListener("change", () => {
      imposta("esp-periodo", "periodo");
      aggiorna();
    });
    for (const q of ["da", "a"]) {
      const era = $2(`#esp-${q}-era`), unita = $2(`#esp-${q}-unita`);
      const tocca = () => {
        imposta("esp-periodo", "libero");
        unita.hidden = era.value !== "fa";
        aggiorna();
      };
      $2(`#esp-${q}-anno`).addEventListener("input", tocca);
      era.addEventListener("change", tocca);
      unita.addEventListener("change", tocca);
    }
    boxCat.addEventListener("change", aggiorna);
    $2("#esp-tutte").addEventListener("click", () => {
      caselleCat().forEach((c) => c.checked = true);
      aggiorna();
    });
    $2("#esp-nessuna").addEventListener("click", () => {
      caselleCat().forEach((c) => c.checked = false);
      aggiorna();
    });
    titolo.addEventListener("input", () => {
      titoloToccato = titolo.value.trim() !== "";
    });
    const radio = [
      ["esp-importanza", "importanza", Number],
      ["esp-contenuto", "contenuto", String],
      ["esp-ordine", "ordine", String],
      ["esp-formato", "formato", String]
    ];
    for (const [nome, k, conv] of radio) {
      imposta(nome, String(pref[k]));
      velo2.querySelectorAll(`input[name="${nome}"]`).forEach((x3) => x3.addEventListener("change", () => {
        pref[k] = conv(valore(nome));
        salvaPref();
        aggiorna();
      }));
    }
    const caselle = [
      ["#esp-estratto", "estratto"],
      ["#esp-collegamenti", "collegamenti"],
      ["#esp-scarica", "scarica"],
      ["#esp-in-corso", "inCorso"]
    ];
    for (const [id, k] of caselle) {
      const c = spunta(id);
      c.checked = pref[k];
      c.addEventListener("change", () => {
        pref[k] = c.checked;
        salvaPref();
        aggiorna();
      });
    }
    function apri2(periodo) {
      if (inCorso) {
        velo2.hidden = false;
        return;
      }
      const attive = dip.categorieAttive();
      caselleCat().forEach((c) => c.checked = attive.has(c.value));
      if (periodo) {
        scelta.value = periodo;
        imposta("esp-periodo", "periodo");
      } else if (!valore("esp-periodo")) imposta("esp-periodo", "vista");
      titoloToccato = false;
      stato("");
      aggiorna();
      velo2.hidden = false;
    }
    function chiudi2() {
      if (inCorso) {
        fermo = true;
        return;
      }
      velo2.hidden = true;
    }
    const stato = (s) => {
      $2("#esp-stato").textContent = s;
    };
    $2("#chiudi-esportazione").addEventListener("click", chiudi2);
    btnAnnulla.addEventListener("click", chiudi2);
    velo2.addEventListener("pointerdown", (e) => {
      if (e.target === velo2 && !inCorso) chiudi2();
    });
    async function prepara() {
      const r = scelti();
      const eventi = [...r.eventi].sort((a, b) => a.t - b.t);
      const ancore = new Map(eventi.map((e, i3) => [e.id, `ev${i3 + 1}`]));
      const titoli = new Map(dip.eventi().map((e) => [e.id, e.titolo]));
      const compatto = pref.contenuto === "elenco";
      const lingua = dip.lingua();
      const serveMedia = !compatto && (pref.contenuto === "immagini" || pref.estratto);
      const voci = eventi.map((e) => ({
        id: e.id,
        ancora: ancore.get(e.id),
        titolo: e.titolo,
        data: testoIntervallo(e.inizio, e.fine, e.circa),
        categoria: e.categoria,
        paragrafi: compatto ? [] : pezzi(e.testo ?? "", titoli, ancore),
        link: []
      }));
      if (!compatto) {
        let fatti = 0;
        await aGruppi(eventi, pref.scarica ? 4 : 8, async (e, i3) => {
          const v = voci[i3];
          let m;
          if (serveMedia || pref.collegamenti) {
            m = await contenutoSalvato(e.id, e.wiki, lingua);
            if (!m && serveMedia && pref.scarica) {
              try {
                m = await scaricaMedia(e.id, e.wiki, e.categoria, lingua, e.titolo, e.testo);
              } catch {
              }
            }
          }
          if (pref.contenuto === "immagini" && m?.immagine) v.immagine = await caricaImmagine(m.immagine.url);
          if (pref.estratto && m?.pagina?.estratto) v.estratto = { testo: m.pagina.estratto, url: m.pagina.url };
          if (pref.collegamenti) {
            if (m?.pagina) v.link.push({ titolo: `Wikipedia: ${m.pagina.titolo}`, url: m.pagina.url });
            else if (e.wiki) v.link.push({ titolo: `Wikipedia: ${e.wiki.replace(/_/g, " ")}`, url: `https://it.wikipedia.org/wiki/${encodeURIComponent(e.wiki)}` });
            for (const a of e.altri ?? []) v.link.push({ titolo: `Wikipedia: ${a.replace(/_/g, " ")}`, url: `https://it.wikipedia.org/wiki/${encodeURIComponent(a)}` });
            for (const c of m?.collegamenti ?? []) if (c.tipo !== "ricerca") v.link.push({ titolo: c.titolo, url: c.url });
          }
          fatti++;
          if (serveMedia) stato(`Preparo immagini e testi: ${fatti} di ${eventi.length}\u2026`);
        }, () => fermo);
        if (fermo) return void 0;
      }
      let sezioni;
      if (pref.ordine === "data") sezioni = [{ voci }];
      else if (pref.ordine === "categoria") {
        sezioni = Object.keys(CATEGORIE).map((c) => ({ titolo: CATEGORIE[c].nome, voci: voci.filter((v) => v.categoria === c) })).filter((s) => s.voci.length);
      } else {
        const raggruppa = (f) => {
          const m = /* @__PURE__ */ new Map();
          eventi.forEach((e, i3) => {
            const g = f(Math.max(e.t, r.t0));
            if (!m.has(g.chiave)) m.set(g.chiave, { titolo: g.nome, voci: [] });
            m.get(g.chiave).voci.push(voci[i3]);
          });
          return [...m.entries()].sort((a, b) => a[0] - b[0]).map((x3) => x3[1]);
        };
        sezioni = raggruppa(epoca);
        if (sezioni.length === 1 && voci.length > 15 && Math.max(eventi[0].t, r.t0) >= 1) sezioni = raggruppa(decennio);
        if (sezioni.length === 1) sezioni[0].titolo = void 0;
      }
      const tutte = caselleCat().every((c) => c.checked);
      const nomiCat = caselleCat().filter((c) => c.checked).map((c) => CATEGORIE[c.value].nome);
      const imp = pref.importanza === 1 ? "solo eventi grandi" : pref.importanza === 2 ? "eventi grandi e medi" : "";
      const sotto = [r.nome && titolo.value.includes(r.nome) ? "" : r.nome, tutte ? "" : nomiCat.join(", "), imp].filter(Boolean).join(" \xB7 ");
      const quando = `${oggi2.getDate()} ${MESI3[oggi2.getMonth()]} ${oggi2.getFullYear()}`;
      return {
        titolo: titolo.value.trim() || "Linea del tempo",
        sottotitolo: sotto.charAt(0).toUpperCase() + sotto.slice(1),
        nota: `${voci.length === 1 ? "1 evento" : `${voci.length} eventi`} \xB7 esportato il ${quando}`,
        compatto,
        sezioni
      };
    }
    const nomeFile = (t) => t.replace(/[\\/:*?"<>|]+/g, "-").replace(/\s+/g, " ").replace(/·/g, "-").trim().slice(0, 120) || "Linea del tempo";
    async function esporta() {
      if (inCorso) return;
      inCorso = true;
      fermo = false;
      btnEsporta.disabled = true;
      btnAnnulla.textContent = "Interrompi";
      stato("Preparo il documento\u2026");
      try {
        const d = await prepara();
        if (!d) {
          stato("Esportazione interrotta.");
          return;
        }
        const nome = nomeFile(d.titolo);
        stato(pref.formato === "pdf" ? "Creo il PDF\u2026" : "Creo il documento Word\u2026");
        let percorso = null;
        if (pref.formato === "pdf") {
          const html = inHtml(d);
          stampaNelBrowser(html);
          percorso = "stampa";
        } else {
          const doc = inDocx(d);
          scarica(await Packer.toBlob(doc), nome + ".docx");
          percorso = nome + ".docx";
        }
        if (!percorso) {
          stato("Salvataggio annullato.");
          return;
        }
        inCorso = false;
        velo2.hidden = true;
      } catch (err3) {
        stato("Non \xE8 stato possibile esportare: " + (err3 instanceof Error ? err3.message : String(err3)));
      } finally {
        inCorso = false;
        fermo = false;
        btnAnnulla.textContent = "Annulla";
        aggiorna();
      }
    }
    btnEsporta.addEventListener("click", esporta);
    return { apri: apri2, chiudi: chiudi2, aperta: () => !velo2.hidden };
  }
  function scarica(b, nome) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(b);
    a.download = nome;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1e4);
  }
  function stampaNelBrowser(html) {
    const f = document.createElement("iframe");
    f.style.cssText = "position:fixed;width:0;height:0;border:0;right:0;bottom:0";
    document.body.appendChild(f);
    f.srcdoc = html;
    f.onload = () => {
      f.contentWindow?.focus();
      f.contentWindow?.print();
      setTimeout(() => f.remove(), 6e4);
    };
    window.__ultimoHtmlEsportato = html;
  }

  // src/backup.ts
  var FORMATO = "linea-del-tempo";
  function inBase64(b) {
    const u = new Uint8Array(b);
    let s = "";
    for (let i3 = 0; i3 < u.length; i3 += 32768) s += String.fromCharCode(...u.subarray(i3, i3 + 32768));
    return btoa(s);
  }
  function daBase64(s) {
    const t = atob(s), u = new Uint8Array(t.length);
    for (let i3 = 0; i3 < t.length; i3++) u[i3] = t.charCodeAt(i3);
    return u;
  }
  async function creaBackup(conContenuti) {
    const f = {
      formato: FORMATO,
      versione: 1,
      creato: (/* @__PURE__ */ new Date()).toISOString(),
      base: (await tutti("base")).map((r) => r.valore),
      eventi: (await tutti("eventi")).map((r) => r.valore),
      impostazioni: {
        impostazioni: JSON.parse(localStorage.getItem("impostazioni") ?? "null"),
        esportazione: JSON.parse(localStorage.getItem("esportazione") ?? "null")
      }
    };
    if (conContenuti) {
      f.cache = (await tutti("cache")).map((r) => ({ chiave: r.chiave, ...r.valore }));
      f.immagini = [];
      for (const r of await tutti("immagini")) f.immagini.push({ url: r.chiave, tipo: r.valore.type, dati: inBase64(await r.valore.arrayBuffer()) });
    }
    return new Blob([JSON.stringify(f)], { type: "application/json" });
  }
  function nomeBackup() {
    const d = /* @__PURE__ */ new Date(), p = (n) => String(n).padStart(2, "0");
    return `Linea del tempo - backup ${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}.json`;
  }
  async function importa(file) {
    const testa = new Uint8Array(await file.slice(0, 16).arrayBuffer());
    const sqlite = String.fromCharCode(...testa).startsWith("SQLite format 3");
    return sqlite ? importaDb(new Uint8Array(await file.arrayBuffer())) : importaJson(await file.text());
  }
  async function importaJson(testo) {
    let f;
    try {
      f = JSON.parse(testo);
    } catch {
      throw new Error("il file non \xE8 un backup della Linea del tempo");
    }
    if (f?.formato !== FORMATO) throw new Error("il file non \xE8 un backup della Linea del tempo");
    const valido = (e) => e && typeof e.id === "string" && typeof e.titolo === "string" && typeof e.inizio?.a === "number";
    const base = (f.base ?? []).filter(valido), eventi = (f.eventi ?? []).filter(valido);
    await scriviMolti("base", base.map((e) => ({ chiave: e.id, valore: e })));
    await scriviMolti("eventi", eventi.map((e) => ({ chiave: e.id, valore: e })));
    const cache = (f.cache ?? []).filter((c) => typeof c.chiave === "string" && typeof c.json === "string");
    await scriviMolti("cache", cache.map((c) => ({ chiave: c.chiave, valore: { versione: c.versione, json: c.json } })));
    const immagini = (f.immagini ?? []).filter((i3) => typeof i3.url === "string" && typeof i3.dati === "string");
    await scriviMolti("immagini", immagini.map((i3) => ({ chiave: i3.url, valore: new Blob([daBase64(i3.dati)], { type: i3.tipo || "image/jpeg" }) })));
    const imp = f.impostazioni;
    if (imp?.impostazioni && !localStorage.getItem("impostazioni")) localStorage.setItem("impostazioni", JSON.stringify(imp.impostazioni));
    if (imp?.esportazione && !localStorage.getItem("esportazione")) localStorage.setItem("esportazione", JSON.stringify(imp.esportazione));
    return { base: base.length, eventi: eventi.length, contenuti: cache.length, immagini: immagini.length };
  }
  var sqlJs;
  function caricaSqlJs() {
    return sqlJs ?? (sqlJs = new Promise((ok, ko) => {
      const s = document.createElement("script");
      s.src = "lib/sql-wasm-inline.js";
      s.onload = () => window.initSqlJs().then(ok, ko);
      s.onerror = () => {
        sqlJs = void 0;
        ko(new Error("non \xE8 stato possibile caricare il lettore di database"));
      };
      document.head.appendChild(s);
    }));
  }
  async function importaDb(byte) {
    const SQL = await caricaSqlJs();
    const db2 = new SQL.Database(byte);
    const righe = (sql) => {
      try {
        const r = db2.exec(sql)[0];
        return r ? r.values.map((v) => Object.fromEntries(r.columns.map((c, i3) => [c, v[i3]]))) : [];
      } catch {
        return [];
      }
    };
    try {
      const data = (a, m, g) => ({ a, ...m != null ? { m } : {}, ...g != null ? { g } : {} });
      const eventi = righe("SELECT * FROM Eventi").map((r) => {
        const e = {
          id: r.Slug,
          titolo: r.Titolo ?? "",
          inizio: data(Number(r.InizioAnno), r.InizioMese, r.InizioGiorno),
          categoria: r.Categoria ?? "storia",
          importanza: r.Importanza ?? 2,
          testo: r.Testo ?? ""
        };
        if (r.FineAnno != null) e.fine = data(Number(r.FineAnno), r.FineMese, r.FineGiorno);
        if (r.Circa) e.circa = true;
        if (r.Cancellato) e.cancellato = true;
        if (r.Wiki) e.wiki = r.Wiki;
        if (r.Altri) e.altri = String(r.Altri).split(";").map((x3) => x3.trim()).filter(Boolean);
        if (r.Lat != null && r.Lon != null) e.luogo = [r.Lat, r.Lon];
        return e;
      });
      await scriviMolti("eventi", eventi.map((e) => ({ chiave: e.id, valore: e })));
      const media = /* @__PURE__ */ new Map();
      for (const r of righe("SELECT Id, Mime, Dati, UrlOrigine FROM Media WHERE Dati IS NOT NULL"))
        media.set(Number(r.Id), { dati: r.Dati, mime: r.Mime || "image/jpeg", origine: r.UrlOrigine ?? void 0 });
      const cache = [];
      const immagini = [];
      for (const r of righe("SELECT EventoSlug, Lingua, Versione, Json FROM WikiCache")) {
        let m;
        try {
          m = JSON.parse(r.Json);
        } catch {
          continue;
        }
        const loc = /^https:\/\/media\.locale\/(\d+)/.exec(m?.immagine?.url ?? "");
        if (loc) {
          const x3 = media.get(Number(loc[1]));
          const url = x3?.origine ?? m.immagine.grande;
          if (x3 && url) {
            m.immagine.url = url;
            immagini.push({ chiave: url, valore: new Blob([new Uint8Array(x3.dati)], { type: x3.mime }) });
          } else if (m.immagine.grande) m.immagine.url = m.immagine.grande;
          else delete m.immagine;
        }
        cache.push({ chiave: `${r.Lingua}:${r.EventoSlug}`, valore: { versione: r.Versione, json: JSON.stringify(m) } });
      }
      await scriviMolti("immagini", immagini);
      await scriviMolti("cache", cache);
      return { base: 0, eventi: eventi.length, contenuti: cache.length, immagini: immagini.length };
    } finally {
      db2.close();
    }
  }

  // node_modules/fflate/esm/browser.js
  var u82 = Uint8Array;
  var u162 = Uint16Array;
  var i322 = Int32Array;
  var fleb2 = new u82([
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    1,
    1,
    1,
    1,
    2,
    2,
    2,
    2,
    3,
    3,
    3,
    3,
    4,
    4,
    4,
    4,
    5,
    5,
    5,
    5,
    0,
    /* unused */
    0,
    0,
    /* impossible */
    0
  ]);
  var fdeb2 = new u82([
    0,
    0,
    0,
    0,
    1,
    1,
    2,
    2,
    3,
    3,
    4,
    4,
    5,
    5,
    6,
    6,
    7,
    7,
    8,
    8,
    9,
    9,
    10,
    10,
    11,
    11,
    12,
    12,
    13,
    13,
    /* unused */
    0,
    0
  ]);
  var clim2 = new u82([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
  var freb2 = function(eb, start) {
    var b = new u162(31);
    for (var i3 = 0; i3 < 31; ++i3) {
      b[i3] = start += 1 << eb[i3 - 1];
    }
    var r = new i322(b[30]);
    for (var i3 = 1; i3 < 30; ++i3) {
      for (var j = b[i3]; j < b[i3 + 1]; ++j) {
        r[j] = j - b[i3] << 5 | i3;
      }
    }
    return { b, r };
  };
  var _a2 = freb2(fleb2, 2);
  var fl2 = _a2.b;
  var revfl2 = _a2.r;
  fl2[28] = 258, revfl2[258] = 28;
  var _b2 = freb2(fdeb2, 0);
  var fd2 = _b2.b;
  var revfd2 = _b2.r;
  var rev2 = new u162(32768);
  for (i2 = 0; i2 < 32768; ++i2) {
    x2 = (i2 & 43690) >> 1 | (i2 & 21845) << 1;
    x2 = (x2 & 52428) >> 2 | (x2 & 13107) << 2;
    x2 = (x2 & 61680) >> 4 | (x2 & 3855) << 4;
    rev2[i2] = ((x2 & 65280) >> 8 | (x2 & 255) << 8) >> 1;
  }
  var x2;
  var i2;
  var hMap2 = (function(cd, mb, r) {
    var s = cd.length;
    var i3 = 0;
    var l = new u162(mb);
    for (; i3 < s; ++i3) {
      if (cd[i3])
        ++l[cd[i3] - 1];
    }
    var le = new u162(mb);
    for (i3 = 1; i3 < mb; ++i3) {
      le[i3] = le[i3 - 1] + l[i3 - 1] << 1;
    }
    var co;
    if (r) {
      co = new u162(1 << mb);
      var rvb = 15 - mb;
      for (i3 = 0; i3 < s; ++i3) {
        if (cd[i3]) {
          var sv = i3 << 4 | cd[i3];
          var r_1 = mb - cd[i3];
          var v = le[cd[i3] - 1]++ << r_1;
          for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
            co[rev2[v] >> rvb] = sv;
          }
        }
      }
    } else {
      co = new u162(s);
      for (i3 = 0; i3 < s; ++i3) {
        if (cd[i3]) {
          co[i3] = rev2[le[cd[i3] - 1]++] >> 15 - cd[i3];
        }
      }
    }
    return co;
  });
  var flt2 = new u82(288);
  for (i2 = 0; i2 < 144; ++i2)
    flt2[i2] = 8;
  var i2;
  for (i2 = 144; i2 < 256; ++i2)
    flt2[i2] = 9;
  var i2;
  for (i2 = 256; i2 < 280; ++i2)
    flt2[i2] = 7;
  var i2;
  for (i2 = 280; i2 < 288; ++i2)
    flt2[i2] = 8;
  var i2;
  var fdt2 = new u82(32);
  for (i2 = 0; i2 < 32; ++i2)
    fdt2[i2] = 5;
  var i2;
  var flrm2 = /* @__PURE__ */ hMap2(flt2, 9, 1);
  var fdrm2 = /* @__PURE__ */ hMap2(fdt2, 5, 1);
  var max2 = function(a) {
    var m = a[0];
    for (var i3 = 1; i3 < a.length; ++i3) {
      if (a[i3] > m)
        m = a[i3];
    }
    return m;
  };
  var bits2 = function(d, p, m) {
    var o = p / 8 | 0;
    return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
  };
  var bits162 = function(d, p) {
    var o = p / 8 | 0;
    return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
  };
  var shft2 = function(p) {
    return (p + 7) / 8 | 0;
  };
  var slc2 = function(v, s, e) {
    if (s == null || s < 0)
      s = 0;
    if (e == null || e > v.length)
      e = v.length;
    return new u82(v.subarray(s, e));
  };
  var ec2 = [
    "unexpected EOF",
    "invalid block type",
    "invalid length/literal",
    "invalid distance",
    "stream finished",
    "no stream handler",
    ,
    // determined by compression function
    "no callback",
    "invalid UTF-8 data",
    "invalid extra field",
    "date not in range 1980-2099",
    "filename too long",
    "stream finishing",
    "invalid zip data",
    // determined by unknown compression method
    "comment too long"
  ];
  var err2 = function(ind, msg, nt) {
    var e = new Error(msg || ec2[ind]);
    e.code = ind;
    if (Error.captureStackTrace)
      Error.captureStackTrace(e, err2);
    if (!nt)
      throw e;
    return e;
  };
  var inflt2 = function(dat, st, buf, dict) {
    var sl = dat.length, dl = dict ? dict.length : 0, tbts = sl * 8;
    var noBuf = !buf, fst = st.i;
    var resize = noBuf || fst != 2;
    var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
    if (!sl || final && !lm)
      return noBuf ? new u82(0) : buf.subarray(0, st.b || 0);
    if (noBuf)
      buf = new u82(sl * 3);
    var cbuf = function(l2) {
      var bl = buf.length;
      if (l2 > bl) {
        var nbuf = new u82(Math.max(bl * 2, l2));
        nbuf.set(buf);
        buf = nbuf;
      }
    };
    do {
      if (!lm) {
        final = bits2(dat, pos, 1);
        var type = bits2(dat, pos + 1, 3);
        pos += 3;
        if (!type) {
          var s = shft2(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
          if (t > sl) {
            if (fst)
              err2(0);
            break;
          }
          if (resize)
            cbuf(bt + l);
          buf.set(dat.subarray(s, Math.min(t, s + buf.length - bt)), bt);
          st.b = bt += l, st.p = pos = t * 8, st.f = final;
          continue;
        } else if (type == 1)
          lm = flrm2, dm = fdrm2, lbt = 9, dbt = 5;
        else if (type == 2) {
          var hLit = bits2(dat, pos, 31) + 257, hcLen = bits2(dat, pos + 10, 15) + 4;
          var tl = hLit + bits2(dat, pos + 5, 31) + 1;
          pos += 14;
          var ldt = new u82(tl);
          var clt = new u82(19);
          for (var i3 = 0; i3 < hcLen; ++i3) {
            clt[clim2[i3]] = bits2(dat, pos + i3 * 3, 7);
          }
          pos += hcLen * 3;
          var clb = max2(clt), clbmsk = (1 << clb) - 1;
          var clm = hMap2(clt, clb, 1);
          for (var i3 = 0; i3 < tl; ) {
            var r = clm[bits2(dat, pos, clbmsk)];
            pos += r & 15;
            var s = r >> 4;
            if (s < 16) {
              ldt[i3++] = s;
            } else {
              var c = 0, n = 0;
              if (s == 16)
                n = 3 + bits2(dat, pos, 3), pos += 2, c = ldt[i3 - 1];
              else if (s == 17)
                n = 3 + bits2(dat, pos, 7), pos += 3;
              else if (s == 18)
                n = 11 + bits2(dat, pos, 127), pos += 7;
              while (n--)
                ldt[i3++] = c;
            }
          }
          var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
          lbt = max2(lt);
          dbt = max2(dt);
          lm = hMap2(lt, lbt, 1);
          dm = hMap2(dt, dbt, 1);
        } else
          err2(1);
        if (pos > tbts) {
          if (fst)
            err2(0);
          break;
        }
      }
      if (resize)
        cbuf(bt + 131072);
      var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
      var lpos = pos;
      for (; ; lpos = pos) {
        var c = lm[bits162(dat, pos) & lms], sym = c >> 4;
        pos += c & 15;
        if (pos > tbts) {
          if (fst)
            err2(0);
          break;
        }
        if (!c)
          err2(2);
        if (sym < 256)
          buf[bt++] = sym;
        else if (sym == 256) {
          lpos = pos, lm = null;
          break;
        } else {
          var add = sym - 254;
          if (sym > 264) {
            var i3 = sym - 257, b = fleb2[i3];
            add = bits2(dat, pos, (1 << b) - 1) + fl2[i3];
            pos += b;
          }
          var d = dm[bits162(dat, pos) & dms], dsym = d >> 4;
          if (!d)
            err2(3);
          pos += d & 15;
          var dt = fd2[dsym];
          if (dsym > 3) {
            var b = fdeb2[dsym];
            dt += bits162(dat, pos) & (1 << b) - 1, pos += b;
          }
          if (pos > tbts) {
            if (fst)
              err2(0);
            break;
          }
          if (resize)
            cbuf(bt + 131072);
          var end = bt + add;
          if (bt < dt) {
            var shift = dl - dt, dend = Math.min(dt, end);
            if (shift + bt < 0)
              err2(3);
            for (; bt < dend; ++bt)
              buf[bt] = dict[shift + bt];
          }
          for (; bt < end; ++bt)
            buf[bt] = buf[bt - dt];
        }
      }
      st.l = lm, st.p = lpos, st.b = bt, st.f = final;
      if (lm)
        final = 1, st.m = lbt, st.d = dm, st.n = dbt;
    } while (!final && (resize || bt < buf.length));
    return bt != buf.length && noBuf ? slc2(buf, 0, bt) : buf.subarray(0, bt);
  };
  var et2 = /* @__PURE__ */ new u82(0);
  var b22 = function(d, b) {
    return d[b] | d[b + 1] << 8;
  };
  var b42 = function(d, b) {
    return (d[b] | d[b + 1] << 8 | d[b + 2] << 16 | d[b + 3] << 24) >>> 0;
  };
  var b82 = function(d, b) {
    return b42(d, b) + b42(d, b + 4) * 4294967296;
  };
  function inflateSync2(data, opts) {
    return inflt2(data, { i: 2 }, opts && opts.out, opts && opts.dictionary);
  }
  var td2 = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
  var tds = 0;
  try {
    td2.decode(et2, { stream: true });
    tds = 1;
  } catch (e) {
  }
  var dutf82 = function(d) {
    for (var r = "", i3 = 0; ; ) {
      var c = d[i3++];
      var eb = (c > 127) + (c > 223) + (c > 239);
      if (i3 + eb > d.length)
        return { s: r, r: slc2(d, i3 - 1) };
      if (!eb)
        r += String.fromCharCode(c);
      else if (eb == 3) {
        c = ((c & 15) << 18 | (d[i3++] & 63) << 12 | (d[i3++] & 63) << 6 | d[i3++] & 63) - 65536, r += String.fromCharCode(55296 | c >> 10, 56320 | c & 1023);
      } else if (eb & 1)
        r += String.fromCharCode((c & 31) << 6 | d[i3++] & 63);
      else
        r += String.fromCharCode((c & 15) << 12 | (d[i3++] & 63) << 6 | d[i3++] & 63);
    }
  };
  function strFromU82(dat, latin1) {
    if (latin1) {
      var r = "";
      for (var i3 = 0; i3 < dat.length; i3 += 16384)
        r += String.fromCharCode.apply(null, dat.subarray(i3, i3 + 16384));
      return r;
    } else if (td2) {
      return td2.decode(dat);
    } else {
      var _a3 = dutf82(dat), s = _a3.s, r = _a3.r;
      if (r.length)
        err2(8);
      return s;
    }
  }
  var slzh2 = function(d, b) {
    return b + 30 + b22(d, b + 26) + b22(d, b + 28);
  };
  var dzs = function(d, u, c) {
    return u ? strFromU82(d) : c ? c(d) : strFromU82(d, true);
  };
  var rzd = function(e) {
    return new Date((e >> 25) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1);
  };
  var zh2 = function(d, b, c) {
    var fnl = b22(d, b + 28), efl = b22(d, b + 30), fn = dzs(d.subarray(b + 46, b + 46 + fnl), b22(d, b + 8) & 2048, c), es = b + 46 + fnl;
    var _a3 = z64hs2(d, es, efl, b42(d, b + 20), b42(d, b + 24), b42(d, b + 42)), sc = _a3[0], su = _a3[1], off = _a3[2];
    return [b22(d, b + 10), rzd(b42(d, b + 12)), sc, su, fn, es + efl + b22(d, b + 32), b42(d, b + 38), off];
  };
  var z64hs2 = function(d, b, l, sc, su, off) {
    var nsc = sc == 4294967295, nsu = su == 4294967295, noff = off == 4294967295, e = b + l;
    var nf = nsc + nsu + noff;
    if (nf) {
      for (; b + 4 < e; b += 4 + b22(d, b + 2)) {
        if (b22(d, b) == 1) {
          return [
            nsc ? b82(d, b + 4 + 8 * nsu) : sc,
            nsu ? b82(d, b + 4) : su,
            noff ? b82(d, b + 4 + 8 * (nsu + nsc)) : off,
            1
          ];
        }
      }
    }
    return [sc, su, off, 0];
  };
  function unzipSync2(data, opts) {
    var files = /* @__PURE__ */ Object.create(null);
    var l = data.length;
    var e = l - 22;
    for (; b42(data, e) != 101010256; --e) {
      if (e < 0 || l - e > 65558)
        err2(13);
    }
    ;
    var c = b22(data, e + 8);
    var o = b42(data, e + 16);
    if (b42(data, e - 20) == 117853008) {
      var ze = b82(data, e - 12);
      if (b42(data, ze) == 101075792) {
        c = b42(data, ze + 32);
        o = b82(data, ze + 48);
      }
    }
    if (!c)
      return files;
    var fltr = opts && opts.filter;
    var fnd = opts && opts.filenameDecoder;
    for (var i3 = 0; i3 < c; ++i3) {
      var _a3 = zh2(data, o, fnd), c_1 = _a3[0], mtm = _a3[1], sc = _a3[2], su = _a3[3], fn = _a3[4], no = _a3[5], ea = _a3[6], off = _a3[7], b = slzh2(data, off);
      o = no;
      if (o > l || b + sc > l || c_1 == 8 && su > sc * 1032)
        err2(13);
      if (!fltr || fltr({
        name: fn,
        compression: c_1,
        mtime: mtm,
        attrs: ea,
        size: sc,
        originalSize: su
      })) {
        if (!c_1)
          files[fn] = slc2(data, b, b + sc);
        else if (c_1 == 8)
          files[fn] = inflateSync2(data.subarray(b, b + sc), { out: new u82(su) });
        else
          err2(14, "unknown compression type " + c_1);
      }
    }
    return files;
  }

  // src/word.ts
  var W = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
  var R = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
  function leggiXml(file, nome) {
    const b = file[nome];
    return b ? new DOMParser().parseFromString(strFromU82(b), "application/xml") : void 0;
  }
  function paragrafiDocx(byte) {
    let file;
    try {
      file = unzipSync2(byte, { filter: (f) => f.name.startsWith("word/") });
    } catch {
      throw new Error("il file non \xE8 un documento Word (.docx)");
    }
    const doc = leggiXml(file, "word/document.xml");
    if (!doc) throw new Error("il file non \xE8 un documento Word (.docx)");
    const nomiStili = /* @__PURE__ */ new Map();
    const stili = leggiXml(file, "word/styles.xml");
    if (stili) for (const s of Array.from(stili.getElementsByTagNameNS(W, "style"))) {
      const n = s.getElementsByTagNameNS(W, "name")[0]?.getAttributeNS(W, "val");
      const id = s.getAttributeNS(W, "styleId");
      if (id && n) nomiStili.set(id, n.toLowerCase());
    }
    const link = /* @__PURE__ */ new Map();
    const rels = leggiXml(file, "word/_rels/document.xml.rels");
    if (rels) for (const r of Array.from(rels.getElementsByTagName("Relationship"))) {
      if ((r.getAttribute("Type") ?? "").endsWith("/hyperlink")) link.set(r.getAttribute("Id"), r.getAttribute("Target") ?? "");
    }
    const testoRun = (r) => {
      let s = "";
      for (const x3 of Array.from(r.childNodes)) {
        if (x3.namespaceURI !== W) continue;
        if (x3.localName === "t") s += x3.textContent ?? "";
        else if (x3.localName === "tab") s += "	";
      }
      return s;
    };
    const out = [];
    for (const p of Array.from(doc.getElementsByTagNameNS(W, "p"))) {
      const idStile = p.getElementsByTagNameNS(W, "pStyle")[0]?.getAttributeNS(W, "val") ?? "";
      let testo = "";
      for (const el of Array.from(p.childNodes)) {
        if (el.namespaceURI !== W) continue;
        if (el.localName === "r") testo += testoRun(el);
        else if (el.localName === "hyperlink") {
          const t = Array.from(el.getElementsByTagNameNS(W, "r")).map(testoRun).join("");
          const url = link.get(el.getAttributeNS(R, "id") ?? "");
          testo += url && !url.includes("redlink=1") && !/\/wiki\/\d+$/.test(url) ? `[${t}](${url})` : t;
        } else if (el.localName === "ins" || el.localName === "smartTag") {
          testo += Array.from(el.getElementsByTagNameNS(W, "r")).map(testoRun).join("");
        }
      }
      out.push({ stile: nomiStili.get(idStile) ?? idStile.toLowerCase(), testo });
    }
    return out;
  }
  var ROMANI = { I: 1, V: 5, X: 10, L: 50, C: 100 };
  function romano2(s) {
    let tot = 0, prec = 0;
    for (const ch of s.split("").reverse()) {
      const v = ROMANI[ch];
      tot = v < prec ? tot - v : tot + v;
      prec = Math.max(prec, v);
    }
    return tot;
  }
  function slug(s) {
    return s.normalize("NFKD").replace(/[^\x00-\x7f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40);
  }
  var num = (s) => parseFloat(s.replace(/\./g, "").replace(",", "."));
  var ANNI_FA = 2e3;
  var SEP = String.raw`\s*[-–]\s*`;
  var AC = String.raw`\s*a\.?\s*C\.?`;
  var DC = String.raw`\s*d\.?\s*C\.?`;
  var RE_FA = new RegExp(String.raw`^(?:ca\.?\s*)?(\d+(?:[.,]\d+)?)(?:${SEP}(\d+(?:[.,]\d+)?))?\s*(miliardi|milioni)?\s*(?:di\s+)?anni\s+fa[:\s]*`, "i");
  var RE_SECOLO = new RegExp(String.raw`^(?:(inizio|fine|verso la fine del|verso la fine|metà)\s+(?:del\s+)?)?([IVXLC]+)\s+secolo(${AC})?\s*(?:\(([^)]*)\))?[:\s]*`, "i");
  var RE_INIZIO = /^inizio\s+(\d{3,4})\s*(?:\(([IVXLC]+)\s+secolo\))?[:\s]*/i;
  var RE_ANNO = new RegExp(String.raw`^(?:ca\.?\s*)?(\d{1,5})(?:\s*[\\/]\s*\d{1,5})?(?:\s*ca\.?)?(?:(?<ac1>${AC})|(?<dc1>${DC}))?(?:\s*ca\.?)?` + String.raw`(?:${SEP}(?<b>\d{1,5})(?:(?<ac2>${AC})|(?<dc2>${DC}))?)?(?:\s*ca\.?)?(?=[\s:.,]|$)[:\s.,]*`, "i");
  function leggiData(testo, contestoAc) {
    const t = testo.trim();
    let circa = /^ca\.?\s/.test(t);
    let m = RE_FA.exec(t);
    if (m && (m[3] || m[0].includes("anni fa"))) {
      const mult = { miliardi: 1e9, milioni: 1e6 }[(m[3] ?? "").toLowerCase()] ?? 1;
      const a = num(m[1]) * mult, b = m[2] ? num(m[2]) * mult : void 0;
      const eta = b ? Math.max(a, b) : a;
      return [{ a: Math.round(ANNI_FA - eta) }, void 0, true, t.slice(m[0].length)];
    }
    m = RE_INIZIO.exec(t);
    if (m) return [{ a: parseInt(m[1]) }, void 0, true, t.slice(m[0].length)];
    m = RE_SECOLO.exec(t);
    if (m) {
      const n = romano2(m[2].toUpperCase());
      const ac2 = !!m[3] || contestoAc;
      const quando = (m[1] ?? "").toLowerCase();
      const [a0, a1] = ac2 ? [1 - n * 100, 1 - (n - 1) * 100] : [(n - 1) * 100 + 1, n * 100];
      const resto = t.slice(m[0].length);
      if (quando.includes("fine")) return [{ a: a1 - 15 }, void 0, true, resto];
      if (quando.includes("inizio")) return [{ a: a0 }, void 0, true, resto];
      return [{ a: a0 }, { a: a1 }, true, resto];
    }
    m = RE_ANNO.exec(t);
    if (m) {
      const g = m.groups ?? {};
      const a = parseInt(m[1]);
      let b = g.b ? parseInt(g.b) : void 0;
      const acA = !!g.ac1 || !!g.ac2 && !g.dc1 || contestoAc && !g.dc1;
      const acB = g.dc2 ? false : !!g.ac2 || acA;
      if (/\bca\b/i.test(m[0])) circa = true;
      if (b !== void 0 && !acB && b < a) {
        const sa = String(a), sb = String(b);
        b = parseInt(sa.slice(0, sa.length - sb.length) + sb);
      }
      const resto = t.slice(m[0].length);
      if (a === 0) return [{ a: 1 }, void 0, true, resto];
      let inizio = { a: acA ? 1 - a : a };
      let fine2 = b !== void 0 ? { a: acB ? 1 - b : b } : void 0;
      if (fine2 && fine2.a < inizio.a) [inizio, fine2] = [fine2, inizio];
      return [inizio, fine2, circa, resto];
    }
    return void 0;
  }
  var PAROLE = [
    ["cinema", ["tempi moderni", "ossessione di visconti", "rashomon", "dolce vita", "l'avventura", "close up", "kiarostami", "kurosawa"]],
    ["musica", [
      "monteverdi",
      "handel",
      "vivaldi",
      "bach",
      "mozart",
      "beethoven",
      "wagner",
      "verdi",
      "bellini",
      "bizet",
      "puccini",
      "mahler",
      "rachmaninoff",
      "grieg",
      "couperin",
      "rimsky",
      "stravinsky",
      "khachaturian",
      "ravel",
      "ciaikovsky",
      "britten",
      "de musica",
      "ordo virtutum",
      "traviata",
      "tosca",
      "norma di",
      "carmen",
      "sinfonia",
      "concerto per"
    ]],
    ["arte", [
      "van eyck",
      "lorenzetti",
      "raffaello",
      "giorgione",
      "veduta di",
      "ara pacis",
      "stonehnge",
      "stonehenge",
      "stendardo di ur",
      "grotte di lascaux",
      "dipinti rupestri",
      "impressionista",
      "monet",
      "renoir",
      "hopper",
      "rodin",
      "taj mahal",
      "basilica",
      "battistero",
      "ca\u2019 rezzonico",
      "sfinge",
      "piramid",
      "pittori",
      "lapis niger",
      "partenone",
      "palazzi di cnosso"
    ]],
    ["letteratura", [
      "scrive",
      "pubblica",
      "pubblicazione",
      "composizione",
      "composto",
      "canzoniere",
      "decameron",
      "divina commedia",
      "vangelo",
      "annales",
      "epopea",
      "teogonia",
      "satyricon",
      "metamorfosi",
      "notti attiche",
      "storia vera",
      "historia",
      "chronica",
      "chanson",
      "yvain",
      "cantico",
      "cronaca",
      "res gestae",
      "peregrinatio",
      "vulgata",
      "le confessioni",
      "prima edizione",
      "canti di",
      "principe di machiavelli",
      "orlando furioso",
      "everyman",
      "doctor faustus",
      "macbeth",
      "locandiera",
      "ossian",
      "il giorno di parini",
      "sonetti",
      "prolegomeni",
      "dramma",
      "tragedia",
      "simposio",
      "le storie",
      "ab urbe condita",
      "placiti",
      "istoria",
      "giambo",
      "un tram chiamato",
      "mimesis",
      "massage",
      "morte dell\u2019autore",
      "cos\xEC parl\xF2",
      "luce d\u2019agosto",
      "iscrizione",
      "papiro",
      "manifesto",
      "leviatano",
      "scienza nuova",
      "almanack",
      "enciclopedia",
      "dei delitti",
      "ricchezza delle nazioni",
      "rivendicazione",
      "saggio sul principio",
      "fenomenologia",
      "il mondo come volont\xE0",
      "democrazia in america",
      "il capitale",
      "interpretazione dei sogni",
      "l\u2019etica protestante",
      "riforma sociale",
      "guittone"
    ]],
    ["scienza", [
      "inventa",
      "invenzione",
      "copernico",
      "newton",
      "galileo",
      "darwin",
      "caratteri mobili",
      "macchina a vapore",
      "alfabeto",
      "universit\xE0",
      "primo uomo sulla luna",
      "ferro",
      "fuoco",
      "metallo",
      "carta.",
      "la carta",
      "carte di piri reis",
      "domesticat",
      "cattedra",
      "si laurea"
    ]],
    ["natura", ["eruzione", "tsunami", "cratere", "vesuvio"]]
  ];
  var escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  var REGOLE = PAROLE.map(([cat, parole]) => [cat, parole.map((p) => new RegExp(String.raw`(?<![\p{L}\p{N}_’'])` + escRe(p) + (p.endsWith(".") || p.endsWith(" ") ? "" : String.raw`(?![\p{L}\p{N}_])`), "u"))]);
  var PERSONE = /^(nasce|nascono|muore|vive|è imperatore|é zar|regna)(?![\p{L}\p{N}_])/iu;
  var IMPORTANTI = [
    "formazione della terra",
    "prime forme di vita",
    "genere homo",
    "invenzione della scrittura",
    "fondazione di roma",
    "nasce ges\xF9",
    "caduta impero romano d'occidente",
    "incoronazione carlo magno",
    "colombo sbarca",
    "presa della bastiglia",
    "prima guerra mondiale",
    "primo uomo sulla luna",
    "caduta muro di berlino",
    "rivoluzione francese",
    "magna charta",
    "caratteri mobili",
    "de revolutionibus",
    "divina commedia",
    "torri gemelle",
    "seconda guerra mondiale",
    "cratere di chicxulub"
  ];
  var ETICHETTE = {
    natura: "natura",
    cosmo: "natura",
    storia: "storia",
    scienza: "scienza",
    arte: "arte",
    musica: "musica",
    letteratura: "letteratura",
    libri: "letteratura",
    cinema: "cinema",
    film: "cinema",
    personaggi: "personaggi",
    persone: "personaggi"
  };
  function categoria(testo, sezione) {
    let t = testo.toLowerCase();
    if (sezione === "geologia") return "natura";
    if (t.includes("verdi") && !testo.includes("Verdi")) t = t.replace(/verdi/g, "");
    for (const [cat, re] of REGOLE) if (re.some((r) => r.test(t))) return cat;
    if (PERSONE.test(testo) && !/^(nasce|nascono)\s+(civiltà|il regno|regno|l'impero|l’impero|la civiltà|urss)/.test(t)) return "personaggi";
    return "storia";
  }
  function titoloDa(testo) {
    let t = testo.replace(/^[ :\-–.\t]+|[ :\-–.\t]+$/g, "");
    t = t.replace(/\s*\([^)]*\)/g, "");
    const sep = /(?<=[a-zà-ù)])\.\s|:\s|;\s|\s→\s|\s->\s|\s\*/.exec(t);
    if (sep) t = t.slice(0, sep.index);
    t = t.replace(/^[ .,]+|[ .,]+$/g, "");
    if (t.length > 80) {
      const c = t.slice(0, 77);
      t = c.slice(0, c.lastIndexOf(" ") > 0 ? c.lastIndexOf(" ") : 77) + "\u2026";
    }
    return t ? t[0].toUpperCase() + t.slice(1) : t;
  }
  var senzaLink = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
  var chiaveRiga = (testo) => senzaLink(testo).toLowerCase().replace(/\s+/g, " ").trim().slice(0, 50);
  function eventiDaParagrafi(paragrafi) {
    const eventi = [];
    let sezione = "geologia", contestoAc = false;
    let annoCorrente;
    let continuaDescrizione = false;
    let descrizioneDi;
    const usati = /* @__PURE__ */ new Set();
    const aggiungi = (inizio, fine2, circa, grezzo) => {
      let pulito = grezzo.replace(/\s+/g, " ").replace(/^[ :\-–\t]+|[ :\-–\t]+$/g, "");
      if (!pulito) return;
      let cat;
      const et3 = /\s*#([\p{L}]+)\s*$/u.exec(pulito);
      if (et3 && ETICHETTE[et3[1].toLowerCase()]) {
        cat = ETICHETTE[et3[1].toLowerCase()];
        pulito = pulito.slice(0, et3.index);
      }
      const tit = titoloDa(senzaLink(pulito));
      cat ?? (cat = categoria(pulito, sezione));
      const imp = IMPORTANTI.some((k2) => pulito.toLowerCase().includes(k2)) ? 1 : fine2 ? 2 : 3;
      const base = "t-" + slug(tit);
      let id = base, k = 2;
      while (usati.has(id)) id = `${base}-${k++}`;
      usati.add(id);
      const ev = { id, titolo: tit, inizio, categoria: cat, importanza: imp, testo: pulito[0].toUpperCase() + pulito.slice(1) };
      if (fine2 && fine2.a !== inizio.a) ev.fine = fine2;
      if (circa) ev.circa = true;
      eventi.push(ev);
      continuaDescrizione = tit.toLowerCase().startsWith("magna charta");
    };
    for (const p of paragrafi) {
      const testo = p.testo.trim();
      if (!testo) continue;
      if (p.stile.startsWith("heading") || p.stile === "title") {
        const livello = p.stile === "title" ? 0 : parseInt(p.stile.split(" ").pop() ?? "9");
        const maiuscolo = testo.toUpperCase();
        if (livello === 1) {
          sezione = maiuscolo.includes("GEOCRONOLOGIA") ? "geologia" : "storia";
          contestoAc = sezione === "storia" && (maiuscolo.includes("PREISTORIA") || maiuscolo.includes("ANTICA"));
        }
        const m = /^(.+?)\s*\((.+)\)\s*$/.exec(testo);
        const parti = m && /\d/.test(m[2]) ? m[2].split(/\s+[–-]\s+/) : [];
        if (m && parti.length >= 2) {
          const nome = m[1].trim().toLowerCase().replace(/^./, (c) => c.toUpperCase());
          const a = parti[0].trim(), b = parti.slice(1).join(" - ").trim().split("/")[0];
          const ia = a.includes("milioni") ? { a: Math.round(ANNI_FA - num(a.split(/\s+/)[0]) * 1e6) } : { a: 1 - Math.trunc(num(a.split(/\s+/)[0])) };
          const ib = { a: 1 - Math.trunc(num(b.replace(/[^\d.]/g, ""))) };
          aggiungi(ia, ib, true, nome);
          const ev = eventi[eventi.length - 1];
          if (ev) {
            ev.importanza = 2;
            ev.categoria = "storia";
            ev.testo = `${nome}.`;
            descrizioneDi = ev;
          }
        } else descrizioneDi = void 0;
        annoCorrente = void 0;
        continue;
      }
      if (sezione === "storia" && testo.startsWith("0 nasce")) contestoAc = false;
      const info = leggiData(testo, contestoAc);
      if (info) {
        descrizioneDi = void 0;
        const [inizio, fine2, circa, resto] = info;
        annoCorrente = [inizio, circa];
        if (resto.replace(/[ :\-–\t]/g, "")) aggiungi(inizio, fine2, circa, resto);
        if (testo.startsWith("0 nasce")) contestoAc = false;
        continue;
      }
      if (continuaDescrizione && eventi.length) {
        eventi[eventi.length - 1].testo += " " + testo;
        continue;
      }
      if (descrizioneDi && !annoCorrente) {
        descrizioneDi.testo += " " + testo;
        continue;
      }
      if (annoCorrente && sezione === "storia") aggiungi({ ...annoCorrente[0] }, void 0, annoCorrente[1], testo);
    }
    return eventi;
  }
  function novitaDaDocx(byte, esistenti, chiaviNote) {
    const tutti2 = eventiDaParagrafi(paragrafiDocx(byte));
    const chiavi = /* @__PURE__ */ new Set([...chiaviNote, ...esistenti.map((e) => chiaveRiga(e.testo))]);
    const ids = new Set(esistenti.map((e) => e.id));
    const nuovi = [];
    for (const e of tutti2) {
      const k = chiaveRiga(e.testo);
      if (chiavi.has(k)) continue;
      chiavi.add(k);
      let id = e.id, n = 2;
      while (ids.has(id)) id = `${e.id}-${n++}`;
      ids.add(id);
      nuovi.push({ ...e, id });
    }
    return { nuovi, righe: tutti2.length };
  }

  // src/aggiorna.ts
  var CHIAVE = "file-word";
  var puoRicordare = typeof window.showOpenFilePicker === "function";
  async function aggiornaDa(file) {
    const byte = new Uint8Array(await file.arrayBuffer());
    const [base, miei2] = await Promise.all([leggiBase(), leggiEventi()]);
    const note = new Set(await leggi("varie", "righe-word") ?? []);
    const { nuovi, righe } = novitaDaDocx(byte, [...base, ...miei2], note);
    await scriviMolti("base", nuovi.map((e) => ({ chiave: e.id, valore: e })));
    for (const e of nuovi) note.add(chiaveRiga(e.testo));
    await scrivi("varie", "righe-word", [...note]);
    return { aggiunti: nuovi, righe, nome: file.name };
  }
  async function fileRicordato() {
    return leggi("varie", CHIAVE).catch(() => void 0);
  }
  var dimenticaFile = () => togli("varie", CHIAVE);
  async function scegliFile() {
    if (puoRicordare) {
      let handle;
      try {
        [handle] = await window.showOpenFilePicker({
          id: "appunti-word",
          types: [{ description: "Documento Word", accept: { "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"] } }]
        });
      } catch {
        return void 0;
      }
      const f = await handle.getFile();
      await scrivi("varie", CHIAVE, { handle, nome: f.name, modificato: f.lastModified });
      return f;
    }
    return new Promise((ok) => {
      const i3 = document.createElement("input");
      i3.type = "file";
      i3.accept = ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document";
      i3.onchange = () => ok(i3.files?.[0]);
      i3.click();
    });
  }
  async function controllaFileRicordato(conClic = false) {
    const r = await fileRicordato();
    if (!r?.handle) return "nessuno";
    let stato = await r.handle.queryPermission?.({ mode: "read" });
    if (stato !== "granted") {
      if (!conClic) return "permesso";
      stato = await r.handle.requestPermission?.({ mode: "read" });
      if (stato !== "granted") return "permesso";
    }
    let f;
    try {
      f = await r.handle.getFile();
    } catch {
      return "sparito";
    }
    if (f.lastModified === r.modificato && !conClic) return "uguale";
    const esito = await aggiornaDa(f);
    await scrivi("varie", CHIAVE, { ...r, nome: f.name, modificato: f.lastModified });
    return esito;
  }

  // src/nastro.ts
  function calcolaTacche(T, X, larghezza, spazio) {
    const out = [];
    let x0 = -spazio;
    for (let guardia = 0; x0 < larghezza + spazio && guardia < 500; guardia++) {
      const t0 = T(x0), t1 = T(x0 + spazio);
      let scelta = null;
      for (let i3 = UNITA.length - 1; i3 >= 0; i3--) {
        const u = UNITA[i3];
        if (u.anni > (t1 - t0) * 50) continue;
        const tt = taccaSuccessiva(t0, u);
        if (tt <= t1) {
          scelta = { t: tt, testo: etichettaTacca(tt, u) };
          break;
        }
      }
      if (!scelta) {
        x0 += spazio;
        continue;
      }
      const xt = X(scelta.t);
      out.push({ x: xt, t: scelta.t, testo: scelta.testo });
      x0 = Math.max(xt, x0 + 1) + spazio * 0.75;
    }
    return out;
  }
  var COLORE_INCHIOSTRO = "#2e2c29";
  var COLORE_TENUE = "#8c857b";
  var COLORE_LINEA = "#d9d3c9";
  var FONT = "'Segoe UI', system-ui, -apple-system, sans-serif";
  var Nastro = class {
    constructor(canvas) {
      this.eventi = [];
      this.puntuali = [];
      this.periodi = [];
      this.c = 0.5;
      // centro della vista (coordinata u)
      this.z = 1e3;
      // pixel per unità u
      this.W = 800;
      this.H = 500;
      this.margineDestro = 0;
      // spazio coperto dalla scheda aperta
      this.categorieAttive = new Set(Object.keys(CATEGORIE));
      this.selezionato = null;
      this.sopra = null;
      this.rettangoli = [];
      this.richiesto = false;
      this.inizializzato = false;
      this.animazione = null;
      this.onApri = () => {
      };
      this.onCambioVista = () => {
      };
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.installaInput();
      new ResizeObserver(() => this.ridimensiona()).observe(canvas);
    }
    impostaEventi(eventi, pesoDensita2, scala) {
      const conT = eventi.map((e) => ({ ...e, t: dataInT(e.inizio), tFine: e.fine ? dataInT(e.fine) : void 0, u: 0 }));
      const tempi = [];
      for (const e of conT) {
        tempi.push(e.t);
        if (e.tFine !== void 0) tempi.push(e.tFine);
      }
      this.scala = scala(tempi);
      void pesoDensita2;
      for (const e of conT) {
        e.u = this.scala.u(e.t);
        if (e.tFine !== void 0) e.uFine = this.scala.u(e.tFine);
      }
      conT.sort((a, b) => a.t - b.t);
      this.eventi = conT;
      this.puntuali = conT.filter((e) => e.tFine === void 0);
      this.periodi = conT.filter((e) => e.tFine !== void 0);
      this.ridisegna();
    }
    // ---------- coordinate ----------
    get zMin() {
      return (this.W - 60) / 1;
    }
    get zMax() {
      return this.W * 4e5;
    }
    X(t) {
      return (this.scala.u(t) - this.c) * this.z + this.W / 2;
    }
    T(x3) {
      return this.scala.t((x3 - this.W / 2) / this.z + this.c);
    }
    xU(u) {
      return (u - this.c) * this.z + this.W / 2;
    }
    uX(x3) {
      return (x3 - this.W / 2) / this.z + this.c;
    }
    limita() {
      this.z = Math.min(this.zMax, Math.max(this.zMin, this.z));
      const m = 40 / this.z;
      const lo = this.W / 2 / this.z - m;
      const hi = 1 + m - (this.W / 2 - this.margineDestro) / this.z;
      this.c = lo > hi ? (lo + hi) / 2 : Math.min(hi, Math.max(lo, this.c));
    }
    /** Zoom di un fattore mantenendo fermo il punto x dello schermo. */
    zoomIn(fattore, x3 = this.W / 2) {
      const u = this.uX(x3);
      this.z *= fattore;
      this.limita();
      this.c = u - (x3 - this.W / 2) / this.z;
      this.limita();
      this.ridisegna();
    }
    sposta(dxPixel) {
      this.c += dxPixel / this.z;
      this.limita();
      this.ridisegna();
    }
    intervalloVisibile() {
      return [this.T(0), this.T(this.W - this.margineDestro)];
    }
    // ---------- animazioni ----------
    ferma() {
      if (this.animazione !== null) cancelAnimationFrame(this.animazione);
      this.animazione = null;
    }
    /** Vola verso una vista (centro u, zoom z) con una curva che si allontana e poi si avvicina. */
    vola(c1, z1, durata = 900) {
      this.ferma();
      z1 = Math.min(this.zMax, Math.max(this.zMin, z1));
      const c0 = this.c, z0 = this.z;
      const lz0 = Math.log(z0), lz1 = Math.log(z1);
      const dist = Math.abs(c1 - c0);
      const zAdatto = Math.max(this.zMin, this.W * 0.9 / (dist + 1e-12));
      const gobba = Math.max(0, Math.min(lz0, lz1) - Math.log(zAdatto));
      const t0 = performance.now();
      const passo = (ora) => {
        const s = Math.min(1, (ora - t0) / durata);
        const e = s < 0.5 ? 4 * s * s * s : 1 - Math.pow(-2 * s + 2, 3) / 2;
        const lz = lz0 + (lz1 - lz0) * e - gobba * Math.sin(Math.PI * e);
        this.z = Math.exp(lz);
        this.c = c0 + (c1 - c0) * e;
        this.ridisegna();
        if (s < 1) this.animazione = requestAnimationFrame(passo);
        else {
          this.animazione = null;
          this.c = c1;
          this.z = z1;
          this.limita();
          this.ridisegna();
        }
      };
      this.animazione = requestAnimationFrame(passo);
    }
    vistaIntera() {
      this.vola(0.5 + this.margineDestro / 2 / this.zMin, this.zMin);
    }
    /** Porta un evento al centro dell'area libera, con `vicini` eventi per lato visibili. */
    volaA(ev, vicini = 3) {
      const i3 = this.eventi.indexOf(ev);
      const a = this.eventi[Math.max(0, i3 - vicini)].u;
      const b = this.eventi[Math.min(this.eventi.length - 1, i3 + vicini)].u;
      const uFine = ev.uFine ?? ev.u;
      const span = Math.max(b - a, uFine - ev.u, 1e-9);
      const libero = this.W - this.margineDestro;
      const z1 = libero * 0.8 / span;
      const centro = ev.uFine !== void 0 ? (ev.u + ev.uFine) / 2 : ev.u;
      const zz = Math.min(this.zMax, Math.max(this.zMin, z1));
      this.vola(centro + this.margineDestro / 2 / zz, zz);
    }
    /** Mostra l'intervallo [t0, t1] nell'area libera. */
    volaIntervallo(t0, t1) {
      const u0 = this.scala.u(Math.max(t0, this.scala.tMin)), u1 = this.scala.u(Math.min(t1, this.scala.tMax));
      const libero = this.W - this.margineDestro;
      const z = Math.min(this.zMax, Math.max(this.zMin, libero * 0.94 / Math.max(1e-12, u1 - u0)));
      this.vola((u0 + u1) / 2 + this.margineDestro / 2 / z, z);
    }
    // ---------- disegno ----------
    ridimensiona() {
      const r = this.canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const vecchiaW = this.W;
      this.W = r.width;
      this.H = r.height;
      this.canvas.width = Math.round(r.width * dpr);
      this.canvas.height = Math.round(r.height * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!this.inizializzato) {
        this.inizializzato = true;
        this.z = this.zMin;
        this.c = 0.5;
      } else this.z *= this.W / (vecchiaW || this.W);
      this.limita();
      this.disegna();
      this.onCambioVista();
    }
    ridisegna() {
      if (this.richiesto) return;
      this.richiesto = true;
      requestAnimationFrame(() => {
        this.richiesto = false;
        this.disegna();
        this.onCambioVista();
      });
    }
    disegna() {
      const ctx = this.ctx, W2 = this.W, H = this.H;
      if (!this.scala) return;
      ctx.clearRect(0, 0, W2, H);
      this.rettangoli = [];
      const asseY = Math.round(H * 0.6);
      const tacche = calcolaTacche((x3) => this.T(x3), (t) => this.X(t), W2, 110);
      ctx.font = `11.5px ${FONT}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      for (const tc of tacche) {
        const x3 = Math.round(tc.x) + 0.5;
        ctx.strokeStyle = "rgba(46,44,41,0.055)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x3, 0);
        ctx.lineTo(x3, H);
        ctx.stroke();
        ctx.strokeStyle = COLORE_TENUE;
        ctx.beginPath();
        ctx.moveTo(x3, asseY);
        ctx.lineTo(x3, asseY + 6);
        ctx.stroke();
        ctx.fillStyle = COLORE_TENUE;
        ctx.fillText(tc.testo, x3, asseY + 9);
      }
      const x0anno = this.X(1);
      if (x0anno > 0 && x0anno < W2 - this.margineDestro) {
        const x3 = Math.round(x0anno) + 0.5;
        ctx.save();
        ctx.strokeStyle = "rgba(160,111,120,0.55)";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(x3, 34);
        ctx.lineTo(x3, H);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.font = `600 12px ${FONT}`;
        const testo = "anno 0";
        const tw = ctx.measureText(testo).width;
        ctx.fillStyle = "#a06f78";
        arrotondato(ctx, x3 - tw / 2 - 10, 10, tw + 20, 22, 11);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(testo, x3, 21.5);
        ctx.font = `11.5px ${FONT}`;
        ctx.fillStyle = "#a06f78";
        ctx.textAlign = "right";
        ctx.fillText("a.C.", x3 - tw / 2 - 16, 21.5);
        ctx.textAlign = "left";
        ctx.fillText("d.C.", x3 + tw / 2 + 16, 21.5);
        ctx.restore();
      }
      ctx.strokeStyle = COLORE_INCHIOSTRO;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, asseY);
      ctx.lineTo(W2, asseY);
      ctx.stroke();
      const uSx = this.uX(-40), uDx = this.uX(W2 - this.margineDestro + 40);
      const attivi = (e) => this.categorieAttive.has(e.categoria);
      const corsiaP = 26, inizioP = asseY + 34;
      const maxCorsieP = Math.max(1, Math.floor((H - inizioP - 8) / corsiaP));
      const occP = Array.from({ length: maxCorsieP }, () => []);
      const periodiVis = this.periodi.filter((e) => attivi(e) && e.uFine >= uSx && e.u <= uDx).sort((a, b) => a.importanza - b.importanza || b.uFine - b.u - (a.uFine - a.u));
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      for (const e of periodiVis) {
        const x0 = Math.max(-4, this.xU(e.u)), x1 = Math.min(W2 + 4, this.xU(e.uFine));
        const w = Math.max(4, x1 - x0);
        ctx.font = `600 12px ${FONT}`;
        const testo = e.titolo;
        const tw = ctx.measureText(testo).width;
        const etichettaDentro = tw + 16 <= w;
        const fine2 = etichettaDentro ? x0 + w : x0 + w + 8 + tw;
        let corsia = -1;
        for (let i3 = 0; i3 < maxCorsieP; i3++) {
          if (occP[i3].every(([a, b]) => fine2 + 6 < a || x0 - 6 > b)) {
            corsia = i3;
            break;
          }
        }
        if (corsia < 0) continue;
        occP[corsia].push([x0, fine2]);
        const y = inizioP + corsia * corsiaP;
        const col = CATEGORIE[e.categoria].colore;
        const sel = this.selezionato === e.id, hov = this.sopra === e.id;
        ctx.fillStyle = col;
        ctx.globalAlpha = sel ? 0.95 : hov ? 0.8 : 0.55;
        arrotondato(ctx, x0, y, w, 18, 5);
        ctx.fill();
        ctx.globalAlpha = 1;
        if (sel) {
          ctx.strokeStyle = COLORE_INCHIOSTRO;
          ctx.lineWidth = 1.5;
          arrotondato(ctx, x0, y, w, 18, 5);
          ctx.stroke();
        }
        if (etichettaDentro) {
          ctx.fillStyle = "#fff";
          const xt = Math.min(Math.max(x0 + 8, 8), x0 + w - tw - 8);
          ctx.fillText(testo, xt, y + 9.5);
        } else {
          ctx.fillStyle = COLORE_INCHIOSTRO;
          ctx.fillText(testo, x0 + w + 8, y + 9.5);
        }
        this.rettangoli.push({ x: x0, y, w: fine2 - x0, h: 18, ev: e });
      }
      const altCarta = 40, passoCorsia = 48, baseCarte = asseY - 30;
      const maxCorsie = Math.max(1, Math.floor((baseCarte - 70) / passoCorsia) + 1);
      const occ = Array.from({ length: maxCorsie }, () => []);
      const vis = this.puntuali.filter((e) => attivi(e) && e.u >= uSx && e.u <= uDx);
      const uC = this.uX((W2 - this.margineDestro) / 2);
      const ordine = [...vis].sort((a, b) => (b.id === this.selezionato ? 1 : 0) - (a.id === this.selezionato ? 1 : 0) || a.importanza - b.importanza || Math.abs(a.u - uC) - Math.abs(b.u - uC));
      const conCarta = /* @__PURE__ */ new Set();
      const posizioni = [];
      for (const e of ordine) {
        const x3 = this.xU(e.u);
        ctx.font = `600 13px ${FONT}`;
        let titolo = e.titolo;
        const maxW = 230;
        if (ctx.measureText(titolo).width > maxW - 22) titolo = tronca(ctx, titolo, maxW - 22);
        const data = testoData(e.inizio, e.circa);
        const wT = ctx.measureText(titolo).width;
        ctx.font = `12px ${FONT}`;
        const wD = ctx.measureText(data).width;
        const w = Math.max(wT, wD) + 22;
        const aSinistra = x3 - 10 + w > W2 - this.margineDestro - 6 && x3 - w + 10 > 0;
        const x0 = aSinistra ? x3 - w + 10 : x3 - 10, x1 = x0 + w;
        let corsia = -1;
        for (let i3 = 0; i3 < maxCorsie; i3++) {
          if (occ[i3].every(([a, b]) => x1 + 8 < a || x0 - 8 > b)) {
            corsia = i3;
            break;
          }
        }
        if (corsia < 0) continue;
        occ[corsia].push([x0, x1]);
        for (let i3 = 0; i3 < corsia; i3++) occ[i3].push([x3 - 3, x3 + 3]);
        conCarta.add(e.id);
        posizioni.push({ e, x: x3, x0, y: baseCarte - altCarta - corsia * passoCorsia, w, titolo, data });
      }
      for (const e of vis) {
        const x3 = this.xU(e.u);
        const col = CATEGORIE[e.categoria].colore;
        const r = conCarta.has(e.id) ? e.importanza === 1 ? 5.5 : 4.5 : 3;
        ctx.fillStyle = col;
        ctx.globalAlpha = conCarta.has(e.id) ? 1 : 0.6;
        ctx.beginPath();
        ctx.arc(x3, asseY, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        if (!conCarta.has(e.id)) this.rettangoli.push({ x: x3 - 7, y: asseY - 7, w: 14, h: 14, ev: e });
      }
      for (const p of posizioni) {
        const { e, x: x3, x0, y, w } = p;
        const col = CATEGORIE[e.categoria].colore;
        const sel = this.selezionato === e.id, hov = this.sopra === e.id;
        ctx.strokeStyle = col;
        ctx.globalAlpha = 0.7;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(Math.round(x3) + 0.5, y + altCarta);
        ctx.lineTo(Math.round(x3) + 0.5, asseY - 6);
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.save();
        ctx.shadowColor = "rgba(60,50,40,0.13)";
        ctx.shadowBlur = hov || sel ? 14 : 6;
        ctx.shadowOffsetY = 2;
        ctx.fillStyle = sel ? "#fffdf8" : "#fdfcf9";
        arrotondato(ctx, x0, y, w, altCarta, 7);
        ctx.fill();
        ctx.restore();
        ctx.strokeStyle = sel ? COLORE_INCHIOSTRO : hov ? col : COLORE_LINEA;
        ctx.lineWidth = sel ? 1.5 : 1;
        arrotondato(ctx, x0, y, w, altCarta, 7);
        ctx.stroke();
        ctx.fillStyle = col;
        arrotondato(ctx, x0, y, 4, altCarta, 2);
        ctx.fill();
        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";
        ctx.fillStyle = COLORE_INCHIOSTRO;
        ctx.font = `600 13px ${FONT}`;
        ctx.fillText(p.titolo, x0 + 12, y + 17);
        ctx.fillStyle = COLORE_TENUE;
        ctx.font = `12px ${FONT}`;
        ctx.fillText(p.data, x0 + 12, y + 33);
        this.rettangoli.push({ x: x0, y, w, h: altCarta, ev: e });
      }
      if (vis.length === 0) {
        const attiviP = this.puntuali.filter(attivi);
        const prima = [...attiviP].reverse().find((e) => e.u < uSx);
        const dopo = attiviP.find((e) => e.u > uDx);
        ctx.font = `13px ${FONT}`;
        ctx.fillStyle = COLORE_TENUE;
        ctx.textBaseline = "bottom";
        if (prima) {
          ctx.textAlign = "left";
          ctx.fillText(`\u2039  ${prima.titolo} \xB7 ${testoData(prima.inizio, prima.circa)}`, 44, asseY - 10);
        }
        if (dopo) {
          ctx.textAlign = "right";
          ctx.fillText(`${dopo.titolo} \xB7 ${testoData(dopo.inizio, dopo.circa)}  \u203A`, W2 - 44 - this.margineDestro, asseY - 10);
        }
      }
      const g1 = ctx.createLinearGradient(0, 0, 36, 0);
      g1.addColorStop(0, "rgba(246,243,238,1)");
      g1.addColorStop(1, "rgba(246,243,238,0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, 36, H);
      const g2 = ctx.createLinearGradient(W2 - 36, 0, W2, 0);
      g2.addColorStop(0, "rgba(246,243,238,0)");
      g2.addColorStop(1, "rgba(246,243,238,1)");
      ctx.fillStyle = g2;
      ctx.fillRect(W2 - 36, 0, 36, H);
    }
    colpito(x3, y) {
      for (let i3 = this.rettangoli.length - 1; i3 >= 0; i3--) {
        const r = this.rettangoli[i3];
        if (x3 >= r.x && x3 <= r.x + r.w && y >= r.y && y <= r.y + r.h) return r.ev;
      }
      return null;
    }
    // ---------- input ----------
    installaInput() {
      const cv = this.canvas;
      const puntatori = /* @__PURE__ */ new Map();
      let trascina = null;
      let pizzico = null;
      let campioni = [];
      let ultimoTocco = { t: 0, x: 0, y: 0 };
      const pos = (e) => {
        const r = cv.getBoundingClientRect();
        return { x: e.clientX - r.left, y: e.clientY - r.top };
      };
      cv.addEventListener("pointerdown", (e) => {
        cv.setPointerCapture(e.pointerId);
        this.ferma();
        const p = pos(e);
        puntatori.set(e.pointerId, p);
        if (puntatori.size === 1) {
          trascina = { x: p.x, c: this.c, mosso: 0, t0: performance.now() };
          campioni = [{ x: p.x, t: performance.now() }];
        } else if (puntatori.size === 2) {
          const [a, b] = [...puntatori.values()];
          pizzico = { d0: Math.hypot(a.x - b.x, a.y - b.y), z0: this.z, uMed: this.uX((a.x + b.x) / 2) };
          trascina = null;
        }
      });
      cv.addEventListener("pointermove", (e) => {
        const p = pos(e);
        if (!puntatori.has(e.pointerId)) {
          const ev = this.colpito(p.x, p.y);
          const id = ev ? ev.id : null;
          if (id !== this.sopra) {
            this.sopra = id;
            cv.style.cursor = ev ? "pointer" : "grab";
            this.ridisegna();
          }
          return;
        }
        puntatori.set(e.pointerId, p);
        if (pizzico && puntatori.size >= 2) {
          const [a, b] = [...puntatori.values()];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          const xm = (a.x + b.x) / 2;
          this.z = pizzico.z0 * d / Math.max(10, pizzico.d0);
          this.limita();
          this.c = pizzico.uMed - (xm - this.W / 2) / this.z;
          this.limita();
          this.ridisegna();
        } else if (trascina) {
          trascina.mosso = Math.max(trascina.mosso, Math.abs(p.x - trascina.x));
          this.c = trascina.c - (p.x - trascina.x) / this.z;
          this.limita();
          cv.style.cursor = "grabbing";
          campioni.push({ x: p.x, t: performance.now() });
          if (campioni.length > 6) campioni.shift();
          this.ridisegna();
        }
      });
      const fine2 = (e) => {
        const p = pos(e);
        puntatori.delete(e.pointerId);
        if (pizzico) {
          if (puntatori.size < 2) pizzico = null;
          trascina = null;
          return;
        }
        if (!trascina) return;
        const dt = performance.now() - trascina.t0;
        if (trascina.mosso < 6 && dt < 400) {
          const ora = performance.now();
          const doppio = ora - ultimoTocco.t < 320 && Math.hypot(p.x - ultimoTocco.x, p.y - ultimoTocco.y) < 24;
          ultimoTocco = { t: doppio ? 0 : ora, x: p.x, y: p.y };
          const ev = this.colpito(p.x, p.y);
          if (doppio) {
            if (ev) this.volaA(ev, 1);
            else this.animaZoom(2.5, p.x);
          } else if (ev) {
            this.onApri(ev);
          }
        } else {
          const a = campioni[0], b = campioni[campioni.length - 1];
          let v = b && a && b.t > a.t ? (b.x - a.x) / (b.t - a.t) : 0;
          if (performance.now() - (b?.t ?? 0) > 80) v = 0;
          this.inerzia(v);
        }
        trascina = null;
        cv.style.cursor = "grab";
      };
      cv.addEventListener("pointerup", fine2);
      cv.addEventListener("pointercancel", fine2);
      cv.addEventListener("wheel", (e) => {
        e.preventDefault();
        this.ferma();
        const p = pos(e);
        const k = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? this.W : 1;
        if (e.ctrlKey || e.metaKey) {
          this.zoomIn(Math.exp(-e.deltaY * k * 0.01), p.x);
        } else {
          const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
          this.sposta(dx * k);
        }
      }, { passive: false });
      cv.addEventListener("pointerleave", () => {
        if (this.sopra) {
          this.sopra = null;
          this.ridisegna();
        }
      });
    }
    inerzia(v) {
      if (Math.abs(v) < 0.05) return;
      let ultimo = performance.now();
      const passo = (ora) => {
        const dt = ora - ultimo;
        ultimo = ora;
        this.c -= v * dt / this.z;
        this.limita();
        v *= Math.pow(0.994, dt);
        this.ridisegna();
        if (Math.abs(v) > 0.02) this.animazione = requestAnimationFrame(passo);
        else this.animazione = null;
      };
      this.animazione = requestAnimationFrame(passo);
    }
    animaZoom(fattore, x3 = this.W / 2) {
      const u = this.uX(x3);
      const z1 = Math.min(this.zMax, Math.max(this.zMin, this.z * fattore));
      const c1 = u - (x3 - this.W / 2) / z1;
      this.ferma();
      const c0 = this.c, z0 = this.z, t0 = performance.now();
      const passo = (ora) => {
        const s = Math.min(1, (ora - t0) / 280);
        const e = 1 - Math.pow(1 - s, 3);
        this.z = Math.exp(Math.log(z0) + (Math.log(z1) - Math.log(z0)) * e);
        this.c = u - (x3 - this.W / 2) / this.z;
        if (s >= 1) {
          this.c = c1;
        }
        this.limita();
        this.ridisegna();
        if (s < 1) this.animazione = requestAnimationFrame(passo);
        else this.animazione = null;
      };
      void c0;
      this.animazione = requestAnimationFrame(passo);
    }
  };
  function arrotondato(ctx, x3, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x3 + r, y);
    ctx.arcTo(x3 + w, y, x3 + w, y + h, r);
    ctx.arcTo(x3 + w, y + h, x3, y + h, r);
    ctx.arcTo(x3, y + h, x3, y, r);
    ctx.arcTo(x3, y, x3 + w, y, r);
    ctx.closePath();
  }
  function tronca(ctx, s, max3) {
    while (s.length > 3 && ctx.measureText(s + "\u2026").width > max3) s = s.slice(0, -1);
    return s + "\u2026";
  }

  // src/scala.ts
  function pesiDaCursore(d) {
    return { densita: d, log: (1 - d) * 0.92, lineare: (1 - d) * 0.08 };
  }
  var Scala = class {
    constructor(tempiEventi, pesi) {
      const ordinati = Array.from(new Set(tempiEventi)).sort((a, b) => a - b);
      const span = ordinati[ordinati.length - 1] - ordinati[0];
      this.tMin = ordinati[0] - span * 2e-3;
      const oggi2 = /* @__PURE__ */ new Date();
      const tOggi = oggi2.getFullYear() + oggi2.getMonth() / 12 + (oggi2.getDate() - 1) / 365;
      const ultimo = Math.max(ordinati[ordinati.length - 1], tOggi);
      this.tMax = ultimo + Math.max(2, (ultimo - ANNO_PRESENTE) * 0.05);
      const nodi = new Set(ordinati);
      nodi.add(this.tMin);
      nodi.add(this.tMax);
      const etaMax = ANNO_PRESENTE + 50 - this.tMin;
      for (let i3 = 0; i3 <= 400; i3++) {
        const eta = Math.exp(Math.log(etaMax) * i3 / 400);
        const t = ANNO_PRESENTE + 50 - eta;
        if (t > this.tMin && t < this.tMax) nodi.add(t);
      }
      for (let i3 = 1; i3 < 50; i3++) nodi.add(ANNO_PRESENTE + 50 + (this.tMax - ANNO_PRESENTE - 50) * i3 / 50);
      const T = Array.from(nodi).filter((t) => t >= this.tMin && t <= this.tMax).sort((a, b) => a - b);
      const nE = ordinati.length;
      const cdf = (t) => {
        if (t <= ordinati[0]) return 0;
        if (t >= ordinati[nE - 1]) return 1;
        let lo = 0, hi = nE - 1;
        while (hi - lo > 1) {
          const mid = lo + hi >> 1;
          if (ordinati[mid] <= t) lo = mid;
          else hi = mid;
        }
        const f = (t - ordinati[lo]) / (ordinati[hi] - ordinati[lo]);
        return (lo + f) / (nE - 1);
      };
      const rif = ANNO_PRESENTE + 50;
      const lg = (t) => {
        const x3 = t <= rif ? -Math.log1p(rif - t) : 0.35 * Math.log1p(t - rif);
        return x3;
      };
      const lgMin = lg(this.tMin), lgMax = lg(this.tMax);
      const pTot = pesi.densita + pesi.log + pesi.lineare;
      const U = T.map((t) => {
        const dens = 0.02 + 0.96 * cdf(t) + (t < ordinati[0] ? -0.02 * (ordinati[0] - t) / (ordinati[0] - this.tMin) : 0) + (t > ordinati[nE - 1] ? 0.02 * (t - ordinati[nE - 1]) / (this.tMax - ordinati[nE - 1]) : 0);
        const lin = (t - this.tMin) / (this.tMax - this.tMin);
        const log = (lg(t) - lgMin) / (lgMax - lgMin);
        return (pesi.densita * dens + pesi.log * log + pesi.lineare * lin) / pTot;
      });
      for (let i3 = 1; i3 < U.length; i3++) if (U[i3] <= U[i3 - 1]) U[i3] = U[i3 - 1] + 1e-12;
      const u0 = U[0], u1 = U[U.length - 1];
      this.nodiT = Float64Array.from(T);
      this.nodiU = Float64Array.from(U.map((u) => (u - u0) / (u1 - u0)));
    }
    /** t → u */
    u(t) {
      const T = this.nodiT, U = this.nodiU, n = T.length;
      if (t <= T[0]) return U[0] + (t - T[0]) * (U[1] - U[0]) / (T[1] - T[0]);
      if (t >= T[n - 1]) return U[n - 1] + (t - T[n - 1]) * (U[n - 1] - U[n - 2]) / (T[n - 1] - T[n - 2]);
      let lo = 0, hi = n - 1;
      while (hi - lo > 1) {
        const m = lo + hi >> 1;
        if (T[m] <= t) lo = m;
        else hi = m;
      }
      return U[lo] + (t - T[lo]) * (U[hi] - U[lo]) / (T[hi] - T[lo]);
    }
    /** u → t */
    t(u) {
      const T = this.nodiT, U = this.nodiU, n = T.length;
      if (u <= U[0]) return T[0] + (u - U[0]) * (T[1] - T[0]) / (U[1] - U[0]);
      if (u >= U[n - 1]) return T[n - 1] + (u - U[n - 1]) * (T[n - 1] - T[n - 2]) / (U[n - 1] - U[n - 2]);
      let lo = 0, hi = n - 1;
      while (hi - lo > 1) {
        const m = lo + hi >> 1;
        if (U[m] <= u) lo = m;
        else hi = m;
      }
      return T[lo] + (u - U[lo]) * (T[hi] - T[lo]) / (U[hi] - U[lo]);
    }
  };

  // src/main.ts
  pulisciVersioniVecchie();
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {
    }));
  }
  var $3 = (sel) => document.querySelector(sel);
  var impostazioni = {
    pesoDensita: 0.6,
    lingua: "it",
    mediaAuto: true,
    datiProva: false,
    ...JSON.parse(localStorage.getItem("impostazioni") ?? "{}")
  };
  var salvaImpostazioni = () => localStorage.setItem("impostazioni", JSON.stringify(impostazioni));
  var nastro = new Nastro($3("#nastro"));
  var pesoDensita = impostazioni.pesoDensita;
  var miei = [];
  var eventiBase = [];
  var archivioVuoto = true;
  var ID_PROVA = new Set(EVENTI.map((e) => e.id));
  var idBase = /* @__PURE__ */ new Set();
  var diBase = (id) => ID_PROVA.has(id) || idBase.has(id);
  var eventiScelti = () => {
    const salvati = new Map(miei.map((e) => [e.id, e]));
    const base = [...impostazioni.datiProva ? EVENTI : [], ...eventiBase];
    const visti = new Set(base.map((e) => e.id));
    return [
      ...base.map((e) => salvati.get(e.id) ?? e),
      ...miei.filter((e) => !visti.has(e.id) && !diBase(e.id))
    ].filter((e) => !e.cancellato);
  };
  var ESTREMI = [2e3 - 454e7, 2e3];
  var carica = () => nastro.impostaEventi(
    eventiScelti(),
    pesoDensita,
    (tempi) => new Scala(new Set(tempi).size > 1 ? tempi : [...tempi, ...ESTREMI], pesiDaCursore(pesoDensita))
  );
  carica();
  var perId = () => new Map(nastro.eventi.map((e) => [e.id, e]));
  var indice = perId();
  var mini = $3("#minimappa");
  var mctx = mini.getContext("2d");
  var MW = 0;
  var MH = 0;
  function ridimensionaMini() {
    const r = mini.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
    MW = r.width;
    MH = r.height;
    mini.width = Math.round(MW * dpr);
    mini.height = Math.round(MH * dpr);
    mctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    disegnaMini();
  }
  new ResizeObserver(ridimensionaMini).observe(mini);
  var pad = 14;
  var miniX = (u) => pad + u * (MW - 2 * pad);
  var miniU = (x3) => (x3 - pad) / (MW - 2 * pad);
  function disegnaMini() {
    if (!MW) return;
    mctx.clearRect(0, 0, MW, MH);
    const n = Math.floor((MW - 2 * pad) / 3);
    const conteggi = new Array(n).fill(0);
    for (const e of nastro.eventi) {
      if (!nastro.categorieAttive.has(e.categoria)) continue;
      conteggi[Math.min(n - 1, Math.max(0, Math.floor(e.u * n)))]++;
    }
    const max3 = Math.max(1, ...conteggi);
    mctx.fillStyle = "#cfc7ba";
    for (let i3 = 0; i3 < n; i3++) {
      if (!conteggi[i3]) continue;
      const h = 4 + (MH - 30) * 0.7 * Math.sqrt(conteggi[i3] / max3);
      mctx.fillRect(pad + i3 * 3, MH - 22 - h, 2, h);
    }
    const tacche = calcolaTacche((x3) => nastro.scala.t(miniU(x3)), (t) => miniX(nastro.scala.u(t)), MW, 120);
    mctx.font = "10.5px 'Segoe UI', system-ui, sans-serif";
    mctx.fillStyle = "#8c857b";
    mctx.textAlign = "center";
    mctx.textBaseline = "bottom";
    for (const t of tacche) mctx.fillText(t.testo, t.x, MH - 4);
    mctx.strokeStyle = "#b9b1a4";
    mctx.beginPath();
    mctx.moveTo(pad, MH - 21.5);
    mctx.lineTo(MW - pad, MH - 21.5);
    mctx.stroke();
    const a = miniX(nastro.uX(0)), b = miniX(nastro.uX(nastro.W - nastro.margineDestro));
    const x0 = Math.max(pad - 2, a), x1 = Math.min(MW - pad + 2, b);
    mctx.fillStyle = "rgba(85,119,133,0.13)";
    mctx.strokeStyle = "rgba(46,44,41,0.55)";
    mctx.lineWidth = 1.2;
    const w = Math.max(3, x1 - x0);
    mctx.fillRect(x0, 3, w, MH - 24);
    mctx.strokeRect(x0 + 0.5, 3.5, w - 1, MH - 25);
  }
  {
    let trascinaMini = false;
    const vai = (e) => {
      const r = mini.getBoundingClientRect();
      const u = miniU(e.clientX - r.left);
      nastro.ferma();
      nastro.c = u + nastro.margineDestro / 2 / nastro.z;
      nastro.limita();
      nastro.ridisegna();
    };
    mini.addEventListener("pointerdown", (e) => {
      trascinaMini = true;
      mini.setPointerCapture(e.pointerId);
      vai(e);
    });
    mini.addEventListener("pointermove", (e) => {
      if (trascinaMini) vai(e);
    });
    mini.addEventListener("pointerup", () => {
      trascinaMini = false;
    });
    mini.addEventListener("wheel", (e) => {
      e.preventDefault();
      nastro.zoomIn(Math.exp(-e.deltaY * 4e-3));
    }, { passive: false });
  }
  var vistaTesto = $3("#vista");
  var durataTesto = $3("#durata");
  nastro.onCambioVista = () => {
    const [a0, b0] = nastro.intervalloVisibile();
    const a = Math.max(nastro.scala.tMin, a0), b = Math.min(nastro.scala.tMax, b0);
    const ta = testoT(a), tb = testoT(b);
    vistaTesto.textContent = ta === tb ? ta : `${ta} \u2013 ${tb}`;
    durataTesto.textContent = testoDurata(b - a);
    disegnaMini();
  };
  $3("#zoom-piu").addEventListener("click", () => nastro.animaZoom(2.2, (nastro.W - nastro.margineDestro) / 2));
  $3("#zoom-meno").addEventListener("click", () => nastro.animaZoom(1 / 2.2, (nastro.W - nastro.margineDestro) / 2));
  $3("#intera").addEventListener("click", () => nastro.vistaIntera());
  var cursore = $3("#densita");
  cursore.value = String(Math.round(pesoDensita * 100));
  cursore.addEventListener("input", () => {
    const xc = (nastro.W - nastro.margineDestro) / 2;
    const tc = nastro.T(xc);
    const [ta, tb] = nastro.intervalloVisibile();
    pesoDensita = +cursore.value / 100;
    impostazioni.pesoDensita = pesoDensita;
    salvaImpostazioni();
    carica();
    indice = perId();
    const ua = nastro.scala.u(ta), ub = nastro.scala.u(tb);
    nastro.z = (nastro.W - nastro.margineDestro) / Math.max(1e-12, ub - ua);
    nastro.c = nastro.scala.u(tc) - (xc - nastro.W / 2) / nastro.z;
    nastro.limita();
    nastro.ridisegna();
  });
  var selPeriodo = $3("#periodo");
  var oggi = /* @__PURE__ */ new Date();
  var gruppi = gruppiPeriodi(oggi.getFullYear() + oggi.getMonth() / 12);
  gruppi.forEach((g, gi) => {
    const og = document.createElement("optgroup");
    og.label = g.nome;
    g.periodi.forEach((p, pi) => {
      const o = document.createElement("option");
      o.value = `${gi}:${pi}`;
      o.textContent = p.nome;
      og.appendChild(o);
    });
    selPeriodo.appendChild(og);
  });
  selPeriodo.addEventListener("change", () => {
    if (!selPeriodo.value) return;
    const [gi, pi] = selPeriodo.value.split(":").map(Number);
    const p = gruppi[gi].periodi[pi];
    nastro.volaIntervallo(p.t0, p.t1);
    selPeriodo.value = "";
    selPeriodo.blur();
  });
  var velo = $3("#impostazioni");
  var apriImp = () => {
    velo.hidden = false;
  };
  var chiudiImp = () => {
    velo.hidden = true;
  };
  $3("#apri-impostazioni").addEventListener("click", apriImp);
  $3("#chiudi-impostazioni").addEventListener("click", chiudiImp);
  velo.addEventListener("pointerdown", (e) => {
    if (e.target === velo) chiudiImp();
  });
  document.querySelectorAll('input[name="lingua"]').forEach((r) => {
    r.checked = r.value === impostazioni.lingua;
    r.addEventListener("change", () => {
      impostazioni.lingua = r.value;
      salvaImpostazioni();
      riapri();
    });
  });
  var mediaAuto = $3("#media-auto");
  mediaAuto.checked = impostazioni.mediaAuto;
  mediaAuto.addEventListener("change", () => {
    impostazioni.mediaAuto = mediaAuto.checked;
    salvaImpostazioni();
    riapri();
  });
  $3("#svuota-cache").addEventListener("click", async () => {
    let n = 0;
    try {
      n = await svuotaCache();
    } catch {
      $3("#esito-cache").textContent = "Non \xE8 stato possibile eliminare i contenuti.";
      return;
    }
    $3("#esito-cache").textContent = n ? `Eliminati i contenuti di ${n} eventi.` : "Non c'era nulla da eliminare.";
  });
  var sceltaFile = document.createElement("input");
  sceltaFile.type = "file";
  sceltaFile.accept = ".json,.db,.sqlite,.docx,application/json";
  sceltaFile.hidden = true;
  document.body.appendChild(sceltaFile);
  var esitoDati = $3("#esito-dati");
  var testoEsito = (n, uno, molti) => n === 1 ? `1 ${uno}` : `${n} ${molti}`;
  sceltaFile.addEventListener("change", async () => {
    const f = sceltaFile.files?.[0];
    sceltaFile.value = "";
    if (!f) return;
    esitoDati.textContent = "Importo\u2026";
    if (/\.docx$/i.test(f.name)) {
      esitoDati.textContent = "";
      await daWord(f, esitoDati);
      return;
    }
    try {
      const r = await importa(f);
      const parti = [
        r.base ? testoEsito(r.base, "evento di base", "eventi di base") : "",
        r.eventi ? testoEsito(r.eventi, "evento tuo", "eventi tuoi") : "",
        r.contenuti ? testoEsito(r.contenuti, "scheda scaricata", "schede scaricate") : "",
        r.immagini ? testoEsito(r.immagini, "immagine", "immagini") : ""
      ].filter(Boolean);
      esitoDati.textContent = parti.length ? "Importati: " + parti.join(", ") + "." : "Il file non conteneva eventi.";
      chiudi();
      await leggiArchivio(true);
    } catch (err3) {
      esitoDati.textContent = "Non \xE8 stato possibile importare: " + (err3 instanceof Error ? err3.message : String(err3));
    }
  });
  var apriImporta = () => sceltaFile.click();
  $3("#importa").addEventListener("click", apriImporta);
  $3("#backup").addEventListener("click", async () => {
    esitoDati.textContent = "Preparo il backup\u2026";
    try {
      const b = await creaBackup($3("#backup-contenuti").checked);
      scarica(b, nomeBackup());
      esitoDati.textContent = `Backup salvato (${(b.size / 1048576).toFixed(1).replace(".", ",")} MB).`;
    } catch (err3) {
      esitoDati.textContent = "Non \xE8 stato possibile creare il backup: " + (err3 instanceof Error ? err3.message : String(err3));
    }
  });
  var esitoWord = $3("#esito-word");
  var testoNuovi = (r) => {
    const n = r.aggiunti.length;
    if (!n) return `Nessun evento nuovo in "${r.nome}".`;
    const elenco = r.aggiunti.slice(0, 3).map((e) => e.titolo).join(", ") + (n > 3 ? "\u2026" : "");
    return `${n === 1 ? "1 evento nuovo" : `${n} eventi nuovi`} da "${r.nome}": ${elenco}`;
  };
  async function daWord(f, dove) {
    dove.textContent = "Leggo il documento\u2026";
    try {
      const r = await aggiornaDa(f);
      dove.textContent = testoNuovi(r);
      if (r.aggiunti.length) {
        chiudi();
        await leggiArchivio(archivioVuoto);
      }
    } catch (err3) {
      dove.textContent = "Non \xE8 stato possibile leggere il documento: " + (err3 instanceof Error ? err3.message : String(err3));
    }
    mostraFileWord();
  }
  async function mostraFileWord() {
    const r = await fileRicordato();
    const p = $3("#file-word");
    p.hidden = !r;
    $3("#dimentica-word").hidden = !r;
    if (r) p.textContent = `All'avvio la app controlla se "${r.nome}" \xE8 cambiato.`;
  }
  $3("#aggiorna-word").addEventListener("click", async () => {
    const f = await scegliFile();
    if (f) await daWord(f, esitoWord);
  });
  $3("#dimentica-word").addEventListener("click", async () => {
    await dimenticaFile();
    esitoWord.textContent = "";
    mostraFileWord();
  });
  mostraFileWord();
  var avviso = $3("#avviso");
  var azioneAvviso;
  function mostraAvviso(testo, azione) {
    $3("#avviso-testo").textContent = testo;
    const b = $3("#avviso-azione");
    b.hidden = !azione;
    if (azione) b.textContent = azione.nome;
    azioneAvviso = azione?.fai;
    avviso.hidden = false;
    if (!azione) setTimeout(() => {
      if ($3("#avviso-testo").textContent === testo) avviso.hidden = true;
    }, 12e3);
  }
  $3("#avviso-azione").addEventListener("click", () => {
    avviso.hidden = true;
    azioneAvviso?.();
  });
  $3("#avviso-chiudi").addEventListener("click", () => {
    avviso.hidden = true;
  });
  async function controllaWord(conClic = false) {
    if (!puoRicordare) return;
    try {
      const r = await controllaFileRicordato(conClic);
      if (r === "permesso") mostraAvviso("Ci sono appunti in Word da controllare.", { nome: "Controlla", fai: () => controllaWord(true) });
      else if (r === "sparito") mostraAvviso("Non trovo pi\xF9 il documento Word degli appunti: sceglilo di nuovo dalle impostazioni.");
      else if (typeof r === "object") {
        if (r.aggiunti.length) {
          await leggiArchivio(false);
          mostraAvviso(testoNuovi(r));
        } else if (conClic) mostraAvviso(testoNuovi(r));
      }
    } catch {
    }
  }
  var benvenuto = $3("#benvenuto");
  function mostraBenvenuto(avviso2) {
    if (avviso2) $3("#benvenuto-testo").textContent = avviso2;
    benvenuto.hidden = false;
  }
  function chiudiBenvenuto() {
    benvenuto.hidden = true;
  }
  $3("#benvenuto-importa").addEventListener("click", apriImporta);
  $3("#benvenuto-word").addEventListener("click", async () => {
    const f = await scegliFile();
    if (f) await daWord(f, $3("#benvenuto-testo"));
  });
  $3("#benvenuto-prova").addEventListener("click", () => {
    if (!boxProva.checked) {
      boxProva.checked = true;
      boxProva.dispatchEvent(new Event("change"));
    }
    chiudiBenvenuto();
  });
  $3("#benvenuto-chiudi").addEventListener("click", chiudiBenvenuto);
  function riapri() {
    const e = nastro.selezionato ? indice.get(nastro.selezionato) : void 0;
    if (e && scheda.classList.contains("aperta")) apri(e, false, true);
  }
  var boxProva = $3("#dati-prova");
  boxProva.checked = impostazioni.datiProva;
  boxProva.addEventListener("change", () => {
    impostazioni.datiProva = boxProva.checked;
    if (boxProva.checked || !archivioVuoto) chiudiBenvenuto();
    else mostraBenvenuto();
    salvaImpostazioni();
    chiudi();
    carica();
    indice = perId();
    nastro.vistaIntera();
  });
  function ricaricaMantenendoVista() {
    const ta = nastro.T(0), tb = nastro.T(nastro.W);
    carica();
    indice = perId();
    const ua = nastro.scala.u(ta), ub = nastro.scala.u(tb);
    nastro.z = nastro.W / Math.max(1e-12, ub - ua);
    nastro.c = (ua + ub) / 2;
    nastro.limita();
    nastro.ridisegna();
  }
  async function leggiArchivio(primaVolta) {
    try {
      [eventiBase, miei] = await Promise.all([leggiBase(), leggiMiei()]);
    } catch {
      mostraBenvenuto("Il browser non permette di salvare i dati (forse \xE8 una finestra anonima): le modifiche andranno perse alla chiusura.");
      archivioVuoto = true;
      carica();
      indice = perId();
      nastro.vistaIntera();
      return;
    }
    idBase = new Set(eventiBase.map((e) => e.id));
    archivioVuoto = !eventiBase.length && !miei.length;
    carica();
    indice = perId();
    if (primaVolta) nastro.vistaIntera();
    else ricaricaMantenendoVista();
    if (archivioVuoto && !impostazioni.datiProva) mostraBenvenuto();
    else chiudiBenvenuto();
    if (!archivioVuoto) chiediPersistenza();
  }
  leggiArchivio(true).then(() => controllaWord());
  var inserimento = creaInserimento({
    eventi: () => nastro.eventi,
    ipertesto: (s) => ipertesto(s),
    esc: (s) => esc2(s),
    salva: async (e, nuovo) => {
      await salvaMio(e);
      miei = [...miei.filter((x3) => x3.id !== e.id), e];
      ricaricaMantenendoVista();
      const n = indice.get(e.id);
      if (n) apri(n, nuovo);
    },
    elimina: (id) => cancellaEvento(id)
  });
  $3("#nuovo-evento").addEventListener("click", () => inserimento.apri());
  var esportazione = creaEsportazione({
    eventi: () => nastro.eventi,
    categorieAttive: () => nastro.categorieAttive,
    vista: () => {
      const [a, b] = nastro.intervalloVisibile();
      const oggi2 = /* @__PURE__ */ new Date(), adesso = oggi2.getFullYear() + (oggi2.getMonth() + 1) / 12;
      return [Math.max(nastro.scala.tMin, a), Math.min(nastro.scala.tMax, adesso, b)];
    },
    lingua: () => impostazioni.lingua
  });
  $3("#esporta").addEventListener("click", () => esportazione.apri());
  async function cancellaEvento(id) {
    const e = indice.get(id);
    if (diBase(id)) {
      if (!e) return;
      const { t, tFine, u, uFine, ...puro } = e;
      const segno = { ...puro, cancellato: true };
      await salvaMio(segno);
      miei = [...miei.filter((x3) => x3.id !== id), segno];
    } else {
      await eliminaMio(id);
      miei = miei.filter((x3) => x3.id !== id);
    }
    chiudi();
    ricaricaMantenendoVista();
  }
  function eventoPuro(id) {
    const e = indice.get(id);
    if (!e) return void 0;
    const { t, tFine, u, uFine, ...puro } = e;
    return puro;
  }
  var legenda = $3("#legenda");
  for (const [k, v] of Object.entries(CATEGORIE)) {
    const b = document.createElement("button");
    b.className = "chip attivo";
    b.innerHTML = `<span class="pallino" style="background:${v.colore}"></span>${v.nome}`;
    b.addEventListener("click", () => {
      const cat = k;
      if (nastro.categorieAttive.has(cat)) nastro.categorieAttive.delete(cat);
      else nastro.categorieAttive.add(cat);
      b.classList.toggle("attivo", nastro.categorieAttive.has(cat));
      nastro.ridisegna();
    });
    legenda.appendChild(b);
  }
  var cerca = $3("#cerca");
  var risultati = $3("#risultati");
  var selRis = 0;
  function aggiornaRicerca() {
    const q = cerca.value.trim().toLowerCase();
    risultati.innerHTML = "";
    if (!q) {
      risultati.hidden = true;
      return;
    }
    const nelTitolo = nastro.eventi.filter((e) => e.titolo.toLowerCase().includes(q));
    const nelTesto = nastro.eventi.filter((e) => !nelTitolo.includes(e) && e.testo.toLowerCase().includes(q));
    const trovati = [...nelTitolo, ...nelTesto].slice(0, 8);
    selRis = 0;
    trovati.forEach((e, i3) => {
      const li = document.createElement("li");
      li.innerHTML = `<span class="pallino" style="background:${CATEGORIE[e.categoria].colore}"></span><span class="rt">${esc2(e.titolo)}</span><span class="rd">${esc2(testoIntervallo(e.inizio, e.fine, e.circa))}</span>`;
      li.classList.toggle("sel", i3 === 0);
      li.addEventListener("pointerdown", (ev) => {
        ev.preventDefault();
        apri(e, true);
        chiudiRicerca();
      });
      risultati.appendChild(li);
    });
    risultati.hidden = trovati.length === 0;
  }
  function chiudiRicerca() {
    risultati.hidden = true;
    cerca.value = "";
    cerca.blur();
  }
  cerca.addEventListener("input", aggiornaRicerca);
  cerca.addEventListener("keydown", (e) => {
    const items = [...risultati.children];
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      selRis = (selRis + (e.key === "ArrowDown" ? 1 : -1) + items.length) % Math.max(1, items.length);
      items.forEach((li, i3) => li.classList.toggle("sel", i3 === selRis));
    } else if (e.key === "Enter" && items[selRis]) {
      items[selRis].dispatchEvent(new PointerEvent("pointerdown"));
    } else if (e.key === "Escape") chiudiRicerca();
  });
  cerca.addEventListener("blur", () => setTimeout(() => risultati.hidden = true, 100));
  var scheda = $3("#scheda");
  var corpo = $3("#scheda-corpo");
  var storia = [];
  var posStoria = -1;
  function passoStoria(passo) {
    for (let p = posStoria + passo; p >= 0 && p < storia.length; p += passo) if (indice.has(storia[p])) return p;
    return void 0;
  }
  function vaiStoria(passo) {
    const p = passoStoria(passo);
    if (p === void 0) return;
    posStoria = p;
    apri(indice.get(storia[p]), true, true);
  }
  function esc2(s) {
    return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }
  function ipertesto(s) {
    const parti = [];
    const re = /\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]|\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;
    let ultimo = 0, m;
    while (m = re.exec(s)) {
      parti.push(esc2(s.slice(ultimo, m.index)));
      if (m[1]) {
        const ev = indice.get(m[1]);
        const testo = m[2] ?? ev?.titolo ?? m[1];
        parti.push(ev ? `<a href="#" class="interno" data-id="${m[1]}">${esc2(testo)}</a>` : esc2(testo));
      } else {
        parti.push(`<a href="${esc2(m[4])}" target="_blank" rel="noopener" class="esterno">${esc2(m[3])}</a>`);
      }
      ultimo = m.index + m[0].length;
    }
    parti.push(esc2(s.slice(ultimo)));
    return parti.join("");
  }
  function apri(e, vola, daStoria = false) {
    if (!daStoria) {
      storia.splice(posStoria + 1);
      if (storia[storia.length - 1] !== e.id) storia.push(e.id);
      posStoria = storia.length - 1;
    }
    nastro.selezionato = e.id;
    const cat = CATEGORIE[e.categoria];
    const citatoDa = nastro.eventi.filter((x3) => x3.testo.includes(`[[${e.id}]]`) || x3.testo.includes(`[[${e.id}|`));
    const i3 = nastro.eventi.indexOf(e);
    const prec = nastro.eventi[i3 - 1], succ = nastro.eventi[i3 + 1];
    let html = `
    <div class="nav">
      <button id="indietro" ${passoStoria(-1) !== void 0 ? "" : "disabled"} title="Indietro">\u2039</button>
      <button id="avanti" ${passoStoria(1) !== void 0 ? "" : "disabled"} title="Avanti">\u203A</button>
      <span class="spazio"></span>
      <button id="chiudi" title="Chiudi (Esc)">\u2715</button>
    </div>
    <span class="categoria" style="--col:${cat.colore}">${cat.nome}</span>
    <h2>${esc2(e.titolo)}</h2>
    <p class="data">${esc2(testoIntervallo(e.inizio, e.fine, e.circa))}</p>
    <div class="azioni-evento">
      <button id="modifica" class="testo" title="Modifica questo evento">\u270E Modifica evento</button>
      <button id="cancella" class="testo pericolo" title="Cancella questo evento">Cancella evento</button>
    </div>`;
    html += `<div id="media-immagine"></div>`;
    html += `<p class="testo">${ipertesto(e.testo)}</p>`;
    html += `<div id="media-corpo">${impostazioni.mediaAuto ? `<p class="caricamento">Cerco immagini e collegamenti\u2026</p>` : ""}</div>`;
    if (e.luogo) {
      const [lat, lon] = e.luogo, d = 1.2;
      const bbox = [lon - d * 1.6, lat - d, lon + d * 1.6, lat + d].join(",");
      html += `<div class="mappa"><iframe loading="lazy" title="Mappa" src="https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}"></iframe></div>`;
    }
    html += `<h3>Collegamenti</h3><ul class="link" id="lista-link">`;
    if (e.wiki) html += `<li id="link-wiki"><a class="esterno" target="_blank" rel="noopener" href="https://it.wikipedia.org/wiki/${encodeURIComponent(e.wiki)}">Wikipedia: ${esc2(e.wiki.replace(/_/g, " "))}</a></li>`;
    for (const a of e.altri ?? []) html += `<li class="altro"><a class="esterno" target="_blank" rel="noopener" href="https://it.wikipedia.org/wiki/${encodeURIComponent(a)}">Wikipedia: ${esc2(a.replace(/_/g, " "))}</a></li>`;
    if (e.luogo) html += `<li><a class="esterno" target="_blank" rel="noopener" href="https://www.openstreetmap.org/?mlat=${e.luogo[0]}&mlon=${e.luogo[1]}#map=8/${e.luogo[0]}/${e.luogo[1]}">Apri la mappa</a></li>`;
    html += `</ul>`;
    if (citatoDa.length) {
      html += `<h3>Citato da</h3><ul class="link">` + citatoDa.map((x3) => `<li><a href="#" class="interno" data-id="${x3.id}">${esc2(x3.titolo)}</a></li>`).join("") + `</ul>`;
    }
    html += `<div class="vicini">
      ${prec ? `<a href="#" class="interno" data-id="${prec.id}">\u2190 ${esc2(prec.titolo)}</a>` : "<span></span>"}
      ${succ ? `<a href="#" class="interno" data-id="${succ.id}">${esc2(succ.titolo)} \u2192</a>` : "<span></span>"}
    </div>`;
    corpo.innerHTML = html;
    corpo.scrollTop = 0;
    scheda.classList.add("aperta");
    nastro.margineDestro = scheda.getBoundingClientRect().width < nastro.W * 0.6 ? scheda.getBoundingClientRect().width : 0;
    corpo.querySelectorAll("a.interno").forEach((a) => a.addEventListener("click", (ev) => {
      ev.preventDefault();
      const x3 = indice.get(a.dataset.id);
      if (x3) apri(x3, true);
    }));
    $3("#chiudi").addEventListener("click", chiudi);
    $3("#modifica").addEventListener("click", () => {
      const p = eventoPuro(e.id);
      if (p) inserimento.apri(p);
    });
    const btnCancella = $3("#cancella");
    let conferma = false;
    btnCancella.addEventListener("click", () => {
      if (!conferma) {
        conferma = true;
        btnCancella.textContent = "Cancella davvero?";
        btnCancella.classList.add("conferma");
        setTimeout(() => {
          conferma = false;
          btnCancella.textContent = "Cancella evento";
          btnCancella.classList.remove("conferma");
        }, 4e3);
        return;
      }
      cancellaEvento(e.id);
    });
    $3("#indietro").addEventListener("click", () => vaiStoria(-1));
    $3("#avanti").addEventListener("click", () => vaiStoria(1));
    if (e.immagine && !impostazioni.mediaAuto) {
      const src = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(e.immagine)}?width=720`;
      $3("#media-immagine").innerHTML = `<figure><img src="${src}" alt="" onerror="this.parentElement.remove()"></figure>`;
    }
    if (impostazioni.mediaAuto) {
      const idRichiesta = e.id;
      scaricaMedia(e.id, e.wiki, e.categoria, impostazioni.lingua, e.titolo, e.testo).then((m) => {
        if (nastro.selezionato === idRichiesta) mostraMedia(m);
      }).catch(() => {
        if (nastro.selezionato === idRichiesta) $3("#media-corpo").innerHTML = `<p class="nota">Contenuti automatici non disponibili: controlla la connessione.</p>`;
      });
    }
    if (vola) nastro.volaA(e);
    else {
      const x3 = nastro.xU(e.u);
      if (x3 > nastro.W - nastro.margineDestro - 40) nastro.vola(e.u + nastro.margineDestro / 2 / nastro.z, nastro.z, 500);
      else nastro.ridisegna();
    }
  }
  var ICONE = { testo: "\u{1F4D6}", audio: "\u{1F3A7}", video: "\u{1F3AC}", ricerca: "\u{1F50E}", wiki: "W" };
  function mostraMedia(m) {
    if (m.immagine) {
      const grande = m.immagine.grande ?? m.immagine.url;
      $3("#media-immagine").innerHTML = `<figure><a href="${esc2(grande)}" target="_blank" rel="noopener" class="immagine"><img src="${esc2(m.immagine.url)}" alt="" onerror="this.closest('figure').remove()"></a></figure>`;
    }
    let h = "";
    for (const a of m.audio) h += `<div class="lettore"><span>\u{1F3A7} ${esc2(a.titolo)}</span><audio controls preload="none" src="${esc2(a.url)}"></audio></div>`;
    for (const v of m.video) h += `<div class="lettore"><video controls preload="metadata" src="${esc2(v.url)}"></video><span>${esc2(v.titolo)}</span></div>`;
    if (m.pagina?.estratto) {
      const avviso2 = m.cercata ? `<span class="avviso">Voce trovata con una ricerca: potrebbe non essere quella giusta.</span>` : "";
      h += `<blockquote class="estratto">${avviso2}${esc2(m.pagina.estratto)}<a class="esterno" target="_blank" rel="noopener" href="${esc2(m.pagina.url)}">Continua su Wikipedia</a></blockquote>`;
    }
    $3("#media-corpo").innerHTML = h;
    if (m.pagina) {
      const li = document.getElementById("link-wiki");
      const lista0 = document.getElementById("lista-link");
      if (!li && lista0) {
        const n = document.createElement("li");
        n.id = "link-wiki";
        lista0.prepend(n);
      }
      const liW = document.getElementById("link-wiki");
      if (liW) liW.innerHTML = `<a class="esterno" target="_blank" rel="noopener" href="${esc2(m.pagina.url)}">Wikipedia: ${esc2(m.pagina.titolo)}</a>`;
    }
    const lista = document.getElementById("lista-link");
    if (lista) for (const c of m.collegamenti) {
      const li = document.createElement("li");
      li.innerHTML = `<span class="icona">${ICONE[c.tipo] ?? ""}</span><a class="esterno" target="_blank" rel="noopener" href="${esc2(c.url)}">${esc2(c.titolo)}</a>`;
      lista.appendChild(li);
    }
  }
  function chiudi() {
    scheda.classList.remove("aperta");
    nastro.selezionato = null;
    nastro.margineDestro = 0;
    nastro.limita();
    nastro.ridisegna();
  }
  nastro.onApri = (e) => apri(e, false);
  window.addEventListener("keydown", (e) => {
    if (inserimento.aperta()) {
      if (e.key === "Escape") inserimento.chiudi();
      return;
    }
    if (esportazione.aperta()) {
      if (e.key === "Escape") esportazione.chiudi();
      return;
    }
    const a = document.activeElement;
    if (a instanceof HTMLInputElement || a instanceof HTMLTextAreaElement || a instanceof HTMLSelectElement) return;
    const passo = nastro.W * 0.25;
    switch (e.key) {
      case "ArrowLeft":
        nastro.vola(nastro.c - passo / nastro.z, nastro.z, 250);
        break;
      case "ArrowRight":
        nastro.vola(nastro.c + passo / nastro.z, nastro.z, 250);
        break;
      case "+":
      case "=":
        nastro.animaZoom(1.6);
        break;
      case "-":
        nastro.animaZoom(1 / 1.6);
        break;
      case "Home":
        nastro.vistaIntera();
        break;
      case "Escape":
        if (!velo.hidden) chiudiImp();
        else chiudi();
        break;
      case "/":
        e.preventDefault();
        cerca.focus();
        break;
      case "e":
      case "E":
        if (velo.hidden && !e.ctrlKey && !e.metaKey) {
          e.preventDefault();
          esportazione.apri();
        }
        break;
      case "n":
      case "N":
        if (velo.hidden && !e.ctrlKey && !e.metaKey) {
          e.preventDefault();
          inserimento.apri();
        }
        break;
      default:
        return;
    }
  });
  window.addEventListener("wheel", (e) => {
    if (e.ctrlKey) e.preventDefault();
  }, { passive: false });
  for (const t of ["gesturestart", "gesturechange"]) document.addEventListener(t, (e) => e.preventDefault());
  nastro.ridisegna();
})();
/*! Bundled license information:

docx/dist/index.mjs:
  (**
  * @license MIT
  * Adapted from stream-browserify 3.0.0's base Stream and pipe implementation (MIT).
  * Copyright Joyent, Inc. and other Node contributors.
  * Copyright (c) James Halliday
  *
  * Permission is hereby granted, free of charge, to any person obtaining a
  * copy of this software and associated documentation files (the
  * "Software"), to deal in the Software without restriction, including
  * without limitation the rights to use, copy, modify, merge, publish,
  * distribute, sublicense, and/or sell copies of the Software, and to permit
  * persons to whom the Software is furnished to do so, subject to the
  * following conditions:
  *
  * The above copyright notice and this permission notice shall be included
  * in all copies or substantial portions of the Software.
  *
  * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
  * OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
  * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN
  * NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
  * DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
  * OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE
  * USE OR OTHER DEALINGS IN THE SOFTWARE.
  *)
*/
