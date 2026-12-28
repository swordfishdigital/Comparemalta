/* CompareMalta.ai: static front-end (EN / MT / IT). Reads JSON produced daily by /feeds into /data.
   Design language: "CompareMalta.ai.pdf" (Space Grotesk, navy / royal blue / stone). Mascot: Blue, the blue rock thrush (il-merill in Maltese). */
(() => {
"use strict";
const V = window.CMV;

/* ---------- strings ---------- */
const T = {
 en:{navMore:"More",oaTitle:"Open a bank account online",oaLead:"Personal or business: see who lets you apply from your phone, who can apply and how long it takes, then go straight to the application.",oaPersonal:"Personal account",oaBusiness:"Business account",nlConfirmed:"You're confirmed. Blue's weekly will land in your inbox every Monday.",pMail:"Your email app should open with your message ready to send. If it does not, write to us at",srcLink:"source",mMorning:"Malta this morning",mAfternoon:"Malta this afternoon",mEvening:"Malta this evening",newsAt:"News updated at",nlEyebrow:"Weekly newsletter",nlTitle:"Blue's weekly: Malta's best rates every Monday",nlSub:"The best picks, rate changes, markets and the week's news in one short email. Free, and you can unsubscribe at any time.",nlPh:"Your email",nlBtn:"Subscribe",nlConsent:"I agree to receive the weekly CompareMalta.ai newsletter. I can unsubscribe at any time.",nlOk:"Almost done. Check your inbox and confirm your subscription.",nlOkDirect:"You're subscribed. See you on Monday.",nlErr:"We could not subscribe you right now. Please try again later.",nlBad:"Please enter a valid email and tick the box.",nlLatest:"This week's issue",nlNav:"Newsletter",pTitle:"Partner with CompareMalta.ai",pEyebrow:"Partnerships",pLead:"Banks, fintechs, telcos, insurers, brokers and restaurants: list your products, send us rate updates, or talk to us about referral, advertising and data partnerships. Rankings stay independent and are never for sale.",pName:"Your name",pCompany:"Company",pEmail:"Work email",pType:"What is it about?",pTypes:["List or update our products","Referral or affiliate partnership","Advertising","Data and API","Press","Other"],pMsg:"Message",pConsent:"I agree that CompareMalta.ai may contact me about this request.",pSend:"Send message",pOk:"Thank you. Your message is with us and we will get back to you soon.",pErr:"We could not send your message right now. Please try again later.",pBand:"Are you a bank, fintech, telco or restaurant in Malta?",pBandSub:"Get your products listed and kept up to date, or talk to us about partnerships.",pCta:"Partner with us",pWhy:["Listed for free, ranked on merit","Daily refreshed rates and plans","Reach people comparing in English, Malti and Italiano"],fPartner:"Partner with us",ctaOpen:"Open account",ctaApply:"Apply now",ctaPlan:"Get this plan",ctaQuote:"Get a quote",ctaSend:"Send money",ctaBook:"Book a table",ctaPos:"Start taking cards",featured:"Featured",visit:"Visit site",dirs:"Directions",onSite:"on the provider's site",thinking:"Blue is checking every provider…",aiNote:"AI answer from today's data. Always confirm details with the provider.",followPh:"Ask a follow-up…",sample:"Sample data",
  vidBack:"Close",nIns:"Insurance",insOnline:"Online quote",insReq:"Quote on request",nBanking:"Banking",nLoans:"Loans & Mortgages",nCards:"Cards",nBusiness:"Business",nPos:"POS",nFx:"FX",nGroc:"Groceries",nTelco:"Telco",nEat:"Eat",nMarkets:"Markets",nNews:"News",
  ask:"Ask Blue",live:"Live · updated daily",mseIdx:"MSE Index",ecb:"ECB deposit rate",mkFx:"Currencies",mkCmd:"Commodities",mkIdx:"Indices",mkAll:"All markets",mkSrcFx:"Euro reference rates, ECB",mkSrcMk:"Delayed prices",mkVsEur:"per 1 euro",brent:"Brent",
  eyebrow:"Malta's comparison engine",h1a:"Every Maltese rate, plan and table,",h1b:"side by side.",
  lead:"Accounts, loans, mortgages, cards, mobile plans and where to eat. Refreshed every morning in English, Malti and Italiano.",
  ph:"e.g. best savings account for €20k",compare:"Compare",chips:["Mortgage rates","5G plans","Business accounts","Lunch in Valletta"],
  says:"Blue says",quote:"Tell me what you need. I'll fly through every provider and bring back the best three.",
  whatCmp:"What are you comparing?",allCats:"All categories →",
  c:{banking:["Banking","Current & savings accounts"],loans:["Loans & Mortgages","Home, personal, car"],cards:["Credit cards","Cashback, travel, low APR"],business:["Business & fintech","SME accounts, POS, FX"],telco:["Telco","Mobile, fibre, TV bundles"],eat:["Restaurants","Where Malta eats this week"],markets:["Markets & FX","MSE, global indices, currencies"],groceries:["Supermarkets","Prices, loyalty, delivery"],today:["Malta today","Daily news digest"]},
  topEyebrow:"Today's top table",topT:{savings:"12-month fixed deposits in Malta",mortgages:"Variable-rate mortgages in Malta",mobile:"Mobile plans in Malta"},tabs:{savings:"Savings",mortgages:"Mortgages",mobile:"Mobile"},
  thrush:"Blue score",bestPick:"Best pick",viewDeal:"View deal",
  refreshed:"Rates refreshed daily at {t} from provider sites. CompareMalta.ai may earn a commission, but rankings are never paid for.",
  morning:"Malta this morning",artBadge:"Blue recommends",privacyMh:"<h2>Money Health</h2><p>Your Money Health answers and results stay in your browser: answers in this tab only, saved results on this device only if you choose to save them. We do not receive or store them. If you choose to check your numbers with a document, we send that file once to our AI provider (Anthropic) inside a single request, only after you tick the consent box. Only budgeting figures come back (income, spending, repayments, balances, months covered). We do not store or log the document, and names, addresses and account numbers are not returned. You confirm every figure before it is used, and the score is always worked out in your browser with fixed, published rules. Uploading a document never raises your score.</p>",mhNew:"New · Free · 3 minutes",mhBandH:"Understand your money. One simple step at a time.",mhBandP:"Get your free Money Health Score, see what\'s working and find your next practical step. Your answers first, documents only if you choose.",mhBandCta:"Check my Money Health",blogTitle:"Blue's picks",blogLead:"Guides, rankings and deep dives from CompareMalta.ai to help you live, eat and bank better in Malta. New ones every Monday, Wednesday and Friday, and every article stays here.",blogLatest:"Latest from Blue",tabNews:"All news",artBy:"Blue Pick · By {a}, CompareMalta.ai",artPhotos:"Photos",artSources:"Sources",artVisit:"Website",artMap:"Map",artBack:"All of Blue's picks",artNotFound:"This article is not available.",readArt:"Read the article",readSum:"Read summary →",fullMk:"Full markets page →",mkt:"Markets",
  footTag:"Independent comparisons for life and business in Malta. Updated daily. English · Malti · Italiano.",fCompare:"Compare",fDaily:"Daily",fAbout:"About",fNews:"News",fMarkets:"Markets",fFx:"FX",fLoans:"Loans",fHow:"How we rank",fContact:"Contact",
  filter:"Filter…",sortBy:"Sort by",updated:"Updated",checked:"Checked",notChecked:"Catalogue data",stale:"Last known",affiliated:"Related party",
  all:"All",sources:"Sources",mse:"Malta Stock Exchange",global:"Global indices & commodities",crypto:"Crypto (EUR)",fx:"FX rates (ECB)",
  loanCalc:"Loan calculator",mortCalc:"Mortgage calculator",fxCalc:"Currency converter",amount:"Amount (€)",amt:"Amount",rate:"Interest rate (% p.a.)",years:"Term (years)",fee:"Upfront fees (€)",
  monthly:"Monthly payment",totalPay:"Total repayment",totalInt:"Total interest",aprc:"Est. APRC",price:"Property price (€)",deposit:"Deposit (€)",from:"From",to:"To",
  area:"Area",cuisine:"Cuisine",priceL:"Price",openMaps:"Open",diningLead:"Filter by area, cuisine and budget.",todayDining:"Today's picks",calc:"Tools",
  demo:"Preview mode: figures are sample data. Live values replace them on the first daily feed run.",
  disclaimer:"Not financial advice. Always confirm rates with the provider before applying.",
  feeds:"Feeds",low:"lower is better",high:"higher is better",free:"Free",unlimited:"Unlimited",results:"results",noRes:"No results.",
  tip:"Blue's tip",tipTxt:"Look at the total cost, not just the headline rate. Fees and terms can change the ranking.",mNo:"Blue looked everywhere but found nothing. Try another word.",
  howTitle:"How we rank",howTxt:"Every table is ranked by the Blue score (0 to 10). For each category we pick the metrics that matter most to you (rate, fees, speed, data), normalise each across all providers (best = 1, worst = 0), weight them and scale to 10. Providers cannot pay to change their position.",weights:"Weights",
  contactTxt:"Contact details will be published here at launch.",
  askSub:"Ask in plain words and I'll find the best three.",askHint:"Try:",askChips:["Best savings for €20k","Cheapest unlimited mobile","Business account with multi-currency","Seafood in Marsaxlokk"],
  askNone:"I couldn't tell what to compare. Try one of the examples, or pick a category.",askHere:"Here are the best three I found in",seeTable:"See the full table →",allCatsTitle:"All categories"},
 mt:{navMore:"Aktar",oaTitle:"Iftaħ kont bankarju online",oaLead:"Personali jew tan-negozju: ara min iħallik tapplika mill-mowbajl, min jista' japplika u kemm jieħu żmien, imbagħad mur dritt għall-applikazzjoni.",oaPersonal:"Kont personali",oaBusiness:"Kont tan-negozju",nlConfirmed:"Ikkonfermajt. Blue kull ġimgħa jasal fl-inbox tiegħek kull nhar ta' Tnejn.",pMail:"L-app tal-email tiegħek għandha tinfetaħ bil-messaġġ lest biex tibagħtu. Jekk ma tinfetaħx, iktbilna fuq",srcLink:"sors",mMorning:"Malta dalgħodu",mAfternoon:"Malta llum waranofsinhar",mEvening:"Malta llejla",newsAt:"Aħbarijiet aġġornati fil-",nlEyebrow:"Newsletter ta' kull ġimgħa",nlTitle:"Blue kull ġimgħa: l-aħjar rati ta' Malta kull nhar ta' Tnejn",nlSub:"L-aħjar għażliet, bidliet fir-rati, is-swieq u l-aħbarijiet tal-ġimgħa f'email qasira waħda. B'xejn, u tista' tneħħi s-sottoskrizzjoni meta trid.",nlPh:"L-email tiegħek",nlBtn:"Issottoskrivi",nlConsent:"Naqbel li nirċievi n-newsletter ta' kull ġimgħa ta' CompareMalta.ai. Nista' nneħħi s-sottoskrizzjoni meta rrid.",nlOk:"Kważi lest. Iċċekkja l-inbox tiegħek u kkonferma s-sottoskrizzjoni.",nlOkDirect:"Issa int sottoskritt. Narawk nhar it-Tnejn.",nlErr:"Ma stajniex nissottoskrivuk issa. Erġa' pprova aktar tard.",nlBad:"Daħħal email valida u immarka l-kaxxa.",nlLatest:"Il-ħarġa ta' din il-ġimgħa",nlNav:"Newsletter",pTitle:"Sieħeb ma' CompareMalta.ai",pEyebrow:"Sħubijiet",pLead:"Banek, fintechs, kumpaniji tat-telekomunikazzjoni, assiguraturi, brokers u restoranti: niżżlu l-prodotti tagħkom, ibagħtulna aġġornamenti tar-rati, jew kellmuna dwar sħubijiet ta' referenza, reklamar u data. Il-klassifiki jibqgħu indipendenti u qatt ma jinbiegħu.",pName:"Ismek",pCompany:"Kumpanija",pEmail:"Email tax-xogħol",pType:"Dwar xiex hu?",pTypes:["Niżżlu jew naġġornaw il-prodotti tagħna","Sħubija ta' referenza jew affiljazzjoni","Reklamar","Data u API","Stampa","Oħrajn"],pMsg:"Messaġġ",pConsent:"Naqbel li CompareMalta.ai jikkuntattjani dwar din it-talba.",pSend:"Ibgħat messaġġ",pOk:"Grazzi. Il-messaġġ tiegħek wasal u nirrispondu dalwaqt.",pErr:"Ma stajniex nibagħtu l-messaġġ issa. Erġa' pprova aktar tard.",pBand:"Bank, fintech, telco jew restorant f'Malta?",pBandSub:"Niżżlu l-prodotti tagħkom u żommuhom aġġornati, jew kellmuna dwar sħubijiet.",pCta:"Sieħeb magħna",pWhy:["Imniżżlin b'xejn, ikklassifikati fuq il-mertu","Rati u pjanijiet aġġornati kuljum","Laħħqu nies li qed iqabblu bl-Ingliż, bil-Malti u bit-Taljan"],fPartner:"Sieħeb magħna",ctaOpen:"Iftaħ kont",ctaApply:"Applika issa",ctaPlan:"Ħu dan il-pjan",ctaQuote:"Ikseb kwotazzjoni",ctaSend:"Ibgħat flus",ctaBook:"Irriserva mejda",ctaPos:"Ibda ħu l-karti",featured:"Rakkomandat",visit:"Żur is-sit",dirs:"Direzzjonijiet",onSite:"fuq is-sit tal-fornitur",thinking:"Blue qed jiċċekkja kull fornitur…",aiNote:"Tweġiba AI mid-data tal-lum. Dejjem ikkonferma d-dettalji mal-fornitur.",followPh:"Staqsi mistoqsija oħra…",sample:"Data ta' kampjun",
  vidBack:"Agħlaq",nIns:"Assigurazzjoni",insOnline:"Kwotazzjoni online",insReq:"Kwotazzjoni fuq talba",nBanking:"Bankar",nLoans:"Self u Self għad-Dar",nCards:"Karti",nBusiness:"Negozju",nPos:"POS",nFx:"Kambju",nGroc:"Supermarkits",nTelco:"Telco",nEat:"Ikel",nMarkets:"Swieq",nNews:"Aħbarijiet",
  ask:"Staqsi lil Blue",live:"Live · aġġornat kuljum",mseIdx:"Indiċi MSE",ecb:"Rata tad-depożitu ECB",mkFx:"Muniti",mkCmd:"Komoditajiet",mkIdx:"Indiċi",mkAll:"Is-swieq kollha",mkSrcFx:"Rati ta' referenza tal-euro, BĊE",mkSrcMk:"Prezzijiet ittardjati",mkVsEur:"għal kull euro",brent:"Brent",
  eyebrow:"Il-magna tal-paragun ta' Malta",h1a:"Kull rata, pjan u tabella Maltija,",h1b:"wieħed ħdejn l-ieħor.",
  lead:"Kontijiet, self, self għad-dar, karti, pjanijiet tal-mobile u fejn tiekol. Aġġornati kull filgħodu bl-Ingliż, bil-Malti u bit-Taljan.",
  ph:"eż. l-aħjar kont tat-tfaddil għal €20k",compare:"Qabbel",chips:["Rati tas-self għad-dar","Pjanijiet 5G","Kontijiet tan-negozju","Ikla f'Valletta"],
  says:"Blue jgħid",quote:"Għidli x'għandek bżonn. Intir minn fornitur għall-ieħor u nġiblek l-aqwa tlieta.",
  whatCmp:"X'qed tqabbel?",allCats:"Il-kategoriji kollha →",
  c:{banking:["Bankar","Kontijiet kurrenti u tat-tfaddil"],loans:["Self u Self għad-Dar","Dar, personali, karozza"],cards:["Karti tal-kreditu","Cashback, safar, APR baxx"],business:["Negozju u fintech","Kontijiet SME, POS, kambju"],telco:["Telco","Mobile, fibra, pakketti tat-TV"],eat:["Restoranti","Fejn qed tiekol Malta din il-ġimgħa"],markets:["Swieq u Kambju","MSE, indiċijiet globali, muniti"],groceries:["Supermarkits","Prezzijiet, lealtà, kunsinna"],today:["Malta llum","Sommarju tal-aħbarijiet ta' kuljum"]},
  topEyebrow:"It-tabella ewlenija tal-lum",topT:{savings:"Depożiti fissi ta' 12-il xahar f'Malta",mortgages:"Self għad-dar b'rata varjabbli f'Malta",mobile:"Pjanijiet tal-mobile f'Malta"},tabs:{savings:"Tfaddil",mortgages:"Self għad-dar",mobile:"Mobile"},
  thrush:"Punteġġ ta' Blue",bestPick:"L-aħjar għażla",viewDeal:"Ara l-offerta",
  refreshed:"Ir-rati jiġu aġġornati kuljum fil-{t} mis-siti tal-fornituri. CompareMalta.ai jista' jaqla' kummissjoni, iżda l-klassifiki qatt ma jitħallsu.",
  morning:"Malta dalgħodu",artBadge:"Blue jirrakkomanda",privacyMh:"<h2>Money Health</h2><p>It-tweġibiet u r-riżultati tal-Money Health jibqgħu fil-browser tiegħek: it-tweġibiet f'din it-tab biss, u r-riżultati salvati fuq dan l-apparat biss jekk tagħżel li tissalvahom. Aħna ma nirċevuhomx u ma naħżnuhomx. Jekk tagħżel li tiċċekkja n-numri b'dokument, nibagħtu l-fajl darba lill-fornitur tal-AI tagħna (Anthropic) f'talba waħda, biss wara li timmarka l-kunsens. Jiġu lura biss ċifri tal-baġit (dħul, infiq, ħlasijiet, bilanċi, xhur koperti). Ma naħżnux u ma nirreġistrawx id-dokument, u ismijiet, indirizzi u numri tal-kont ma jintbagħtux lura. Int tikkonferma kull ċifra qabel tintuża, u l-punteġġ dejjem jinħadem fil-browser b'regoli fissi u ppubblikati. It-tlugħ ta' dokument qatt ma jgħolli l-punteġġ.</p>",mhNew:"Ġdid · B\'xejn · 3 minuti",mhBandH:"Ifhem flusek. Pass sempliċi wara l-ieħor.",mhBandP:"Ikseb il-Money Health Score b\'xejn, ara x\'qed jaħdem u sib il-pass prattiku li jmiss. L-ewwel it-tweġibiet tiegħek, dokumenti biss jekk trid.",mhBandCta:"Iċċekkja s-Saħħa Finanzjarja",blogTitle:"L-għażliet ta' Blue",blogLead:"Gwidi, klassifiki u analiżi minn CompareMalta.ai biex tgħix, tiekol u tibbankja aħjar f'Malta. Ġodda kull nhar ta' Tnejn, Erbgħa u Ġimgħa, u kull artiklu jibqa' hawn.",blogLatest:"L-aħħar minn Blue",tabNews:"L-aħbarijiet kollha",artBy:"Blue Pick · Minn {a}, CompareMalta.ai",artPhotos:"Ritratti",artSources:"Sorsi",artVisit:"Websajt",artMap:"Mappa",artBack:"L-għażliet kollha ta' Blue",artNotFound:"Dan l-artiklu mhux disponibbli.",readArt:"Aqra l-artiklu",readSum:"Aqra s-sommarju →",fullMk:"Paġna sħiħa tas-swieq →",mkt:"Swieq",
  footTag:"Paraguni indipendenti għall-ħajja u n-negozju f'Malta. Aġġornati kuljum. English · Malti · Italiano.",fCompare:"Qabbel",fDaily:"Kuljum",fAbout:"Dwarna",fNews:"Aħbarijiet",fMarkets:"Swieq",fFx:"Kambju",fLoans:"Self",fHow:"Kif nikklassifikaw",fContact:"Kuntatt",
  filter:"Iffiltra…",sortBy:"Ordna skont",updated:"Aġġornat",checked:"Iċċekkjat",notChecked:"Data tal-katalgu",stale:"L-aħħar magħruf",affiliated:"Parti relatata",
  all:"Kollha",sources:"Sorsi",mse:"Borża ta' Malta",global:"Indiċijiet globali u komoditajiet",crypto:"Kripto (EUR)",fx:"Rati tal-kambju (ECB)",
  loanCalc:"Kalkulatur tas-self",mortCalc:"Kalkulatur tas-self għad-dar",fxCalc:"Konvertitur tal-munita",amount:"Ammont (€)",amt:"Ammont",rate:"Rata tal-imgħax (% fis-sena)",years:"Terminu (snin)",fee:"Miżati bil-quddiem (€)",
  monthly:"Ħlas fix-xahar",totalPay:"Ħlas totali lura",totalInt:"Imgħax totali",aprc:"APRC stmat",price:"Prezz tal-propjetà (€)",deposit:"Depożitu (€)",from:"Minn",to:"Għal",
  area:"Żona",cuisine:"Kċina",priceL:"Prezz",openMaps:"Iftaħ",diningLead:"Iffiltra skont iż-żona, il-kċina u l-baġit.",todayDining:"L-għażliet tal-lum",calc:"Għodod",
  demo:"Modalità ta' preview: iċ-ċifri huma data ta' kampjun. Il-valuri live jissostitwuhom fl-ewwel aġġornament ta' kuljum.",
  disclaimer:"Mhux parir finanzjarju. Dejjem ikkonferma r-rati mal-fornitur qabel tapplika.",
  feeds:"Feeds",low:"inqas huwa aħjar",high:"aktar huwa aħjar",free:"B'xejn",unlimited:"Bla limitu",results:"riżultati",noRes:"L-ebda riżultat.",
  tip:"Il-parir ta' Blue",tipTxt:"Ħares lejn l-ispiża totali, mhux biss lejn ir-rata. Il-miżati u t-termini jistgħu jbiddlu l-klassifika.",mNo:"Blue fittex kullimkien iżda ma sab xejn. Ipprova kelma oħra.",
  howTitle:"Kif nikklassifikaw",howTxt:"Kull tabella hija kklassifikata bil-Punteġġ ta' Blue (0 sa 10). Għal kull kategorija nagħżlu l-metriċi li jgħoddu l-aktar (rata, miżati, ħeffa, data), ninnormalizzaw kull waħda fost il-fornituri kollha (l-aħjar = 1, l-agħar = 0), nagħtuhom piż u nskalawhom għal 10. Il-fornituri ma jistgħux iħallsu biex jibdlu l-pożizzjoni tagħhom.",weights:"Piżijiet",
  contactTxt:"Id-dettalji tal-kuntatt jiġu ppubblikati hawn mal-varar.",
  askSub:"Staqsi bi kliem sempliċi u nsiblek l-aqwa tlieta.",askHint:"Ipprova:",askChips:["L-aħjar tfaddil għal €20k","L-irħas mobile bla limitu","Kont tan-negozju b'ħafna muniti","Ħut f'Marsaxlokk"],
  askNone:"Ma fhimtx x'għandi nqabbel. Ipprova wieħed mill-eżempji, jew agħżel kategorija.",askHere:"Dawn huma l-aqwa tlieta li sibt f'",seeTable:"Ara t-tabella sħiħa →",allCatsTitle:"Il-kategoriji kollha"},
 it:{navMore:"Altro",oaTitle:"Apri un conto online",oaLead:"Personale o aziendale: scopri chi ti permette di fare domanda dal telefono, chi può farlo e quanto ci vuole, poi vai dritto alla richiesta.",oaPersonal:"Conto personale",oaBusiness:"Conto aziendale",nlConfirmed:"Iscrizione confermata. Blue ogni settimana arriverà nella tua casella ogni lunedì.",pMail:"Dovrebbe aprirsi la tua app email con il messaggio pronto da inviare. Se non si apre, scrivici a",srcLink:"fonte",mMorning:"Malta stamattina",mAfternoon:"Malta oggi pomeriggio",mEvening:"Malta stasera",newsAt:"Notizie aggiornate alle",nlEyebrow:"Newsletter settimanale",nlTitle:"Blue ogni settimana: i migliori tassi di Malta ogni lunedì",nlSub:"Le migliori scelte, le variazioni dei tassi, i mercati e le notizie della settimana in una breve email. Gratis, e puoi annullare l'iscrizione quando vuoi.",nlPh:"La tua email",nlBtn:"Iscriviti",nlConsent:"Accetto di ricevere la newsletter settimanale di CompareMalta.ai. Posso annullare l'iscrizione in qualsiasi momento.",nlOk:"Quasi fatto. Controlla la tua casella e conferma l'iscrizione.",nlOkDirect:"Iscrizione completata. A lunedì.",nlErr:"Non siamo riusciti a iscriverti ora. Riprova più tardi.",nlBad:"Inserisci un'email valida e spunta la casella.",nlLatest:"Il numero di questa settimana",nlNav:"Newsletter",pTitle:"Diventa partner di CompareMalta.ai",pEyebrow:"Partnership",pLead:"Banche, fintech, operatori telefonici, assicurazioni, broker e ristoranti: inserite i vostri prodotti, inviateci aggiornamenti sui tassi o parlateci di partnership di referral, pubblicità e dati. Le classifiche restano indipendenti e non sono mai in vendita.",pName:"Nome",pCompany:"Azienda",pEmail:"Email di lavoro",pType:"Di cosa si tratta?",pTypes:["Inserire o aggiornare i nostri prodotti","Partnership di referral o affiliazione","Pubblicità","Dati e API","Stampa","Altro"],pMsg:"Messaggio",pConsent:"Accetto che CompareMalta.ai mi contatti in merito a questa richiesta.",pSend:"Invia messaggio",pOk:"Grazie. Abbiamo ricevuto il tuo messaggio e ti risponderemo presto.",pErr:"Non siamo riusciti a inviare il messaggio. Riprova più tardi.",pBand:"Sei una banca, una fintech, un operatore o un ristorante a Malta?",pBandSub:"Fai inserire i tuoi prodotti e tienili aggiornati, oppure parlaci di partnership.",pCta:"Diventa partner",pWhy:["Inserimento gratuito, classifica per merito","Tassi e piani aggiornati ogni giorno","Raggiungi chi confronta in inglese, maltese e italiano"],fPartner:"Diventa partner",ctaOpen:"Apri un conto",ctaApply:"Richiedi ora",ctaPlan:"Attiva l'offerta",ctaQuote:"Fai un preventivo",ctaSend:"Invia denaro",ctaBook:"Prenota un tavolo",ctaPos:"Inizia ad accettare carte",featured:"In evidenza",visit:"Visita il sito",dirs:"Indicazioni",onSite:"sul sito del fornitore",thinking:"Blue sta controllando ogni fornitore…",aiNote:"Risposta AI dai dati di oggi. Verifica sempre i dettagli con il fornitore.",followPh:"Fai un'altra domanda…",sample:"Dati di esempio",
  vidBack:"Chiudi",nIns:"Assicurazioni",insOnline:"Preventivo online",insReq:"Preventivo su richiesta",nBanking:"Banca",nLoans:"Prestiti e Mutui",nCards:"Carte",nBusiness:"Business",nPos:"POS",nFx:"Cambio",nGroc:"Spesa",nTelco:"Telco",nEat:"Mangiare",nMarkets:"Mercati",nNews:"Notizie",
  ask:"Chiedi a Blue",live:"Live · aggiornato ogni giorno",mseIdx:"Indice MSE",ecb:"Tasso depositi BCE",mkFx:"Valute",mkCmd:"Materie prime",mkIdx:"Indici",mkAll:"Tutti i mercati",mkSrcFx:"Tassi di riferimento dell'euro, BCE",mkSrcMk:"Prezzi ritardati",mkVsEur:"per 1 euro",brent:"Brent",
  eyebrow:"Il motore di confronto di Malta",h1a:"Ogni tasso, piano e tabella di Malta,",h1b:"fianco a fianco.",
  lead:"Conti, prestiti, mutui, carte, piani mobile e dove mangiare. Aggiornati ogni mattina in inglese, maltese e italiano.",
  ph:"es. miglior conto risparmio per €20k",compare:"Confronta",chips:["Tassi mutuo","Piani 5G","Conti business","Pranzo a La Valletta"],
  says:"Blue dice",quote:"Dimmi di cosa hai bisogno. Volo tra tutti i fornitori e ti riporto i tre migliori.",
  whatCmp:"Cosa stai confrontando?",allCats:"Tutte le categorie →",
  c:{banking:["Banca","Conti correnti e risparmio"],loans:["Prestiti e Mutui","Casa, personali, auto"],cards:["Carte di credito","Cashback, viaggi, TAEG basso"],business:["Business e fintech","Conti PMI, POS, cambio"],telco:["Telco","Mobile, fibra, pacchetti TV"],eat:["Ristoranti","Dove mangia Malta questa settimana"],markets:["Mercati e cambi","MSE, indici globali, valute"],groceries:["Supermercati","Prezzi, fedeltà, consegna"],today:["Malta oggi","Rassegna quotidiana"]},
  topEyebrow:"La tabella di oggi",topT:{savings:"Depositi vincolati a 12 mesi a Malta",mortgages:"Mutui a tasso variabile a Malta",mobile:"Piani mobile a Malta"},tabs:{savings:"Risparmio",mortgages:"Mutui",mobile:"Mobile"},
  thrush:"Punteggio Blue",bestPick:"Scelta migliore",viewDeal:"Vedi offerta",
  refreshed:"Tassi aggiornati ogni giorno alle {t} dai siti dei fornitori. CompareMalta.ai può ricevere una commissione, ma le classifiche non sono mai a pagamento.",
  morning:"Malta stamattina",artBadge:"Blue consiglia",privacyMh:"<h2>Money Health</h2><p>Le risposte e i risultati di Money Health restano nel tuo browser: le risposte solo in questa scheda, i risultati salvati su questo dispositivo solo se scegli di salvarli. Non li riceviamo né li conserviamo. Se scegli di verificare le cifre con un documento, inviamo il file una sola volta al nostro fornitore di AI (Anthropic) in un'unica richiesta, solo dopo che hai spuntato il consenso. Tornano solo cifre di bilancio (entrate, spese, rate, saldi, mesi coperti). Non conserviamo né registriamo il documento, e nomi, indirizzi e numeri di conto non vengono restituiti. Confermi ogni cifra prima che venga usata e il punteggio è sempre calcolato nel tuo browser con regole fisse e pubblicate. Caricare un documento non aumenta mai il punteggio.</p>",mhNew:"Novità · Gratis · 3 minuti",mhBandH:"Capisci i tuoi soldi. Un passo semplice alla volta.",mhBandP:"Ottieni gratis il tuo Money Health Score, scopri cosa funziona e trova il prossimo passo pratico. Prima le tue risposte, i documenti solo se vuoi.",mhBandCta:"Controlla la mia Money Health",blogTitle:"Le scelte di Blue",blogLead:"Guide, classifiche e approfondimenti di CompareMalta.ai per vivere, mangiare e gestire i soldi meglio a Malta. Nuovi articoli ogni lunedì, mercoledì e venerdì, e ognuno resta qui.",blogLatest:"L'ultimo di Blue",tabNews:"Tutte le notizie",artBy:"Blue Pick · Di {a}, CompareMalta.ai",artPhotos:"Foto",artSources:"Fonti",artVisit:"Sito web",artMap:"Mappa",artBack:"Tutte le scelte di Blue",artNotFound:"Questo articolo non è disponibile.",readArt:"Leggi l'articolo",readSum:"Leggi il riassunto →",fullMk:"Pagina completa dei mercati →",mkt:"Mercati",
  footTag:"Confronti indipendenti per la vita e il business a Malta. Aggiornati ogni giorno. English · Malti · Italiano.",fCompare:"Confronta",fDaily:"Ogni giorno",fAbout:"Chi siamo",fNews:"Notizie",fMarkets:"Mercati",fFx:"Cambi",fLoans:"Prestiti",fHow:"Come classifichiamo",fContact:"Contatti",
  filter:"Filtra…",sortBy:"Ordina per",updated:"Aggiornato",checked:"Verificato",notChecked:"Dati di catalogo",stale:"Ultimo valore noto",affiliated:"Parte correlata",
  all:"Tutti",sources:"Fonti",mse:"Borsa di Malta",global:"Indici globali e materie prime",crypto:"Cripto (EUR)",fx:"Tassi di cambio (BCE)",
  loanCalc:"Calcolatore prestito",mortCalc:"Calcolatore mutuo",fxCalc:"Convertitore di valuta",amount:"Importo (€)",amt:"Importo",rate:"Tasso d'interesse (% annuo)",years:"Durata (anni)",fee:"Spese iniziali (€)",
  monthly:"Rata mensile",totalPay:"Totale da rimborsare",totalInt:"Interessi totali",aprc:"TAEG stimato",price:"Prezzo dell'immobile (€)",deposit:"Anticipo (€)",from:"Da",to:"A",
  area:"Zona",cuisine:"Cucina",priceL:"Prezzo",openMaps:"Apri",diningLead:"Filtra per zona, cucina e budget.",todayDining:"I consigli di oggi",calc:"Strumenti",
  demo:"Modalità anteprima: i dati sono di esempio. I valori reali li sostituiscono al primo aggiornamento giornaliero.",
  disclaimer:"Non è consulenza finanziaria. Verifica sempre i tassi con il fornitore prima di aderire.",
  feeds:"Feed",low:"più basso è meglio",high:"più alto è meglio",free:"Gratis",unlimited:"Illimitati",results:"risultati",noRes:"Nessun risultato.",
  tip:"Il consiglio di Blue",tipTxt:"Guarda il costo totale, non solo il tasso: commissioni e condizioni possono cambiare la classifica.",mNo:"Blue ha cercato ovunque ma non ha trovato nulla. Prova un'altra parola.",
  howTitle:"Come classifichiamo",howTxt:"Ogni tabella è ordinata con il Punteggio Blue (da 0 a 10). Per ogni categoria scegliamo le metriche che contano di più (tasso, commissioni, velocità, dati), le normalizziamo tra tutti i fornitori (migliore = 1, peggiore = 0), le ponderiamo e le riportiamo su 10. I fornitori non possono pagare per cambiare posizione.",weights:"Pesi",
  contactTxt:"I contatti saranno pubblicati qui al lancio.",
  askSub:"Chiedi con parole semplici e trovo i tre migliori.",askHint:"Prova:",askChips:["Miglior risparmio per €20k","Mobile illimitato più economico","Conto business multivaluta","Pesce a Marsaxlokk"],
  askNone:"Non ho capito cosa confrontare. Prova un esempio o scegli una categoria.",askHere:"Ecco i tre migliori che ho trovato in",seeTable:"Vedi la tabella completa →",allCatsTitle:"Tutte le categorie"}
};
/* Strings added with the "for me / for my business" home, honest calls to action, data-freshness labels and
   the eligibility-first comparison pages. Kept in one block so the three languages stay in step. */
const T2 = {
 en: {
  eyebrow: "Malta's AI comparison site", h1a: "Malta's rates, fees and plans,", h1b: "side by side.",
  lead: "{p} products from {v} providers in {c} categories. Prices we check against the provider's website are marked; the rest are labelled sample data.",
  quote: "Tell me what you need. I'll check the providers we cover and bring back the best three, with the reasons.",
  forMe: "For me", forMeSub: "Accounts, savings, loans, mortgages, cards, mobile, internet, insurance, investing, sending money",
  forBiz: "For my business", forBizSub: "Business accounts, card payments (POS), FX and international payments, fintech",
  seeAll: "See all", alsoOn: "Also on CompareMalta.ai", alsoSub: "Where to eat, Malta news and the markets, refreshed every day.",
  coverage: "Coverage", covProducts: "products", covLive: "checked live", covSample: "sample data",
  live: "Markets", asOf: "as of", ecbEod: "ECB rates: end of day",
  visitP: "Visit provider", directions: "Directions", noLink: "Link not verified yet",
  liveChk: "Checked", lastOk: "Last successful check", sampleRow: "Sample data", rebuilt: "Table rebuilt",
  segAll: "All", months: "{n} months", instant: "Instant access", yourNeeds: "Your needs", clear: "Clear",
  bestFor: "Best for your filters", whyPick: "Why", hidden: "{n} hidden by your filters",
  posTitle: "Your month", posSales: "Card sales per month (€)", posTicket: "Average sale (€)", posMix: "Share paid with EEA consumer cards (%)",
  posMixHelp: "The rest (business, non-EEA and Amex cards) is charged at each provider's higher rate.",
  yourCost: "Your monthly cost", firstYear: "First year incl. device", posCheapest: "Lowest monthly cost for you",
  posYear: "Lowest first-year cost", posFast: "Fastest access to your money", posNoHw: "No terminal to buy",
  posOffer: "Offer: sign up by {d}", posAssume: "Assumes {n} payments a month. Fees for refunds and chargebacks are not included yet.",
  howTxt: "We decide in three steps. 1) Eligibility: you tell us what you need (amount, term, deposit, card mix, currency) and products that do not fit are hidden; products of different kinds, such as 12 and 24 month deposits, are never ranked against each other. 2) Cost: among what fits, the lowest total cost for your numbers wins. 3) Preferences: speed, app and hardware help only after that. The Blue score (0 to 10) summarises steps 2 and 3 for the default view; weights are below. Insurance has no overall score because cover differs. Providers cannot pay to change their position.",
  noScore: "No overall score", noneFit: "No product we cover fits these needs. Try changing them.",
 },
 mt: {
  eyebrow: "Is-sit tal-paragun AI ta' Malta", h1a: "Ir-rati, il-miżati u l-pjanijiet ta' Malta,", h1b: "ħdejn xulxin.",
  lead: "{p} prodott minn {v}-il fornitur f'{c} kategorija. Il-prezzijiet li niċċekkjaw mas-sit tal-fornitur huma mmarkati; il-bqija huma mmarkati bħala data ta' kampjun.",
  quote: "Għidli x'għandek bżonn. Niċċekkja l-fornituri li nkopru u nġiblek l-aħjar tlieta, bir-raġunijiet.",
  forMe: "Għalija", forMeSub: "Kontijiet, tfaddil, self, self għad-dar, karti, mowbajl, internet, assigurazzjoni, investiment, trasferimenti",
  forBiz: "Għan-negozju tiegħi", forBizSub: "Kontijiet tan-negozju, ħlas bil-karta (POS), kambju u ħlasijiet internazzjonali, fintech",
  seeAll: "Ara kollox", alsoOn: "Ukoll fuq CompareMalta.ai", alsoSub: "Fejn tiekol, aħbarijiet ta' Malta u s-swieq, aġġornati kuljum.",
  coverage: "Kopertura", covProducts: "prodotti", covLive: "iċċekkjati live", covSample: "data ta' kampjun",
  live: "Swieq", asOf: "sa", ecbEod: "Rati tal-BĊE: tmiem il-jum",
  visitP: "Żur il-fornitur", directions: "Direzzjonijiet", noLink: "Link għadu mhux ivverifikat",
  liveChk: "Iċċekkjat", lastOk: "L-aħħar kontroll b'suċċess", sampleRow: "Data ta' kampjun", rebuilt: "Tabella mibnija mill-ġdid",
  segAll: "Kollha", months: "{n} xhur", instant: "Aċċess immedjat", yourNeeds: "Il-bżonnijiet tiegħek", clear: "Neħħi",
  bestFor: "L-aħjar għall-filtri tiegħek", whyPick: "Għaliex", hidden: "{n} moħbija mill-filtri tiegħek",
  posTitle: "Ix-xahar tiegħek", posSales: "Bejgħ bil-karta fix-xahar (€)", posTicket: "Bejgħ medju (€)", posMix: "Sehem imħallas b'karti tal-konsumatur taż-ŻEE (%)",
  posMixHelp: "Il-bqija (karti tan-negozju, barra ż-ŻEE u Amex) jitħallas bir-rata ogħla ta' kull fornitur.",
  yourCost: "L-ispiża tiegħek fix-xahar", firstYear: "L-ewwel sena inkluż l-apparat", posCheapest: "L-inqas spiża fix-xahar għalik",
  posYear: "L-inqas spiża fl-ewwel sena", posFast: "L-iktar malajr jaslulek il-flus", posNoHw: "M'hemmx terminal x'tixtri",
  posOffer: "Offerta: irreġistra sa {d}", posAssume: "Nassumu {n} ħlas fix-xahar. Il-miżati tar-rifużjonijiet u tal-chargebacks għadhom mhumiex inklużi.",
  howTxt: "Niddeċiedu fi tliet passi. 1) Eliġibbiltà: tgħidilna x'għandek bżonn (ammont, terminu, depożitu, tip ta' karti, munita) u l-prodotti li ma jaqblux jinħbew; prodotti ta' tip differenti, bħal depożiti ta' 12 u 24 xahar, qatt ma jitqabblu flimkien. 2) Spiża: minn dak li jaqbel, jirbaħ l-inqas spiża totali għan-numri tiegħek. 3) Preferenzi: veloċità, app u apparat jgħinu biss wara. Il-Blue score (0 sa 10) jiġbor il-passi 2 u 3 għall-veduta standard; il-piżijiet huma hawn taħt. L-assigurazzjoni m'għandhiex score ġenerali għax il-kopertura tvarja. Il-fornituri ma jistgħux iħallsu biex jibdlu l-post tagħhom.",
  noScore: "L-ebda score ġenerali", noneFit: "L-ebda prodott li nkopru ma jaqbel ma' dawn il-bżonnijiet. Ipprova ibdilhom.",
 },
 it: {
  eyebrow: "Il sito di confronto AI di Malta", h1a: "Tassi, commissioni e offerte di Malta,", h1b: "fianco a fianco.",
  lead: "{p} prodotti di {v} fornitori in {c} categorie. I prezzi verificati sul sito del fornitore sono indicati; gli altri sono segnalati come dati di esempio.",
  quote: "Dimmi di cosa hai bisogno. Controllo i fornitori che copriamo e ti porto i tre migliori, con le ragioni.",
  forMe: "Per me", forMeSub: "Conti, risparmio, prestiti, mutui, carte, mobile, internet, assicurazioni, investimenti, invio di denaro",
  forBiz: "Per la mia attività", forBizSub: "Conti aziendali, pagamenti con carta (POS), cambio e pagamenti internazionali, fintech",
  seeAll: "Vedi tutto", alsoOn: "Anche su CompareMalta.ai", alsoSub: "Dove mangiare, notizie da Malta e mercati, aggiornati ogni giorno.",
  coverage: "Copertura", covProducts: "prodotti", covLive: "verificati live", covSample: "dati di esempio",
  live: "Mercati", asOf: "alle", ecbEod: "Cambi BCE: fine giornata",
  visitP: "Vai al fornitore", directions: "Indicazioni", noLink: "Link non ancora verificato",
  liveChk: "Verificato", lastOk: "Ultima verifica riuscita", sampleRow: "Dati di esempio", rebuilt: "Tabella rigenerata",
  segAll: "Tutti", months: "{n} mesi", instant: "Accesso immediato", yourNeeds: "Le tue esigenze", clear: "Azzera",
  bestFor: "Il migliore per i tuoi filtri", whyPick: "Perché", hidden: "{n} nascosti dai tuoi filtri",
  posTitle: "Il tuo mese", posSales: "Vendite con carta al mese (€)", posTicket: "Scontrino medio (€)", posMix: "Quota pagata con carte consumer SEE (%)",
  posMixHelp: "Il resto (carte aziendali, extra SEE e Amex) è addebitato alla tariffa più alta di ciascun fornitore.",
  yourCost: "Il tuo costo mensile", firstYear: "Primo anno incluso dispositivo", posCheapest: "Costo mensile più basso per te",
  posYear: "Costo più basso nel primo anno", posFast: "Accesso più rapido ai tuoi soldi", posNoHw: "Nessun terminale da comprare",
  posOffer: "Offerta: iscriviti entro il {d}", posAssume: "Ipotizziamo {n} pagamenti al mese. Le commissioni su rimborsi e chargeback non sono ancora incluse.",
  howTxt: "Decidiamo in tre passaggi. 1) Idoneità: ci dici cosa ti serve (importo, durata, anticipo, tipi di carta, valuta) e i prodotti non adatti vengono nascosti; prodotti di tipo diverso, come depositi a 12 e 24 mesi, non vengono mai messi in classifica insieme. 2) Costo: tra quelli adatti vince il costo totale più basso per i tuoi numeri. 3) Preferenze: velocità, app e hardware contano solo dopo. Il Blue score (da 0 a 10) riassume i passaggi 2 e 3 nella vista predefinita; i pesi sono qui sotto. Le assicurazioni non hanno un punteggio complessivo perché le coperture cambiano. I fornitori non possono pagare per cambiare posizione.",
  noScore: "Nessun punteggio complessivo", noneFit: "Nessun prodotto che copriamo soddisfa queste esigenze. Prova a modificarle.",
 },
};
for (const l in T2) Object.assign(T[l], T2[l]);
/* Strings for "check my bill" and the privacy notice. */
const T3 = {
 en: {
  ckNav: "Check my bill", ckEyebrow: "Blue reads your bill", ckTitle: "Check your bill",
  ckLead: "Upload your card payment (POS) statement or contract, or your mobile or internet bill. Blue reads the prices, you check them, and we show what you would pay with the providers we compare.",
  ckPos: "Card payments (POS)", ckTelco: "Phone & internet", ckChoose: "Choose a file or take a photo", ckTypes: "PDF, JPG or PNG, up to 3 MB",
  ckConsent: "I agree that this document is sent once to our AI provider to read its prices. It is not stored, and names, addresses and account numbers are not kept.",
  ckGo: "Read my document", ckOr: "No document at hand?", ckManual: "Enter the numbers yourself",
  ckReading: "Blue is reading your document…", ckRead: "Done. Please check the figures below.", ckNothing: "Blue could not find prices in this document. You can type them in below.",
  ckFail: "We could not read the document right now. Please try again or enter the numbers yourself.", ckTooBig: "The file is too large (3 MB at most).", ckBadType: "Please upload a PDF or a photo (JPG or PNG).", ckLimit: "Too many requests. Please wait a few minutes.",
  ckCheckT: "Check the figures", ckCheckSub: "Fields marked 'check' were hard to read. Correct anything that is wrong; nothing is saved.", ckUnsure: "check",
  ckProvider: "Current provider", ckTx: "Card payments per month", ckNowMonthly: "What you pay now per month (€)", ckFeeC: "Fee on EEA consumer cards (%)", ckFeeO: "Fee on other cards (%)",
  ckFixed: "Fixed fee per payment (€)", ckRent: "Terminal rent per month (€)", ckEnd: "Contract ends", ckEtf: "Early exit fee (€)",
  ckWhat: "What is it for?", ckPrice: "Monthly price now (€)", ckDataNeed: "Data you need (GB, 999 = unlimited)", ckSpeedNeed: "Speed you need (Mbps)",
  ckCompare: "Compare", ckNeedSales: "Enter your monthly card sales to compare.", ckNeedNow: "Enter what you pay now per month to see the saving.",
  ckTop: "Your three best options", ckMonthly: "Per month", ckYear1: "First year", ckSave: "You save", ckMore: "Costs", ckPerYear: "a year",
  ckProAllow: "{v} of sales a month without card fees", ckProNoFee: "No monthly fee", ckConFee: "{v} monthly plan fee", ckProTap: "Take payments on your phone",
  ckProInstant: "Money arrives instantly", ckConDevice: "Terminal {v} up front", ckConDeviceUnknown: "Terminal price not published",
  ckProNoContract: "No contract", ckConContract: "Contract: {v}", ckProUnlimited: "Unlimited data", ckProRoam: "{v} GB EU roaming", ckProTv: "TV included",
  ckAssT: "How we worked it out", ckAssPos: "{s} of card sales and {n} payments a month, {m}% paid with EEA consumer cards.",
  ckAssMob: "Plans with at least {v} of data.", ckAssBb: "Plans with at least {v}.", ckAssNow: "You pay {v} a month today.",
  ckAssLocked: "Your contract runs until {d}; leaving early costs {v}, taken off the first-year saving.", ckUnknownFee: "an unknown fee",
  ckAssDevice: "* The terminal price is not published, so it is not included.", ckAssData: "Prices come from the comparison tables on this site. Refunds and chargebacks are not included. Confirm with the provider before you switch.",
  ckDisclaimer: "An estimate to help you compare, not financial advice.",
  privacy: "Privacy",
  privacyUpdated: "Last updated",
  privacyHtml: `<p><b>Who we are.</b> CompareMalta.ai is an independent comparison website. It is not yet run by a company. For any privacy question or request, email <a class="link" href="mailto:info@comparemalta.ai">info@comparemalta.ai</a>.</p>
<p><b>Comparing and Ask Blue.</b> We do not need an account and we do not ask for your name. Questions you type to Blue are sent to our AI provider (Anthropic) to write the answer and are not kept by us.</p>
<p><b>Check my bill.</b> Only if you tick the box, the document you choose is sent once, over an encrypted connection, through our server (Cloudflare) to Anthropic so that Blue can read its prices. We do not store the document or the figures, we do not log their content, and only prices, plan details and dates come back to your screen. Names, addresses, account, card and customer numbers are not kept. The legal basis is your consent, which you can refuse: you can always type the numbers yourself instead.</p>
<p><b>Visit statistics.</b> We count visits with Cloudflare Web Analytics to see which pages are useful. It uses no cookies, does not track you across sites and gives us only totals (pages viewed, country, browser, where visitors came from), never who you are. We also count a few anonymous steps, such as opening Check my bill or choosing a file, as a bare event name with the page and language, so we can see whether the tools are used. No cookies, no identifiers and no file content..</p>
<p><b>Videos.</b> Ads in our "Ad watch" are the advertisers' own YouTube videos. Nothing loads from YouTube until you press play; then YouTube (privacy-enhanced mode) receives your visit under its own policy.</p>
<p><b>Our providers.</b> Cloudflare (servers and visit statistics), GitHub Pages (website hosting) and Anthropic (AI). They act on our behalf and may keep technical logs for security for a limited time under their own policies.</p>
<p><b>Newsletter and contact form.</b> If you subscribe or write to us, we use your email only for that purpose. You can unsubscribe or ask us to delete it at any time.</p>
<p><b>Your rights.</b> Under the GDPR you can ask for access, correction or deletion, withdraw consent and complain to Malta's Information and Data Protection Commissioner (IDPC).</p>`,
 },
 mt: {
  ckNav: "Iċċekkja l-kont", ckEyebrow: "Blue jaqra l-kont tiegħek", ckTitle: "Iċċekkja l-kont tiegħek",
  ckLead: "Tella' l-istqarrija jew il-kuntratt tal-ħlas bil-karta (POS), jew il-kont tal-mowbajl jew tal-internet. Blue jaqra l-prezzijiet, inti tiċċekkjahom, u nuruk kemm tħallas mal-fornituri li nqabblu.",
  ckPos: "Ħlas bil-karta (POS)", ckTelco: "Telefon u internet", ckChoose: "Agħżel fajl jew ħu ritratt", ckTypes: "PDF, JPG jew PNG, sa 3 MB",
  ckConsent: "Naqbel li dan id-dokument jintbagħat darba lill-fornitur tal-AI tagħna biex jaqra l-prezzijiet. Ma jinħażinx, u l-ismijiet, l-indirizzi u n-numri tal-kontijiet ma jinżammux.",
  ckGo: "Aqra d-dokument tiegħi", ckOr: "M'għandekx dokument?", ckManual: "Daħħal in-numri int",
  ckReading: "Blue qed jaqra d-dokument…", ckRead: "Lest. Iċċekkja l-figuri hawn taħt.", ckNothing: "Blue ma sabx prezzijiet f'dan id-dokument. Tista' tiktibhom hawn taħt.",
  ckFail: "Ma stajniex naqraw id-dokument issa. Erġa' pprova jew daħħal in-numri int.", ckTooBig: "Il-fajl kbir wisq (massimu 3 MB).", ckBadType: "Tella' PDF jew ritratt (JPG jew PNG).", ckLimit: "Wisq talbiet. Stenna ftit minuti.",
  ckCheckT: "Iċċekkja l-figuri", ckCheckSub: "Il-kaxxi mmarkati 'iċċekkja' kienu diffiċli biex jinqraw. Ikkoreġi kull ħaġa ħażina; xejn ma jinħażen.", ckUnsure: "iċċekkja",
  ckProvider: "Il-fornitur attwali", ckTx: "Ħlasijiet bil-karta fix-xahar", ckNowMonthly: "Kemm tħallas issa fix-xahar (€)", ckFeeC: "Miżata fuq karti tal-konsumatur taż-ŻEE (%)", ckFeeO: "Miżata fuq karti oħra (%)",
  ckFixed: "Miżata fissa għal kull ħlas (€)", ckRent: "Kera tat-terminal fix-xahar (€)", ckEnd: "Il-kuntratt jispiċċa", ckEtf: "Miżata għal ħruġ bikri (€)",
  ckWhat: "Għal xiex inhu?", ckPrice: "Prezz fix-xahar issa (€)", ckDataNeed: "Data li għandek bżonn (GB, 999 = bla limitu)", ckSpeedNeed: "Veloċità li għandek bżonn (Mbps)",
  ckCompare: "Qabbel", ckNeedSales: "Daħħal il-bejgħ bil-karta fix-xahar biex tqabbel.", ckNeedNow: "Daħħal kemm tħallas issa fix-xahar biex tara t-tfaddil.",
  ckTop: "L-aħjar tliet għażliet tiegħek", ckMonthly: "Fix-xahar", ckYear1: "L-ewwel sena", ckSave: "Tiffranka", ckMore: "Jiswa", ckPerYear: "fis-sena",
  ckProAllow: "{v} bejgħ fix-xahar mingħajr miżati tal-karta", ckProNoFee: "L-ebda miżata fix-xahar", ckConFee: "{v} miżata tal-pjan fix-xahar", ckProTap: "Ħlas fuq it-telefon",
  ckProInstant: "Il-flus jaslu mill-ewwel", ckConDevice: "Terminal {v} bil-quddiem", ckConDeviceUnknown: "Il-prezz tat-terminal mhux ippubblikat",
  ckProNoContract: "L-ebda kuntratt", ckConContract: "Kuntratt: {v}", ckProUnlimited: "Data bla limitu", ckProRoam: "{v} GB roaming fl-UE", ckProTv: "TV inkluża",
  ckAssT: "Kif ħdimnieha", ckAssPos: "{s} bejgħ bil-karta u {n} ħlas fix-xahar, {m}% b'karti tal-konsumatur taż-ŻEE.",
  ckAssMob: "Pjanijiet b'mill-inqas {v} data.", ckAssBb: "Pjanijiet b'mill-inqas {v}.", ckAssNow: "Illum tħallas {v} fix-xahar.",
  ckAssLocked: "Il-kuntratt tiegħek jibqa' sa {d}; il-ħruġ bikri jiswa {v}, imnaqqas mit-tfaddil tal-ewwel sena.", ckUnknownFee: "miżata mhux magħrufa",
  ckAssDevice: "* Il-prezz tat-terminal mhux ippubblikat, għalhekk mhux inkluż.", ckAssData: "Il-prezzijiet ġejjin mit-tabelli ta' dan is-sit. Ir-rifużjonijiet u ċ-chargebacks mhumiex inklużi. Ikkonferma mal-fornitur qabel taqleb.",
  ckDisclaimer: "Stima biex tgħinek tqabbel, mhux parir finanzjarju.",
  privacy: "Privatezza", privacyUpdated: "L-aħħar aġġornament",
  privacyHtml: `<p><b>Min aħna.</b> CompareMalta.ai huwa sit indipendenti tal-paragun. Għadu mhux immexxi minn kumpanija. Għal kull mistoqsija jew talba dwar il-privatezza, ibgħat email lil <a class="link" href="mailto:info@comparemalta.ai">info@comparemalta.ai</a>.</p>
<p><b>Paraguni u Ask Blue.</b> M'hemmx bżonn kont u ma nitolbukx ismek. Il-mistoqsijiet li tikteb lil Blue jintbagħtu lill-fornitur tal-AI tagħna (Anthropic) biex tinkiteb it-tweġiba u ma jinżammux minna.</p>
<p><b>Iċċekkja l-kont.</b> Biss jekk timmarka l-kaxxa, id-dokument li tagħżel jintbagħat darba, b'konnessjoni kriptata, mis-server tagħna (Cloudflare) lil Anthropic biex Blue jaqra l-prezzijiet. Ma naħżnux id-dokument jew il-figuri, ma nirreġistrawx il-kontenut tagħhom, u lura fuq l-iskrin jaslu biss prezzijiet, dettalji tal-pjan u dati. L-ismijiet, l-indirizzi u n-numri tal-kontijiet, tal-karti u tal-klijenti ma jinżammux. Il-bażi legali hija l-kunsens tiegħek, li tista' tirrifjuta: dejjem tista' tikteb in-numri int.</p>
<p><b>Statistika taż-żjarat.</b> Ngħoddu ż-żjarat b'Cloudflare Web Analytics biex naraw liema paġni huma utli. Ma jużax cookies, ma jsegwikx minn sit għal ieħor u jagħtina biss totali (paġni li tara, pajjiż, browser, minn fejn ġejt), qatt min int. Ngħoddu wkoll xi passi anonimi, bħal meta tiftaħ Iċċekkja l-kont jew tagħżel fajl, bħala isem ta' avveniment biss mal-paġna u l-lingwa, biex naraw jekk l-għodod jintużawx. Ebda cookies, ebda identifikatur u ebda kontenut tal-fajl.</p>
<p><b>Vidjows.</b> Ir-reklami f'"Għajn fuq ir-reklami" huma l-vidjows tal-YouTube tar-reklamanti stess. Xejn ma jitniżżel minn YouTube qabel ma tagħfas play; imbagħad YouTube (modalità privata msaħħa) jirċievi ż-żjara tiegħek taħt il-politika tiegħu.</p>
<p><b>Il-fornituri tagħna.</b> Cloudflare (servers and visit statistics), GitHub Pages (hosting tas-sit) u Anthropic (AI). Jaġixxu f'isimna u jistgħu jżommu logs tekniċi għas-sigurtà għal żmien limitat skont il-politiki tagħhom.</p>
<p><b>Newsletter u formola ta' kuntatt.</b> Jekk tissottoskrivi jew tiktbilna, nużaw l-email tiegħek għal dak l-iskop biss. Tista' tneħħi l-abbonament jew titlobna nħassruha meta trid.</p>
<p><b>Id-drittijiet tiegħek.</b> Taħt il-GDPR tista' titlob aċċess, korrezzjoni jew tħassir, tirtira l-kunsens u tilmenta mal-Kummissarju għall-Informazzjoni u l-Protezzjoni tad-Data (IDPC).</p>`,
 },
 it: {
  ckNav: "Controlla la bolletta", ckEyebrow: "Blue legge la tua bolletta", ckTitle: "Controlla la tua bolletta",
  ckLead: "Carica l'estratto conto o il contratto dei pagamenti con carta (POS), oppure la bolletta del cellulare o di internet. Blue legge i prezzi, tu li controlli e ti mostriamo quanto pagheresti con i fornitori che confrontiamo.",
  ckPos: "Pagamenti con carta (POS)", ckTelco: "Telefono e internet", ckChoose: "Scegli un file o scatta una foto", ckTypes: "PDF, JPG o PNG, fino a 3 MB",
  ckConsent: "Accetto che questo documento venga inviato una volta al nostro fornitore di AI per leggerne i prezzi. Non viene conservato, e nomi, indirizzi e numeri di conto non vengono tenuti.",
  ckGo: "Leggi il mio documento", ckOr: "Non hai il documento?", ckManual: "Inserisci tu i numeri",
  ckReading: "Blue sta leggendo il documento…", ckRead: "Fatto. Controlla i valori qui sotto.", ckNothing: "Blue non ha trovato prezzi in questo documento. Puoi inserirli qui sotto.",
  ckFail: "Non riusciamo a leggere il documento ora. Riprova o inserisci tu i numeri.", ckTooBig: "Il file è troppo grande (massimo 3 MB).", ckBadType: "Carica un PDF o una foto (JPG o PNG).", ckLimit: "Troppe richieste. Attendi qualche minuto.",
  ckCheckT: "Controlla i valori", ckCheckSub: "I campi segnati 'verifica' erano difficili da leggere. Correggi ciò che è sbagliato; nulla viene salvato.", ckUnsure: "verifica",
  ckProvider: "Fornitore attuale", ckTx: "Pagamenti con carta al mese", ckNowMonthly: "Quanto paghi ora al mese (€)", ckFeeC: "Commissione carte consumer SEE (%)", ckFeeO: "Commissione altre carte (%)",
  ckFixed: "Commissione fissa per pagamento (€)", ckRent: "Noleggio terminale al mese (€)", ckEnd: "Fine contratto", ckEtf: "Penale di recesso anticipato (€)",
  ckWhat: "Per cosa?", ckPrice: "Prezzo mensile attuale (€)", ckDataNeed: "Dati necessari (GB, 999 = illimitati)", ckSpeedNeed: "Velocità necessaria (Mbps)",
  ckCompare: "Confronta", ckNeedSales: "Inserisci le vendite mensili con carta per confrontare.", ckNeedNow: "Inserisci quanto paghi ora al mese per vedere il risparmio.",
  ckTop: "Le tue tre opzioni migliori", ckMonthly: "Al mese", ckYear1: "Primo anno", ckSave: "Risparmi", ckMore: "Costa", ckPerYear: "all'anno",
  ckProAllow: "{v} di vendite al mese senza commissioni", ckProNoFee: "Nessun canone mensile", ckConFee: "{v} di canone mensile", ckProTap: "Incassi con lo smartphone",
  ckProInstant: "I soldi arrivano subito", ckConDevice: "Terminale {v} all'acquisto", ckConDeviceUnknown: "Prezzo del terminale non pubblicato",
  ckProNoContract: "Nessun contratto", ckConContract: "Contratto: {v}", ckProUnlimited: "Dati illimitati", ckProRoam: "{v} GB di roaming UE", ckProTv: "TV inclusa",
  ckAssT: "Come abbiamo calcolato", ckAssPos: "{s} di vendite con carta e {n} pagamenti al mese, {m}% con carte consumer SEE.",
  ckAssMob: "Offerte con almeno {v} di dati.", ckAssBb: "Offerte con almeno {v}.", ckAssNow: "Oggi paghi {v} al mese.",
  ckAssLocked: "Il tuo contratto dura fino al {d}; uscire prima costa {v}, sottratti dal risparmio del primo anno.", ckUnknownFee: "una penale non nota",
  ckAssDevice: "* Il prezzo del terminale non è pubblicato, quindi non è incluso.", ckAssData: "I prezzi vengono dalle tabelle di confronto di questo sito. Rimborsi e chargeback non sono inclusi. Verifica con il fornitore prima di cambiare.",
  ckDisclaimer: "Una stima per aiutarti a confrontare, non una consulenza finanziaria.",
  privacy: "Privacy", privacyUpdated: "Ultimo aggiornamento",
  privacyHtml: `<p><b>Chi siamo.</b> CompareMalta.ai è un sito di confronto indipendente. Non è ancora gestito da una società. Per qualsiasi domanda o richiesta sulla privacy scrivi a <a class="link" href="mailto:info@comparemalta.ai">info@comparemalta.ai</a>.</p>
<p><b>Confronti e Ask Blue.</b> Non serve un account e non chiediamo il tuo nome. Le domande che scrivi a Blue vengono inviate al nostro fornitore di AI (Anthropic) per scrivere la risposta e non vengono conservate da noi.</p>
<p><b>Controlla la bolletta.</b> Solo se spunti la casella, il documento che scegli viene inviato una volta, con connessione cifrata, tramite il nostro server (Cloudflare) ad Anthropic perché Blue ne legga i prezzi. Non conserviamo il documento né i valori, non registriamo il loro contenuto e sullo schermo tornano solo prezzi, dettagli dell'offerta e date. Nomi, indirizzi e numeri di conto, carta e cliente non vengono tenuti. La base giuridica è il tuo consenso, che puoi negare: puoi sempre inserire tu i numeri.</p>
<p><b>Statistiche delle visite.</b> Contiamo le visite con Cloudflare Web Analytics per capire quali pagine sono utili. Non usa cookie, non ti segue da un sito all'altro e ci dà solo totali (pagine viste, paese, browser, da dove arrivano i visitatori), mai chi sei. Contiamo anche alcuni passaggi anonimi, come aprire Controlla la bolletta o scegliere un file, solo come nome dell'evento con pagina e lingua, per capire se gli strumenti vengono usati. Nessun cookie, nessun identificativo e nessun contenuto dei file.</p>
<p><b>Video.</b> Gli spot di "Occhio agli spot" sono i video YouTube degli inserzionisti. Nulla viene caricato da YouTube finché non premi play; da quel momento YouTube (modalità privacy avanzata) riceve la tua visita secondo la propria policy.</p>
<p><b>I nostri fornitori.</b> Cloudflare (server), GitHub Pages (hosting del sito) e Anthropic (AI). Agiscono per nostro conto e possono conservare log tecnici di sicurezza per un periodo limitato secondo le loro politiche.</p>
<p><b>Newsletter e modulo di contatto.</b> Se ti iscrivi o ci scrivi, usiamo la tua email solo per questo scopo. Puoi annullare l'iscrizione o chiederci di cancellarla in qualsiasi momento.</p>
<p><b>I tuoi diritti.</b> Secondo il GDPR puoi chiedere accesso, rettifica o cancellazione, revocare il consenso e presentare reclamo al Garante maltese (IDPC).</p>`,
 },
};
for (const l in T3) Object.assign(T[l], T3[l]);
const COLS = {
 en:{fully_online:"No branch visit",how_apply:"How to apply",who_can:"Who can apply",open_time:"Time",price_txt:"Price",buy_online:"Buy online",claims_online:"Claims online",deal:"Stand-out",provider:"Provider",product:"Product",monthly_fee:"Monthly fee",sepa_fee:"SEPA transfer",multi_currency:"Multi-currency",onboarding_days:"Onboarding (days)",licence:"Licence",card_fee:"Card fee / yr",atm_abroad_pct:"ATM abroad",app:"Mobile app",rate:"Rate",rate_aer:"Rate (AER)",access:"Access",term_months:"Term (months)",min_deposit:"Min. deposit",apr:"Interest",aprc:"APRC",max_amount:"Max amount",max_term_years:"Max term (yrs)",fees:"Fees",rate_type:"Type",ltv:"Max LTV",max_term:"Max term",first_time:"First-time buyer",annual_fee:"Annual fee",fx_fee:"FX fee",rewards:"Rewards",fx_markup:"FX markup",iban:"IBAN",corridor:"Corridor",fee:"Fee",fx_margin:"FX margin",speed:"Speed",price:"Per month",data_gb:"Data (GB)",eu_roaming_gb:"EU roaming (GB)",contract:"Contract",speed_mbps:"Speed (Mbps)",tv:"TV",type:"Type",from_price:"From / yr",online_quote:"Online quote",trade_fee:"Trade fee",custody_pct:"Custody / yr",mse_access:"MSE access",area:"Area",cuisine:"Cuisine",price_level:"Price",rating:"Rating",highlight:"Highlight",fee_pct:"Card fee",fee_fixed:"Per sale",reader_price:"Device from",tap_to_pay:"Tap to Pay on phone",free_allowance:"Fee-free sales / month",you_get:"You get for €1,000",price_level:"Price level",basket_vs_cheapest:"Basket vs cheapest",stores:"Stores",loyalty:"Loyalty",delivery:"Delivery",hours:"Opening hours",best_for:"Best for",fx_rate:"Exchange rate",total_cost_pct:"Total cost",markup:"FX markup",speed:"Speed",cost_5k:"Cost at €5k sales",cost_20k:"Cost at €20k sales",payout:"Payout",note:"Note"},
 mt:{fully_online:"Mingħajr fergħa",how_apply:"Kif tapplika",who_can:"Min jista' japplika",open_time:"Żmien",price_txt:"Prezz",buy_online:"Ixtri online",claims_online:"Claims online",deal:"Jispikka",provider:"Fornitur",product:"Prodott",monthly_fee:"Miżata fix-xahar",sepa_fee:"Trasferiment SEPA",multi_currency:"Multi-munita",onboarding_days:"Ftuħ (jiem)",licence:"Liċenzja",card_fee:"Miżata tal-karta/sena",atm_abroad_pct:"ATM barra",app:"App mobbli",rate:"Rata",rate_aer:"Rata (AER)",access:"Aċċess",term_months:"Terminu (xhur)",min_deposit:"Depożitu minimu",apr:"Imgħax",aprc:"APRC",max_amount:"Ammont massimu",max_term_years:"Terminu massimu (snin)",fees:"Miżati",rate_type:"Tip",ltv:"LTV massimu",max_term:"Terminu massimu",first_time:"L-ewwel dar",annual_fee:"Miżata annwali",fx_fee:"Miżata tal-kambju",rewards:"Premjijiet",fx_markup:"Markup tal-kambju",iban:"IBAN",corridor:"Rotta",fee:"Miżata",fx_margin:"Marġni tal-kambju",speed:"Ħeffa",price:"Fix-xahar",data_gb:"Data (GB)",eu_roaming_gb:"Roaming UE (GB)",contract:"Kuntratt",speed_mbps:"Veloċità (Mbps)",tv:"TV",type:"Tip",from_price:"Minn/sena",online_quote:"Kwotazzjoni online",trade_fee:"Miżata tat-trade",custody_pct:"Kustodja/sena",mse_access:"Aċċess għall-MSE",area:"Żona",cuisine:"Kċina",price_level:"Prezz",rating:"Klassifikazzjoni",highlight:"Speċjalità",fee_pct:"Miżata tal-karta",fee_fixed:"Għal kull bejgħ",reader_price:"Apparat minn",tap_to_pay:"Tap to Pay fuq it-telefon",free_allowance:"Bejgħ mingħajr miżata / xahar",you_get:"Tirċievi għal €1,000",price_level:"Livell tal-prezz",basket_vs_cheapest:"Basket kontra l-irħas",stores:"Ħwienet",loyalty:"Lealtà",delivery:"Kunsinna",hours:"Ħinijiet",best_for:"L-aħjar għal",fx_rate:"Rata tal-kambju",total_cost_pct:"Spiża totali",markup:"Marġni tal-kambju",speed:"Ħeffa",cost_5k:"Spiża b'€5k bejgħ",cost_20k:"Spiża b'€20k bejgħ",payout:"Ħlas lilek",note:"Nota"},
 it:{fully_online:"Senza filiale",how_apply:"Come fare domanda",who_can:"Chi può farlo",open_time:"Tempi",price_txt:"Prezzo",buy_online:"Acquisto online",claims_online:"Sinistri online",deal:"In evidenza",provider:"Fornitore",product:"Prodotto",monthly_fee:"Canone mensile",sepa_fee:"Bonifico SEPA",multi_currency:"Multivaluta",onboarding_days:"Apertura (giorni)",licence:"Licenza",card_fee:"Costo carta/anno",atm_abroad_pct:"Prelievo estero",app:"App mobile",rate:"Tasso",rate_aer:"Tasso (AER)",access:"Accesso",term_months:"Durata (mesi)",min_deposit:"Deposito minimo",apr:"Interesse",aprc:"TAEG",max_amount:"Importo massimo",max_term_years:"Durata max (anni)",fees:"Spese",rate_type:"Tipo",ltv:"LTV massimo",max_term:"Durata massima",first_time:"Prima casa",annual_fee:"Canone annuo",fx_fee:"Commissione cambio",rewards:"Premi",fx_markup:"Ricarico cambio",iban:"IBAN",corridor:"Tratta",fee:"Commissione",fx_margin:"Margine cambio",speed:"Velocità",price:"Al mese",data_gb:"Dati (GB)",eu_roaming_gb:"Roaming UE (GB)",contract:"Contratto",speed_mbps:"Velocità (Mbps)",tv:"TV",type:"Tipo",from_price:"Da/anno",online_quote:"Preventivo online",trade_fee:"Commissione trade",custody_pct:"Custodia/anno",mse_access:"Accesso MSE",area:"Zona",cuisine:"Cucina",price_level:"Prezzo",rating:"Valutazione",highlight:"Punto forte",fee_pct:"Commissione carta",fee_fixed:"Per vendita",reader_price:"Dispositivo da",tap_to_pay:"Tap to Pay su smartphone",free_allowance:"Vendite senza commissioni / mese",you_get:"Ricevi per €1.000",price_level:"Livello prezzi",basket_vs_cheapest:"Paniere vs più economico",stores:"Negozi",loyalty:"Fedeltà",delivery:"Consegna",hours:"Orari",best_for:"Ideale per",fx_rate:"Tasso di cambio",total_cost_pct:"Costo totale",markup:"Ricarico sul cambio",speed:"Velocità",cost_5k:"Costo con €5k di vendite",cost_20k:"Costo con €20k di vendite",payout:"Accredito",note:"Nota"}
};
const LOCALE = {en: "en-GB", mt: "mt-MT", it: "it-IT"};

/* nav sections → their categories (first = landing page) */
const SECTIONS = [
  ["banking", "nBanking", ["open-account", "bank-accounts", "savings", "investing"]],
  ["loans", "nLoans", ["mortgages", "personal-loans", "calculators"]],
  ["cards", "nCards", ["credit-cards"]],
  ["insurance", "nIns", ["insurance"]],
  ["business", "nBusiness", ["open-account", "business-accounts", "fintech"]],
  ["pos", "nPos", ["pos"]],
  ["fx", "nFx", ["fx", "money-transfer"]],
  ["telco", "nTelco", ["telco-mobile", "telco-broadband"]],
  ["eat", "nEat", ["dining", "restaurants"]],
  ["groceries", "nGroc", ["groceries"]],
];
const HOME_CARDS = [["banking","bank-accounts","bank-accounts"],["loans","mortgages","mortgages"],["cards","credit-cards","credit-cards"],["business","business-accounts","business-accounts"],
  ["telco","telco-mobile","telco-mobile"],["eat","dining","restaurants"],["groceries","groceries","groceries"],["today","news","news"]];
const DOORS = [["forMe", "forMeSub", "bank-accounts", ["open-account", "bank-accounts", "savings", "personal-loans", "mortgages", "credit-cards", "telco-mobile", "telco-broadband", "insurance", "investing", "fx", "groceries"]],
               ["forBiz", "forBizSub", "business-accounts", ["open-account", "business-accounts", "pos", "fx", "money-transfer", "fintech"]]];
const TOP = {savings:{cat:"savings",where:{term_months:12},cols:[["rate","pct","rate_aer"],["min_deposit","eur0"],["access"]]},
             mortgages:{cat:"mortgages",where:{rate_type:"Variable"},cols:[["rate","pct"],["rate_type"],["ltv","pct0"]]},
             mobile:{cat:"telco-mobile",cols:[["price","eur"],["data_gb","num"],["contract"]]}};

/* ---------- state + helpers ---------- */
let lang = "en";
try { lang = localStorage.getItem("cm_lang") || ({mt: "mt", it: "it"}[(navigator.language || "en").slice(0, 2)] || "en"); } catch (e) {}
const QS = new URLSearchParams(location.search);  // links from the static pages: ?lang=mt, ?q=question, #ask
if (["en", "mt", "it"].includes(QS.get("lang"))) { lang = QS.get("lang"); try { localStorage.setItem("cm_lang", lang); } catch (e) {} }
if (!T[lang]) lang = "en";
let topTab = "savings";
const t = k => T[lang][k] ?? T.en[k] ?? k;
const D = {};
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const nf = (v, d = 2) => Number(v).toLocaleString(LOCALE[lang], {minimumFractionDigits: d, maximumFractionDigits: d});
const chg = v => `<span class="chg ${v >= 0 ? "up" : "down"}">${v >= 0 ? "▲" : "▼"} ${nf(Math.abs(v))}%</span>`;
const ago = iso => { if (!iso) return ""; const d = new Date(iso); return isNaN(d) ? "" : d.toLocaleString(LOCALE[lang], {day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}); };
const hhmm = iso => { const d = new Date(iso || Date.now()); return isNaN(d) ? "07:00" : d.toLocaleTimeString(LOCALE[lang], {hour: "2-digit", minute: "2-digit"}); };
const loc = (c, f) => c[`${f}_${lang}`] || c[`${f}_en`] || c[f];
const catTitle = c => loc(c, "title");
const colLabel = key => COLS[lang][key] || COLS.en[key] || key;
async function get(name) {
  if (name in D) return D[name];
  try { const r = await fetch(`data/${name}.json`, {cache: "no-cache"}); D[name] = await r.json(); } catch (e) { D[name] = null; }
  return D[name];
}
function fmt(v, f) {
  if (v === null || v === undefined || v === "") return '<span class="muted">-</span>';
  switch (f) {
    case "eur": return v === 0 ? `<span class="free">${t("free")}</span>` : "€" + nf(v);
    case "eur0": return "€" + nf(v, 0);
    case "pct": return nf(v) + "%";
    case "pct0": return nf(v, 0) + "%";
    case "num": return v >= 999 ? t("unlimited") : nf(v, 0);
    case "insp": return v === "online" ? `<span class="yes">${t("insOnline")}</span>` : v === "request" ? `<span class="muted">${t("insReq")}</span>` : esc(v);
    case "bool": return v ? '<span class="yes">✓</span>' : '<span class="no">✕</span>';
    case "price": return '<span class="price">' + "€".repeat(v) + "</span>";
    case "rating": return "★ " + nf(v, 1);
    case "amt": return nf(v, 2);
    case "rate": return nf(v, 4);
    default: return esc(v);
  }
}
const scoreCell = (r, best) => r.score === best ? `<span class="pick">${t("bestPick")}</span>` : `<span class="score">${nf(r.score || 0, 1)}<small> /10</small></span>`;
function spark(vals, w = 90, h = 26) {
  if (!vals || vals.length < 2) return "";
  const lo = Math.min(...vals), hi = Math.max(...vals), rng = hi - lo || 1;
  const pts = vals.map((v, i) => `${(i / (vals.length - 1) * w).toFixed(1)},${(h - 2 - (v - lo) / rng * (h - 4)).toFixed(1)}`).join(" ");
  return `<svg class="spark ${vals[vals.length - 1] >= vals[0] ? "up" : "down"}" viewBox="0 0 ${w} ${h}"><polyline fill="none" stroke="${vals[vals.length - 1] >= vals[0] ? "#18805b" : "#c03a2b"}" stroke-width="1.6" points="${pts}"/></svg>`;
}
/* "Malta this morning / afternoon / evening" follows the time in Malta (05-12, 12-18, 18-05) */
const maltaHour = () => +new Intl.DateTimeFormat("en-GB", {hour: "numeric", hourCycle: "h23", timeZone: "Europe/Malta"}).format(new Date());
const dayPart = () => { const h = maltaHour(); return h >= 5 && h < 12 ? "mMorning" : h >= 12 && h < 18 ? "mAfternoon" : "mEvening"; };
const maltaTime = iso => { const d = new Date(iso || Date.now()); return isNaN(d) ? "" : d.toLocaleTimeString(LOCALE[lang], {hour: "2-digit", minute: "2-digit", timeZone: "Europe/Malta"}); };
const sectionOf = route => (SECTIONS.find(s => s[2].includes(route)) || [])[0];

/* ---------- chrome ---------- */
function renderNav(route) {
  const active = sectionOf(route);
  $("#nav").innerHTML = SECTIONS.map(([k, label, cats]) => `<a href="#${cats[0]}" class="${k === active ? "on" : ""}">${t(label)}</a>`).join("")
    + `<a href="#articles" class="nav-blue ${/^(articles|blog|article\/)/.test(route) ? "on" : ""}">${t("blogTitle")}</a>`;
  fitNav();
  document.querySelectorAll("#langSeg button").forEach(b => b.classList.toggle("on", b.dataset.l === lang));
  $("#askBtn").textContent = t("ask");
  if ($("#mhBtnT")) { $("#mhBtnT").textContent = window.CMMoneyHealth ? window.CMMoneyHealth.nav(lang) : "Money Health"; $("#mhBtn").classList.toggle("on", route === "money-health"); }
  document.documentElement.lang = lang;
}
/* desktop: links that do not fit in the header move into a "More" menu (the mobile menu shows them all) */
function fitNav() {
  const nav = $("#nav"); if (!nav) return;
  nav.querySelector(".nav-more")?.remove();
  const links = [...nav.querySelectorAll(":scope > a")];
  links.forEach(a => a.classList.remove("in-more"));
  if (window.innerWidth <= 980) return;
  const more = document.createElement("div");
  more.className = "nav-more";
  more.innerHTML = `<button type="button" aria-haspopup="true" aria-expanded="false">${t("navMore")} ▾</button><div class="nav-drop"></div>`;
  nav.appendChild(more);
  const drop = more.querySelector(".nav-drop"), right = () => nav.getBoundingClientRect().right;
  const fits = () => more.getBoundingClientRect().right <= right() + 0.5 && links.filter(a => !a.classList.contains("in-more")).every(a => a.getBoundingClientRect().right <= right() + 0.5);
  more.style.display = "none";
  if (links.every(a => a.getBoundingClientRect().right <= right() + 0.5)) { more.remove(); return; }
  more.style.display = "";
  for (let i = links.length - 1; i >= 0 && !fits(); i--) { links[i].classList.add("in-more"); drop.prepend(links[i].cloneNode(true)); }
  drop.querySelectorAll("a").forEach(a => a.classList.remove("in-more"));
  if (drop.querySelector("a.on")) more.querySelector("button").classList.add("on");
  const btn = more.querySelector("button");
  btn.onclick = e => { e.stopPropagation(); const o = more.classList.toggle("open"); btn.setAttribute("aria-expanded", o); };
  drop.onclick = () => more.classList.remove("open");
}
document.addEventListener("click", () => document.querySelector(".nav-more.open")?.classList.remove("open"));
/* tables: tighten when they overflow, and turn rows into cards when even that does not fit, so nothing scrolls sideways */
function fitTables() {
  document.querySelectorAll(".tbl > table").forEach(tb => {
    const box = tb.parentElement;
    const heads = [...tb.querySelectorAll("thead th")].map(th => th.textContent.trim());
    tb.querySelectorAll("tbody tr").forEach(tr => [...tr.children].forEach((td, i) => { if (!td.hasAttribute("colspan") && heads[i] && !td.dataset.l) td.dataset.l = heads[i]; }));
    tb.classList.remove("tight", "stack");
    if (tb.scrollWidth <= box.clientWidth + 1) return;
    tb.classList.add("tight");
    if (tb.scrollWidth <= box.clientWidth + 1) return;
    tb.classList.remove("tight"); tb.classList.add("stack");
  });
}
let fitT = 0;
const fitSoon = () => { clearTimeout(fitT); fitT = setTimeout(() => { fitTables(); fitNav(); }, 60); };
window.addEventListener("resize", fitSoon);
new MutationObserver(() => { clearTimeout(fitT); fitT = setTimeout(fitTables, 30); }).observe(document.getElementById("app"), {childList: true, subtree: true});
if (document.fonts?.ready) document.fonts.ready.then(fitSoon);
try { const ro = new ResizeObserver(() => { clearTimeout(fitT); fitT = setTimeout(fitNav, 40); }); const tl = document.querySelector(".top .tools"); if (tl) ro.observe(tl); } catch (e) {}
async function renderChrome() {
  const [fx, mk, st, news] = await Promise.all([get("fx"), get("markets"), get("status"), get("news")]);
  const r = c => (fx?.rates || []).find(x => x.ccy === c);
  const g = rx => (mk?.global || []).find(x => rx.test(x.name));
  const tick = (label, value, pct) => {
    const dir = pct == null || Math.abs(pct) < 0.005 ? "flat" : pct > 0 ? "up" : "down";
    const ind = dir === "flat" ? `<i class="ti flat">●</i>` : `<i class="ti ${dir}">${dir === "up" ? "▲" : "▼"} ${nf(Math.abs(pct))}%</i>`;
    return `<span class="tk ${dir}"><em>${esc(label)}</em><b>${value}</b>${ind}</span>`;
  };
  const items = [];
  for (const c of ["USD", "GBP", "CHF", "SEK", "NOK", "DKK", "PLN", "CZK", "HUF"]) if (r(c)) items.push(tick(`EUR/${c}`, nf(r(c).rate, r(c).rate >= 20 ? 2 : 4), r(c).change_pct));
  if (mk?.mse_index) items.push(tick(t("mseIdx"), nf(mk.mse_index.value, 2), mk.mse_index.change_pct));
  if (fx?.policy) items.push(tick(t("ecb"), nf(fx.policy.rate) + "%", null));
  for (const [rx, label, pre] of [[/gold/i, "Gold", "$"], [/silver/i, "Silver", "$"], [/brent/i, t("brent"), "$"], [/ttf/i, "EU gas TTF", "€"], [/copper/i, "Copper", "$"], [/stoxx/i, "Euro Stoxx 50", ""], [/dax/i, "DAX", ""], [/cac/i, "CAC 40", ""], [/ftse mib/i, "FTSE MIB", ""], [/ibex/i, "IBEX 35", ""], [/ftse 100/i, "FTSE 100", ""], [/s&p/i, "S&P 500", ""]]) {
    const x = g(rx); if (x) items.push(tick(label, pre + nf(x.price), x.change_pct));
  }
  for (const s of (mk?.mse || []).filter(x => ["BOV", "HSB", "APS", "GO", "MIA", "RS2", "LOM", "SFC"].includes(x.symbol))) items.push(tick(`MSE: ${s.symbol}`, "€" + nf(s.price, 3), s.change_pct));
  for (const c of (mk?.crypto || []).slice(0, 2)) items.push(tick(c.name, "€" + nf(c.price, 0), c.change_pct));
  const run = items.join("");
  $("#strip").innerHTML = `<span class="live" title="${esc(t("ecbEod"))}${fx?.date ? " " + esc(fx.date) : ""}"><i class="pulse"></i>${t("live").toUpperCase()} · ${t("asOf")} ${hhmm(mk?.updated || st?.generated)}</span>
    <div class="tick-view"><div class="tick-track" id="tickTrack"><div class="tick-set">${run}</div><div class="tick-set" aria-hidden="true">${run}</div></div></div>`;
  requestAnimationFrame(() => { const set = document.querySelector(".tick-set"); const tr = $("#tickTrack");
    if (set && tr) tr.style.animationDuration = Math.max(25, set.scrollWidth / 55) + "s"; });
  const b = $("#demoBanner"); b.hidden = !(fx?.demo || mk?.demo || news?.demo); b.textContent = t("demo");
  $("#footIn").innerHTML = `
    <div><a href="#home" class="logo"><span class="logo-mark">${V.logo(30)}</span><span>CompareMalta<span class="ai">.ai</span></span></a><p>${t("footTag")}</p></div>
    <div><h4>${t("fCompare")}</h4><ul><li><a href="#bank-accounts">${t("nBanking")}</a></li><li><a href="#mortgages">${t("fLoans")}</a></li><li><a href="#telco-mobile">${t("nTelco")}</a></li><li><a href="#categories">${t("allCatsTitle")}</a></li></ul></div>
    <div><h4>${t("fDaily")}</h4><ul><li><a href="#news">${t("fNews")}</a></li><li><a href="#articles">${t("blogTitle")}</a></li><li><a href="#groceries">${t("nGroc")}</a></li><li><a href="#fx">${t("fFx")}</a></li><li><a href="#newsletter">${t("nlNav")}</a></li></ul></div>
    <div><h4>${t("fAbout")}</h4><ul><li><a href="#how-we-rank">${t("fHow")}</a></li><li><a href="#check">${t("ckNav")}</a></li><li><a href="#privacy">${t("privacy")}</a></li><li><a href="#partners">${t("fPartner")}</a></li><li><a href="#contact">${t("fContact")}</a></li><li><a href="mailto:info@comparemalta.ai">info@comparemalta.ai</a></li></ul></div>`;
  $("#footDisclaimer").textContent = t("disclaimer");
  if (st) $("#footStatus").innerHTML = `<span class="dot ${st.total && st.ok / st.total > .8 ? "" : "warn"}"></span>${t("feeds")} ${st.ok}/${st.total} · ${t("updated")} ${ago(st.generated)}`;
  document.querySelectorAll("header .logo-mark").forEach(e => e.innerHTML = V.logo(32));
  $("#askBird").innerHTML = V.mascot(64, "wink");
  $("#askTitle").textContent = t("ask"); $("#askSub").textContent = t("askSub");
  $("#askQ").placeholder = t("ph"); $("#askGo").textContent = t("compare");
  $("#askChips").innerHTML = `<span class="muted" style="font-size:12.5px;align-self:center">${t("askHint")}</span>` + t("askChips").map(c => `<button class="chip" type="button">${esc(c)}</button>`).join("");
  document.querySelectorAll("#askChips .chip").forEach(c => c.onclick = () => { $("#askQ").value = c.textContent; runAsk(); });
}


/* ---------- outbound links + calls to action ---------- */
const CTA_FOR = {"open-account":"ctaOpen","bank-accounts":"ctaOpen",savings:"ctaOpen","business-accounts":"ctaOpen",fintech:"ctaOpen",investing:"ctaOpen","personal-loans":"ctaApply",mortgages:"ctaApply",
  "credit-cards":"ctaApply","telco-mobile":"ctaPlan","telco-broadband":"ctaPlan",insurance:"ctaQuote","money-transfer":"ctaSend",fx:"ctaSend",groceries:"visitP",restaurants:"ctaBook",pos:"ctaPos"};
function outLink(url, slug, content) {
  if (!url || !/^https?:/i.test(url)) return url || "#";
  if (/google\.[a-z.]+\/maps|maps\.app\.goo/.test(url)) return url;
  try { const u = new URL(url); u.searchParams.set("utm_source", "comparemalta.ai"); u.searchParams.set("utm_medium", "comparison");
    u.searchParams.set("utm_campaign", slug || "general"); if (content) u.searchParams.set("utm_content", content); return u.toString(); } catch (e) { return url; }
}
const linkOk = r => !!r.url && r.url_ok !== false;          // provider site passed the weekly link check
const siteUrl = r => linkOk(r) ? r.url : (r.maps || null);
function ctaBtn(r, slug, primary = true, size = "sm") {
  // "Apply / Open account" only when a verified application link exists; otherwise say what the link really is
  let href, label;
  if (r.apply_url) { href = r.apply_url; label = t(CTA_FOR[slug] || "ctaApply"); }
  else if (linkOk(r)) { href = r.url; label = t("visitP"); }
  else if (r.maps) { href = r.maps; label = t("directions"); }
  else return `<span class="nolink">${t("noLink")}</span>`;
  return `<a class="btn cta ${primary ? "" : "ghost"} ${size}" href="${esc(outLink(href, slug, "cta"))}" target="_blank" rel="noopener sponsored" data-p="${esc(r.provider)}">${label} <span class="arr">→</span></a>`;
}
const visitLink = (r, slug) => r.apply_url && linkOk(r) ? `<a class="visit" href="${esc(outLink(siteUrl(r), slug, "visit"))}" target="_blank" rel="noopener sponsored">${t("visit")} ↗</a>` : "";
const ctaCell = (r, slug, primary) => `<td class="cta-cell">${ctaBtn(r, slug, primary)}${visitLink(r, slug)}</td>`;

/* provider logo (downloaded weekly by feeds/logos.py) with the monogram as fallback */
// swap to the monogram when an image fails, or when the icon service only has a tiny default globe
window.CMlogo = (img, failed) => {
  if (failed || (img.dataset.fav && img.naturalWidth < 32)) img.parentNode.outerHTML = window.CMV.mono(img.alt, +img.dataset.size || 34);
};
function favicon(url) {
  try {
    const h = new URL(url).hostname.replace(/^www\./, "");
    if (/(^|\.)google\./.test(h) || /maps\./.test(h)) return null;  // restaurants link to Maps, no brand icon there
    return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(h)}&sz=128`;
  } catch { return null; }
}
function brand(r, size = 34) {
  const m = V.mono(r.provider, size);
  const src = r.logo || favicon(r.url);  // fetched logo first, then the provider's own site icon, then the monogram
  if (!src) return m;
  return `<span class="plogo ${r.logo_light ? "dark" : ""}" style="width:${size}px;height:${size}px"><img src="${esc(src)}" alt="${esc(r.provider)}" data-size="${size}" ${r.logo ? "" : 'data-fav="1"'} onload="CMlogo(this)" onerror="CMlogo(this,1)"></span>`;
}

/* ---------- shared blocks ---------- */
const mkRowDark = (label, val) => `<div class="mk-row"><span>${esc(label)}</span><b>${val}</b></div>`;
const CCY_NAME = {USD:"US dollar",GBP:"British pound",CHF:"Swiss franc",SEK:"Swedish krona",NOK:"Norwegian krone",DKK:"Danish krone",PLN:"Polish złoty",CZK:"Czech koruna",HUF:"Hungarian forint",RON:"Romanian leu"};
function mkPanel(fx, mk) {
  const r = c => (fx?.rates || []).find(x => x.ccy === c), g = rx => (mk?.global || []).find(x => rx.test(x.name));
  const pc = v => v == null ? `<span class="chg flat">·</span>` : chg(v);
  const row = (label, sub, val, pct, sp) => `<div class="mk-row"><span class="n">${esc(label)}${sub ? `<small>${esc(sub)}</small>` : ""}</span>${sp ? spark(sp, 64, 22) : "<span></span>"}<span class="v"><b>${val}</b>${pc(pct)}</span></div>`;
  const fxRows = ["USD", "GBP", "CHF", "SEK", "NOK", "PLN", "CZK", "HUF"].filter(r).map(c => row(`EUR / ${c}`, CCY_NAME[c], nf(r(c).rate, r(c).rate >= 20 ? 2 : 4), r(c).change_pct, r(c).spark));
  const cm = [[/gold/i, "Gold", "USD / oz", "$", 0], [/silver/i, "Silver", "USD / oz", "$", 2], [/brent/i, "Brent crude", "USD / barrel", "$", 2], [/ttf/i, "EU gas (TTF)", "EUR / MWh", "€", 2], [/copper/i, "Copper", "USD / lb", "$", 2], [/wheat/i, "Wheat", "US cents / bushel", "", 0]];
  const cmRows = cm.map(([rx, l, u, pre, d]) => { const x = g(rx); return x ? row(l, u, pre + nf(x.price, d), x.change_pct) : ""; });
  const ix = [[/stoxx/i, "Euro Stoxx 50", "Eurozone"], [/dax/i, "DAX", "Germany"], [/cac/i, "CAC 40", "France"], [/ftse mib/i, "FTSE MIB", "Italy"], [/ibex/i, "IBEX 35", "Spain"], [/ftse 100/i, "FTSE 100", "UK"]];
  const ixRows = [mk?.mse_index ? row("MSE Index", "Malta Stock Exchange", nf(mk.mse_index.value, 2), mk.mse_index.change_pct) : ""].concat(ix.map(([rx, l, sub]) => { const x = g(rx); return x ? row(l, sub, nf(x.price, 0), x.change_pct) : ""; }));
  const panes = {fx: fxRows, cmd: cmRows, idx: ixRows};
  const lab = {fx: t("mkFx"), cmd: t("mkCmd"), idx: t("mkIdx")};
  return `<div class="mk-head"><p class="eyebrow">${t("mkt")}</p><a class="mk-all" href="#markets">${t("mkAll")} →</a></div>
    <div class="mk-tabs" role="tablist">${Object.keys(panes).map((k, i) => `<button role="tab" data-k="${k}" class="${i ? "" : "on"}" aria-selected="${!i}">${lab[k]}</button>`).join("")}</div>
    ${Object.entries(panes).map(([k, rows], i) => `<div class="mk-pane" data-k="${k}" ${i ? "hidden" : ""}>${rows.join("")}<p class="mk-src">${k === "fx" ? `${t("mkSrcFx")}${fx?.date ? " · " + esc(fx.date) : ""}` : `${t("mkSrcMk")} · ${hhmm(mk?.updated)}`}</p></div>`).join("")}`;
}
const mkRow = r => { const mse = /^[A-Z0-9]{2,5}$/.test(r.symbol || "");
  return `<div class="mk-row"><span class="n"><b>${esc(mse ? r.symbol : r.name)}</b><small>${esc(mse ? r.name : "")}</small></span><span style="text-align:right">${nf(r.price, r.price < 10 ? 3 : 2)}<br>${chg(r.change_pct)}</span></div>`; };
const newsImg = n => n.image ? `<img class="thumb" src="${esc(n.image)}" alt="" loading="lazy" referrerpolicy="no-referrer" ${n.image_src ? `data-alt="${esc(n.image_src)}"` : ""} onerror="if(this.dataset.alt&&this.src!==this.dataset.alt){this.src=this.dataset.alt}else{this.outerHTML=window.CMV.newsThumb('${esc(n.topic)}')}">` : V.newsThumb(n.topic);
const newsList = items => items.length ? items.map(n => n.kind === "ad" ? adCard(n) : n.kind === "article" ? bluePick(n) : `
  <a class="news-item${n.kind === "article" ? " is-art" : ""}" ${nLink(n)}>
    <div class="news-img">${newsImg(n)}</div>
    <div><div class="meta">${n.kind === "article" ? `<span class="art-tag">${t("artBadge")}</span>` : ""}<span class="t">${esc(n.topic)}</span>${esc(n.source)}${n.published ? " · " + ago(n.published) : ""}</div>
    <h3>${esc(n.title)}</h3><div class="muted" style="font-size:14px">${esc(n.summary)}</div></div>
  </a>`).join("") : `<div class="empty">${V.mascot(56)}<span>${t("mNo")}</span></div>`;
const tx = v => v && typeof v === "object" ? (v[lang] || v.en || "") : (v || "");
// CompareMalta.ai's own articles, shaped like news items so they sit inside the news stream
const artItems = arts => (arts?.items || []).map(a => ({kind: "article", id: "a-" + a.slug, slug: a.slug, title: tx(a.title), summary: tx(a.summary),
  topic: tx(a.topic), source: "CompareMalta.ai", published: a.date, image: a.hero_image || "", url: "#article/" + a.slug, pin: a.home_pin_until || "", sponsor: a.sponsor || null, author: a.author || ""}));
// "Powered by" chip for sponsored articles; cards are links, so the chip opens the sponsor's site itself
const sponChip = sp => sp ? `<span class="spon-chip${sp.gold ? " gold" : ""}" role="link" tabindex="0" data-sp="${esc(sp.url)}" title="${esc(sp.name)}"><small>${esc(tx(sp.label) || "Powered by")}</small>${sp.logo ? `<img src="${esc(sp.logo)}" alt="${esc(sp.name)}" loading="lazy">` : `<b>${esc(sp.name)}</b>`}</span>` : "";
document.addEventListener("click", e => { const c = e.target.closest && e.target.closest("[data-sp]"); if (!c) return; e.preventDefault(); e.stopPropagation(); window.open(c.dataset.sp, "_blank", "noopener"); }, true);
/* "Ad watch": banks' and fintechs' own ads, shown as editorial with Blue's take. Not paid placements, so never labelled sponsored.
   The video is the advertiser's official YouTube upload; nothing loads from YouTube until the visitor presses play. */
const ADS = [
  {id: "wamo-xmas-2026", brand: "wamo", yt: "hrUm-oTjUjM", published: "2026-12-02T13:48:00Z", len: "0:18",
    title: {en: "A little back, for everything you put in", mt: "Ftit lura, għal kull ma tagħti", it: "Un po' indietro, per tutto quello che dai"},
    take: {en: "wamo's Christmas film is about the small businesses behind every gift wrapped and table served. The offer: start a POS volume plan by 31 December and take EU consumer card payments commission-free, up to €100,000 a month, for businesses registered in Malta, Italy and Finland (terms apply). In our ranking of eight business accounts in Malta, wamo came second and is the cheapest and quickest to start.",
      mt: "Il-film tal-Milied ta' wamo jitkellem dwar in-negozji ż-żgħar wara kull rigal imgeżwer u kull mejda servuta. L-offerta: ibda pjan tal-volum tal-POS sal-31 ta' Diċembru u ħu ħlasijiet b'kards tal-konsumaturi tal-UE mingħajr kummissjoni, sa €100,000 fix-xahar, għal negozji rreġistrati f'Malta, l-Italja u l-Finlandja (japplikaw it-termini). Fil-klassifika tagħna ta' tmien kontijiet tan-negozju f'Malta, wamo ħareġ it-tieni u huwa l-irħas u l-aktar malajr biex tibda.",
      it: "Il film di Natale di wamo racconta le piccole imprese dietro ogni regalo incartato e ogni tavola servita. L'offerta: attiva un piano volume POS entro il 31 dicembre e incassa senza commissioni i pagamenti con carte consumer UE, fino a 100.000 € al mese, per le imprese registrate a Malta, in Italia e in Finlandia (si applicano condizioni). Nella nostra classifica di otto conti business a Malta wamo è secondo ed è il più economico e il più rapido da aprire."},
    more: "#article/best-business-account-malta"},
  {id: "aps-xmas-2026", brand: "APS Bank", yt: "4deI09XZlec", published: "2026-12-07T09:00:00Z", len: "1:09",
    title: {en: "This Christmas, make room for everyone", mt: "Dan il-Milied, agħmel spazju għal kulħadd", it: "Questo Natale, fai spazio a tutti"},
    take: {en: "APS Bank's 2026 Christmas film tells the story of an unexpected encounter between neighbours, with a simple message: we have more in common than we think. If you are choosing a card for the festive spend, APS Gold came third in our Christmas credit card ranking, with no annual fee and the lowest APR at 7.8%.",
      mt: "Il-film tal-Milied 2026 ta' APS Bank jirrakkonta laqgħa mhux mistennija bejn il-ġirien, b'messaġġ sempliċi: għandna aktar komuni milli naħsbu. Jekk qed tagħżel karta għall-infiq tal-festi, APS Gold ħarġet it-tielet fil-klassifika tagħna tal-karti tal-kreditu għall-Milied, bla tariffa annwali u bl-irħas APR ta' 7.8%.",
      it: "Il film di Natale 2026 di APS Bank racconta un incontro inatteso tra vicini, con un messaggio semplice: abbiamo più cose in comune di quanto pensiamo. Se scegli una carta per le spese delle feste, APS Gold è terza nella nostra classifica delle carte di credito di Natale, senza canone annuo e con il TAEG più basso, 7,8%."},
    more: "#article/best-credit-cards-christmas-new-year-malta", more_label: {en: "Compare Christmas credit cards", mt: "Qabbel il-karti tal-kreditu tal-Milied", it: "Confronta le carte di credito di Natale"}},
  {id: "bov-xmas-2026", brand: "Bank of Valletta", yt: "aNCnd1-yuX8", published: "2026-12-16T11:57:00Z", len: "1:15",
    title: {en: "Making your dreams a reality", mt: "Nagħmlu l-ħolm tiegħek realtà", it: "Trasformiamo i tuoi sogni in realtà"},
    take: {en: "Bank of Valletta's Christmas film wishes Malta a season of love, joy and time with the people who matter, and a new year of new opportunities. It also runs in Maltese. If one of those opportunities is a new account or a home loan, our guide compares BOV with the other banks on savings rates, loans and mortgages.",
      mt: "Il-film tal-Milied ta' Bank of Valletta jawgura lil Malta staġun ta' mħabba, ferħ u ħin ma' min jgħodd, u sena ġdida b'opportunitajiet ġodda. Hemm ukoll verżjoni bil-Malti. Jekk waħda minn dawk l-opportunitajiet hija kont ġdid jew self għad-dar, il-gwida tagħna tqabbel lil BOV mal-banek l-oħra fuq ir-rati tat-tfaddil, is-self u l-ipoteki.",
      it: "Il film di Natale di Bank of Valletta augura a Malta una stagione di amore, gioia e tempo con chi conta, e un nuovo anno di nuove opportunità. Esiste anche in maltese. Se una di queste opportunità è un nuovo conto o un mutuo, la nostra guida confronta BOV con le altre banche su tassi di risparmio, prestiti e mutui."},
    more: "#article/open-personal-bank-account-malta-best-rates", more_label: {en: "Compare Malta's banks", mt: "Qabbel il-banek ta' Malta", it: "Confronta le banche di Malta"}},
];
const AT = {en: {tag: "Ad watch", by: "Official ad by", take: "Blue's take", more: "Compare business accounts", play: "Play the ad"},
  mt: {tag: "Għajn fuq ir-reklami", by: "Reklam uffiċjali ta'", take: "Blue jgħid", more: "Qabbel il-kontijiet tan-negozju", play: "Ara r-reklam"},
  it: {tag: "Occhio agli spot", by: "Spot ufficiale di", take: "Il parere di Blue", more: "Confronta i conti business", play: "Guarda lo spot"}};
const at = k => (AT[lang] || AT.en)[k];
const adItems = () => ADS.map(a => ({...a, kind: "ad", topic: at("tag"), source: a.brand})); // shown in the order listed here
const adCard = n => `
  <div class="ad-card" data-yt="${esc(n.yt)}">
    <button class="ad-vid" type="button" aria-label="${esc(at("play"))}: ${esc(tx(n.title))}"><img src="https://i.ytimg.com/vi/${esc(n.yt)}/hqdefault.jpg" alt="" loading="lazy" referrerpolicy="no-referrer"><span class="ad-play">▶</span>${n.len ? `<span class="ad-len">${esc(n.len)}</span>` : ""}</button>
    <div class="ad-body"><div class="meta"><span class="ad-tag">${at("tag")}</span>${at("by")} ${esc(n.brand)} · ${ago(n.published)}</div>
      <h3>${esc(tx(n.title))}</h3><p><b>${at("take")}:</b> ${esc(tx(n.take))}</p>${n.more ? `<a class="link" href="${esc(n.more)}">${n.more_label ? esc(tx(n.more_label)) : at("more")} →</a>` : ""}</div>
  </div>`;
document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest(".ad-vid"); if (!b) return;
  const id = b.parentElement.dataset.yt;
  const keep = b.outerHTML;
  b.outerHTML = `<div class="ad-vid on"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0" title="Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><button type="button" class="hs-close" aria-label="Close video">✕ ${esc(t("vidBack"))}</button></div>`;
  const box = document.querySelector(`[data-yt="${CSS.escape(id)}"] .ad-vid.on`);
  if (box) box.querySelector(".hs-close").onclick = e => { e.preventDefault(); e.stopPropagation(); box.outerHTML = keep; };
});
// final places in the news stream (0-based): Blue's three newest articles 2nd, 7th and 9th, the ads 3rd, 6th and 8th, so all six sit in the top ten
const ART_SLOTS = [1, 6, 8], AD_SLOTS = [2, 5, 7];
// the newest article first, then any article with "home_pin_until" still in date, then the rest by date
const homeArts = list => { const today = new Date().toISOString().slice(0, 10), keep = list.filter(a => a.pin && a.pin >= today && a !== list[0]);
  return list.length ? [list[0], ...keep, ...list.slice(1).filter(a => !keep.includes(a))] : list; };
function mixNews(items, arts) {
  const A = homeArts(artItems(arts));
  const pinned = A.slice(0, ART_SLOTS.length);
  const out = [...items, ...A.slice(ART_SLOTS.length)].sort((a, b) => String(b.published).localeCompare(String(a.published)));
  const place = [...pinned.map((x, i) => [ART_SLOTS[i], x]), ...adItems().slice(0, AD_SLOTS.length).map((x, i) => [AD_SLOTS[i], x])].sort((p, q) => p[0] - q[0]);
  place.forEach(([at, x]) => out.splice(Math.min(at, out.length), 0, x));  // ascending, so every item lands exactly on its slot
  return out;
}
const bluePick = n => `
  <a class="blue-pick" href="${esc(n.url)}">
    <div class="bp-img">${n.image ? `<img src="${esc(n.image)}" alt="" loading="lazy">` : V.newsThumb(n.topic)}</div>
    <div class="bp-body"><div class="bp-head"><span class="bp-av">${V.mascot(30, "wink")}</span><span><b>${t("artBadge")}</b><small>${esc(n.topic)} · ${ago(n.published)}${n.author ? " · " + esc(n.author) : ""}</small></span></div>
    <h3>${esc(n.title)}</h3><p>${esc(n.summary)}</p><span class="bp-cta">${t("readArt")} →</span>${sponChip(n.sponsor)}</div>
  </a>`;
const nLink = n => n.kind === "article" ? `href="${esc(n.url)}"` : `href="${esc(n.url)}" target="_blank" rel="noopener"`;
const isNewEat = r => r.added && Date.now() - new Date(r.added) < 7 * 864e5;  // added to the weekly list in the last 7 days
const dishCard = (r, i) => `
  <div class="card dish">
    <div class="dish-img">${r.photo ? `<img class="cover" src="${esc(r.photo)}" alt="${esc(r.provider)}" loading="lazy">` : V.foodCover(r.provider, r.cuisine)}<span class="num">${i + 1}</span></div>
    <div class="dish-body">
      <div class="meta">${esc(r.area)} · ${esc(r.cuisine)}</div>
      <h3>${esc(r.provider)}${r.featured ? ` <span class="feat">${t("featured")}</span>` : ""}${isNewEat(r) ? ` <span class="feat new">${({en: "New this week", mt: "Ġdid din il-ġimgħa", it: "Novità"})[lang] || "New this week"}</span>` : ""}</h3>
      <div><span class="price">${"€".repeat(r.price_level || 2)}</span>${r.rating ? ` · ★ ${nf(r.rating, 1)} <span class="muted">(${r.reviews || 0})</span>` : ""}</div>
      <p class="hl">${esc(r.highlight || "")}</p>
      <div class="dish-cta">${ctaBtn(r, "restaurants", true)}${r.maps ? `<a class="visit" href="${esc(r.maps)}" target="_blank" rel="noopener">${t("dirs")} ↗</a>` : ""}</div>
    </div>
  </div>`;
const provCell = (r, sub, slug) => `<div class="prov">${brand(r, 34)}<div>${linkOk(r) ? `<a class="pname" href="${esc(outLink(siteUrl(r), slug, "name"))}" target="_blank" rel="noopener sponsored">${esc(r.provider)}</a>` : esc(r.provider)}${r.affiliated ? `<span class="aff">${t("affiliated")}</span>` : ""}<small>${sub}</small></div></div>`;

/* ---------- home ---------- */
const cov = () => D.categories?.coverage || {};
const leadTxt = () => { const c = cov(); return c.products ? t("lead").replace("{p}", c.products).replace("{v}", c.providers).replace("{c}", c.categories) : ""; };
const coverageTxt = () => { const c = cov(); return c.products ? `<b>${t("coverage")}:</b> ${c.products} ${t("covProducts")} · ${c.live} ${t("covLive")} · ${c.products - c.live} ${t("covSample")}` : ""; };
async function topTableHtml() {
  const spec = TOP[topTab], data = await get("cat-" + spec.cat);
  // like for like only: one savings term (12 months) and one mortgage rate type at a time
  const all = (data?.items || []).filter(r => !spec.where || Object.entries(spec.where).every(([k, v]) => r[k] === v));
  const rows = all.slice(0, 3), best = Math.max(...rows.map(r => r.score || 0));
  return `<table><thead><tr><th>${colLabel("provider")}</th>${spec.cols.map(([k, , lab]) => `<th>${colLabel(lab || k)}</th>`).join("")}<th>${t("thrush")}</th><th></th></tr></thead><tbody>
    ${rows.map((r, i) => `<tr><td>${provCell(r, esc(r.product || ""), spec.cat)}</td>
      ${spec.cols.map(([k, f], j) => `<td class="${j === 0 ? "key" : ""}">${fmt(r[k], f)}</td>`).join("")}
      <td>${scoreCell(r, best)}</td>
      ${ctaCell(r, spec.cat, i === 0)}</tr>`).join("")}
  </tbody></table>`;
}
/* home hero: Blue's line first, then ads, news and Blue Picks in a fixed order, a new slide every 8 seconds.
   Ads are labelled as ads; an ad plays in place (nothing loads from YouTube until the visitor presses play). */
const HR = {en: {ad: "Ad", news: "News", pick: "Blue Pick", play: "Play the ad"}, mt: {ad: "Reklam", news: "Aħbarijiet", pick: "Blue Pick", play: "Ara r-reklam"},
  it: {ad: "Pubblicità", news: "Notizie", pick: "Blue Pick", play: "Guarda lo spot"}};
function heroSlides(items, arts) {
  const h = HR[lang] || HR.en, ads = adItems(), A = homeArts(artItems(arts).filter(a => a.image));
  // the banner carries light news only: no politics, war or crime
  const heavy = /\b(politic\w*|PN|PL|Labour|Nationalist|Abela|Delia|Borg|minist\w*|parliament\w*|MPs?|PM|elect\w*|government|opposition|president|party|democra\w*|Meloni|Le Pen|Trump|Putin|Israel\w*|Hamas|Gaza|Ukrain\w*|Russia\w*|war|militar\w*|army|kill\w*|murder\w*|dead|death|died|court|police|arrest\w*|charged|crime|attack\w*|shoot\w*|stab\w*)\b/i;
  const N = items.filter(n => n.kind !== "article" && n.image && n.topic !== "Politics" && !heavy.test(n.title + " " + (n.summary || "")));
  const own = VIDEOS.find(v => v.id === "malta-2027-dream" && Date.now() >= Date.parse(v.from));
  const seq = [["blue"], ["own", own], ["ad", ads[0]], ["news", N[0]], ["pick", A[0]], ["ad", ads[1]], ["news", N[1]], ["pick", A[1]], ["ad", ads[2]], ["pick", A[2]]].filter(([k, x]) => k === "blue" || x);
  const box = (eb, title) => `<div class="says"><p class="eyebrow">${eb}</p><p>${esc(title)}</p></div>`;
  const img = src => `<img src="${esc(src)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.visibility='hidden'">`;
  const slides = seq.map(([k, x], i) => {
    const on = i === 0 ? " on" : "";
    if (k === "blue") return `<div class="hs hs-blue${on}">${V.hero().replace("<svg ", '<svg preserveAspectRatio="xMidYMid slice" ')}<div class="says"><p class="eyebrow">${t("says")}</p><p>“${t("quote")}”</p></div></div>`;
    if (k === "ad") return `<div class="hs hs-ad${on}" data-yt="${esc(x.yt)}" data-tr="hero_ad_${esc(x.id)}"><img src="https://i.ytimg.com/vi/${esc(x.yt)}/hq720.jpg" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="if(!/hqdefault/.test(this.src))this.src=this.src.replace('hq720','hqdefault')"><button class="hs-play" type="button" aria-label="${esc(h.play)}: ${esc(tx(x.title))}">▶</button>${box(`<span class="hs-tag">${h.ad}</span> · ${esc(x.brand)}`, tx(x.title))}</div>`;
    if (k === "own") return `<div class="hs hs-own${on}" data-vid="${esc(x.id)}" data-tr="hero_own_${esc(x.id)}"><img src="media/video/${esc(x.id)}.jpg" alt="" loading="lazy"><span class="hs-play">▶</span><div class="says"><p class="eyebrow">CompareMalta.ai · ${esc(x.len)}</p><p>${esc(tx(x.t))}</p></div></div>`;
    if (k === "news") return `<a class="hs${on}" ${nLink(x)} data-tr="hero_news">${img(x.image)}${box(`${h.news} · ${esc(x.source || "")}`, x.title)}</a>`;
    return `<a class="hs${on}" href="${esc(x.url)}" data-tr="hero_pick">${img(x.image)}${box(h.pick, x.title)}</a>`;
  });
  setTimeout(heroRotate, 0);
  return slides.join("") + (slides.length > 1 ? `<button type="button" class="hs-arr prev" aria-label="Previous">‹</button><button type="button" class="hs-arr next" aria-label="Next">›</button><div class="hs-dots">${slides.map((_, i) => `<button type="button" class="${i ? "" : "on"}" aria-label="${i + 1}"></button>`).join("")}</div>` : "");
}
function heroRotate(tries = 0) {
  const root = $("#heroRot"); if (!root) { if (tries < 50) setTimeout(() => heroRotate(tries + 1), 200); return; }  // the page is still being built
  if (root.dataset.go) return;
  root.dataset.go = 1;
  const S = [...root.querySelectorAll(".hs")], dots = [...root.querySelectorAll(".hs-dots button")];
  if (S.length < 2) return;
  let i = 0, hold = false, stop = false;
  const show = n => { i = (n + S.length) % S.length; root.querySelectorAll(".hs-own.playing").forEach(sl => { sl.querySelector("video")?.remove(); sl.querySelector(".hs-close")?.remove(); sl.classList.remove("playing"); }); root.querySelectorAll(".hs-ad.playing").forEach(sl => { sl.querySelector("iframe")?.remove(); sl.querySelector(".hs-close")?.remove(); sl.classList.remove("playing"); }); stop = false; S.forEach((s, j) => s.classList.toggle("on", j === i)); dots.forEach((d, j) => d.classList.toggle("on", j === i)); };
  let last = Date.now();
  const timer = setInterval(() => { if (!document.body.contains(root)) return clearInterval(timer); if (hold || stop || document.hidden) { last = Date.now(); return; } if (Date.now() - last >= 8000) { show(i + 1); last = Date.now(); } }, 500);
  root.addEventListener("mouseenter", () => hold = true); root.addEventListener("mouseleave", () => hold = false);
  dots.forEach((d, j) => d.onclick = e => { e.preventDefault(); show(j); last = Date.now(); });
  // arrows for anyone who does not want to wait; the 8-second clock restarts after each manual step
  const step = d => e => { e.preventDefault(); e.stopPropagation(); show(i + d); last = Date.now(); };
  root.querySelector(".hs-arr.prev").onclick = step(-1); root.querySelector(".hs-arr.next").onclick = step(1);
  root.addEventListener("keydown", e => { if (e.key === "ArrowLeft") step(-1)(e); if (e.key === "ArrowRight") step(1)(e); });
  root.querySelectorAll(".hs-own").forEach(sl => sl.onclick = () => {
    if (sl.querySelector("video")) return;
    stop = true;
    sl.insertAdjacentHTML("afterbegin", `<video src="media/video/${sl.dataset.vid}.mp4" poster="media/video/${sl.dataset.vid}.jpg" controls autoplay playsinline style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000;z-index:3"></video><button type="button" class="hs-close" aria-label="Close video" style="z-index:4">✕ ${esc(t("vidBack"))}</button>`);
    sl.classList.add("playing");
    sl.querySelector(".hs-close").onclick = e => { e.stopPropagation(); sl.querySelector("video")?.remove(); sl.querySelector(".hs-close")?.remove(); sl.classList.remove("playing"); stop = false; last = Date.now(); };
  });
  root.querySelectorAll(".hs-ad").forEach(sl => sl.onclick = () => {
    if (sl.querySelector("iframe")) return;
    stop = true;
    sl.insertAdjacentHTML("afterbegin", `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(sl.dataset.yt)}?autoplay=1&rel=0" title="Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><button type="button" class="hs-close" aria-label="Close video">✕ ${esc(t("vidBack"))}</button>`);
    sl.classList.add("playing");
    sl.querySelector(".hs-close").onclick = e => { e.stopPropagation(); show(i); last = Date.now(); };  // back to the banner; rotation resumes
  });
}
async function pageHome() {
  const [news, mk, fx, st, arts] = await Promise.all([get("news"), get("markets"), get("fx"), get("status"), get("articles")]);
  const items = news?.items || [];
  const pickTopic = (tp, not) => items.find(n => n.topic === tp && n !== not) || items.find(n => n !== not);
  // the newest article always leads on the home page; "home_pin_until": "YYYY-MM-DD" only keeps an older one there when nothing new came out this week
  const today = new Date().toISOString().slice(0, 10), AI = artItems(arts).sort((a, b) => String(b.published).localeCompare(String(a.published)));
  const latestArt = AI.find(a => Date.now() - new Date(a.published) < 7 * 864e5) || AI.find(a => a.pin && a.pin >= today);
  const n1 = pickTopic("Business"), n2 = latestArt || pickTopic("Property", n1);
  const r = c => (fx?.rates || []).find(x => x.ccy === c);
  const stoxx = (mk?.global || []).find(x => /stoxx/i.test(x.name));
  return `
  <div class="wrap">
  <section class="hero hero-full">
    <h1 class="sr-only">${t("h1a")} ${t("h1b")}</h1>
    <div class="hero-card" id="heroRot">${heroSlides(items, arts)}</div>
  </section>

  <section class="section doors" style="padding-top:20px">
    <div class="grid g2">${DOORS.map(([k, sub, icon, cats]) => `<div class="card door">
      <div class="door-h"><span class="door-ic">${V.catIcon(icon, 56)}</span><div><h2>${t(k)}</h2><p>${t(sub)}</p></div></div>
      <div class="chips">${cats.filter(c => D.categories?.config[c]).map(c => `<a class="chip" href="#${c}">${V.icon(c, 15)} ${esc(catTitle(D.categories.config[c]))}</a>`).join("")}</div>
      </div>`).join("")}</div>
    <div class="card oa-band"><span class="oa-ic">${V.catIcon("open-account", 54)}</span><span class="oa-t"><b>${t("oaTitle")}</b><br><span class="muted">${t("oaLead")}</span></span>
      <span class="oa-btns"><a class="btn blue sm" href="#open-account" data-seg="Personal" data-tr="home_oa_personal">${t("oaPersonal")} →</a><a class="btn navy sm" href="#open-account" data-seg="Business" data-tr="home_oa_business">${t("oaBusiness")} →</a></span></div>
    <a class="card ck-band" href="#check" data-tr="home_ck_click"><span>${V.mascot(54, "wink")}</span><span><b>${t("ckTitle")}</b><br><span class="muted">${t("ckLead")}</span></span><span class="btn blue sm ring">${t("ckNav")} →</span></a>
    <p class="note cov">${coverageTxt()}</p>
    <a class="mh-band" href="#money-health"><div class="mh-band-g">${window.CMMoneyHealth ? `<svg viewBox="0 0 120 70"><defs><linearGradient id="mhb" x1="0" x2="1"><stop offset="0" stop-color="#ff6b5b"/><stop offset=".5" stop-color="#ffd25c"/><stop offset="1" stop-color="#2fd18b"/></linearGradient></defs><path d="M12 62 A48 48 0 0 1 108 62" fill="none" stroke="rgba(255,255,255,.15)" stroke-width="12" stroke-linecap="round"/><path d="M12 62 A48 48 0 0 1 108 62" fill="none" stroke="url(#mhb)" stroke-width="12" stroke-linecap="round" stroke-dasharray="151" stroke-dashoffset="34"/></svg>` : ""}</div>
      <div class="mh-band-t"><span class="mh-band-e">${t("mhNew")}</span><b>${t("mhBandH")}</b><span>${t("mhBandP")}</span></div><span class="mh-band-cta">${t("mhBandCta")} →</span></a>
  </section>
  </div>

  <section class="section band">
    <div class="wrap">
      <p class="eyebrow">${t("topEyebrow")}</p>
      <div class="sec-head"><h2 id="topTitle">${t("topT")[topTab]}</h2>
        <div class="seg" id="topTabs">${Object.keys(TOP).map(k => `<button data-k="${k}" class="${k === topTab ? "on" : ""}">${t("tabs")[k]}</button>`).join("")}</div></div>
      <div class="tbl" id="topTbl">${await topTableHtml()}</div>
      <p class="note">${t("refreshed").replace("{t}", hhmm(st?.generated))}</p>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="sec-head"><div><h2>${t(dayPart())}</h2><p class="note" style="margin:4px 0 0">${t("newsAt")} ${maltaTime(news?.updated)}</p></div><span class="sec-links"><a class="link" href="#articles">${t("blogTitle")} →</a><a class="link" href="#news">${t("nNews")} →</a></span></div>
      <div class="grid g3">
        ${[n1, n2].filter(Boolean).map(n => n.kind === "article" ? `<div class="card news-card bp-card">${bluePick(n)}</div>` : `<div class="card news-card"><a class="nc-img" ${nLink(n)} tabindex="-1">${newsImg(n)}</a><div class="nc-body"><p class="eyebrow">${n.kind === "article" ? `<span class="art-tag">${t("artBadge")}</span> ` : ""}${esc(n.topic)}</p><div class="src">${esc(n.source)}${n.published ? " · " + ago(n.published) : ""}</div><h3>${esc(n.title)}</h3><p>${esc(n.summary)}</p><a class="link" ${nLink(n)}>${n.kind === "article" ? t("readArt") : t("readSum")}</a></div></div>`).join("")}
        <div class="card mk-card mk-panel">${mkPanel(fx, mk)}</div>
      </div>
    </div>
  </section>
  <section class="section" style="padding-top:0">
    <div class="wrap"><div class="sec-head"><div><h2>${t("alsoOn")}</h2><p class="note" style="margin:4px 0 0">${t("alsoSub")}</p></div></div>
    <div class="grid g3">${HOME_CARDS.filter(([k]) => ["eat", "groceries", "today"].includes(k)).map(([k, route]) => { const [title, sub] = t("c")[k];
      return `<a class="card cat2 ${k === "today" ? "dark" : ""}" href="#${route}"><span class="cb">${V.catBanner(k, k === "today")}</span><span class="cbody"><h3>${esc(title)}</h3><p>${esc(sub)}</p><span class="go">→</span></span></a>`; }).join("")}</div></div>
  </section>
  ${nlBand()}
  ${partnerBand()}`;
}
function bindHome() {
  document.querySelectorAll(".mk-tabs button").forEach(b => b.onclick = () => {
    const p = b.closest(".mk-panel");
    p.querySelectorAll(".mk-tabs button").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); });
    p.querySelectorAll(".mk-pane").forEach(x => x.hidden = x.dataset.k !== b.dataset.k);
  });
  const f = $("#heroForm");
  if (f) f.onsubmit = e => { e.preventDefault(); openAsk($("#heroQ").value); };
  document.querySelectorAll(".hero .chip").forEach(c => c.onclick = () => openAsk(c.dataset.q));
  document.querySelectorAll("#topTabs button").forEach(b => b.onclick = async () => {
    topTab = b.dataset.k;
    document.querySelectorAll("#topTabs button").forEach(x => x.classList.toggle("on", x === b));
    $("#topTitle").textContent = t("topT")[topTab];
    $("#topTbl").innerHTML = await topTableHtml();
  });
}

/* ---------- category pages ---------- */
/* ---------- category page: eligibility first, then cost, then preference ---------- */
const POS_DEFAULT = {sales: 8000, ticket: 15, mix: 85};
const segLabel = (seg, v) => seg.labels && seg.labels[v] ? (seg.labels[v][lang] || seg.labels[v].en) : seg.fmt === "months" ? (v ? t("months").replace("{n}", v) : t("instant")) : (seg.prefix || "") + v;
const lbl = o => (o && (o[lang] || o.en)) || "";
async function pageCategory(slug) {
  const [cats, data] = await Promise.all([get("categories"), get("cat-" + slug)]);
  const cfg = cats.config[slug];
  if (!cfg || !data) return `<div class="wrap"><p>${t("noRes")}</p></div>`;
  const sec = SECTIONS.find(s => s[2].includes(slug));
  const siblings = sec ? sec[2].filter(k => cats.config[k]) : [slug];
  const extra = cfg.calculator ? `<div class="section grid g2" style="padding-bottom:0">${cfg.calculator === "loan" ? loanCalcHtml() : mortCalcHtml()}</div>` : "";
  const weights = cfg.score.length ? cfg.score.map(s => `${colLabel(s.key)} ${Math.round(s.w * 100)}% (${t(s.dir)})`).join(" · ") : t("noScore");
  const pos = cfg.calc === "pos";
  // columns shown in the app: POS replaces the two fixed scenarios with the user's own month
  const view = pos ? [cfg.columns[0], cfg.columns[1], {key: "your_cost", fmt: "eur", lt: "yourCost"}, {key: "first_year", fmt: "eur0", lt: "firstYear"},
    ...cfg.columns.slice(2).filter(c => !["cost_5k", "cost_20k"].includes(c.key))] : cfg.columns;
  const seg = cfg.segment;
  let segVals = [];
  if (seg) {
    segVals = [...new Set(data.items.map(r => r[seg.key]).filter(v => v !== undefined && v !== null))];
    if (data.corridors && seg.key === "corridor") segVals = data.corridors.filter(c => segVals.includes(c));
    else if (seg.order) segVals.sort((a, b) => (seg.order.indexOf(a) + 1 || 99) - (seg.order.indexOf(b) + 1 || 99));
    else segVals.sort((a, b) => typeof a === "number" && typeof b === "number" ? a - b : String(a).localeCompare(String(b)));
  }
  let pre = null;  // a link can open a segment directly: ?seg=Business or a home link with data-seg
  try { pre = QS.get("seg") || sessionStorage.getItem("cm_seg_" + slug); sessionStorage.removeItem("cm_seg_" + slug); } catch (e) {}
  if (pre && !segVals.includes(pre)) pre = null;
  const segChips = seg && segVals.length > 1 ? `<div class="chips seg-chips" id="seg">${seg.all ? `<button type="button" class="chip ${pre ? "" : "on"}" data-v="">${t("segAll")}</button>` : ""}${segVals.map((v, i) =>
    `<button type="button" class="chip ${(pre ? v === pre : !seg.all && i === 0) ? "on" : ""}" data-v="${esc(v)}">${esc(segLabel(seg, v))}</button>`).join("")}</div>` : "";
  const filters = cfg.filters || [];
  const needs = filters.length || pos ? `<div class="card needs"><p class="eyebrow">${pos ? t("posTitle") : t("yourNeeds")}</p><div class="needs-grid">
    ${pos ? `<label>${t("posSales")}<input id="p_sales" type="number" min="0" step="100" value="${POS_DEFAULT.sales}"></label>
      <label>${t("posTicket")}<input id="p_ticket" type="number" min="1" step="1" value="${POS_DEFAULT.ticket}"></label>
      <label>${t("posMix")}<input id="p_mix" type="number" min="0" max="100" step="5" value="${POS_DEFAULT.mix}"></label>` : ""}
    ${filters.map(f => f.op === "bool" ? `<label class="chk"><input id="f_${f.key}" type="checkbox"> ${esc(lbl(f.label))}</label>`
      : `<label>${esc(lbl(f.label))}<input id="f_${f.key}" type="number" min="0" placeholder="${esc(f.placeholder || "")}"></label>`).join("")}
    </div>${pos ? `<p class="note" style="margin:8px 0 0">${t("posMixHelp")} <span id="posAssume"></span></p>` : ""}</div>` : "";
  setTimeout(() => bindTable(cfg, data.items, slug, view), 0);
  return `<div class="wrap">
  <div class="page-head with-ic">
    <span class="ph-ic">${V.catIcon(slug, 64)}</span>
    <p class="eyebrow">${esc(sec ? t(sec[1]) : t("allCatsTitle"))}</p>
    <h1 style="font-size:clamp(32px,4vw,48px)">${esc(catTitle(cfg))}</h1>
    <p>${esc(loc(cfg, "intro"))}</p>
  </div>
  ${siblings.length > 1 ? `<div class="chips">${siblings.map(k => `<a class="chip ${k === slug ? "on" : ""}" href="#${k}">${V.icon(k, 15)} ${esc(catTitle(cats.config[k]))}</a>`).join("")}</div>` : ""}
  ${segChips}
  ${needs}
  ${cfg.caveat ? `<div class="tip">${V.mascot(48)}<div>${esc(lbl(cfg.caveat))}</div></div>` : ""}
  <div class="hl-grid" id="hl"></div>
  <div class="toolbar">
    <input id="flt" placeholder="${t("filter")}">
    <select id="srt">${cfg.no_score || pos ? "" : `<option value="score">${t("sortBy")}: ${t("thrush")}</option>`}${view.filter(c => c.fmt && c.fmt !== "bool").map(c => `<option value="${c.key}">${t("sortBy")}: ${esc(c.lt ? t(c.lt) : colLabel(c.key))}</option>`).join("")}</select>
    <span class="fresh">${t("rebuilt")} ${ago(data.updated)} <span id="hiddenN"></span></span>
  </div>
  <div class="tbl"><table><thead><tr>${view.map(c => `<th data-k="${c.key}">${esc(c.lt ? t(c.lt) : colLabel(c.key))}</th>`).join("")}${cfg.no_score ? "" : `<th data-k="score">${t("thrush")}</th>`}<th></th></tr></thead><tbody id="tb"></tbody></table></div>
  <div class="tip">${V.mascot(60)}<div><b>${t("tip")}</b><br>${t("tipTxt")}</div></div>
  <p class="note"><b>${t("howTitle")}:</b> ${t("weights")}: ${esc(weights)}. <a class="link" href="#how-we-rank">${t("fHow")} →</a></p>
  ${extra}
  <div style="height:40px"></div></div>`;
}

// the user's own POS month: card fee above any fee-free allowance, other cards at the provider's higher rate, fixed fees, plan fee
function posCosts(rows) {
  const S = Math.max(0, +($("#p_sales")?.value) || 0), tk = Math.max(1, +($("#p_ticket")?.value) || POS_DEFAULT.ticket);
  const mix = Math.min(100, Math.max(0, +($("#p_mix")?.value ?? POS_DEFAULT.mix))) / 100, n = Math.round(S / tk);
  const cons = S * mix, other = S - cons;
  for (const r of rows) {
    if (typeof r.fee_pct !== "number") { r.your_cost = r.first_year = null; continue; }
    const c = Math.max(0, cons - (r.free_allowance || 0)) * r.fee_pct / 100 + other * (r.fee_pct_other ?? r.fee_pct) / 100 + n * (r.fee_fixed || 0) + (r.monthly_fee || 0);
    r.your_cost = Math.round(c * 100) / 100;
    r.first_year = typeof r.reader_price === "number" ? Math.round(r.your_cost * 12 + r.reader_price) : null;  // unknown device price: no first-year figure
  }
  const a = $("#posAssume"); if (a) a.textContent = t("posAssume").replace("{n}", nf(n, 0));
}
const freshTxt = r => r.demo ? `<span class="tag-sample">${t("sampleRow")}</span>` : r.checked ? `${r.stale ? `<span class="tag-stale">${t("lastOk")}</span>` : "✓ " + t("liveChk")} ${ago(r.checked)}${r.source_url ? ` · <a class="src-link" href="${esc(r.source_url)}" rel="noopener" target="_blank">${t("srcLink")}</a>` : ""}` : t("notChecked");
const pickBy = (rows, key, dir) => rows.filter(r => typeof r[key] === "number").sort((a, b) => (a[key] - b[key]) * (dir === "low" ? 1 : -1))[0];

function bindTable(cfg, items, slug, view) {
  view = view || cfg.columns;
  const pos = cfg.calc === "pos", noScore = !!cfg.no_score;
  let key = pos ? "your_cost" : noScore ? ((cfg.highlights || [])[0] || {}).key || (view.find(c => c.fmt && c.fmt !== "bool") || view[2]).key : "score";
  const lowKeys = new Set([...cfg.score.filter(s => s.dir === "low").map(s => s.key), ...(cfg.highlights || []).filter(h => h.dir === "low").map(h => h.key), "your_cost", "first_year", ...(cfg.sort_asc || [])]);
  let dir = key === "score" ? -1 : lowKeys.has(key) ? 1 : -1;
  const keyCol = pos ? "your_cost" : ((cfg.score.find(s => view.some(c => c.key === s.key && c.fmt && c.fmt !== "bool")) || (cfg.highlights || [])[0] || {}).key);
  const seg = cfg.segment, filters = cfg.filters || [];
  const pass = (r, f) => {
    const el = $("#f_" + f.key); if (!el) return true;
    const x = r[f.key];
    if (f.op === "bool") return !el.checked || x !== false;          // unknown stays visible, a known "no" is hidden
    if (el.value === "" || x === null || x === undefined) return true;
    const v = +el.value;
    return f.op === "gte" ? x >= v : f.op === "lte" ? x <= v : f.op === "gte_inv" ? x >= 100 - v : true;
  };
  const draw = () => {
    if (pos) posCosts(items);
    const q = ($("#flt")?.value || "").toLowerCase();
    const sv = $("#seg .on")?.dataset.v;
    const inSeg = items.filter(r => !seg || !sv || String(r[seg.key]) === sv);
    const eligible = inSeg.filter(r => filters.every(f => pass(r, f)));
    const rows = eligible.filter(r => !q || JSON.stringify(r).toLowerCase().includes(q))
      .sort((a, b) => { const x = a[key], y = b[key]; if (x == null) return 1; if (y == null) return -1;
        return (typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y))) * dir; });
    const hidden = inSeg.length - eligible.length;
    $("#hiddenN").textContent = hidden > 0 ? "· " + t("hidden").replace("{n}", hidden) : "";
    // best for this user: lowest own cost for POS, otherwise the Blue score within what fits; insurance has none
    const bestRow = noScore ? null : pos ? pickBy(eligible, "your_cost", "low") : eligible.filter(r => !r.demo).sort((a, b) => (b.score || 0) - (a.score || 0))[0];
    // reasoned highlights instead of one overall winner
    const colOf = k => view.find(c => c.key === k) || cfg.columns.find(c => c.key === k) || {};
    let cards = [];
    if (pos) {
      const fast = pickBy(eligible.filter(r => /instant/i.test(r.payout || "")), "your_cost", "low");
      const noHw = pickBy(eligible.filter(r => r.reader_price === 0), "your_cost", "low");
      cards = [[t("posCheapest"), pickBy(eligible, "your_cost", "low"), "your_cost", "eur"], [t("posYear"), pickBy(eligible, "first_year", "low"), "first_year", "eur0"],
               [t("posFast"), fast, "your_cost", "eur"], [t("posNoHw"), noHw, "your_cost", "eur"]];
    } else cards = (cfg.highlights || []).map(h => [lbl(h.label), pickBy(eligible.filter(r => !r.demo), h.key, h.dir), h.key, colOf(h.key).fmt, h]);  // winner cards only from checked data
    // a highlight can show a derived value, e.g. the deposit (100 - max LTV) instead of the LTV itself
    const hv = (r, k, f, h) => h && h.show === "inv100" && r[k] != null ? fmt(100 - r[k], f) + (h.sub ? ` <small class="muted">${esc(lbl(h.sub).replace("{v}", fmt(r[k], f)))}</small>` : "") : fmt(r[k], f);
    $("#hl").innerHTML = cards.filter(c => c[1]).map(([label, r, k, f, h]) => `<div class="hl">
      <small>${esc(label)}</small><div class="hl-p">${brand(r, 28)}<b>${esc(r.provider)}</b><span class="muted">${esc(r.product || r.type || "")}</span></div>
      <span class="hl-v">${hv(r, k, f, h)}</span>${r.offer_ends ? `<em class="hl-o">${t("posOffer").replace("{d}", ago(r.offer_ends + "T12:00:00Z").split(",")[0])}</em>` : ""}</div>`).join("");
    $("#tb").innerHTML = rows.length ? rows.map(r => `<tr class="${r === bestRow ? "best" : ""}">
      ${view.map((c, j) => j === 0 ? `<td>${provCell(r, freshTxt(r), slug)}</td>` : `<td class="${c.key === keyCol ? "key" : ""}">${fmt(r[c.key], c.fmt)}</td>`).join("")}
      ${noScore ? "" : `<td>${r === bestRow ? `<span class="pick" title="${esc(t("bestFor"))}">${t("bestPick")}</span>` : `<span class="score">${nf(r.score || 0, 1)}<small> /10</small></span>`}</td>`}
      ${ctaCell(r, slug, r === bestRow)}</tr>${r.note ? `<tr class="note-row"><td colspan="99">ⓘ ${esc(r.note)}</td></tr>` : ""}`).join("")
      : `<tr><td colspan="99"><div class="empty">${V.mascot(80)}<span>${hidden > 0 ? t("noneFit") : t("mNo")}</span></div></td></tr>`;
    document.querySelectorAll("th").forEach(th => th.classList.toggle("sorted", th.dataset.k === key));
  };
  $("#flt").oninput = draw;
  document.querySelectorAll("#seg button").forEach(b => b.onclick = () => { document.querySelectorAll("#seg button").forEach(x => x.classList.toggle("on", x === b)); draw(); });
  document.querySelectorAll(".needs input").forEach(i => i.oninput = i.onchange = draw);
  $("#srt").value = key;
  $("#srt").onchange = e => { key = e.target.value; dir = key === "score" ? -1 : (lowKeys.has(key) ? 1 : -1); draw(); };
  document.querySelectorAll("th[data-k]").forEach(th => th.onclick = () => { const k = th.dataset.k; dir = key === k ? -dir : (k === "score" ? -1 : lowKeys.has(k) ? 1 : -1); key = k; draw(); });
  draw(); bindCalcs();
}

/* ---------- check my bill: a POS statement or contract, or a phone/internet bill ----------
   Blue reads the document once (agent /analyze), the user checks every figure, and the comparison is worked out here
   from the site's own tables, so each number can be traced. Nothing is stored. */
const CK = {kind: "pos", fields: {}, unsure: [], notes: ""};
const ckNum = id => { const v = $("#" + id)?.value; return v === "" || v == null ? null : +v; };
function ckFieldsHtml() {
  const f = CK.fields, u = new Set(CK.unsure);
  const inp = (k, label, type = "number", step = "any") => `<label class="${u.has(k) ? "unsure" : ""}">${esc(label)}${u.has(k) ? ` <em>${t("ckUnsure")}</em>` : ""}
    <input id="ck_${k}" type="${type}" step="${step}" value="${esc(f[k] ?? "")}"></label>`;
  if (CK.kind === "pos") return `
    ${inp("provider", t("ckProvider"), "text")}
    ${inp("card_sales", t("posSales"))}${inp("transactions", t("ckTx"))}${inp("consumer_share_pct", t("posMix"))}
    ${inp("current_monthly", t("ckNowMonthly"))}
    ${inp("fee_pct_consumer", t("ckFeeC"))}${inp("fee_pct_other", t("ckFeeO"))}${inp("fee_fixed", t("ckFixed"))}
    ${inp("monthly_fee", colLabel("monthly_fee"))}${inp("terminal_rent", t("ckRent"))}
    ${inp("contract_end", t("ckEnd"), "date")}${inp("early_termination_fee", t("ckEtf"))}`;
  return `
    <label>${t("ckWhat")}<select id="ck_kind2"><option value="mobile">${esc(catTitle(D.categories.config["telco-mobile"]))}</option><option value="broadband" ${/broad|bundle/.test(f.kind || "") ? "selected" : ""}>${esc(catTitle(D.categories.config["telco-broadband"]))}</option></select></label>
    ${inp("provider", t("ckProvider"), "text")}${inp("monthly_price", t("ckPrice"))}
    ${inp("data_gb", t("ckDataNeed"))}${inp("speed_mbps", t("ckSpeedNeed"))}
    ${inp("contract_end", t("ckEnd"), "date")}${inp("early_termination_fee", t("ckEtf"))}`;
}
// what the user pays today, per month: the document's total when it has one, otherwise rebuilt from its rates
function ckCurrentPos(f) {
  if (f.total_fees && f.period_days) return Math.round(f.total_fees * 30.4 / f.period_days * 100) / 100;   // the document's own total, per month
  if (f.card_sales && f.fee_pct_consumer != null) {
    const S = f.card_sales, mix = (f.consumer_share_pct ?? POS_DEFAULT.mix) / 100, n = f.transactions || Math.round(S / POS_DEFAULT.ticket);
    return Math.round((S * mix * f.fee_pct_consumer / 100 + S * (1 - mix) * (f.fee_pct_other ?? f.fee_pct_consumer) / 100 + n * (f.fee_fixed || 0) + (f.monthly_fee || 0) + (f.terminal_rent || 0)) * 100) / 100;
  }
  return null;
}
const posCostFor = (r, S, n, mix) => typeof r.fee_pct !== "number" ? null :
  Math.round((Math.max(0, S * mix - (r.free_allowance || 0)) * r.fee_pct / 100 + S * (1 - mix) * (r.fee_pct_other ?? r.fee_pct) / 100 + n * (r.fee_fixed || 0) + (r.monthly_fee || 0)) * 100) / 100;

async function ckCompare() {
  const g = k => ckNum("ck_" + k);
  const res = $("#ckResult"), eur = v => "€" + nf(v), eur0 = v => "€" + nf(v, 0);
  const endTxt = $("#ck_contract_end")?.value, etf = g("early_termination_fee");
  const locked = endTxt && new Date(endTxt) > new Date();
  let current, options = [], assumptions = [];
  if (CK.kind === "pos") {
    const S = g("card_sales"), mix = (g("consumer_share_pct") ?? POS_DEFAULT.mix) / 100;
    if (!S) { res.innerHTML = `<p class="note">${t("ckNeedSales")}</p>`; return; }
    const n = g("transactions") || Math.round(S / POS_DEFAULT.ticket);
    current = g("current_monthly");
    if (current == null) current = ckCurrentPos({card_sales: S, consumer_share_pct: mix * 100, transactions: n, fee_pct_consumer: g("fee_pct_consumer"), fee_pct_other: g("fee_pct_other"), fee_fixed: g("fee_fixed"), monthly_fee: g("monthly_fee"), terminal_rent: g("terminal_rent")});
    const data = await get("cat-pos");
    options = data.items.map(r => { const m = posCostFor(r, S, n, mix); if (m == null) return null;
      const y1 = typeof r.reader_price === "number" ? m * 12 + r.reader_price : null;
      const pros = [], cons = [];
      if (r.free_allowance) pros.push(t("ckProAllow").replace("{v}", eur0(r.free_allowance)));
      if (!r.monthly_fee) pros.push(t("ckProNoFee")); else cons.push(t("ckConFee").replace("{v}", eur(r.monthly_fee)));
      if (r.tap_to_pay) pros.push(t("ckProTap"));
      if (/instant/i.test(r.payout || "")) pros.push(t("ckProInstant"));
      if (r.reader_price === 0) pros.push(t("posNoHw")); else if (typeof r.reader_price === "number") cons.push(t("ckConDevice").replace("{v}", eur0(r.reader_price))); else cons.push(t("ckConDeviceUnknown"));
      return {r, slug: "pos", monthly: m, year1: y1 ?? m * 12, y1Known: y1 != null, pros, cons};
    }).filter(Boolean);
    assumptions.push(t("ckAssPos").replace("{s}", eur0(S)).replace("{n}", nf(n, 0)).replace("{m}", nf(mix * 100, 0)));
  } else {
    const kind = $("#ck_kind2").value, slug = kind === "broadband" ? "telco-broadband" : "telco-mobile";
    current = g("monthly_price");
    const needData = g("data_gb"), needSpeed = g("speed_mbps");
    const data = await get("cat-" + slug);
    options = data.items.filter(r => typeof r.price === "number")
      .filter(r => kind === "broadband" ? (!needSpeed || (r.speed_mbps ?? 0) >= needSpeed) : (!needData || (r.data_gb ?? 0) >= needData))
      .map(r => { const pros = [], cons = [];
        if (/none|no contract/i.test(r.contract || "")) pros.push(t("ckProNoContract")); else if (r.contract) cons.push(t("ckConContract").replace("{v}", r.contract));
        if (kind !== "broadband" && r.data_gb >= 999) pros.push(t("ckProUnlimited"));
        if (r.eu_roaming_gb) pros.push(t("ckProRoam").replace("{v}", nf(r.eu_roaming_gb, 0)));
        if (kind === "broadband" && r.speed_mbps) pros.push(`${nf(r.speed_mbps, 0)} Mbps`);
        if (r.tv) pros.push(t("ckProTv"));
        return {r, slug, monthly: r.price, year1: r.price * 12, y1Known: true, pros, cons}; });
    assumptions.push(kind === "broadband" ? t("ckAssBb").replace("{v}", needSpeed ? nf(needSpeed, 0) + " Mbps" : "-") : t("ckAssMob").replace("{v}", needData ? (needData >= 999 ? t("unlimited") : nf(needData, 0) + " GB") : "-"));
  }
  if (current == null) { res.innerHTML = `<p class="note">${t("ckNeedNow")}</p>`; return; }
  const switchCost = locked && etf ? etf : 0;
  if (locked) assumptions.push(t("ckAssLocked").replace("{d}", ago(endTxt + "T12:00:00Z").split(",")[0]).replace("{v}", etf ? eur0(etf) : t("ckUnknownFee")));
  assumptions.push(t("ckAssNow").replace("{v}", eur(current)));
  options.sort((a, b) => a.year1 - b.year1);
  const top = options.slice(0, 3);
  res.innerHTML = `<div class="sec-head" style="margin-top:28px"><h2>${t("ckTop")}</h2></div>
    <div class="grid g3">${top.map((o, i) => { const save = current * 12 - o.year1 - switchCost;
      return `<div class="card ck-opt ${i === 0 ? "best" : ""}">
        <div class="hl-p">${brand(o.r, 34)}<div><b>${esc(o.r.provider)}</b><br><span class="muted">${esc(o.r.product || "")}</span></div></div>
        <div class="ck-n"><span>${t("ckMonthly")}</span><b>${eur(o.monthly)}</b></div>
        <div class="ck-n"><span>${t("ckYear1")}</span><b>${eur0(o.year1)}${o.y1Known ? "" : "*"}</b></div>
        <div class="ck-save ${save >= 0 ? "pos" : "neg"}">${save >= 0 ? t("ckSave") : t("ckMore")} ${eur0(Math.abs(save))} ${t("ckPerYear")}</div>
        <ul class="ck-pc">${o.pros.map(p => `<li class="p">✓ ${esc(p)}</li>`).join("")}${o.cons.map(c => `<li class="c">– ${esc(c)}</li>`).join("")}</ul>
        ${o.r.offer_ends ? `<em class="hl-o">${t("posOffer").replace("{d}", ago(o.r.offer_ends + "T12:00:00Z").split(",")[0])}</em>` : ""}
        ${o.r.note ? `<p class="note" style="margin:6px 0 0">ⓘ ${esc(o.r.note)}</p>` : ""}
        <div style="margin-top:10px">${ctaBtn(o.r, o.slug, i === 0)}</div></div>`; }).join("") || `<p>${t("mNo")}</p>`}</div>
    <div class="card ck-ass"><b>${t("ckAssT")}</b><ul>${assumptions.map(a => `<li>${esc(a)}</li>`).join("")}${top.some(o => !o.y1Known) ? `<li>${t("ckAssDevice")}</li>` : ""}<li>${t("ckAssData")}</li></ul></div>`;
  res.scrollIntoView({behavior: "smooth", block: "start"});
}

// photos are shrunk in the browser before upload (smaller, faster, and well inside the size limit)
async function ckFile(file) {
  if (file.type === "application/pdf") {
    if (file.size > 3.3e6) throw new Error(t("ckTooBig"));
    const b = await file.arrayBuffer(); let s = ""; const u = new Uint8Array(b);
    for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000));
    return {type: "application/pdf", data: btoa(s)};
  }
  if (!/^image\//.test(file.type)) throw new Error(t("ckBadType"));
  const img = await createImageBitmap(file), k = Math.min(1, 1800 / Math.max(img.width, img.height));
  const c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
  return {type: "image/jpeg", data: c.toDataURL("image/jpeg", 0.85).split(",")[1]};
}
function ckShowForm() {
  $("#ckForm").hidden = false;
  const f = CK.fields;
  if (CK.kind === "pos") {
    if (f.current_monthly == null) { const c = ckCurrentPos(f); if (c != null) f.current_monthly = c; }
    // a statement can cover a week or a quarter: show monthly volumes
    if (f.period_days && Math.abs(f.period_days - 30.4) > 3 && !f._scaled) {
      const k = 30.4 / f.period_days;
      if (f.card_sales) f.card_sales = Math.round(f.card_sales * k);
      if (f.transactions) f.transactions = Math.round(f.transactions * k);
      f._scaled = true;
    }
  }
  $("#ckFields").innerHTML = ckFieldsHtml();
  $("#ckNotes").textContent = CK.notes || "";
  $("#ckForm").scrollIntoView({behavior: "smooth", block: "start"});
}
function bindCheck() {
  const ok = () => { $("#ckGo").disabled = !($("#ckOk").checked && $("#ckFile").files.length); };
  document.querySelectorAll("#ckKind button").forEach(b => b.onclick = () => { track("ck_kind_" + b.dataset.k); CK.kind = b.dataset.k; document.querySelectorAll("#ckKind button").forEach(x => x.classList.toggle("on", x === b)); $("#ckForm").hidden = true; $("#ckResult").innerHTML = ""; });
  $("#ckFile").onchange = () => { if ($("#ckFile").files.length) track("ck_file"); $("#ckFileName").textContent = $("#ckFile").files[0]?.name || t("ckChoose"); ok(); };
  $("#ckOk").onchange = ok;
  $("#ckManual").onclick = e => { e.preventDefault(); track("ck_manual"); CK.fields = {}; CK.unsure = []; CK.notes = ""; ckShowForm(); };
  $("#ckGo").onclick = async () => {
    const msg = $("#ckMsg"); msg.textContent = t("ckReading"); $("#ckGo").disabled = true; track("ck_send");
    try {
      const file = await ckFile($("#ckFile").files[0]);
      const base = (window.CM_AGENT_URL || "").replace(/\/$/, "");
      const r = await fetch(`${base}/analyze`, {method: "POST", headers: {"content-type": "application/json"}, body: JSON.stringify({kind: CK.kind, lang, consent: true, file})});
      const d = await r.json();
      if (!r.ok) throw new Error(d.error === "file_too_large" ? t("ckTooBig") : d.error === "rate_limited" ? t("ckLimit") : t("ckFail"));
      CK.fields = d.fields || {}; CK.unsure = d.unsure || []; CK.notes = d.notes || "";
      if (/broad|bundle/.test(CK.fields.kind || "") && CK.kind !== "pos") CK.fields.kind = "broadband";
      msg.textContent = Object.keys(CK.fields).length ? t("ckRead") : t("ckNothing"); track(Object.keys(CK.fields).length ? "ck_read_ok" : "ck_read_empty");
      ckShowForm();
    } catch (e) { msg.textContent = e.message || t("ckFail"); track("ck_read_fail"); }
    finally { $("#ckFile").value = ""; $("#ckFileName").textContent = t("ckChoose"); ok(); }   // the file is not kept in the page either
  };
  $("#ckCmp").onclick = () => { track("ck_compare"); ckCompare(); };
}
async function pageCheck() {
  await get("categories");
  setTimeout(bindCheck, 0);
  return `<div class="wrap">
  <div class="page-head with-ic"><span class="ph-ic">${V.mascot(64, "wink")}</span><p class="eyebrow">${t("ckEyebrow")}</p>
    <h1 style="font-size:clamp(32px,4vw,48px)">${t("ckTitle")}</h1><p>${t("ckLead")}</p></div>
  <div class="grid g2 ck-grid">
    <div class="card ck-up">
      <div class="seg" id="ckKind"><button data-k="pos" class="on">${t("ckPos")}</button><button data-k="telco">${t("ckTelco")}</button></div>
      <label class="drop" for="ckFile">${V.icon("pos", 22)}<span id="ckFileName">${t("ckChoose")}</span><small>${t("ckTypes")}</small></label>
      <input type="file" id="ckFile" accept="application/pdf,image/jpeg,image/png,image/webp" hidden>
      <label class="consent"><input type="checkbox" id="ckOk"><span>${t("ckConsent")} <a class="link" href="#privacy">${t("privacy")}</a></span></label>
      <button class="btn blue" id="ckGo" disabled>${t("ckGo")}</button> <span class="note" id="ckMsg"></span>
      <p class="note">${t("ckOr")} <a class="link" href="#" id="ckManual">${t("ckManual")}</a></p>
    </div>
    <div class="card ck-form" id="ckForm" hidden>
      <p class="eyebrow">${t("ckCheckT")}</p><p class="note" style="margin-top:0">${t("ckCheckSub")}</p>
      <div class="needs-grid" id="ckFields"></div><p class="note" id="ckNotes"></p>
      <button class="btn navy" id="ckCmp">${t("ckCompare")}</button>
    </div>
  </div>
  <div id="ckResult"></div>
  <p class="note" style="margin:24px 0 50px">${t("ckDisclaimer")}</p></div>`;
}

/* ---------- privacy notice ---------- */
const pagePrivacy = async () => `<div class="wrap prose"><div class="page-head"><p class="eyebrow">${t("fAbout")}</p><h1 style="font-size:clamp(32px,4vw,48px)">${t("privacy")}</h1></div>
  ${t("privacyHtml")}${t("privacyMh")}<p class="note">${t("privacyUpdated")} 04.12.2026</p><div style="height:50px"></div></div>`;

/* ---------- other pages ---------- */
async function pageCategories() {
  const cats = await get("categories");
  return `<div class="wrap"><div class="page-head"><p class="eyebrow">${t("eyebrow")}</p><h1 style="font-size:clamp(32px,4vw,48px)">${t("allCatsTitle")}</h1></div>
  <div class="grid g4" style="margin:20px 0 50px">${cats.index.map(c => `<a class="card cat2" href="#${c.slug}"><span class="cb">${V.catBanner(c.slug)}</span><span class="cbody"><h3>${esc(catTitle(cats.config[c.slug]))}</h3><p>${c.count} ${t("results")}</p><span class="go">→</span></span></a>`).join("")}
    <a class="card cat2 dark" href="#news"><span class="cb">${V.catBanner("news", true)}</span><span class="cbody"><h3>${t("c").today[0]}</h3><p>${t("c").today[1]}</p><span class="go">→</span></span></a>
    <a class="card cat2" href="#groceries"><span class="cb">${V.catBanner("groceries")}</span><span class="cbody"><h3>${t("c").groceries[0]}</h3><p>${t("c").groceries[1]}</p><span class="go">→</span></span></a></div></div>`;
}
async function pageNews() {
  const [news, arts] = await Promise.all([get("news"), get("articles")]); const items = mixNews(news?.items || [], arts);
  const topics = [...new Set(items.map(n => n.topic))], sources = [...new Set(items.map(n => n.source))];
  setTimeout(() => {
    let tp = "", sr = "";
    const draw = () => { $("#nl").innerHTML = newsList(items.filter(n => (!tp || n.topic === tp) && (!sr || n.source === sr))); };
    document.querySelectorAll("[data-tp]").forEach(b => b.onclick = () => { tp = b.dataset.tp; document.querySelectorAll("[data-tp]").forEach(x => x.classList.toggle("on", x === b)); draw(); });
    document.querySelectorAll("[data-sr]").forEach(b => b.onclick = () => { sr = b.dataset.sr; document.querySelectorAll("[data-sr]").forEach(x => x.classList.toggle("on", x === b)); draw(); });
    draw();
  }, 0);
  return `<div class="wrap"><div class="page-head"><p class="eyebrow">${t("fDaily")}</p><h1 style="font-size:clamp(32px,4vw,48px)">${t(dayPart())}</h1><p>${t("newsAt")} ${maltaTime(news?.updated)}</p></div>
    ${newsTabs("news")}
    <div class="chips"><button class="chip on" data-tp="">${t("all")}</button>${topics.map(x => `<button class="chip" data-tp="${esc(x)}">${esc(x)}</button>`).join("")}</div>
    <div class="chips"><button class="chip on" data-sr="">${t("sources")}: ${t("all")}</button>${sources.map(x => `<button class="chip" data-sr="${esc(x)}">${esc(x)}</button>`).join("")}</div>
    <div class="card" id="nl" style="margin:18px 0 50px"></div></div>`;
}
/* ---------- Blue's picks: archive of CompareMalta.ai articles, laid out like a blog ---------- */
const newsTabs = on => `<div class="news-tabs"><a class="${on === "news" ? "on" : ""}" href="#news">${t("tabNews")}</a><a class="${on === "articles" ? "on" : ""}" href="#articles"><span class="bp-dot">${V.mascot(20, "wink")}</span>${t("blogTitle")}</a></div>`;
const artDate = d => new Date(d).toLocaleDateString(lang === "en" ? "en-GB" : lang, {day: "numeric", month: "long", year: "numeric"});
async function pageMoneyHealth() { return window.CMMoneyHealth ? window.CMMoneyHealth.page(lang, {esc, V}) : ""; }
/* ---------- Blue's videos: embedded in Blue's picks, and shown once before Money Health and Check my bill ---------- */
const VIDEOS = [
  {id: "malta-2027-dream", len: "0:45", href: "#article/malta-2027-dream-happy-new-year", from: "2026-12-31T08:20:00Z",
    t: {en: "Malta 2027 Dream", mt: "Il-Ħolma ta' Malta 2027", it: "Il sogno di Malta 2027"},
    s: {en: "A day in Malta, from a harbour café to Mdina by night. Happy new year from all of us at CompareMalta.ai.", mt: "Ġurnata f'Malta, minn kafè ħdejn il-port sal-Imdina bil-lejl. Sena ġdida mimlija ġid minna lkoll f'CompareMalta.ai.", it: "Una giornata a Malta, da un caffè sul porto a Mdina di notte. Buon anno da tutti noi di CompareMalta.ai."},
    cta: {en: "Watch and read", mt: "Ara u aqra", it: "Guarda e leggi"}},
  {id: "launch", len: "0:45", href: "",
    t: {en: "Meet CompareMalta.ai", mt: "Iltaqa' ma' CompareMalta.ai", it: "Ecco CompareMalta.ai"},
    s: {en: "45 seconds on what Blue can do for you: banks, loans, cards, POS, FX and mobile, side by side.", mt: "45 sekonda fuq x'jista' jagħmel Blue għalik: banek, self, kards, POS, FX u mowbajl, ħdejn xulxin.", it: "45 secondi su cosa può fare Blue per te: banche, prestiti, carte, POS, cambi e mobile, fianco a fianco."}},
  {id: "money-health", len: "0:30", href: "#money-health",
    t: {en: "How healthy is your money?", mt: "Kemm hi b'saħħitha l-flus tiegħek?", it: "Quanto sono in salute i tuoi soldi?"},
    s: {en: "A few quick questions, one clear score from 1 to 100, and three next moves from Blue.", mt: "Ftit mistoqsijiet, punteġġ wieħed ċar minn 1 sa 100, u tliet passi li jmiss minn Blue.", it: "Poche domande, un punteggio chiaro da 1 a 100 e tre prossime mosse da Blue."},
    cta: {en: "Check my Money Health", mt: "Iċċekkja s-Saħħa Finanzjarja", it: "Controlla la mia Money Health"}},
  {id: "check-my-bill", len: "0:30", href: "#check",
    t: {en: "Upload your bill. Blue does the rest.", mt: "Tella' l-kont. Blue jagħmel il-bqija.", it: "Carica la bolletta. Al resto pensa Blue."},
    s: {en: "Mobile, internet or POS: Blue reads every line, tells you what to fix and finds better fits.", mt: "Mowbajl, internet jew POS: Blue jaqra kull linja, jgħidlek x'għandek tirranġa u jsib għażliet aħjar.", it: "Mobile, internet o POS: Blue legge ogni riga, ti dice cosa sistemare e trova offerte migliori."},
    cta: {en: "Check my bill", mt: "Iċċekkja l-kont", it: "Controlla la bolletta"}},
];
const VT = {en: {badge: "Blue's video", skip: "Skip", go: "Continue"}, mt: {badge: "Vidjo ta' Blue", skip: "Aqbeż", go: "Kompli"}, it: {badge: "Video di Blue", skip: "Salta", go: "Continua"}};
const vt = k => (VT[lang] || VT.en)[k];
const vidCard = v => `<div class="vid-card"><div class="vid-wrap"><video controls playsinline preload="none" poster="media/video/${v.id}.jpg" src="media/video/${v.id}.mp4" aria-label="${esc(tx(v.t))}"></video></div>
  <div class="bc-body"><p class="eyebrow"><span class="art-tag">${vt("badge")}</span> · ${v.len}</p><h3>${esc(tx(v.t))}</h3><p>${esc(tx(v.s))}</p>${v.href ? `<a class="bp-cta" href="${v.href}">${esc(tx(v.cta))} →</a>` : ""}</div></div>`;
// first visit to a feature: play its film once, then carry on (remembered per browser)
function introOnce(id) {
  let seen = false; try { seen = localStorage.getItem("cm_intro_" + id) === "1"; localStorage.setItem("cm_intro_" + id, "1"); } catch (e) { return; }
  if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const v = VIDEOS.find(x => x.id === id); if (!v) return;
  const o = document.createElement("div"); o.className = "vid-intro"; o.setAttribute("role", "dialog"); o.setAttribute("aria-label", tx(v.t));
  o.innerHTML = `<div class="vi-box"><video playsinline poster="media/video/${id}.jpg" src="media/video/${id}.mp4"></video>
    <div class="vi-bar"><span class="vi-t">${V.mascot(26, "wink")} ${esc(tx(v.t))}</span><button class="btn blue sm vi-go">${vt("go")} →</button></div></div>`;
  document.body.appendChild(o);
  const vid = o.querySelector("video"), close = () => { vid.pause(); o.remove(); document.removeEventListener("keydown", esc_); };
  const esc_ = e => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", esc_);
  o.querySelector(".vi-go").onclick = close; o.onclick = e => { if (e.target === o) close(); };
  vid.onended = close;
  vid.play().catch(() => { vid.muted = true; vid.controls = true; vid.play().catch(() => {}); });
}
async function pageBlog() {
  const arts = await get("articles"); const all = artItems(arts);
  const topics = [...new Set(all.map(a => a.topic))];
  const card = a => `<a class="blog-card" href="${esc(a.url)}"><div class="bc-img">${a.image ? `<img src="${esc(a.image)}" alt="" loading="lazy">` : V.newsThumb(a.topic)}</div>
    <div class="bc-body"><p class="eyebrow">${esc(a.topic)} · ${artDate(a.published)}${a.author ? " · " + esc(a.author) : ""}</p><h3>${esc(a.title)}</h3><p>${esc(a.summary)}</p><span class="bp-cta">${t("readArt")} →</span>${sponChip(a.sponsor)}</div></a>`;
  setTimeout(() => {
    let tp = "";
    const vids = VIDEOS.filter(v => !v.from || Date.now() >= Date.parse(v.from)).sort(() => Math.random() - .5); // a different order on every visit, always near the top
    const draw = () => {
      const list = all.filter(a => !tp || a.topic === tp);
      const [lead, ...rest] = list;
      const months = {}; rest.forEach(a => { const k = new Date(a.published).toLocaleDateString(lang === "en" ? "en-GB" : lang, {month: "long", year: "numeric"}); (months[k] = months[k] || []).push(a); });
      $("#blog").innerHTML = !lead ? `<div class="empty">${V.mascot(56)}<span>${t("mNo")}</span></div>` : `
        <a class="blog-lead" href="${esc(lead.url)}"><div class="bl-img">${lead.image ? `<img src="${esc(lead.image)}" alt="">` : V.newsThumb(lead.topic)}</div>
          <div class="bl-body"><div class="bp-head"><span class="bp-av">${V.mascot(30, "wink")}</span><span><b>${t("blogLatest")}</b><small>${esc(lead.topic)} · ${artDate(lead.published)}${lead.author ? " · " + esc(lead.author) : ""}</small></span></div>
          <h2>${esc(lead.title)}</h2><p>${esc(lead.summary)}</p><span class="bp-cta">${t("readArt")} →</span>${sponChip(lead.sponsor)}</div></a>
        ${Object.entries(months).map(([m, list], i) => { const cells = list.map(card);
          if (i === 0 && !tp) vids.forEach(v => cells.splice(Math.floor(Math.random() * Math.min(cells.length + 1, 4)), 0, vidCard(v)));
          return `<h3 class="blog-month">${esc(m)}</h3><div class="blog-grid">${cells.join("")}</div>`; }).join("")}
        ${!rest.length && !tp ? `<div class="blog-grid vid-top">${vids.map(vidCard).join("")}</div>` : ""}`;
    };
    document.querySelectorAll("[data-bt]").forEach(b => b.onclick = () => { tp = b.dataset.bt; document.querySelectorAll("[data-bt]").forEach(x => x.classList.toggle("on", x === b)); draw(); });
    draw();
  }, 0);
  return `<div class="wrap"><div class="page-head"><p class="eyebrow">${t("c").today[0]}</p>
    <h1 style="font-size:clamp(32px,4vw,48px)">${t("blogTitle")}</h1><p>${t("blogLead")}</p></div>
    ${newsTabs("articles")}
    <div class="chips"><button class="chip on" data-bt="">${t("all")} (${all.length})</button>${topics.map(x => `<button class="chip" data-bt="${esc(x)}">${esc(x)} (${all.filter(a => a.topic === x).length})</button>`).join("")}</div>
    <div id="blog" style="margin:18px 0 50px"></div></div>`;
}
async function pageArticle(slug) {
  const a = await get("articles/" + slug);
  if (!a) return `<div class="wrap"><div class="page-head"><h1>${t("artNotFound")}</h1><p><a class="link" href="#news">${t("artBack")} →</a></p></div></div>`;
  const credit = c => c && c.parts ? `<div class="art-credit">${t("artPhotos")}: CompareMalta.ai · ${c.parts.map(p => `<a href="${esc(p.url)}" target="_blank" rel="noopener nofollow">${esc(p.author)}</a>, ${esc(p.license)}`).join(" · ")} (Wikimedia Commons)</div>` : c && c.own ? `<div class="art-credit">${t("artPhotos")}: CompareMalta.ai</div>` : c && c.site ? `<div class="art-credit">${t("artPhotos")}: <a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.site)}</a></div>` : c ? `<div class="art-credit">${t("artPhotos")}: <a href="${esc(c.url || "#")}" target="_blank" rel="noopener nofollow">${esc(c.author)}</a>, ${esc(c.license)}, Wikimedia Commons</div>` : "";
  const named = (n, u) => u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>` : esc(n);
  const maps = it => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(`${it.name}, ${it.locality || ""}, Malta`);
  let rank = 0;
  const mxHtml = mx => { if (!mx) return ""; const cols = mx.columns, avg = sc => cols.reduce((s, c) => s + sc[c.key], 0) / cols.length;
    const rows = [...mx.rows, ...(mx.benchmark ? [{...mx.benchmark, bench: true}] : [])];
    return `<div class="tbl art-mx-wrap"><table class="art-mx"><thead><tr><th></th>${cols.map(c => `<th title="${esc(tx(c.help))}">${esc(tx(c.label))}</th>`).join("")}<th>Overall</th></tr></thead><tbody>
      ${rows.map(r => `<tr class="${r.bench ? "bench" : ""}"><td><b>${named(tx(r.name), r.url)}</b>${r.sub ? `<small>${esc(r.sub)}</small>` : ""}</td>${cols.map(c => `<td class="sc s${r.scores[c.key]}"><span>${r.scores[c.key]}</span><i style="width:${r.scores[c.key] / (mx.max || 5) * 100}%"></i></td>`).join("")}<td class="sc tot">${avg(r.scores).toFixed(1)}</td></tr>`).join("")}
      </tbody></table></div><p class="note">${cols.map(c => `<b>${esc(tx(c.label))}</b>: ${esc(tx(c.help))}`).join(" · ")}</p>`; };
  const tbHtml = tb => !tb ? "" : `<div class="tbl art-mx-wrap"><table class="art-mx art-pt"><thead><tr><th></th>${tb.columns.map(c => `<th>${esc(tx(c.label))}${c.sub ? `<small>${esc(tx(c.sub))}</small>` : ""}</th>`).join("")}${tb.total ? `<th>${esc(tx(tb.total))}</th>` : ""}</tr></thead><tbody>
      ${tb.rows.map(r => `<tr><td><b>${named(tx(r.name), r.url)}</b></td>${r.cells.map((c, i) => { const v = typeof c === "object" && c && !c.en ? c : {p: c}; return `<td class="${(r.best || []).includes(i) ? "best" : ""}">${v.p == null ? "<span class=muted>n/a</span>" : esc(tx(v.p))}${v.n ? `<small>${esc(tx(v.n))}</small>` : ""}</td>`; }).join("")}${tb.total ? `<td class="tot${r.cheapest ? " best" : ""}">${r.sum == null ? "<span class=muted>n/a</span>" : "€" + r.sum.toFixed(2)}</td>` : ""}</tr>`).join("")}
      </tbody></table></div>${tb.note ? `<p class="note">${esc(tx(tb.note))}</p>` : ""}`;
  const secs = (a.sections || []).map(sec => `<section class="art-sec"><h2>${esc(tx(sec.heading))}</h2>${sec.intro ? `<p class="art-p">${esc(tx(sec.intro))}</p>` : ""}${(sec.links || []).length ? `<div class="art-acts">${sec.links.map(x => x.href ? `<a class="btn blue sm" href="${esc(x.href)}">${esc(tx(x.label))} →</a>` : `<a class="btn outline sm" href="${esc(x.url)}" target="_blank" rel="noopener">${esc(tx(x.label))} ↗</a>`).join("")}</div>` : ""}${sec.figure ? `<figure class="art-fig"><img src="${esc(sec.figure.src)}" alt="${esc(tx(sec.figure.alt || ""))}" loading="lazy">${sec.figure.caption ? `<figcaption class="note">${esc(tx(sec.figure.caption))}</figcaption>` : ""}</figure>` : ""}${sec.video ? `<figure class="art-video"><video src="${esc(sec.video.src)}" poster="${esc(sec.video.poster || "")}" controls playsinline preload="none"></video>${sec.video.caption ? `<figcaption class="note">${esc(tx(sec.video.caption))}</figcaption>` : ""}</figure>` : ""}${tbHtml(sec.table)}${sec.calc === "loan" ? `<div class="art-calc">${loanCalcHtml(sec.calc_defaults || {})}</div>${(setTimeout(bindCalcs, 0), "")}` : ""}${sec.calc === "mort" ? `<div class="art-calc">${mortCalcHtml(sec.calc_defaults || {})}</div>${(setTimeout(bindCalcs, 0), "")}` : ""}${["wise", "wamo", "bps"].includes(sec.calc) ? `<div class="art-calc">${artFxHtml(sec.calc, sec.calc_defaults || {})}</div>` : ""}${mxHtml(sec.matrix)}
    ${(sec.items || []).map(it => ({...it, name: tx(it.name), locality: tx(it.locality), price: tx(it.price), image_alt: tx(it.image_alt)})).map(it => it.promo ? `<aside class="art-item art-promo${it.video ? "" : " art-tip"}${it.rainbow ? " art-rb" : ""}${it.gold ? " art-gold" : ""}">${it.video ? `<div class="ph art-vid" data-yt="${esc(it.video)}"><button class="ad-vid" type="button" aria-label="Video: ${esc(it.name)}"><img src="https://i.ytimg.com/vi/${esc(it.video)}/hqdefault.jpg" alt="" loading="lazy" referrerpolicy="no-referrer"><span class="ad-play">▶</span></button></div>` : `<div class="ph"><a href="${esc((it.actions || [])[0]?.url || it.url)}" target="_blank" rel="noopener sponsored" data-tr="art_ad_click"><img src="${esc(it.image || "")}" alt="${esc(it.image_alt || it.name)}" loading="lazy"></a></div>`}
      <div><p class="eyebrow">${esc(tx(it.badge))}</p><h3>${named(it.name, it.url)}</h3><p class="art-p" style="margin:0 0 8px">${esc(tx(it.text))}</p>${(it.points || []).length ? `<ul class="art-pts">${it.points.map(x => `<li>${esc(tx(x))}</li>`).join("")}</ul>` : ""}${it.fine ? `<p class="note" style="margin:0 0 8px">${esc(tx(it.fine))}</p>` : ""}${(it.actions || []).length ? `<div class="art-acts">${it.actions.map(x => `<a class="btn blue sm" href="${esc(x.url)}" target="_blank" rel="noopener sponsored">${esc(tx(x.label))} ↗</a>`).join("")}</div>` : ""}</div></aside>` : (() => { rank++; return `<article class="art-item${it.no_photo && !it.video ? " nophoto" : ""}">${it.video ? `<div class="ph art-vid" data-yt="${esc(it.video)}"><button class="ad-vid" type="button" aria-label="Trailer: ${esc(it.name)}"><img src="https://i.ytimg.com/vi/${esc(it.video)}/hqdefault.jpg" alt="" loading="lazy" referrerpolicy="no-referrer"><span class="ad-play">▶</span></button><span class="rk">${rank}</span></div>` : it.no_photo ? "" : `<div class="ph">${it.image ? `<img src="${esc(it.image)}" alt="${esc(it.image_alt || it.name)}" loading="lazy">` : V.foodCover(it.name, tx(it.cuisine))}<span class="rk">${rank}</span></div>`}
      <div><h3>${named(it.name, it.url)}</h3><div class="meta"><span class="art-badge ${esc(it.badge_kind || "")}">${esc(tx(it.badge))}</span>${[it.locality, tx(it.cuisine), it.price].filter(Boolean).map(esc).join(" · ")}</div>
      <p class="art-p" style="margin:0 0 8px">${esc(tx(it.text))}</p>${(it.points || []).length ? `<ul class="art-pts">${it.points.map(x => `<li>${esc(tx(x))}</li>`).join("")}</ul>` : ""}
      ${(it.actions || []).length ? `<div class="art-acts">${it.actions.map(x => `<a class="btn blue sm" href="${esc(x.url)}" target="_blank" rel="noopener">${esc(tx(x.label))} ↗</a>`).join("")}</div>` : ""}
      <div class="art-links">${it.url ? `<a class="link" href="${esc(it.url)}" target="_blank" rel="noopener">${t("artVisit")} ↗</a>` : ""}${it.no_map ? "" : `<a class="link" href="${maps(it)}" target="_blank" rel="noopener">${t("artMap")} ↗</a>`}</div>
      ${credit(it.credit)}</div></article>`; })()).join("")}</section>`).join("");
  const intro = tx(a.intro).split("\n").filter(p => p.trim()).map(p => `<p class="art-p">${esc(p)}</p>`).join("");
  return `<div class="wrap art-wrap"><div class="page-head"><p class="eyebrow"><a href="#articles">${esc(tx(a.kicker) || t("c").today[0])}</a> · ${new Date(a.date).toLocaleDateString(lang === "en" ? "en-GB" : lang, {day: "numeric", month: "long", year: "numeric"})}</p>
    <h1 style="font-size:clamp(30px,4vw,46px)">${esc(tx(a.title))}</h1><p class="art-lead">${esc(tx(a.summary))}</p><p class="note">${esc(t("artBy").replace("{a}", a.author || "CompareMalta.ai"))}</p>${a.sponsor ? `<a class="art-spon${a.sponsor.logo ? " has-logo" : ""}${a.sponsor.gold ? " gold" : ""}" href="${esc(a.sponsor.url)}" target="_blank" rel="noopener sponsored"><span>${esc(tx(a.sponsor.label))}</span>${a.sponsor.logo ? `<img src="${esc(a.sponsor.logo)}" alt="${esc(a.sponsor.name)}">` : `<b>${esc(a.sponsor.name)}</b>`}</a>` : ""}</div>
    ${a.hero_video ? `<div class="art-hero vid"><video src="${esc(a.hero_video)}" poster="${esc(a.hero_image || "")}" controls playsinline preload="metadata"></video></div>` : a.hero_image ? `<div class="art-hero"><img src="${esc(a.hero_image)}" alt="${esc(tx(a.title))}"></div>${credit(a.hero_credit)}` : ""}
    ${intro}${secs}${a.outro ? `<p class="art-p" style="margin-top:26px">${esc(tx(a.outro))}</p>` : ""}${(a.outro_links || []).length ? `<div class="art-acts">${a.outro_links.map(x => `<a class="btn blue sm" href="${esc(x.href || x.url)}">${esc(tx(x.label))} →</a>`).join("")}</div>` : ""}
    ${a.sponsor && a.sponsor.card !== false ? `<aside class="art-spon-card"><p class="eyebrow">${esc(tx(a.sponsor.label))} ${esc(a.sponsor.name)}</p><p class="art-p">${esc(tx(a.sponsor.text))}</p><a class="btn blue sm" href="${esc(a.sponsor.url)}" target="_blank" rel="noopener sponsored">${esc(tx(a.sponsor.cta))} ↗</a></aside>` : ""}
    <a class="card ck-band art-ck" href="#check" data-tr="art_ck_click"><span>${V.mascot(54, "wink")}</span><span><b>${t("ckTitle")}</b><br><span class="muted">${t("ckLead")}</span></span><span class="btn blue sm ring">${t("ckNav")} →</span></a>
    ${(a.sources || []).length ? `<p class="note" style="margin-top:18px"><b>${t("artSources")}:</b> ${a.sources.map(x => `<a href="${esc(x.url)}" target="_blank" rel="noopener nofollow">${esc(x.name)}</a>`).join(" · ")}</p>` : ""}
    <p style="margin:26px 0 50px"><a class="link" href="#articles">← ${t("artBack")}</a></p></div>`;
}
async function pageMarkets() {
  const [mk, fx] = await Promise.all([get("markets"), get("fx")]);
  return `<div class="wrap"><div class="page-head"><p class="eyebrow">${t("fDaily")}</p><h1 style="font-size:clamp(32px,4vw,48px)">${t("c").markets[0]}</h1><p>${t("updated")} ${ago(mk?.updated)}${mk?.mse_index ? ` · ${esc(mk.mse_index.name)} <b>${nf(mk.mse_index.value)}</b>` : ""}${fx?.policy ? ` · ${t("ecb")} <b>${nf(fx.policy.rate)}%</b>` : ""}</p></div>
  <div class="grid g2">
    <div class="card mk-list"><h2 style="font-size:24px">${t("mse")}</h2>${(mk?.mse || []).map(mkRow).join("")}</div>
    <div class="card mk-list"><h2 style="font-size:24px">${t("global")}</h2>${(mk?.global || []).map(mkRow).join("")}<h2 style="font-size:24px;margin-top:20px">${t("crypto")}</h2>${(mk?.crypto || []).map(mkRow).join("")}</div>
  </div>
  <div class="grid g2 section">
    <div class="card mk-list"><h2 style="font-size:24px">${t("fx")}</h2><p class="note">${esc(fx?.source || "")} · ${esc(fx?.date || "")}</p>
      ${(fx?.rates || []).map(r => `<div class="mk-row"><span class="n"><b>EUR/${r.ccy}</b></span>${spark(r.spark)}<span style="text-align:right">${nf(r.rate, 4)}<br>${chg(r.change_pct)}</span></div>`).join("")}</div>
    <div>${fxCalcHtml(fx)}<div style="height:14px"></div>${loanCalcHtml()}</div>
  </div></div>`;
}
async function pageDining() {
  const [dining, data] = await Promise.all([get("dining"), get("cat-restaurants")]);
  const items = [...(data?.items || [])].sort((a, b) => (isNewEat(b) - isNewEat(a)) || String(b.added || "").localeCompare(String(a.added || "")));
  const areas = [...new Set(items.map(r => r.area))].sort(), cuis = [...new Set(items.map(r => r.cuisine))].sort();
  setTimeout(() => {
    const draw = () => { const a = $("#fa").value, c = $("#fc").value, p = +$("#fp").value;
      $("#dl").innerHTML = items.filter(r => (!a || r.area === a) && (!c || r.cuisine === c) && (!p || r.price_level <= p)).map(dishCard).join("") || `<div class="empty">${V.mascot(56)}<span>${t("mNo")}</span></div>`; };
    ["#fa", "#fc", "#fp"].forEach(s => $(s).onchange = draw); draw();
  }, 0);
  return `<div class="wrap"><div class="page-head"><p class="eyebrow">${t("nEat")}</p><h1 style="font-size:clamp(32px,4vw,48px)">${t("c").eat[0]}</h1><p>${t("diningLead")}</p></div>
  <h2 style="font-size:24px">${t("todayDining")}</h2><div class="grid g3">${(dining?.picks || []).map(dishCard).join("")}</div>
  <div class="toolbar section" style="padding-bottom:0">
    <select id="fa"><option value="">${t("area")}: ${t("all")}</option>${areas.map(x => `<option>${esc(x)}</option>`).join("")}</select>
    <select id="fc"><option value="">${t("cuisine")}: ${t("all")}</option>${cuis.map(x => `<option>${esc(x)}</option>`).join("")}</select>
    <select id="fp"><option value="0">${t("priceL")}: ${t("all")}</option><option value="1">€</option><option value="2">≤ €€</option><option value="3">≤ €€€</option></select>
  </div><div class="grid g3" id="dl" style="margin-bottom:50px"></div></div>`;
}
async function pageCalcs() { const fx = await get("fx"); setTimeout(bindCalcs, 0);
  return `<div class="wrap"><div class="page-head"><h1 style="font-size:clamp(32px,4vw,48px)">${t("calc")}</h1></div><div class="grid g3" style="margin-bottom:50px">${loanCalcHtml()}${mortCalcHtml()}${fxCalcHtml(fx)}</div></div>`; }
async function pageHow() {
  const cats = await get("categories");
  return `<div class="wrap"><div class="page-head"><p class="eyebrow">${t("fAbout")}</p><h1 style="font-size:clamp(32px,4vw,48px)">${t("howTitle")}</h1><p>${t("howTxt")}</p></div>
  <div class="tbl" style="margin:20px 0 50px"><table><thead><tr><th>${t("allCatsTitle")}</th><th>${t("weights")}</th></tr></thead><tbody>
  ${Object.entries(cats.config).map(([k, c]) => `<tr><td><b>${esc(catTitle(c))}</b></td><td>${c.score.length ? c.score.map(s => `${esc(colLabel(s.key))} ${Math.round(s.w * 100)}% <span class="muted">(${t(s.dir)})</span>`).join(" · ") : `<span class="muted">${t("noScore")}</span>`}</td></tr>`).join("")}
  </tbody></table></div></div>`;
}
const pageContact = async () => `<div class="wrap"><div class="page-head"><p class="eyebrow">${t("fAbout")}</p><h1 style="font-size:clamp(32px,4vw,48px)">${t("fContact")}</h1><div class="tip">${V.mascot(60)}<div>${t("contactTxt")}<br><a class="link" href="mailto:${esc(window.CM_CONTACT_EMAIL || "")}">${esc(window.CM_CONTACT_EMAIL || "")}</a></div></div></div><div style="height:60px"></div></div>`;


async function pagePartners() {
  setTimeout(bindPartners, 0);
  const types = t("pTypes");
  return `<div class="wrap"><div class="partners">
    <div class="p-left">
      <p class="eyebrow">${t("pEyebrow")}</p>
      <h1 style="font-size:clamp(32px,4vw,46px)">${t("pTitle")}</h1>
      <p class="lead2">${t("pLead")}</p>
      <ul class="p-why">${t("pWhy").map(w => `<li>${V.icon("insurance", 18)}<span>${esc(w)}</span></li>`).join("")}</ul>
      <div class="p-bird">${V.mascot(120, "wink")}</div>
    </div>
    <form class="card p-form" id="pForm" novalidate>
      <div class="grid g2"><label>${t("pName")}<input name="name" required maxlength="100" autocomplete="name"></label>
        <label>${t("pCompany")}<input name="company" required maxlength="120" autocomplete="organization"></label></div>
      <label>${t("pEmail")}<input name="email" type="email" required maxlength="160" autocomplete="email"></label>
      <label>${t("pType")}<select name="topic">${types.map((x, i) => `<option value="${i}">${esc(x)}</option>`).join("")}</select></label>
      <label>${t("pMsg")}<textarea name="message" rows="5" maxlength="3000" required></textarea></label>
      <input name="website" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true">
      <label class="chk"><input type="checkbox" name="consent" required><span>${t("pConsent")}</span></label>
      <button class="btn cta" type="submit">${t("pSend")} <span class="arr">→</span></button>
      <p class="p-status" id="pStatus" role="status"></p>
    </form>
  </div></div><div style="height:50px"></div>`;
}
function bindPartners() {
  const f = $("#pForm"); if (!f) return;
  f.onsubmit = async e => {
    e.preventDefault();
    if (!f.reportValidity()) return;
    const d = Object.fromEntries(new FormData(f).entries());
    if (d.website) return;  // honeypot
    const st = $("#pStatus"), btn = f.querySelector("button"); btn.disabled = true; st.className = "p-status";
    const body = {name: d.name, company: d.company, email: d.email, topic: T.en.pTypes[+d.topic] || "Other", message: d.message, lang, page: location.href};
    let ok = false;
    try {
      const base = (window.CM_AGENT_URL || "").replace(/\/$/, "");
      const url = window.CM_CONTACT_ENDPOINT || (base ? `${base}/contact` : "");
      if (url) { const r = await fetch(url, {method: "POST", headers: {"content-type": "application/json", accept: "application/json"}, body: JSON.stringify(body)}); ok = r.ok; }
    } catch (err) { ok = false; }
    btn.disabled = false;
    if (ok) { f.reset(); st.textContent = t("pOk"); st.classList.add("ok"); }
    else if (window.CM_CONTACT_EMAIL) {
      // no form delivery right now: hand the message to the visitor's email app, prefilled, so nothing is lost
      const subj = `CompareMalta.ai: ${body.topic} (${body.company})`;
      const txt = `${body.message}\n\n${body.name}\n${body.company}\n${body.email}`;
      const href = `mailto:${window.CM_CONTACT_EMAIL}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(txt)}`;
      st.innerHTML = `${esc(t("pMail"))} <a class="link" href="${esc(href)}">${esc(window.CM_CONTACT_EMAIL)}</a>`; st.classList.add("ok");
      location.href = href;
    } else { st.textContent = t("pErr"); st.classList.add("err"); }
  };
}
const partnerBand = () => `<section class="section"><div class="wrap"><div class="p-band">
  <div class="pb-bird">${V.mascot(96, "wink")}</div>
  <div class="pb-txt"><p class="eyebrow" style="color:var(--peach)">${t("pEyebrow")}</p><h2>${t("pBand")}</h2><p>${t("pBandSub")}</p></div>
  <a class="btn cta lg" href="#partners">${t("pCta")} <span class="arr">→</span></a></div></div></section>`;


/* ---------- weekly newsletter ---------- */
const nlForm = (source) => `<form class="nl-form" data-src="${source}" novalidate>
  <div class="nl-row"><input type="email" name="email" placeholder="${t("nlPh")}" autocomplete="email" required maxlength="190"><button class="btn cta" type="submit">${t("nlBtn")} <span class="arr">→</span></button></div>
  <input name="website" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true">
  <label class="nl-chk"><input type="checkbox" name="consent" required><span>${t("nlConsent")}</span></label>
  <p class="nl-status" role="status"></p></form>`;
const nlBand = () => `<section class="section" style="padding-bottom:0"><div class="wrap"><div class="nl-band">
  <div class="nl-bird">${V.mascot(110)}</div>
  <div class="nl-txt"><p class="eyebrow">${t("nlEyebrow")}</p><h2>${t("nlTitle")}</h2><p>${t("nlSub")}</p></div>
  <div class="nl-side">${nlForm("home")}</div></div></div></section>`;
function bindNewsletter() {
  document.querySelectorAll(".nl-form").forEach(f => f.onsubmit = async e => {
    e.preventDefault();
    const st = f.querySelector(".nl-status"), btn = f.querySelector("button"), d = Object.fromEntries(new FormData(f).entries());
    st.className = "nl-status";
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(d.email || "") || !d.consent) { st.textContent = t("nlBad"); st.classList.add("err"); return; }
    btn.disabled = true; let res = null;
    try {
      const base = (window.CM_AGENT_URL || "").replace(/\/$/, "");
      const r = await fetch(window.CM_NEWSLETTER_ENDPOINT || `${base}/subscribe`, {method: "POST", headers: {"content-type": "application/json"},
        body: JSON.stringify({email: d.email, consent: true, lang, source: f.dataset.src, website: d.website || ""})});
      if (r.ok) res = await r.json();
    } catch (err) { res = null; }
    btn.disabled = false;
    if (res?.ok) { f.reset(); st.textContent = res.double_opt_in ? t("nlOk") : t("nlOkDirect"); st.classList.add("ok"); }
    else { st.textContent = t("nlErr"); st.classList.add("err"); }
  });
}
async function pageNewsletter() {
  const nl = await get("newsletter");
  const src = nl?.issues?.[lang] || nl?.issues?.en;
  return `<div class="wrap"><div class="nl-page">
    <div><p class="eyebrow">${t("nlEyebrow")}</p><h1 style="font-size:clamp(32px,4vw,46px)">${t("nlTitle")}</h1><p class="lead2">${t("nlSub")}</p>
      ${/[?&]subscribed=1/.test(location.search) ? `<div class="nl-confirmed" role="status">✓ ${esc(t("nlConfirmed"))}</div>` : ""}
      <div class="card" style="padding:20px">${nlForm("newsletter-page")}</div><div style="margin-top:22px">${V.mascot(120, "wink")}</div></div>
    <div><p class="eyebrow">${t("nlLatest")}${nl?.week ? " · " + esc(nl.week) : ""}</p>${src ? `<iframe class="nl-preview" src="${esc(src)}" title="${t("nlLatest")}" loading="lazy"></iframe>` : ""}</div>
  </div></div><div style="height:50px"></div>`;
}

/* ---------- calculators ---------- */
const field = (id, label, val, attrs = "") => `<label for="${id}">${label}</label><input id="${id}" type="number" value="${val}" ${attrs}>`;
const loanCalcHtml = (d = {}) => `<div class="card calc" data-calc="loan"><h3>${V.icon("personal-loans", 18)} ${t("loanCalc")}</h3>
  ${field("l_amt", t("amount"), d.amount ?? 15000, 'min="500" step="500"')}${field("l_rate", t("rate"), d.rate ?? 6.5, 'step="0.05"')}${field("l_yrs", t("years"), d.years ?? 5, 'min="1" max="15"')}${field("l_fee", t("fee"), d.fee ?? 50)}<div class="out" id="l_out"></div></div>`;
const mortCalcHtml = (d = {}) => `<div class="card calc" data-calc="mort"><h3>${V.icon("mortgages", 18)} ${t("mortCalc")}</h3>
  ${field("m_price", t("price"), d.price ?? 300000, 'step="5000"')}${field("m_dep", t("deposit"), d.deposit ?? 30000, 'step="1000"')}${field("m_rate", t("rate"), d.rate ?? 3.5, 'step="0.05"')}${field("m_yrs", t("years"), d.years ?? 30, 'min="5" max="40"')}<div class="out" id="m_out"></div></div>`;
const fxCalcHtml = fx => { const opts = ["EUR", ...(fx?.rates || []).map(r => r.ccy)].map(c => `<option>${c}</option>`).join(""); setTimeout(bindCalcs, 0);
  return `<div class="card calc" data-calc="fx"><h3>${V.icon("money-transfer", 18)} ${t("fxCalc")}</h3>${field("f_amt", t("amt"), 1000)}
  <div class="grid g2"><div><label>${t("from")}</label><select id="f_from">${opts}</select></div><div><label>${t("to")}</label><select id="f_to">${opts.replace("<option>GBP", "<option selected>GBP")}</select></div></div>
  <div class="out" id="f_out"></div><p class="note">ECB · ${esc(fx?.date || "")}</p></div>`; };
function pmt(P, ratePct, years) { const r = ratePct / 100 / 12, n = years * 12; return r ? P * r / (1 - Math.pow(1 + r, -n)) : P / n; }
function aprc(P, fee, m, n) { let lo = 0, hi = .05; for (let k = 0; k < 60; k++) { const mid = (lo + hi) / 2; let pv = 0; for (let j = 1; j <= n; j++) pv += m / Math.pow(1 + mid, j); pv > P - fee ? lo = mid : hi = mid; } return (Math.pow(1 + lo, 12) - 1) * 100; }
const v = id => parseFloat(document.getElementById(id)?.value) || 0;
const kv = (k, val, big) => big ? `<div class="muted" style="font-size:12.5px">${k}</div><div class="big">${val}</div>` : `<div class="kv"><span>${k}</span><b>${val}</b></div>`;
// input checks: a calculator shows a clear message instead of a misleading result (e.g. €0 a month)
const CW = {
  en: {pos: "Enter an amount above zero.", dep: "The deposit can't be larger than the property price.", depAll: "Your deposit covers the whole price, so there is no loan to repay.", rate: "Enter an interest rate between 0% and 25%.", yrs: "Enter a term between 1 and 40 years.", fee: "The fee can't be negative.", ccy: "Choose two different currencies."},
  mt: {pos: "Daħħal ammont ogħla minn żero.", dep: "Id-depożitu ma jistax ikun ikbar mill-prezz tal-propjetà.", depAll: "Id-depożitu tiegħek ikopri l-prezz kollu, allura m'hemm l-ebda self x'tħallas.", rate: "Daħħal rata tal-imgħax bejn 0% u 25%.", yrs: "Daħħal terminu bejn sena u 40 sena.", fee: "Il-miżata ma tistax tkun negattiva.", ccy: "Agħżel żewġ muniti differenti."},
  it: {pos: "Inserisci un importo superiore a zero.", dep: "L'anticipo non può superare il prezzo dell'immobile.", depAll: "Il tuo anticipo copre l'intero prezzo, quindi non c'è un mutuo da rimborsare.", rate: "Inserisci un tasso tra 0% e 25%.", yrs: "Inserisci una durata tra 1 e 40 anni.", fee: "La commissione non può essere negativa.", ccy: "Scegli due valute diverse."}};
const cw = k => (CW[lang] || CW.en)[k];
const warnBox = msg => `<div class="calc-warn" role="alert">⚠ ${esc(msg)}</div>`;
const raw = id => document.getElementById(id)?.value;
function calcErr(checks) { for (const [bad, key] of checks) if (bad) return warnBox(cw(key)); return ""; }
function bindCalcs() {
  const L = () => { if (!$("#l_out")) return;
    const e = calcErr([[!(v("l_amt") > 0), "pos"], [v("l_rate") < 0 || v("l_rate") > 25 || raw("l_rate") === "", "rate"], [!(v("l_yrs") >= 1 && v("l_yrs") <= 40), "yrs"], [v("l_fee") < 0, "fee"]]);
    if (e) { $("#l_out").innerHTML = e; return; }
    const P = v("l_amt"), n = v("l_yrs") * 12, m = pmt(P, v("l_rate"), v("l_yrs"));
    $("#l_out").innerHTML = kv(t("monthly"), "€" + nf(m), 1) + kv(t("totalPay"), "€" + nf(m * n + v("l_fee"))) + kv(t("totalInt"), "€" + nf(m * n - P)) + kv(t("aprc"), nf(aprc(P, v("l_fee"), m, n)) + "%"); };
  const M = () => { if (!$("#m_out")) return;
    const e = calcErr([[!(v("m_price") > 0), "pos"], [v("m_dep") < 0, "pos"], [v("m_dep") > v("m_price"), "dep"], [v("m_dep") === v("m_price"), "depAll"],
      [v("m_rate") < 0 || v("m_rate") > 25 || raw("m_rate") === "", "rate"], [!(v("m_yrs") >= 1 && v("m_yrs") <= 40), "yrs"]]);
    if (e) { $("#m_out").innerHTML = e; return; }
    const P = v("m_price") - v("m_dep"), m = pmt(P, v("m_rate"), v("m_yrs"));
    $("#m_out").innerHTML = kv(t("monthly"), "€" + nf(m), 1) + kv("LTV", nf(P / (v("m_price") || 1) * 100, 0) + "%") + kv(t("totalInt"), "€" + nf(m * v("m_yrs") * 12 - P, 0)); };
  const F = () => { if (!$("#f_out")) return; const all = Object.assign({EUR: 1}, D.fx?.all || {}); const a = v("f_amt"), f = $("#f_from").value, to = $("#f_to").value;
    const e = calcErr([[!(a > 0), "pos"]]); if (e) { $("#f_out").innerHTML = e; return; }
    $("#f_out").innerHTML = kv(`${nf(a)} ${f} =`, `${nf(a / all[f] * all[to])} ${to}`, 1) + kv(`1 ${f}`, `${nf(all[to] / all[f], 4)} ${to}`); };
  document.querySelectorAll("[data-calc] input,[data-calc] select").forEach(el => el.oninput = el.onchange = () => { L(); M(); F(); });
  L(); M(); F();
}


/* ---------- article FX calculators: Wise (people), wamo (businesses) and what basis points cost; live from cat-fx ---------- */
const AFX = {
  en: {wise: "Wise converter · for individuals", wamo: "wamo FX calculator · for businesses", bps: "What basis points cost you", send: "You convert (€)", to: "Into", get: "You get", fee: "Wise fee", rate: "Exchange rate", cost: "Total cost vs mid-market", vsWise: "Against Wise today", monthly: "Converted a month (€)", months: "Months", gap: "Price difference (bps)", perYear: "a year", perConv: "Per month", fiveY: "Over five years", noRate: "wamo's live rate for this currency isn't available right now. Check wamo.io for today's price.", openWise: "Open Wise's converter", openWamo: "Open wamo's FX page", srcWise: "Live Wise prices for a transfer from Malta, from Wise's public comparison data", srcWamo: "wamo's published customer rates, margin included, no separate FX fee. Business accounts only", srcBps: "1 basis point (bp) = 0.01%. 10 bps = 0.10% = €1 on every €1,000", upd: "updated", cheaper: "cheaper", dearer: "dearer", same: "the same price", today: "Today on EUR→"},
  mt: {wise: "Konvertitur ta' Wise · għall-individwi", wamo: "Kalkolatur FX ta' wamo · għan-negozji", bps: "Kemm jiswewlek il-basis points", send: "Tikkonverti (€)", to: "Għal", get: "Tieħu", fee: "Miżata ta' Wise", rate: "Rata tal-kambju", cost: "Spiża totali kontra r-rata tan-nofs", vsWise: "Kontra Wise illum", monthly: "Ikkonvertit fix-xahar (€)", months: "Xhur", gap: "Differenza fil-prezz (bps)", perYear: "fis-sena", perConv: "Fix-xahar", fiveY: "F'ħames snin", noRate: "Ir-rata live ta' wamo għal din il-munita mhix disponibbli bħalissa. Iċċekkja wamo.io għall-prezz tal-lum.", openWise: "Iftaħ il-konvertitur ta' Wise", openWamo: "Iftaħ il-paġna FX ta' wamo", srcWise: "Prezzijiet live ta' Wise għal trasferiment minn Malta, mid-data pubblika ta' paragun ta' Wise", srcWamo: "Ir-rati ppubblikati ta' wamo għall-klijenti, bil-marġni inkluż, mingħajr miżata FX separata. Kontijiet tan-negozju biss", srcBps: "Basis point (bp) wieħed = 0.01%. 10 bps = 0.10% = €1 fuq kull €1,000", upd: "aġġornat", cheaper: "orħos", dearer: "ogħla", same: "l-istess prezz", today: "Illum fuq EUR→"},
  it: {wise: "Convertitore Wise · per privati", wamo: "Calcolatore cambi wamo · per aziende", bps: "Quanto ti costano i punti base", send: "Converti (€)", to: "In", get: "Ricevi", fee: "Commissione Wise", rate: "Tasso di cambio", cost: "Costo totale rispetto al tasso medio", vsWise: "Rispetto a Wise oggi", monthly: "Convertiti al mese (€)", months: "Mesi", gap: "Differenza di prezzo (bps)", perYear: "l'anno", perConv: "Al mese", fiveY: "In cinque anni", noRate: "Il tasso live di wamo per questa valuta non è disponibile ora. Controlla wamo.io per il prezzo di oggi.", openWise: "Apri il convertitore Wise", openWamo: "Apri la pagina cambi wamo", srcWise: "Prezzi Wise live per un trasferimento da Malta, dai dati pubblici di confronto di Wise", srcWamo: "Tassi pubblicati da wamo per i clienti, margine incluso, senza commissione di cambio separata. Solo conti business", srcBps: "1 punto base (bp) = 0,01%. 10 bps = 0,10% = 1 € ogni 1.000 €", upd: "aggiornato", cheaper: "più economico", dearer: "più caro", same: "lo stesso prezzo", today: "Oggi su EUR→"}};
const afx = k => (AFX[lang] || AFX.en)[k];
const artFxHtml = (kind, d = {}) => {
  setTimeout(bindArtFx, 0);
  const sel = `<div><label for="afx_${kind}_c">${afx("to")}</label><select id="afx_${kind}_c" data-ccy="${esc(d.ccy || "USD")}"></select></div>`;
  const head = {wise: afx("wise"), wamo: afx("wamo"), bps: afx("bps")}[kind];
  const body = kind === "bps"
    ? `<div class="grid g3">${field("afx_bps_a", afx("monthly"), d.amount ?? 20000, 'min="0" step="1000"')}${field("afx_bps_m", afx("months"), d.months ?? 12, 'min="1" max="120"')}${field("afx_bps_g", afx("gap"), d.bps ?? 10, 'min="0" step="1"')}</div>`
    : `<div class="grid g2"><div>${field(`afx_${kind}_a`, afx("send"), d.amount ?? 1000, 'min="1" step="100"')}</div>${sel}</div>`;
  return `<div class="card calc art-fx" data-afx="${kind}"><h3>${V.icon("money-transfer", 18)} ${esc(head)}</h3>${body}<div class="out" id="afx_${kind}_out"></div><p class="note" id="afx_${kind}_src"></p></div>`;
};
async function bindArtFx() {
  const boxes = document.querySelectorAll("[data-afx]"); if (!boxes.length) return;
  const data = await get("cat-fx").catch(() => null); const items = data?.items || [];
  const row = (prov, c) => items.find(r => r.provider === prov && r.corridor === c);
  const when = data?.updated ? ` · ${afx("upd")} ${new Date(data.updated).toLocaleString(LOCALE[lang], {day: "numeric", month: "short", hour: "2-digit", minute: "2-digit"})}` : "";
  const bp = x => nf(x * 10000, 0) + " bps";
  const wiseGet = (A, w) => { const fee = w.fee_pct != null ? w.fee_fixed + A * w.fee_pct / 100 : w.fee * A / 1000; return {fee, got: Math.max(0, A - fee) * w.fx_rate}; };
  boxes.forEach(box => {
    const kind = box.dataset.afx, out = $(`#afx_${kind}_out`), src = $(`#afx_${kind}_src`);
    const csel = $(`#afx_${kind}_c`);
    if (csel && !csel.options.length) {
      const prov = kind === "wise" ? "Wise" : "wamo";
      const ccys = (data?.corridors || []).filter(c => row(prov, c));
      csel.innerHTML = ccys.map(c => `<option${c === csel.dataset.ccy ? " selected" : ""}>${c}</option>`).join("");
    }
    const draw = () => {
      if (kind === "bps") {
        const a = v("afx_bps_a"), m = v("afx_bps_m"), g = v("afx_bps_g");
        const e = calcErr([[!(a > 0), "pos"], [!(m >= 1), "pos"], [g < 0, "fee"]]); if (e) { out.innerHTML = e; return; }
        const per = a * g / 10000;
        const w = row("Wise", "USD"), k = row("wamo", "USD");
        const live = w && k ? kv(afx("today") + "USD: Wise " + bp(w.total_cost_pct / 100) + " · wamo " + bp(k.total_cost_pct / 100), "") : "";
        out.innerHTML = kv(`${nf(g, 0)} bps × €${nf(a, 0)} × ${nf(m, 0)}`, "€" + nf(per * m), 1) + kv(afx("perConv"), "€" + nf(per)) + kv(afx("fiveY"), "€" + nf(per * 12 * 5, 0)) + live;
        src.textContent = afx("srcBps"); return;
      }
      const A = v(`afx_${kind}_a`), c = csel?.value;
      const e = calcErr([[!(A > 0), "pos"]]); if (e) { out.innerHTML = e; return; }
      const w = row("Wise", c);
      if (kind === "wise") {
        if (!w) { out.innerHTML = ""; return; }
        const {fee, got} = wiseGet(A, w), cost = 1 - got / (A * w.mid);
        out.innerHTML = kv(afx("get"), `${nf(got)} ${c}`, 1) + kv(afx("fee"), "€" + nf(fee)) + kv(afx("rate"), `1 EUR = ${nf(w.fx_rate, 4)} ${c}`) + kv(afx("cost"), `${nf(cost * 100)}% · ${bp(cost)}`)
          + `<a class="btn outline sm" style="margin-top:10px" href="https://wise.com/gb/currency-converter/eur-to-${c.toLowerCase()}-rate?amount=${A}" target="_blank" rel="noopener">${esc(afx("openWise"))} ↗</a>`;
        src.textContent = afx("srcWise") + when; return;
      }
      const k = row("wamo", c);
      if (!k) { out.innerHTML = warnBox(afx("noRate")); src.textContent = afx("srcWamo") + when; return; }
      const got = A * k.fx_rate, cost = 1 - got / (A * k.mid);
      let cmp = "";
      if (w) { const wg = wiseGet(A, w).got, diff = (got - wg) / (A * k.mid); cmp = kv(afx("vsWise"), Math.abs(diff) < 0.00005 ? afx("same") : `${bp(Math.abs(diff))} ${diff > 0 ? afx("cheaper") : afx("dearer")} · ${nf(Math.abs(got - wg))} ${c}`); }
      out.innerHTML = kv(afx("get"), `${nf(got)} ${c}`, 1) + kv(afx("rate"), `1 EUR = ${nf(k.fx_rate, 4)} ${c}`) + kv(afx("cost"), `${nf(cost * 100)}% · ${bp(cost)}`) + cmp
        + `<a class="btn outline sm" style="margin-top:10px" href="https://wamo.io/currency-exchange?utm_source=comparemalta&utm_medium=article&utm_campaign=bps" target="_blank" rel="noopener">${esc(afx("openWamo"))} ↗</a>`;
      src.textContent = afx("srcWamo") + when;
    };
    box.querySelectorAll("input,select").forEach(el => el.oninput = el.onchange = draw);
    draw();
  });
}

/* ---------- Ask Blue: plain-language router → best three ---------- */
const INTENTS = [
  ["open-account", /open(ing)? (a |an |my )?(new )?(bank |business |personal |current )?account|account opening|apply for (a |an )?account|iftaħ (kont|il-kont)|ftuħ ta' kont|aprire (un )?conto|apertura (del |di un )?conto/i],
  ["pos", /\bpos\b|card (reader|machine|terminal)|terminal|tap to pay|accept (card|payment)|merchant|softpos|sumup|mypos|viva|takings|apparat tal-karti|terminale|lettore di carte|accettare (carte|pagamenti)|esercente/i],
  ["savings", /saving|deposit|aer|interest on|tfaddil|depożit|risparm|deposit/i],
  ["mortgages", /mortgage|home loan|house|mutu|self għad-dar|dar\b/i],
  ["business-accounts", /business|sme|company|negozju|azienda|impresa|pmi|multi.?currency|multivaluta/i],
  ["credit-cards", /credit card|cashback|card|karta|karti|carta|carte/i],
  ["personal-loans", /loan|borrow|self|prestit/i],
  ["telco-broadband", /fibre|fiber|broadband|internet|wifi|tv bundle|fibra/i],
  ["telco-mobile", /mobile|5g|sim|data|phone|telefon|cellular|unlimited|illimitat|bla limitu/i],
  ["insurance", /insur|assigur|assicur/i],
  ["investing", /invest|broker|stock|shares|borsa|azzjonijiet/i],
  ["fx", /exchange rate|currency|fx\b|convert|euro to|eur to|usd|gbp|try\b|lira|dollar|pound|rupee|peso|kambju|cambio|valuta/i],
  ["money-transfer", /transfer|send money|remit|trasfer|bonifico/i],
  ["fintech", /fintech|revolut|wise|n26|app/i],
  ["bank-accounts", /current account|bank account|kont|conto/i],
  ["restaurants", /eat|lunch|dinner|restaurant|food|seafood|pizza|ikla|ikel|ħut|pranzo|cena|ristorant|pesce/i],
  ["news", /news|aħbarijiet|notizie|headline/i],
  ["groceries", /supermarket|grocer|groceries|food shop|lidl|pama|pavi|welbee|greens|scotts|supermerkat|spesa|supermercat/i],
];
function parseAmount(q) { const m = q.replace(/,/g, "").match(/€?\s?(\d+(?:\.\d+)?)\s?(k|m)?\b/i); if (!m) return null; return parseFloat(m[1]) * (m[2] ? (m[2].toLowerCase() === "k" ? 1e3 : 1e6) : 1); }
async function runRules(q) {
  const hit = INTENTS.find(([, rx]) => rx.test(q));
  if (!hit) return `<div class="reply">${t("askNone")} <a class="link" href="#categories">${t("allCats")}</a></div>`;
  const slug = hit[0];
  if (slug === "news") return `<div class="reply"><a class="link" href="#${slug}">${t("seeTable")}</a></div>`;
  const [cats, data] = await Promise.all([get("categories"), get("cat-" + slug)]);
  let rows = [...(data?.items || [])];
  const amt = parseAmount(q);
  if (amt && slug === "savings") rows = rows.filter(r => !r.min_deposit || r.min_deposit <= amt);
  if (amt && slug === "personal-loans") rows = rows.filter(r => !r.max_amount || r.max_amount >= amt);
  if (slug === "restaurants") { const area = rows.map(r => r.area).find(a => a && q.toLowerCase().includes(String(a).toLowerCase().split(/[ (/]/)[0])); if (area) rows = rows.filter(r => r.area === area);
    if (/seafood|fish|ħut|pesce/i.test(q)) rows = rows.filter(r => /sea|fish/i.test(r.cuisine)) .concat(rows.filter(r => !/sea|fish/i.test(r.cuisine))); }
  if (/multi.?currency|multivaluta|ħafna muniti/i.test(q)) rows = rows.filter(r => r.multi_currency !== false);
  if (/unlimited|illimitat|bla limitu/i.test(q)) rows = rows.filter(r => !("data_gb" in r) || r.data_gb >= 999).sort((a, b) => (a.price || 0) - (b.price || 0));
  if (/cheap|irħas|economic/i.test(q) && rows.some(r => "price" in r)) rows.sort((a, b) => (a.price || 0) - (b.price || 0));
  const top = rows.slice(0, 3), cfg = cats.config[slug], keyCol = cfg.columns.find(c => c.key === cfg.score[0].key) || cfg.columns[2];
  return `<div class="reply"><p style="margin:0 0 6px"><b>${t("askHere")} ${esc(catTitle(cfg))}:</b></p>
    ${top.map((r, i) => `<div class="r">${brand(r, 30)}<div class="grow"><b>${esc(r.provider)}</b> <span class="muted">${esc(r.product || r.area || "")}</span><br><span class="blue" style="font-weight:700">${fmt(r[keyCol.key], keyCol.fmt)}</span> <span class="muted">· ${colLabel(keyCol.key)}</span></div>${i === 0 ? `<span class="pick">${t("bestPick")}</span>` : `<span class="score">${nf(r.score || 0, 1)}</span>`}${ctaBtn(r, slug, i === 0)}</div>`).join("") || `<div class="empty">${V.mascot(56)}<span>${t("mNo")}</span></div>`}
    <p style="margin:10px 0 0"><a class="link" href="#${slug === "restaurants" ? "dining" : slug}">${t("seeTable")}</a></p></div>`;
}
/* AI agent first, keyword router as fallback */
let chat = [];
async function runAsk() {
  const q = $("#askQ").value.trim(); if (!q) return;
  const res = $("#askRes");
  res.insertAdjacentHTML("beforeend", `<div class="bubble-q">${esc(q)}</div><div class="reply thinking" id="thinking">${V.mascot(40, "", "fly")}<span>${t("thinking")}</span></div>`);
  $("#askQ").value = ""; $("#askQ").placeholder = t("followPh");
  document.querySelector(".ask-box")?.classList.add("chatting");
  const qEl = [...res.querySelectorAll(".bubble-q")].pop();
  res.scrollTop = res.scrollHeight;
  let out = null;
  const url = (window.CM_AGENT_URL || "").replace(/\/$/, "");
  if (url) {
    try {
      const ctl = new AbortController(); const timer = setTimeout(() => ctl.abort(), 45000);
      const r = await fetch(`${url}/ask`, {method: "POST", headers: {"content-type": "application/json"}, body: JSON.stringify({q, lang, history: chat}), signal: ctl.signal});
      clearTimeout(timer);
      if (r.ok) out = await r.json();
    } catch (e) { out = null; }
  }
  $("#thinking")?.remove();
  if (out && (out.answer || out.picks?.length)) {
    chat.push({role: "user", content: q}, {role: "assistant", content: out.answer});
    const cats = await get("categories");
    const picks = (out.picks || []).map((p, i) => `<div class="r">${brand(p, 30)}<div class="grow"><b>${esc(p.provider)}</b> <span class="muted">${esc(p.product || "")}</span>${p.affiliated ? `<span class="aff">${t("affiliated")}</span>` : ""}
        <br><span class="blue" style="font-weight:700">${fmt(p.key?.value, p.key?.fmt)}</span> <span class="muted">· ${colLabel(p.key?.field)}${p.demo ? " · " + t("sample") : ""}</span><div class="why">${esc(p.why)}</div></div>
        ${i === 0 ? `<span class="pick">${t("bestPick")}</span>` : p.score != null ? `<span class="score">${nf(p.score, 1)}</span>` : ""}
        ${p.url ? ctaBtn({provider: p.provider, url: p.url, apply_url: p.apply_url}, p.category, i === 0) : ""}</div>`).join("");
    const oc = out.open_category && cats.config[out.open_category] ? out.open_category : null;
    res.insertAdjacentHTML("beforeend", `<div class="reply ai"><p class="ans">${esc(out.answer)}</p>${picks}
      ${oc ? `<p style="margin:10px 0 0"><a class="link" href="#${oc === "restaurants" ? "dining" : oc}">${t("seeTable")}</a></p>` : ""}<p class="ai-note">${t("aiNote")}</p></div>`);
  } else {
    res.insertAdjacentHTML("beforeend", await runRules(q));
  }
  bindAskLinks();
  // show the new answer from its question down, inside the conversation pane; the input stays pinned below
  if (qEl) res.scrollTop = Math.max(0, qEl.offsetTop - res.offsetTop - 8);
  $("#askQ").focus({preventScroll: true});
}
function bindAskLinks() { document.querySelectorAll("#askRes a[href^='#']").forEach(a => a.addEventListener("click", closeAsk)); }
function openAsk(q = "") { $("#ask").classList.add("open"); $("#askQ").value = q; if (q) { $("#askRes").innerHTML = ""; chat = []; document.querySelector(".ask-box")?.classList.remove("chatting"); } $("#askQ").placeholder = chat.length ? t("followPh") : t("ph"); setTimeout(() => $("#askQ").focus(), 30); if (q) runAsk(); }
function closeAsk() { $("#ask").classList.remove("open"); }

/* ---------- router ---------- */
/* Shareable addresses: pages that also exist as static pages (with their own preview image) show that real path in the
   address bar, so a copied link unfurls with the right picture in WhatsApp, LinkedIn, X... Other views stay on /#route. */
function pathFor(r) {
  if (r === "home") return "/";
  if (r === "money-health") return `/${lang}/money-health/`;
  if (r === "how-we-rank") return `/${lang}/methodology/`;
  if (r === "articles" || r === "blog") return `/${lang}/articles/`;
  if (r.startsWith("article/")) return `/${lang}/articles/${r.slice(8)}/`;
  if (D.categories?.config[r]) return `/${lang}/${r}/`;
  return null;
}
function routeFromUrl() {
  if (location.hash.length > 1) return location.hash.slice(1);
  const p = location.pathname.split("/").filter(Boolean);
  if (["en", "mt", "it"].includes(p[0]) && p[0] !== lang) { lang = p[0]; try { localStorage.setItem("cm_lang", lang); } catch (e) {} renderChrome(); }
  if (!p[1]) return "home";
  if (p[1] === "methodology") return "how-we-rank";
  if (p[1] === "articles") return p[2] ? "article/" + p[2] : "articles";
  return p[1];
}
try { sessionStorage.setItem("cm_spa", "1"); } catch (e) {}
document.addEventListener("click", e => {
  const a = e.target.closest && e.target.closest("a[href^='#']");
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === "_blank") return;
  const h = a.getAttribute("href"); if (h.length < 2) return;
  if (a.dataset.seg) { try { sessionStorage.setItem("cm_seg_" + h.slice(1), a.dataset.seg); } catch (err) {} }
  e.preventDefault(); history.pushState(null, "", "/" + h); route();
});
/* Anonymous usage counters: an event name, the language and the page, nothing about the person (no cookies, no IDs, no file contents).
   Sent with sendBeacon to the agent, which writes one log line; read in Cloudflare Workers Logs (path /e). */
function track(e) {
  try {
    const base = (window.CM_AGENT_URL || "").replace(/\/$/, ""); if (!base || /^api$/.test(base)) return;
    navigator.sendBeacon(`${base}/e`, JSON.stringify({e: String(e).slice(0, 40), l: lang, p: (routeFromUrl() || "home").slice(0, 80)}));
  } catch (err) {}
}
document.addEventListener("click", ev => { const el = ev.target.closest && ev.target.closest("[data-tr]"); if (el) track(el.dataset.tr); }, true);
async function route() {
  await get("categories");
  const r = routeFromUrl() || "home";
  const want = pathFor(r) || (r === "home" ? "/" : "/#" + r);
  if (location.pathname + location.search + location.hash !== want) history.replaceState(null, "", want);
  renderNav(r); $("#nav").classList.remove("open");
  document.querySelectorAll(".vid-intro").forEach(o => { o.querySelector("video")?.pause(); o.remove(); });
  const pages = {"money-health": pageMoneyHealth, articles: pageBlog, blog: pageBlog, newsletter: pageNewsletter, partners: pagePartners, contact: pagePartners, news: pageNews, check: pageCheck, privacy: pagePrivacy, dining: pageDining, calculators: pageCalcs, categories: pageCategories, "how-we-rank": pageHow, contact: pageContact};
  $("#app").innerHTML = await (r.startsWith("article/") ? pageArticle(r.slice(8)) : pages[r] ? pages[r]() : D.categories?.config[r] ? pageCategory(r) : pageHome());
  if ($("#heroRot")) bindHome();
  if (r === "money-health") { window.CMMoneyHealth?.mount(); introOnce("money-health"); }
  if (r === "check") { introOnce("check-my-bill"); track("ck_open"); }
  bindNewsletter();
  window.scrollTo(0, 0);
}
document.querySelectorAll("#langSeg button").forEach(b => b.onclick = () => {
  const r = routeFromUrl();  // read the page we are on before switching: the URL still carries the old language
  lang = b.dataset.l; try { localStorage.setItem("cm_lang", lang); } catch (e) {}
  // keep the address in the new language, otherwise /en/<page>/ switches the language straight back
  const pth = pathFor(r); if (pth && location.pathname !== pth) history.replaceState(null, "", pth + location.search.replace(/([?&])lang=[a-z]+&?/, "$1").replace(/[?&]$/, ""));
  renderChrome(); route(); });
$("#menuBtn").onclick = () => $("#nav").classList.toggle("open");
$("#askBtn").onclick = () => openAsk();
if (location.hash === "#ask" || QS.get("q")) { history.replaceState(null, "", "/"); setTimeout(() => openAsk(QS.get("q") || ""), 300); }
$("#askX").onclick = closeAsk;
$("#ask").onclick = e => { if (e.target.id === "ask") closeAsk(); };
document.addEventListener("keydown", e => { if (e.key === "Escape") closeAsk(); });
$("#askForm").onsubmit = e => { e.preventDefault(); runAsk(); };
window.addEventListener("popstate", route);
renderChrome(); route();
})();
