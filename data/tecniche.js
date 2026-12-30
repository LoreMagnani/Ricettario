/*
  TECNICHE E PRINCIPI
  tipo: "principio" (concetti generali) | "tecnica" (come si fa qualcosa)
  Campi: id, tipo, titolo, sintesi, perche [paragrafi], come [passi], segnali [come capire che ci sei], errori [errori comuni], adattare [varianti]
  Nei testi: **grassetto**, {t:id|testo}, {i:id|testo}, {r:id|testo}
*/
window.TECNICHE = [

/* ============================ PRINCIPI ============================ */
{
  id: "calore-secco", tipo: "principio",
  titolo: "Calore alto e secco = sapore",
  sintesi: "L'acqua è nemica della crosta: finché c'è acqua, il cibo cuoce al vapore e non si colora.",
  perche: [
    "L'acqua non supera i 100 °C. Finché un cibo rilascia acqua in padella o in teglia, la sua superficie resta intorno a quella temperatura e cuoce al vapore.",
    "Le reazioni che danno colore e sapore di tostato (la reazione di Maillard e la caramellizzazione degli zuccheri) partono solo sopra i 140 °C circa, cioè quando la superficie è asciutta.",
    "Ogni trucco per ottenere una crosta (asciugare, strizzare, non affollare la padella, preriscaldare la teglia) serve a far sparire l'acqua il prima possibile."
  ],
  come: [
    "**Asciuga** quello che va rosolato: verdure lavate, ceci sgocciolati, tofu.",
    "**Non affollare:** un solo strato, con spazio tra i pezzi. Se non ci stanno, cuoci in due volte.",
    "**Scalda prima** la padella o la teglia, così il calore arriva subito.",
    "**Non toccare** nei primi minuti: la crosta si forma solo se il cibo resta fermo a contatto col calore.",
    "**Strizza** quello che è pieno d'acqua, come le patate grattugiate."
  ],
  segnali: [
    "Senti sfrigolare, non bollire.",
    "Il pezzo si stacca da solo dalla padella quando la crosta è formata.",
    "Se si forma un fondo di liquido, è troppo pieno o troppo freddo: alza il fuoco o togli qualche pezzo."
  ],
  errori: [
    "Salare all'inizio ciò che deve rosolare: il sale tira fuori l'acqua (vedi {t:tempo-del-sale|il tempo del sale}).",
    "Coprire con il coperchio: il vapore resta dentro."
  ],
  adattare: [
    "Vale per tutto: verdure arrosto, funghi, ceci croccanti, {r:rosti-patate|rösti}, tofu, carne."
  ]
},
{
  id: "spezie-nel-grasso", tipo: "principio",
  titolo: "Le spezie si attivano nel grasso",
  sintesi: "Gran parte degli aromi di spezie ed erbe secche si scioglie nell'olio, non nell'acqua: scaldale 30–60 secondi nel grasso prima dei liquidi.",
  perche: [
    "Molte molecole aromatiche sono solubili nei grassi. Scaldate nell'olio si liberano e si distribuiscono in tutto il piatto; buttate nell'acqua restano in parte “chiuse”.",
    "Il calore asciutto le tosta e ne sviluppa il profumo. Ma è un equilibrio: le spezie in polvere hanno tanta superficie e bruciano in pochi secondi, diventando amare."
  ],
  come: [
    "**Semi interi per primi** (cumino, senape, coriandolo): nell'olio caldo per 30–40 secondi, finché profumano o scoppiettano.",
    "**Poi gli aromatici freschi** (cipolla, aglio, zenzero).",
    "**Poi le polveri** (curcuma, paprika, coriandolo in polvere) per 30 secondi, a fuoco medio-basso, con un goccio d'acqua se attaccano.",
    "**Alla fine le spezie delicate** (garam masala, erbe fresche): il loro profumo si perderebbe con la cottura lunga."
  ],
  segnali: [
    "Il profumo cambia e si fa intenso in pochi secondi: è il momento di andare avanti.",
    "Se fumano o si scuriscono troppo, sono bruciate: meglio ricominciare, l'amaro non si corregge."
  ],
  errori: [
    "Paprika nell'olio bollente: brucia subito. Aggiungila a fuoco spento o con il pomodoro.",
    "Spezie in polvere all'inizio di una cottura lunga in padella asciutta (es. ceci croccanti): vanno alla fine."
  ],
  adattare: [
    "Il {r:zuppa-lenticchie-rosse|burro alla paprika} della zuppa turca è la stessa idea usata come condimento finale: si chiama “tempering” o tadka nella cucina indiana.",
    "Anche le erbe secche (origano, timo) beneficiano di 30 secondi nel grasso."
  ]
},
{
  id: "acido-alla-fine", tipo: "principio",
  titolo: "L'acido alla fine",
  sintesi: "Limone, lime o aceto aggiunti a fuoco spento ravvivano un piatto che sembra piatto.",
  perche: [
    "L'acidità “accende” gli altri sapori e alleggerisce i grassi: un piatto ricco e corretto di sale può comunque sembrare spento, e spesso gli manca solo acido.",
    "L'acido aggiunto in cottura si attenua e perde il suo profumo fresco; aggiunto alla fine resta vivo."
  ],
  come: [
    "Spegni il fuoco, aggiungi qualche goccia di limone o di aceto, mescola e assaggia.",
    "Aggiungine poco alla volta: deve sentirsi come freschezza, non come sapore di limone.",
    "La scorza dà il profumo dell'agrume senza acidità; il succo dà l'acidità."
  ],
  segnali: [
    "Il piatto “si apre”: i sapori diventano più distinti.",
    "Se diventa aspro, compensa con un po' di grasso (olio, burro, yogurt) o un pizzico di dolce."
  ],
  errori: [
    "Usare l'acido per correggere un piatto insipido: prima controlla il sale."
  ],
  adattare: [
    "Fonti di acido: limone, lime, arancia, aceti, yogurt, {i:sumac|sumac}, pomodoro, {r:cipolla-in-salamoia|cipolla in salamoia}, capperi."
  ]
},
{
  id: "tempo-del-sale", tipo: "principio",
  titolo: "Il sale ha un suo tempo",
  sintesi: "Messo prima fa uscire l'acqua (utile per stufare e per i soffritti); messo dopo lascia la crosta (funghi, arrosti, verdure saltate).",
  perche: [
    "Il sale richiama acqua dalle cellule per osmosi. Sulle verdure crude o in cottura, in pochi minuti le fa “sudare”.",
    "Se vuoi ammorbidire e far uscire i succhi (porri stufati, soffritto, cipolla), è un aiuto. Se vuoi rosolare, è un ostacolo: l'acqua che esce impedisce la crosta (vedi {t:calore-secco|calore secco})."
  ],
  come: [
    "**Sale all'inizio:** stufati, soffritti, verdure da appassire, salamoie.",
    "**Sale alla fine:** funghi, zucchine saltate, ceci croccanti, verdure arrosto.",
    "**Sale per togliere acqua prima di cuocere:** patate per {r:rosti-patate|rösti}, zucchine a nastro, cetrioli. Sala, aspetta 5–15 minuti, poi strizza o tampona.",
    "**Sale nelle vinaigrette:** scioglilo nell'aceto prima dell'olio, perché nell'olio non si scioglie."
  ],
  segnali: [
    "Le verdure salate in anticipo diventano lucide e bagnate in pochi minuti.",
    "Se la padella si riempie di liquido, il sale è arrivato troppo presto."
  ],
  errori: [
    "Salare la feta, il parmigiano, la soia o il miso senza assaggiare: sono già salati."
  ],
  adattare: [
    "Acqua della pasta: una buona regola è circa 10 g di sale per litro."
  ]
},
{
  id: "equilibrio-dei-sapori", tipo: "principio",
  titolo: "L'equilibrio dei sapori",
  sintesi: "Ogni cucina bilancia gli stessi gusti (salato, acido, dolce, amaro, umami) con ingredienti diversi. Assaggia sempre e chiediti cosa manca.",
  perche: [
    "Un piatto riuscito non ha un sapore che domina sugli altri: il grasso è bilanciato dall'acido, l'amaro dal dolce, il salato dà profondità.",
    "Scoprire una nuova cucina significa capire quale ingrediente fa quale lavoro. Per esempio, il sapido-umami è il parmigiano in Italia, la salsa di soia in Cina, il miso in Giappone, la feta in Grecia; l'acido è il limone, l'aceto di riso, il lime o il sumac."
  ],
  come: [
    "Assaggia prima di servire e chiediti: **è piatto?** Di solito manca sale. **È pesante?** Manca acido. **È aspro o amaro?** Aggiungi un po' di dolce o di grasso. **È “vuoto”?** Manca umami (formaggio, soia, miso, concentrato di pomodoro, acciughe, funghi secchi).",
    "Correggi una cosa alla volta, con piccole dosi, e riassaggia."
  ],
  segnali: [
    "Ogni boccone ha più di un sapore, e il secondo morso non stanca."
  ],
  errori: [
    "Aggiungere sale quando manca acido (e viceversa): il piatto diventa solo più salato."
  ],
  adattare: [
    "Tabella rapida: **italiana** parmigiano · limone · basilico/menta; **cinese** soia · aceto di riso · sesamo, zenzero; **giapponese** miso, soia · aceto di riso · mirin, zenzero; **greca** feta · limone · aneto, origano; **messicana** formaggio salato · lime, cipolla in salamoia · coriandolo, origano; **mediorientale** tahina · limone, sumac · prezzemolo, menta, coriandolo; **indiana** sale · lime, pomodoro · cumino, coriandolo, garam masala."
  ]
},
{
  id: "mise-en-place", tipo: "principio",
  titolo: "Mise en place: tutto pronto prima del fuoco",
  sintesi: "Taglia, misura e prepara tutto prima di accendere: nelle cotture veloci non c'è tempo per farlo dopo.",
  perche: [
    "Un saltato o un soffritto speziato si giocano in secondi: mentre cerchi un ingrediente, l'aglio brucia.",
    "Preparare tutto prima rende anche più facile assaggiare e correggere con calma."
  ],
  come: [
    "Leggi tutta la ricetta prima di iniziare.",
    "Taglia e metti in ciotoline gli ingredienti nell'ordine in cui entrano in padella.",
    "Prepara salse e miscele di spezie in anticipo."
  ],
  segnali: [
    "Durante la cottura hai le mani libere per mescolare e assaggiare."
  ],
  errori: [
    "Iniziare a scaldare l'olio e poi tagliare la cipolla."
  ],
  adattare: [
    "Nelle cotture lunghe (stufati, ragù) puoi tagliare mentre qualcosa cuoce: organizzati sui tempi morti."
  ]
},

{
  id: "cucina-senza-glutine", tipo: "principio",
  titolo: "Cucinare per chi è celiaco",
  sintesi: "Molti piatti sono naturalmente senza glutine; il rischio sta nei prodotti confezionati e nella contaminazione in cucina.",
  perche: [
    "Per una persona celiaca anche piccole tracce di glutine fanno male: non basta togliere pane e pasta, bisogna evitare che il glutine arrivi nel piatto per altre strade.",
    "Contengono glutine frumento (e farro, kamut), orzo e segale, e tutto ciò che ne deriva: farine, pangrattato, pasta, cous cous, malto d'orzo. Sono invece naturalmente senza glutine riso, mais, patate, legumi, grano saraceno, quinoa e miglio."
  ],
  come: [
    "**Controlla le etichette** dei prodotti confezionati, soprattutto brodi, dadi, salse, spezie miste, legumi secchi, salsa di soia (di solito contiene frumento; esiste il tamari senza glutine). Cerca la dicitura “senza glutine”.",
    "**Pulisci prima** pentole, taglieri, mestoli e piano di lavoro; non usare la stessa acqua, lo stesso colino o lo stesso olio usati per pasta, pane o fritture impanate.",
    "**Niente legno già usato:** taglieri, cucchiai e mestoli di legno sono porosi e nelle fessure trattengono residui di farina, pane e pasta che il lavaggio non toglie. Usa acciaio, silicone o plastica, oppure utensili di legno riservati solo alla cucina senza glutine.",
    "**Cucina prima** il piatto senza glutine, e tienilo coperto e separato.",
    "**Al momento di servire** niente crostini, pane o formaggi grattugiati da confezioni aperte e “condivise” con il pane."
  ],
  segnali: [
    "Ogni ingrediente confezionato del piatto ha la dicitura “senza glutine” o è naturalmente privo di glutine e non lavorato."
  ],
  errori: [
    "Usare il tagliere o il mestolo di legno di tutti i giorni.",
    "Pensare che basti togliere la pasta: il glutine si nasconde in dadi, salse, panature, farine usate per infarinare o addensare.",
    "Infarinare o legare con farina di frumento: usa amido di mais, fecola di patate o farina di riso."
  ],
  adattare: [
    "Molte ricette del ricettario si adattano facilmente: la besciamella con farina di riso o amido di mais, le panature con farina di mais o pangrattato senza glutine.",
    "In caso di dubbi su un prodotto o su una persona con celiachia grave, vale l'indicazione di chi la segue (medico o associazione dei celiaci)."
  ]
},

/* ============================ TECNICHE ============================ */
{
  id: "saltare", tipo: "tecnica",
  titolo: "Saltare in padella (e nel wok)",
  sintesi: "Fuoco alto, padella non affollata, pezzi piccoli e movimento: cotture di pochi minuti che rosolano senza stufare.",
  perche: [
    "Con il fuoco al massimo l'acqua che esce dalle verdure evapora subito, e la superficie rosola invece di bollire (vedi {t:calore-secco|calore secco}).",
    "I pezzi piccoli e regolari cuociono tutti nello stesso tempo."
  ],
  come: [
    "Prepara tutto prima ({t:mise-en-place|mise en place}).",
    "Scalda la padella vuota, poi l'olio finché quasi fuma.",
    "Metti gli ingredienti in un solo strato; lasciali fermi 1–2 minuti, poi muovi.",
    "Cuoci separatamente gli ingredienti con tempi diversi e riuniscili alla fine.",
    "Gli aromatici (aglio, zenzero, cipollotto) vanno per ultimi, 30 secondi: bruciano in fretta."
  ],
  segnali: [
    "Sfrigolio forte e continuo; le verdure si colorano ai bordi e restano brillanti."
  ],
  errori: [
    "Troppa roba in padella: la temperatura crolla e tutto stufa.",
    "Fuoco medio: cuoce troppo a lungo e si ammoscia."
  ],
  adattare: [
    "Verdure dure (broccoli, carote) in pezzi più piccoli o sbollentate un minuto prima.",
    "Il riso del giorno prima, freddo e asciutto, si salta senza incollarsi."
  ]
},
{
  id: "arrostire", tipo: "tecnica",
  titolo: "Arrostire in forno",
  sintesi: "Forno caldo (200–220 °C), teglia preriscaldata, pezzi in un solo strato: verdure dorate fuori e tenere dentro.",
  perche: [
    "Il calore secco del forno concentra gli zuccheri delle verdure e le caramella. Serve però spazio: ammassate, si cuociono a vapore."
  ],
  come: [
    "Preriscalda il forno con dentro la teglia.",
    "Taglia pezzi di misura simile, con almeno un lato piatto: più superficie a contatto, più crosta.",
    "Condisci con olio (meglio se speziato prima, vedi {t:spezie-nel-grasso|spezie nel grasso}) e sale.",
    "Stendi in un solo strato, lato piatto in basso, e gira una volta a metà cottura."
  ],
  segnali: [
    "Bordi bruniti, interno tenero ma non molle."
  ],
  errori: [
    "Teglia fredda o troppo piena.",
    "Verdure bagnate dopo il lavaggio."
  ],
  adattare: [
    "Funziona con cavolfiore, broccoli, carote, patate, cipolle, finocchi, zucca. Le verdure più acquose (zucchine, peperoni) vogliono più spazio e forno più caldo."
  ]
},
{
  id: "soffritto", tipo: "tecnica",
  titolo: "Il soffritto",
  sintesi: "Cipolla (e spesso carota e sedano) tritati e cotti piano nel grasso: la base dolce di zuppe, ragù, risotti e curry.",
  perche: [
    "Cotta piano con un pizzico di sale, la cipolla perde l'acqua e il pungente e sviluppa dolcezza. Più va avanti e si colora, più il sapore diventa profondo e tostato.",
    "Il grasso del soffritto è anche il veicolo per le spezie e per il concentrato di pomodoro, che si “tosta” e diventa più ricco."
  ],
  come: [
    "Trita fine e in modo regolare.",
    "Grasso a fuoco medio-basso, poi le verdure con un pizzico di sale ({t:tempo-del-sale|il sale all'inizio} le fa appassire).",
    "Mescola ogni tanto: 5 minuti per una cipolla trasparente e delicata (risotto), 8–10 per un soffritto morbido e appena dorato (zuppe, ragù), di più per una doratura profonda (curry)."
  ],
  segnali: [
    "Trasparente = dolce e delicato; dorato = più profondo; marrone scuro ai bordi = rischio amaro."
  ],
  errori: [
    "Fuoco alto: la cipolla brucia fuori e resta cruda dentro.",
    "Aglio dall'inizio insieme alla cipolla: cuoce più in fretta e brucia; aggiungilo a metà."
  ],
  adattare: [
    "Varianti: scalogno (più delicato), porro, cipollotto. Nel curry al soffritto si aggiungono zenzero e spezie."
  ]
},
{
  id: "stufare", tipo: "tecnica",
  titolo: "Stufare",
  sintesi: "Cottura lenta, coperta e a fuoco basso, con poco grasso e il sale all'inizio: le verdure diventano morbide e dolci senza colorarsi.",
  perche: [
    "Il coperchio trattiene il vapore e il sale fa uscire i succhi: la verdura cuoce nella sua stessa acqua e gli zuccheri si concentrano senza bruciare."
  ],
  come: [
    "Burro o olio a fuoco basso, verdura tagliata, sale subito.",
    "Copri e cuoci 15–25 minuti mescolando ogni tanto.",
    "Se serve una verdura asciutta (per una torta salata), togli il coperchio negli ultimi minuti e fai evaporare."
  ],
  segnali: [
    "La verdura è morbidissima, quasi cremosa, e non ha preso colore."
  ],
  errori: [
    "Fuoco troppo alto: attacca e si colora.",
    "Usarla subito ancora bagnata in un ripieno: rende la base molle."
  ],
  adattare: [
    "Porri, cipolle, finocchi, cavoli, peperoni. Si possono preparare il giorno prima."
  ]
},
{
  id: "brasare", tipo: "tecnica",
  titolo: "Brasare",
  sintesi: "Prima si costruisce il sapore (rosolatura, soffritto, spezie), poi si cuoce coperto in poco liquido a fuoco dolce.",
  perche: [
    "La prima fase crea i sapori tostati che il liquido da solo non darebbe. La seconda, lenta e coperta, cuoce in modo uniforme e fa passare i sapori dal liquido agli ingredienti e viceversa."
  ],
  come: [
    "Costruisci la base: soffritto, spezie a strati, eventualmente pomodoro finché si addensa.",
    "Aggiungi gli ingredienti principali e il liquido (brodo, latte di cocco, acqua) fino a coprirli a metà o poco più.",
    "Copri e cuoci a fuoco dolce: deve sobbollire appena.",
    "A fine cottura aggiungi gli aromi delicati e {t:acido-alla-fine|l'acido}."
  ],
  segnali: [
    "Gli ingredienti sono teneri ma interi; il liquido si è un po' ristretto e ha sapore."
  ],
  errori: [
    "Bollire forte: le verdure si sfaldano e il liquido evapora."
  ],
  adattare: [
    "Curry, spezzatini, verdure brasate (finocchi con brodo e agrumi), legumi in umido."
  ]
},
{
  id: "vellutate", tipo: "tecnica",
  titolo: "Vellutate e creme di verdure",
  sintesi: "Soffritto delicato, verdura, brodo a filo, frullatura con olio a crudo e un elemento intero per contrasto.",
  perche: [
    "Il corpo della vellutata viene dall'amido (patate, legumi) o dalle fibre della verdura frullata; il sapore dal soffritto, dal brodo e dagli aromi.",
    "Frullare l'olio a crudo nella crema lo emulsiona: la vellutata diventa più lucida e profumata, senza panna.",
    "Una crema da sola stanca al terzo cucchiaio: un elemento intero e croccante (legumi, crostini, semi tostati, funghi rosolati) dà contrasto."
  ],
  come: [
    "Stufa piano scalogno o cipolla nell'olio.",
    "Aggiungi la verdura tagliata sottile o a pezzi piccoli, così cuoce in fretta e in modo uniforme.",
    "Copri **a filo** con brodo caldo: troppo liquido dà una crema acquosa; si può sempre allungare dopo.",
    "Cuoci finché la verdura si schiaccia con un cucchiaio.",
    "Frulla con aromi e olio a crudo; regola la densità con brodo caldo e assaggia di sale.",
    "Servi con un elemento intero, un filo d'olio e pepe."
  ],
  segnali: [
    "La crema vela il cucchiaio e scende lenta, liscia e lucida."
  ],
  errori: [
    "Troppo brodo all'inizio.",
    "Frullare a lungo le patate: liberano troppo amido e la crema diventa collosa. Frulla il giusto.",
    "Frullare molto caldo in un frullatore a bicchiere chiuso: il vapore spinge il coperchio. Meglio il minipimer, o il bicchiere riempito a metà con il tappo aperto e coperto da un canovaccio."
  ],
  adattare: [
    "Cavolfiore e patate, porri e patate, piselli e menta, ceci e rosmarino: stessa tecnica, cambia la verdura.",
    "Per una crema più ricca senza panna: una patata in più o un cucchiaio di parmigiano; per una versione vegana, solo olio extravergine."
  ]
},
{
  id: "cuocere-legumi-secchi", tipo: "tecnica",
  titolo: "Cuocere i legumi secchi",
  sintesi: "Ammollo quando serve, partenza da acqua fredda, fuoco dolce, aromi in pentola; il sale quando preferisci, ma di solito alla fine.",
  perche: [
    "I legumi secchi devono riassorbire acqua prima di ammorbidirsi. Quelli grandi (ceci, fagioli) hanno bisogno di ammollo; lenticchie e piselli spezzati no.",
    "Partire da acqua fredda li porta a cuocere in modo uniforme, dall'esterno al centro.",
    "Il bollore forte li sbatte e ne rompe la buccia: per legumi interi serve un sobbollire leggero."
  ],
  come: [
    "Sciacqua sempre i legumi; metti in ammollo ceci e fagioli per 12–24 ore in abbondante acqua fredda.",
    "Coprili di acqua fredda abbondante con aromi (alloro, aglio, rosmarino, salvia).",
    "Porta a bollore piano e abbassa: devono sobbollire appena, semicoperti.",
    "Tempi indicativi: lenticchie piccole 20–30 min; lenticchie rosse 15–20 min (si sfaldano); ceci e fagioli ammollati 1–2 ore.",
    "Sala verso la fine e lasciali qualche minuto nel loro liquido, che li insaporisce."
  ],
  segnali: [
    "Schiacciati tra lingua e palato sono cremosi dentro, senza farinosità, e la buccia è morbida."
  ],
  errori: [
    "Bollore forte con legumi che devono restare interi.",
    "Buttare il liquido di cottura: è pieno di amido e sapore, utile per legare creme e zuppe."
  ],
  adattare: [
    "Sul sale c'è un dibattito: la regola tradizionale è salare alla fine, ma salare prima non indurisce i legumi come si dice. Alla fine resta comodo per dosarlo meglio.",
    "Si cuociono in quantità e si congelano nel loro liquido, porzionati."
  ]
},
{
  id: "marinatura", tipo: "tecnica",
  titolo: "Marinatura",
  sintesi: "Un bagno di sale, acido, grasso e aromi prima della cottura: insaporisce soprattutto la superficie, e solo il sale penetra davvero.",
  perche: [
    "**Il sale** è l'unico ingrediente della marinata che entra in profondità: richiama acqua, scioglie in parte le proteine e le rende più succose in cottura (è il principio della salamoia).",
    "**L'acido** (limone, aceto, vino, yogurt) lavora solo in superficie: in tempi brevi la ammorbidisce e la insaporisce, ma se resta troppo a lungo la “cuoce” e la rende farinosa o stopposa. Lo yogurt è il più delicato, per questo è usato tanto nelle marinate indiane.",
    "**L'olio** trasporta gli aromi che si sciolgono nel grasso (aglio, erbe, spezie), come nel principio delle {t:spezie-nel-grasso|spezie nel grasso}.",
    "**Zuccheri** (miele, soia, mirin) aiutano la doratura, ma bruciano in fretta.",
    "Alcuni frutti crudi (ananas, kiwi, papaya) contengono enzimi che sciolgono le proteine: pochi minuti ammorbidiscono, ore rendono la carne pastosa."
  ],
  come: [
    "Componi la marinata: sale (o salsa di soia), un acido, un grasso, aromi. Una base: 3 parti di olio, 1 di acido, sale, aglio, erbe o spezie.",
    "Metti l'alimento in un contenitore o in un sacchetto chiuso, ben avvolto dalla marinata, e tienilo **in frigo**, girandolo ogni tanto.",
    "Tempi indicativi: pesce e gamberi 15–30 minuti; pollo a pezzi 2–12 ore; manzo e maiale 4–24 ore; tofu e verdure da 30 minuti a 2 ore. Con marinate molto acide o con enzimi, tempi più brevi.",
    "Prima di cuocere **scola e asciuga bene**: un pezzo bagnato non rosola (vedi {t:calore-secco|calore secco}).",
    "Se vuoi usare la marinata come salsa, mettine da parte una porzione prima di immergere l'alimento crudo, oppure falla bollire per qualche minuto."
  ],
  segnali: [
    "La superficie ha preso colore e profumo; il pesce non deve diventare opaco come se fosse cotto (succede con troppo acido)."
  ],
  errori: [
    "Marinare a lungo in molto acido: la superficie diventa farinosa o gommosa.",
    "Marinare a temperatura ambiente: sempre in frigo.",
    "Usare come salsa la marinata in cui è stata la carne cruda senza farla bollire.",
    "Cuocere il pezzo ancora gocciolante: bolle invece di rosolare."
  ],
  adattare: [
    "**Marinatura a secco:** sale e spezie strofinati sulla superficie e lasciati riposare in frigo (anche scoperti, per asciugare la pelle del pollo). Dà più crosta di una marinata liquida.",
    "**Per il tofu** la marinata funziona meglio dopo averlo pressato: assorbe di più. Le glasse (vedi {t:glassare|glassare}) sono un'alternativa più rapida.",
    "**Verdure:** zucchine, melanzane e funghi in olio, limone, aglio ed erbe per 30 minuti prima della griglia."
  ]
},
{
  id: "impasto-gnocchi", tipo: "tecnica",
  titolo: "Impasto degli gnocchi di patate",
  sintesi: "Patate farinose cotte con la buccia, passate calde e lasciate sfumare, il minimo di farina e un impasto veloce: gnocchi soffici.",
  perche: [
    "La patata porta amido e acqua; la farina lega. Più acqua resta nella patata, più farina serve, e la farina in eccesso rende gli gnocchi duri.",
    "Lavorare a lungo sviluppa il glutine della farina: l'impasto diventa elastico e gli gnocchi gommosi.",
    "Frullare o schiacciare a freddo rompe le cellule della patata e libera l'amido: l'impasto diventa colloso."
  ],
  come: [
    "Patate farinose, lessate con la buccia partendo da acqua fredda (o cotte al forno).",
    "Pelate e passate allo schiacciapatate ancora calde; lasciate sfumare qualche minuto.",
    "Farina circa un quarto del peso delle patate, aggiunta un po' alla volta; impasto di 1–2 minuti.",
    "Prova un gnocco in acqua bollente prima di formarli tutti.",
    "Cilindri di 2 cm, tocchetti di 2 cm, vassoio infarinato; cottura o congelamento entro un'ora."
  ],
  segnali: [
    "Impasto morbido, liscio, appena appiccicoso; il gnocco di prova tiene la forma e sale a galla in 1–2 minuti."
  ],
  errori: [
    "Patate a pasta gialla o lessate senza buccia: troppa acqua.",
    "Aggiungere farina all'impasto invece che a mani e spianatoia.",
    "Lasciare gli gnocchi crudi in frigo per ore."
  ],
  adattare: [
    "Lo stesso principio vale per gnocchi di zucca, di ricotta o di spinaci: più acqua ha l'ingrediente, più va asciugato prima."
  ]
},
{
  id: "sugo-di-pomodoro", tipo: "tecnica",
  titolo: "Il sugo di pomodoro di base",
  sintesi: "Olio aromatizzato con aglio o cipolla, pomodoro, sale e 15–20 minuti di cottura: la base di mille piatti.",
  perche: [
    "L'olio scaldato con l'aglio (o la cipolla) ne prende l'aroma e lo porta in tutto il sugo.",
    "La cottura fa evaporare l'acqua, concentra il pomodoro e toglie il sapore di crudo; il sale va dall'inizio perché si distribuisca.",
    "Il pomodoro è acido: un pizzico di zucchero, o la dolcezza della cipolla, lo arrotonda quando serve."
  ],
  come: [
    "Olio a fuoco basso con aglio schiacciato (toglilo quando è dorato) o cipolla tritata appassita.",
    "Passata o pelati schiacciati, sale, cottura a fuoco medio semicoperta per 15–20 minuti.",
    "A fine cottura basilico spezzettato e olio a crudo."
  ],
  segnali: [
    "Il sugo si è ristretto, ha un colore più scuro e l'olio comincia ad affiorare ai bordi."
  ],
  errori: [
    "Aglio bruciato: amaro in tutto il sugo.",
    "Troppa cottura con il basilico dentro: perde il profumo."
  ],
  adattare: [
    "Con la cipolla è più dolce e rotondo, con l'aglio più leggero e profumato.",
    "Base per pasta, gnocchi, polpette, parmigiane; con capperi e olive diventa una puttanesca, con peperoncino un'arrabbiata."
  ]
},
{
  id: "congelare-preparazioni", tipo: "tecnica",
  titolo: "Congelare e preparare in anticipo",
  sintesi: "Alcune preparazioni si congelano crude e si cuociono da surgelate (gnocchi, polpette, medaglioni); altre si cuociono e si scaldano (sughi, zuppe, polpette nel sugo).",
  perche: [
    "Congelare in fretta, a pezzi separati, forma cristalli di ghiaccio piccoli che danneggiano meno la struttura.",
    "Cuocere da surgelato evita che il pezzo si scongeli lentamente rilasciando acqua e diventando molle."
  ],
  come: [
    "Pezzi distanziati su un vassoio infarinato o con carta forno, in freezer finché sono duri (circa 1 ora), poi in un sacchetto chiuso.",
    "Etichetta con nome e data; la maggior parte delle preparazioni di casa sta bene 1–3 mesi.",
    "Gnocchi: da surgelati in acqua bollente, in più volte. Sughi e zuppe: scongelamento in frigo o direttamente in pentola a fuoco dolce.",
    "Avanzi cotti: in frigo entro due ore dalla cottura, in contenitori chiusi."
  ],
  segnali: [
    "I pezzi sul vassoio sono duri e non si attaccano più tra loro: si possono insacchettare."
  ],
  errori: [
    "Mettere in freezer pezzi ammucchiati: diventano un blocco unico.",
    "Scongelare gnocchi o polpette crude prima di cuocerle: si sfaldano."
  ],
  adattare: [
    "Il sugo di pomodoro, il ragù, le vellutate, il brodo e i legumi cotti si congelano benissimo in porzioni."
  ]
},
{
  id: "tostare", tipo: "tecnica",
  titolo: "Tostare a secco",
  sintesi: "Pochi minuti in padella asciutta trasformano semi, frutta secca, pangrattato e spezie intere: più profumo, niente sapore di crudo.",
  perche: [
    "Il calore libera gli oli aromatici e innesca la doratura: noci, sesamo e pangrattato passano da neutri a tostati e profumati."
  ],
  come: [
    "Padella asciutta (o con un filo d'olio per il pangrattato) a fuoco medio.",
    "Muovi spesso: 2–4 minuti.",
    "Togli subito dalla padella calda, che continuerebbe a cuocerli."
  ],
  segnali: [
    "Profumo intenso e colore appena più scuro. Dal tostato al bruciato passano pochi secondi."
  ],
  errori: [
    "Allontanarsi dalla padella."
  ],
  adattare: [
    "Semi di cumino tostati e poi pestati profumano più di quelli in polvere comprati.",
    "Il pangrattato tostato con un po' d'olio e sale è un “crumble” salato per pasta e verdure."
  ]
},
{
  id: "mantecare", tipo: "tecnica",
  titolo: "Mantecare",
  sintesi: "Unire amido, grasso e un po' di liquido mescolando energicamente: si forma una crema che lega il piatto.",
  perche: [
    "L'amido rilasciato da pasta e riso fa da legante tra acqua e grasso (burro, olio, formaggio), formando un'emulsione cremosa invece di un condimento che si separa.",
    "Il burro freddo si scioglie lentamente e ha il tempo di legarsi; quello caldo si separerebbe in olio."
  ],
  come: [
    "Tieni da parte acqua di cottura (pasta) o brodo (risotto).",
    "Unisci pasta o riso al condimento con un mestolo di liquido amidoso.",
    "Aggiungi grasso e formaggio (freddi, a fuoco spento per il risotto) e mescola o salta con energia.",
    "Correggi la densità con altro liquido."
  ],
  segnali: [
    "Il condimento è lucido e avvolge, senza pozze d'olio sul fondo. Il risotto si allarga “all'onda” nel piatto."
  ],
  errori: [
    "Scolare la pasta troppo asciutta e buttare l'acqua di cottura.",
    "Mantecare il risotto sul fuoco: il formaggio fila e il burro si separa."
  ],
  adattare: [
    "Vale per cacio e pepe, aglio olio e peperoncino, risotti, pasta risottata."
  ]
},
{
  id: "risotto", tipo: "tecnica",
  titolo: "Il risotto",
  sintesi: "Tostatura, brodo caldo a mestoli, mescolare spesso, mantecatura a fuoco spento: la crema viene dall'amido del riso.",
  perche: [
    "La tostatura indurisce la superficie del chicco, che rilascia l'amido gradualmente e resta al dente.",
    "Lo sfregamento tra i chicchi mentre mescoli stacca l'amido in superficie: è lui che crea la crema.",
    "Il brodo caldo mantiene la cottura costante; quello freddo la blocca a ogni aggiunta."
  ],
  come: [
    "Soffritto delicato (cipolla trasparente).",
    "Riso in padella a fuoco medio, 2–3 minuti, finché i chicchi sono traslucidi e scottano.",
    "Sfuma con il vino.",
    "Brodo caldo un mestolo alla volta, quando il precedente è quasi assorbito, mescolando spesso.",
    "Al dente (16–18 minuti), {t:mantecare|manteca} a fuoco spento con burro freddo e formaggio; copri 2 minuti."
  ],
  segnali: [
    "Chicco morbido fuori con un puntino consistente al centro; si allarga “all'onda”."
  ],
  errori: [
    "Riso lavato: perde l'amido.",
    "Troppo brodo insieme: il riso bolle invece di cuocere per assorbimento."
  ],
  adattare: [
    "Dosi: 80 g di riso a persona, circa quattro volte il peso in brodo.",
    "Verdure tenere (piselli, asparagi) in parte frullate in crema, in parte intere; verdure acquose (zucchine) rosolate a parte e aggiunte alla fine."
  ]
},
{
  id: "pasta-risottata", tipo: "tecnica",
  titolo: "Pasta risottata",
  sintesi: "La pasta corta cuoce nel condimento aggiungendo brodo come per un risotto: tutto l'amido resta in pentola e crea la crema.",
  perche: [
    "Nella cottura classica l'amido finisce nell'acqua che butti. Qui resta nel piatto, che diventa cremoso senza panna."
  ],
  come: [
    "Soffritto, poi tosta la pasta 1–2 minuti.",
    "Aggiungi brodo caldo (circa tre quarti subito), mescola spesso, aggiungi il resto se serve.",
    "Manteca a fuoco spento con formaggio e acido."
  ],
  segnali: [
    "La pasta è al dente e immersa in una crema morbida, non in un brodo."
  ],
  errori: [
    "Pasta lunga: si attacca e cuoce male. Usa formati piccoli."
  ],
  adattare: [
    "Pasta e patate, pasta e ceci, {r:orzo-alla-greca|orzo alla greca}: stessa tecnica."
  ]
},
{
  id: "cuocere-il-riso", tipo: "tecnica",
  titolo: "Cuocere il riso per assorbimento",
  sintesi: "Riso sciacquato, acqua misurata, coperchio e riposo: chicchi sgranati senza scolare.",
  perche: [
    "Sciacquando togli l'amido in superficie che incollerebbe i chicchi. Misurando l'acqua, tutta viene assorbita; il riposo a coperchio chiuso finisce la cottura col vapore."
  ],
  come: [
    "Sciacqua finché l'acqua è limpida.",
    "Basmati o jasmine: 1 parte di riso e 1,5 di acqua, sale, bollore, poi coperto a fuoco minimo 12 minuti.",
    "Spegni e lascia 10 minuti senza aprire; sgrana con una forchetta."
  ],
  segnali: [
    "Sulla superficie compaiono piccoli “crateri” di vapore; il fondo è asciutto."
  ],
  errori: [
    "Aprire il coperchio durante la cottura: il vapore esce."
  ],
  adattare: [
    "Il riso per risotti (Carnaroli) non si sciacqua: lì l'amido serve."
  ]
},
{
  id: "salamoia", tipo: "tecnica",
  titolo: "Salamoia veloce (pickles)",
  sintesi: "Verdura affettata coperta da aceto, acqua, sale e zucchero caldi: in 30 minuti diventa acidula e croccante, senza cuocerla.",
  perche: [
    "L'acido scioglie pian piano le pareti delle cellule e attenua i composti pungenti; sale e zucchero penetrano per osmosi. Il calore iniziale accelera tutto.",
    "Non si cuoce: resterebbe molle. La croccantezza è il punto."
  ],
  come: [
    "Proporzione di base: aceto e acqua in parti uguali, 1 cucchiaio di zucchero e 1 cucchiaino di sale ogni 240 ml circa.",
    "Scalda il liquido finché sale e zucchero si sciolgono, versalo sulla verdura affettata sottile.",
    "Tienila coperta dal liquido, a temperatura ambiente 30–60 minuti, poi in frigo in barattolo chiuso."
  ],
  segnali: [
    "La cipolla rossa diventa fucsia brillante e si ammorbidisce appena."
  ],
  errori: [
    "Verdura non coperta dal liquido: la parte fuori si secca e si scurisce."
  ],
  adattare: [
    "Cipolle, carote, ravanelli, cetrioli, cavolo. Con l'aceto rosso aggiungi un po' di zucchero.",
    "Si aromatizza con pepe in grani, alloro, peperoncino, origano."
  ]
},
{
  id: "emulsioni", tipo: "tecnica",
  titolo: "Emulsioni: tenere insieme olio e acqua",
  sintesi: "Olio e acqua non si mescolano da soli: serve un emulsionante (senape, tahina, pane, amido, tuorlo) e un'aggiunta graduale.",
  perche: [
    "Le goccioline d'olio tendono a riunirsi e a separarsi dall'acqua. Un emulsionante si mette in mezzo e le tiene sospese, così la salsa resta cremosa.",
    "Esempi: la senape nella vinaigrette, le particelle di sesamo nella tahina, la mollica nella salsa verde, l'amido nella mantecatura."
  ],
  come: [
    "Prima la parte acquosa con l'emulsionante e il sale (che si scioglie solo nell'acqua).",
    "Poi l'olio a filo, sbattendo; oppure tutto in un barattolo chiuso da agitare.",
    "Proporzione di partenza per una vinaigrette: 3 parti di olio, 1 di acido."
  ],
  segnali: [
    "La salsa è opaca, uniforme e un po' densa invece che trasparente con goccioline."
  ],
  errori: [
    "Olio tutto in una volta: l'emulsione non parte.",
    "Spaventarsi quando la tahina “impazzisce” con il limone: con l'acqua torna liscia."
  ],
  adattare: [
    "Se si separa, ricomincia con un cucchiaino di senape o d'acqua e aggiungi la salsa a filo."
  ]
},
{
  id: "frittura", tipo: "tecnica",
  titolo: "Frittura",
  sintesi: "Olio abbondante a 175–180 °C, pochi pezzi alla volta, sale subito: croccante fuori, cotto dentro, non unto.",
  perche: [
    "A temperatura giusta l'acqua in superficie evapora subito e forma una barriera di vapore: l'olio non entra e si forma la crosta.",
    "Sotto i 160 °C la crosta non si forma in tempo e il cibo assorbe olio; sopra i 190 °C brucia fuori prima di cuocere dentro."
  ],
  come: [
    "Pentola alta, almeno 5 cm di olio adatto (arachide o girasole alto oleico).",
    "Senza termometro: un pezzetto d'impasto fa subito bollicine vivaci e risale in 2–3 secondi; uno stecchino di legno fa bollicine fitte.",
    "Pochi pezzi alla volta: ognuno raffredda l'olio. Aspetta che torni in temperatura tra un giro e l'altro.",
    "Scola su griglia o carta e sala subito."
  ],
  segnali: [
    "Bollicine vivaci e costanti attorno al cibo; colore che arriva in 3–4 minuti."
  ],
  errori: [
    "Pentola troppo piena: l'olio si raffredda e il fritto diventa unto.",
    "Riusare troppe volte l'olio: si degrada e sa di rancido. Il girasole normale usalo una volta sola."
  ],
  adattare: [
    "Alternative più leggere: forno a 200 °C ventilato spennellando d'olio, o friggitrice ad aria. Meno croccante, meno unto.",
    "Le stesse regole valgono per tempura, crocchette e verdure pastellate."
  ]
},
{
  id: "impasti-di-legumi", tipo: "tecnica",
  titolo: "Impasti di legumi: medaglioni, polpette, falafel",
  sintesi: "Legumi cotti vogliono un legante e poca acqua; legumi crudi ammollati si legano da soli in frittura.",
  perche: [
    "I legumi cotti hanno l'amido già gelatinizzato e sono pieni d'acqua: da soli non tengono la forma. Servono asciugatura e un legante (patata, pangrattato, uovo, farina di ceci).",
    "I legumi secchi solo ammollati hanno l'amido crudo: scaldato nell'olio gelatinizza e tiene insieme la polpetta. Per questo i falafel si fanno con ceci crudi."
  ],
  come: [
    "**Con legumi cotti:** asciugali bene, schiacciali lasciando qualche pezzo, aggiungi legante e aromi, forma e lascia rassodare 30 minuti in frigo. Cottura in padella con poco olio o al forno.",
    "**Con legumi crudi:** ammollo 12–24 ore, trita a grana grossa (sabbia bagnata), riposo in frigo, frittura."
  ],
  segnali: [
    "Una pallina stretta in mano tiene la forma senza sbriciolarsi né appiccicarsi troppo."
  ],
  errori: [
    "Frullare fino a crema: gommosi.",
    "Usare ceci in barattolo per friggere: si sfaldano o assorbono olio."
  ],
  adattare: [
    "Funziona con ceci, fagioli, lenticchie. Spezie ed erbe si cambiano liberamente: la struttura dipende solo da acqua e legante."
  ]
},
{
  id: "tofu", tipo: "tecnica",
  titolo: "Preparare il tofu: pressare e infarinare",
  sintesi: "Togli l'acqua, taglia, passa nell'amido e rosola: il tofu diventa croccante e assorbe i sapori.",
  perche: [
    "Il tofu è per circa l'80% acqua e ha un sapore neutro. Pressato, rosola invece di bollire e assorbe le salse come una spugna.",
    "L'amido di mais forma una pellicola che diventa crosta croccante e trattiene la glassa."
  ],
  come: [
    "Avvolgi il tofu compatto in un canovaccio con un peso sopra per 20–30 minuti.",
    "Taglia a cubi, sala leggermente e rotola nell'amido.",
    "Rosola in padella con olio, un lato alla volta, senza toccarlo per 3 minuti per lato."
  ],
  segnali: [
    "Si stacca da solo dalla padella quando la crosta è pronta."
  ],
  errori: [
    "Usare tofu morbido (silken) per rosolare: si sfalda."
  ],
  adattare: [
    "Una volta croccante, si condisce con qualsiasi salsa: {t:glassare|glassa} al miso, salsa dei noodles, agrodolce."
  ]
},
{
  id: "glassare", tipo: "tecnica",
  titolo: "Glassare",
  sintesi: "Una salsa con zuccheri ridotta in padella finché è lucida e densa, poi rigirata sugli ingredienti.",
  perche: [
    "Riducendo, l'acqua evapora e gli zuccheri si concentrano: la salsa diventa sciroppo che si attacca alla superficie e la lucida."
  ],
  come: [
    "Cuoci a parte l'ingrediente e toglilo dalla padella.",
    "Abbassa il fuoco, versa la salsa e falla bollire 30–60 secondi.",
    "Rimetti l'ingrediente e mescola 1 minuto."
  ],
  segnali: [
    "La salsa vela il cucchiaio ed è lucida."
  ],
  errori: [
    "Allontanarsi: gli zuccheri passano da caramello a bruciato in pochi secondi."
  ],
  adattare: [
    "Glassa al miso, teriyaki (soia, mirin, zucchero), miele e senape: stessa tecnica su verdure, tofu, pesce, carne."
  ]
},
{
  id: "cottura-in-bianco", tipo: "tecnica",
  titolo: "Cottura in bianco della pasta frolla o brisée",
  sintesi: "Il guscio si cuoce prima del ripieno, con un peso sopra: resta asciutto e non si gonfia.",
  perche: [
    "Nei primi minuti in forno il burro della pasta si scioglie e l'acqua diventa vapore: senza peso il fondo si gonfia a bolle e i bordi scivolano.",
    "Una volta rassodato, il guscio resiste al ripieno liquido senza diventare molle."
  ],
  come: [
    "Fodera lo stampo, bucherella il fondo con una forchetta.",
    "Copri con carta forno e riempi di legumi secchi (fagioli, ceci, lenticchie o riso crudo) o sfere in ceramica per crostate.",
    "Cuoci 10–15 minuti, togli carta e pesi, poi riempi."
  ],
  segnali: [
    "Il guscio è opaco e asciutto, appena dorato ai bordi."
  ],
  errori: [
    "Mangiare i legumi usati come peso: dopo la cottura sono mezzi tostati e non cuociono più bene. Conservali in un barattolo apposta per le prossime volte."
  ],
  adattare: [
    "Senza pesi: bucherella molto bene il fondo. Il risultato è meno regolare ma funziona."
  ]
},
{
  id: "impasti-dolci-senza-uova", tipo: "tecnica",
  titolo: "Impasti dolci vegetali (senza uova né burro)",
  sintesi: "Secchi e liquidi si uniscono a mano, giusto il necessario, e si infornano subito: il lievito chimico parte appena è bagnato.",
  perche: [
    "Senza uova la struttura viene da farina e lievito: lavorare troppo sviluppa il glutine, e la torta diventa gommosa e piena di buchi.",
    "Il lievito per dolci inizia a reagire quando incontra il liquido: un impasto che aspetta cresce meno in forno.",
    "Una temperatura moderata (170 °C) fa crescere in modo uniforme, senza cupola che si crepa."
  ],
  come: [
    "Mescola i secchi (setaccia farina e cacao).",
    "Aggiungi i liquidi in 2–3 volte, mescolando dal centro con la frusta a mano, finché non si vede più farina asciutta (circa 1 minuto).",
    "Se cuoci in più infornate, dividi i secchi e bagna ogni parte solo quando la inforni.",
    "Riempi gli stampi per 2/3. Prova stecchino verso fine cottura."
  ],
  segnali: [
    "Lo stecchino esce asciutto; la superficie torna su se la premi."
  ],
  errori: [
    "Fruste elettriche.",
    "Stampo ancora caldo per la seconda infornata: raffreddalo sotto l'acqua."
  ],
  adattare: [
    "Lo stesso impasto fa una torta da 20 cm o dei muffin; adatta i tempi alla dimensione."
  ]
},
{
  id: "ganache", tipo: "tecnica",
  titolo: "Ganache",
  sintesi: "Panna bollente versata sul cioccolato tritato: un'emulsione lucida che si usa calda per glassare, fredda per farcire o per i tartufi.",
  perche: [
    "Il calore della panna scioglie il cioccolato; mescolando, il grasso del cioccolato si emulsiona con l'acqua della panna.",
    "Il rapporto decide la consistenza: più cioccolato, più soda."
  ],
  come: [
    "Porta la panna a bollore, togli dal fuoco, versa sul cioccolato tritato.",
    "Aspetta 1 minuto, poi mescola piano con una spatola dal centro verso fuori: niente aria, niente bollicine.",
    "Per glassare, falla intiepidire finché è appena cremosa (circa 20 minuti)."
  ],
  segnali: [
    "Liscia e lucida. Se è granulosa o oleosa, si è scaldata troppo o separata."
  ],
  errori: [
    "Usare bevanda vegetale al posto della panna: troppo magra, non si rapprende.",
    "Riscaldarla troppo o troppo in fretta: l'emulsione si rompe e il grasso si separa.",
    "Versarla bollente su un dolce: cola dai bordi."
  ],
  adattare: [
    "1:1 morbida e fondente; fino a 2:1 (cioccolato:panna) più soda.",
    "Avanzata: si scioglie a colpi di 10 secondi al microonde, si monta da fredda per farcire, si arrotola in tartufi.",
    "Se riscaldandola si separa (grasso oleoso da una parte, cioccolato granuloso dall'altra), si recupera con un cucchiaio di panna o latte tiepido, mescolando energicamente dal centro."
  ]
}
];
