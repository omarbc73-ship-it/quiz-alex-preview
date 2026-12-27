const domande = [
 {
  "id": 1,
  "materia": "Circolazione",
  "domanda": "Il codice transponder 7600 indica avaria radio.",
  "risposta": true,
  "spiegazione": "7600 avaria radio, 7700 emergenza, 7500 interferenza illecita.",
  "approfondimento": "Con 7600 il pilota segnala l'avaria delle comunicazioni e segue le procedure previste: in VMC prosegue in VMC e atterra all'aeroporto idoneo più vicino. La torre può usare segnali luminosi.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 2,
  "materia": "Circolazione",
  "domanda": "In volo VFR il pilota mantiene la separazione a vista.",
  "risposta": true,
  "spiegazione": "La regola è vedere ed evitare, anche se si ricevono informazioni di traffico.",
  "approfondimento": "Nel VFR il pilota deve vedere ed evitare gli altri aeromobili, rispettando minime di visibilità e distanza dalle nubi. Il servizio informazioni aiuta ma non sostituisce la sua sorveglianza.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 3,
  "materia": "Circolazione",
  "domanda": "Due aeromobili che si avvicinano frontalmente devono accostare entrambi a sinistra.",
  "risposta": false,
  "spiegazione": "Le regole dell'aria impongono a entrambi di accostare a destra.",
  "approfondimento": "Nel volo frontale o quasi, entrambi i velivoli virano a destra. Nelle rotte convergenti dà precedenza chi vede l'altro alla propria destra. Chi sorpassa passa a destra del sorpassato.",
  "controllata": true,
  "fonte": "https://www.easa.europa.eu/en/document-library/easy-access-rules/online-publications/easy-access-rules-standardised-european?page=9"
 },
 {
  "id": 4,
  "materia": "Circolazione",
  "domanda": "Un aeromobile in emergenza ha priorità sugli altri per atterrare.",
  "risposta": true,
  "spiegazione": "Il controllore gli dà la precedenza sul resto del traffico.",
  "approfondimento": "L'aeromobile che dichiara emergenza ha precedenza in atterraggio. Il controllo libera la pista, riorganizza la sequenza e allerta i soccorsi. Gli altri traffici possono essere messi in attesa.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 5,
  "materia": "Circolazione",
  "domanda": "Il servizio di controllo di avvicinamento segue arrivi e partenze.",
  "risposta": true,
  "spiegazione": "L'APP gestisce il traffico IFR in arrivo e in partenza nell'area terminale.",
  "approfondimento": "Il controllo di avvicinamento ordina la sequenza degli arrivi, gestisce le partenze e garantisce le separazioni vicino all'aeroporto. Poi trasferisce il traffico alla torre o al controllo di area.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 6,
  "materia": "Circolazione",
  "domanda": "Negli spazi aerei di classe A sono ammessi i voli VFR.",
  "risposta": false,
  "spiegazione": "In classe A sono ammessi solo voli IFR.",
  "approfondimento": "La classe A è riservata al volo IFR: tutti gli aeromobili ricevono il controllo e sono separati tra loro. I voli VFR sono ammessi nelle altre classi, con regole diverse per autorizzazioni e contatto radio.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 7,
  "materia": "Circolazione",
  "domanda": "Il livello di volo 100 corrisponde a 10 000 piedi con altimetro a 1013,25 hPa.",
  "risposta": true,
  "spiegazione": "FL100 è un'altitudine di pressione di 10 000 piedi, riferita a 1013,25 hPa.",
  "approfondimento": "I livelli di volo si esprimono in centinaia di piedi con altimetro a 1013,25 hPa. Se il QNH è diverso, l'altitudine reale differisce: FL100 non significa esattamente 10 000 piedi sul mare.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 8,
  "materia": "Circolazione",
  "domanda": "L'ICAO pubblica le regole dell'aria nell'Annesso 2.",
  "risposta": true,
  "spiegazione": "Gli Stati le recepiscono.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 9,
  "materia": "Circolazione",
  "domanda": "L'Annesso 11 riguarda i servizi del traffico aereo.",
  "risposta": true,
  "spiegazione": "ATC, informazioni e allarme.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 10,
  "materia": "Circolazione",
  "domanda": "Il servizio di allarme serve a separare gli aeromobili.",
  "risposta": false,
  "spiegazione": "Attiva i soccorsi.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 11,
  "materia": "Circolazione",
  "domanda": "Gli spazi aerei ICAO vanno dalla classe A alla G.",
  "risposta": true,
  "spiegazione": "La G è non controllata.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 12,
  "materia": "Circolazione",
  "domanda": "La classe G è uno spazio controllato.",
  "risposta": false,
  "spiegazione": "È non controllato.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 13,
  "materia": "Circolazione",
  "domanda": "Un CTR si estende dal suolo fino a un limite superiore.",
  "risposta": true,
  "spiegazione": "Protegge il traffico aeroportuale.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 14,
  "materia": "Circolazione",
  "domanda": "Un CTA parte sempre dal suolo.",
  "risposta": false,
  "spiegazione": "Parte da un limite sopra il suolo.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 15,
  "materia": "Circolazione",
  "domanda": "La FIR fornisce informazioni volo e allarme.",
  "risposta": true,
  "spiegazione": "Sono garantiti in tutta la regione.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 16,
  "materia": "Circolazione",
  "domanda": "L'ATZ protegge il traffico nelle vicinanze di un aerodromo.",
  "risposta": true,
  "spiegazione": "È la zona di traffico di aeroporto.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 17,
  "materia": "Circolazione",
  "domanda": "Il piano di volo non serve mai per i voli IFR.",
  "risposta": false,
  "spiegazione": "È richiesto per i voli IFR che ricevono il controllo.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 18,
  "materia": "Circolazione",
  "domanda": "Il QFE permette di leggere l'altezza rispetto al campo.",
  "risposta": true,
  "spiegazione": "A terra l'altimetro indica zero.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 19,
  "materia": "Circolazione",
  "domanda": "Sopra l'altitudine di transizione si usano i livelli di volo.",
  "risposta": true,
  "spiegazione": "Altimetro su 1013,25 hPa.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 20,
  "materia": "Circolazione",
  "domanda": "Sotto l'altitudine di transizione si usa 1013,25.",
  "risposta": false,
  "spiegazione": "Si usa il QNH.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 21,
  "materia": "Circolazione",
  "domanda": "L'aliante ha precedenza sull'aeromobile a motore.",
  "risposta": true,
  "spiegazione": "Il motore manovra meglio.",
  "approfondimento": null,
  "controllata": true,
  "fonte": "https://www.easa.europa.eu/en/document-library/easy-access-rules/online-publications/easy-access-rules-standardised-european?page=9"
 },
 {
  "id": 22,
  "materia": "Circolazione",
  "domanda": "Il pallone ha precedenza sugli alianti.",
  "risposta": true,
  "spiegazione": "È il meno manovrabile.",
  "approfondimento": null,
  "controllata": true,
  "fonte": "https://www.easa.europa.eu/en/document-library/easy-access-rules/online-publications/easy-access-rules-standardised-european?page=9"
 },
 {
  "id": 23,
  "materia": "Circolazione",
  "domanda": "Chi sorpassa ha la precedenza.",
  "risposta": false,
  "spiegazione": "La precedenza è di chi è sorpassato.",
  "approfondimento": null,
  "controllata": true,
  "fonte": "https://www.easa.europa.eu/en/document-library/easy-access-rules/online-publications/easy-access-rules-standardised-european?page=9"
 },
 {
  "id": 24,
  "materia": "Circolazione",
  "domanda": "Chi è in atterraggio ha precedenza su chi è a terra.",
  "risposta": true,
  "spiegazione": "La pista va lasciata libera.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 25,
  "materia": "Circolazione",
  "domanda": "Tra due aeromobili in avvicinamento ha precedenza il più alto.",
  "risposta": false,
  "spiegazione": "Ha precedenza il più basso.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 26,
  "materia": "Circolazione",
  "domanda": "La luce verde fissa a un aereo in volo autorizza l'atterraggio.",
  "risposta": true,
  "spiegazione": "Segnale usato senza radio.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 27,
  "materia": "Circolazione",
  "domanda": "La luce rossa fissa a un aereo a terra autorizza il rullaggio.",
  "risposta": false,
  "spiegazione": "Significa fermarsi.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 28,
  "materia": "Circolazione",
  "domanda": "La luce rossa lampeggiante in volo indica aeroporto non sicuro.",
  "risposta": true,
  "spiegazione": "Non atterrare.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 29,
  "materia": "Circolazione",
  "domanda": "Le luci di navigazione sono rossa a sinistra e verde a destra.",
  "risposta": true,
  "spiegazione": "Bianca in coda.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 30,
  "materia": "Circolazione",
  "domanda": "Il numero di pista indica l'orientamento magnetico arrotondato.",
  "risposta": true,
  "spiegazione": "Pista 27: circa 270 gradi.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 31,
  "materia": "Circolazione",
  "domanda": "La pista opposta alla 09 è la 18.",
  "risposta": false,
  "spiegazione": "È la 27.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 32,
  "materia": "Circolazione",
  "domanda": "Di norma si decolla e atterra controvento.",
  "risposta": true,
  "spiegazione": "Si riducono le corse.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 33,
  "materia": "Circolazione",
  "domanda": "Il circuito di traffico standard è a sinistra.",
  "risposta": true,
  "spiegazione": "Salvo diversa indicazione.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 34,
  "materia": "Circolazione",
  "domanda": "La fraseologia aeronautica si improvvisa.",
  "risposta": false,
  "spiegazione": "È standardizzata dall'ICAO.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 35,
  "materia": "Circolazione",
  "domanda": "Il pilota deve ripetere le autorizzazioni di pista.",
  "risposta": true,
  "spiegazione": "È il readback.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 36,
  "materia": "Circolazione",
  "domanda": "Le autorizzazioni ATC esonerano il comandante da ogni responsabilità.",
  "risposta": false,
  "spiegazione": "Resta responsabile della sicurezza.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 37,
  "materia": "Circolazione",
  "domanda": "La separazione verticale sotto FL290 è di norma 1000 piedi.",
  "risposta": true,
  "spiegazione": "Per i voli IFR controllati.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 38,
  "materia": "Circolazione",
  "domanda": "In spazio RVSM la separazione verticale è 1000 piedi fino a FL410.",
  "risposta": true,
  "spiegazione": "Richiede aeromobili approvati.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 39,
  "materia": "Circolazione",
  "domanda": "La torre controlla pista e traffico di aerodromo.",
  "risposta": true,
  "spiegazione": "Ground gestisce spesso il rullaggio.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 40,
  "materia": "Circolazione",
  "domanda": "Il controllo di area gestisce i veicoli sul piazzale.",
  "risposta": false,
  "spiegazione": "Gestisce il traffico in rotta.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 41,
  "materia": "Circolazione",
  "domanda": "La SID è una procedura strumentale di partenza.",
  "risposta": true,
  "spiegazione": "La STAR è di arrivo.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 42,
  "materia": "Circolazione",
  "domanda": "La STAR è una rotta standard di decollo.",
  "risposta": false,
  "spiegazione": "È di arrivo.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 43,
  "materia": "Circolazione",
  "domanda": "L'holding standard ha virate a destra.",
  "risposta": true,
  "spiegazione": "Si usa per l'attesa.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 44,
  "materia": "Circolazione",
  "domanda": "La frequenza di emergenza VHF è 121,5 MHz.",
  "risposta": true,
  "spiegazione": "Va ascoltata quando possibile.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 45,
  "materia": "Circolazione",
  "domanda": "L'ATIS trasmette informazioni aeroportuali registrate.",
  "risposta": true,
  "spiegazione": "Pista in uso, meteo, QNH.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 46,
  "materia": "Circolazione",
  "domanda": "Il NOTAM è un bollettino meteorologico.",
  "risposta": false,
  "spiegazione": "Avvisa di modifiche o pericoli operativi.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 47,
  "materia": "Circolazione",
  "domanda": "Il transponder in modo C invia la quota pressione.",
  "risposta": true,
  "spiegazione": "Il radar secondario la visualizza.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 48,
  "materia": "Circolazione",
  "domanda": "7500 indica interferenza illecita.",
  "risposta": true,
  "spiegazione": "Per esempio un dirottamento.",
  "approfondimento": null,
  "controllata": true,
  "fonte": "https://www.legislation.gov.uk/id/eur/2012/923/annex/section/11/division/SERA.11001/adopted"
 },
 {
  "id": 49,
  "materia": "Circolazione",
  "domanda": "Un volo VFR richiede minime di visibilità e distanza dalle nubi.",
  "risposta": true,
  "spiegazione": "Sono le VMC.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 50,
  "materia": "Circolazione",
  "domanda": "In IMC si può volare normalmente in VFR.",
  "risposta": false,
  "spiegazione": "Servono condizioni VMC, salvo VFR speciale.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 51,
  "materia": "Diritto",
  "domanda": "In Italia le inchieste di sicurezza sugli incidenti aerei spettano all'ENAV.",
  "risposta": false,
  "spiegazione": "Le inchieste spettano all'ANSV. L'ENAV fornisce i servizi di navigazione aerea.",
  "approfondimento": "L'Agenzia nazionale per la sicurezza del volo indaga su incidenti e inconvenienti gravi per prevenirli, non per attribuire colpe. L'ENAC è l'autorità di regolazione e l'ENAV gestisce il traffico aereo.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 52,
  "materia": "Diritto",
  "domanda": "La security riguarda i guasti tecnici accidentali.",
  "risposta": false,
  "spiegazione": "La security protegge da atti illeciti volontari; i guasti riguardano la safety.",
  "approfondimento": "Safety è la prevenzione di rischi operativi e accidentali: guasti, errori, meteo. Security è la protezione da atti illeciti intenzionali, con controlli di passeggeri, bagagli e accessi aeroportuali.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 53,
  "materia": "Diritto",
  "domanda": "La Convenzione di Chicago è del 1944.",
  "risposta": true,
  "spiegazione": "Firmata il 7 dicembre 1944, è la base del diritto aeronautico internazionale.",
  "approfondimento": "La Convenzione sull'aviazione civile internazionale afferma la sovranità di ogni Stato sul proprio spazio aereo, definisce regole per nazionalità e documenti degli aeromobili e istituisce l'ICAO.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 54,
  "materia": "Diritto",
  "domanda": "Il comandante è responsabile della condotta e della sicurezza del volo.",
  "risposta": true,
  "spiegazione": "Il Codice della navigazione gli affida direzione della manovra e sicurezza.",
  "approfondimento": "Il comandante dirige la manovra e la navigazione, ha autorità su equipaggio e passeggeri e può prendere le decisioni necessarie alla sicurezza. Rappresenta anche l'esercente nei casi previsti dal Codice della navigazione.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 55,
  "materia": "Diritto",
  "domanda": "L'ICAO è un'agenzia specializzata delle Nazioni Unite.",
  "risposta": true,
  "spiegazione": "Nata dalla Convenzione di Chicago, è un'agenzia ONU con sede a Montréal.",
  "approfondimento": "L'ICAO nasce dalla Convenzione di Chicago e opera dal 1947. Stabilisce standard e pratiche raccomandate, raccolti negli Annessi, che gli Stati recepiscono. Non va confusa con la IATA, associazione delle compagnie aeree.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 56,
  "materia": "Diritto",
  "domanda": "La licenza di pilota vale senza alcun certificato medico.",
  "risposta": false,
  "spiegazione": "Per esercitarne i privilegi serve un certificato medico valido.",
  "approfondimento": "La licenza è valida per l'esercizio solo con le abilitazioni richieste e un certificato medico in corso di validità, di classe adeguata: per i piloti commerciali è richiesta la prima classe.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 57,
  "materia": "Diritto",
  "domanda": "L'aeromobile è un bene mobile registrato.",
  "risposta": true,
  "spiegazione": "Si iscrive nel registro dell'ENAC.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 58,
  "materia": "Diritto",
  "domanda": "L'aeromobile è un bene immobile.",
  "risposta": false,
  "spiegazione": "È mobile registrato.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 59,
  "materia": "Diritto",
  "domanda": "Le marche italiane iniziano con la lettera I.",
  "risposta": true,
  "spiegazione": "Indicano la nazionalità.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 60,
  "materia": "Diritto",
  "domanda": "Un aeromobile può avere due nazionalità insieme.",
  "risposta": false,
  "spiegazione": "La Convenzione di Chicago lo esclude.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 61,
  "materia": "Diritto",
  "domanda": "Il certificato di aeronavigabilità attesta l'idoneità al volo.",
  "risposta": true,
  "spiegazione": "Va mantenuto valido.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 62,
  "materia": "Diritto",
  "domanda": "L'ENAC è l'autorità italiana per l'aviazione civile.",
  "risposta": true,
  "spiegazione": "Regola e controlla.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 63,
  "materia": "Diritto",
  "domanda": "L'EASA è l'agenzia europea per la sicurezza aerea.",
  "risposta": true,
  "spiegazione": "Ha sede a Colonia.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 64,
  "materia": "Diritto",
  "domanda": "La IATA è un organo delle Nazioni Unite.",
  "risposta": false,
  "spiegazione": "È un'associazione di compagnie.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 65,
  "materia": "Diritto",
  "domanda": "L'esercente assume l'esercizio dell'aeromobile.",
  "risposta": true,
  "spiegazione": "Può non esserne proprietario.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 66,
  "materia": "Diritto",
  "domanda": "Esercente e proprietario coincidono sempre.",
  "risposta": false,
  "spiegazione": "Si pensi al leasing.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 67,
  "materia": "Diritto",
  "domanda": "La locazione concede il godimento dell'aeromobile.",
  "risposta": true,
  "spiegazione": "Il conduttore ne diventa di norma esercente.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 68,
  "materia": "Diritto",
  "domanda": "Nel noleggio il noleggiante compie viaggi per il noleggiatore.",
  "risposta": true,
  "spiegazione": "Resta esercente.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 69,
  "materia": "Diritto",
  "domanda": "Nel trasporto il vettore si obbliga a trasferire persone o cose.",
  "risposta": true,
  "spiegazione": "Dietro corrispettivo.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 70,
  "materia": "Diritto",
  "domanda": "La Convenzione di Montreal del 1999 regola la responsabilità del vettore.",
  "risposta": true,
  "spiegazione": "Nei voli internazionali.",
  "approfondimento": null,
  "controllata": true,
  "fonte": "https://www.enac.gov.it/?p=20396"
 },
 {
  "id": 71,
  "materia": "Diritto",
  "domanda": "La Convenzione di Varsavia è del 1999.",
  "risposta": false,
  "spiegazione": "È del 1929.",
  "approfondimento": null,
  "controllata": true,
  "fonte": "https://czasopisma.uksw.edu.pl/index.php/zp/article/download/5485/5018/8794"
 },
 {
  "id": 72,
  "materia": "Diritto",
  "domanda": "Il regolamento CE 261/2004 tutela i passeggeri.",
  "risposta": true,
  "spiegazione": "Ritardi, cancellazioni, imbarco negato.",
  "approfondimento": null,
  "controllata": true,
  "fonte": "https://www.enac.gov.it/?p=20396"
 },
 {
  "id": 73,
  "materia": "Diritto",
  "domanda": "Il passeggero con volo cancellato non ha alcun diritto.",
  "risposta": false,
  "spiegazione": "Ha diritto a rimborso o riprotezione.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 74,
  "materia": "Diritto",
  "domanda": "La licenza di linea di un pilota è detta ATPL.",
  "risposta": true,
  "spiegazione": "La commerciale è CPL.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 75,
  "materia": "Diritto",
  "domanda": "La PPL consente il lavoro retribuito di linea.",
  "risposta": false,
  "spiegazione": "È la licenza privata.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 76,
  "materia": "Diritto",
  "domanda": "La libertà dell'aria include il sorvolo senza scalo.",
  "risposta": true,
  "spiegazione": "È la prima.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 77,
  "materia": "Diritto",
  "domanda": "Ogni Stato è sovrano sul proprio spazio aereo.",
  "risposta": true,
  "spiegazione": "Articolo 1 di Chicago.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 78,
  "materia": "Diritto",
  "domanda": "Lo spazio aereo sopra l'alto mare appartiene a uno Stato.",
  "risposta": false,
  "spiegazione": "È libero; l'ICAO ne regola i servizi.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 79,
  "materia": "Diritto",
  "domanda": "L'assicurazione per danni a terzi è obbligatoria.",
  "risposta": true,
  "spiegazione": "Per gli operatori aerei.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 80,
  "materia": "Diritto",
  "domanda": "L'inchiesta di sicurezza mira a prevenire altri incidenti.",
  "risposta": true,
  "spiegazione": "Non a punire.",
  "approfondimento": null,
  "controllata": true,
  "fonte": "https://www.senato.it/web/docuorc2004.nsf/4d9255edaa0d94f8c12576ab0041cf0a/f2d83e97a113c92ac125766c0037fff5/$FILE/07442-10_it.pdf"
 },
 {
  "id": 81,
  "materia": "Diritto",
  "domanda": "L'ICAO ha sede a Ginevra.",
  "risposta": false,
  "spiegazione": "Ha sede a Montréal.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 82,
  "materia": "Diritto",
  "domanda": "Il giornale di bordo registra i dati del volo.",
  "risposta": true,
  "spiegazione": "È un documento di bordo.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 83,
  "materia": "Diritto",
  "domanda": "La licenza di stazione radio è un documento di bordo.",
  "risposta": true,
  "spiegazione": "Con immatricolazione e aeronavigabilità.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 84,
  "materia": "Diritto",
  "domanda": "Il COA certifica l'operatore per il trasporto commerciale.",
  "risposta": true,
  "spiegazione": "Certificato di operatore aereo.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 85,
  "materia": "Diritto",
  "domanda": "I liquidi nel bagaglio a mano non hanno mai limiti.",
  "risposta": false,
  "spiegazione": "Ci sono regole di security.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 86,
  "materia": "Diritto",
  "domanda": "Le fonti UE possono applicarsi direttamente in Italia.",
  "risposta": true,
  "spiegazione": "I regolamenti lo sono.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 87,
  "materia": "Diritto",
  "domanda": "Una direttiva UE e un regolamento sono la stessa cosa.",
  "risposta": false,
  "spiegazione": "La direttiva va recepita.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 88,
  "materia": "Diritto",
  "domanda": "Le merci pericolose seguono norme specifiche.",
  "risposta": true,
  "spiegazione": "Annesso 18.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 89,
  "materia": "Diritto",
  "domanda": "L'Annesso 13 riguarda le inchieste sugli incidenti.",
  "risposta": true,
  "spiegazione": "ICAO.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 90,
  "materia": "Diritto",
  "domanda": "L'Annesso 17 riguarda la security.",
  "risposta": true,
  "spiegazione": "ICAO.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 91,
  "materia": "Diritto",
  "domanda": "L'Annesso 1 riguarda le licenze del personale.",
  "risposta": true,
  "spiegazione": "ICAO.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 92,
  "materia": "Diritto",
  "domanda": "L'Annesso 14 riguarda la meteorologia.",
  "risposta": false,
  "spiegazione": "Riguarda gli aerodromi; meteo è il 3.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 93,
  "materia": "Diritto",
  "domanda": "L'ENAV è il fornitore italiano dei servizi di navigazione aerea.",
  "risposta": true,
  "spiegazione": "Gestisce il controllo civile.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 94,
  "materia": "Diritto",
  "domanda": "Il comandante può rifiutare un passeggero pericoloso per il volo.",
  "risposta": true,
  "spiegazione": "Per la sicurezza.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 95,
  "materia": "Diritto",
  "domanda": "La responsabilità del vettore per i passeggeri è sempre illimitata senza difese.",
  "risposta": false,
  "spiegazione": "Montreal prevede due livelli.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 96,
  "materia": "Diritto",
  "domanda": "La lettera di trasporto aereo documenta il trasporto merci.",
  "risposta": true,
  "spiegazione": "Detta AWB.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 97,
  "materia": "Diritto",
  "domanda": "L'overbooking è la vendita di posti oltre la capienza.",
  "risposta": true,
  "spiegazione": "Il passeggero escluso va tutelato.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 98,
  "materia": "Diritto",
  "domanda": "Lo slot è l'orario assegnato per decollo o atterraggio.",
  "risposta": true,
  "spiegazione": "Negli aeroporti coordinati.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 99,
  "materia": "Diritto",
  "domanda": "Chiunque può pilotare un aereo di linea senza abilitazione sul tipo.",
  "risposta": false,
  "spiegazione": "Serve il type rating.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 100,
  "materia": "Diritto",
  "domanda": "Il leasing può essere operativo o finanziario.",
  "risposta": true,
  "spiegazione": "Diffuso nelle flotte.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 101,
  "materia": "Elettrotecnica",
  "domanda": "Il radar primario funziona anche senza transponder a bordo.",
  "risposta": true,
  "spiegazione": "Rileva l'eco riflessa dal bersaglio. Il transponder serve al radar secondario.",
  "approfondimento": "Il radar primario emette impulsi e riceve l'eco: ricava distanza e direzione anche di bersagli non collaborativi. Il secondario interroga il transponder e ottiene codice e quota pressione.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 102,
  "materia": "Elettrotecnica",
  "domanda": "L'amplificatore operazionale ideale ha guadagno ad anello aperto infinito.",
  "risposta": true,
  "spiegazione": "È il modello ideale: con la reazione il guadagno dipende dai componenti esterni.",
  "approfondimento": "L'operazionale ideale ha guadagno e impedenza d'ingresso infiniti e uscita a impedenza nulla. In pratica si usa con retroazione negativa: il guadagno finale dipende allora dalle resistenze esterne ed è stabile e prevedibile.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 103,
  "materia": "Elettrotecnica",
  "domanda": "Nella modulazione FM il segnale modulante varia l'ampiezza della portante.",
  "risposta": false,
  "spiegazione": "In FM cambia la frequenza della portante. È nell'AM che cambia l'ampiezza.",
  "approfondimento": "Nella modulazione di frequenza l'ampiezza resta costante e l'informazione sta nelle variazioni di frequenza. Resiste meglio ai disturbi. Le comunicazioni vocali aeronautiche in VHF usano invece la modulazione di ampiezza.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 104,
  "materia": "Elettrotecnica",
  "domanda": "La lunghezza d'onda diminuisce se la frequenza aumenta.",
  "risposta": true,
  "spiegazione": "Lunghezza d'onda = velocità / frequenza: sono inversamente proporzionali.",
  "approfondimento": "La relazione è lambda = c / f, con c circa 300 000 km/s. A 120 MHz la lunghezza d'onda è 2,5 m. Da essa dipendono le dimensioni delle antenne, spesso di un quarto d'onda.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 105,
  "materia": "Elettrotecnica",
  "domanda": "Un filtro passa basso attenua soprattutto le basse frequenze.",
  "risposta": false,
  "spiegazione": "Lascia passare le basse frequenze e attenua quelle alte.",
  "approfondimento": "Il filtro passa basso lascia quasi invariati i segnali sotto la frequenza di taglio e attenua quelli sopra. Alla frequenza di taglio l'uscita è ridotta di 3 dB. Un semplice circuito RC può realizzarlo.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 106,
  "materia": "Elettrotecnica",
  "domanda": "Le onde VHF seguono normalmente la curvatura terrestre oltre l'orizzonte.",
  "risposta": false,
  "spiegazione": "Le VHF si propagano in linea quasi retta: la portata è circa ottica.",
  "approfondimento": "Le VHF non sono riflesse normalmente dalla ionosfera e viaggiano in linea di vista. La portata in NM è circa 1,23 per la radice della quota in piedi dell'aereo, considerando la stazione al suolo.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 107,
  "materia": "Elettrotecnica",
  "domanda": "La legge di Ohm è V = R I.",
  "risposta": true,
  "spiegazione": "Vale per conduttori ohmici.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 108,
  "materia": "Elettrotecnica",
  "domanda": "In serie le resistenze hanno correnti diverse.",
  "risposta": false,
  "spiegazione": "La corrente è la stessa.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 109,
  "materia": "Elettrotecnica",
  "domanda": "In parallelo la tensione è la stessa.",
  "risposta": true,
  "spiegazione": "Le correnti si sommano.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 110,
  "materia": "Elettrotecnica",
  "domanda": "La potenza elettrica è P = V I.",
  "risposta": true,
  "spiegazione": "Si misura in watt.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 111,
  "materia": "Elettrotecnica",
  "domanda": "L'ampere misura la tensione.",
  "risposta": false,
  "spiegazione": "Misura la corrente.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 112,
  "materia": "Elettrotecnica",
  "domanda": "Il condensatore blocca la corrente continua a regime.",
  "risposta": true,
  "spiegazione": "Si carica e poi non passa corrente.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 113,
  "materia": "Elettrotecnica",
  "domanda": "L'induttore a regime in continua è un circuito aperto.",
  "risposta": false,
  "spiegazione": "Si comporta come un corto.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 114,
  "materia": "Elettrotecnica",
  "domanda": "La reattanza capacitiva diminuisce con la frequenza.",
  "risposta": true,
  "spiegazione": "Xc = 1/(2 pi f C).",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 115,
  "materia": "Elettrotecnica",
  "domanda": "La reattanza induttiva aumenta con la frequenza.",
  "risposta": true,
  "spiegazione": "XL = 2 pi f L.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 116,
  "materia": "Elettrotecnica",
  "domanda": "In risonanza le due reattanze si compensano.",
  "risposta": true,
  "spiegazione": "XL = Xc.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 117,
  "materia": "Elettrotecnica",
  "domanda": "Il diodo ideale conduce in un solo verso.",
  "risposta": true,
  "spiegazione": "Serve nei raddrizzatori.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 118,
  "materia": "Elettrotecnica",
  "domanda": "Un raddrizzatore trasforma alternata in pulsante unidirezionale.",
  "risposta": true,
  "spiegazione": "Un filtro la livella.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 119,
  "materia": "Elettrotecnica",
  "domanda": "Il trasformatore funziona in continua costante.",
  "risposta": false,
  "spiegazione": "Serve un flusso variabile.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 120,
  "materia": "Elettrotecnica",
  "domanda": "Nel quadripolo ci sono una porta di ingresso e una di uscita.",
  "risposta": true,
  "spiegazione": "Quattro morsetti.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 121,
  "materia": "Elettrotecnica",
  "domanda": "Un guadagno di 3 dB in potenza è circa il doppio.",
  "risposta": true,
  "spiegazione": "10 log 2.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 122,
  "materia": "Elettrotecnica",
  "domanda": "20 dB di potenza valgono un fattore 20.",
  "risposta": false,
  "spiegazione": "Valgono 100.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 123,
  "materia": "Elettrotecnica",
  "domanda": "L'operazionale invertente ha guadagno -Rf/Ri.",
  "risposta": true,
  "spiegazione": "Con modello ideale.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 124,
  "materia": "Elettrotecnica",
  "domanda": "L'operazionale non invertente ha guadagno minore di 1.",
  "risposta": false,
  "spiegazione": "Vale 1 + Rf/Ri.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 125,
  "materia": "Elettrotecnica",
  "domanda": "L'inseguitore di tensione ha guadagno unitario.",
  "risposta": true,
  "spiegazione": "Adatta le impedenze.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 126,
  "materia": "Elettrotecnica",
  "domanda": "Il filtro passa banda lascia passare un intervallo di frequenze.",
  "risposta": true,
  "spiegazione": "Attenua sopra e sotto.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 127,
  "materia": "Elettrotecnica",
  "domanda": "Il filtro passa alto attenua le alte frequenze.",
  "risposta": false,
  "spiegazione": "Attenua le basse.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 128,
  "materia": "Elettrotecnica",
  "domanda": "Il dipolo classico è lungo circa mezza lunghezza d'onda.",
  "risposta": true,
  "spiegazione": "È l'antenna di riferimento.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 129,
  "materia": "Elettrotecnica",
  "domanda": "Il guadagno di un'antenna indica la direttività con le perdite.",
  "risposta": true,
  "spiegazione": "Non crea potenza.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 130,
  "materia": "Elettrotecnica",
  "domanda": "Un'antenna isotropa esiste fisicamente.",
  "risposta": false,
  "spiegazione": "È un modello ideale.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 131,
  "materia": "Elettrotecnica",
  "domanda": "La polarizzazione è l'orientamento del campo elettrico.",
  "risposta": true,
  "spiegazione": "Antenne allineate ricevono meglio.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 132,
  "materia": "Elettrotecnica",
  "domanda": "Le onde radio viaggiano nel vuoto a circa 300 000 km/s.",
  "risposta": true,
  "spiegazione": "Velocità della luce.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 133,
  "materia": "Elettrotecnica",
  "domanda": "Le HF non possono raggiungere grandi distanze.",
  "risposta": false,
  "spiegazione": "Si riflettono nella ionosfera.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 134,
  "materia": "Elettrotecnica",
  "domanda": "La banda VHF va da 30 a 300 MHz.",
  "risposta": true,
  "spiegazione": "Le comunicazioni aeree usano 118-137.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 135,
  "materia": "Elettrotecnica",
  "domanda": "L'UHF va da 300 MHz a 3 GHz.",
  "risposta": true,
  "spiegazione": "Sopra c'è la SHF.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 136,
  "materia": "Elettrotecnica",
  "domanda": "La modulazione serve a trasportare il segnale con una portante.",
  "risposta": true,
  "spiegazione": "Permette antenne pratiche e canali.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 137,
  "materia": "Elettrotecnica",
  "domanda": "In AM la banda è il doppio della massima frequenza modulante.",
  "risposta": true,
  "spiegazione": "Due bande laterali.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 138,
  "materia": "Elettrotecnica",
  "domanda": "La SSB trasmette una sola banda laterale.",
  "risposta": true,
  "spiegazione": "Risparmia banda e potenza.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 139,
  "materia": "Elettrotecnica",
  "domanda": "Il campionamento richiede una frequenza superiore al doppio della massima del segnale.",
  "risposta": true,
  "spiegazione": "Teorema di Nyquist-Shannon.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 140,
  "materia": "Elettrotecnica",
  "domanda": "Un segnale digitale assume infiniti valori continui.",
  "risposta": false,
  "spiegazione": "Assume livelli discreti.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 141,
  "materia": "Elettrotecnica",
  "domanda": "Con 8 bit si hanno 256 livelli.",
  "risposta": true,
  "spiegazione": "2 alla ottava.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 142,
  "materia": "Elettrotecnica",
  "domanda": "La PSK modula la fase della portante.",
  "risposta": true,
  "spiegazione": "La FSK la frequenza.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 143,
  "materia": "Elettrotecnica",
  "domanda": "Il radar calcola la distanza dal tempo di andata e ritorno.",
  "risposta": true,
  "spiegazione": "d = c t / 2.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 144,
  "materia": "Elettrotecnica",
  "domanda": "La distanza radar si calcola con d = c t.",
  "risposta": false,
  "spiegazione": "Va diviso per due.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 145,
  "materia": "Elettrotecnica",
  "domanda": "Il radar secondario interroga a 1030 MHz.",
  "risposta": true,
  "spiegazione": "La risposta è a 1090 MHz.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 146,
  "materia": "Elettrotecnica",
  "domanda": "L'effetto Doppler permette di distinguere bersagli in moto.",
  "risposta": true,
  "spiegazione": "Cambia la frequenza dell'eco.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 147,
  "materia": "Elettrotecnica",
  "domanda": "L'ADS-B diffonde posizione e identità dell'aeromobile.",
  "risposta": true,
  "spiegazione": "Di norma da dati GNSS.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 148,
  "materia": "Elettrotecnica",
  "domanda": "Un sensore trasforma sempre un segnale elettrico in movimento.",
  "risposta": false,
  "spiegazione": "Quello è un attuatore.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 149,
  "materia": "Elettrotecnica",
  "domanda": "La retroazione confronta l'uscita con il riferimento.",
  "risposta": true,
  "spiegazione": "Base del controllo automatico.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 150,
  "materia": "Elettrotecnica",
  "domanda": "La porta AND dà 1 solo se tutti gli ingressi sono 1.",
  "risposta": true,
  "spiegazione": "La OR ne richiede almeno uno.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 151,
  "materia": "Inglese",
  "domanda": "QNH is the altimeter setting that gives altitude above mean sea level.",
  "risposta": true,
  "spiegazione": "Con il QNH l'altimetro a terra indica circa l'elevazione dell'aeroporto.",
  "approfondimento": "Il QNH è la pressione ridotta al livello del mare secondo l'atmosfera standard. Con esso l'altimetro indica l'altitudine. Il QFE dà l'altezza sul campo; 1013,25 hPa si usa per i livelli di volo.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 152,
  "materia": "Inglese",
  "domanda": "The transponder code 7700 means radio failure.",
  "risposta": false,
  "spiegazione": "7700 è emergenza generale. L'avaria radio è 7600.",
  "approfondimento": "Tre codici da ricordare: 7500 per interferenza illecita, 7600 per avaria radio, 7700 per emergenza. Il codice 7000 è usato in Europa per i voli VFR senza un codice assegnato.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 153,
  "materia": "Inglese",
  "domanda": "'MAYDAY' indicates a distress condition.",
  "risposta": true,
  "spiegazione": "MAYDAY segnala pericolo grave e immediato. PAN PAN segnala urgenza.",
  "approfondimento": "MAYDAY, ripetuto tre volte, indica pericolo grave e imminente con richiesta di assistenza immediata. PAN PAN, anch'esso ripetuto, indica urgenza senza pericolo immediato. Entrambi hanno priorità sul traffico radio ordinario.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 154,
  "materia": "Inglese",
  "domanda": "'Cleared for take-off' means you are authorised to take off.",
  "risposta": true,
  "spiegazione": "È l'autorizzazione al decollo data dalla torre.",
  "approfondimento": "The controller issues this clearance only when the runway can be used. The pilot must read it back with the callsign. The words take-off are reserved for the clearance itself; otherwise say departure.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 155,
  "materia": "Inglese",
  "domanda": "'Roger' means 'I will comply with your instruction'.",
  "risposta": false,
  "spiegazione": "'Roger' vuol dire solo 'ricevuto'. Per 'eseguirò' si usa 'Wilco'.",
  "approfondimento": "ROGER means only that the message has been received. WILCO means the instruction is understood and will be carried out. AFFIRM means yes. Clearances must be read back, not just acknowledged.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 156,
  "materia": "Inglese",
  "domanda": "In a METAR, BKN means five to seven oktas of cloud.",
  "risposta": true,
  "spiegazione": "BKN (broken) indica 5-7 ottavi. OVC indica cielo coperto, 8 ottavi.",
  "approfondimento": "Cloud amount is reported in oktas: FEW 1-2, SCT 3-4, BKN 5-7, OVC 8. BKN or OVC layers normally define the ceiling. Heights are given in hundreds of feet above the aerodrome.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 157,
  "materia": "Inglese",
  "domanda": "'Runway' means pista.",
  "risposta": true,
  "spiegazione": "Taxiway is the path to it.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 158,
  "materia": "Inglese",
  "domanda": "'Taxiing' means taking off.",
  "risposta": false,
  "spiegazione": "It means moving on the ground.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 159,
  "materia": "Inglese",
  "domanda": "'Hold short' means stop before reaching that point.",
  "risposta": true,
  "spiegazione": "Common before a runway.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 160,
  "materia": "Inglese",
  "domanda": "'Negative' means yes.",
  "risposta": false,
  "spiegazione": "It means no.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 161,
  "materia": "Inglese",
  "domanda": "'Affirm' means yes.",
  "risposta": true,
  "spiegazione": "Standard phraseology.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 162,
  "materia": "Inglese",
  "domanda": "'Say again' asks for a repetition.",
  "risposta": true,
  "spiegazione": "Do not use 'repeat'.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 163,
  "materia": "Inglese",
  "domanda": "'Standby' is a clearance.",
  "risposta": false,
  "spiegazione": "It means wait.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 164,
  "materia": "Inglese",
  "domanda": "'Wilco' means will comply.",
  "risposta": true,
  "spiegazione": "Roger only means received.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 165,
  "materia": "Inglese",
  "domanda": "'Go around' means abandon the landing.",
  "risposta": true,
  "spiegazione": "And climb away.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 166,
  "materia": "Inglese",
  "domanda": "'Squawk' refers to the transponder code.",
  "risposta": true,
  "spiegazione": "Set it as told.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 167,
  "materia": "Inglese",
  "domanda": "'Wind shear' is a type of cloud.",
  "risposta": false,
  "spiegazione": "It is a sudden wind change.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 168,
  "materia": "Inglese",
  "domanda": "'Visibility' in a METAR may be given in metres.",
  "risposta": true,
  "spiegazione": "9999 means 10 km or more.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 169,
  "materia": "Inglese",
  "domanda": "CAVOK means ceiling and visibility OK.",
  "risposta": true,
  "spiegazione": "Under set conditions.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 170,
  "materia": "Inglese",
  "domanda": "'Gust' means fog.",
  "risposta": false,
  "spiegazione": "It is a sudden increase of wind.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 171,
  "materia": "Inglese",
  "domanda": "'TS' in a METAR stands for thunderstorm.",
  "risposta": true,
  "spiegazione": "RA is rain.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 172,
  "materia": "Inglese",
  "domanda": "'FG' stands for freezing rain.",
  "risposta": false,
  "spiegazione": "It is fog.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 173,
  "materia": "Inglese",
  "domanda": "'SN' stands for snow.",
  "risposta": true,
  "spiegazione": "Weather code.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 174,
  "materia": "Inglese",
  "domanda": "'Headwind' is wind from the front.",
  "risposta": true,
  "spiegazione": "Opposite of tailwind.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 175,
  "materia": "Inglese",
  "domanda": "'Crosswind' blows along the runway.",
  "risposta": false,
  "spiegazione": "It blows across it.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 176,
  "materia": "Inglese",
  "domanda": "'Flight deck' is the cockpit.",
  "risposta": true,
  "spiegazione": "Where pilots sit.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 177,
  "materia": "Inglese",
  "domanda": "'Cabin crew' look after passengers.",
  "risposta": true,
  "spiegazione": "Flight crew fly.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 178,
  "materia": "Inglese",
  "domanda": "'Fuselage' means wing.",
  "risposta": false,
  "spiegazione": "It is the main body.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 179,
  "materia": "Inglese",
  "domanda": "'Landing gear' means carrello.",
  "risposta": true,
  "spiegazione": "Also undercarriage.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 180,
  "materia": "Inglese",
  "domanda": "'Aileron' controls roll.",
  "risposta": true,
  "spiegazione": "On the wings.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 181,
  "materia": "Inglese",
  "domanda": "'Rudder' controls pitch.",
  "risposta": false,
  "spiegazione": "It controls yaw.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 182,
  "materia": "Inglese",
  "domanda": "'Elevator' controls pitch.",
  "risposta": true,
  "spiegazione": "On the tail.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 183,
  "materia": "Inglese",
  "domanda": "'Thrust' opposes drag.",
  "risposta": true,
  "spiegazione": "Lift opposes weight.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 184,
  "materia": "Inglese",
  "domanda": "'Stall' is a loss of lift.",
  "risposta": true,
  "spiegazione": "Critical angle exceeded.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 185,
  "materia": "Inglese",
  "domanda": "'ETA' is estimated time of arrival.",
  "risposta": true,
  "spiegazione": "ETD is departure.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 186,
  "materia": "Inglese",
  "domanda": "'Alternate' is the departure airport.",
  "risposta": false,
  "spiegazione": "It is a diversion airport.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 187,
  "materia": "Inglese",
  "domanda": "'Downwind' is a leg of the traffic circuit.",
  "risposta": true,
  "spiegazione": "Parallel to the runway.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 188,
  "materia": "Inglese",
  "domanda": "'Final' is the last leg before landing.",
  "risposta": true,
  "spiegazione": "Aligned with the runway.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 189,
  "materia": "Inglese",
  "domanda": "'Pushback' is done in flight.",
  "risposta": false,
  "spiegazione": "A tug pushes the aircraft from the stand.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 190,
  "materia": "Inglese",
  "domanda": "'Apron' is the parking area.",
  "risposta": true,
  "spiegazione": "Also called ramp.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 191,
  "materia": "Inglese",
  "domanda": "'Delay' means ritardo.",
  "risposta": true,
  "spiegazione": "Common in ATC.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 192,
  "materia": "Inglese",
  "domanda": "'Ceiling' means the airport floor.",
  "risposta": false,
  "spiegazione": "It is the lowest broken or overcast layer.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 193,
  "materia": "Inglese",
  "domanda": "The past participle of 'fly' is 'flown'.",
  "risposta": true,
  "spiegazione": "Fly, flew, flown.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 194,
  "materia": "Inglese",
  "domanda": "'He have landed' is correct.",
  "risposta": false,
  "spiegazione": "He has landed.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 195,
  "materia": "Inglese",
  "domanda": "'If I had known, I would have diverted' is correct.",
  "risposta": true,
  "spiegazione": "Third conditional.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 196,
  "materia": "Inglese",
  "domanda": "'You must not smoke' means it is forbidden.",
  "risposta": true,
  "spiegazione": "Prohibition.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 197,
  "materia": "Inglese",
  "domanda": "'You don't have to' means it is forbidden.",
  "risposta": false,
  "spiegazione": "It means not necessary.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 198,
  "materia": "Inglese",
  "domanda": "'Since 2020' is used with the present perfect.",
  "risposta": true,
  "spiegazione": "I have flown since 2020.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 199,
  "materia": "Inglese",
  "domanda": "Level 4 is the minimum ICAO operational English level.",
  "risposta": true,
  "spiegazione": "Scale from 1 to 6.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 200,
  "materia": "Inglese",
  "domanda": "Number 9 is pronounced 'niner' on radio.",
  "risposta": true,
  "spiegazione": "To avoid confusion.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 201,
  "materia": "Italiano e Storia",
  "domanda": "L'Italia entrò nella Prima guerra mondiale nel 1914.",
  "risposta": false,
  "spiegazione": "L'Italia restò neutrale nel 1914 ed entrò in guerra il 24 maggio 1915.",
  "approfondimento": "Allo scoppio della guerra l'Italia, pur nella Triplice Alleanza, si dichiarò neutrale. Con il Patto di Londra dell'aprile 1915 passò con l'Intesa e il 24 maggio entrò in guerra contro l'Austria-Ungheria.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 202,
  "materia": "Italiano e Storia",
  "domanda": "Il muro di Berlino cadde nel 1989.",
  "risposta": true,
  "spiegazione": "Cadde il 9 novembre 1989; la Germania si riunificò nel 1990.",
  "approfondimento": "Eretto nel 1961, il Muro divideva Berlino Est e Ovest ed era simbolo della Guerra fredda. La sua apertura nel 1989 precedette la riunificazione tedesca del 1990 e la fine dell'URSS nel 1991.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 203,
  "materia": "Italiano e Storia",
  "domanda": "Ungaretti combatté sul Carso durante la Prima guerra mondiale.",
  "risposta": true,
  "spiegazione": "Da quella esperienza nascono le poesie de Il porto sepolto.",
  "approfondimento": "Ungaretti si arruolò volontario nel 1915. Le poesie scritte al fronte, brevissime e senza punteggiatura, escono nel 1916 ne Il porto sepolto e confluiscono poi ne L'allegria.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 204,
  "materia": "Italiano e Storia",
  "domanda": "La coscienza di Zeno fu scritta da Italo Svevo.",
  "risposta": true,
  "spiegazione": "Pubblicato nel 1923, racconta Zeno Cosini e la psicoanalisi.",
  "approfondimento": "Nel romanzo di Svevo il protagonista scrive le memorie su richiesta del dottor S. Il narratore è inattendibile e il tempo non è cronologico: fumo, matrimonio e affari mostrano l'inettitudine di Zeno.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 205,
  "materia": "Italiano e Storia",
  "domanda": "Il fanciullino è un testo di poetica di Giovanni Pascoli.",
  "risposta": true,
  "spiegazione": "Pascoli vi descrive il poeta come un bambino che sa ancora meravigliarsi.",
  "approfondimento": "Ne Il fanciullino Pascoli sostiene che in ognuno vive un bambino capace di stupore. Il poeta gli dà voce e scopre relazioni nascoste nelle piccole cose, con un linguaggio intuitivo e simbolico.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 206,
  "materia": "Italiano e Storia",
  "domanda": "I Malavoglia è un romanzo di Gabriele D'Annunzio.",
  "risposta": false,
  "spiegazione": "I Malavoglia (1881) è di Giovanni Verga, capolavoro del Verismo.",
  "approfondimento": "Verga pubblica I Malavoglia nel 1881: la famiglia Toscano di Aci Trezza lotta contro la sventura. Usa l'impersonalità e il discorso indiretto libero, tratti del Verismo. È il primo romanzo del ciclo dei Vinti.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 207,
  "materia": "Italiano e Storia",
  "domanda": "Verga è il maggiore autore del Verismo.",
  "risposta": true,
  "spiegazione": "Scrisse Vita dei campi e I Malavoglia.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 208,
  "materia": "Italiano e Storia",
  "domanda": "Mastro-don Gesualdo è di Verga.",
  "risposta": true,
  "spiegazione": "Secondo dei Vinti.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 209,
  "materia": "Italiano e Storia",
  "domanda": "Rosso Malpelo è una novella di Verga.",
  "risposta": true,
  "spiegazione": "In Vita dei campi.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 210,
  "materia": "Italiano e Storia",
  "domanda": "Myricae è di D'Annunzio.",
  "risposta": false,
  "spiegazione": "È di Pascoli.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 211,
  "materia": "Italiano e Storia",
  "domanda": "Il piacere è di D'Annunzio.",
  "risposta": true,
  "spiegazione": "1889.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 212,
  "materia": "Italiano e Storia",
  "domanda": "Alcyone è una raccolta di D'Annunzio.",
  "risposta": true,
  "spiegazione": "Fa parte delle Laudi.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 213,
  "materia": "Italiano e Storia",
  "domanda": "X Agosto ricorda il padre di Pascoli.",
  "risposta": true,
  "spiegazione": "Ucciso nel 1867.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 214,
  "materia": "Italiano e Storia",
  "domanda": "Il fu Mattia Pascal è di Svevo.",
  "risposta": false,
  "spiegazione": "È di Pirandello.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 215,
  "materia": "Italiano e Storia",
  "domanda": "Pirandello vinse il Nobel nel 1934.",
  "risposta": true,
  "spiegazione": "Per il teatro e la narrativa.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 216,
  "materia": "Italiano e Storia",
  "domanda": "Uno, nessuno e centomila è di Pirandello.",
  "risposta": true,
  "spiegazione": "Il tema è l'identità.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 217,
  "materia": "Italiano e Storia",
  "domanda": "Sei personaggi in cerca d'autore è teatro nel teatro.",
  "risposta": true,
  "spiegazione": "1921.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 218,
  "materia": "Italiano e Storia",
  "domanda": "Una vita è di Verga.",
  "risposta": false,
  "spiegazione": "È di Svevo.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 219,
  "materia": "Italiano e Storia",
  "domanda": "Senilità è di Svevo.",
  "risposta": true,
  "spiegazione": "1898.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 220,
  "materia": "Italiano e Storia",
  "domanda": "Saba era di Trieste.",
  "risposta": true,
  "spiegazione": "Scrisse il Canzoniere.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 221,
  "materia": "Italiano e Storia",
  "domanda": "Ossi di seppia è di Montale.",
  "risposta": true,
  "spiegazione": "1925.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 222,
  "materia": "Italiano e Storia",
  "domanda": "Montale vinse il Nobel nel 1975.",
  "risposta": true,
  "spiegazione": "Poeta del male di vivere.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 223,
  "materia": "Italiano e Storia",
  "domanda": "L'allegria è di Quasimodo.",
  "risposta": false,
  "spiegazione": "È di Ungaretti.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 224,
  "materia": "Italiano e Storia",
  "domanda": "Quasimodo vinse il Nobel nel 1959.",
  "risposta": true,
  "spiegazione": "Dall'Ermetismo all'impegno.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 225,
  "materia": "Italiano e Storia",
  "domanda": "Il manifesto del Futurismo è del 1909.",
  "risposta": true,
  "spiegazione": "Di Marinetti.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 226,
  "materia": "Italiano e Storia",
  "domanda": "Se questo è un uomo è di Primo Levi.",
  "risposta": true,
  "spiegazione": "Testimonia Auschwitz.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 227,
  "materia": "Italiano e Storia",
  "domanda": "Calvino scrisse Il sentiero dei nidi di ragno.",
  "risposta": true,
  "spiegazione": "1947.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 228,
  "materia": "Italiano e Storia",
  "domanda": "L'età giolittiana precede la Grande guerra.",
  "risposta": true,
  "spiegazione": "Primo Novecento.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 229,
  "materia": "Italiano e Storia",
  "domanda": "Il suffragio universale maschile del 1912 includeva le donne.",
  "risposta": false,
  "spiegazione": "Solo uomini.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 230,
  "materia": "Italiano e Storia",
  "domanda": "L'Italia conquistò la Libia con la guerra del 1911-12.",
  "risposta": true,
  "spiegazione": "Contro l'Impero ottomano.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 231,
  "materia": "Italiano e Storia",
  "domanda": "La disfatta di Caporetto è del 1917.",
  "risposta": true,
  "spiegazione": "Ottobre.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 232,
  "materia": "Italiano e Storia",
  "domanda": "La Prima guerra mondiale finì nel 1917.",
  "risposta": false,
  "spiegazione": "Finì nel 1918.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 233,
  "materia": "Italiano e Storia",
  "domanda": "La Rivoluzione russa bolscevica è del 1917.",
  "risposta": true,
  "spiegazione": "Lenin al potere.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 234,
  "materia": "Italiano e Storia",
  "domanda": "La marcia su Roma è del 1922.",
  "risposta": true,
  "spiegazione": "Mussolini al governo.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 235,
  "materia": "Italiano e Storia",
  "domanda": "Matteotti fu assassinato nel 1924.",
  "risposta": true,
  "spiegazione": "Aveva denunciato i brogli.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 236,
  "materia": "Italiano e Storia",
  "domanda": "I Patti Lateranensi sono del 1929.",
  "risposta": true,
  "spiegazione": "Stato e Chiesa.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 237,
  "materia": "Italiano e Storia",
  "domanda": "Il crollo di Wall Street è del 1929.",
  "risposta": true,
  "spiegazione": "Grande depressione.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 238,
  "materia": "Italiano e Storia",
  "domanda": "Hitler divenne cancelliere nel 1933.",
  "risposta": true,
  "spiegazione": "Inizio del regime nazista.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 239,
  "materia": "Italiano e Storia",
  "domanda": "Le leggi razziali italiane sono del 1938.",
  "risposta": true,
  "spiegazione": "Contro gli ebrei.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 240,
  "materia": "Italiano e Storia",
  "domanda": "La Seconda guerra mondiale iniziò nel 1940.",
  "risposta": false,
  "spiegazione": "Nel 1939; l'Italia entrò nel 1940.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 241,
  "materia": "Italiano e Storia",
  "domanda": "L'armistizio italiano fu annunciato l'8 settembre 1943.",
  "risposta": true,
  "spiegazione": "Seguì la Resistenza.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 242,
  "materia": "Italiano e Storia",
  "domanda": "La Liberazione si celebra il 25 aprile.",
  "risposta": true,
  "spiegazione": "1945.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 243,
  "materia": "Italiano e Storia",
  "domanda": "Il referendum del 1946 scelse la Repubblica.",
  "risposta": true,
  "spiegazione": "2 giugno.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 244,
  "materia": "Italiano e Storia",
  "domanda": "La Costituzione entrò in vigore nel 1948.",
  "risposta": true,
  "spiegazione": "1 gennaio.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 245,
  "materia": "Italiano e Storia",
  "domanda": "La NATO nacque nel 1949.",
  "risposta": true,
  "spiegazione": "L'Italia è fondatrice.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 246,
  "materia": "Italiano e Storia",
  "domanda": "Il Patto di Varsavia era guidato dagli USA.",
  "risposta": false,
  "spiegazione": "Dall'URSS.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 247,
  "materia": "Italiano e Storia",
  "domanda": "La crisi di Cuba è del 1962.",
  "risposta": true,
  "spiegazione": "Rischio nucleare.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 248,
  "materia": "Italiano e Storia",
  "domanda": "I Trattati di Roma del 1957 istituirono la CEE.",
  "risposta": true,
  "spiegazione": "Sei Paesi fondatori.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 249,
  "materia": "Italiano e Storia",
  "domanda": "Il Piano Marshall aiutò la ricostruzione europea.",
  "risposta": true,
  "spiegazione": "Aiuti americani.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 250,
  "materia": "Italiano e Storia",
  "domanda": "La guerra di Corea iniziò nel 1960.",
  "risposta": false,
  "spiegazione": "Nel 1950.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 251,
  "materia": "Matematica",
  "domanda": "La derivata di un prodotto è il prodotto delle derivate.",
  "risposta": false,
  "spiegazione": "La regola è (fg)' = f'g + fg'.",
  "approfondimento": "La derivata del prodotto è f'g + fg'. Per esempio, la derivata di x sin x è sin x + x cos x. Il prodotto delle derivate darebbe solo cos x, che è sbagliato.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 252,
  "materia": "Matematica",
  "domanda": "La derivata di sin x è cos x.",
  "risposta": true,
  "spiegazione": "La derivata di sin x è cos x; quella di cos x è -sin x.",
  "approfondimento": "Le derivate fondamentali: sin x dà cos x e cos x dà -sin x. Per funzioni composte si moltiplica per la derivata dell'argomento: la derivata di sin 3x è 3 cos 3x.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 253,
  "materia": "Matematica",
  "domanda": "La derivata di una costante è uguale alla costante.",
  "risposta": false,
  "spiegazione": "La derivata di una costante è sempre zero.",
  "approfondimento": "La derivata misura la rapidità di variazione. Una costante non varia, quindi la derivata è zero. Una costante che moltiplica una funzione, invece, resta: la derivata di 5x è 5.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 254,
  "materia": "Matematica",
  "domanda": "Se la derivata prima è nulla in un punto, lì c'è sempre un massimo o un minimo.",
  "risposta": false,
  "spiegazione": "Può essere un flesso a tangente orizzontale, come x al cubo in zero.",
  "approfondimento": "La derivata nulla indica un punto stazionario. Per classificarlo si studia il segno della derivata intorno: se cambia da positivo a negativo è un massimo, al contrario un minimo, se non cambia è un flesso.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 255,
  "materia": "Matematica",
  "domanda": "Il limite di (sin x)/x per x che tende a 0 vale 1.",
  "risposta": true,
  "spiegazione": "È un limite notevole, con x espresso in radianti.",
  "approfondimento": "Il limite notevole sin x / x = 1 risolve la forma 0/0 e si dimostra con il confronto tra aree sulla circonferenza goniometrica. Serve per ricavare la derivata del seno. L'angolo va in radianti.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 256,
  "materia": "Matematica",
  "domanda": "Una funzione derivabile in un punto è anche continua in quel punto.",
  "risposta": true,
  "spiegazione": "La derivabilità implica la continuità; il contrario non è sempre vero.",
  "approfondimento": "Se una funzione è derivabile in un punto, il suo incremento tende a zero con quello della variabile, quindi è continua. Il valore assoluto di x è continuo in zero ma lì non è derivabile.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 257,
  "materia": "Matematica",
  "domanda": "La derivata di x^n è n x^(n-1).",
  "risposta": true,
  "spiegazione": "Regola della potenza.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 258,
  "materia": "Matematica",
  "domanda": "La derivata di e^x è e^x.",
  "risposta": true,
  "spiegazione": "Resta invariata.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 259,
  "materia": "Matematica",
  "domanda": "La derivata di ln x è 1/x.",
  "risposta": true,
  "spiegazione": "Per x positivo.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 260,
  "materia": "Matematica",
  "domanda": "La derivata di cos x è sin x.",
  "risposta": false,
  "spiegazione": "È -sin x.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 261,
  "materia": "Matematica",
  "domanda": "La derivata di tg x è 1/cos²x.",
  "risposta": true,
  "spiegazione": "Dove è definita.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 262,
  "materia": "Matematica",
  "domanda": "La derivata di 1/x è 1/x².",
  "risposta": false,
  "spiegazione": "È -1/x².",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 263,
  "materia": "Matematica",
  "domanda": "La derivata di radice di x è 1/(2 radice di x).",
  "risposta": true,
  "spiegazione": "Per x positivo.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 264,
  "materia": "Matematica",
  "domanda": "La derivata di e^(2x) è 2 e^(2x).",
  "risposta": true,
  "spiegazione": "Funzione composta.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 265,
  "materia": "Matematica",
  "domanda": "La derivata di x² è x.",
  "risposta": false,
  "spiegazione": "È 2x.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 266,
  "materia": "Matematica",
  "domanda": "La derivata di una somma è la somma delle derivate.",
  "risposta": true,
  "spiegazione": "Linearità.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 267,
  "materia": "Matematica",
  "domanda": "La derivata del quoziente è il quoziente delle derivate.",
  "risposta": false,
  "spiegazione": "(f'g - fg')/g².",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 268,
  "materia": "Matematica",
  "domanda": "La derivata è il coefficiente angolare della tangente.",
  "risposta": true,
  "spiegazione": "Nel punto.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 269,
  "materia": "Matematica",
  "domanda": "Se f' è positiva in un intervallo, f è crescente.",
  "risposta": true,
  "spiegazione": "Test di monotonia.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 270,
  "materia": "Matematica",
  "domanda": "Se f' è negativa, f cresce.",
  "risposta": false,
  "spiegazione": "Decresce.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 271,
  "materia": "Matematica",
  "domanda": "Se f'' è positiva, il grafico ha concavità verso l'alto.",
  "risposta": true,
  "spiegazione": "Convessa.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 272,
  "materia": "Matematica",
  "domanda": "In un flesso cambia la concavità.",
  "risposta": true,
  "spiegazione": "f'' cambia segno.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 273,
  "materia": "Matematica",
  "domanda": "f''=0 garantisce sempre un flesso.",
  "risposta": false,
  "spiegazione": "x^4 in zero non lo ha.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 274,
  "materia": "Matematica",
  "domanda": "Il dominio di ln x è x > 0.",
  "risposta": true,
  "spiegazione": "Argomento positivo.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 275,
  "materia": "Matematica",
  "domanda": "Il dominio di radice di x include i negativi.",
  "risposta": false,
  "spiegazione": "Solo x >= 0.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 276,
  "materia": "Matematica",
  "domanda": "1/x non è definita in zero.",
  "risposta": true,
  "spiegazione": "Denominatore nullo.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 277,
  "materia": "Matematica",
  "domanda": "Il limite di 1/x per x che va a infinito è 0.",
  "risposta": true,
  "spiegazione": "Asintoto orizzontale.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 278,
  "materia": "Matematica",
  "domanda": "Il limite di x² per x che va a meno infinito è meno infinito.",
  "risposta": false,
  "spiegazione": "È più infinito.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 279,
  "materia": "Matematica",
  "domanda": "y=1/x ha un asintoto verticale in x=0.",
  "risposta": true,
  "spiegazione": "Il limite è infinito.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 280,
  "materia": "Matematica",
  "domanda": "y=(2x+1)/x ha asintoto orizzontale y=2.",
  "risposta": true,
  "spiegazione": "Rapporto dei coefficienti.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 281,
  "materia": "Matematica",
  "domanda": "0/0 vale sempre 1.",
  "risposta": false,
  "spiegazione": "È una forma indeterminata.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 282,
  "materia": "Matematica",
  "domanda": "Il limite di (e^x - 1)/x in zero è 1.",
  "risposta": true,
  "spiegazione": "Limite notevole.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 283,
  "materia": "Matematica",
  "domanda": "Il limite di (1+1/n)^n è e.",
  "risposta": true,
  "spiegazione": "Circa 2,718.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 284,
  "materia": "Matematica",
  "domanda": "Una funzione pari è simmetrica rispetto all'asse y.",
  "risposta": true,
  "spiegazione": "f(-x)=f(x).",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 285,
  "materia": "Matematica",
  "domanda": "Una funzione dispari è simmetrica rispetto all'origine.",
  "risposta": true,
  "spiegazione": "f(-x)=-f(x).",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 286,
  "materia": "Matematica",
  "domanda": "sin x è una funzione pari.",
  "risposta": false,
  "spiegazione": "È dispari.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 287,
  "materia": "Matematica",
  "domanda": "cos x è periodica di periodo 2 pi.",
  "risposta": true,
  "spiegazione": "Come il seno.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 288,
  "materia": "Matematica",
  "domanda": "Il periodo di tg x è 2 pi.",
  "risposta": false,
  "spiegazione": "È pi.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 289,
  "materia": "Matematica",
  "domanda": "ln 1 vale 0.",
  "risposta": true,
  "spiegazione": "e^0=1.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 290,
  "materia": "Matematica",
  "domanda": "ln(ab) = ln a + ln b.",
  "risposta": true,
  "spiegazione": "Con a e b positivi.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 291,
  "materia": "Matematica",
  "domanda": "ln(a+b) = ln a + ln b.",
  "risposta": false,
  "spiegazione": "Vale per il prodotto.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 292,
  "materia": "Matematica",
  "domanda": "sin²x + cos²x = 1.",
  "risposta": true,
  "spiegazione": "Identità fondamentale.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 293,
  "materia": "Matematica",
  "domanda": "pi radianti sono 180 gradi.",
  "risposta": true,
  "spiegazione": "Conversione.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 294,
  "materia": "Matematica",
  "domanda": "e^x può essere negativa.",
  "risposta": false,
  "spiegazione": "È sempre positiva.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 295,
  "materia": "Matematica",
  "domanda": "Il teorema di Weierstrass richiede continuità su intervallo chiuso e limitato.",
  "risposta": true,
  "spiegazione": "Garantisce massimo e minimo.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 296,
  "materia": "Matematica",
  "domanda": "Ogni funzione continua è derivabile.",
  "risposta": false,
  "spiegazione": "Il valore assoluto di x in zero no.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 297,
  "materia": "Matematica",
  "domanda": "La primitiva di 2x è x² + c.",
  "risposta": true,
  "spiegazione": "Operazione inversa.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 298,
  "materia": "Matematica",
  "domanda": "L'integrale di cos x è sin x + c.",
  "risposta": true,
  "spiegazione": "Perché (sin x)'=cos x.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 299,
  "materia": "Matematica",
  "domanda": "La derivata di sin(x²) è cos(x²).",
  "risposta": false,
  "spiegazione": "È 2x cos(x²).",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 300,
  "materia": "Matematica",
  "domanda": "x² ha un minimo in x=0.",
  "risposta": true,
  "spiegazione": "f' cambia da negativa a positiva.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 301,
  "materia": "Meccanica del volo",
  "domanda": "I flap aumentano il coefficiente di portanza massimo.",
  "risposta": true,
  "spiegazione": "Così si riduce la velocità di stallo in decollo e atterraggio.",
  "approfondimento": "Estendendo i flap aumentano curvatura e, in certi tipi, superficie alare. Cresce la portanza massima ma anche la resistenza: poco flap aiuta il decollo, molto flap consente avvicinamenti più lenti e ripidi.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 302,
  "materia": "Meccanica del volo",
  "domanda": "In aria calma la distanza massima di planata si ottiene all'efficienza minima.",
  "risposta": false,
  "spiegazione": "La massima distanza si ha all'efficienza massima, cioè con l'angolo di planata minimo.",
  "approfondimento": "In planata senza vento la distanza percorsa è la quota persa moltiplicata per l'efficienza, rapporto tra portanza e resistenza. Con efficienza 12 e 1000 m di quota si coprono 12 km. La velocità di massima efficienza va quindi mantenuta.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 303,
  "materia": "Meccanica del volo",
  "domanda": "La velocità di stallo aumenta con il fattore di carico.",
  "risposta": true,
  "spiegazione": "La velocità di stallo cresce con la radice quadrata del fattore di carico.",
  "approfondimento": "La velocità di stallo in manovra è Vs per la radice di n. Con n = 2, in virata a 60 gradi, aumenta di circa il 41 per cento. Per questo le virate strette a bassa quota e bassa velocità sono pericolose.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 304,
  "materia": "Meccanica del volo",
  "domanda": "In volo livellato uniforme la portanza uguaglia il peso.",
  "risposta": true,
  "spiegazione": "Senza accelerazione verticale le due forze si equilibrano: L = W.",
  "approfondimento": "In volo livellato, rettilineo e uniforme l'accelerazione è nulla: la portanza equilibra il peso e la spinta equilibra la resistenza. Se la velocità cala, serve più incidenza per mantenere la stessa portanza.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 305,
  "materia": "Meccanica del volo",
  "domanda": "In virata corretta a 60 gradi di bank il fattore di carico è 1,5.",
  "risposta": false,
  "spiegazione": "n = 1 / cos(bank). A 60 gradi il fattore di carico vale 2.",
  "approfondimento": "In virata corretta la componente verticale della portanza deve reggere il peso, quindi n = 1/cos del bank. A 30 gradi vale circa 1,15, a 45 gradi 1,41, a 60 gradi 2: l'ala sostiene il doppio del peso.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 306,
  "materia": "Meccanica del volo",
  "domanda": "La resistenza indotta diminuisce, in volo livellato, se la velocità aumenta.",
  "risposta": true,
  "spiegazione": "Più veloce, serve meno incidenza: si riducono coefficiente di portanza e resistenza indotta.",
  "approfondimento": "La resistenza indotta nasce dalla portanza e dai vortici alle estremità alari. In volo livellato è inversamente proporzionale al quadrato della velocità. Quella parassita invece cresce: dove si equivalgono la resistenza totale è minima.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 307,
  "materia": "Meccanica del volo",
  "domanda": "Le quattro forze in volo sono portanza, peso, spinta e resistenza.",
  "risposta": true,
  "spiegazione": "Agiscono sul baricentro nei diagrammi semplificati.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 308,
  "materia": "Meccanica del volo",
  "domanda": "La portanza è perpendicolare al vento relativo.",
  "risposta": true,
  "spiegazione": "La resistenza è parallela.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 309,
  "materia": "Meccanica del volo",
  "domanda": "La portanza è sempre verticale.",
  "risposta": false,
  "spiegazione": "In virata o salita è inclinata.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 310,
  "materia": "Meccanica del volo",
  "domanda": "La portanza cresce con il quadrato della velocità.",
  "risposta": true,
  "spiegazione": "A parità di incidenza, densità e superficie.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 311,
  "materia": "Meccanica del volo",
  "domanda": "La portanza non dipende dalla densità dell'aria.",
  "risposta": false,
  "spiegazione": "È proporzionale alla densità.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 312,
  "materia": "Meccanica del volo",
  "domanda": "La portanza è proporzionale alla superficie alare.",
  "risposta": true,
  "spiegazione": "L = 1/2 rho V² S Cl.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 313,
  "materia": "Meccanica del volo",
  "domanda": "L'angolo d'attacco è tra corda e vento relativo.",
  "risposta": true,
  "spiegazione": "Non va confuso con l'assetto.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 314,
  "materia": "Meccanica del volo",
  "domanda": "Lo stallo avviene sempre alla stessa velocità.",
  "risposta": false,
  "spiegazione": "Avviene allo stesso angolo critico.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 315,
  "materia": "Meccanica del volo",
  "domanda": "Superato l'angolo critico la portanza diminuisce.",
  "risposta": true,
  "spiegazione": "Il flusso si separa.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 316,
  "materia": "Meccanica del volo",
  "domanda": "Lo stallo dipende dal peso: più peso, più velocità di stallo.",
  "risposta": true,
  "spiegazione": "Cresce con la radice del peso.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 317,
  "materia": "Meccanica del volo",
  "domanda": "L'efficienza è il rapporto tra resistenza e portanza.",
  "risposta": false,
  "spiegazione": "È portanza diviso resistenza.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 318,
  "materia": "Meccanica del volo",
  "domanda": "La polare lega Cl e Cd.",
  "risposta": true,
  "spiegazione": "Descrive l'ala o il velivolo.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 319,
  "materia": "Meccanica del volo",
  "domanda": "La resistenza parassita diminuisce con la velocità.",
  "risposta": false,
  "spiegazione": "Aumenta con il quadrato.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 320,
  "materia": "Meccanica del volo",
  "domanda": "Le winglet riducono la resistenza indotta.",
  "risposta": true,
  "spiegazione": "Attenuano i vortici.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 321,
  "materia": "Meccanica del volo",
  "domanda": "Un allungamento alare maggiore riduce la resistenza indotta.",
  "risposta": true,
  "spiegazione": "Gli alianti lo sfruttano.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 322,
  "materia": "Meccanica del volo",
  "domanda": "Nel volo librato c'è la spinta del motore.",
  "risposta": false,
  "spiegazione": "Il moto è sostenuto dal peso.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 323,
  "materia": "Meccanica del volo",
  "domanda": "In planata l'angolo minimo si ha all'efficienza massima.",
  "risposta": true,
  "spiegazione": "tg gamma = 1/E.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 324,
  "materia": "Meccanica del volo",
  "domanda": "Il peso aumenta la distanza di planata massima.",
  "risposta": false,
  "spiegazione": "La distanza non cambia, cambia la velocità.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 325,
  "materia": "Meccanica del volo",
  "domanda": "Il vento contrario riduce la distanza di planata sul terreno.",
  "risposta": true,
  "spiegazione": "Riduce la velocità al suolo.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 326,
  "materia": "Meccanica del volo",
  "domanda": "Il rateo di salita dipende dall'eccesso di potenza.",
  "risposta": true,
  "spiegazione": "Diviso per il peso.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 327,
  "materia": "Meccanica del volo",
  "domanda": "L'angolo di salita dipende solo dalla velocità.",
  "risposta": false,
  "spiegazione": "Dipende dall'eccesso di spinta diviso il peso.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 328,
  "materia": "Meccanica del volo",
  "domanda": "Alla quota di tangenza teorica il rateo di salita è zero.",
  "risposta": true,
  "spiegazione": "Non c'è eccesso di potenza.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 329,
  "materia": "Meccanica del volo",
  "domanda": "La quota di tangenza pratica ha un rateo residuo piccolo.",
  "risposta": true,
  "spiegazione": "Spesso 100 piedi al minuto.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 330,
  "materia": "Meccanica del volo",
  "domanda": "In virata la forza centripeta è data dalla portanza inclinata.",
  "risposta": true,
  "spiegazione": "È la sua componente orizzontale.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 331,
  "materia": "Meccanica del volo",
  "domanda": "Il raggio di virata diminuisce aumentando la velocità.",
  "risposta": false,
  "spiegazione": "Aumenta con il quadrato della velocità.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 332,
  "materia": "Meccanica del volo",
  "domanda": "A parità di velocità, più bank riduce il raggio.",
  "risposta": true,
  "spiegazione": "R = V² / (g tg phi).",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 333,
  "materia": "Meccanica del volo",
  "domanda": "La virata standard è di 3 gradi al secondo.",
  "risposta": true,
  "spiegazione": "Un giro in 2 minuti.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 334,
  "materia": "Meccanica del volo",
  "domanda": "In virata la velocità di stallo diminuisce.",
  "risposta": false,
  "spiegazione": "Aumenta.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 335,
  "materia": "Meccanica del volo",
  "domanda": "L'inviluppo di volo mostra fattori di carico e velocità ammessi.",
  "risposta": true,
  "spiegazione": "Si chiama diagramma V-n.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 336,
  "materia": "Meccanica del volo",
  "domanda": "La VNE si può superare in aria turbolenta.",
  "risposta": false,
  "spiegazione": "Non va mai superata.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 337,
  "materia": "Meccanica del volo",
  "domanda": "Sotto la velocità di manovra un singolo comando a fondo corsa su un asse non supera i limiti strutturali.",
  "risposta": true,
  "spiegazione": "Non protegge da comandi ripetuti o combinati.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 338,
  "materia": "Meccanica del volo",
  "domanda": "Il rollio avviene intorno all'asse longitudinale.",
  "risposta": true,
  "spiegazione": "Si comanda con gli alettoni.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 339,
  "materia": "Meccanica del volo",
  "domanda": "Il beccheggio si comanda con l'equilibratore.",
  "risposta": true,
  "spiegazione": "Asse trasversale.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 340,
  "materia": "Meccanica del volo",
  "domanda": "Il timone di direzione controlla il beccheggio.",
  "risposta": false,
  "spiegazione": "Controlla l'imbardata.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 341,
  "materia": "Meccanica del volo",
  "domanda": "Un baricentro avanzato aumenta la stabilità longitudinale.",
  "risposta": true,
  "spiegazione": "Ma richiede più sforzo sui comandi.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 342,
  "materia": "Meccanica del volo",
  "domanda": "Un baricentro molto arretrato è sempre sicuro.",
  "risposta": false,
  "spiegazione": "Riduce la stabilità.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 343,
  "materia": "Meccanica del volo",
  "domanda": "Il diedro alare favorisce la stabilità laterale.",
  "risposta": true,
  "spiegazione": "Tende a raddrizzare l'ala.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 344,
  "materia": "Meccanica del volo",
  "domanda": "L'effetto suolo riduce la resistenza indotta.",
  "risposta": true,
  "spiegazione": "Entro circa un'apertura alare.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 345,
  "materia": "Meccanica del volo",
  "domanda": "Il numero di Mach è velocità diviso velocità del suono.",
  "risposta": true,
  "spiegazione": "La seconda dipende dalla temperatura.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 346,
  "materia": "Meccanica del volo",
  "domanda": "La velocità del suono aumenta se l'aria si raffredda.",
  "risposta": false,
  "spiegazione": "Diminuisce.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 347,
  "materia": "Meccanica del volo",
  "domanda": "La freccia alare ritarda gli effetti di compressibilità.",
  "risposta": true,
  "spiegazione": "Alza il Mach critico.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 348,
  "materia": "Meccanica del volo",
  "domanda": "Il turbofan ha un flusso secondario che non passa nel combustore.",
  "risposta": true,
  "spiegazione": "Migliora consumi e rumore.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 349,
  "materia": "Meccanica del volo",
  "domanda": "Nella turbina a gas lo scarico precede la compressione.",
  "risposta": false,
  "spiegazione": "Ordine: presa, compressore, combustore, turbina, ugello.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 350,
  "materia": "Meccanica del volo",
  "domanda": "La pressurizzazione mantiene in cabina una quota equivalente ridotta.",
  "risposta": true,
  "spiegazione": "Spesso sotto 8000 piedi.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 351,
  "materia": "Navigazione",
  "domanda": "Sulla carta di Mercatore la lossodromia è una retta.",
  "risposta": true,
  "spiegazione": "La carta è conforme e con meridiani paralleli: la rotta costante diventa una retta.",
  "approfondimento": "La proiezione di Mercatore è cilindrica modificata e conforme: conserva gli angoli. I meridiani sono paralleli, quindi una rotta che li taglia con angolo costante, la lossodromia, appare dritta. In cambio le distanze si dilatano con la latitudine.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 352,
  "materia": "Navigazione",
  "domanda": "La lossodromia è sempre il percorso più breve tra due punti.",
  "risposta": false,
  "spiegazione": "Il percorso più breve è l'ortodromia; coincidono solo lungo equatore e meridiani.",
  "approfondimento": "L'ortodromia è l'arco minore di cerchio massimo ed è la via più breve sulla sfera. La lossodromia mantiene rotta costante, comoda da seguire ma più lunga. La differenza cresce alle alte latitudini e sulle tratte lunghe in direzione est-ovest.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 353,
  "materia": "Navigazione",
  "domanda": "L'ILS fornisce guida sia in azimut sia sul sentiero di discesa.",
  "risposta": true,
  "spiegazione": "Il localizzatore dà l'allineamento, il glide path la pendenza.",
  "approfondimento": "L'ILS comprende il localizzatore, che guida l'allineamento con la pista, e il glide path, che guida la discesa, di norma a 3 gradi. Marker o DME danno informazioni di distanza.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 354,
  "materia": "Navigazione",
  "domanda": "Un nodo equivale a un miglio nautico all'ora.",
  "risposta": true,
  "spiegazione": "Un nodo è 1 NM all'ora, cioè 1,852 km/h.",
  "approfondimento": "Il miglio nautico vale 1852 m, circa un primo di latitudine. Il nodo è quindi 1,852 km/h. Volando a 240 nodi si percorrono 4 NM al minuto: un calcolo mentale utile nei piani di volo.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 355,
  "materia": "Navigazione",
  "domanda": "La prua magnetica è la prua vera corretta della declinazione magnetica.",
  "risposta": true,
  "spiegazione": "La declinazione è l'angolo tra Nord vero e Nord magnetico: si somma se Ovest, si sottrae se Est.",
  "approfondimento": "Il Nord magnetico non coincide con quello geografico: l'angolo è la declinazione. Si ha PM = PV - d, con d positiva verso Est. La bussola richiede poi anche la correzione di deviazione, dovuta ai campi magnetici di bordo.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 356,
  "materia": "Navigazione",
  "domanda": "Il DME fornisce il rilevamento magnetico dalla stazione.",
  "risposta": false,
  "spiegazione": "Il DME misura la distanza obliqua. Il rilevamento lo danno VOR o ADF.",
  "approfondimento": "Il DME funziona con interrogazione e risposta: l'apparato di bordo misura il tempo e ricava la distanza obliqua. Sopra la stazione indica circa l'altezza. Abbinato al VOR permette di fissare la posizione con rilevamento e distanza.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 357,
  "materia": "Navigazione",
  "domanda": "Il GPS calcola la posizione misurando il rilevamento dei satelliti.",
  "risposta": false,
  "spiegazione": "Misura le distanze dai tempi di arrivo dei segnali: ne servono quattro.",
  "approfondimento": "Ogni satellite trasmette ora e posizione. Il ricevitore calcola le pseudodistanze dai tempi di propagazione. Quattro satelliti risolvono tre coordinate e l'errore del proprio orologio.",
  "controllata": false,
  "fonte": null
 },
 {
  "id": 358,
  "materia": "Navigazione",
  "domanda": "L'equatore è un cerchio massimo.",
  "risposta": true,
  "spiegazione": "Il suo piano passa per il centro della Terra.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 359,
  "materia": "Navigazione",
  "domanda": "Tutti i paralleli sono cerchi massimi.",
  "risposta": false,
  "spiegazione": "Solo l'equatore lo è.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 360,
  "materia": "Navigazione",
  "domanda": "La latitudine va da 0 a 90 gradi, Nord o Sud.",
  "risposta": true,
  "spiegazione": "Si misura a partire dall'equatore.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 361,
  "materia": "Navigazione",
  "domanda": "La longitudine va da 0 a 360 gradi Est.",
  "risposta": false,
  "spiegazione": "Va da 0 a 180, Est o Ovest di Greenwich.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 362,
  "materia": "Navigazione",
  "domanda": "Un primo di latitudine vale circa un miglio nautico.",
  "risposta": true,
  "spiegazione": "1 grado corrisponde quindi a circa 60 NM.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 363,
  "materia": "Navigazione",
  "domanda": "Un grado di longitudine vale 60 NM a ogni latitudine.",
  "risposta": false,
  "spiegazione": "Si riduce con il coseno della latitudine.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 364,
  "materia": "Navigazione",
  "domanda": "15 gradi di longitudine corrispondono a un'ora di tempo.",
  "risposta": true,
  "spiegazione": "La Terra ruota di 360 gradi in 24 ore.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 365,
  "materia": "Navigazione",
  "domanda": "L'ortodromia taglia i meridiani con angoli in genere diversi.",
  "risposta": true,
  "spiegazione": "La rotta ortodromica cambia lungo il percorso.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 366,
  "materia": "Navigazione",
  "domanda": "Sulla carta di Mercatore la scala è costante.",
  "risposta": false,
  "spiegazione": "La scala aumenta con la latitudine.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 367,
  "materia": "Navigazione",
  "domanda": "La carta conica di Lambert è conforme.",
  "risposta": true,
  "spiegazione": "Conserva gli angoli ed è usata in navigazione aerea.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 368,
  "materia": "Navigazione",
  "domanda": "La proiezione stereografica polare è adatta alle alte latitudini.",
  "risposta": true,
  "spiegazione": "Ha poca deformazione vicino al polo.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 369,
  "materia": "Navigazione",
  "domanda": "La deviazione dipende solo dal luogo geografico.",
  "risposta": false,
  "spiegazione": "Dipende dal campo magnetico di bordo e dalla prua.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 370,
  "materia": "Navigazione",
  "domanda": "Le linee isogone uniscono punti di uguale declinazione.",
  "risposta": true,
  "spiegazione": "Le agone hanno declinazione zero.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 371,
  "materia": "Navigazione",
  "domanda": "La rotta e la prua coincidono sempre.",
  "risposta": false,
  "spiegazione": "Con vento laterale differiscono per la deriva.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 372,
  "materia": "Navigazione",
  "domanda": "La velocità al suolo dipende anche dal vento.",
  "risposta": true,
  "spiegazione": "È la somma vettoriale di TAS e vento.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 373,
  "materia": "Navigazione",
  "domanda": "Il vento contrario aumenta la velocità al suolo.",
  "risposta": false,
  "spiegazione": "La riduce.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 374,
  "materia": "Navigazione",
  "domanda": "A parità di IAS, la TAS in genere aumenta con la quota.",
  "risposta": true,
  "spiegazione": "L'aria è meno densa.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 375,
  "materia": "Navigazione",
  "domanda": "A 120 nodi si percorrono 2 NM al minuto.",
  "risposta": true,
  "spiegazione": "120 diviso 60.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 376,
  "materia": "Navigazione",
  "domanda": "Un volo di 300 NM a 150 nodi dura 3 ore.",
  "risposta": false,
  "spiegazione": "Dura 2 ore.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 377,
  "materia": "Navigazione",
  "domanda": "Il consumo totale è il consumo orario per il tempo di volo.",
  "risposta": true,
  "spiegazione": "Si aggiungono poi le riserve.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 378,
  "materia": "Navigazione",
  "domanda": "Il punto di non ritorno è l'ultimo da cui si può rientrare alla partenza.",
  "risposta": true,
  "spiegazione": "Dipende da autonomia e vento.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 379,
  "materia": "Navigazione",
  "domanda": "Il punto critico di ugual tempo dipende dal combustibile a bordo.",
  "risposta": false,
  "spiegazione": "Dipende da distanza e velocità al suolo nei due sensi.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 380,
  "materia": "Navigazione",
  "domanda": "Il VOR fornisce radiali riferite al Nord magnetico.",
  "risposta": true,
  "spiegazione": "La radiale si misura uscendo dalla stazione.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 381,
  "materia": "Navigazione",
  "domanda": "Il VOR opera in banda HF.",
  "risposta": false,
  "spiegazione": "Opera in VHF, 108-117,95 MHz.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 382,
  "materia": "Navigazione",
  "domanda": "L'NDB trasmette in UHF.",
  "risposta": false,
  "spiegazione": "Trasmette in LF e MF.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 383,
  "materia": "Navigazione",
  "domanda": "L'ADF indica la direzione verso l'NDB.",
  "risposta": true,
  "spiegazione": "L'ago punta la stazione.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 384,
  "materia": "Navigazione",
  "domanda": "Il localizzatore dell'ILS opera in VHF.",
  "risposta": true,
  "spiegazione": "Il glide path opera in UHF.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 385,
  "materia": "Navigazione",
  "domanda": "Il GNSS non è influenzato dalla ionosfera.",
  "risposta": false,
  "spiegazione": "La ionosfera ritarda il segnale.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 386,
  "materia": "Navigazione",
  "domanda": "La navigazione inerziale non richiede segnali esterni in volo.",
  "risposta": true,
  "spiegazione": "Usa accelerometri e giroscopi.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 387,
  "materia": "Navigazione",
  "domanda": "L'errore di un sistema inerziale diminuisce col tempo.",
  "risposta": false,
  "spiegazione": "Tende ad accumularsi.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 388,
  "materia": "Navigazione",
  "domanda": "Il radar Doppler misura velocità al suolo e deriva.",
  "risposta": true,
  "spiegazione": "Sfrutta lo spostamento di frequenza.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 389,
  "materia": "Navigazione",
  "domanda": "Il METAR è un'osservazione delle condizioni attuali.",
  "risposta": true,
  "spiegazione": "Le previsioni aeroportuali sono i TAF.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 390,
  "materia": "Navigazione",
  "domanda": "Il TAF riporta solo il tempo già osservato.",
  "risposta": false,
  "spiegazione": "È una previsione.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 391,
  "materia": "Navigazione",
  "domanda": "Il SIGMET segnala fenomeni pericolosi per il volo.",
  "risposta": true,
  "spiegazione": "Per esempio turbolenza forte o ghiaccio.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 392,
  "materia": "Navigazione",
  "domanda": "Il cumulonembo è associato ai temporali.",
  "risposta": true,
  "spiegazione": "Comporta turbolenza, grandine e windshear.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 393,
  "materia": "Navigazione",
  "domanda": "In atmosfera standard al livello del mare ci sono 0 gradi.",
  "risposta": false,
  "spiegazione": "Ci sono 15 gradi e 1013,25 hPa.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 394,
  "materia": "Navigazione",
  "domanda": "Il gradiente termico standard è circa 2 gradi ogni 1000 piedi.",
  "risposta": true,
  "spiegazione": "Sono 6,5 gradi al km.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 395,
  "materia": "Navigazione",
  "domanda": "Nell'emisfero Nord il vento gira in senso orario intorno a una bassa pressione.",
  "risposta": false,
  "spiegazione": "Gira in senso antiorario.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 396,
  "materia": "Navigazione",
  "domanda": "La nebbia riduce la visibilità sotto 1000 m.",
  "risposta": true,
  "spiegazione": "Sopra si parla di foschia.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 397,
  "materia": "Navigazione",
  "domanda": "Il ghiaccio sulle ali aumenta la portanza.",
  "risposta": false,
  "spiegazione": "La riduce e aumenta lo stallo e il peso.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 398,
  "materia": "Navigazione",
  "domanda": "L'autopilota può seguire una rotta impostata nell'FMS.",
  "risposta": true,
  "spiegazione": "L'FMS gestisce piano di volo e navigazione.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 399,
  "materia": "Navigazione",
  "domanda": "Il PFD mostra assetto, velocità e quota.",
  "risposta": true,
  "spiegazione": "È lo schermo primario di volo.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 },
 {
  "id": 400,
  "materia": "Navigazione",
  "domanda": "In navigazione le direzioni si misurano da 000 a 360 gradi.",
  "risposta": true,
  "spiegazione": "Dal Nord in senso orario.",
  "approfondimento": null,
  "controllata": false,
  "fonte": null
 }
];
