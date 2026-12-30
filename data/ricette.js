/*
  RICETTE
  Ogni ricetta:
    id, titolo, categoria (antipasti | primi | secondi | contorni | salse | basi | sfiziosita | dolci | altro)
    cucina, tecnica (riga breve), tecniche (id delle schede tecnica), tempi {prep, cottura, riposo, totale}
    porzioni {n, nome:[singolare, plurale]}  -> le dosi si ricalcolano
    principio (perché funziona), gruppi [{titolo, voci:[...]}], passi [...], adattare [...], note [...]
    abbinamenti [id ricette], fonte {testo, url}
  Voce ingrediente: {q: numero, u: "g|kg|ml|l|cucchiaio|cucchiaino|pizzico", n: "nome" o ["singolare","plurale"], i: "id scheda ingrediente"}
  Nei testi: **grassetto**, {t:id|testo} = link a tecnica, {i:id|testo} = link a ingrediente, {r:id|testo} = link a ricetta
*/
window.RICETTE = [

/* ============================ PRIMI ============================ */
{
  id: "pasta-cavolo-nero",
  titolo: "Pasta con cavolo nero, acciughe e pangrattato croccante",
  categoria: "primi", cucina: "italiana", possibileVegano: true, noteVegano: "Togli acciughe e pecorino: il pangrattato tostato dà comunque sapidità e croccantezza; aggiusta di sale e limone.",
  tecnica: "Saltare a fuoco vivo e mantecare",
  tecniche: ["saltare", "mantecare", "tostare", "spezie-nel-grasso"],
  tempi: { prep: "15 min", cottura: "15 min", totale: "circa 30 min" },
  porzioni: { n: 4, nome: ["persona", "persone"] },
  gruppi: [{ titolo: "Ingredienti", voci: [
    { q: 360, u: "g", n: "pasta corta (orecchiette o mezze maniche)", i: "pasta" },
    { q: 400, u: "g", n: "cavolo nero (un mazzo grande pesa circa 400 g)", i: "cavolo-nero" },
    { q: 3, n: ["spicchio d'aglio", "spicchi d'aglio"], i: "aglio" },
    { q: 6, n: ["filetto di acciuga sott'olio", "filetti di acciuga sott'olio"], i: "acciughe-capperi" },
    { q: 0.5, u: "cucchiaino", n: "peperoncino in fiocchi", i: "peperoncino" },
    { q: 5, u: "cucchiaio", n: "olio extravergine", i: "olio-evo" },
    { q: 60, u: "g", n: "pangrattato", i: "pangrattato" },
    { q: 1, n: ["limone non trattato", "limoni non trattati"], i: "agrumi" },
    { q: 40, u: "g", n: "pecorino grattugiato", i: "formaggi" }
  ]}],
  passi: [
    "Stacca le foglie del cavolo dalla costa centrale e spezzettale. Taglia le coste a fettine sottili: sono più dure, quindi andranno in padella prima delle foglie.",
    "{t:tostare|Tosta il pangrattato} in padella con 1 cucchiaio di olio e un pizzico di sale finché è dorato (circa 3 minuti). Tienilo da parte.",
    "Cuoci la pasta in acqua salata e scolala 2 minuti prima del tempo indicato.",
    "Nel frattempo, in una padella larga, scalda il resto dell'olio con aglio a fettine, acciughe e peperoncino a fuoco basso, finché le acciughe si sciolgono (circa 3 minuti): in questa fase {t:spezie-nel-grasso|l'olio assorbe gli aromi}.",
    "Alza il fuoco al massimo. {t:saltare|Salta} le coste per 2 minuti, poi aggiungi le foglie e un mestolo di acqua di cottura. Continua per 4–5 minuti: il cavolo deve appassire ma restare verde brillante.",
    "Unisci la pasta con un altro mestolo di acqua e falla saltare per 2 minuti, finché il condimento diventa cremoso: è la {t:mantecare|mantecatura}.",
    "A fuoco spento aggiungi scorza e un po' di succo di limone, poi il pecorino. Metti il pangrattato sopra al momento di servire, così resta croccante."
  ],
  varianti: {"vegano": {"voci": {"0.3": null, "0.8": null}, "passi": {"3": "Nel frattempo, in una padella larga, scalda il resto dell'olio con aglio a fettine e peperoncino a fuoco basso, finché l'aglio è appena dorato (circa 2 minuti): in questa fase {t:spezie-nel-grasso|l'olio assorbe gli aromi}.", "6": "A fuoco spento aggiungi scorza e un po' di succo di limone e assaggia di sale: senza acciughe e pecorino ne serve un pizzico in più. Metti abbondante pangrattato sopra al momento di servire: qui fa anche il lavoro del formaggio."}, "differenze": ["Senza acciughe e pecorino il piatto è più fresco e vegetale: la sapidità viene dal sale e dal pangrattato tostato, che prende il posto della parte saporita del formaggio.", "Per più profondità puoi aggiungere mezzo cucchiaio di capperi tritati nell'olio insieme all'aglio."]}},
  rimedi: [
    "**Condimento asciutto o pasta che si attacca.** Aggiungi un mestolo di acqua di cottura e salta di nuovo. **Per evitarlo:** prima di scolare tieni sempre da parte una tazza di acqua di cottura.",
    "**Aglio scuro e amaro.** Non si recupera: toglilo e rifai l'olio aromatico. **Per evitarlo:** fuoco basso finché le acciughe si sciolgono.",
    "**Pangrattato molle.** Mettilo solo all'ultimo momento, sul piatto."
  ],
  adattare: [
    "Se le acciughe non piacciono, lasciale fuori e aumenta il pecorino.",
    "Al posto del cavolo nero vanno bene le cime di rapa, sbollentate 2 minuti prima di saltarle."
  ]
},
{
  id: "nastri-zucchine-funghi",
  titolo: "Nastri di zucchine al ragù di funghi",
  categoria: "primi", cucina: "italiana", glutine: "possibile", noteGlutine: "Salsa di soia: usa un tamari o una salsa di soia certificata senza glutine, oppure omettila.", dieta: "vegetariano", possibileVegano: true, noteVegano: "Togli il parmigiano: il ragù di funghi regge da solo.",
  tecnica: "Tagliare le zucchine a nastro, rosolare i funghi e costruire un ragù saporito",
  tecniche: ["soffritto", "calore-secco", "tempo-del-sale"],
  tempi: { prep: "20 min (più 20 min di ammollo dei porcini, nel frattempo)", cottura: "45 min", totale: "circa 1 ora" },
  porzioni: { n: 4, nome: ["persona", "persone"] },
  gruppi: [{ titolo: "Ingredienti", voci: [
    { q: 1, u: "kg", n: "zucchine medie, sode e dritte (circa 200 g l'una)", i: "zucchine" },
    { q: 400, u: "g", n: "funghi champignon", i: "funghi" },
    { q: 20, u: "g", n: "porcini secchi", i: "funghi" },
    { q: 1, n: ["cipolla", "cipolle"], i: "cipolle" },
    { q: 1, n: ["carota", "carote"] },
    { q: 1, n: ["costa di sedano", "coste di sedano"] },
    { q: 1, n: ["spicchio d'aglio", "spicchi d'aglio"], i: "aglio" },
    { q: 1, n: ["rametto di rosmarino", "rametti di rosmarino"], i: "erbe-fresche" },
    { q: 1, u: "cucchiaio", n: "concentrato di pomodoro", i: "pomodoro" },
    { q: 200, u: "g", n: "passata di pomodoro", i: "pomodoro" },
    { q: 100, u: "ml", n: "vino bianco secco" },
    { q: 1, u: "cucchiaino", n: "salsa di soia (facoltativa)", i: "salsa-soia" },
    { q: 4, u: "cucchiaio", n: "olio extravergine", i: "olio-evo" },
    { q: 40, u: "g", n: "parmigiano grattugiato", i: "formaggi" },
    { n: "prezzemolo tritato", i: "erbe-fresche" }
  ]}],
  passi: [
    "Metti i porcini in ammollo in 250 ml di acqua calda per 20 minuti. Strizzali, tritali e filtra l'acqua, che userai nel ragù: è piena di sapore.",
    "Trita finemente cipolla, carota e sedano. Fai il {t:soffritto|soffritto} in 3 cucchiai di olio con un pizzico di sale, a fuoco medio-basso, per 8–10 minuti.",
    "Trita grossolanamente gli champignon. In una padella a parte, molto calda, cuocili con 1 cucchiaio di olio e {t:tempo-del-sale|senza sale} finché l'acqua evapora e si dorano (circa 8 minuti): {t:calore-secco|solo quando l'acqua se ne va} i funghi rosolano.",
    "Unisci al soffritto i funghi, i porcini, l'aglio, il rosmarino tritato e il concentrato. Cuoci 1 minuto, poi sfuma con il vino.",
    "Aggiungi passata, acqua dei porcini e soia. Cuoci a fuoco basso per 25 minuti, finché il ragù è denso. Regola di sale e pepe.",
    "Mentre il ragù cuoce, spunta le zucchine e affettale per il lungo, spesse 2–3 mm, con la mandolina o un coltello ben affilato. Taglia ogni fetta in nastri larghi circa 1 cm. Le fette centrali piene di semi sono acquose: tritale e aggiungile al soffritto.",
    "Sala leggermente le strisce e lasciale in un colino per 15 minuti, poi tamponale con un canovaccio. {t:tempo-del-sale|Il sale fa uscire l'acqua}, così non annacquano il ragù.",
    "Saltale poche alla volta in una padella larga e molto calda, con un filo d'olio, per 1–2 minuti: devono ammorbidirsi ma restare al dente.",
    "Disponi i nastri nei piatti con il ragù sopra, oppure mescolale con delicatezza perché non si rompano. Finisci con parmigiano e prezzemolo."
  ],
  varianti: {"vegano": {"voci": {"0.13": null}, "passi": {"8": "Disponi i nastri nei piatti con il ragù sopra, oppure mescolali con delicatezza perché non si rompano. Finisci con prezzemolo e un filo d'olio a crudo."}, "differenze": ["Senza parmigiano il sapore dei funghi è ancora più in primo piano: la sapidità viene da porcini, concentrato e soia.", "Se ti manca qualcosa sopra, un cucchiaio di noci tostate e tritate dà corpo e croccantezza."]}, "senzaGlutine": {"voci": {"0.11": {"q": 1, "u": "cucchiaino", "n": "tamari o salsa di soia certificata senza glutine (facoltativa)", "i": "salsa-soia"}}, "differenze": ["La salsa di soia normale contiene frumento: usa il tamari o una soia certificata, oppure omettila. Gli altri ingredienti sono naturalmente senza glutine."]}},
  rimedi: [
    "**Ragù acquoso.** Lascialo restringere scoperto qualche minuto in più. **Per evitarlo:** funghi rosolati finché l'acqua è evaporata, zucchine salate e tamponate.",
    "**Nastri molli o spezzati.** Non tornano croccanti, ma il piatto resta buono. **Per evitarlo:** 1–2 minuti in padella caldissima, pochi alla volta."
  ],
  adattare: [
    "Fuori stagione (inverno) le zucchine sanno meno: scegli quelle sode e di media misura, che hanno meno semi.",
    "Il ragù di funghi funziona anche con tagliatelle all'uovo o pasta corta, se vuoi un primo più sostanzioso."
  ]
},
{
  id: "zuppa-lenticchie-rosse",
  titolo: "Zuppa di lenticchie rosse alla turca con burro alla paprika e menta",
  categoria: "primi", cucina: "turca", glutine: "possibile", noteGlutine: "Brodo o dado, spezie e lenticchie con la dicitura “senza glutine”; per servire, pane senza glutine.", dieta: "vegetariano", possibileVegano: true, noteVegano: "Olio extravergine al posto del burro per il condimento alla paprika; senza yogurt (o con yogurt vegetale).",
  tecnica: "Soffritto, concentrato tostato e burro speziato finale",
  tecniche: ["soffritto", "spezie-nel-grasso", "acido-alla-fine"],
  tempi: { prep: "10 min", cottura: "35 min", totale: "circa 45 min" },
  porzioni: { n: 4, nome: ["persona", "persone"] },
  gruppi: [{ titolo: "Ingredienti", voci: [
    { q: 300, u: "g", n: "lenticchie rosse decorticate", i: "lenticchie-rosse" },
    { q: 1, n: ["cipolla", "cipolle"], i: "cipolle" },
    { q: 1, n: ["carota", "carote"] },
    { q: 2, u: "cucchiaio", n: "olio extravergine", i: "olio-evo" },
    { q: 1, u: "cucchiaio", n: "concentrato di pomodoro", i: "pomodoro" },
    { q: 1.5, u: "cucchiaino", n: "cumino in polvere (o semi pestati)", i: "cumino" },
    { q: 1, u: "cucchiaino", n: "paprika dolce", i: "paprika" },
    { q: 1.5, u: "l", n: "brodo vegetale" },
    { q: 30, u: "g", n: "burro", i: "burro" },
    { q: 1, u: "cucchiaino", n: "paprika piccante (o peperoncino)", i: "paprika" },
    { q: 1, u: "cucchiaino", n: "menta secca", i: "erbe-fresche" },
    { q: 1, n: ["limone", "limoni"], i: "agrumi" },
    { q: 4, u: "cucchiaio", n: "yogurt greco (facoltativo)", i: "yogurt-greco" },
    { n: "pane tostato per servire" }
  ]}],
  passi: [
    "Sciacqua le lenticchie finché l'acqua esce quasi limpida. Non serve l'ammollo.",
    "Fai il {t:soffritto|soffritto} di cipolla e carota tritate nell'olio con un pizzico di sale finché sono morbide (circa 8 minuti).",
    "Aggiungi concentrato, cumino e paprika dolce e mescola per 1 minuto: il concentrato deve scurirsi un po' e attaccarsi leggermente al fondo, ed è lì che il sapore si fa più profondo. Le spezie {t:spezie-nel-grasso|si attivano nel grasso}.",
    "Versa il brodo raschiando il fondo, unisci le lenticchie e cuoci a fuoco dolce, semicoperto, finché si sfaldano (circa 25 minuti).",
    "Frulla con il minipimer. Allunga con acqua calda se è troppo densa e regola di sale.",
    "Sciogli il burro in un pentolino finché smette di sfrigolare. Spegni il fuoco e aggiungi paprika piccante e menta: il burro diventa rosso e profumato, senza fumare.",
    "Servi con un filo di burro speziato, una spruzzata di limone e, se vuoi, lo yogurt."
  ],
  varianti: {"vegano": {"voci": {"0.8": {"q": 3, "u": "cucchiaio", "n": "olio extravergine per il condimento", "i": "olio-evo"}, "0.12": {"q": 4, "u": "cucchiaio", "n": "yogurt vegetale denso, di soia (facoltativo)"}}, "passi": {"5": "Scalda l'olio in un pentolino per 1 minuto a fuoco medio. Spegni il fuoco, aspetta qualche secondo e aggiungi paprika piccante e menta: l'olio diventa rosso e profumato. Nell'olio la paprika brucia ancora più in fretta che nel burro, per questo va a fuoco spento.", "6": "Servi con un filo di olio speziato, una spruzzata di limone e, se vuoi, lo yogurt vegetale."}, "differenze": ["L'olio al posto del burro dà un condimento più leggero e fruttato; si perde la nota tostata del burro, ma paprika e menta restano protagoniste."]}, "senzaGlutine": {"voci": {"0.0": {"q": 300, "u": "g", "n": "lenticchie rosse decorticate (con dicitura “senza glutine”)", "i": "lenticchie-rosse"}, "0.5": {"q": 1.5, "u": "cucchiaino", "n": "cumino in polvere (con dicitura “senza glutine”)", "i": "cumino"}, "0.6": {"q": 1, "u": "cucchiaino", "n": "paprika dolce (con dicitura “senza glutine”)", "i": "paprika"}, "0.7": {"q": 1.5, "u": "l", "n": "brodo vegetale o dado certificato senza glutine", "i": "brodo-vegetale"}, "0.9": {"q": 1, "u": "cucchiaino", "n": "paprika piccante (con dicitura “senza glutine”)", "i": "paprika"}, "0.13": {"n": "pane senza glutine tostato per servire"}}, "differenze": ["Lenticchie, brodo e spezie in polvere possono contenere tracce di glutine: scegli prodotti con la dicitura. Il pane per servire va sostituito con pane senza glutine."]}},
  rimedi: [
    "**Troppo densa** (succede anche raffreddandosi). Allunga con acqua o brodo caldo. **Troppo liquida:** falla sobbollire scoperta.",
    "**Attaccata sul fondo.** Non raschiare: versa la parte sopra in un'altra pentola. Se sa un po' di bruciato, limone e yogurt aiutano. **Per evitarlo:** mescola ogni tanto, le lenticchie rosse si depositano.",
    "**Burro alla paprika nero o amaro.** La paprika è bruciata: rifallo. **Per evitarlo:** paprika a fuoco spento."
  ],
  adattare: [
    "Per capire a cosa serve {t:acido-alla-fine|l'acido}, assaggia la zuppa prima e dopo aver aggiunto il limone: senza resta piatta.",
    "Se ne avanza, in frigo si addensa: basta allungarla con un po' d'acqua."
  ]
},
{
  id: "risotto-piselli-menta",
  titolo: "Risotto ai piselli, menta e limone",
  categoria: "primi", cucina: "italiana", glutine: "possibile", noteGlutine: "Brodo o dado certificato senza glutine.", dieta: "vegetariano", possibileVegano: true, noteVegano: "Manteca con olio extravergine al posto di burro e parmigiano: la crema di piselli e l'amido danno comunque cremosità; un pizzico di sale in più.",
  tecnica: "Risotto: tostatura e mantecatura · nuovo abbinamento: piselli e menta",
  tecniche: ["risotto", "mantecare", "soffritto"],
  tempi: { prep: "10 min", cottura: "25 min", riposo: "2 min", totale: "circa 40 min" },
  porzioni: { n: 4, nome: ["persona", "persone"] },
  principio: "La cremosità del risotto viene dall'amido che il riso rilascia mentre lo mescoli, non dalla panna. Tutta la tecnica serve a controllare quanto amido esce e quando.",
  gruppi: [{ titolo: "Ingredienti", voci: [
    { q: 320, u: "g", n: "riso Carnaroli", i: "riso" },
    { q: 400, u: "g", n: "piselli surgelati", i: "piselli" },
    { q: 1, n: ["cipolla piccola (o 2 scalogni)", "cipolle piccole (o scalogni)"], i: "cipolle" },
    { q: 1.3, u: "l", n: "brodo vegetale" },
    { q: 100, u: "ml", n: "vino bianco secco" },
    { q: 2, u: "cucchiaio", n: "olio extravergine", i: "olio-evo" },
    { q: 40, u: "g", n: "burro freddo a cubetti", i: "burro" },
    { q: 60, u: "g", n: "parmigiano grattugiato", i: "formaggi" },
    { q: 1, n: ["limone non trattato", "limoni non trattati"], i: "agrumi" },
    { q: 10, n: ["foglia di menta fresca", "foglie di menta fresca"], i: "erbe-fresche" }
  ]}],
  passi: [
    "**Tieni il brodo caldo sul fuoco basso per tutta la cottura.** Il brodo freddo abbassa la temperatura a ogni aggiunta: la cottura si ferma e i chicchi cuociono in modo irregolare.",
    "**Prepara la crema di piselli.** Cuoci 150 g di piselli nel brodo per 3 minuti e frullali con un mestolo di brodo e metà della menta. Dei 400 g, 150 g diventano crema e 250 g restano interi, perché fanno due lavori diversi. La crema si distribuisce in ogni chicco: dà colore e sapore di pisello a tutto il risotto e aggiunge cremosità; si unisce alla fine perché con la cottura lunga il verde vira all'oliva e il sapore fresco si spegne. I piselli interi danno consistenza, piccoli scoppi dolci che spezzano la cremosità; entrano a metà cottura perché quelli surgelati cuociono in 5–6 minuti, e messi all'inizio diventerebbero grigi e sfatti.",
    "**Soffriggi la cipolla tritata finissima nell'olio a fuoco basso per 5 minuti.** Deve diventare trasparente ma non dorata: deve dare dolcezza senza coprire i piselli.",
    "**Aggiungi il riso nello stesso tegame della cipolla e tostalo per 2–3 minuti a fuoco medio, mescolando.** È pronto quando i chicchi sono traslucidi ai bordi e scottano al tatto. La tostatura indurisce la superficie del chicco, che rilascerà l'amido gradualmente e resterà al dente. Tostarlo con la cipolla lo avvolge nell'olio già aromatizzato; usa un tegame largo dal fondo spesso, e se la cipolla è già dorata abbassa un po' il fuoco perché non bruci.",
    "**Sfuma con il vino** e aspetta che l'odore di alcol sparisca.",
    "**Aggiungi il brodo un mestolo alla volta, mescolando spesso.** Versa il mestolo successivo quando il precedente è quasi assorbito. Lo sfregamento tra i chicchi stacca l'amido dalla superficie, ed è questo che crea la crema. Dopo 10 minuti unisci i piselli interi.",
    "**Assaggia dal 16° minuto.** Il chicco è pronto quando è morbido fuori ma ha ancora un puntino consistente al centro. Unisci la crema di piselli.",
    "**{t:mantecare|Manteca} a fuoco spento.** Aggiungi burro freddo e parmigiano e mescola energicamente per 1 minuto, poi copri e lascia riposare 2 minuti. Il burro freddo si scioglie lentamente e si lega all'amido invece di separarsi in olio. Il risotto è giusto quando, versato nel piatto, si allarga “all'onda” invece di restare a mucchio.",
    "**Finisci con scorza di limone, qualche goccia di succo e la menta spezzettata a mano.** Il coltello schiaccia le foglie e le fa annerire."
  ],
  varianti: {"vegano": {"voci": {"0.6": {"q": 4, "u": "cucchiaio", "n": "olio extravergine delicato per mantecare", "i": "olio-evo"}, "0.7": null}, "passi": {"7": "**{t:mantecare|Manteca} a fuoco spento.** Versa l'olio a filo e mescola energicamente per 1 minuto, poi copri e lascia riposare 2 minuti. L'amido del riso e la crema di piselli legano l'olio in una crema. Senza formaggio assaggia di sale: ne servirà un po' di più. Il risotto è giusto quando, versato nel piatto, si allarga “all'onda”."}, "differenze": ["Senza burro e parmigiano la mantecatura è più leggera e il sapore di piselli, menta e limone più netto; la cremosità è un po' minore.", "Un olio extravergine delicato dà un risultato più rotondo di uno molto amaro o piccante."]}, "senzaGlutine": {"voci": {"0.3": {"q": 1.3, "u": "l", "n": "brodo vegetale o dado certificato senza glutine", "i": "brodo-vegetale"}}, "differenze": ["Il riso, i piselli e il parmigiano sono naturalmente senza glutine; da controllare è il brodo, soprattutto se fatto con dado o granulare."]}},
  rimedi: [
    "**Asciutto o colloso a fine cottura.** Un mestolo di brodo caldo e mescola: torna all'onda. **Per evitarlo:** mantecalo un po' più morbido di come lo vuoi, perché nel piatto si asciuga.",
    "**Chicco ancora duro e brodo finito.** Continua con acqua bollente. **Per evitarlo:** prepara 200 ml di brodo in più.",
    "**Scotto.** Come risotto non si recupera; il giorno dopo diventa ottimo per frittelle o al forno."
  ],
  adattare: [
    "**Dosi:** circa 80 g di riso a persona e quattro volte il suo peso in brodo; tieni sempre un po' di brodo in più.",
    "**Altre verdure:** le zucchine vanno rosolate a parte a fuoco alto e unite alla fine, altrimenti si sfaldano. Gli asparagi seguono lo stesso schema dei piselli: crema dai gambi, punte intere.",
    "**Proporzioni dei piselli:** tutti interi per un risotto più rustico, vicino ai risi e bisi veneti; tutti frullati per uno cremosissimo ma senza niente da masticare.",
    "**Tostatura separata:** alcuni cuochi tostano il riso a secco in un tegame a parte e preparano la cipolla separatamente, unendo tutto con il brodo. Il risultato è più delicato; in casa il metodo nello stesso tegame è quello classico.",
    "**Senza menta:** basilico o erba cipollina."
  ]
},
{
  id: "noodles-saltati",
  titolo: "Noodles saltati con zucchine e piselli, salsa di soia e sesamo",
  categoria: "primi", cucina: "cinese", dieta: "vegetariano", possibileVegano: true, noteVegano: "Senza uova, e con zucchero invece del miele.",
  tecnica: "Saltare a fuoco altissimo e preparare una salsa bilanciata",
  tecniche: ["saltare", "mise-en-place", "equilibrio-dei-sapori", "tostare"],
  tempi: { prep: "15 min", cottura: "15 min, noodles compresi", totale: "circa 30 min" },
  porzioni: { n: 4, nome: ["persona", "persone"] },
  principio: "In un saltato ogni ingrediente cuoce pochi minuti a fuoco altissimo. Tutto deve essere pronto prima di accendere il fuoco, e la salsa deve già essere bilanciata.",
  gruppi: [
    { titolo: "Ingredienti", voci: [
      { q: 320, u: "g", n: "noodles di grano (udon o ramen secchi; in alternativa spaghetti)", i: "noodles" },
      { q: 2, n: ["zucchina (circa 200 g)", "zucchine (circa 200 g l'una)"], i: "zucchine" },
      { q: 200, u: "g", n: "piselli surgelati", i: "piselli" },
      { q: 4, n: ["cipollotto", "cipollotti"], i: "cipolle" },
      { q: 2, n: ["spicchio d'aglio", "spicchi d'aglio"], i: "aglio" },
      { q: 1, u: "cucchiaio", n: "zenzero fresco grattugiato (facoltativo)", i: "zenzero" },
      { q: 2, u: "cucchiaio", n: "olio di semi", i: "olio-semi" },
      { q: 2, n: ["uovo (facoltativo)", "uova (facoltative)"] },
      { q: 2, u: "cucchiaio", n: "semi di sesamo", i: "frutta-secca-semi" },
      { n: "peperoncino in fiocchi (facoltativo)", i: "peperoncino" }
    ]},
    { titolo: "Per la salsa", voci: [
      { q: 4, u: "cucchiaio", n: "salsa di soia", i: "salsa-soia" },
      { q: 1, u: "cucchiaio", n: "aceto di riso (o 2 cucchiaini di aceto di vino bianco con un pizzico di zucchero)", i: "aceti" },
      { q: 1, u: "cucchiaio", n: "zucchero o miele" },
      { q: 1, u: "cucchiaio", n: "olio di sesamo tostato", i: "olio-sesamo" },
      { q: 1, u: "cucchiaino", n: "amido di mais sciolto in 3 cucchiai d'acqua", i: "amido-mais" }
    ]}
  ],
  passi: [
    "**{t:mise-en-place|Prepara tutto prima di accendere il fuoco}.** Il saltato dura 5 minuti e non lascia il tempo di tagliare.",
    "**Mescola la salsa e assaggiala.** Ogni ingrediente ha un compito: la soia dà sale e umami, lo zucchero arrotonda, l'aceto alleggerisce, l'olio di sesamo profuma. Deve sapere prima di salato e poi, in fondo, di dolce e acido. L'olio di sesamo va solo nella salsa perché il suo aroma si perde con la cottura lunga.",
    "**Taglia le zucchine a bastoncini di 5 cm.** Taglia la parte bianca dei cipollotti a rondelle e tieni da parte quella verde per la fine.",
    "**Cuoci i noodles 1 minuto meno del tempo indicato e sciacquali sotto l'acqua fredda.** L'acqua fredda ferma la cottura e toglie l'amido in superficie, così non si incollano. Condiscili con un filo d'olio.",
    "**{t:tostare|Tosta il sesamo} in padella asciutta per 2 minuti**, finché profuma.",
    "**Scalda la padella o il wok al massimo, finché l'olio quasi fuma.** Metti le zucchine in un solo strato e lasciale ferme per 1–2 minuti, poi saltale per altri 2. Il fuoco altissimo e la padella non affollata le fanno {t:calore-secco|rosolare invece di stufare}. Toglile.",
    "**Se usi le uova,** strapazzale velocemente nella stessa padella e toglile.",
    "**Aggiungi un filo d'olio, il bianco dei cipollotti, l'aglio e lo zenzero per 30 secondi**, finché profumano senza scurirsi.",
    "**Aggiungi i piselli nella stessa padella e saltali a fuoco alto per circa 2 minuti,** finché sono verde brillante e caldi. Non buttarli direttamente dal freezer: mentre prepari il resto mettili in un colino sotto l'acqua tiepida per un minuto e asciugali. Congelati abbasserebbero di colpo la temperatura della padella e rilascerebbero acqua, e tutto {t:calore-secco|cuocerebbe a vapore} invece di saltare. *Alternativa:* buttali nella pentola dei noodles negli ultimi 30 secondi, scolali e sciacquali insieme ai noodles, e uniscili in padella con loro.",
    "**Unisci noodles, zucchine, uova e la salsa rimescolata.** Salta per 1–2 minuti: l'{i:amido-mais|amido di mais} addensa la salsa, che diventa lucida e avvolge i noodles.",
    "**Finisci con il verde dei cipollotti, il sesamo e il peperoncino.**"
  ],
  varianti: {"vegano": {"voci": {"0.7": null, "1.2": {"q": 1, "u": "cucchiaio", "n": "zucchero"}}, "passi": {"6": null, "9": "**Unisci noodles, zucchine e la salsa rimescolata.** Salta per 1–2 minuti: l'{i:amido-mais|amido di mais} addensa la salsa, che diventa lucida e avvolge i noodles."}, "differenze": ["Senza uova il piatto è più leggero. Per più proteine aggiungi 200 g di tofu a cubetti, rosolato per primo e tolto come le zucchine.", "Nella salsa usa lo zucchero, non il miele."]}},
  rimedi: [
    "**Noodles incollati.** Passali un attimo sotto l'acqua calda, separali con le mani e condiscili con un filo d'olio. **Per evitarlo:** sciacquali e ungili subito dopo la cottura.",
    "**Salsa troppo densa.** Un goccio d'acqua in padella. **Troppo liquida:** ancora 30 secondi sul fuoco, l'amido addensa col calore.",
    "**Troppo salato.** Più verdure, un uovo in più, qualche goccia di aceto."
  ],
  adattare: [
    "**La salsa è una base per qualsiasi saltato:** 4 parti di soia, 1 di aceto, 1 di zucchero e 1 di olio di sesamo.",
    "**Altre verdure:** broccoli, peperoni, funghi o cavolo. Quelle più dure vanno in padella per prime.",
    "**Più proteine:** tofu, pollo o manzo a strisce, rosolati per primi e tolti come le zucchine.",
    "**Riso saltato:** usa riso cotto il giorno prima e tenuto in frigo. È più asciutto e si salta senza incollarsi.",
    "**Senza zenzero:** un po' più di aglio e di bianco del cipollotto, un pizzico di peperoncino o scorza di lime alla fine."
  ]
},
{
  id: "orzo-alla-greca",
  titolo: "Orzo cremoso alla greca con zucchine, feta, aneto e limone",
  categoria: "primi", cucina: "greca", dieta: "vegetariano",
  tecnica: "Pasta risottata, cioè cotta nel brodo che assorbe · nuovo sapore: aneto e feta",
  tecniche: ["pasta-risottata", "calore-secco", "tempo-del-sale", "spezie-nel-grasso"],
  tempi: { prep: "10 min", cottura: "25 min", totale: "circa 35 min" },
  porzioni: { n: 4, nome: ["persona", "persone"] },
  principio: "Cuocere la pasta direttamente nel brodo trattiene tutto l'amido in pentola, che diventa una crema senza aggiungere panna. “Orzo” in Grecia è la pasta a forma di chicco che da noi si chiama risoni.",
  gruppi: [{ titolo: "Ingredienti", voci: [
    { q: 320, u: "g", n: "risoni", i: "pasta" },
    { q: 3, n: ["zucchina (circa 200 g)", "zucchine (circa 200 g l'una)"], i: "zucchine" },
    { q: 2, n: ["scalogno", "scalogni"], i: "cipolle" },
    { q: 2, n: ["spicchio d'aglio", "spicchi d'aglio"], i: "aglio" },
    { q: 1, u: "l", n: "brodo vegetale caldo" },
    { q: 3, u: "cucchiaio", n: "olio extravergine", i: "olio-evo" },
    { q: 1, u: "cucchiaino", n: "origano secco", i: "erbe-fresche" },
    { q: 150, u: "g", n: "feta", i: "feta" },
    { q: 1, n: ["limone non trattato", "limoni non trattati"], i: "agrumi" },
    { q: 2, u: "cucchiaio", n: "aneto fresco tritato (o 1 cucchiaino secco)", i: "aneto" },
    { q: 40, u: "g", n: "olive Kalamata (facoltative)" }
  ]}],
  passi: [
    "**Taglia le zucchine a cubetti di 1 cm e rosolale in una padella larga e molto calda con 1 cucchiaio di olio, per 6–7 minuti.** {t:tempo-del-sale|Sala solo alla fine}, quando sono dorate, poi toglile: torneranno nel piatto all'ultimo e resteranno sode.",
    "**Nella stessa padella soffriggi scalogni e aglio tritati per 3 minuti, poi aggiungi l'origano per 30 secondi.** Le erbe secche, come le spezie, {t:spezie-nel-grasso|si attivano nel grasso}.",
    "**Tosta i risoni per 2 minuti, mescolando.** Come per il risotto, prendono un sapore di nocciola e rilasciano l'amido più lentamente.",
    "**Aggiungi tre quarti del brodo e cuoci per 10–12 minuti, mescolando spesso.** Aggiungi il resto del brodo se serve. Sono pronti quando sono al dente e immersi in una crema morbida.",
    "**A fuoco spento unisci metà della feta sbriciolata, le zucchine, la scorza e il succo del limone e l'aneto.** La feta in parte si scioglie e rende la crema sapida e leggermente acida. Assaggia prima di salare: la feta è già molto salata.",
    "**Servi con il resto della feta, le olive, altro aneto e un filo d'olio a crudo.**"
  ],
  rimedi: [
    "**Troppo asciutto.** Brodo caldo e mescola.",
    "**Troppo salato.** Limone e un filo d'olio. **Per evitarlo:** sala solo dopo aver aggiunto la feta.",
    "**Attacca sul fondo.** Mescola più spesso, soprattutto verso la fine."
  ],
  adattare: [
    "**L'{i:aneto|aneto}** sa di anice e di fresco. Se non piace, sostituiscilo con menta o basilico.",
    "**Più sostanzioso:** aggiungi un barattolo di ceci insieme al brodo.",
    "**La {t:pasta-risottata|pasta risottata}** funziona con qualsiasi pasta corta: è la stessa tecnica della pasta e patate o della pasta e ceci."
  ]
},

/* ============================ SECONDI ============================ */
{
  id: "torta-salata-porri",
  titolo: "Torta salata ai porri stufati e taleggio",
  categoria: "secondi", cucina: "italiana", dieta: "vegetariano",
  tecnica: "Stufatura lenta e cottura in bianco della pasta",
  tecniche: ["stufare", "tempo-del-sale", "cottura-in-bianco"],
  tempi: { prep: "15 min", cottura: "circa 1 ora (porri 25 min, guscio 12 min, forno 35 min)", riposo: "10 min", totale: "circa 1 ora e 20 min (il guscio cuoce mentre stufano i porri)" },
  porzioni: { n: 4, nome: ["persona", "persone"] },
  abbinamenti: ["insalata-radicchio-arance"],
  gruppi: [{ titolo: "Ingredienti", voci: [
    { q: 1, n: ["rotolo di pasta brisée", "rotoli di pasta brisée"], i: "pasta-brisee" },
    { q: 3, n: ["porro medio (circa 230 g)", "porri medi (circa 230 g l'uno)"], i: "porri" },
    { q: 30, u: "g", n: "burro", i: "burro" },
    { q: 0.75, u: "cucchiaino", n: "sale", i: "sale" },
    { q: 1, u: "cucchiaino", n: "foglioline di timo fresco", i: "erbe-fresche" },
    { q: 3, n: ["uovo", "uova"] },
    { q: 200, u: "ml", n: "panna fresca", i: "panna" },
    { q: 40, u: "g", n: "parmigiano grattugiato", i: "formaggi" },
    { q: 120, u: "g", n: "taleggio a cubetti", i: "formaggi" },
    { q: 1, u: "pizzico", n: "noce moscata" }
  ]}],
  passi: [
    "Taglia la parte bianca e verde chiaro dei porri a rondelle di mezzo centimetro e lavale in una ciotola d'acqua: la terra si nasconde tra gli strati.",
    "Sciogli il burro in padella e aggiungi porri, sale e timo. Copri e {t:stufare|stufa} a fuoco basso per 20 minuti, mescolando ogni tanto. {t:tempo-del-sale|Il sale messo subito} fa uscire l'acqua: i porri devono diventare morbidi e dolci senza prendere colore.",
    "Togli il coperchio e lascia evaporare il liquido per 5 minuti, poi fai intiepidire. I porri ancora umidi renderebbero il fondo molle.",
    "Scalda il forno a 190 °C statico. Fodera uno stampo da 24 cm con la brisée, bucherella il fondo, coprilo con carta forno e legumi secchi come peso e cuoci 12 minuti: è la {t:cottura-in-bianco|cottura in bianco}. Poi togli carta e legumi.",
    "Sbatti uova, panna, parmigiano, noce moscata e pepe. Distribuisci nel guscio porri e taleggio e versa sopra il composto.",
    "Abbassa a 180 °C e cuoci per 30–35 minuti, finché il centro è rappreso e la superficie dorata.",
    "Lascia riposare 10 minuti prima di tagliare, così le fette restano compatte."
  ],
  rimedi: [
    "**Fondo molle.** Rimettila in forno sul ripiano più basso per 5–10 minuti. **Per evitarlo:** cottura in bianco e porri ben asciutti.",
    "**Superficie troppo scura prima che il centro sia rappreso.** Coprila con un foglio di alluminio.",
    "**Bordi della pasta crollati nella cottura in bianco.** Va bene lo stesso. **Per evitarlo:** pasta fredda, ben aderente ai bordi, che sporga un po'."
  ],
  adattare: [
    "I porri si possono stufare il giorno prima.",
    "Il taleggio si può sostituire con gruviera o fontina.",
    "Si serve bene con l'{r:insalata-radicchio-arance|insalata di radicchio, arance e noci}, che con il suo amaro e acido bilancia la torta."
  ]
},
{
  id: "medaglioni-ceci-patate",
  titolo: "Medaglioni di ceci e patate",
  categoria: "secondi", cucina: "italiana", dieta: "vegetariano", possibileVegano: true, noteVegano: "Sostituisci l'uovo con un “uovo di lino”: 1 cucchiaio di semi di lino macinati e 3 cucchiai d'acqua, lasciati riposare 10 minuti finché diventano un gel; togli il parmigiano (aggiusta di sale). Il lino funziona perché qui l'uovo serve solo a legare.",
  tecnica: "Dare struttura a un impasto vegetale",
  tecniche: ["impasti-di-legumi", "spezie-nel-grasso", "calore-secco"],
  tempi: { prep: "30 min", riposo: "30 min in frigo", cottura: "35 min (patate 25 min, medaglioni 8 min)", totale: "circa 1 ora e 15 min" },
  porzioni: { n: 8, nome: ["medaglione", "medaglioni"] },
  abbinamenti: ["cavolfiore-arrosto", "salsa-yogurt-limone"],
  gruppi: [{ titolo: "Ingredienti", voci: [
    { q: 480, u: "g", n: "ceci cotti sgocciolati (un barattolo ne dà circa 240 g)", i: "ceci" },
    { q: 400, u: "g", n: "patate farinose", i: "patate" },
    { q: 2, n: ["cipollotto", "cipollotti"], i: "cipolle" },
    { q: 1, n: ["spicchio d'aglio", "spicchi d'aglio"], i: "aglio" },
    { q: 1, u: "cucchiaino", n: "cumino in polvere", i: "cumino" },
    { q: 1, u: "cucchiaino", n: "paprika (affumicata o dolce)", i: "paprika" },
    { q: 0.5, u: "cucchiaino", n: "coriandolo in polvere", i: "coriandolo" },
    { q: 3, u: "cucchiaio", n: "prezzemolo tritato", i: "erbe-fresche" },
    { q: 1, n: ["scorza di limone", "scorze di limone"], i: "agrumi" },
    { q: 40, u: "g", n: "parmigiano grattugiato", i: "formaggi" },
    { q: 1, n: ["uovo", "uova"] },
    { q: 60, u: "g", n: "pangrattato per l'impasto", i: "pangrattato" },
    { q: 40, u: "g", n: "pangrattato per impanare", i: "pangrattato" },
    { q: 1, u: "cucchiaino", n: "sale", i: "sale" },
    { n: "olio per cuocere", i: "olio-semi" },
    { n: "panini morbidi (facoltativi)" }
  ]}],
  passi: [
    "Lessa le patate con la buccia finché sono tenere (circa 25 minuti), poi pelale e schiacciale. Il loro amido terrà insieme l'impasto.",
    "Scola i ceci e asciugali bene con un canovaccio: meno acqua significa medaglioni che non si sfaldano. Schiacciali con una forchetta, lasciando qualche pezzo intero.",
    "Trita i cipollotti e appassiscili in padella con un filo d'olio per 3 minuti. Aggiungi cumino, paprika e coriandolo e mescola per 30 secondi: le spezie {t:spezie-nel-grasso|si attivano nel grasso}.",
    "Mescola patate, ceci, cipollotti speziati, aglio grattugiato, prezzemolo, scorza di limone, parmigiano, uovo, il pangrattato per l'impasto e sale. Se l'impasto è troppo morbido, aggiungi altro pangrattato.",
    "Forma 8 medaglioni alti circa 1,5 cm, passali nel pangrattato rimasto e mettili in frigo per 30 minuti, così si rassodano. Intanto puoi preparare il {r:cavolfiore-arrosto|cavolfiore arrosto} e la {r:salsa-yogurt-limone|salsa allo yogurt}.",
    "Cuoci i medaglioni in padella antiaderente con 3 cucchiai di olio a fuoco medio, 4 minuti per lato. Non spostarli finché non si è formata la crosta.",
    "Servi con il cavolfiore, la salsa, la scorza di limone e le erbe tritate."
  ],
  varianti: {"vegano": {"voci": {"0.9": null, "0.10": {"n": "“uovo di lino”: 1 cucchiaio di semi di lino macinati e 3 cucchiai d'acqua, lasciati riposare 10 minuti"}}, "passi": {"3": "Mescola patate, ceci, cipollotti speziati, aglio grattugiato, prezzemolo, scorza di limone, l'uovo di lino, il pangrattato per l'impasto e sale. Senza parmigiano assaggia e aggiusta di sale. Se l'impasto è troppo morbido, aggiungi altro pangrattato."}, "differenze": ["Qui l'uovo serve solo a legare: il gel dei semi di lino fa lo stesso lavoro, insieme all'amido delle patate.", "Senza parmigiano i medaglioni sono un po' meno sapidi: aggiusta di sale e non risparmiare limone ed erbe."]}},
  rimedi: [
    "**Si sfaldano in padella.** Rimetti l'impasto in frigo, aggiungi un cucchiaio di pangrattato e cuoci un medaglione di prova. **Per evitarlo:** ceci asciutti, riposo in frigo, non spostarli finché non c'è la crosta.",
    "**Bruciati fuori e freddi dentro.** Abbassa il fuoco e finiscili in forno a 180 °C per 10 minuti."
  ],
  adattare: [
    "I medaglioni crudi si possono congelare dopo averli formati.",
    "Stesso impasto, altre forme: polpette piccole in padella, oppure al forno a 200 °C per 20 minuti, girandole a metà."
  ]
},
{
  id: "curry-zucca-ceci",
  titolo: "Curry di zucca e ceci al latte di cocco",
  categoria: "secondi", cucina: "indiana", glutine: "possibile", noteGlutine: "Spezie e garam masala con la dicitura “senza glutine”; controlla in etichetta ceci in barattolo e latte di cocco.", dieta: "vegano",
  tecnica: "Spezie a strati e brasatura in liquido",
  tecniche: ["spezie-nel-grasso", "brasare", "soffritto", "acido-alla-fine"],
  tempi: { prep: "15 min", cottura: "40 min", totale: "circa 1 ora (il riso cuoce in parallelo)" },
  porzioni: { n: 4, nome: ["persona", "persone"] },
  abbinamenti: ["riso-basmati"],
  gruppi: [{ titolo: "Ingredienti", voci: [
    { q: 700, u: "g", n: "zucca delica pulita (una zucca intera da 1 kg ne dà circa 700 g)", i: "zucca" },
    { q: 480, u: "g", n: "ceci cotti sgocciolati (un barattolo ne dà circa 240 g)", i: "ceci" },
    { q: 1, n: ["cipolla dorata", "cipolle dorate"], i: "cipolle" },
    { q: 3, n: ["spicchio d'aglio", "spicchi d'aglio"], i: "aglio" },
    { q: 1, u: "cucchiaio", n: "zenzero fresco grattugiato", i: "zenzero" },
    { q: 3, u: "cucchiaio", n: "olio di semi", i: "olio-semi" },
    { q: 1, u: "cucchiaino", n: "semi di cumino", i: "cumino" },
    { q: 1, u: "cucchiaino", n: "semi di senape", i: "semi-senape" },
    { q: 1, u: "cucchiaino", n: "curcuma", i: "curcuma" },
    { q: 2, u: "cucchiaino", n: "coriandolo in polvere", i: "coriandolo" },
    { q: 0.5, u: "cucchiaino", n: "peperoncino in polvere", i: "peperoncino" },
    { q: 200, u: "g", n: "polpa di pomodoro", i: "pomodoro" },
    { q: 400, u: "ml", n: "latte di cocco" },
    { q: 1, u: "cucchiaino", n: "sale", i: "sale" },
    { q: 1.5, u: "cucchiaino", n: "garam masala", i: "garam-masala" },
    { q: 100, u: "g", n: "spinaci freschi" },
    { q: 1, n: ["lime", "lime"], i: "agrumi" },
    { n: "coriandolo fresco (facoltativo)", i: "coriandolo" }
  ]}],
  passi: [
    "Prepara il {r:riso-basmati|riso basmati}.",
    "**Semi interi.** Scalda l'olio e aggiungi i semi di cumino e di senape. Quando la senape scoppietta (30–40 secondi) passa subito al passaggio successivo.",
    "**Cipolla.** Aggiungi la cipolla tritata con un pizzico di sale e cuocila a fuoco medio finché è dorata (circa 9 minuti). Questa doratura è la base del sapore del curry, quindi non avere fretta.",
    "**Aromi e polveri.** Aggiungi aglio tritato e zenzero e cuoci per 1 minuto. Poi unisci curcuma, coriandolo e peperoncino e mescola per 30 secondi: le spezie in polvere bruciano in fretta, quindi se attaccano aggiungi un goccio d'acqua.",
    "**Pomodoro.** Versa la polpa e cuoci per 5 minuti, finché si addensa e l'olio comincia a separarsi ai bordi: è il segnale che la base è pronta.",
    "**{t:brasare|Brasa}.** Aggiungi la zucca a cubi di 2 cm, i ceci, il latte di cocco, 100 ml d'acqua e il sale. Copri e cuoci a fuoco dolce per 20 minuti, finché la zucca è tenera ma ancora intera.",
    "**Aromi finali.** Spegni il fuoco e aggiungi garam masala e spinaci, mescolando finché appassiscono. Il garam masala va messo alla fine perché i suoi profumi più delicati si perdono con la cottura lunga.",
    "**Assaggia e servi.** Aggiungi il succo di lime e {t:equilibrio-dei-sapori|correggi di sale o di lime} finché i sapori ti sembrano equilibrati. Servi sul riso con il coriandolo fresco."
  ],
  varianti: {"senzaGlutine": {"voci": {"0.1": {"q": 480, "u": "g", "n": "ceci cotti sgocciolati (controlla l'etichetta)", "i": "ceci"}, "0.8": {"q": 1, "u": "cucchiaino", "n": "curcuma (con dicitura “senza glutine”)", "i": "curcuma"}, "0.9": {"q": 2, "u": "cucchiaino", "n": "coriandolo in polvere (con dicitura “senza glutine”)", "i": "coriandolo"}, "0.10": {"q": 0.5, "u": "cucchiaino", "n": "peperoncino in polvere (con dicitura “senza glutine”)", "i": "peperoncino"}, "0.12": {"q": 400, "u": "ml", "n": "latte di cocco (controlla l'etichetta)"}, "0.14": {"q": 1.5, "u": "cucchiaino", "n": "garam masala (con dicitura “senza glutine”)", "i": "garam-masala"}}, "differenze": ["Le spezie in polvere e le miscele come il garam masala sono tra i prodotti più a rischio di contaminazione: scegli quelle con la dicitura. Il riso è naturalmente senza glutine."]}},
  rimedi: [
    "**Troppo piccante.** Più latte di cocco, uno yogurt a parte, riso in più. **Per evitarlo:** metà peperoncino; puoi sempre aggiungerne.",
    "**Spezie bruciate (odore acre).** Non si recupera: l'amaro passa a tutto il piatto, ricomincia dalla base. **Per evitarlo:** polveri a fuoco medio-basso per 30 secondi, con un goccio d'acqua se attaccano.",
    "**Troppo liquido.** Fallo sobbollire scoperto, oppure schiaccia qualche pezzo di zucca e ceci per addensare.",
    "**Puntini d'olio in superficie.** Il latte di cocco bollito forte si separa un po': è normale, mescola e tieni il fuoco dolce."
  ],
  adattare: [
    "Per un curry poco piccante, dimezza o togli il peperoncino: le altre spezie bastano a dare profumo.",
    "Il giorno dopo è ancora più buono.",
    "Al posto della zucca (che a casa non fa impazzire) vanno bene cavolfiore, patate dolci o melanzane; il cumino si può ridurre a metà."
  ]
},
{
  id: "tacos-ceci",
  titolo: "Tacos di ceci croccanti con cipolla in salamoia e crema al lime",
  categoria: "secondi", cucina: "messicana", glutine: "possibile", noteGlutine: "Tortillas 100% mais certificate senza glutine (molte contengono anche frumento); spezie con la dicitura “senza glutine”.", dieta: "vegetariano", possibileVegano: true, noteVegano: "Senza feta, e con la salsa tahina (o uno yogurt vegetale) al posto della crema allo yogurt.",
  tecnica: "Salamoia veloce e ceci croccanti in padella · nuovo sapore: cucina messicana",
  tecniche: ["salamoia", "calore-secco", "spezie-nel-grasso", "equilibrio-dei-sapori"],
  tempi: { prep: "20 min", riposo: "30 min per la salamoia (nel frattempo cuoci i ceci)", cottura: "15 min", totale: "circa 45 min" },
  porzioni: { n: 4, nome: ["persona (3 tacos)", "persone (3 tacos a testa)"] },
  principio: "Un taco riuscito è fatto di contrasti. Caldo e freddo, croccante e morbido, grasso e acido stanno nello stesso morso.",
  abbinamenti: ["cipolla-in-salamoia"],
  gruppi: [
    { titolo: "Per i ceci", voci: [
      { q: 480, u: "g", n: "ceci cotti sgocciolati (un barattolo ne dà circa 240 g)", i: "ceci" },
      { q: 3, u: "cucchiaio", n: "olio di semi", i: "olio-semi" },
      { q: 1, u: "cucchiaino", n: "paprika dolce", i: "paprika" },
      { q: 0.5, u: "cucchiaino", n: "paprika piccante", i: "paprika" },
      { q: 0.5, u: "cucchiaino", n: "cumino (semi pestati)", i: "cumino" },
      { q: 1, u: "cucchiaino", n: "origano secco", i: "erbe-fresche" },
      { q: 1, n: ["lime", "lime"], i: "agrumi" }
    ]},
    { titolo: "Per servire", voci: [
      { q: 12, n: ["tortilla piccola (di mais o di grano)", "tortillas piccole (di mais o di grano)"], i: "pani-piatti" },
      { n: "cipolla rossa in salamoia (ricetta a parte)" },
      { q: 200, u: "g", n: "yogurt greco", i: "yogurt-greco" },
      { q: 1, n: ["lime", "lime"], i: "agrumi" },
      { q: 0.25, n: ["cavolo cappuccio", "cavoli cappucci"], i: "cavolo-cappuccio" },
      { q: 1, n: ["mazzetto di coriandolo fresco", "mazzetti di coriandolo fresco"], i: "coriandolo" },
      { q: 80, u: "g", n: "feta", i: "feta" },
      { q: 1, n: ["avocado (facoltativo)", "avocado (facoltativi)"] }
    ]}
  ],
  passi: [
    "**Prepara per prima la {r:cipolla-in-salamoia|cipolla in salamoia}**, perché le serve mezz'ora.",
    "**Asciuga i ceci con molta cura e togli le pellicine che si staccano da sole.** L'acqua rimasta li farebbe {t:calore-secco|cuocere a vapore} invece di renderli croccanti.",
    "**Rosolali in padella larga con l'olio, a fuoco medio-alto, per 10–12 minuti, scuotendo ogni tanto.** Mettili in un solo strato e tieni un coperchio appoggiato di traverso, perché scoppiettano. Sono pronti quando sono dorati e suonano secchi muovendo la padella.",
    "**Abbassa il fuoco e aggiungi paprika, cumino e origano per 30 secondi, poi sala.** Le spezie in polvere vanno alla fine: messe con 10 minuti di fuoco brucerebbero e diventerebbero amare. Completa con la scorza del lime.",
    "**Prepara la crema:** yogurt, scorza e succo di un lime, un pizzico di sale.",
    "**Taglia il cavolo a striscioline sottilissime**, il più fini possibile. Se vuoi, 10 minuti prima di servire condiscilo con un pizzico di sale e un po' di succo di lime: si ammorbidisce appena restando croccante, e arriva già condito. Taglia l'avocado a fette.",
    "**Scalda le tortillas in padella asciutta per 30 secondi per lato**, finché compaiono macchie dorate. Tienile avvolte in un canovaccio: il vapore le mantiene morbide.",
    "**Componi i tacos in quest'ordine:** tortilla piegata a U (se quelle di mais si rompono, due sovrapposte); cavolo come base, che protegge la tortilla dai liquidi; circa 2 cucchiai di ceci; avocado; pochi anelli di cipolla ben scolata; crema al lime a filo; feta sbriciolata con le dita (poca, sala già lei); coriandolo e una spruzzata di lime."
  ],
  varianti: {"vegano": {"voci": {"1.2": {"n": "salsa tahina al limone (ricetta a parte) o 200 g di yogurt vegetale denso", "i": "tahina"}, "1.6": null}, "passi": {"4": "**Prepara la crema:** usa la {r:salsa-tahina-limone|salsa tahina} con un po' di scorza di lime, oppure yogurt vegetale denso con scorza e succo di un lime e un pizzico di sale.", "7": "**Componi i tacos in quest'ordine:** tortilla piegata a U (se quelle di mais si rompono, due sovrapposte); cavolo come base, che protegge la tortilla dai liquidi; circa 2 cucchiai di ceci; avocado; pochi anelli di cipolla ben scolata; crema a filo; coriandolo e una spruzzata di lime."}, "differenze": ["Senza feta manca un elemento salato e cremoso: l'avocado e una presa di sale in più sui ceci compensano.", "La tahina dà una crema più ricca e tostata, lo yogurt vegetale una più fresca e acidula, più vicina all'originale."]}, "senzaGlutine": {"voci": {"1.0": {"q": 12, "n": ["tortilla 100% mais certificata senza glutine", "tortillas 100% mais certificate senza glutine"], "i": "pani-piatti"}, "0.2": {"q": 1, "u": "cucchiaino", "n": "paprika dolce (con dicitura “senza glutine”)", "i": "paprika"}, "0.3": {"q": 0.5, "u": "cucchiaino", "n": "paprika piccante (con dicitura “senza glutine”)", "i": "paprika"}}, "differenze": ["Molte tortillas, anche “di mais”, contengono farina di frumento: servono quelle 100% mais certificate. Le spezie in polvere vanno scelte con la dicitura."]}},
  rimedi: [
    "**Ceci non croccanti.** Erano umidi o troppi in padella: alza il fuoco, dividili in due padelle, cuocili qualche minuto in più. **Ammorbiditi dopo:** ripassali 2 minuti in padella calda prima di servire.",
    "**Tortillas che si spezzano.** Erano fredde o secche: scaldale bene e tienile nel canovaccio; quelle di mais usale in due sovrapposte."
  ],
  adattare: [
    "**Non riempirli troppo:** un taco si mangia con le mani in tre o quattro morsi; se è troppo pieno si apre.",
    "**In famiglia:** tortillas calde in un canovaccio e ingredienti in ciotole separate, così ognuno compone i suoi tacos ed evita quello che non ama.",
    "**Altri ripieni:** funghi saltati, {r:cavolfiore-arrosto|cavolfiore arrosto}, oppure carne: il resto del taco non cambia.",
    "**Il {i:coriandolo|coriandolo fresco}** divide: per motivi genetici ad alcune persone sa di sapone. Se a casa non piace, usa prezzemolo con un po' di menta."
  ]
},
{
  id: "falafel-ceci-piselli",
  titolo: "Falafel di ceci e piselli con insalata al sumac",
  categoria: "secondi", cucina: "mediorientale", glutine: "possibile", noteGlutine: "Spezie e farina di ceci con la dicitura “senza glutine”; pita senza glutine, oppure falafel serviti nel piatto con l'insalata.", dieta: "vegano",
  tecnica: "Frittura e impasti con legumi crudi · nuovo sapore: cucina mediorientale",
  tecniche: ["frittura", "impasti-di-legumi", "acido-alla-fine"],
  tempi: { ammollo: "12–24 ore, dalla sera prima", prep: "25 min", riposo: "30–60 min in frigo", cottura: "20 min di frittura", totale: "il giorno stesso circa 1 ora e 15 min" },
  porzioni: { n: 4, nome: ["persona (circa 6 falafel)", "persone (circa 6 falafel a testa)"] },
  principio: "I falafel si fanno con ceci secchi ammollati, mai cotti. L'amido crudo dei ceci, scaldato nell'olio, gelatinizza e tiene insieme la polpetta. I ceci cotti hanno l'amido già gelatinizzato e molta acqua: l'impasto si sfalda e assorbe olio.",
  abbinamenti: ["salsa-tahina-limone"],
  gruppi: [
    { titolo: "Per i falafel", voci: [
      { q: 250, u: "g", n: "ceci secchi (non in barattolo)", i: "ceci" },
      { q: 150, u: "g", n: "piselli surgelati, scongelati e asciugati", i: "piselli" },
      { q: 0.5, n: ["cipolla", "cipolle"], i: "cipolle" },
      { q: 2, n: ["spicchio d'aglio", "spicchi d'aglio"], i: "aglio" },
      { q: 30, u: "g", n: "prezzemolo (un mazzo è circa 30 g)", i: "erbe-fresche" },
      { q: 20, u: "g", n: "coriandolo fresco (o menta)", i: "coriandolo" },
      { q: 0.5, u: "cucchiaino", n: "cumino (semi pestati)", i: "cumino" },
      { q: 1, u: "cucchiaino", n: "coriandolo in polvere", i: "coriandolo" },
      { q: 1, u: "cucchiaino", n: "sale", i: "sale" },
      { q: 0.5, u: "cucchiaino", n: "bicarbonato", i: "lievitanti" },
      { q: 2, u: "cucchiaio", n: "farina di ceci (solo se serve)", i: "ceci" },
      { q: 1, u: "l", n: "olio di semi di arachide per friggere (o di girasole, da usare una sola volta)", i: "olio-semi" }
    ]},
    { titolo: "Per servire", voci: [
      { n: "salsa tahina al limone (ricetta a parte)" },
      { q: 4, n: ["pane pita", "pane pita"], i: "pani-piatti" },
      { q: 1, n: ["cetriolo", "cetrioli"] },
      { q: 0.25, n: ["cavolo cappuccio", "cavoli cappucci"], i: "cavolo-cappuccio" },
      { q: 0.5, n: ["cipolla rossa", "cipolle rosse"], i: "cipolle" },
      { q: 1, u: "cucchiaino", n: "sumac", i: "sumac" },
      { q: 1, n: ["limone", "limoni"], i: "agrumi" },
      { n: "olio extravergine", i: "olio-evo" }
    ]}
  ],
  passi: [
    "**Metti i ceci in ammollo in abbondante acqua fredda per 12–24 ore.** Raddoppiano di volume. Il giorno dopo scolali e asciugali bene.",
    "**Trita nel mixer a brevi impulsi ceci, piselli, cipolla, aglio, erbe, spezie e sale.** Ti serve una grana simile alla sabbia bagnata, non una crema: la grana grossa dà un interno arioso e una crosta croccante, la crema dà falafel gommosi. I piselli aggiungono dolcezza e colore.",
    "**Fai riposare l'impasto in frigo per 30–60 minuti.** L'amido assorbe l'umidità e l'impasto si compatta.",
    "**Aggiungi il bicarbonato e fai la prova.** Il {i:lievitanti|bicarbonato} col calore libera bollicine di gas che rendono l'interno soffice. Stringi una pallina in mano: se tiene, va bene; se si sbriciola, aggiungi un po' di farina di ceci.",
    "**Forma polpette di 3–4 cm e schiacciale leggermente.** Più sono piatte, più cuociono in modo uniforme.",
    "**Scalda l'olio a 175–180 °C in una pentola alta, con almeno 5 cm di olio.** Senza termometro: un pezzetto d'impasto deve fare subito bollicine vivaci e risalire in 2–3 secondi. Sotto i 160 °C i falafel assorbono olio e diventano unti; sopra i 190 °C bruciano fuori e restano crudi dentro. Vedi {t:frittura|frittura}.",
    "**Friggine pochi alla volta per 3–4 minuti, finché sono marrone scuro.** Ogni polpetta fredda abbassa la temperatura dell'olio, quindi una pentola troppo piena li fa cuocere male.",
    "**Scolali su una griglia o su carta e salali subito,** mentre l'olio in superficie fa ancora aderire il sale.",
    "**Prepara l'insalata:** cetriolo, cavolo e cipolla a fettine sottili, con limone, olio, sale e {i:sumac|sumac}. Il sumac dà acidità senza aggiungere liquido.",
    "**Servi nella pita con l'insalata e la {r:salsa-tahina-limone|salsa tahina}.**"
  ],
  varianti: {"senzaGlutine": {"voci": {"0.6": {"q": 0.5, "u": "cucchiaino", "n": "cumino in semi da pestare (con dicitura “senza glutine”)", "i": "cumino"}, "0.7": {"q": 1, "u": "cucchiaino", "n": "coriandolo in polvere (con dicitura “senza glutine”)", "i": "coriandolo"}, "0.10": {"q": 2, "u": "cucchiaio", "n": "farina di ceci senza glutine (solo se serve)", "i": "ceci"}, "1.1": {"q": 4, "n": ["pane pita senza glutine (o niente pane)", "pane pita senza glutine (o niente pane)"], "i": "pani-piatti"}}, "passi": {"9": "**Servi con l'insalata e la {r:salsa-tahina-limone|salsa tahina}**, nel piatto oppure nella pita senza glutine. Se friggi altro, usa olio pulito: l'olio usato per cibi impanati o infarinati è contaminato."}, "differenze": ["I falafel sono naturalmente senza glutine; attenzione alle spezie, alla farina di ceci e al pane. E all'olio: deve essere nuovo o usato solo per cibi senza glutine."]}},
  rimedi: [
    "**Si sfaldano nell'olio.** Impasto troppo umido o olio non abbastanza caldo: aggiungi un cucchiaio di farina di ceci, rimetti in frigo 15 minuti e controlla la temperatura. Fai sempre una polpetta di prova.",
    "**Unti.** Olio troppo freddo o troppi pezzi insieme: friggine meno alla volta e aspetta che l'olio torni in temperatura.",
    "**Scuri fuori e crudi dentro.** Olio troppo caldo o falafel troppo grossi: abbassa il fuoco, falli più piccoli e schiacciati, finiscili in forno a 180 °C per 5–8 minuti."
  ],
  adattare: [
    "**Al forno:** spennellali d'olio e cuocili a 200 °C ventilato per 20–25 minuti, girandoli a metà. Vengono meno croccanti ma meno unti; vale anche per la friggitrice ad aria.",
    "**Erbe:** se il coriandolo non piace, usa solo prezzemolo o prezzemolo e menta.",
    "**Con i ceci in barattolo** i falafel non vengono: fai invece polpette in padella come i {r:medaglioni-ceci-patate|medaglioni di ceci}. Asciuga benissimo i ceci, aggiungi 3–4 cucchiai di farina di ceci o pangrattato e cuocile con poco olio invece di friggerle."
  ]
},
{
  id: "tofu-glassato-miso",
  titolo: "Tofu croccante glassato al miso con zucchine",
  categoria: "secondi", cucina: "giapponese", glutine: "possibile", noteGlutine: "Miso di soia o di riso certificato (alcuni miso contengono orzo); tamari al posto della salsa di soia; mirin controllato in etichetta.", dieta: "vegano", noteVegano: "Nella glassa scegli lo zucchero invece del miele.",
  tecnica: "Pressare, infarinare e glassare · nuovo sapore: miso, l'umami fermentato giapponese",
  tecniche: ["tofu", "glassare", "saltare", "calore-secco"],
  tempi: { prep: "10 min", riposo: "20–30 min di pressatura del tofu (nel frattempo prepari riso e glassa)", cottura: "20 min", totale: "circa 50 min" },
  porzioni: { n: 4, nome: ["persona", "persone"] },
  principio: "Il tofu ha poco sapore e molta acqua. Togliendo l'acqua diventa capace di rosolare e di assorbire i sapori come una spugna.",
  abbinamenti: ["riso-basmati"],
  gruppi: [
    { titolo: "Per il tofu", voci: [
      { q: 400, u: "g", n: "tofu compatto (extra firm)", i: "tofu" },
      { q: 2, u: "cucchiaio", n: "amido di mais", i: "amido-mais" },
      { q: 3, u: "cucchiaio", n: "olio di semi", i: "olio-semi" }
    ]},
    { titolo: "Per la glassa", voci: [
      { q: 2, u: "cucchiaio", n: "miso bianco", i: "miso" },
      { q: 2, u: "cucchiaio", n: "mirin (oppure 1 cucchiaio di zucchero e 1 di vino bianco)", i: "mirin" },
      { q: 1, u: "cucchiaio", n: "salsa di soia", i: "salsa-soia" },
      { q: 1, u: "cucchiaio", n: "aceto di riso (o 2 cucchiaini di aceto di vino bianco con un pizzico di zucchero)", i: "aceti" },
      { q: 1, u: "cucchiaino", n: "miele o zucchero" },
      { q: 1, u: "cucchiaino", n: "zenzero fresco grattugiato (facoltativo)", i: "zenzero" },
      { q: 3, u: "cucchiaio", n: "acqua" }
    ]},
    { titolo: "Per servire", voci: [
      { n: "riso basmati o jasmine (ricetta a parte)", i: "riso" },
      { q: 2, n: ["zucchina", "zucchine"], i: "zucchine" },
      { q: 1, u: "cucchiaino", n: "olio di sesamo tostato", i: "olio-sesamo" },
      { q: 1, u: "cucchiaio", n: "semi di sesamo", i: "frutta-secca-semi" },
      { q: 1, n: ["cipollotto", "cipollotti"], i: "cipolle" }
    ]}
  ],
  passi: [
    "**{t:tofu|Pressa il tofu} per 20–30 minuti.** Avvolgilo in un canovaccio e appoggiaci sopra una padella con qualche barattolo. Il tofu è per circa l'80% acqua: meno ne contiene, più rosola e assorbe la glassa.",
    "**Prepara il {r:riso-basmati|riso}.**",
    "**Taglia il tofu a cubi di 2 cm, salalo leggermente e rotolalo nell'amido di mais.** L'amido forma una pellicola sottile che in padella diventa crosta croccante e trattiene la glassa.",
    "**Mescola gli ingredienti della glassa finché il miso è sciolto e assaggia.** Il {i:miso|miso} è una pasta di soia fermentata: salata, profonda, con un fondo quasi di formaggio stagionato. Il {i:mirin|mirin} è un vino di riso dolce che la bilancia.",
    "**Rosola il tofu in padella antiaderente con l'olio, a fuoco medio-alto, in un solo strato.** Lascia ogni lato fermo per circa 3 minuti, finché si stacca da solo, poi gira con una pinza. In totale servono 10–12 minuti. Toglilo dalla padella.",
    "**{t:saltare|Salta} le zucchine a mezzelune a fuoco alto per 4 minuti,** poi sala e condisci con l'olio di sesamo. Toglile.",
    "**Abbassa il fuoco e versa la glassa in padella: deve bollire per 30–60 secondi,** finché diventa lucida e densa. Gli zuccheri del mirin caramellano in fretta e poi bruciano, quindi non allontanarti. Vedi {t:glassare|glassare}.",
    "**Rimetti il tofu e mescolalo per 1 minuto,** finché è laccato.",
    "**Servi sul riso con le zucchine, il sesamo e il cipollotto a rondelle.**"
  ],
  varianti: {"senzaGlutine": {"voci": {"1.0": {"q": 2, "u": "cucchiaio", "n": "miso di soia o di riso certificato senza glutine (alcuni miso contengono orzo)", "i": "miso"}, "1.1": {"q": 2, "u": "cucchiaio", "n": "mirin senza glutine (controlla l'etichetta), oppure 1 cucchiaio di zucchero e 1 di vino bianco", "i": "mirin"}, "1.2": {"q": 1, "u": "cucchiaio", "n": "tamari (salsa di soia senza glutine)", "i": "salsa-soia"}}, "differenze": ["Salsa di soia normale e alcuni miso contengono frumento o orzo: servono tamari e miso certificati. L'amido di mais e il riso sono naturalmente senza glutine."]}},
  rimedi: [
    "**Si attacca o si rompe.** Era umido o la padella non era calda: aspetta che si stacchi da solo prima di girarlo. **Per evitarlo:** pressatura, amido, padella antiaderente ben calda.",
    "**Glassa bruciata.** Non si recupera: pulisci la padella e rifalla. **Per evitarlo:** fuoco basso, 30–60 secondi, senza allontanarti.",
    "**Glassa troppo densa.** Un cucchiaio d'acqua. **Troppo liquida:** ancora qualche secondo sul fuoco."
  ],
  adattare: [
    "**La glassa al miso** funziona su melanzane al forno, cavolfiore, salmone e pollo: cambia la base, resta la tecnica.",
    "**Il miso avanzato** si conserva mesi in frigo. Con un cucchiaio sciolto in una tazza di brodo caldo ottieni una zuppa; non farlo bollire, perché perde aroma. Mescolato al burro, diventa un condimento per pasta o verdure.",
    "**Con la salsa dei {r:noodles-saltati|noodles}** al posto della glassa ottieni tofu in stile cinese.",
    "**Senza zenzero:** toglilo pure, non ha un ruolo strutturale; un po' di scorza di lime alla fine dà la stessa freschezza."
  ]
},

/* ============================ CONTORNI ============================ */
{
  id: "rosti-patate",
  titolo: "Rösti di patate",
  categoria: "contorni", cucina: "svizzera", glutine: "senza", dieta: "vegetariano", possibileVegano: true, noteVegano: "Solo olio al posto di burro e olio: viene un po' meno saporito ma altrettanto croccante.",
  tecnica: "Eliminare l'acqua per ottenere la crosta",
  tecniche: ["calore-secco", "tempo-del-sale"],
  tempi: { prep: "15 min (comprese due attese da 5 min)", cottura: "22 min", totale: "circa 40 min" },
  porzioni: { n: 4, nome: ["persona", "persone"] },
  principio: "La croccantezza dipende dall'acqua. Finché nella padella c'è acqua, la temperatura resta intorno ai 100 °C e le patate cuociono al vapore. Solo quando l'acqua se n'è andata la superficie supera i 140 °C e diventa dorata. Dosi per 1 rösti grande da 24–26 cm.",
  abbinamenti: ["salsa-verde", "crema-peperoni-noci"],
  gruppi: [{ titolo: "Ingredienti", voci: [
    { q: 800, u: "g", n: "patate a pasta gialla", i: "patate" },
    { q: 1, n: ["cipolla piccola (facoltativa)", "cipolle piccole (facoltative)"], i: "cipolle" },
    { q: 1, u: "cucchiaino", n: "foglioline di timo (facoltativo)", i: "erbe-fresche" },
    { q: 1, u: "cucchiaino", n: "sale", i: "sale" },
    { n: "pepe" },
    { q: 30, u: "g", n: "burro", i: "burro" },
    { q: 2, u: "cucchiaio", n: "olio di semi o extravergine", i: "olio-semi" },
    { n: "sale in fiocchi per finire (facoltativo)", i: "sale" }
  ]}],
  passi: [
    "**Grattugia le patate crude con i fori grossi, senza sciacquarle.** I fili spessi restano distinti e diventano croccanti; i fori fini darebbero una poltiglia. Non sciacquarle: in superficie c'è l'amido che terrà insieme il rösti.",
    "**Sala e aspetta 5 minuti.** {t:tempo-del-sale|Il sale richiama acqua} dalle patate per osmosi, così dopo ne esce di più quando strizzi.",
    "**Strizza forte in un canovaccio sopra una ciotola.** Torci finché non scende quasi più niente: di solito esce un bicchiere abbondante di liquido. È il passaggio più importante.",
    "**Recupera l'amido.** Lascia riposare il liquido 5 minuti: sul fondo si deposita uno strato bianco. Versa via l'acqua e rimetti l'amido nelle patate. È il legante naturale, e così non serve aggiungere farina.",
    "**Condisci.** Aggiungi la cipolla grattugiata e strizzata insieme alle patate, il timo e il pepe.",
    "**Scalda burro e olio in padella antiaderente o di ferro, a fuoco medio.** Il burro dà sapore e colore, l'olio alza la temperatura a cui il grasso fuma: insieme non bruciano. La padella è pronta quando la schiuma del burro si calma.",
    "**Stendi le patate e pressale.** Fai un disco alto circa 1,5 cm, compattando i bordi con una spatola. Un rösti compatto si gira senza rompersi.",
    "**Cuoci 10–12 minuti senza toccarlo.** Il fuoco resta medio perché l'interno deve cuocere prima che l'esterno bruci. È pronto da girare quando i bordi sono dorati e, scuotendo la padella, il disco scivola da solo.",
    "**Giralo con un piatto.** Fallo scivolare su un piatto, coprilo con un secondo piatto e capovolgi. Aggiungi un po' di grasso in padella e rimettilo dentro dalla parte cruda. Cuoci altri 10 minuti.",
    "**Fallo riposare 1 minuto su una griglia o su carta assorbente.** Appoggiato su un piatto, il vapore che esce dal fondo lo ammorbidirebbe. Finisci con il sale in fiocchi."
  ],
  varianti: {"vegano": {"voci": {"0.5": null, "0.6": {"q": 4, "u": "cucchiaio", "n": "olio di semi o extravergine", "i": "olio-semi"}}, "passi": {"5": "**Scalda l'olio in padella antiaderente o di ferro, a fuoco medio.** Il grasso trasmette il calore in modo uniforme a tutta la superficie: è lui a fare la crosta. La padella è pronta quando una fettina di patata sfrigola subito."}, "differenze": ["Senza burro il rösti è un po' meno saporito e meno dorato, ma altrettanto croccante. Un pizzico di sale in fiocchi alla fine compensa."]}},
  rimedi: [
    "**Si rompe girandolo.** Ricompattalo in padella con la spatola: l'amido lo rilega cuocendo. **Per evitarlo:** patate strizzate bene, disco pressato, giralo con il piatto.",
    "**Si attacca.** Aspetta: quando la crosta è formata si stacca da solo. Altrimenti un filo di grasso ai bordi e scuoti la padella.",
    "**Crudo dentro e scuro fuori.** Fuoco troppo alto: finiscilo in forno a 180 °C per 10 minuti."
  ],
  adattare: [
    "**Rösti piccoli per accompagnare i medaglioni:** dischetti di 8–10 cm, 4–5 minuti per lato.",
    "**Con altre verdure:** fino a un terzo delle patate può essere carota, zucca o sedano rapa grattugiati. Contengono più acqua e meno amido: strizzale con ancora più cura e aggiungi 1 cucchiaio di farina o di fecola.",
    "**Come secondo:** con un uovo all'occhio di bue sopra, una salsa e un'insalata.",
    "**Più morbido dentro:** usa patate lessate il giorno prima e raffreddate in frigo. L'amido cotto e poi raffreddato tiene bene la forma, e la crosta viene ugualmente.",
    "**In anticipo:** cuocilo, poi rimettilo in forno a 200 °C per 10 minuti prima di servire, e torna croccante."
  ]
},
{
  id: "cavolfiore-arrosto",
  titolo: "Cavolfiore arrosto con cumino e paprika",
  categoria: "contorni", cucina: "mediorientale", glutine: "possibile", noteGlutine: "Paprika e cumino con la dicitura “senza glutine”.", dieta: "vegano",
  tecnica: "Arrostire a calore alto e attivare le spezie nel grasso",
  tecniche: ["arrostire", "calore-secco", "spezie-nel-grasso"],
  tempi: { prep: "10 min", cottura: "25 min", totale: "circa 35 min" },
  porzioni: { n: 4, nome: ["persona", "persone"] },
  abbinamenti: ["salsa-yogurt-limone", "medaglioni-ceci-patate"],
  gruppi: [{ titolo: "Ingredienti", voci: [
    { q: 1, n: ["cavolfiore grande", "cavolfiori grandi"], i: "cavolfiore" },
    { q: 3, u: "cucchiaio", n: "olio extravergine", i: "olio-evo" },
    { q: 1, u: "cucchiaino", n: "semi di cumino", i: "cumino" },
    { q: 1, u: "cucchiaino", n: "paprika (affumicata o dolce)", i: "paprika" },
    { q: 0.75, u: "cucchiaino", n: "sale", i: "sale" },
    { n: "scorza di limone ed erbe tritate (prezzemolo o menta) per finire", i: "erbe-fresche" }
  ]}],
  passi: [
    "**Scalda il forno a 220 °C ventilato con dentro la teglia vuota.** La teglia già calda fa partire subito la doratura.",
    "**Dividi il cavolfiore in cimette di misura simile, lasciando almeno un lato piatto.** Più superficie a contatto con la teglia significa più crosticina. Asciugale bene.",
    "**Attiva le spezie.** Scalda l'olio con i semi di cumino per circa 40 secondi, finché profumano. Togli dal fuoco e aggiungi la paprika: brucia facilmente, per questo va a fuoco spento.",
    "**Condisci e inforna.** Mescola le cimette con l'olio speziato e il sale e stendile sulla teglia calda in un solo strato, senza ammassarle, con il lato piatto verso il basso.",
    "**Arrostisci per circa 25 minuti, girando una volta a metà.** Sono pronte quando i bordi sono bruniti e l'interno è tenero ma non molle.",
    "**Servi con la {r:salsa-yogurt-limone|salsa allo yogurt}**, la scorza di limone e le erbe. Assaggia: se il sapore ti sembra piatto, aggiungi sale o limone."
  ],
  varianti: {"senzaGlutine": {"voci": {"0.3": {"q": 1, "u": "cucchiaino", "n": "paprika (affumicata o dolce) (con dicitura “senza glutine”)", "i": "paprika"}}, "differenze": ["L'unico ingrediente da controllare è la paprika in polvere; i semi di cumino interi sono meno a rischio, ma conviene comunque la dicitura."]}},
  rimedi: [
    "**Molle e pallido.** Teglia affollata o forno non abbastanza caldo: allarga le cimette e alza a 230 °C per gli ultimi 5–10 minuti.",
    "**Spezie amare.** La paprika è bruciata nell'olio troppo caldo: la prossima volta aggiungila a fuoco spento."
  ],
  adattare: [
    "**Esperimento:** cuoci metà delle cimette ammassate e metà ben distanziate. Vedrai la differenza tra verdura cotta al vapore e verdura arrostita.",
    "**Altri profili:** curry e cocco, oppure rosmarino e parmigiano. La tecnica resta la stessa.",
    "**Con poco cumino:** dimezzalo, o sostituiscilo con semi di finocchio o coriandolo."
  ]
},
{
  id: "insalata-radicchio-arance",
  titolo: "Insalata di radicchio, arance e noci",
  categoria: "contorni", cucina: "italiana", glutine: "senza", dieta: "vegano",
  tecnica: "Bilanciare un piatto crudo: amaro, dolce, acido e grasso",
  tecniche: ["equilibrio-dei-sapori", "emulsioni", "tostare"],
  tempi: { prep: "20 min", totale: "circa 20 min" },
  porzioni: { n: 4, nome: ["persona", "persone"] },
  abbinamenti: ["torta-salata-porri"],
  gruppi: [{ titolo: "Ingredienti", voci: [
    { q: 1, n: ["cespo di radicchio (tardivo o Chioggia)", "cespi di radicchio"], i: "radicchio" },
    { q: 2, n: ["arancia", "arance"], i: "agrumi" },
    { q: 50, u: "g", n: "gherigli di noce", i: "frutta-secca-semi" },
    { q: 3, u: "cucchiaio", n: "olio extravergine", i: "olio-evo" },
    { q: 1, u: "cucchiaio", n: "aceto di vino rosso", i: "aceti" },
    { n: "sale" }
  ]}],
  passi: [
    "Taglia il radicchio a strisce e lascialo 10 minuti in acqua fredda: diventa più croccante e un po' meno amaro. Poi asciugalo bene.",
    "Pela le arance al vivo, togliendo anche la pellicina bianca, e ricava gli spicchi sopra una ciotola, così raccogli il succo.",
    "{t:tostare|Tosta le noci} in padella asciutta per 3 minuti.",
    "Emulsiona 2 cucchiai del succo raccolto con aceto, olio e un pizzico di sale.",
    "Condisci il radicchio e unisci arance e noci. {t:equilibrio-dei-sapori|Assaggia}: se è troppo amaro aggiungi arancia, se è piatto aggiungi aceto o sale."
  ],
  rimedi: [
    "**Troppo amara.** Più arancia o un cucchiaino di miele nel condimento.",
    "**Molle.** Condiscila solo all'ultimo momento."
  ],
  adattare: [
    "Se a casa preferiscono sapori meno amari, usa metà radicchio e metà songino.",
    "Per un condimento più stabile usa la {r:vinaigrette-senape|vinaigrette alla senape} con un po' di succo d'arancia."
  ]
},

/* ============================ SALSE ============================ */
{
  id: "salsa-yogurt-limone",
  titolo: "Salsa allo yogurt, limone e aglio",
  categoria: "salse", cucina: "mediorientale", glutine: "senza", noteGlutine: "Usa uno yogurt greco bianco, senza aggiunte.", dieta: "vegetariano",
  tecnica: "Salsa fredda: grasso, acido e sale in equilibrio",
  tecniche: ["equilibrio-dei-sapori"],
  tempi: { prep: "5 min", totale: "5 min" },
  porzioni: { n: 4, nome: ["persona", "persone"] },
  abbinamenti: ["cavolfiore-arrosto", "medaglioni-ceci-patate"],
  gruppi: [{ titolo: "Ingredienti", voci: [
    { q: 250, u: "g", n: "yogurt greco", i: "yogurt-greco" },
    { q: 0.5, n: ["limone (succo)", "limoni (succo)"], i: "agrumi" },
    { q: 1, n: ["spicchio d'aglio", "spicchi d'aglio"], i: "aglio" },
    { n: "sale" },
    { n: "menta o prezzemolo tritati (facoltativi)", i: "erbe-fresche" }
  ]}],
  passi: [
    "Mescola yogurt, succo di limone e aglio grattugiato con un pizzico di sale.",
    "Assaggia: deve essere fresca e leggermente acida. Aggiungi le erbe se vuoi."
  ],
  rimedi: [
    "**Troppo liquida.** Usa uno yogurt più denso, o scolalo in un colino per 30 minuti."
  ],
  adattare: [
    "Serve sia per i medaglioni sia per le verdure arrosto. Con aneto e cetriolo grattugiato e strizzato diventa una salsa tipo tzatziki."
  ]
},
{
  id: "salsa-tahina-limone",
  titolo: "Salsa tahina al limone",
  categoria: "salse", cucina: "mediorientale", glutine: "possibile", noteGlutine: "Tahina con la dicitura “senza glutine”.", dieta: "vegano",
  tecnica: "Un'emulsione che prima si blocca e poi si scioglie",
  tecniche: ["emulsioni"],
  tempi: { prep: "5 min", totale: "5 min" },
  porzioni: { n: 1, nome: ["dose (circa 250 ml)", "dosi"] },
  conserva: "5 giorni in frigo",
  abbinamenti: ["falafel-ceci-piselli", "medaglioni-ceci-patate", "rosti-patate"],
  gruppi: [{ titolo: "Ingredienti", voci: [
    { q: 100, u: "g", n: "tahina (crema di sesamo)", i: "tahina" },
    { q: 1, n: ["limone (succo)", "limoni (succo)"], i: "agrumi" },
    { q: 1, n: ["spicchio d'aglio piccolo, grattugiato", "spicchi d'aglio piccoli, grattugiati"], i: "aglio" },
    { q: 90, u: "ml", n: "acqua fredda (dose indicativa: aggiungila finché è cremosa)" },
    { q: 0.5, u: "cucchiaino", n: "sale", i: "sale" }
  ]}],
  passi: [
    "Mescola tahina, limone, aglio e sale. La salsa diventerà densa e granulosa, quasi impazzita: è normale. Le particelle di sesamo assorbono il poco liquido e si legano tra loro.",
    "Aggiungi l'acqua un cucchiaio alla volta, sbattendo con la frusta. A un certo punto la salsa diventa liscia, chiara e cremosa: l'acqua in più separa le particelle e l'olio del sesamo si disperde in modo uniforme.",
    "Assaggia e regola: se è amarognola aggiungi limone e sale."
  ],
  varianti: {"senzaGlutine": {"voci": {"0.0": {"q": 100, "u": "g", "n": "tahina con dicitura “senza glutine”", "i": "tahina"}}, "differenze": ["La tahina è solo sesamo, ma può essere lavorata in impianti con cereali: scegli quella con la dicitura."]}},
  rimedi: [
    "**Densa e granulosa, sembra impazzita.** È normale: continua ad aggiungere acqua fredda poco alla volta, sbattendo.",
    "**Troppo liquida.** Un cucchiaio di tahina in più. **Amara:** più limone e sale; mescola bene la tahina nel barattolo prima di usarla."
  ],
  adattare: [
    "Più densa per i medaglioni, più liquida per condire le insalate.",
    "Puoi aggiungere cumino tostato, prezzemolo tritato o 2 cucchiai di yogurt per una versione più morbida.",
    "In frigo si addensa: basta allungarla con un goccio d'acqua."
  ]
},
{
  id: "salsa-verde",
  titolo: "Salsa verde",
  categoria: "salse", cucina: "italiana", glutine: "possibile", noteGlutine: "Mollica di pane senza glutine.", possibileVegano: true, noteVegano: "Senza acciughe: aumenta un po' i capperi.",
  tecnica: "Un'erba fresca sostenuta da acido, sale e un legante",
  tecniche: ["emulsioni", "equilibrio-dei-sapori"],
  tempi: { prep: "10 min", riposo: "30 min", totale: "40 min" },
  porzioni: { n: 1, nome: ["dose (circa 150 ml)", "dosi"] },
  conserva: "3 giorni in frigo",
  abbinamenti: ["rosti-patate", "medaglioni-ceci-patate"],
  gruppi: [{ titolo: "Ingredienti", voci: [
    { q: 40, u: "g", n: "foglie di prezzemolo (un mazzo grande ne dà circa 40 g)", i: "erbe-fresche" },
    { q: 1, u: "cucchiaio", n: "capperi sotto sale, sciacquati", i: "acciughe-capperi" },
    { q: 2, n: ["filetto di acciuga (facoltativo)", "filetti di acciuga (facoltativi)"], i: "acciughe-capperi" },
    { q: 0.5, n: ["spicchio d'aglio", "spicchi d'aglio"], i: "aglio" },
    { q: 20, u: "g", n: "mollica di pane raffermo" },
    { q: 1, u: "cucchiaio", n: "aceto di vino bianco", i: "aceti" },
    { q: 100, u: "ml", n: "olio extravergine", i: "olio-evo" }
  ]}],
  passi: [
    "Bagna la mollica con l'aceto. Il pane dà corpo e tiene insieme olio ed erbe, così la salsa non si separa.",
    "Trita prezzemolo, capperi, acciughe e aglio a coltello, oppure nel mixer a brevi impulsi. Il mixer lasciato andare scalda e annerisce le foglie, e la salsa diventa amara.",
    "Unisci la mollica strizzata e versa l'olio a filo, mescolando.",
    "Lasciala riposare 30 minuti prima di servirla, così i sapori si amalgamano. Assaggia: deve essere sapida e acidula, perché va su cibi neutri."
  ],
  varianti: {"vegano": {"voci": {"0.2": null, "0.1": {"q": 1.5, "u": "cucchiaio", "n": "capperi sotto sale, sciacquati", "i": "acciughe-capperi"}}, "passi": {"1": "Trita prezzemolo, capperi e aglio a coltello, oppure nel mixer a brevi impulsi. Il mixer lasciato andare scalda e annerisce le foglie, e la salsa diventa amara."}, "differenze": ["Senza acciughe la salsa è più fresca ed erbacea; i capperi in più mantengono la sapidità."]}, "senzaGlutine": {"voci": {"0.4": {"q": 20, "u": "g", "n": "mollica di pane senza glutine raffermo"}}, "differenze": ["Il pane serve solo a legare: quello senza glutine fa lo stesso lavoro."]}},
  rimedi: [
    "**Nera o amara.** Il mixer ha scaldato le erbe; si recupera solo in parte con un po' di limone. **Per evitarlo:** trita a coltello o a brevi impulsi.",
    "**L'olio si separa.** Aggiungi un po' di mollica bagnata e mescola."
  ],
  adattare: [
    "Senza acciughe aumenta i capperi, che danno comunque sapidità.",
    "Puoi sostituire metà del prezzemolo con menta o basilico.",
    "Con un tuorlo sodo schiacciato diventa più cremosa."
  ]
},
{
  id: "crema-peperoni-noci",
  titolo: "Crema di peperoni arrostiti e noci",
  categoria: "salse", cucina: "mediorientale", glutine: "possibile", noteGlutine: "Pangrattato senza glutine; spezie con la dicitura “senza glutine”.", dieta: "vegetariano", possibileVegano: true, noteVegano: "Zucchero o sciroppo d'acero al posto del miele.",
  tecnica: "Dare corpo con frutta secca e pane, bilanciare il dolce con l'acido",
  tecniche: ["tostare", "equilibrio-dei-sapori"],
  tempi: { prep: "10 min, compresa la tostatura delle noci", totale: "10 min" },
  porzioni: { n: 1, nome: ["dose (circa 350 g)", "dosi"] },
  conserva: "5 giorni in frigo",
  abbinamenti: ["medaglioni-ceci-patate", "rosti-patate"],
  gruppi: [{ titolo: "Ingredienti", voci: [
    { q: 250, u: "g", n: "peperoni arrostiti (in vasetto, sgocciolati)" },
    { q: 60, u: "g", n: "noci", i: "frutta-secca-semi" },
    { q: 25, u: "g", n: "pangrattato", i: "pangrattato" },
    { q: 1, n: ["spicchio d'aglio", "spicchi d'aglio"], i: "aglio" },
    { q: 1, u: "cucchiaino", n: "semi di cumino, tostati e pestati", i: "cumino" },
    { q: 1, u: "cucchiaino", n: "paprika dolce (più 1 pizzico di piccante)", i: "paprika" },
    { q: 1, u: "cucchiaio", n: "succo di limone", i: "agrumi" },
    { q: 1, u: "cucchiaino", n: "miele" },
    { q: 3, u: "cucchiaio", n: "olio extravergine", i: "olio-evo" },
    { n: "sale" }
  ]}],
  passi: [
    "{t:tostare|Tosta le noci} in padella asciutta per 3–4 minuti, finché profumano. Il calore libera gli oli e ne toglie il sapore crudo.",
    "Frulla tutto fino a una crema granulosa. Noci e pangrattato assorbono l'acqua dei peperoni e danno consistenza.",
    "Assaggia e bilancia: il peperone è dolce, quindi deve sentirsi l'acido del limone. Se è piatta aggiungi sale e limone; se è aspra, un po' di miele."
  ],
  varianti: {"vegano": {"voci": {"0.7": {"q": 1, "u": "cucchiaino", "n": "zucchero o sciroppo d'acero"}}, "passi": {"2": "Assaggia e bilancia: il peperone è dolce, quindi deve sentirsi l'acido del limone. Se è piatta aggiungi sale e limone; se è aspra, un po' di zucchero o di sciroppo d'acero."}, "differenze": ["Lo sciroppo d'acero ha un sapore più caramellato del miele, lo zucchero è neutro: in questa quantità la differenza si sente appena."]}, "senzaGlutine": {"voci": {"0.2": {"q": 25, "u": "g", "n": "pangrattato senza glutine", "i": "pangrattato"}, "0.5": {"q": 1, "u": "cucchiaino", "n": "paprika dolce (con dicitura “senza glutine”), più 1 pizzico di piccante", "i": "paprika"}}, "differenze": ["Il pangrattato serve solo ad addensare: quello senza glutine funziona uguale, oppure usa qualche noce in più."]}},
  rimedi: [
    "**Troppo liquida.** Un cucchiaio di pangrattato o di noci. **Troppo densa:** un cucchiaio d'acqua o d'olio."
  ],
  adattare: [
    "Più pangrattato la rende spalmabile nei panini, un po' d'acqua la trasforma in condimento.",
    "Con peperoni freschi: arrostiscili in forno a 220 °C finché la pelle si annerisce, chiudili in una ciotola coperta per 10 minuti e pelali.",
    "Con poco cumino: dimezzalo, la paprika regge da sola."
  ]
},
{
  id: "vinaigrette-senape",
  titolo: "Vinaigrette alla senape",
  categoria: "salse", cucina: "francese", glutine: "possibile", noteGlutine: "Senape con la dicitura “senza glutine”.", dieta: "vegano", noteVegano: "Senza miele (o con sciroppo d'acero).",
  tecnica: "Un'emulsione stabilizzata: 3 parti di olio, 1 di acido",
  tecniche: ["emulsioni", "equilibrio-dei-sapori"],
  tempi: { prep: "3 min", totale: "3 min" },
  porzioni: { n: 1, nome: ["dose (per un'insalata da 4)", "dosi"] },
  conserva: "1 settimana in frigo",
  abbinamenti: ["insalata-radicchio-arance"],
  gruppi: [{ titolo: "Ingredienti", voci: [
    { q: 1, u: "cucchiaino", n: "senape di Digione", i: "senape" },
    { q: 1, u: "cucchiaio", n: "aceto (di vino o di mele) o succo di limone", i: "aceti" },
    { q: 3, u: "cucchiaio", n: "olio extravergine", i: "olio-evo" },
    { q: 1, u: "pizzico", n: "sale e pepe" },
    { q: 0.5, u: "cucchiaino", n: "miele (facoltativo)" }
  ]}],
  passi: [
    "Sciogli il sale nell'aceto prima di aggiungere l'olio. Il sale si scioglie nell'acqua e non nell'olio: messo dopo, resta in granelli.",
    "Aggiungi senape e miele e mescola.",
    "Versa l'olio a filo sbattendo con una forchetta, oppure agita tutto in un barattolo chiuso. La senape fa da emulsionante: tiene le goccioline di olio sospese nell'aceto, così la vinaigrette resta cremosa invece di separarsi."
  ],
  varianti: {"senzaGlutine": {"voci": {"0.0": {"q": 1, "u": "cucchiaino", "n": "senape di Digione con dicitura “senza glutine”", "i": "senape"}, "0.1": {"q": 1, "u": "cucchiaio", "n": "aceto di vino o di mele (non di malto) o succo di limone", "i": "aceti"}}, "differenze": ["Alcune senapi contengono farina o aceto di malto, che deriva dall'orzo: controlla l'etichetta."]}},
  rimedi: [
    "**Si separa.** Dopo un po' è normale: agitala di nuovo nel barattolo. Se non si lega, ricomincia con un cucchiaino di senape in una ciotola e aggiungi la vinaigrette a filo sbattendo."
  ],
  adattare: [
    "Con insalate amare come il radicchio aumenta il dolce (miele, succo d'arancia).",
    "Con lattughe delicate riduci l'acido a 1 parte su 4.",
    "Con le noci prova metà olio di noci.",
    "Una vinaigrette ben salata e acida fa sembrare saporita anche un'insalata semplice."
  ]
},

/* ============================ BASI ============================ */
{
  id: "riso-basmati",
  titolo: "Riso basmati per assorbimento",
  categoria: "basi", cucina: "indiana", glutine: "senza", dieta: "vegano",
  tecnica: "Cottura per assorbimento: tutta l'acqua finisce nel chicco",
  tecniche: ["cuocere-il-riso"],
  tempi: { prep: "3 min", cottura: "12 min", riposo: "10 min", totale: "circa 25 min" },
  porzioni: { n: 4, nome: ["persona", "persone"] },
  abbinamenti: ["curry-zucca-ceci", "tofu-glassato-miso"],
  gruppi: [{ titolo: "Ingredienti", voci: [
    { q: 300, u: "g", n: "riso basmati (o jasmine)", i: "riso" },
    { q: 450, u: "ml", n: "acqua" },
    { q: 1, u: "pizzico", n: "sale", i: "sale" }
  ]}],
  passi: [
    "**Sciacqua il riso sotto l'acqua corrente finché l'acqua esce limpida.** Così togli l'amido in superficie e i chicchi restano separati.",
    "**Mettilo in pentola con l'acqua e il sale, porta a bollore, poi copri e cuoci a fuoco minimo per 12 minuti.**",
    "**Spegni e lascia riposare 10 minuti senza aprire.** Il vapore finisce la cottura in modo uniforme. Sgrana con una forchetta prima di servire."
  ],
  rimedi: [
    "**Colloso.** Poco sciacquato o troppa acqua: la prossima volta più risciacqui e rapporto 1 : 1,5. Il riso colloso è perfetto per il riso saltato del giorno dopo.",
    "**Bruciato sul fondo.** Non mescolare: prendi il riso sopra senza raschiare. **Per evitarlo:** fuoco al minimo.",
    "**Duro a fine cottura.** 2–3 cucchiai d'acqua bollente, copri e altri 5 minuti a fuoco minimo."
  ],
  adattare: [
    "Il rapporto è 1 parte di riso e 1,5 di acqua in peso. Per il jasmine va bene lo stesso rapporto.",
    "Riso avanzato, tenuto in frigo, è perfetto il giorno dopo per il riso saltato."
  ]
},
{
  id: "cipolla-in-salamoia",
  titolo: "Cipolla rossa in salamoia veloce",
  categoria: "basi", cucina: "messicana", glutine: "senza", noteGlutine: "Usa aceto di vino o di mele (non aceto di malto).", dieta: "vegano",
  tecnica: "Salamoia veloce: l'acido “cuoce” senza fuoco",
  tecniche: ["salamoia"],
  tempi: { prep: "10 min", riposo: "30–60 min", totale: "circa 40 min" },
  porzioni: { n: 1, nome: ["barattolo", "barattoli"] },
  conserva: "circa 2 settimane in frigo, sempre coperta dal liquido",
  abbinamenti: ["tacos-ceci", "medaglioni-ceci-patate"],
  gruppi: [{ titolo: "Ingredienti", voci: [
    { q: 1, n: ["cipolla rossa grande", "cipolle rosse grandi"], i: "cipolle" },
    { q: 120, u: "ml", n: "aceto di mele (o di vino bianco)", i: "aceti" },
    { q: 120, u: "ml", n: "acqua" },
    { q: 1, u: "cucchiaio", n: "zucchero" },
    { q: 1, u: "cucchiaino", n: "sale", i: "sale" }
  ]}],
  passi: [
    "**Affetta la cipolla sottilissima** e mettila in un barattolo o in una ciotola.",
    "**Scalda leggermente aceto, acqua, zucchero e sale** finché si sciolgono: non serve che bolla.",
    "**Versa la salamoia ancora calda sulla cipolla.** Non va cotta: l'acido scioglie pian piano le pareti delle cellule e attenua i composti solforati che la rendono pungente, il calore accelera il processo nei primi minuti, e intanto sale e zucchero penetrano dentro. Cotta diventerebbe molle.",
    "**Controlla che sia tutta coperta.** Se spunta fuori, schiacciala o appoggiaci sopra un piattino. Nei primi minuti rilascia acqua e si affloscia, poi resta sommersa da sola.",
    "**Lasciala a temperatura ambiente per almeno 30 minuti, meglio un'ora**, coperta con un piattino o con della pellicola (non serve chiuderla ermeticamente). È pronta quando è fucsia brillante: i pigmenti della cipolla rossa cambiano colore con l'acido.",
    "**Gli avanzi vanno in un barattolo chiuso in frigo**, sempre coperti dal liquido: chiuso, perché l'odore passerebbe agli altri cibi."
  ],
  rimedi: [
    "**Troppo acida.** La prossima volta più acqua e un po' più di zucchero; intanto scolala bene prima di usarla."
  ],
  adattare: [
    "Con l'aceto di vino rosso, più aggressivo, aggiungi un cucchiaino di zucchero in più.",
    "La stessa salamoia funziona con carote, ravanelli e cetrioli.",
    "Col tempo diventa più morbida e più acida. Ravviva medaglioni, insalate e panini."
  ]
},

/* ============================ DOLCI ============================ */
{
  id: "sachertorte-mini",
  titolo: "Sachertorte mini vegetali (senza uova, burro e latticini)",
  categoria: "dolci", cucina: "austriaca", dieta: "vegano", noteVegano: "Controlla che il cioccolato fondente non contenga latte.",
  tecnica: "Impasto vegetale non montato, cottura in due infornate, ganache",
  tecniche: ["impasti-dolci-senza-uova", "ganache"],
  tempi: { prep: "30 min", cottura: "2 infornate da 20–25 min", riposo: "raffreddamento completo, poi almeno 1 ora in frigo", totale: "circa 3 ore" },
  porzioni: { n: 12, nome: ["tortina", "tortine"] },
  principio: "Ricetta originale per 12 tortine nello “stampo furbo” (stampo da cupcake con centro rialzato, che crea già la conca per la confettura). Qui le dosi sono ×1,5, per 12 tortine nei miei stampi: stampo in silicone da 6 cavità tipo muffin grandi, fondo piatto, SENZA centro rialzato, quindi due infornate da 6. Regola: se una cavità contiene meno di 100 ml d'acqua bastano le dosi originali; se ne contiene 120–130 ml o più, ×1,5. Tra parentesi le dosi originali.",
  fonte: { testo: "Chiarapassion, “Sachertorte mini”", url: "https://www.chiarapassion.com/2024/12/sachertorte-mini.html" },
  gruppi: [
    { titolo: "Base", voci: [
      { q: 270, u: "g", n: "farina 00 (orig. 180 g)" },
      { q: 225, u: "g", n: "zucchero (orig. 150 g)" },
      { q: 45, u: "g", n: "cacao amaro (orig. 30 g)", i: "cioccolato-cacao" },
      { q: 12, u: "g", n: "lievito per dolci (orig. 8 g)", i: "lievitanti" },
      { q: 1, u: "pizzico", n: "sale" },
      { q: 360, u: "g", n: "latte vegetale (orig. 240 g); va bene Alpro Barista Avena, un po' più grassa, rende la base leggermente più morbida", i: "latte-vegetale" },
      { q: 50, u: "g", n: "olio di semi o di oliva delicato (orig. 35 g)", i: "olio-semi" }
    ]},
    { titolo: "Farcia", voci: [
      { q: 150, u: "g", n: "confettura di albicocche (orig. 100 g), passata al colino dopo averla scaldata con un cucchiaio d'acqua", i: "confettura" },
      { n: "in alternativa: confettura di frutti di bosco (ottima col fondente, più acidula; passala al colino se ha semi)", i: "confettura" }
    ]},
    { titolo: "Ganache", voci: [
      { q: 180, u: "g", n: "cioccolato fondente di buona qualità, senza latte in etichetta (orig. 120 g)", i: "cioccolato-cacao" },
      { q: 180, u: "g", n: "panna vegetale da montare NON zuccherata (orig. 120 g)", i: "panna" }
    ]}
  ],
  passi: [
    "Mescola tutti i secchi (farina setacciata, cacao, zucchero, lievito, sale) e DIVIDILI A METÀ. Il {i:lievitanti|lievito} parte appena è bagnato: un impasto lasciato ad aspettare la seconda infornata cresce meno, quindi i liquidi si aggiungono a ogni metà solo quando sei pronto a infornarla (180 g di latte + 25 g di olio per metà).",
    "Frusta A MANO, non elettrica: l'impasto va solo amalgamato, non montato. Lavorarlo troppo sviluppa il glutine e le tortine vengono gommose e con buchi. Basta circa 1 minuto, fino a che non si vede più farina asciutta.",
    "Non serve versare olio e latte a filo (non c'è niente da emulsionare). Per evitare i grumi di cacao, versali in 2–3 aggiunte mescolando dal centro, oppure mescola prima latte e olio insieme.",
    "Ungi lo stampo e riempi le cavità per 2/3, così c'è spazio per la crescita.",
    "Forno statico preriscaldato a 170 °C per 20–25 minuti (più dei 15 della ricetta originale, perché le tortine sono più grosse). Prova stecchino dal minuto 18. La temperatura moderata fa crescere le tortine in modo uniforme, senza una cupola che si crepa.",
    "Lasciale 10 minuti nello stampo (da calde sono fragili, in quel tempo la struttura si assesta), poi sformale su una griglia, così il vapore esce e il fondo non si inumidisce. Falle raffreddare del tutto.",
    "Tra un'infornata e l'altra raffredda lo stampo sotto l'acqua fredda, asciugalo e ungilo di nuovo: in uno stampo caldo i bordi cuociono prima del resto e le tortine crescono storte.",
    "Siccome lo stampo non ha il centro rialzato: taglia la cupoletta per pareggiare, CAPOVOLGI la tortina (il fondo piatto diventa la parte di sopra, più regolare, e il medaglione viene più pulito) e scava una conca con un cucchiaino o uno scavino. Riempila con un cucchiaino di confettura.",
    "{t:ganache|Ganache}, UNA sola per tutte e 12, alla fine: porta la panna a bollore, togli dal fuoco, aggiungi il cioccolato tritato, aspetta 1 minuto e mescola piano con una spatola (mescolando piano non entra aria, che renderebbe il medaglione opaco e con bollicine) finché è liscia.",
    "Lascia intiepidire la ganache circa 20 minuti, finché è leggermente cremosa: troppo calda cola dai bordi, troppo fredda non si stende. Le tortine devono essere completamente fredde. Versala al centro e lasciala allargare da sola: si forma il medaglione.",
    "In frigo per almeno 1 ora per far rassodare. Se fai gusti diversi, segna quelle ai frutti di bosco (con un lampone o un pezzetto di cioccolato)."
  ],
  extra: [
    { titolo: "Organizzazione delle infornate", testo: [
      "Prima infornata → sforna, raffredda e ungi lo stampo → secondo impasto e infornata → intanto pareggia, scava e farcisci le prime 6 → quando tutte sono fredde, ganache e copertura."
    ]},
    { titolo: "La ganache", testo: [
      "Rapporto 1:1 = medaglione morbido e fondente; più cioccolato (fino a circa 2:1) = più sodo.",
      "La bevanda vegetale NON sostituisce la panna nella ganache: troppo liquida e magra, non si rapprende.",
      "Variante non vegetale: panna fresca (35% di grassi); viene più ricca e morbida, se serve aumenta il cioccolato a 200–220 g."
    ]},
    { titolo: "Conservazione", testo: [
      "Versione con panna vegetale: 2–3 giorni a temperatura ambiente in un porta torta, oppure 4–5 giorni in frigo.",
      "Con panna fresca: in frigo, in un contenitore chiuso, 3–4 giorni (4 giorni è il limite); fuori dal frigo al massimo qualche ora.",
      "Il frigo secca la base (l'amido rafferma più in fretta al freddo) e il cioccolato prende gli odori, quindi sempre chiuse. Toglile dal frigo 20–30 minuti prima di servirle: la ganache torna morbida e più profumata.",
      "Freezer: fino a circa 1 mese. Un'ora scoperte in freezer per indurire la ganache, poi in un contenitore chiuso. Scongela in frigo per qualche ora, non a temperatura ambiente, altrimenti si forma condensa e il medaglione diventa opaco. Il freezer è il modo migliore per prepararle in anticipo."
    ]},
    { titolo: "Ganache avanzata", testo: [
      "In frigo con la pellicola a contatto con la superficie: circa 4–5 giorni con panna fresca. In freezer: 2–3 mesi.",
      "Per riusarla fluida: bagnomaria o microonde a colpi di 10 secondi, mescolando ogni volta (se si scalda troppo si separa e diventa granulosa).",
      "**Se si separa** (da una parte un liquido oleoso, giallognolo o trasparente, dall'altra cioccolato granuloso) non è andata a male: è l'{t:emulsioni|emulsione} che si è rotta, perché il grasso fuso si è staccato dalla parte acquosa. Con la panna vegetale capita più facilmente. Si recupera: toglila dal calore, aggiungi un cucchiaio di panna o latte vegetale tiepido e mescola energicamente partendo dal centro (o con il frullatore a immersione ben immerso), ripetendo se serve. Fermati appena è fluida: tiepida, non calda. Da buttare solo se ha odore acido, sapore strano o muffa.",
      "Montata: a temperatura ambiente, morbida ma fredda, con le fruste elettriche diventa una crema per farcire.",
      "Tartufi: fredda e soda, fai delle palline e passale nel cacao amaro."
    ]}
  ],
  rimedi: [
    "**Cupola crepata.** Forno troppo caldo: tieni 170 °C statico. La cupola tanto si taglia.",
    "**Gommose e con buchi.** Impasto lavorato troppo: frusta a mano solo finché non c'è più farina asciutta.",
    "**Si rompono sformandole.** Erano troppo calde: aspetta i 10 minuti nello stampo.",
    "**Ganache che cola dai bordi.** Era troppo calda: aspetta che si addensi. **Che non si stende:** scaldala qualche secondo.",
    "**Ganache separata** (grasso oleoso da una parte, cioccolato granuloso dall'altra): un cucchiaio di panna o latte vegetale tiepido e mescola energicamente dal centro. **Per evitarlo:** scaldala piano e solo finché è tiepida."
  ],
  adattare: [
    "Con le stesse dosi originali: una torta da 20 cm (a 170 °C servono circa 35–40 minuti: una torta unica è molto più alta delle tortine; prova stecchino dal minuto 30) oppure muffin tagliati a metà, farciti e ricoperti di ganache."
  ]
},

/* ============================ ALTRE RICETTE ============================ */
{
  id: "vellutata-patate-porcini-lenticchie",
  titolo: "Vellutata di patate e porcini con lenticchie intere",
  categoria: "primi", cucina: "italiana", glutine: "senza", noteGlutine: "Brodo vegetale (o dado) certificato senza glutine; lenticchie con la dicitura “senza glutine”.", dieta: "vegano",
  tecnica: "Vellutata frullata e legumi cotti a parte: due consistenze nello stesso piatto",
  tecniche: ["vellutate", "cuocere-legumi-secchi", "calore-secco", "cucina-senza-glutine"],
  tempi: { prep: "15 min (più 20 min di ammollo dei porcini, nel frattempo)", cottura: "35 min", totale: "circa 50 min" },
  porzioni: { n: 4, nome: ["persona", "persone"] },
  principio: "Il piatto gioca sul contrasto tra una crema liscia e un elemento intero. La vellutata prende corpo dall'amido delle patate e profondità dai porcini e dalla loro acqua di ammollo. Le lenticchie con la buccia, cotte a parte e tenute al dente, danno consistenza e trasformano una crema in un piatto completo. Versione pensata per un ospite celiaco.",
  gruppi: [
    { titolo: "Per le lenticchie intere (al dente)", voci: [
      { q: 200, u: "g", n: "lenticchie secche con buccia (Castelluccio, Colfiorito o di montagna)", i: "lenticchie" },
      { q: 1, n: ["foglia di alloro", "foglie di alloro"], i: "erbe-fresche" },
      { q: 1, n: ["spicchio d'aglio schiacciato", "spicchi d'aglio schiacciati"], i: "aglio" },
      { n: "sale (solo a fine cottura)", i: "sale" },
      { q: 1, u: "cucchiaio", n: "olio extravergine d'oliva", i: "olio-evo" }
    ]},
    { titolo: "Per la vellutata di patate e porcini", voci: [
      { q: 400, u: "g", n: "patate a pasta gialla (sbucciate e tagliate a fettine sottili)", i: "patate" },
      { q: 35, u: "g", n: "funghi porcini secchi (oppure circa 250 g freschi affettati)", i: "funghi" },
      { q: 1, n: ["scalogno (o mezza cipolla dorata) tritato finemente", "scalogni (o mezze cipolle dorate) tritati finemente"], i: "cipolle" },
      { q: 800, u: "ml", n: "brodo vegetale caldo, certificato senza glutine (circa)", i: "brodo-vegetale" },
      { q: 150, u: "ml", n: "acqua di ammollo dei funghi filtrata (circa, se usi porcini secchi)", i: "funghi" },
      { q: 40, u: "ml", n: "vino bianco secco (facoltativo, per sfumare)" },
      { q: 4, u: "cucchiaio", n: "olio extravergine d'oliva (2 per la base e 2 a crudo per emulsionare)", i: "olio-evo" }
    ]},
    { titolo: "Aromi e finitura", voci: [
      { q: 3, n: ["rametto di timo fresco (solo foglioline)", "rametti di timo fresco (solo foglioline)"], i: "erbe-fresche" },
      { n: "una leggera grattugiata di noce moscata" },
      { n: "pepe nero macinato fresco" },
      { n: "olio extravergine d'oliva a crudo", i: "olio-evo" }
    ]}
  ],
  passi: [
    "**Funghi e lenticchie (senza ammollo):** metti in ammollo i porcini secchi in 200 ml di acqua tiepida per 20 minuti, poi scolali (conservando e filtrando il liquido con un colino a maglie fitte) e tritali. Nel frattempo, sciacqua le lenticchie e {t:cuocere-legumi-secchi|cuocile partendo da acqua fredda} con aglio e alloro a fuoco dolce per 20–25 minuti finché sono tenere ma integre. Sala solo a fine cottura, scola, elimina aglio e alloro e condiscile con 1 cucchiaio di olio.",
    "**Rosolatura dei porcini:** in padella scalda un filo d'olio e {t:calore-secco|rosola i porcini a fiamma viva} per 3–4 minuti; metti da parte 2 cucchiai di tocchetti per la decorazione finale.",
    "**Cottura di patate e funghi:** stufa lo scalogno in casseruola con 2 cucchiai d'olio per 4–5 minuti, unisci le patate e i porcini restanti, sfuma con il vino bianco (se lo usi) e lascia evaporare. Copri a filo con l'acqua filtrata dei funghi e il brodo caldo (versane quanto basta a coprire le patate e tieni il resto per regolare la densità dopo la frullatura); cuoci coperto per 18–20 minuti finché le patate sono morbide.",
    "**Frullatura:** unisci le foglioline di timo, un pizzico di noce moscata, sale e 2 cucchiai d'olio a crudo. {t:vellutate|Frulla con il mixer a immersione} fino a ottenere una crema liscia e setosa (regolando la densità con altro brodo caldo se serve).",
    "**Impiattamento:** versa la vellutata calda sul fondo di ciascun piatto, adagia al centro le lenticchie intere e i tocchetti di porcino tenuti da parte, quindi completa con timo fresco, pepe nero e un filo d'olio a crudo."
  ],
  extra: [
    { titolo: "Note importanti (celiachia e legumi)", testo: [
      "**Senza glutine:** usa solo brodo vegetale (o dado/granulare) certificato senza glutine e fai attenzione a eventuali contaminazioni crociate. Vedi {t:cucina-senza-glutine|cucinare senza glutine}.",
      "**Lenticchie:** servono **lenticchie secche con buccia** (Castelluccio, Colfiorito o di montagna). **Non** usare le {i:lenticchie-rosse|lenticchie rosse decorticate} per questo impiattamento perché si sfaldano e perdono il contrasto di consistenza.",
      "**Ammollo lenticchie:** **no**, basta sciacquarle sotto acqua corrente fredda."
    ]},
    { titolo: "Perché si fa così", testo: [
      "**Porcini secchi e acqua di ammollo:** l'essiccazione concentra il sapore. L'acqua di ammollo ne trattiene una parte importante ed è un brodo di funghi già pronto; va filtrata perché sul fondo si deposita la terra.",
      "**Lenticchie da acqua fredda e a fuoco dolce:** partendo a freddo cuociono in modo uniforme, e il bollore leggero non rompe la buccia. Il bollore forte le fa aprire e sfaldare.",
      "**Sale a fine cottura:** è la regola tradizionale per i legumi che devono restare interi, e permette di dosarlo sul legume ormai cotto. Salare prima non è un errore grave: è un'abitudine di prudenza più che una legge.",
      "**Rosolare i porcini a fiamma viva:** sviluppa sapori tostati. I tocchetti tenuti da parte danno anche un punto croccante nel piatto.",
      "**Patate a fettine sottili:** cuociono in fretta e in modo uniforme.",
      "**Frullare le patate qui va bene, a differenza del purè:** in una vellutata sono diluite in molto liquido, e un po' di amido liberato dà proprio la consistenza setosa che cerchi. Frulla comunque solo il tempo necessario: troppo a lungo la crema diventa collosa.",
      "**Olio a crudo nel frullatore:** frullato con la crema si {t:emulsioni|emulsiona} in goccioline finissime. Rende la vellutata più lucida e porta il profumo dell'olio, che la cottura farebbe perdere."
    ]}
  ],
  rimedi: [
    "**Troppo liquida.** Falla sobbollire scoperta o frulla dentro una patata lessa. **Troppo densa:** brodo caldo.",
    "**Collosa.** Frullata troppo a lungo: allungala con brodo e non frullare oltre.",
    "**Lenticchie spaccate.** Bollore troppo forte; si usano lo stesso. **Per evitarlo:** fuoco dolce."
  ],
  adattare: [
    "**Densità:** più patate o meno brodo per una crema da cucchiaio; più brodo per una zuppa da bere in tazza.",
    "**Altri funghi:** con gli champignon il sapore è più delicato; aggiungi comunque una manciata di porcini secchi per la profondità.",
    "**Altri elementi interi:** ceci o cannellini cotti, oppure orzo o farro (che però contengono glutine).",
    "**Altre vellutate con la stessa tecnica:** cavolfiore e patate, porri e patate, piselli e menta.",
    "**Senza vino:** sfuma con un mestolo di acqua dei funghi.",
    "**Elemento croccante senza glutine:** semi di zucca o nocciole tostati; crostini solo se di pane senza glutine."
  ]
},

{
  id: "gnocchi-patate-burro-salvia",
  titolo: "Gnocchi di patate con burro, salvia e parmigiano",
  categoria: "primi", cucina: "italiana", dieta: "vegetariano", possibileVegano: true, noteVegano: "Impasto senza uovo; condisci con olio extravergine e salvia, o con sugo di pomodoro.",
  tecnica: "Impasto con poca farina",
  tecniche: ["impasto-gnocchi", "congelare-preparazioni"],
  tempi: { prep: "40 min", cottura: "40 min per le patate, 5 min per gli gnocchi", totale: "circa 1 ora e 30 min" },
  porzioni: { n: 4, nome: ["persona", "persone"] },
  principio: "Un buon gnocco è fatto di patata, non di farina. La farina serve solo a tenerlo insieme; più ne aggiungi, più diventa duro e gommoso. Il segreto sta tutto nell'usare patate asciutte, così ne serve poca.",
  abbinamenti: ["polpette-ricotta-spinaci"],
  gruppi: [
    { titolo: "Per gli gnocchi", voci: [
      { q: 1, u: "kg", n: "patate farinose (a pasta bianca), di misura simile", i: "patate" },
      { q: 250, u: "g", n: "farina 00 (più quella per la spianatoia)" },
      { q: 1, n: ["uovo (facoltativo)", "uova (facoltative)"] },
      { q: 1, u: "cucchiaino", n: "sale", i: "sale" }
    ]},
    { titolo: "Per condire", voci: [
      { q: 60, u: "g", n: "burro", i: "burro" },
      { q: 10, n: ["foglia di salvia", "foglie di salvia"], i: "erbe-fresche" },
      { q: 60, u: "g", n: "parmigiano grattugiato", i: "formaggi" }
    ]}
  ],
  passi: [
    "**Lessa le patate con la buccia, partendo da acqua fredda salata, per 35–45 minuti.** La buccia impedisce che assorbano acqua; partire a freddo le cuoce in modo uniforme fino al centro. Sono pronte quando una forchetta entra senza resistenza.",
    "**Pelale ancora calde e passale subito allo schiacciapatate sulla spianatoia infarinata.** Aiutati con una forchetta infilzata e un coltellino. Allargale e lasciale sfumare 5 minuti: il vapore che esce è acqua che non dovrai compensare con la farina. Non usare il frullatore: rompe le cellule della patata, libera l'amido e l'impasto diventa colla.",
    "**Fai una conca, metti sale, uovo e circa 200 g di farina e impasta velocemente** con la punta delle dita e un tarocco o una spatola, portando la farina verso il centro. Bastano 1–2 minuti: più lo lavori, più la farina sviluppa glutine e gli gnocchi diventano elastici e duri. L'impasto è giusto quando è morbido, liscio, appena appiccicoso, e si stacca dalle mani infarinate.",
    "**Fai la prova:** cuoci un gnocco in acqua bollente salata. Se si sfalda, aggiungi un cucchiaio della farina rimasta alla volta e rifai la prova; se tiene, non aggiungerne altra.",
    "**Dividi l'impasto in pezzi grandi come un mandarino** e tieni coperti quelli che non stai lavorando. Rotola ogni pezzo sulla spianatoia infarinata fino a un cilindro spesso 2 cm, mani aperte e leggere, dal centro verso l'esterno. Se si attacca, infarina mani e spianatoia, non l'impasto.",
    "**Taglia a tocchetti di 2 cm.** Se vuoi le righe, fai rotolare ogni gnocco sul retro di una forchetta premendo leggermente col pollice: le righe trattengono il condimento. Tienili su un vassoio infarinato, senza sovrapporli.",
    "**Sciogli il burro a fuoco medio con la salvia** finché le foglie sono croccanti e il burro profuma di nocciola (2–3 minuti).",
    "**Cuoci gli gnocchi in abbondante acqua salata, pochi alla volta.** Quando vengono a galla aspetta 20–30 secondi e scolali con la schiumarola direttamente nel burro.",
    "**Salta 30 secondi con un cucchiaio di acqua di cottura** e servi con il parmigiano."
  ],
  extra: [
    { titolo: "Prepararli in anticipo", testo: [
      "**Congelati crudi (il modo migliore):** appena formati, vassoi infarinati direttamente in freezer, gnocchi distanziati. Quando sono duri (circa 1 ora) passali in un sacchetto. Si cuociono **da surgelati**, senza scongelarli, in abbondante acqua bollente e in più volte, così l'acqua non smette di bollire; quando salgono a galla aspetta circa un minuto. Vedi {t:congelare-preparazioni|congelare}.",
      "**Non tenerli crudi in frigo per ore:** gli gnocchi formati e lasciati in frigo diventano molli e si attaccano tra loro. Se non li cuoci entro un'ora, congelali.",
      "**Fermarsi a metà:** se devi interromperti dopo aver fatto l'impasto, avvolgi i pezzi ben stretti nella pellicola e mettili in frigo per qualche ora. Al momento di formarli l'impasto sarà più morbido e appiccicoso, perché la patata rilascia acqua: lavora con spianatoia e mani ben infarinate, senza rimpastare, e rifai la prova. Servirà un po' più farina, quindi verranno leggermente meno soffici.",
      "**Non riscaldare gnocchi già cotti:** diventano molli. Meglio congelarne una parte cruda e cuocerla al momento."
    ]}
  ],
  varianti: {"vegano": {"voci": {"0.2": null, "1.0": {"q": 4, "u": "cucchiaio", "n": "olio extravergine", "i": "olio-evo"}, "1.2": null}, "passi": {"2": "**Fai una conca, metti il sale e circa 200 g di farina e impasta velocemente** con la punta delle dita e un tarocco o una spatola, portando la farina verso il centro. Bastano 1–2 minuti: più lo lavori, più gli gnocchi diventano duri. Senza uovo l'impasto è più delicato, quindi lavoralo con ancora più leggerezza. È giusto quando è morbido, liscio, appena appiccicoso.", "6": "**Scalda l'olio a fuoco medio con la salvia** finché le foglie sono croccanti (circa 2 minuti): l'olio prende il profumo della salvia.", "7": "**Cuoci gli gnocchi in abbondante acqua salata, pochi alla volta.** Quando vengono a galla aspetta 20–30 secondi e scolali con la schiumarola direttamente nell'olio alla salvia.", "8": "**Salta 30 secondi con un cucchiaio di acqua di cottura**, che lega l'olio in un condimento cremoso, e servi con pepe nero. In alternativa condiscili con il sugo di pomodoro."}, "differenze": ["Senza uovo gli gnocchi sono più morbidi ma più fragili: la prova di cottura diventa ancora più importante.", "Olio e salvia al posto di burro e parmigiano danno un condimento più leggero; il sugo di pomodoro è l'alternativa più ricca."]}},
  rimedi: [
    "**Si sfaldano in cottura.** Impasto troppo morbido: aggiungi poca farina alla volta e rifai la prova. **Per evitarlo:** patate ben asciutte e prova sempre un gnocco prima di formarli tutti.",
    "**Duri o gommosi.** Troppa farina o impasto lavorato troppo; non si recuperano. **Per la prossima volta:** patate più asciutte e impasto veloce.",
    "**Si attaccano tra loro sul vassoio.** Più farina, non sovrapporli, e cuocili o congelali entro un'ora.",
    "**Burro nero e amaro.** È bruciato: rifallo a fuoco medio; deve profumare di nocciola."
  ],
  adattare: [
    "**Senza uovo** sono più morbidi ma più delicati; con l'uovo tengono meglio la cottura.",
    "**Patate al forno:** invece di lessarle, cuocile intere su un letto di sale grosso a 200 °C per circa 1 ora. Vengono più asciutte, e serve ancora meno farina.",
    "**Al ragù:** è un classico. Tieni il ragù caldo e morbido (allungalo con un mestolo di acqua di cottura), scola gli gnocchi direttamente in padella e mescolali 30 secondi scuotendo la padella, perché sono fragili. Burro e salvia fanno risaltare il sapore della patata; il ragù è più ricco.",
    "**Altri condimenti:** il sugo di pomodoro delle {r:polpette-ricotta-spinaci|polpette}, pesto, gorgonzola sciolto con un po' di latte.",
    "**Dosi:** circa 250 g di patate a persona; la farina è circa un quarto del peso delle patate, ma decide la prova."
  ]
},
{
  id: "polpette-ricotta-spinaci",
  titolo: "Polpette di ricotta e spinaci al sugo di pomodoro",
  categoria: "secondi", cucina: "italiana", dieta: "vegetariano",
  tecnica: "Il sugo di pomodoro di base e gli impasti delicati",
  tecniche: ["sugo-di-pomodoro", "impasti-di-legumi", "congelare-preparazioni"],
  tempi: { prep: "30 min (più almeno 2–3 ore per scolare la ricotta)", cottura: "30 min", totale: "circa 1 ora" },
  porzioni: { n: 4, nome: ["persona (5 polpette)", "persone (5 polpette a testa)"] },
  principio: "Un sugo semplice è fatto di pochi ingredienti trattati bene: olio, aglio o cipolla, pomodoro buono, tempo e sale giusto. Le polpette di ricotta sono delicate: cotte direttamente nel sugo restano morbide e prendono sapore, invece di seccarsi in padella.",
  abbinamenti: ["gnocchi-patate-burro-salvia"],
  gruppi: [
    { titolo: "Per le polpette", voci: [
      { q: 500, u: "g", n: "ricotta vaccina intera", i: "ricotta" },
      { q: 300, u: "g", n: "spinaci freschi (o 400 g surgelati)" },
      { q: 80, u: "g", n: "parmigiano grattugiato", i: "formaggi" },
      { q: 1, n: ["uovo", "uova"] },
      { q: 90, u: "g", n: "pangrattato (80–100 g, quanto basta)", i: "pangrattato" },
      { n: "noce moscata, scorza di mezzo limone, sale", i: "agrumi" },
      { n: "farina per rotolarle" }
    ]},
    { titolo: "Per il sugo", voci: [
      { q: 700, u: "g", n: "passata di pomodoro (o pelati schiacciati)", i: "pomodoro" },
      { q: 1, n: ["spicchio d'aglio (o mezza cipolla)", "spicchi d'aglio (o mezze cipolle)"], i: "aglio" },
      { q: 4, u: "cucchiaio", n: "olio extravergine", i: "olio-evo" },
      { n: "qualche foglia di basilico", i: "erbe-fresche" },
      { n: "sale; un pizzico di zucchero solo se il pomodoro è molto acido", i: "sale" }
    ]}
  ],
  passi: [
    "**Scola la ricotta** in un colino a maglie fitte (o foderato con un canovaccio o carta da cucina) sopra una ciotola, coperta, in frigo: almeno 2–3 ore, meglio tutta la notte. Non serve schiacciarla: il siero esce da solo. Più è asciutta, meno pangrattato serve e più le polpette sono morbide.",
    "**Cuoci gli spinaci in padella senza acqua finché appassiscono, poi strizzali fortissimo** e tritali. L'acqua è il nemico: farebbe sfaldare le polpette.",
    "**Mescola ricotta, spinaci, parmigiano, uovo, noce moscata, scorza di limone e sale, poi aggiungi il pangrattato** finché l'impasto si forma senza attaccarsi troppo alle mani. Fai una polpetta di prova e cuocila nel sugo: se si apre, aggiungi pangrattato.",
    "**Forma polpette grandi come una noce e rotolale nella farina.** La farina forma una pellicola che le protegge nel sugo. Mettile in frigo mentre prepari il sugo.",
    "**{t:sugo-di-pomodoro|Sugo}:** scalda l'olio con l'aglio schiacciato a fuoco basso finché è dorato, poi toglilo. Versa il pomodoro, sala e cuoci 15 minuti a fuoco medio, semicoperto: la cottura toglie il sapore di crudo e concentra il pomodoro. Se è aspro, un pizzico di zucchero lo arrotonda.",
    "**Adagia le polpette nel sugo, copri e cuoci 10–12 minuti a fuoco dolce.** Non girarle col cucchiaio: scuoti la padella o versaci sopra il sugo, perché sono fragili finché non si rassodano.",
    "**Finisci con basilico spezzettato e un filo d'olio a crudo.**"
  ],
  extra: [
    { titolo: "Prepararle in anticipo", testo: [
      "**Il sugo** si può fare qualche ora prima e riscaldare; anche il giorno prima, in frigo.",
      "**Le polpette cotte** si conservano in frigo 2–3 giorni in un contenitore chiuso con il loro sugo (mettile in frigo appena tiepide, comunque entro due ore). Si scaldano in padella coperta con un goccio d'acqua, a fuoco dolce, per circa 10 minuti, oppure al microonde.",
      "**Ricotta del supermercato in vaschetta:** va bene, ma è più umida di quella fresca: scolala a lungo (anche tutta la notte) o, se hai poco tempo, strizzala delicatamente nel canovaccio. Scegli quella intera, non la light, che ha più acqua e rende le polpette più fragili."
    ]}
  ],
  rimedi: [
    "**Le polpette si aprono nel sugo.** Impasto troppo umido: per le prossime aggiungi pangrattato e ripassale nella farina; quelle aperte diventano un ottimo sugo per la pasta. **Per evitarlo:** ricotta e spinaci ben scolati e polpetta di prova.",
    "**Sugo troppo acido.** Qualche minuto di cottura in più o un pizzico di zucchero.",
    "**Sugo troppo liquido.** Fallo restringere scoperto prima di mettere le polpette."
  ],
  adattare: [
    "**Il sugo base** serve anche per pasta, gnocchi e parmigiane. Con la cipolla è più dolce e rotondo; con l'aglio più profumato e leggero.",
    "**Polpette in bianco:** rosolale in padella con un filo d'olio e servile con la {r:salsa-yogurt-limone|salsa allo yogurt} o la {r:salsa-verde|salsa verde}.",
    "**Altre verdure:** bietole o cime di rapa al posto degli spinaci, sempre ben strizzate.",
    "**Con gli {r:gnocchi-patate-burro-salvia|gnocchi}:** il sugo avanzato condisce benissimo anche gli gnocchi."
  ]
}
];
