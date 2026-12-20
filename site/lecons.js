// Leçons tirées de cours/cours_taagra.html (vocabulaire de taagra.com).
// t titre, but objectif, body règles, voc [ta'agra, français], ex phrases, quiz [question, choix, bonne réponse], oral [français, ta'agra]
const LECONS=[
{
 t:"Saluer et répondre",
 but:"Dire bonjour, merci, oui, non, et demander comment ça va.",
 body:[
  "Le ta'agra se lit comme il s'écrit : chaque lettre se prononce. L'apostrophe (<span class=\"ta\">dras'kay</span>, <span class=\"ta\">kha'jay</span>) marque une petite coupure entre deux morceaux du mot.",
  "<b>Bonne nouvelle :</b> les salutations ne changent jamais. Pas de « tu » ou de « vous » de politesse : <span class=\"ta\">afa</span> veut dire à la fois « s'il te plaît » et « s'il vous plaît »."
 ],
 voc:[
  ["dras'kay","bonjour, bonsoir"],
  ["dras","salut"],
  ["gadana","au revoir"],
  ["tonshe","merci"],
  ["afa","s'il te plaît"],
  ["yosan","bienvenue"],
  ["jat","oui"],
  ["dov","non"],
  ["urada","désolé"],
  ["rik vara ?","comment ça va ?"],
  ["va do","je vais bien"],
  ["na do","je ne vais pas bien"],
  ["do tenurr","bonne nuit"],
  ["do pal","bonne journée"]
 ],
 ex:[
  ["Dras'kay.","Bonjour."],
  ["Dras, ahziss trevan.","Salut, mon ami."],
  ["Rik vara ?","Comment vas-tu ?"],
  ["Va do. Tonshe.","Je vais bien. Merci."],
  ["Gadana.","Au revoir."]
 ],
 quiz:[
  ["« Merci » se dit…",["afa","tonshe","yosan"],1],
  ["« Dov » veut dire…",["oui","non","bonjour"],1],
  ["Comment demander « comment ça va ? »",["Rik vara ?","Va do","Do pal"],0],
  ["« Bienvenue » se dit…",["gadana","dras","yosan"],2]
 ],
 oral:[
  ["Bonjour, bienvenue.","Dras'kay, yosan."],
  ["Je vais bien, merci.","Va do, tonshe."],
  ["Au revoir, bonne nuit.","Gadana, do tenurr."]
 ]
},
{
 t:"Je, tu, il… et être",
 but:"Se présenter avec les pronoms et le verbe être.",
 body:[
  "<b>Il n'y a pas d'articles.</b> « un », « une », « le », « la » disparaissent : « je suis un Khajiit » devient <span class=\"ta\">Ahziss va khajiit</span>.",
  "<b>Être</b> est l'un des deux seuls verbes qui changent selon la personne. Après un nom (« le pain est chaud »), on utilise <span class=\"ta\">vaba</span>, comme pour « il »."
 ],
 table:[
  ["je suis","ahziss va"],
  ["tu es","jer vara"],
  ["il / elle est","jan / roj vaba"],
  ["nous sommes","ahzirr vara"],
  ["vous êtes","bali vara"],
  ["ils / elles sont","jaadi vara"],
  ["c'est","dat vaba"]
 ],
 voc:[
  ["ahziss","je, moi"],
  ["jer","tu, toi"],
  ["jan","il, lui"],
  ["roj","elle"],
  ["ahzirr","nous, on"],
  ["bali","vous"],
  ["jaadi","ils, elles"],
  ["dat","ce, c'"],
  ["khajiit","Khajiit"],
  ["trevan","ami"],
  ["bajiit","marchand"],
  ["epako","famille"]
 ],
 ex:[
  ["Ahziss va khajiit.","Je suis un Khajiit."],
  ["Jer vara ahziss trevan.","Tu es mon ami."],
  ["Ahzirr vara epako.","Nous sommes une famille."],
  ["Jaadi vara bajiit.","Ils sont marchands."],
  ["Dat vaba do.","C'est bon."]
 ],
 quiz:[
  ["« Tu es » se dit…",["jer va","jer vara","jer vaba"],1],
  ["« Elle » se dit…",["jan","roj","jaadi"],1],
  ["« Je suis un Khajiit » :",["Ahziss va khajiit.","Ahziss vaba un khajiit.","Jer vara khajiit."],0],
  ["« Nous » se dit…",["bali","ahzirr","ahziss"],1]
 ],
 oral:[
  ["Je suis ton ami.","Ahziss va jer trevan."],
  ["Il est marchand.","Jan vaba bajiit."],
  ["Vous êtes une famille.","Bali vara epako."]
 ]
},
{
 t:"Noms et adjectifs",
 but:"Décrire les choses et les gens.",
 body:[
  "<b>L'adjectif se place AVANT le nom</b>, comme en anglais : « une grande maison » = <span class=\"ta\">jaga paj</span>, « le chat noir » = <span class=\"ta\">morto qara</span>.",
  "Pour dire qu'une chose <i>est</i> d'une certaine façon, on met <span class=\"ta\">vaba</span> puis l'adjectif : <span class=\"ta\">Barij vaba fith</span> (le pain est chaud). <span class=\"ta\">Zira</span> = très."
 ],
 voc:[
  ["qara","chat"],
  ["ariit","homme"],
  ["oriit","femme"],
  ["ma","enfant"],
  ["paj","maison"],
  ["da'khe","eau"],
  ["barij","pain"],
  ["jeke","viande"],
  ["marha","poisson"],
  ["taj","nourriture"],
  ["do","bon"],
  ["may'a","mauvais"],
  ["jaga","grand"],
  ["bishu","petit"],
  ["fith","chaud"],
  ["dush","froid"],
  ["serush","beau, belle"],
  ["morto","noir"],
  ["tarmo","vieux"],
  ["ifa","neuf"],
  ["zegata","fort"],
  ["fede","rapide"],
  ["zai","fatigué"],
  ["zira","très"]
 ],
 ex:[
  ["Jaga paj.","Une grande maison."],
  ["Dush da'khe.","L'eau froide."],
  ["Morto qara zaigu.","Le chat noir dort."],
  ["Barij vaba fith.","Le pain est chaud."],
  ["Roj vaba serush.","Elle est belle."],
  ["Dat vaba zira do.","C'est très bon."]
 ],
 quiz:[
  ["« Un petit chat » :",["qara bishu","bishu qara","vaba bishu qara"],1],
  ["« Le poisson est froid » :",["Marha vaba dush.","Dush marha vaba.","Marha dush."],0],
  ["« Fith » veut dire…",["froid","chaud","rapide"],1],
  ["« Très bon » :",["do zira","zira do","jaga do"],1]
 ],
 oral:[
  ["Une petite maison.","Bishu paj."],
  ["Le pain est bon.","Barij vaba do."],
  ["L'homme est très fort.","Ariit vaba zira zegata."]
 ]
},
{
 t:"Le pluriel",
 but:"Passer d'un chat à plusieurs chats.",
 body:[
  "Le pluriel se fait sur la fin du mot, avec trois règles seulement :",
  "<b>1.</b> Mot qui finit par une consonne → <b>+a</b> : <span class=\"ta\">paj → paja</span>, <span class=\"ta\">khelij → khelija</span>.<br><b>2.</b> Mot qui finit par <b>a</b>, <b>ay</b> ou <b>ai</b> → <b>+'a</b> : <span class=\"ta\">qara → qara'a</span>, <span class=\"ta\">ma → ma'a</span>, <span class=\"ta\">silla → silla'a</span>.<br><b>3.</b> Mot qui finit par une autre voyelle → cette voyelle devient <b>a</b> : <span class=\"ta\">srato → srata</span>, <span class=\"ta\">jabo → jaba</span>.",
  "Après un nombre, le nom est aussi au pluriel : <span class=\"ta\">mi qara'a</span> (trois chats)."
 ],
 voc:[
  ["khelij","épée"],
  ["jabo","livre"],
  ["silla","étoile"],
  ["jah","argent, pièce"],
  ["kha'jay","lune, lunes"],
  ["magrus","soleil"]
 ],
 ex:[
  ["Qara'a.","Les chats."],
  ["Paja.","Les maisons."],
  ["Khelija.","Les épées."],
  ["Silla'a zrimith.","Les étoiles brillent."],
  ["Ma'a zaigu.","Les enfants dorment."]
 ],
 quiz:[
  ["Pluriel de « paj » (maison) :",["paj'a","paja","paje"],1],
  ["Pluriel de « qara » (chat) :",["qara'a","qaraa","qaras"],0],
  ["Pluriel de « jabo » (livre) :",["jabo'a","jaboa","jaba"],2],
  ["Pluriel de « khelij » (épée) :",["khelija","khelij'a","khelijs"],0]
 ],
 oral:[
  ["Les épées.","Khelija."],
  ["Les livres.","Jaba."],
  ["Les enfants.","Ma'a."]
 ]
},
{
 t:"Les verbes au présent",
 but:"Dire ce que tu fais : manger, boire, parler, acheter.",
 body:[
  "<b>La règle d'or :</b> un verbe ordinaire ne change JAMAIS selon la personne. <span class=\"ta\">rito</span> = je mange, tu manges, nous mangeons…",
  "L'ordre est le même qu'en français : <b>sujet – verbe – complément</b>. <span class=\"ta\">Ahziss rito barij</span> = je mange du pain. « du », « de la » disparaissent comme les articles.",
  "Deux verbes à la suite ? Le second garde aussi sa forme de base : <span class=\"ta\">Ahziss boka zaigu</span> (je veux dormir). Pour donner un ordre, utilise le verbe seul : <span class=\"ta\">Rito.</span> (Mange.)"
 ],
 voc:[
  ["rito","manger"],
  ["toja","boire"],
  ["vako","voir"],
  ["khi","aller"],
  ["kud","venir"],
  ["pur","parler"],
  ["kor","savoir, comprendre"],
  ["boka","vouloir"],
  ["kefa","aimer"],
  ["zaigu","dormir"],
  ["heko","courir"],
  ["iit","marcher"],
  ["dojtha","acheter"],
  ["baji","vendre"],
  ["dan","donner"],
  ["traajir","prendre"],
  ["ras","faire"],
  ["tosuv","trouver"],
  ["oku","chercher"],
  ["krozij","penser"],
  ["dela","apprendre"],
  ["aro","entendre"],
  ["zatay","aider"],
  ["dar","voler (dérober)"]
 ],
 ex:[
  ["Ahziss rito barij.","Je mange du pain."],
  ["Jer toja da'khe.","Tu bois de l'eau."],
  ["Jan vako kha'jay.","Il voit la lune."],
  ["Roj pur wo bajiit.","Elle parle avec le marchand."],
  ["Ahziss boka dojtha barij.","Je veux acheter du pain."],
  ["Kud wo ahziss.","Viens avec moi."]
 ],
 quiz:[
  ["« Nous mangeons » :",["Ahzirr rito.","Ahzirr ritoa.","Ahzirr vara rito."],0],
  ["« Boka » veut dire…",["boire","vouloir","voir"],1],
  ["« Je veux dormir » :",["Ahziss boka zaigu.","Ahziss va zaigu.","Zaigu ahziss boka."],0],
  ["« Aide-moi » :",["Zatay ahziss.","Ahziss zatay.","Afa ahziss."],0]
 ],
 oral:[
  ["Je bois de l'eau.","Ahziss toja da'khe."],
  ["Elle vend du pain.","Roj baji barij."],
  ["Nous voulons de la nourriture.","Ahzirr boka taj."]
 ]
},
{
 t:"Avoir et dire « mon »",
 but:"Parler de ce que tu as et de ta famille.",
 body:[
  "<b>Avoir</b> est le second verbe qui change selon la personne.",
  "<b>Les possessifs</b> sont simplement les pronoms placés devant le nom : <span class=\"ta\">ahziss paj</span> = ma maison, <span class=\"ta\">jer paj</span> = ta maison, <span class=\"ta\">ahzirr epako</span> = notre famille.",
  "<b>« de »</b> entre deux noms se dit <span class=\"ta\">di</span> : <span class=\"ta\">Jabo di ahziss ahnurr</span> = le livre de mon père. Et <b>« et »</b> se dit <span class=\"ta\">an</span>."
 ],
 table:[
  ["j'ai","ahziss rabi"],
  ["tu as","jer raba"],
  ["il / elle a","jan / roj rabiba"],
  ["nous avons","ahzirr raba"],
  ["vous avez","bali raba"],
  ["ils / elles ont","jaadi raba"]
 ],
 voc:[
  ["fado","mère"],
  ["ahnurr","père"],
  ["liter","frère"],
  ["roliter","sœur"],
  ["epako","famille"],
  ["droba","faim"],
  ["kerush","soif"],
  ["deqe","avoir besoin de"],
  ["di","de (appartenance)"],
  ["an","et"],
  ["nak","nom"]
 ],
 ex:[
  ["Ahziss rabi khelij.","J'ai une épée."],
  ["Roj rabiba ma.","Elle a un enfant."],
  ["Ahziss rabi droba.","J'ai faim."],
  ["Ahziss deqe da'khe.","J'ai besoin d'eau."],
  ["Ahziss nak vaba Zakhar.","Je m'appelle Zakhar (mon nom est Zakhar)."],
  ["Ahziss liter an ahziss roliter.","Mon frère et ma sœur."]
 ],
 quiz:[
  ["« Tu as » :",["jer rabi","jer raba","jer rabiba"],1],
  ["« Ma maison » :",["paj ahziss","ahziss paj","ahziss di paj"],1],
  ["« J'ai soif » :",["Ahziss rabi kerush.","Ahziss va kerush.","Ahziss deqe."],0],
  ["« Le livre de mon père » :",["Jabo ahziss ahnurr.","Jabo di ahziss ahnurr.","Ahnurr jabo di ahziss."],1]
 ],
 oral:[
  ["Je m'appelle… (ton nom)","Ahziss nak vaba …"],
  ["Ma mère est forte.","Ahziss fado vaba zegata."],
  ["Il a une maison.","Jan rabiba paj."]
 ]
},
{
 t:"Dire non : la négation",
 but:"Dire « ne… pas », « jamais », « non ».",
 body:[
  "On ajoute <b>-oh</b> à la fin du verbe. Si le verbe finit par une voyelle, elle tombe : <span class=\"ta\">rito → ritoh</span>, <span class=\"ta\">boka → bokoh</span>, <span class=\"ta\">pur → puroh</span>.",
  "<b>Être</b> au négatif change de première lettre : <span class=\"ta\">va → na</span>, <span class=\"ta\">vara → nara</span>, <span class=\"ta\">vaba → naba</span>. <b>Avoir</b> suit la règle : <span class=\"ta\">rabi → raboh</span>, <span class=\"ta\">rabiba → rabiboh</span>.",
  "<span class=\"ta\">dov</span> = non, <span class=\"ta\">dov'kono</span> = jamais (mot à mot « aucune fois »)."
 ],
 voc:[
  ["-oh","ne… pas (sur le verbe)"],
  ["na / nara / naba","ne pas être"],
  ["dov","non"],
  ["dov'kono","jamais"],
  ["dariit","voleur"]
 ],
 ex:[
  ["Ahziss ritoh.","Je ne mange pas."],
  ["Ahziss na dariit.","Je ne suis pas un voleur."],
  ["Dat naba do.","Ce n'est pas bon."],
  ["Ahziss koroh.","Je ne comprends pas."],
  ["Ahziss raboh jah.","Je n'ai pas d'argent."],
  ["Daroh.","Ne vole pas."]
 ],
 quiz:[
  ["« Je ne veux pas » :",["Ahziss bokoh.","Ahziss dov boka.","Ahziss boka oh."],0],
  ["« Il n'est pas fatigué » :",["Jan vaboh zai.","Jan naba zai.","Jan dov zai."],1],
  ["« Elle ne parle pas » :",["Roj puroh.","Roj na pur.","Roj pur dov."],0],
  ["« Jamais » :",["raj'kono","dov'kono","dal"],1]
 ],
 oral:[
  ["Je ne comprends pas.","Ahziss koroh."],
  ["Ce n'est pas mon épée.","Dat naba ahziss khelij."],
  ["Je n'ai pas faim.","Ahziss raboh droba."]
 ]
},
{
 t:"Poser des questions",
 but:"Demander qui, quoi, où, quand, comment, pourquoi, combien.",
 body:[
  "Pour une question oui/non, garde la phrase telle quelle et monte la voix : <span class=\"ta\">Jer pur ta'agra ?</span> (tu parles ta'agra ?).",
  "Pour les autres, le mot interrogatif se met <b>au début</b>, puis la phrase normale : <span class=\"ta\">Kalor vaba shothi ?</span> (où est le marché ?)."
 ],
 voc:[
  ["kaaka","quoi, qu'est-ce que"],
  ["kaver","qui"],
  ["kalor","où"],
  ["q'zi","quand"],
  ["rik","comment"],
  ["kador","pourquoi"],
  ["rik na","combien"],
  ["shothi","marché"],
  ["warith","coûter"]
 ],
 ex:[
  ["Kaaka dat vaba ?","Qu'est-ce que c'est ?"],
  ["Kaver jer vara ?","Qui es-tu ?"],
  ["Kalor vaba shothi ?","Où est le marché ?"],
  ["Q'zi jer kud ?","Quand viens-tu ?"],
  ["Rik jer nak vaba ?","Comment t'appelles-tu ?"],
  ["Rik na jaji warith ?","Combien ça coûte ?"]
 ],
 quiz:[
  ["« Où » :",["kaver","kalor","kador"],1],
  ["« Pourquoi » :",["kador","q'zi","rik"],0],
  ["« Qui es-tu ? » :",["Kaver jer vara ?","Kalor jer vara ?","Jer kaver ?"],0],
  ["« Tu as faim ? » :",["Kaaka jer droba ?","Jer raba droba ?","Rik droba ?"],1]
 ],
 oral:[
  ["Où est ta maison ?","Kalor vaba jer paj ?"],
  ["Qu'est-ce que tu veux ?","Kaaka jer boka ?"],
  ["Tu parles ta'agra ?","Jer pur ta'agra ?"]
 ]
},
{
 t:"Hier, aujourd'hui, demain",
 but:"Parler au passé, au futur, et dire « je voudrais ».",
 body:[
  "<b>Passé :</b> verbe <b>+ka</b> (seulement +a après k ou q) : <span class=\"ta\">rito → ritoka</span> (j'ai mangé), <span class=\"ta\">rak → raka</span>.<br><b>Futur :</b> verbe <b>+se</b> (seulement +e après s ou z) : <span class=\"ta\">rito → ritose</span> (je mangerai).<br><b>Imparfait :</b> <span class=\"ta\">vaber</span> + verbe : <span class=\"ta\">Ahziss vaber rito</span> (je mangeais).<br><b>Conditionnel :</b> <span class=\"ta\">ko</span> + verbe : <span class=\"ta\">Ahziss ko boka da'khe</span> (je voudrais de l'eau).",
  "<b>Négatif :</b> <b>-ohka</b> au passé (<span class=\"ta\">ritohka</span>, je n'ai pas mangé), <b>-ohse</b> au futur (<span class=\"ta\">kudohse</span>, je ne viendrai pas).",
  "<b>Être et avoir</b> ont leurs propres formes : passé <span class=\"ta\">vaber / vabeka / vabera</span> et <span class=\"ta\">raber / rabeka / rabera</span> (je, tu, il) ; futur <span class=\"ta\">vase / varase / vabase</span>."
 ],
 voc:[
  ["dal","maintenant"],
  ["jajopal","aujourd'hui (« ce jour »)"],
  ["ikopal","demain (« après jour »)"],
  ["sunopal","hier (« avant jour »)"],
  ["pal","jour"],
  ["oonpal","matin"],
  ["salatenurr","soir"],
  ["tenurr","nuit"],
  ["raj'kono","toujours"],
  ["ko","conditionnel (je voudrais…)"]
 ],
 ex:[
  ["Ahziss ritoka barij.","J'ai mangé du pain."],
  ["Jan vakoka kha'jay.","Il a vu la lune."],
  ["Ahziss ritose ikopal.","Je mangerai demain."],
  ["Jer kudse ikopal.","Tu viendras demain."],
  ["Ahzirr vabeka zai.","Nous étions fatigués."],
  ["Jan purohka.","Il n'a pas parlé."]
 ],
 quiz:[
  ["« J'ai acheté » :",["Ahziss dojthaka.","Ahziss dojthase.","Ahziss vaber dojtha."],0],
  ["« Il viendra » :",["Jan kudka.","Jan kudse.","Jan ko kud."],1],
  ["« Demain » :",["sunopal","ikopal","jajopal"],1],
  ["« Je voudrais » :",["Ahziss ko boka.","Ahziss bokase.","Ahziss bokaka."],0]
 ],
 oral:[
  ["Hier, j'ai mangé du poisson.","Sunopal, ahziss ritoka marha."],
  ["Demain, je vendrai mon épée.","Ikopal, ahziss bajise ahziss khelij."],
  ["Je voudrais du pain.","Ahziss ko boka barij."]
 ]
},
{
 t:"Aller quelque part",
 but:"Dire où tu vas, d'où tu viens, avec qui.",
 body:[
  "Le ta'agra marque la direction sur le nom lui-même :<br><b>vers</b> = <b>+ali</b> (voyelle finale retirée) : <span class=\"ta\">shothi → shothali</span> (au marché), <span class=\"ta\">Elsweyr → Elsweyrali</span>.<br><b>depuis</b> = <b>+iitay</b> : <span class=\"ta\">Elsweyr → Elsweyriitay</span> (d'Elsweyr), <span class=\"ta\">Torval → Torvaliitay</span>."
 ],
 voc:[
  ["-ali","vers, à (mouvement)"],
  ["-iitay","de, depuis (provenance)"],
  ["wo","avec"],
  ["dorr","pour"],
  ["shabar","dans"],
  ["etofor","ici"],
  ["etofa","là, il y a"],
  ["jhadat","ville"],
  ["wodro","route"]
 ],
 ex:[
  ["Ahziss khi shothali.","Je vais au marché."],
  ["Ahzirr khi Elsweyrali.","Nous allons à Elsweyr."],
  ["Ahziss kud Elsweyriitay.","Je viens d'Elsweyr."],
  ["Ahziss va shabar paj.","Je suis dans la maison."],
  ["Ahziss iit wo ahziss trevan.","Je marche avec mon ami."],
  ["Etofa vaba qo kha'jay.","Il y a deux lunes."]
 ],
 quiz:[
  ["« À la ville » (jhadat) :",["jhadatali","jhadatiitay","wo jhadat"],0],
  ["« D'Elsweyr » :",["Elsweyrali","Elsweyriitay","di Elsweyr"],1],
  ["« Avec » :",["dorr","wo","shabar"],1],
  ["« C'est pour toi » :",["Dat vaba dorr jer.","Dat vaba wo jer.","Dat jer dorr."],0]
 ],
 oral:[
  ["Où vas-tu ?","Kalor jer khi ?"],
  ["Je vais à la ville.","Ahziss khi jhadatali."],
  ["Je viens d'Elsweyr.","Ahziss kud Elsweyriitay."]
 ]
},
{
 t:"Compter",
 but:"Compter, donner un prix, dire combien.",
 body:[
  "Les dizaines se forment en ajoutant <b>-de</b> à l'unité (sauf dix = <span class=\"ta\">de</span>, vingt = <span class=\"ta\">qode</span>). On juxtapose ensuite : <span class=\"ta\">qode mi</span> = 23, <span class=\"ta\">de fa</span> = 11.",
  "Cent = <span class=\"ta\">janto</span>, <span class=\"ta\">mi janto</span> = 300. Mille = <span class=\"ta\">kele</span>."
 ],
 table:[
  ["0","zwo"],
  ["1","fa"],
  ["2","qo"],
  ["3","mi"],
  ["4","san"],
  ["5","vu"],
  ["6","sho"],
  ["7","ruja"],
  ["8","zi"],
  ["9","vir"],
  ["10","de"],
  ["20","qode"],
  ["30","mide"],
  ["40","sande"],
  ["100","janto"],
  ["1000","kele"]
 ],
 voc:[
  ["fa","un"],
  ["qo","deux"],
  ["mi","trois"],
  ["san","quatre"],
  ["vu","cinq"],
  ["de","dix"],
  ["janto","cent"],
  ["kele","mille"]
 ],
 ex:[
  ["Ahziss rabi mi qara'a.","J'ai trois chats."],
  ["Jan rabiba de jaha.","Il a dix pièces."],
  ["Qode mi qara'a.","Vingt-trois chats."],
  ["Jaji warith qode jaha.","Ça coûte vingt pièces."]
 ],
 quiz:[
  ["« Cinq » :",["san","vu","sho"],1],
  ["« Vingt » :",["qode","qo","de qo"],0],
  ["« Onze » :",["fa de","de fa","def"],1],
  ["« Sept » :",["ruja","zi","vir"],0]
 ],
 oral:[
  ["J'ai deux sœurs.","Ahziss rabi qo rolitera."],
  ["Ça coûte cent pièces.","Jaji warith janto jaha."],
  ["Trois, quatre, cinq.","Mi, san, vu."]
 ]
},
{
 t:"Au marché, comme un Khajiit",
 but:"Tenir une vraie conversation et utiliser les expressions khajiit.",
 body:[
  "Un dialogue complet avec tout ce que tu as appris :"
 ],
 dialogue:[
  ["Bajiit","Dras'kay ! Yosan.","Bonjour ! Bienvenue."],
  ["Toi","Dras. Ahziss boka dojtha barij.","Salut. Je veux acheter du pain."],
  ["Bajiit","Rik na jer boka ?","Combien en veux-tu ?"],
  ["Toi","Qo barija. Rik na jaji warith ?","Deux pains. Combien ça coûte ?"],
  ["Bajiit","Jaji warith qode jaha.","Ça coûte vingt pièces."],
  ["Toi","Dat vaba bisha zabish !","C'est trop cher !"],
  ["Bajiit","Hanoka. Ahziss bajise dorr de jaha.","Marché conclu. Je vendrai pour dix pièces."],
  ["Toi","Tonshe. Gadana !","Merci. Au revoir !"]
 ],
 voc:[
  ["hanoka","marché conclu"],
  ["bisha zabish","trop cher"],
  ["zivsho","or"],
  ["wara","prix"],
  ["jobal kha'jay","lunes brillantes"],
  ["ja'fith khaja","sables chauds"],
  ["fede hirsinith","bonne chasse"],
  ["kha'jay draqith jer","que les lunes te guident"],
  ["mor kha'jay","lunes sombres"],
  ["arota","attention"],
  ["ahziss krozij opa","je pense que oui"],
  ["jaji vaba sheggori","c'est fou"]
 ],
 ex:[
  ["Fede hirsinith.","Bonne chasse."],
  ["Kha'jay draqith jer.","Que les lunes te guident."],
  ["Dat vaba dush.","Il fait froid."],
  ["Rawlith.","Il pleut."],
  ["Pur fumba, afa.","Parle lentement, s'il te plaît."]
 ],
 quiz:[
  ["« Marché conclu » :",["Hanoka","Arota","Tonshe"],0],
  ["« Que les lunes te guident » :",["Jobal kha'jay","Kha'jay draqith jer","Mor kha'jay"],1],
  ["« C'est trop cher » :",["Dat vaba bisha zabish.","Dat naba wara.","Rik na warith ?"],0],
  ["« Il fait chaud » :",["Dat vaba fith.","Fith vaba.","Jan vaba fith."],0]
 ],
 oral:[
  ["Parle lentement, s'il te plaît.","Pur fumba, afa."],
  ["Je ne parle pas bien le ta'agra.","Ahziss puroh do ta'agra."],
  ["Bonne chasse, mon ami.","Fede hirsinith, ahziss trevan."]
 ]
},
// ───────── Deuxième ciel : la vie de tous les jours ─────────
{
 t:"La tête et le visage",
 but:"Nommer les parties du visage et décrire quelqu'un.",
 body:[
  "Les parties du corps s'emploient comme tous les noms : pas d'article, et celui à qui elles appartiennent se place devant. <span class=\"ta\">ahziss baze</span> = ma tête, <span class=\"ta\">jer atha'a</span> = tes yeux.",
  "Pour décrire, l'adjectif passe toujours devant le nom : <span class=\"ta\">jaga liha'a</span> (de grandes oreilles). Avec avoir : <span class=\"ta\">Roj rabiba serush atha'a</span> (elle a de beaux yeux).",
  "Pluriels à retenir : <span class=\"ta\">atha → atha'a</span>, <span class=\"ta\">liha → liha'a</span>, <span class=\"ta\">kuz → kuza</span>, <span class=\"ta\">zitho → zitha</span>."
 ],
 voc:[
  ["baze","tête"],["ifo","visage"],["atha","œil"],["liha","oreille"],["betha","nez"],["boqi","bouche"],["kuz","dent"],["lipith","langue (dans la bouche)"],
  ["trisa","lèvre"],["shabi","cheveu"],["gith","cou"],["zitho","moustache (de chat)"],["ifoshabi","barbe"],["malerdo","museau"],["sej","fourrure"]
 ],
 ex:[
  ["Jer raba serush atha'a.","Tu as de beaux yeux."],
  ["Qara rabiba jaga liha'a.","Le chat a de grandes oreilles."],
  ["Ahziss betha vaba dush.","Mon nez est froid."],
  ["Jan rabiba morto ifoshabi.","Il a une barbe noire."],
  ["Ahziss rabi bishu boqi an jaga kuza.","J'ai une petite bouche et de grandes dents."],
  ["Khajiit rabiba serush sej.","Le Khajiit a une belle fourrure."]
 ],
 quiz:[
  ["« L'œil » se dit…",["betha","liha","atha"],2],
  ["« Kuza » veut dire…",["les dents","la dent","la bouche"],0],
  ["« Tes oreilles » :",["jer lihaa","jer liha'a","liha'a jer"],1],
  ["« Zitho » désigne…",["la moustache du chat","la barbe","la queue"],0]
 ],
 oral:[
  ["J'ai de grandes oreilles.","Ahziss rabi jaga liha'a."],
  ["Ta fourrure est belle.","Jer sej vaba serush."],
  ["Elle a un petit nez.","Roj rabiba bishu betha."],
  ["Je vois ton visage.","Ahziss vako jer ifo."]
 ]
},
{
 t:"Le corps, des griffes à la queue",
 but:"Parler du corps d'un Khajiit : pattes, griffes et queue.",
 body:[
  "Un Khajiit n'a pas tout à fait le corps d'un homme : il a des griffes (<span class=\"ta\">khrassa</span>) et une queue (<span class=\"ta\">zeva</span>). Beaucoup d'expressions khajiit en parlent.",
  "Rappel du pluriel : <span class=\"ta\">khrass → khrassa</span>, <span class=\"ta\">teno → tena</span>, <span class=\"ta\">dhass → dhassa</span>, <span class=\"ta\">zeva → zeva'a</span>.",
  "<span class=\"ta\">jijri</span> veut dire à la fois « peau » et « sol » : c'est la phrase qui décide."
 ],
 voc:[
  ["shu","corps"],["kradi","bras"],["teno","main"],["zedu","doigt"],["khrass","griffe"],["thas","jambe"],["dhass","pied, patte"],["zeva","queue"],
  ["junor","dos"],["mudu","ventre"],["keku","épaule"],["hotho","genou"],["sunej","cœur"],["keth","sang"],["upom","os"],["jijri","peau ; sol"]
 ],
 ex:[
  ["Ahziss rabi qo tena.","J'ai deux mains."],
  ["Qara rabiba san dhassa an fa zeva.","Le chat a quatre pattes et une queue."],
  ["Jer khrassa vara jaga.","Tes griffes sont grandes."],
  ["Ahziss sunej vaba zegata.","Mon cœur est fort."],
  ["Ahziss vako keth.","Je vois du sang."],
  ["Ahziss thasa vara zai.","Mes jambes sont fatiguées."]
 ],
 quiz:[
  ["« La queue » se dit…",["zedu","keku","zeva"],2],
  ["Pluriel de « khrass » (griffe) :",["khrassa","khrass'a","khrassi"],0],
  ["« Teno » veut dire…",["la main","le genou","le pied"],0],
  ["« J'ai dix doigts » :",["Ahziss rabi de zedu.","Ahziss va de zeda.","Ahziss rabi de zeda."],2]
 ],
 oral:[
  ["J'ai deux bras et deux jambes.","Ahziss rabi qo krada an qo thasa."],
  ["Mes pieds sont froids.","Ahziss dhassa vara dush."],
  ["Ta queue est belle.","Jer zeva vaba serush."]
 ]
},
{
 t:"Les couleurs",
 but:"Dire la couleur des choses.",
 body:[
  "Une couleur est un adjectif comme un autre : elle se place <b>devant</b> le nom. <span class=\"ta\">veth khelij</span> (une épée rouge), <span class=\"ta\">siirto qara</span> (un chat blanc).",
  "Le même mot sert de nom : <span class=\"ta\">Ahziss kefa dirun</span> = j'aime le bleu. <span class=\"ta\">kejra</span> veut dire « couleur » et <span class=\"ta\">kejri</span> « coloré ».",
  "<span class=\"ta\">siirto</span> (blanc) vient de <span class=\"ta\">siir</span>, la lumière des lunes ; <span class=\"ta\">zivshi</span> (doré) vient de <span class=\"ta\">zivsho</span> (or)."
 ],
 voc:[
  ["siirto","blanc"],["veth","rouge"],["dirun","bleu"],["hejta","vert"],["zwintho","jaune"],["drepa","brun"],["dugo","gris"],["rovaj","orange (la couleur)"],
  ["ajwin","violet"],["zivshi","doré"],["sejdahi","argenté"],["kejra","couleur"],["kejri","coloré"],["jobal","brillant, éclatant"],["mor","sombre, obscur"]
 ],
 ex:[
  ["Veth khelij.","Une épée rouge."],
  ["Ahziss rabi siirto qara.","J'ai un chat blanc."],
  ["Da'khe vaba dirun.","L'eau est bleue."],
  ["Magrus vaba zwintho.","Le soleil est jaune."],
  ["Jer atha'a vara hejta.","Tes yeux sont verts."],
  ["Kaaka kejra jer kefa ?","Quelle couleur aimes-tu ?"],
  ["Ahziss kefa ajwin an zivshi.","J'aime le violet et le doré."]
 ],
 quiz:[
  ["« Rouge » se dit…",["drepa","hejta","veth"],2],
  ["« Un livre vert » :",["hejta jabo","jabo hejta","hejta di jabo"],0],
  ["« Siirto » veut dire…",["blanc","gris","noir"],0],
  ["« Zivshi » vient de « zivsho » (or) et veut dire…",["argenté","doré","coloré"],1]
 ],
 oral:[
  ["Le chat est gris.","Qara vaba dugo."],
  ["Je veux une maison jaune.","Ahziss boka zwintho paj."],
  ["Ta fourrure est brune et blanche.","Jer sej vaba drepa an siirto."]
 ]
},
{
 t:"Les animaux",
 but:"Nommer les bêtes de la ferme, du désert et de la forêt.",
 body:[
  "<span class=\"ta\">qara</span> désigne le chat, l'animal : ce n'est pas le mot pour un Khajiit. Appeler un Khajiit <span class=\"ta\">qara</span> sans le connaître est une mauvaise idée.",
  "Les cris : le chien <span class=\"ta\">bao</span> (aboie), le chat <span class=\"ta\">mio</span> (miaule), et tous deux savent <span class=\"ta\">qrarr</span> (grogner).",
  "Pluriels : <span class=\"ta\">rian → riana</span>, <span class=\"ta\">kafa → kafa'a</span>, <span class=\"ta\">mibek → mibeka</span>, <span class=\"ta\">peko → peka</span>."
 ],
 voc:[
  ["naraj","animal"],["rian","chien"],["kafa","cheval"],["apash","oiseau"],["deba","ours"],["juma","renard"],["mibek","souris"],["mezub","vache"],
  ["jekos","mouton"],["pograt","cochon"],["peko","chèvre"],["bahin","poule"],["slarjay","chameau"],["bao","aboyer"],["mio","miauler"],["qrarr","grogner"]
 ],
 ex:[
  ["Rian bao.","Le chien aboie."],
  ["Qara mio an rian qrarr.","Le chat miaule et le chien grogne."],
  ["Ahziss rabi mi kafa'a.","J'ai trois chevaux."],
  ["Slarjay toja da'khe.","Le chameau boit de l'eau."],
  ["Qara oku mibek.","Le chat cherche la souris."],
  ["Deba vaba jaga an zegata.","L'ours est grand et fort."],
  ["Juma dar bahina.","Le renard vole les poules."]
 ],
 quiz:[
  ["« Le cheval » se dit…",["deba","rian","kafa"],2],
  ["Quel animal fait « mio » ?",["qara","rian","mezub"],0],
  ["Pluriel de « rian » (chien) :",["rian'a","riana","rianu"],1],
  ["« Slarjay » est…",["un mouton","un chameau","un oiseau"],1]
 ],
 oral:[
  ["J'ai un chien et deux chats.","Ahziss rabi rian an qo qara'a."],
  ["L'oiseau voit le poisson.","Apash vako marha."],
  ["Le mouton est blanc.","Jekos vaba siirto."]
 ]
},
{
 t:"Petits et jeunes : ja' et ma'",
 but:"Former les petits des animaux et les petites versions des choses.",
 body:[
  "<b>ma'</b> devant un nom désigne le bébé : <span class=\"ta\">ma'khajiit</span> (bébé khajiit), <span class=\"ta\">ma'rian</span> (chiot), <span class=\"ta\">ma'kafa</span> (poulain). C'est le mot <span class=\"ta\">ma</span>, « enfant ».",
  "<b>ja'</b> veut dire « jeune » ou « petit » : <span class=\"ta\">ja'khajiit</span> (jeune Khajiit, chaton), <span class=\"ta\">ja'qara</span> (chaton), mais aussi <span class=\"ta\">ja'paj</span> (cabane, « petite maison »), <span class=\"ta\">ja'khedun</span> (colline, « petite montagne ») et <span class=\"ta\">ja'esush</span> (ruisseau, « petit fleuve »).",
  "À l'inverse, <b>ra'</b> grandit : <span class=\"ta\">shan</span> (plante), <span class=\"ta\">ja'shan</span> (buisson), <span class=\"ta\">ra'shan</span> (arbre)."
 ],
 voc:[
  ["ma'…","bébé (devant un nom)"],["ja'…","jeune, petit (devant un nom)"],["ra'…","grand, fort (devant un nom)"],
  ["ma'khajiit","bébé khajiit"],["ja'khajiit","jeune Khajiit"],["ja'qara","chaton (l'animal)"],["ma'rian","chiot"],["ma'kafa","poulain"],["ma'jekos","agneau"],["droj","garçon"],["iiliten","jeune fille"],
  ["khedun","montagne"],["ja'khedun","colline"],["esush","fleuve"],["ja'esush","ruisseau"],["shan","plante"],["ja'shan","buisson"],["ra'shan","arbre"],["ja'paj","cabane"]
 ],
 ex:[
  ["Ma'khajiit zaigu.","Le bébé khajiit dort."],
  ["Ja'qara mio.","Le chaton miaule."],
  ["Ma'rian heko wo droj.","Le chiot court avec le garçon."],
  ["Iiliten vako ja'khedun.","La jeune fille voit la colline."],
  ["Ahzirr raba ja'paj.","Nous avons une cabane."],
  ["Ra'shan vaba jaga, ja'shan vaba bishu.","L'arbre est grand, le buisson est petit."],
  ["Ma'kafa toja shabar ja'esush.","Le poulain boit dans le ruisseau."]
 ],
 quiz:[
  ["« Ma'rian » veut dire…",["le chien","le chiot","le chaton"],1],
  ["« La colline » (petite montagne) :",["ra'khedun","ma'khedun","ja'khedun"],2],
  ["« L'arbre » se dit…",["ja'shan","ra'shan","shan"],1],
  ["Le bébé du mouton (jekos) :",["ra'jekos","ma'jekos","jekos'ma"],1]
 ],
 oral:[
  ["Le garçon a un chiot.","Droj rabiba ma'rian."],
  ["Le chaton est petit.","Ja'qara vaba bishu."],
  ["Je vois une cabane et un arbre.","Ahziss vako ja'paj an ra'shan."]
 ]
},
{
 t:"À table : la nourriture",
 but:"Nommer ce que l'on mange.",
 body:[
  "Rappel : pas d'article, et pas de « du » ni de « de la ». <span class=\"ta\">Ahziss rito pihalko</span> = je mange du fromage.",
  "<span class=\"ta\">var</span> est un mot précieux pour un Khajiit : il veut dire « sucre », mais aussi « vie ». Un gâteau se dit <span class=\"ta\">varbarij</span>, « pain de sucre ».",
  "Pour dire que l'on aime un plat, on utilise <span class=\"ta\">kefa</span> : <span class=\"ta\">Ahziss kefa shamep</span> = j'aime la soupe."
 ],
 voc:[
  ["pihalko","fromage"],["oeva","œuf"],["shamep","soupe"],["shobi","fruit"],["vobil","pomme"],["quskro","légume"],["shiwah","riz"],["kirma","miel"],
  ["zoth","sel"],["var","sucre ; vie"],["seduv","épice"],["varbarij","gâteau"],["siget","bœuf (la viande)"],["ba'uho","porc (la viande)"],["kisha","bonbon"],["marsho","maïs"]
 ],
 ex:[
  ["Ahziss rito pihalko wo barij.","Je mange du fromage avec du pain."],
  ["Jer boka shamep ?","Tu veux de la soupe ?"],
  ["Ma'a kefa kisha'a.","Les enfants aiment les bonbons."],
  ["Shamep deqe zoth.","La soupe a besoin de sel."],
  ["Ahziss dojtha mi vobila an de oeva'a.","J'achète trois pommes et dix œufs."],
  ["Varbarij vaba zira do.","Le gâteau est très bon."],
  ["Khajiit kefa var.","Le Khajiit aime le sucre."]
 ],
 quiz:[
  ["« Le fromage » se dit…",["kirma","pihalko","quskro"],1],
  ["« Var » veut dire…",["le sel","le riz","le sucre, et aussi la vie"],2],
  ["« Varbarij » veut dire mot à mot…",["petit pain","pain de miel","pain de sucre"],2],
  ["« Je veux du miel » :",["Ahziss kirma boka.","Ahziss boka kirma.","Ahziss boka di kirma."],1]
 ],
 oral:[
  ["J'aime les fruits et les légumes.","Ahziss kefa shoba an quskra."],
  ["Elle mange du riz avec du poisson.","Roj rito shiwah wo marha."],
  ["Le bœuf est bon, le porc est mauvais.","Siget vaba do, ba'uho vaba may'a."]
 ]
},
{
 t:"Boire et goûter",
 but:"Commander à boire et dire quel goût ont les choses.",
 body:[
  "Beaucoup d'adjectifs de goût sont des noms auxquels on ajoute <b>-i</b> : <span class=\"ta\">var</span> (sucre) → <span class=\"ta\">vari</span> (sucré), <span class=\"ta\">zoth</span> (sel) → <span class=\"ta\">zothi</span> (salé), <span class=\"ta\">seduv</span> (épice) → <span class=\"ta\">seduvi</span> (épicé).",
  "De même, <span class=\"ta\">droba</span> (faim) donne <span class=\"ta\">drobi</span> (affamé) et <span class=\"ta\">kerush</span> (soif) donne <span class=\"ta\">kerushi</span> (assoiffé). On peut dire <span class=\"ta\">Ahziss rabi droba</span> ou <span class=\"ta\">Ahziss va drobi</span>.",
  "<span class=\"ta\">kirmavato</span>, l'hydromel, est mot à mot le « vin de miel »."
 ],
 voc:[
  ["jimetu","lait"],["vato","vin"],["pajap","bière"],["kirmavato","hydromel"],["jhakri","thé"],["sronup","jus"],["dujrapo","boisson"],["pavuj","coupe (pour boire)"],
  ["zashto","goûter"],["zashti","délicieux"],["vari","sucré"],["zothi","salé"],["qali","aigre"],["seduvi","épicé"],["drobi","affamé"],["kerushi","assoiffé"]
 ],
 ex:[
  ["Qara toja jimetu.","Le chat boit du lait."],
  ["Ahziss ko boka pavuj di vato.","Je voudrais une coupe de vin."],
  ["Kirmavato vaba vari.","L'hydromel est sucré."],
  ["Ahziss va kerushi.","Je suis assoiffé."],
  ["Zashto jhakri, afa.","Goûte le thé, s'il te plaît."],
  ["Shamep vaba bisha zothi.","La soupe est trop salée."],
  ["Sronup vaba qali.","Le jus est aigre."]
 ],
 quiz:[
  ["« Le lait » se dit…",["pajap","jhakri","jimetu"],2],
  ["« Zothi » vient de « zoth » (sel) et veut dire…",["épicé","sucré","salé"],2],
  ["« Je suis affamé » :",["Ahziss va droba.","Ahziss va drobi.","Ahziss rabi drobi."],1],
  ["« Kirmavato » est fait de…",["eau et épice","miel et vin","lait et sucre"],1]
 ],
 oral:[
  ["Le vin est délicieux.","Vato vaba zashti."],
  ["Le lait est bon pour les enfants.","Jimetu vaba do dorr ma'a."],
  ["Je voudrais du jus.","Ahziss ko boka sronup."]
 ]
},
{
 t:"Les repas",
 but:"Parler des repas de la journée et mettre la table.",
 body:[
  "Les trois repas : <span class=\"ta\">baha</span> le matin, <span class=\"ta\">sotsha</span> à midi, <span class=\"ta\">toj'do</span> le soir. Un repas en général se dit <span class=\"ta\">wajo</span>.",
  "Celui qui fait la cuisine est le <span class=\"ta\">tajiit</span> : c'est <span class=\"ta\">taj</span> (nourriture) et <b>-iit</b>, « celui qui ». Celui qui apporte les plats est le <span class=\"ta\">dantajiit</span>, « celui qui donne la nourriture »."
 ],
 voc:[
  ["baha","petit déjeuner"],["sotsha","déjeuner"],["toj'do","dîner"],["wajo","repas"],["sham","assiette"],["epe","bol"],["aypo","cuillère"],["suskre","fourchette"],
  ["ketud","couteau"],["uwo","marmite"],["alku","bouteille"],["tajiit","cuisinier"],["dantajiit","serveur"],["gira","nourrir"],["womike","mélanger"],["ethaj","verser"]
 ],
 ex:[
  ["Ahzirr rito baha oonpal.","Nous mangeons le petit déjeuner le matin."],
  ["Tajiit ras toj'do.","Le cuisinier fait le dîner."],
  ["Dan ahziss aypo an epe, afa.","Donne-moi une cuillère et un bol, s'il te plaît."],
  ["Dantajiit ethaj vato shabar pavuj.","Le serveur verse le vin dans la coupe."],
  ["Womike shamep shabar uwo.","Mélange la soupe dans la marmite."],
  ["Fado gira ma'a.","La mère nourrit les enfants."],
  ["Ahziss deqe ketud dorr jeke.","J'ai besoin d'un couteau pour la viande."]
 ],
 quiz:[
  ["Le repas du soir :",["sotsha","toj'do","baha"],1],
  ["« Tajiit » veut dire mot à mot…",["celui qui mange","le petit plat","celui de la nourriture : le cuisinier"],2],
  ["« La cuillère » se dit…",["suskre","ketud","aypo"],2],
  ["« Verse l'eau » :",["Gira da'khe.","Womike da'khe.","Ethaj da'khe."],2]
 ],
 oral:[
  ["Le dîner est bon.","Toj'do vaba do."],
  ["J'ai une assiette et une fourchette.","Ahziss rabi sham an suskre."],
  ["Le cuisinier a une grande marmite.","Tajiit rabiba jaga uwo."]
 ]
},
{
 t:"La maison",
 but:"Décrire les pièces et les meubles.",
 body:[
  "<span class=\"ta\">paj</span> est la maison que l'on voit, le bâtiment ; <span class=\"ta\">pana</span> est le chez-soi, le foyer.",
  "Les pièces se forment avec <span class=\"ta\">vos</span> (pièce, chambre) : <span class=\"ta\">tajvos</span> (cuisine, « pièce de la nourriture »), <span class=\"ta\">tagujvos</span> (chambre à coucher, « pièce du lit »), <span class=\"ta\">da'khevos</span> (salle de bain, « pièce de l'eau »).",
  "<span class=\"ta\">bago</span> est à la fois le nom « porte » et le verbe « ouvrir ». Son contraire est <span class=\"ta\">tas</span>, fermer."
 ],
 voc:[
  ["pana","foyer, chez-soi"],["vos","salle, pièce (d'une maison)"],["tajvos","cuisine"],["tagujvos","chambre à coucher"],["da'khevos","salle de bain"],["bago","porte ; ouvrir"],["tas","fermer"],["hi'ijel","fenêtre"],
  ["hagi","mur"],["thzidi","toit"],["jrobi","plancher"],["taguj","lit"],["rhalar","table"],["bofu","chaise"],["voleq","bougie"],["ziwo","clef"]
 ],
 ex:[
  ["Ahziss paj rabiba mi vosa.","Ma maison a trois pièces."],
  ["Bago hi'ijel, afa.","Ouvre la fenêtre, s'il te plaît."],
  ["Tas bago.","Ferme la porte."],
  ["Qara zaigu shabar tagujvos.","Le chat dort dans la chambre."],
  ["Fado vaba shabar tajvos.","La mère est dans la cuisine."],
  ["Kalor vaba ziwo ?","Où est la clef ?"],
  ["Ahziss deqe voleq.","J'ai besoin d'une bougie."]
 ],
 quiz:[
  ["« La cuisine » :",["tagujvos","da'khevos","tajvos"],2],
  ["« Bago » veut dire…",["la porte, et aussi ouvrir","la fenêtre","fermer"],0],
  ["« Ferme la fenêtre » :",["Tas hi'ijel.","Hi'ijel tas.","Bago hi'ijel."],0],
  ["« Pana » désigne…",["le chez-soi, le foyer","le toit","le mur"],0]
 ],
 oral:[
  ["Le lit est grand.","Taguj vaba jaga."],
  ["Où est la salle de bain ?","Kalor vaba da'khevos ?"],
  ["La maison a un toit rouge.","Paj rabiba veth thzidi."]
 ]
},
{
 t:"Les vêtements",
 but:"S'habiller et parler de ce que l'on porte.",
 body:[
  "Porter un vêtement se dit <span class=\"ta\">zwoka</span>. Attention : <span class=\"ta\">zwoka</span> finit par <i>ka</i>, mais c'est bien le présent ; le passé est <span class=\"ta\">zwokaka</span>.",
  "<span class=\"ta\">kathith</span> (habiller) vient de <span class=\"ta\">katha</span> (vêtement) : ajouter <b>-ith</b> à un nom en fait un verbe.",
  "<span class=\"ta\">tenoqami</span>, le gant, est mot à mot le « tissu de main »."
 ],
 voc:[
  ["katha","vêtement"],["budi","chemise"],["kraho","pantalon"],["shuji","robe"],["keshnip","manteau"],["srato","chapeau"],["sotud","botte"],["zwejra","chaussure"],
  ["tenoqami","gant"],["wuzi","châle"],["qami","tissu"],["harir","soie"],["jelwi","bijou"],["zrasharin","anneau"],["zwoka","porter (un vêtement)"],["kathith","habiller"]
 ],
 ex:[
  ["Ahziss zwoka veth budi.","Je porte une chemise rouge."],
  ["Roj zwoka serush shuji.","Elle porte une belle robe."],
  ["Dat vaba dush, traajir jer keshnip.","Il fait froid, prends ton manteau."],
  ["Bajiit baji harir an qami.","Le marchand vend de la soie et du tissu."],
  ["Ahziss deqe ifa sotuda.","J'ai besoin de bottes neuves."],
  ["Fado kathith ma.","La mère habille l'enfant."],
  ["Jer srato vaba jaga.","Ton chapeau est grand."]
 ],
 quiz:[
  ["« Le manteau » se dit…",["keshnip","kraho","wuzi"],0],
  ["« Zwoka » veut dire…",["porter un vêtement","avoir porté","vendre"],0],
  ["« J'ai porté » (passé de zwoka) :",["zwokaka","zwokase","zwoka"],0],
  ["« Tenoqami » (tissu de main) est…",["le gant","l'anneau","la manche"],0]
 ],
 oral:[
  ["Je porte des bottes noires.","Ahziss zwoka morto sotuda."],
  ["Ton anneau est beau.","Jer zrasharin vaba serush."],
  ["Elle achète un chapeau et un châle.","Roj dojtha srato an wuzi."]
 ]
},
{
 t:"La grande famille",
 but:"Présenter toute sa famille, des grands-parents aux cousins.",
 body:[
  "Les grands-parents portent les titres d'honneur khajiit : <span class=\"ta\">dro'ahnurr</span> (grand-père) et <span class=\"ta\">dra'fado</span> (grand-mère). <span class=\"ta\">Dro'</span> et <span class=\"ta\">Dra'</span> se mettent aussi devant le nom d'un ancien que l'on respecte.",
  "<b>ma'</b> rajeunit d'une génération : <span class=\"ta\">ma'jor</span> (petit-fils), <span class=\"ta\">ma'tal</span> (petite-fille).",
  "Se marier se dit <span class=\"ta\">rejizevith</span>, mot à mot « nouer les queues »."
 ],
 voc:[
  ["jor","fils"],["tal","fille (de ses parents)"],["barun","parent"],["tot","mari"],["rotot","épouse"],["dro'ahnurr","grand-père"],["dra'fado","grand-mère"],["ma'jor","petit-fils"],
  ["ma'tal","petite-fille"],["nakom","oncle"],["tenfo","tante"],["kimer","cousin"],["asiit","adulte"],["anziit","ancêtre"],["shir","clan"],["rejizevith","se marier"]
 ],
 ex:[
  ["Ahziss rabi fa jor an qo tala.","J'ai un fils et deux filles."],
  ["Jer dra'fado vaba tarmo.","Ta grand-mère est vieille."],
  ["Ahziss nakom vaba bajiit.","Mon oncle est marchand."],
  ["Roj tot vaba zegata.","Son mari est fort."],
  ["Jaadi rejizevithse ikopal.","Ils se marieront demain."],
  ["Ahzirr shir vaba jaga.","Notre clan est grand."],
  ["Anziit vako ahzirr.","Les ancêtres nous voient."]
 ],
 quiz:[
  ["« Le grand-père » :",["ma'jor","dra'fado","dro'ahnurr"],2],
  ["« Rejizevith » veut dire mot à mot…",["nouer les queues","donner la main","entrer dans la maison"],0],
  ["« La tante » se dit…",["rotot","nakom","tenfo"],2],
  ["« Ma'tal » est…",["la petite sœur","la petite-fille","la mère"],1]
 ],
 oral:[
  ["Mon cousin a deux fils.","Ahziss kimer rabiba qo jora."],
  ["Ma tante et mon oncle.","Ahziss tenfo an ahziss nakom."],
  ["Son épouse est belle.","Jan rotot vaba serush."]
 ]
},
{
 t:"À la taverne",
 but:"Commander, payer et trouver un lit pour la nuit.",
 body:[
  "Tout ce ciel dans une seule soirée. Lis le dialogue à voix haute, puis retiens les petits mots qui changent tout : <span class=\"ta\">pofa</span> (encore), <span class=\"ta\">sabi</span> (déjà), <span class=\"ta\">zath</span> (aussi), <span class=\"ta\">deje</span> (seulement), <span class=\"ta\">bisha</span> (trop). Ils se placent devant le mot qu'ils précisent."
 ],
 dialogue:[
  ["Dantajiit","Dras'kay ! Yosan so'pajali.","Bonjour ! Bienvenue à la taverne."],
  ["Toi","Dras. Ahziss va drobi an kerushi.","Salut. Je suis affamé et assoiffé."],
  ["Dantajiit","Kaaka jer boka rito ?","Que veux-tu manger ?"],
  ["Toi","Shamep wo barij, an pavuj di kirmavato.","De la soupe avec du pain, et une coupe d'hydromel."],
  ["Dantajiit","Jer boka zath vos dorr tenurr ?","Tu veux aussi une chambre pour la nuit ?"],
  ["Toi","Jat. Rik na jaji warith ?","Oui. Combien ça coûte ?"],
  ["Dantajiit","De jaha dorr vos an wajo.","Dix pièces pour la chambre et le repas."],
  ["Toi","Hanoka. Pofa kirmavato, afa !","Marché conclu. Encore de l'hydromel, s'il te plaît !"]
 ],
 voc:[
  ["so'paj","taverne"],["ikepa","auberge"],["zath","aussi"],["pofa","encore, de nouveau"],["sabi","déjà"],["deje","seulement, juste"],
  ["bisha","trop"],["teko'i","plein"],["juna","vide, creux"],["zrajiti","ivre"],["koli","confortable"],["bavto","payer"]
 ],
 ex:[
  ["Ikepa rabiba koli taguja.","L'auberge a des lits confortables."],
  ["Ahziss pavuj vaba juna.","Ma coupe est vide."],
  ["So'paj vaba teko'i.","La taverne est pleine."],
  ["Jan vaba sabi zrajiti.","Il est déjà ivre."],
  ["Ahziss boka deje da'khe.","Je veux seulement de l'eau."],
  ["Pofa pajap, afa.","Encore de la bière, s'il te plaît."],
  ["Ahziss bavtose ikopal.","Je paierai demain."]
 ],
 quiz:[
  ["« Encore du vin » :",["Deje vato.","Pofa vato.","Sabi vato."],1],
  ["« Zath » veut dire…",["aussi","déjà","trop"],0],
  ["« La coupe est pleine » :",["Pavuj vaba juna.","Pavuj vaba koli.","Pavuj vaba teko'i."],2],
  ["« Je paie » :",["Ahziss baji.","Ahziss bago.","Ahziss bavto."],2]
 ],
 oral:[
  ["Je voudrais une chambre pour la nuit.","Ahziss ko boka vos dorr tenurr."],
  ["La bière est trop froide.","Pajap vaba bisha dush."],
  ["Je suis déjà fatigué.","Ahziss va sabi zai."]
 ]
},
// ───────── Troisième ciel : le temps, les nombres et les liens ─────────
{
 t:"Du matin au soir",
 but:"Dire à quel moment de la journée les choses se passent.",
 body:[
  "Beaucoup de moments sont bâtis sur <span class=\"ta\">pal</span> (jour) : <span class=\"ta\">oonpal</span> (matin, « jour tôt »), <span class=\"ta\">kumapal</span> (midi, « milieu du jour »), <span class=\"ta\">lukpal</span> (après-midi, « jour tard »). De même, <span class=\"ta\">kumatenurr</span> est le « milieu de la nuit » : minuit.",
  "Le moment se place au début ou à la fin de la phrase, sans rien devant : <span class=\"ta\">Ahziss zaigu lukpal</span> = je dors l'après-midi.",
  "<span class=\"ta\">zaigoh</span> (se réveiller) est tout simplement <span class=\"ta\">zaigu</span> (dormir) avec la négation : « ne plus dormir »."
 ],
 voc:[
  ["srenaz","aube"],["kumapal","midi"],["lukpal","après-midi"],["balis","crépuscule"],["kumatenurr","minuit"],["oon","tôt"],["luk","tard"],["viha","heure"],
  ["wake","minute"],["wakai","moment, instant"],["vopom","semaine"],["thza","attendre"],["zaigoh","se réveiller"],["bida","commencer"],["hano","finir"]
 ],
 ex:[
  ["Ahziss zaigoh srenaz.","Je me réveille à l'aube."],
  ["Ahzirr rito sotsha kumapal.","Nous mangeons le déjeuner à midi."],
  ["Jer kud bisha luk.","Tu viens trop tard."],
  ["Thza fa wakai, afa.","Attends un moment, s'il te plaît."],
  ["Shothi bida oon.","Le marché commence tôt."],
  ["Ahziss thzaka mi viha'a.","J'ai attendu trois heures."],
  ["Kha'jay vara jobal kumatenurr.","Les lunes sont brillantes à minuit."]
 ],
 quiz:[
  ["« Midi » (milieu du jour) :",["oonpal","kumapal","lukpal"],1],
  ["« Zaigoh » veut dire…",["se réveiller","attendre","s'endormir"],0],
  ["« Tôt » se dit…",["oon","luk","dal"],0],
  ["« J'attends une heure » :",["Ahziss thza fa viha.","Ahziss hano fa viha.","Ahziss thza fa wake."],0]
 ],
 oral:[
  ["Je mange à midi.","Ahziss rito kumapal."],
  ["Il se réveille tard.","Jan zaigoh luk."],
  ["Attends une minute.","Thza fa wake."]
 ]
},
{
 t:"Les sept jours",
 but:"Nommer les jours de la semaine et fixer un rendez-vous.",
 body:[
  "Chaque jour porte le nom de ce qu'il honore, suivi de <span class=\"ta\">pal</span> (jour) : <span class=\"ta\">kha'jaypal</span>, le jour des lunes ; <span class=\"ta\">srenpal</span>, le jour de l'aube ; <span class=\"ta\">azupal</span>, celui d'Azurah ; <span class=\"ta\">khenapal</span>, celui de Khenarthi ; <span class=\"ta\">marapal</span>, celui de Mara ; <span class=\"ta\">alkoshpal</span>, celui d'Alkosh ; <span class=\"ta\">magrupal</span>, le jour du soleil.",
  "Le jour se place en tête de phrase, sans rien devant : <span class=\"ta\">Kha'jaypal, ahziss khi shothali</span> = lundi, je vais au marché.",
  "<span class=\"ta\">suno</span> = avant, <span class=\"ta\">iko</span> = après. Tu les connais déjà dans <span class=\"ta\">sunopal</span> (hier, « avant-jour ») et <span class=\"ta\">ikopal</span> (demain, « après-jour »)."
 ],
 table:[
  ["lundi","kha'jaypal"],["mardi","srenpal"],["mercredi","azupal"],["jeudi","khenapal"],["vendredi","marapal"],["samedi","alkoshpal"],["dimanche","magrupal"]
 ],
 voc:[
  ["kha'jaypal","lundi"],["srenpal","mardi"],["azupal","mercredi"],["khenapal","jeudi"],["marapal","vendredi"],["alkoshpal","samedi"],["magrupal","dimanche"],
  ["mosi","date"],["shazalko","calendrier"],["suno","avant"],["iko","après"],["yato","rencontrer"],["wano","se reposer"]
 ],
 ex:[
  ["Kha'jaypal, ahziss khi shothali.","Lundi, je vais au marché."],
  ["Ahzirr yatose marapal.","Nous nous rencontrerons vendredi."],
  ["Magrupal, ahziss wano.","Dimanche, je me repose."],
  ["Srenpal vaba iko kha'jaypal.","Mardi est après lundi."],
  ["Kaaka pal vaba jajopal ?","Quel jour est-ce aujourd'hui ?"],
  ["Jajopal vaba khenapal.","Aujourd'hui, c'est jeudi."],
  ["Kud suno azupal.","Viens avant mercredi."]
 ],
 quiz:[
  ["« Kha'jaypal » est le jour…",["de l'aube : mardi","du soleil : dimanche","des lunes : lundi"],2],
  ["« Dimanche » (jour du soleil) :",["magrupal","alkoshpal","marapal"],0],
  ["« Après » se dit…",["oon","iko","suno"],1],
  ["« Jeudi, je me repose » :",["Khenapali ahziss wano.","Khenapal, ahziss wano.","Ahziss wano di khenapal."],1]
 ],
 oral:[
  ["Samedi, nous allons à la ville.","Alkoshpal, ahzirr khi jhadatali."],
  ["Je viendrai mardi.","Ahziss kudse srenpal."],
  ["Aujourd'hui, c'est lundi.","Jajopal vaba kha'jaypal."]
 ]
},
{
 t:"Compter plus loin",
 but:"Compter jusqu'au million, classer et partager.",
 body:[
  "Tu connais les nombres jusqu'à cinq. La suite : <span class=\"ta\">sho</span> (6), <span class=\"ta\">ruja</span> (7), <span class=\"ta\">zi</span> (8), <span class=\"ta\">vir</span> (9). Les dizaines ajoutent <b>-de</b> : <span class=\"ta\">vude</span> (50), <span class=\"ta\">shode</span> (60), <span class=\"ta\">rujade</span> (70), <span class=\"ta\">zide</span> (80), <span class=\"ta\">virde</span> (90).",
  "<b>Classer :</b> on ajoute <b>-tu</b> au nombre. <span class=\"ta\">fatu</span> (premier), <span class=\"ta\">qotu</span> (deuxième), <span class=\"ta\">mitu</span> (troisième), <span class=\"ta\">santu</span>, <span class=\"ta\">vutu</span>… jusqu'à <span class=\"ta\">detu</span> (dixième). Le dernier se dit <span class=\"ta\">zedro</span>.",
  "<b>Partager :</b> <span class=\"ta\">aqo</span> = la moitié, <span class=\"ta\">asan</span> = le quart. Un million se dit <span class=\"ta\">kelemep</span>."
 ],
 table:[
  ["6","sho"],["7","ruja"],["8","zi"],["9","vir"],["50","vude"],["60","shode"],["70","rujade"],["80","zide"],["90","virde"],["1 000 000","kelemep"],
  ["premier","fatu"],["deuxième","qotu"],["troisième","mitu"],["quatrième","santu"],["cinquième","vutu"],["dixième","detu"]
 ],
 voc:[
  ["zwo","zéro"],["sho","six"],["ruja","sept"],["zi","huit"],["vir","neuf (le chiffre 9)"],["qode","vingt"],["vude","cinquante"],["kelemep","million"],
  ["fatu","premier"],["qotu","deuxième"],["mitu","troisième"],["zedro","dernier"],["aqo","moitié"],["asan","quart"],["vevmo","nombre"],["okuvo","compter"]
 ],
 ex:[
  ["Ahziss rabi sho qara'a.","J'ai six chats."],
  ["Vopom rabiba ruja pala.","La semaine a sept jours."],
  ["Jajopal vaba mitu pal.","Aujourd'hui, c'est le troisième jour."],
  ["Jer vara fatu.","Tu es le premier."],
  ["Dan ahziss aqo di barij.","Donne-moi la moitié du pain."],
  ["Ma okuvo silla'a.","L'enfant compte les étoiles."],
  ["Jaji warith vude jaha.","Ça coûte cinquante pièces."],
  ["Roj vaba zedro.","Elle est la dernière."]
 ],
 quiz:[
  ["« Huit » :",["zi","sho","vir"],0],
  ["« Le deuxième » :",["qode","qotu","qo"],1],
  ["« Soixante-dix » :",["de ruja","ruja de","rujade"],2],
  ["« La moitié » :",["aqo","asan","vevmo"],0]
 ],
 oral:[
  ["J'ai neuf pièces.","Ahziss rabi vir jaha."],
  ["C'est mon premier jour ici.","Dat vaba ahziss fatu pal etofor."],
  ["Six, sept, huit.","Sho, ruja, zi."]
 ]
},
{
 t:"Les saisons",
 but:"Parler des saisons, des mois et des années.",
 body:[
  "L'année (<span class=\"ta\">shivat</span>) compte quatre saisons : <span class=\"ta\">projle</span>, <span class=\"ta\">letos</span>, <span class=\"ta\">jeh'sen</span> et <span class=\"ta\">zima</span>. Une saison se dit <span class=\"ta\">shivatasan</span>, mot à mot un « quart d'année ».",
  "Les grandes durées se comptent en années : <span class=\"ta\">deshivat</span> (dix ans, une décennie), <span class=\"ta\">jantoshivat</span> (cent ans, un siècle), <span class=\"ta\">keleshivat</span> (mille ans, un millénaire).",
  "<span class=\"ta\">tokono</span> (pendant) est fait de <span class=\"ta\">to</span> (à) et de <span class=\"ta\">kono</span> (le temps, la fois). <span class=\"ta\">adi</span> = jusqu'à, <span class=\"ta\">eta</span> = depuis."
 ],
 voc:[
  ["projle","printemps"],["letos","été"],["jeh'sen","automne"],["zima","hiver"],["shivatasan","saison"],["monkat","mois"],["shivat","an, année"],
  ["deshivat","décennie"],["jantoshivat","siècle"],["keleshivat","millénaire"],["kono","fois ; temps (qui passe)"],["tokono","pendant"],["adi","jusqu'à"],["eta","depuis"]
 ],
 ex:[
  ["Zima vaba dush.","L'hiver est froid."],
  ["Letos vaba fith.","L'été est chaud."],
  ["Shivat rabiba san shivatasana.","L'année a quatre saisons."],
  ["Ahziss kefa projle.","J'aime le printemps."],
  ["Ahziss zaigu tokono zima.","Je dors pendant l'hiver."],
  ["Ahziss thzase adi ikopal.","J'attendrai jusqu'à demain."],
  ["Roj vaba etofor eta mi monkata.","Elle est ici depuis trois mois."],
  ["Fa jantoshivat rabiba janto shivata.","Un siècle a cent ans."]
 ],
 quiz:[
  ["« L'hiver » se dit…",["zima","projle","letos"],0],
  ["« Shivatasan » (un quart d'année) est…",["une saison","une semaine","un mois"],0],
  ["« Depuis deux ans » :",["eta qo shivata","tokono qo shivat","adi qo shivata"],0],
  ["« Jantoshivat » veut dire…",["une décennie","un siècle","un millénaire"],1]
 ],
 oral:[
  ["L'automne est beau.","Jeh'sen vaba serush."],
  ["J'attends depuis un mois.","Ahziss thza eta fa monkat."],
  ["L'année a douze mois.","Shivat rabiba de qo monkata."]
 ]
},
{
 t:"Les douze mois",
 but:"Nommer les mois de l'année khajiit.",
 body:[
  "Les mois khajiit sont ceux de Tamriel, traduits mot à mot. L'année s'ouvre sous <span class=\"ta\">oonsilla</span>, l'« étoile du matin », et se ferme sous <span class=\"ta\">luksilla</span>, l'« étoile du soir ».",
  "Trois mois parlent des graines (<span class=\"ta\">sekil</span>) : <span class=\"ta\">fatu'sekil</span> (la première graine, mars), <span class=\"ta\">kotu'sekil</span> (mai) et <span class=\"ta\">kumatu'sekil</span> (août).",
  "D'autres racontent le temps qu'il fait : <span class=\"ta\">rawlteno</span> (avril) est la « main de pluie », <span class=\"ta\">pajako</span> (septembre) le « feu de la maison », <span class=\"ta\">owaz'ranj</span> (octobre) la « chute de neige »."
 ],
 table:[
  ["janvier (Primétoile)","oonsilla"],["février (Clairciel)","magru'srenaz"],["mars (Semailles)","fatu'sekil"],["avril (Ondepluie)","rawlteno"],
  ["mai (Plantaisons)","kotu'sekil"],["juin (Mi-l'an)","kumashivat"],["juillet (Hautzénith)","magrus'ali'i"],["août (Vifazur)","kumatu'sekil"],
  ["septembre (Âtrefeu)","pajako"],["octobre (Soufflegivre)","owaz'ranj"],["novembre (Sombreciel)","magrus'balis"],["décembre (Soirétoile)","luksilla"]
 ],
 voc:[
  ["oonsilla","janvier"],["magru'srenaz","février"],["fatu'sekil","mars"],["rawlteno","avril"],["kotu'sekil","mai"],["kumashivat","juin"],
  ["magrus'ali'i","juillet"],["kumatu'sekil","août"],["pajako","septembre"],["owaz'ranj","octobre"],["magrus'balis","novembre"],["luksilla","décembre"],["sekil","graine"]
 ],
 ex:[
  ["Oonsilla vaba fatu monkat di shivat.","Janvier est le premier mois de l'année."],
  ["Luksilla vaba zedro monkat.","Décembre est le dernier mois."],
  ["Dat vaba dush tokono owaz'ranj.","Il fait froid en octobre."],
  ["Dat vaba ja'fith tokono rawlteno.","Il fait doux en avril."],
  ["Ahziss kudse tokono pajako.","Je viendrai en septembre."],
  ["Magrus vaba fith tokono magrus'ali'i.","Le soleil est chaud en juillet."],
  ["Kumashivat vaba iko kotu'sekil.","Juin est après mai."]
 ],
 quiz:[
  ["« Oonsilla », l'étoile du matin, est…",["décembre","janvier","juin"],1],
  ["« Pajako » (feu de la maison) :",["septembre","mars","juillet"],0],
  ["Le mois de la « main de pluie » :",["owaz'ranj","rawlteno","luksilla"],1],
  ["« Décembre » (étoile du soir) :",["kumashivat","luksilla","oonsilla"],1]
 ],
 oral:[
  ["Mars est après février.","Fatu'sekil vaba iko magru'srenaz."],
  ["Il fait chaud en août.","Dat vaba fith tokono kumatu'sekil."],
  ["Novembre est froid.","Magrus'balis vaba dush."]
 ]
},
{
 t:"Plus grand, moins cher",
 but:"Comparer les gens et les choses.",
 body:[
  "Pas de terminaison : on place un petit mot <b>devant</b> l'adjectif. <span class=\"ta\">saa</span> = plus, <span class=\"ta\">eso</span> = moins, et <span class=\"ta\">elo</span> = que. <span class=\"ta\">Ahziss va saa jaga elo jer</span> = je suis plus grand que toi.",
  "Pour « le plus » et « le moins », on dit <span class=\"ta\">jai</span> et <span class=\"ta\">esato</span> : <span class=\"ta\">jai serush qara</span> = le plus beau chat.",
  "« Meilleur » se dit simplement « plus bon » : <span class=\"ta\">saa'do</span> ; « le meilleur » : <span class=\"ta\">jai'do</span> ; « pire » : <span class=\"ta\">saa may'a</span>.",
  "<span class=\"ta\">ifu</span> = comme, semblable à ; <span class=\"ta\">tataami</span> = le même ; <span class=\"ta\">tejo</span> = différent."
 ],
 voc:[
  ["saa","plus (devant un adjectif)"],["jai","le plus"],["eso","moins"],["esato","le moins"],["elo","que (pour comparer)"],["saa'do","meilleur"],["jai'do","le meilleur"],["ifu","comme, semblable à"],
  ["tataami","pareil, le même"],["tejo","différent"],["apolt","haut (de taille)"],["suta","long"],["goru","large"],["hokoh","lourd"],["aqir","léger"],["zabish","cher, coûteux"]
 ],
 ex:[
  ["Ahziss va saa jaga elo jer.","Je suis plus grand que toi."],
  ["Jer khelij vaba saa suta elo ahziss khelij.","Ton épée est plus longue que mon épée."],
  ["Deba vaba saa hokoh elo rian.","L'ours est plus lourd que le chien."],
  ["Roj vaba jai serush.","Elle est la plus belle."],
  ["Jaji vaba eso zabish.","C'est moins cher."],
  ["Jer barij vaba saa'do elo ahziss barij.","Ton pain est meilleur que mon pain."],
  ["Ahziss liter vaba ifu ahziss.","Mon frère est comme moi."],
  ["Jer khelij an ahziss khelij vara tataami.","Ton épée et mon épée sont pareilles."]
 ],
 quiz:[
  ["« Plus fort » :",["saa zegata","zegata saa","jai zegata"],0],
  ["« Le plus petit » :",["saa bishu","esato jaga","jai bishu"],2],
  ["« Meilleur » (plus bon) :",["eso do","jai'do","saa'do"],2],
  ["« Plus rapide que moi » :",["saa fede elo ahziss","fede saa elo ahziss","saa fede ahziss"],0]
 ],
 oral:[
  ["Tu es plus fort que moi.","Jer vara saa zegata elo ahziss."],
  ["C'est le meilleur vin.","Dat vaba jai'do vato."],
  ["Le chat est plus léger que le chien.","Qara vaba saa aqir elo rian."]
 ]
},
{
 t:"Dessus, dessous, derrière",
 but:"Dire où se trouvent les choses.",
 body:[
  "Ces mots se placent <b>devant</b> le nom, comme en français : <span class=\"ta\">iso rhalar</span> (sur la table), <span class=\"ta\">vasa taguj</span> (sous le lit), <span class=\"ta\">dena paj</span> (derrière la maison).",
  "Plusieurs sont bâtis sur <span class=\"ta\">seve</span> (côté) : <span class=\"ta\">vaseve</span> (à côté de), <span class=\"ta\">shaseve</span> (à l'intérieur), <span class=\"ta\">ovseve</span> (à l'extérieur).",
  "<span class=\"ta\">iso</span> veut dire « sur », mais aussi « court » quand il est adjectif : <span class=\"ta\">iso zeva</span>, une queue courte."
 ],
 voc:[
  ["iso","sur ; court"],["vasa","sous"],["dena","derrière"],["nik","l'avant, le devant"],["vaseve","à côté de"],["vakiz","entre"],["kranaj","près de"],["valah","loin (de)"],
  ["shaseve","à l'intérieur, dedans"],["ovseve","à l'extérieur, dehors"],["vado","au-dessus de"],["ba'zrasha","autour de"],["nuruj","gauche"],["felor","droite"],["kowi","tout droit"],["seve","côté"]
 ],
 ex:[
  ["Jabo vaba iso rhalar.","Le livre est sur la table."],
  ["Qara vaba vasa taguj.","Le chat est sous le lit."],
  ["Rian zaigu dena paj.","Le chien dort derrière la maison."],
  ["Shothi vaba kranaj esush.","Le marché est près du fleuve."],
  ["Ahziss paj vaba vakiz qo ra'shana.","Ma maison est entre deux arbres."],
  ["Ma'a vara ovseve.","Les enfants sont dehors."],
  ["Khi felor.","Va à droite."],
  ["Apash vaba vado paj.","L'oiseau est au-dessus de la maison."]
 ],
 quiz:[
  ["« Sous la table » :",["rhalar vasa","iso rhalar","vasa rhalar"],2],
  ["« Derrière » se dit…",["vado","dena","nik"],1],
  ["« Dehors » :",["shaseve","vaseve","ovseve"],2],
  ["« La gauche » :",["kowi","nuruj","felor"],1]
 ],
 oral:[
  ["La clef est sur le lit.","Ziwo vaba iso taguj."],
  ["Je suis près de la porte.","Ahziss va kranaj bago."],
  ["Viens à côté de moi.","Kud vaseve ahziss."]
 ]
},
{
 t:"Nord, sud, est, ouest",
 but:"S'orienter et indiquer un chemin.",
 body:[
  "Les quatre directions : <span class=\"ta\">tasmi</span> (nord), <span class=\"ta\">zede</span> (sud), <span class=\"ta\">obe</span> (est), <span class=\"ta\">gatru</span> (ouest). Pour dire « vers le nord », on ajoute <b>-ali</b> après avoir retiré la voyelle finale : <span class=\"ta\">tasmali</span>, <span class=\"ta\">zedali</span>, <span class=\"ta\">obali</span>, <span class=\"ta\">gatrali</span>.",
  "Les Nordiques se disent d'ailleurs <span class=\"ta\">tasmiit</span> : « ceux du nord ».",
  "<span class=\"ta\">etru</span> = à travers, <span class=\"ta\">mir</span> = au-delà de, <span class=\"ta\">tuj</span> = au sommet de, <span class=\"ta\">ihaz</span> = parmi."
 ],
 voc:[
  ["tasmi","nord"],["zede","sud"],["obe","est (la direction)"],["gatru","ouest"],["etru","à travers"],["mir","au-delà de"],["tuj","au sommet de"],["ihaz","parmi"],
  ["kuma","milieu"],["ovo","sommet, dessus"],["thzoli","bas, fond"],["sahaala","au loin"],["draqo","chemin, sentier"],["khivado","traverser"],["mavos","suivre"],["viti","perdu, égaré"]
 ],
 ex:[
  ["Ahzirr khi tasmali.","Nous allons vers le nord."],
  ["Jhadat vaba zede di khedun.","La ville est au sud de la montagne."],
  ["Mavos draqo.","Suis le chemin."],
  ["Ahziss va viti.","Je suis perdu."],
  ["Ahzirr khivado esush.","Nous traversons le fleuve."],
  ["Paj vaba tuj ja'khedun.","La maison est au sommet de la colline."],
  ["Jaadi iit etru jhadat.","Ils marchent à travers la ville."],
  ["Shothi vaba shabar kuma di jhadat.","Le marché est au milieu de la ville."]
 ],
 quiz:[
  ["« Le sud » :",["obe","tasmi","zede"],2],
  ["« Vers l'ouest » :",["gatru wo","gatruiitay","gatrali"],2],
  ["« Je suis perdu » :",["Ahziss va valah.","Ahziss va viti.","Ahziss va kuma."],1],
  ["« Suis-moi » :",["Mavos ahziss.","Khivado ahziss.","Ahziss mavos."],0]
 ],
 oral:[
  ["Nous allons vers l'est.","Ahzirr khi obali."],
  ["Le chemin est long.","Draqo vaba suta."],
  ["Traverse la ville.","Khivado jhadat."]
 ]
},
{
 t:"Pouvoir, devoir, essayer",
 but:"Dire ce qui est possible, permis ou obligatoire.",
 body:[
  "Ces verbes se placent devant un autre verbe, qui garde sa forme de base : <span class=\"ta\">Ahziss dej kud</span> (je peux venir), <span class=\"ta\">Jer yuj zaigu</span> (tu dois dormir).",
  "<span class=\"ta\">dej</span> = pouvoir, être capable ; <span class=\"ta\">yuj</span> = devoir, être obligé ; <span class=\"ta\">aso</span> = « devrait », pour un conseil ; <span class=\"ta\">kiz</span> = avoir la permission, ou « il se peut que ».",
  "La négation suit la règle : <span class=\"ta\">dejoh</span> (ne pas pouvoir), <span class=\"ta\">yujoh</span> (ne pas devoir). Au passé : <span class=\"ta\">dejka</span> (pouvait)."
 ],
 voc:[
  ["dej","pouvoir"],["yuj","devoir (être obligé)"],["aso","devrait (conseil)"],["kiz","avoir la permission de"],["velk","devoir (de l'argent)"],["wala","essayer"],["alsa","permettre"],["ramo","interdire"],
  ["rami","interdit"],["hodi","possible"],["hodoh","impossible"],["saba","difficile"],["baso","simple, facile"],["kiva","peut-être"],["zavi","certainement"],["mutemi","probablement"]
 ],
 ex:[
  ["Ahziss dej kud ikopal.","Je peux venir demain."],
  ["Jer yuj zaigu.","Tu dois dormir."],
  ["Jer aso rito.","Tu devrais manger."],
  ["Ahziss dejoh vako.","Je ne peux pas voir."],
  ["Jaji vaba rami etofor.","C'est interdit ici."],
  ["Wala pofa.","Essaie encore."],
  ["Kiva jan kudse.","Peut-être qu'il viendra."],
  ["Ta'agra naba saba.","Le ta'agra n'est pas difficile."],
  ["Jer velk ahziss de jaha.","Tu me dois dix pièces."]
 ],
 quiz:[
  ["« Je peux manger » :",["Ahziss dej rito.","Ahziss dej ritoka.","Ahziss rito dej."],0],
  ["« Tu dois venir » :",["Jer yuj kud.","Jer wala kud.","Jer kiz kud."],0],
  ["« Je ne peux pas » :",["Ahziss dejoh.","Ahziss dej dov.","Ahziss na dej."],0],
  ["« C'est impossible » :",["Dat vaba rami.","Dat vaba hodoh.","Dat vaba hodi."],1]
 ],
 oral:[
  ["Je ne peux pas dormir.","Ahziss dejoh zaigu."],
  ["Tu dois essayer.","Jer yuj wala."],
  ["C'est possible.","Dat vaba hodi."]
 ]
},
{
 t:"Mais, ou, donc, parce que",
 but:"Construire des phrases plus longues.",
 body:[
  "Les mots de liaison se placent comme en français, entre les deux morceaux de la phrase : <span class=\"ta\">Ahziss boka kud, bo ahziss dejoh</span> = je veux venir, mais je ne peux pas.",
  "<span class=\"ta\">ike</span> (si) ouvre une condition : <span class=\"ta\">Ike jer kud, ahziss ritose wo jer</span> = si tu viens, je mangerai avec toi.",
  "<span class=\"ta\">zato</span> répond à <span class=\"ta\">kador</span> : <span class=\"ta\">Kador jer zaigu ? Zato ahziss va zai.</span> (Pourquoi dors-tu ? Parce que je suis fatigué.)"
 ],
 voc:[
  ["bo","mais"],["yo","ou"],["zato","parce que, car"],["ike","si"],["opa","donc"],["arra","puis, alors"],["bade","pourtant"],
  ["hata","même (pour insister)"],["sik","sauf"],["kerov","sans"],["yesho","encore (jusqu'à maintenant)"],["eja","à propos de, environ"],["akrai","contre"],["thzuvith","malgré"]
 ],
 ex:[
  ["Ahziss boka kud, bo ahziss dejoh.","Je veux venir, mais je ne peux pas."],
  ["Jer boka vato yo pajap ?","Tu veux du vin ou de la bière ?"],
  ["Ahziss zaigu zato ahziss va zai.","Je dors parce que je suis fatigué."],
  ["Ike jer kud, ahziss ritose wo jer.","Si tu viens, je mangerai avec toi."],
  ["Ahziss rito, arra ahziss zaigu.","Je mange, puis je dors."],
  ["Jan vaba tarmo, bade jan vaba zegata.","Il est vieux, pourtant il est fort."],
  ["Ahziss toja jhakri kerov var.","Je bois du thé sans sucre."],
  ["Jan vaba yesho etofor.","Il est encore ici."],
  ["Ahziss raboh jah, opa ahziss dojthoh.","Je n'ai pas d'argent, donc je n'achète pas."]
 ],
 quiz:[
  ["« Mais » se dit…",["yo","bo","opa"],1],
  ["« Parce que » :",["ike","kador","zato"],2],
  ["« Du thé ou du lait ? » :",["Jhakri yo jimetu ?","Jhakri an jimetu ?","Jhakri bo jimetu ?"],0],
  ["« Sans » se dit…",["wo","kerov","sik"],1]
 ],
 oral:[
  ["Je suis fatigué, mais je marche.","Ahziss va zai, bo ahziss iit."],
  ["Si tu veux, viens.","Ike jer boka, kud."],
  ["Du pain sans sel.","Barij kerov zoth."]
 ]
},
{
 t:"Ceci, quelqu'un, rien",
 but:"Montrer du doigt et parler sans nommer.",
 body:[
  "<b>Montrer :</b> <span class=\"ta\">jajo</span> (ceci, ce…-ci), <span class=\"ta\">jaji</span> (cela, ce…-là), et au pluriel <span class=\"ta\">jaja</span> (ceux-ci) et <span class=\"ta\">jajia</span> (ceux-là). Devant un nom : <span class=\"ta\">jajo khelij</span> = cette épée.",
  "<b>Quelqu'un, quelque chose :</b> avec <span class=\"ta\">ega</span> (quelque). <span class=\"ta\">egahz</span> = quelqu'un (<span class=\"ta\">ahz</span>, une personne), <span class=\"ta\">egasatil</span> = quelque chose (<span class=\"ta\">satil</span>, une chose), <span class=\"ta\">egakona</span> = parfois (« quelques fois »).",
  "<b>Personne, rien :</b> <span class=\"ta\">dovahz</span> (« aucune personne ») et <span class=\"ta\">zwonil</span>. Le verbe reste positif : <span class=\"ta\">Dovahz kor</span>, personne ne sait.",
  "<span class=\"ta\">skra'il</span> = tout ; <span class=\"ta\">raj</span> = chaque ; <span class=\"ta\">na</span> = beaucoup de. C'est ce <span class=\"ta\">na</span> que tu connais dans <span class=\"ta\">rik na</span>, « combien »."
 ],
 voc:[
  ["jajo","ceci, ce…-ci"],["jaji","cela, ce…-là"],["jaja","ceux-ci, ces…-ci"],["jajia","ceux-là, ces…-là"],["ega","quelque, quelques"],["egahz","quelqu'un"],["egasatil","quelque chose"],["egakona","parfois"],
  ["ahz","une personne"],["satil","chose"],["dovahz","personne, nul"],["zwonil","rien"],["skra'il","tout (toute chose)"],["raj","chaque"],["na","beaucoup (de) ; aussi « ne suis pas »"],["vago","autre"]
 ],
 ex:[
  ["Jajo khelij vaba ahziss.","Cette épée est à moi."],
  ["Ahziss boka jajo, dov jaji.","Je veux ceci, pas cela."],
  ["Egahz kud.","Quelqu'un vient."],
  ["Ahziss vako egasatil.","Je vois quelque chose."],
  ["Dovahz kor.","Personne ne sait."],
  ["Ahziss rabi zwonil.","Je n'ai rien."],
  ["Jan kor skra'il.","Il sait tout."],
  ["Raj pal, ahziss iit.","Chaque jour, je marche."],
  ["Jer raba na trevana.","Tu as beaucoup d'amis."],
  ["Egakona, ahziss rito marha.","Parfois, je mange du poisson."]
 ],
 quiz:[
  ["« Cette maison » (ici) :",["jajo paj","paj jajo","jaja paj"],0],
  ["« Quelqu'un » :",["dovahz","egahz","egasatil"],1],
  ["« Rien » :",["zwonil","skra'il","satil"],0],
  ["« Personne ne vient » :",["Zwonil kud.","Egahz kudoh.","Dovahz kud."],2]
 ],
 oral:[
  ["Je veux quelque chose.","Ahziss boka egasatil."],
  ["Ces chats sont beaux.","Jaja qara'a vara serush."],
  ["Tout est bon.","Skra'il vaba do."]
 ]
},
{
 t:"Le rendez-vous",
 but:"Inviter un ami, fixer un jour et expliquer le chemin.",
 body:[
  "Tout ce ciel dans une conversation : les jours, les lieux, pouvoir et devoir. Remarque <span class=\"ta\">Adi alkoshpal !</span>, mot à mot « jusqu'à samedi ! » : c'est la façon de dire « à samedi ! »."
 ],
 dialogue:[
  ["Trevan","Dras ! Jer dej kud ahziss panali marapal ?","Salut ! Tu peux venir chez moi vendredi ?"],
  ["Toi","Marapal, ahziss dejoh. Kiva alkoshpal ?","Vendredi, je ne peux pas. Peut-être samedi ?"],
  ["Trevan","Jat, alkoshpal lukpal. Jer kor kalor vaba ahziss paj ?","Oui, samedi après-midi. Tu sais où est ma maison ?"],
  ["Toi","Dov. Dat vaba kranaj shothi ?","Non. C'est près du marché ?"],
  ["Trevan","Dat vaba dena shothi, vaseve jaga ra'shan.","C'est derrière le marché, à côté du grand arbre."],
  ["Toi","Do. Ahziss durase vato.","Bien. J'apporterai du vin."],
  ["Trevan","Dura zath jer roliter, ike roj boka.","Amène aussi ta sœur, si elle veut."],
  ["Toi","Jat. Adi alkoshpal !","Oui. À samedi !"]
 ],
 voc:[
  ["dura","apporter, amener"],["yasi","arriver"],["gada","partir"],["derod","rentrer, revenir"],["maal","rester"],["dok","arrêter, s'arrêter"],
  ["fifeh'rai","se dépêcher"],["labak","passer"],["yosanith","accueillir"],["idra","offrir"],["sarefi","cadeau"],["tonsh","remercier"]
 ],
 ex:[
  ["Ahziss yasise alkoshpal lukpal.","J'arriverai samedi après-midi."],
  ["Jan gadaka sunopal.","Il est parti hier."],
  ["Derod suno tenurr.","Rentre avant la nuit."],
  ["Maal wo ahziss.","Reste avec moi."],
  ["Fifeh'rai, ahzirr vara luk !","Dépêche-toi, nous sommes en retard !"],
  ["Ahziss dura sarefi dorr jer fado.","J'apporte un cadeau pour ta mère."],
  ["Ahzirr yosanith jer.","Nous t'accueillons."],
  ["Dok etofor.","Arrête-toi ici."],
  ["Ahziss tonsh jer.","Je te remercie."]
 ],
 quiz:[
  ["« Partir » se dit…",["yasi","maal","gada"],2],
  ["« Reste ici » :",["Derod etofor.","Dok etofa.","Maal etofor."],2],
  ["« J'apporterai » :",["Ahziss durase.","Ahziss duraka.","Ahziss ko dura."],0],
  ["« À samedi ! » (jusqu'à samedi) :",["Eta alkoshpal !","Adi alkoshpal !","Suno alkoshpal !"],1]
 ],
 oral:[
  ["Je pars demain matin.","Ahziss gada ikopal oonpal."],
  ["Il arrivera avant midi.","Jan yasise suno kumapal."],
  ["Apporte du pain, s'il te plaît.","Dura barij, afa."]
 ]
},
// ───────── Quatrième ciel : Tamriel, ses terres, ses peuples et ses dieux ─────────
{
 t:"La nature et les paysages",
 but:"Décrire les terres que traverse la caravane.",
 body:[
  "<span class=\"ta\">khaj</span> veut dire à la fois « désert » et « sable ». Avec <b>-iit</b> (celui qui…), on obtient <span class=\"ta\">khajiit</span> : « celui du désert ». Tu connais déjà son pluriel dans <span class=\"ta\">ja'fith khaja</span>, « sables chauds ».",
  "Le pluriel suit la règle : <span class=\"ta\">tomir</span> → <span class=\"ta\">tomira</span> (îles), <span class=\"ta\">lesoge</span> → <span class=\"ta\">lesoga</span> (lacs), <span class=\"ta\">vana</span> → <span class=\"ta\">vana'a</span> (forêts).",
  "Une exception à retenir : <span class=\"ta\">kalshan</span> (fleur) ne change pas au pluriel. <span class=\"ta\">Fa kalshan</span>, une fleur ; <span class=\"ta\">de kalshan</span>, dix fleurs."
 ],
 voc:[
  ["o'hama","nature"],["nirni","monde"],["oro","terre, territoire"],["ayath","ciel"],["vana","forêt"],["khaj","désert ; sable"],["marr","mer"],["lesoge","lac"],
  ["tomir","île"],["lozwe","vallée"],["kebarr","canyon, gorge"],["basik","grotte"],["kalmir","plage"],["kethba","pierre"],["shenjhihi","herbe"],["kalshan","fleur"]
 ],
 ex:[
  ["Vana vaba jaga an mor.","La forêt est grande et sombre."],
  ["Ahzirr iit etru khaj.","Nous marchons à travers le désert."],
  ["Marr vaba dirun.","La mer est bleue."],
  ["Lesoge rabiba mi tomira.","Le lac a trois îles."],
  ["Qara zaigu iso fith kethba.","Le chat dort sur la pierre chaude."],
  ["Kalshan vara serush tokono projle.","Les fleurs sont belles au printemps."],
  ["Deba zaigu shabar basik.","L'ours dort dans la grotte."],
  ["Ma'a heko iso kalmir.","Les enfants courent sur la plage."],
  ["Nirni vaba jaga.","Le monde est grand."],
  ["Esush labak shabar lozwe.","Le fleuve passe dans la vallée."]
 ],
 quiz:[
  ["« Khaj » veut dire…",["le désert et le sable","la forêt et l'herbe","la mer et le lac"],0],
  ["« Dix fleurs » :",["de kalshan'a","de kalshana","de kalshan"],2],
  ["« Une île » :",["kebarr","tomir","lozwe"],1],
  ["« Dans la grotte » :",["iso basik","shabar basik","basik shabar"],1]
 ],
 oral:[
  ["La forêt est verte.","Vana vaba hejta."],
  ["Je vois la mer.","Ahziss vako marr."],
  ["Le désert est chaud.","Khaj vaba fith."]
 ]
},
{
 t:"Le temps qu'il fait",
 but:"Parler de la pluie, du vent et du beau temps.",
 body:[
  "Pour dire qu'il pleut ou qu'il neige, on ajoute <b>-ith</b> au nom, et le sujet est <span class=\"ta\">dat</span> : <span class=\"ta\">rawl</span> (la pluie) → <span class=\"ta\">Dat rawlith</span> (il pleut) ; <span class=\"ta\">owaz</span> (la neige) → <span class=\"ta\">Dat owazith</span> (il neige).",
  "Pour l'adjectif, on ajoute <b>-i</b> : <span class=\"ta\">bulut</span> (nuage) → <span class=\"ta\">buluti</span> (nuageux), <span class=\"ta\">zhan</span> (vent) → <span class=\"ta\">zhani</span> (venteux). De même <span class=\"ta\">rawli</span> (pluvieux), <span class=\"ta\">owazi</span> (enneigé), <span class=\"ta\">badabi</span> (brumeux).",
  "<span class=\"ta\">ayathra</span>, le temps qu'il fait, est mot à mot « l'esprit du ciel ». Et avec <span class=\"ta\">ja'</span> (petit), le froid devient frais : <span class=\"ta\">ja'dush</span>."
 ],
 voc:[
  ["ayathra","temps (qu'il fait), météo"],["rawl","pluie"],["rawlith","pleuvoir"],["owaz","neige"],["owazith","neiger"],["zhan","vent"],["torfo","tempête"],["bulut","nuage"],
  ["badab","brouillard"],["goorra","tonnerre"],["gasiiq","éclair, foudre"],["kria","glace"],["divi","mouillé"],["sukha","sec"],["buluti","nuageux"],["zhani","venteux"]
 ],
 ex:[
  ["Dat rawlith jajopal.","Il pleut aujourd'hui."],
  ["Dat owazith tokono zima.","Il neige en hiver."],
  ["Zhan vaba dush.","Le vent est froid."],
  ["Ayath vaba buluti.","Le ciel est nuageux."],
  ["Ahziss vako gasiiq an aro goorra.","Je vois l'éclair et j'entends le tonnerre."],
  ["Fa torfo kud gatriitay.","Une tempête vient de l'ouest."],
  ["Ahziss sej vaba divi.","Ma fourrure est mouillée."],
  ["Rik vaba ayathra ?","Quel temps fait-il ?"],
  ["Kria vaba zira dush.","La glace est très froide."],
  ["Jijri vaba sukha.","Le sol est sec."]
 ],
 quiz:[
  ["« Il pleut » :",["Dat owazith.","Dat rawl.","Dat rawlith."],2],
  ["« Buluti » veut dire…",["venteux","mouillé","nuageux"],2],
  ["« Le tonnerre » :",["gasiiq","torfo","goorra"],2],
  ["« Quel temps fait-il ? » :",["Rik vaba ayathra ?","Kaaka vaba ayath ?","Rik na ayathra ?"],0]
 ],
 oral:[
  ["Il neige sur la montagne.","Dat owazith iso khedun."],
  ["Le vent est fort.","Zhan vaba zegata."],
  ["La pluie est froide.","Rawl vaba dush."]
 ]
},
{
 t:"En ville",
 but:"Trouver son chemin entre les bâtiments d'une ville.",
 body:[
  "Beaucoup de bâtiments sont des « maisons », avec <span class=\"ta\">paj</span> à la fin : <span class=\"ta\">jabopaj</span> (la maison des livres : la bibliothèque), <span class=\"ta\">jahpaj</span> (la maison de l'argent : la banque), <span class=\"ta\">delapaj</span> (la maison où l'on apprend : l'école), <span class=\"ta\">ketepaj</span> (la prison). Tu connais déjà <span class=\"ta\">so'paj</span>, la taverne.",
  "<span class=\"ta\">tarj</span> veut dire « puissance » : <span class=\"ta\">tarjipaj</span> est la maison puissante, le palais ; <span class=\"ta\">tarjhadat</span> est la ville puissante, la capitale.",
  "Du plus petit au plus grand : <span class=\"ta\">shezov</span> (village), <span class=\"ta\">kojod</span> (bourg), <span class=\"ta\">jhadat</span> (ville), <span class=\"ta\">tarjhadat</span> (capitale)."
 ],
 voc:[
  ["kojod","bourg, petite ville"],["shezov","village"],["tarjhadat","capitale"],["dun","bâtiment"],["fash","boutique"],["jabopaj","bibliothèque"],["jahpaj","banque"],["delapaj","école"],
  ["tarjipaj","palais"],["zalkavi","temple"],["ketepaj","prison"],["fasiiri","tour"],["pojtri","pont"],["jana","jardin"],["kojoz","coin (de rue)"],["jakakan","foule"]
 ],
 ex:[
  ["Tarjhadat vaba zira jaga.","La capitale est très grande."],
  ["Ahziss dela shabar delapaj.","J'apprends à l'école."],
  ["Jabopaj rabiba kele jaba.","La bibliothèque a mille livres."],
  ["Dariit vaba shabar ketepaj.","Le voleur est en prison."],
  ["Fash vaba kranaj pojtri.","La boutique est près du pont."],
  ["Ahzirr khivado pojtri.","Nous traversons le pont."],
  ["Jakakan vaba jaga shabar shothi.","La foule est grande au marché."],
  ["Zalkavi vaba vaseve tarjipaj.","Le temple est à côté du palais."],
  ["Shezov vaba bishu, bo serush.","Le village est petit, mais beau."],
  ["Fasiiri vaba saa apolt elo paj.","La tour est plus haute que la maison."]
 ],
 quiz:[
  ["« Jabopaj », la maison des livres, est…",["la banque","la bibliothèque","l'école"],1],
  ["« La prison » :",["tarjipaj","ketepaj","jahpaj"],1],
  ["« Un village » :",["shezov","kojod","dun"],0],
  ["« Le pont » :",["kojoz","pojtri","fasiiri"],1]
 ],
 oral:[
  ["Je vais à la banque.","Ahziss khi jahpajali."],
  ["Le palais est beau.","Tarjipaj vaba serush."],
  ["Le jardin est derrière le temple.","Jana vaba dena zalkavi."]
 ]
},
{
 t:"Les métiers",
 but:"Dire ce que chacun fait pour gagner sa vie.",
 body:[
  "La terminaison <b>-iit</b> veut dire « celui qui… ». On l'ajoute à un nom ou à un verbe, après avoir retiré la voyelle finale : <span class=\"ta\">barij</span> (pain) → <span class=\"ta\">barijiit</span> (boulanger) ; <span class=\"ta\">jeke</span> (viande) → <span class=\"ta\">jekiit</span> (boucher) ; <span class=\"ta\">budi</span> (chemise) → <span class=\"ta\">budiit</span> (tailleur) ; <span class=\"ta\">zrish</span> (travailler) → <span class=\"ta\">zrishiit</span> (ouvrier).",
  "Tu en connais déjà : <span class=\"ta\">bajiit</span> (celui qui vend), <span class=\"ta\">dariit</span> (celui qui vole), <span class=\"ta\">tajiit</span> (celui de la nourriture).",
  "Les mots en <b>-iit</b> ne changent pas au pluriel : <span class=\"ta\">fa drelkiit</span>, un forgeron ; <span class=\"ta\">mi drelkiit</span>, trois forgerons.",
  "Une exception : le fermier se dit <span class=\"ta\">famer</span>."
 ],
 voc:[
  ["zrish","travailler"],["zrishna","travail, métier"],["zrishiit","ouvrier, travailleur"],["barijiit","boulanger"],["jekiit","boucher"],["sojiit","brasseur"],["drelkiit","forgeron"],["budiit","tailleur"],
  ["duniit","bâtisseur, maçon"],["famer","fermier"],["hirsiniit","chasseur"],["korniit","maître, professeur"],["deliit","élève, étudiant"],["putujiit","peintre"],["kaliit","artiste"],["eksiit","réparateur"]
 ],
 ex:[
  ["Barijiit ras barij.","Le boulanger fait le pain."],
  ["Drelkiit ras fa khelij.","Le forgeron fait une épée."],
  ["Ahziss fado vaba budiit.","Ma mère est tailleuse."],
  ["Famer zrish raj pal.","Le fermier travaille chaque jour."],
  ["Kaaka vaba jer zrishna ?","Quel est ton métier ?"],
  ["Ahziss va hirsiniit.","Je suis chasseur."],
  ["Mi duniit ras fa paj.","Trois bâtisseurs font une maison."],
  ["Deliit aro korniit.","L'élève écoute le maître."],
  ["Sojiit baji pajap.","Le brasseur vend de la bière."],
  ["Ahziss zrishoh jajopal.","Je ne travaille pas aujourd'hui."]
 ],
 quiz:[
  ["« Barijiit » (celui du pain) est…",["le boulanger","le boucher","le brasseur"],0],
  ["« Deux forgerons » :",["qo drelkiit'a","qo drelkiita","qo drelkiit"],2],
  ["« Je travaille » :",["Ahziss zrishna.","Ahziss zrishiit.","Ahziss zrish."],2],
  ["« Le fermier » :",["famer","duniit","eksiit"],0]
 ],
 oral:[
  ["Mon père est boucher.","Ahziss ahnurr vaba jekiit."],
  ["Le peintre travaille.","Putujiit zrish."],
  ["Je suis élève.","Ahziss va deliit."]
 ]
},
{
 t:"La caravane",
 but:"Voyager, camper et porter ses marchandises.",
 body:[
  "Les Khajiits parcourent Tamriel en <span class=\"ta\">za'yar</span> (caravane). Celui qui la mène est le <span class=\"ta\">za'yariit</span>.",
  "Avec <b>-ith</b>, un nom devient un verbe : <span class=\"ta\">khisro</span> (voyage) → <span class=\"ta\">khisrith</span> (voyager) ; <span class=\"ta\">kego</span> (camp) → <span class=\"ta\">kegith</span> (camper).",
  "<span class=\"ta\">akenibi</span>, la torche, est un « bâton de feu » : <span class=\"ta\">ako</span> (feu) et <span class=\"ta\">kenibi</span> (bâton). Et <span class=\"ta\">valana</span> (distance) vient de <span class=\"ta\">valah</span> (loin)."
 ],
 voc:[
  ["za'yar","caravane"],["za'yariit","caravanier"],["khisro","voyage"],["khisrith","voyager"],["kego","camp, campement"],["kegith","camper"],["kehpo","tente"],["jindu","carte (du pays)"],
  ["hovep","sac"],["hefe","boîte, caisse"],["jhako","marchandise"],["shapa","selle"],["kame","chevaucher, monter (un animal)"],["torewah","porter (une charge)"],["akenibi","torche"],["valana","distance"]
 ],
 ex:[
  ["Za'yar gada srenaz.","La caravane part à l'aube."],
  ["Ahzirr kegith kranaj esush.","Nous campons près du fleuve."],
  ["Khisro vaba suta.","Le voyage est long."],
  ["Slarjay torewah jhaka.","Le chameau porte les marchandises."],
  ["Ahziss kame fa kafa.","Je monte un cheval."],
  ["Dan ahziss jindu, afa.","Donne-moi la carte, s'il te plaît."],
  ["Ahziss kehpo vaba bishu.","Ma tente est petite."],
  ["Za'yariit kor wodro.","Le caravanier connaît la route."],
  ["Kaaka vaba shabar jer hovep ?","Qu'y a-t-il dans ton sac ?"],
  ["Ahzirr khisrith Elsweyrali.","Nous voyageons vers Elsweyr."]
 ],
 quiz:[
  ["« Za'yariit » est…",["le campement","le caravanier","la caravane"],1],
  ["« Camper » :",["kegith","kego","kehpo"],0],
  ["« Akenibi », le « bâton de feu », est…",["une torche","une selle","une tente"],0],
  ["« Le voyage est long » :",["Khisro vaba suta.","Khisro vaba valana.","Khisrith vaba suta."],0]
 ],
 oral:[
  ["La caravane arrivera demain.","Za'yar yasise ikopal."],
  ["Je porte un sac.","Ahziss torewah fa hovep."],
  ["Nous campons ici.","Ahzirr kegith etofor."]
 ]
},
{
 t:"Armes et armures",
 but:"Nommer ce que porte un guerrier.",
 body:[
  "Beaucoup d'armes ont un nom imagé. <span class=\"ta\">sutakhrass</span>, la lance, est une « longue griffe » : <span class=\"ta\">suta</span> et <span class=\"ta\">khrass</span>. <span class=\"ta\">rak'takji</span>, la masse d'armes, est un « marteau de combat ».",
  "<span class=\"ta\">ra'</span> (grand, fort) fait de <span class=\"ta\">hara</span> (le fer) le <span class=\"ta\">ra'hara</span> : l'acier. Et <span class=\"ta\">ja'</span> (petit) fait de <span class=\"ta\">balto</span> (la hache) la <span class=\"ta\">ja'balto</span> : la hachette.",
  "La matière se place devant l'objet, comme un adjectif : <span class=\"ta\">ra'hara tedri</span>, une armure d'acier."
 ],
 voc:[
  ["epal","arme"],["tedri","armure"],["shutedri","cuirasse"],["qedin","bouclier"],["buno","arc"],["sahim","flèche"],["balto","hache"],["ja'balto","hachette"],
  ["takji","marteau"],["rak'takji","masse d'armes"],["sutakhrass","lance"],["hara","fer"],["ra'hara","acier"],["drelka","métal"],["krakil","tranchant, aiguisé"],["dran","émoussé"]
 ],
 ex:[
  ["Ahziss khelij vaba krakil.","Mon épée est tranchante."],
  ["Jer ketud vaba dran.","Ton couteau est émoussé."],
  ["Drelkiit ras ra'hara tedri.","Le forgeron fait une armure d'acier."],
  ["Hirsiniit rabiba fa buno an de sahima.","Le chasseur a un arc et dix flèches."],
  ["Qedin vaba hokoh.","Le bouclier est lourd."],
  ["Ahziss boka dojtha fa balto.","Je veux acheter une hache."],
  ["Sutakhrass vaba saa suta elo khelij.","La lance est plus longue que l'épée."],
  ["Jaji epal warith janto jaha.","Cette arme coûte cent pièces."],
  ["Ra'hara vaba saa zegata elo hara.","L'acier est plus fort que le fer."],
  ["Ahziss raboh epal.","Je n'ai pas d'arme."]
 ],
 quiz:[
  ["« Sutakhrass », la « longue griffe », est…",["une hache","une lance","une flèche"],1],
  ["« Tranchant » :",["hokoh","krakil","dran"],1],
  ["« L'acier » (le « grand fer ») :",["ra'hara","hara","drelka"],0],
  ["« Un arc et une flèche » :",["buno an sahim","buno an qedin","balto an sahim"],0]
 ],
 oral:[
  ["Mon bouclier est neuf.","Ahziss qedin vaba ifa."],
  ["L'armure est lourde.","Tedri vaba hokoh."],
  ["Donne-moi le marteau.","Dan ahziss takji."]
 ]
},
{
 t:"Au combat",
 but:"Raconter une bataille : attaquer, défendre, gagner.",
 body:[
  "Avec <b>-na</b>, un verbe devient un nom : <span class=\"ta\">rak</span> (se battre) → <span class=\"ta\">rakna</span> (le combat) ; <span class=\"ta\">rakiz</span> (vaincre) → <span class=\"ta\">rakizna</span> (la victoire).",
  "La guerre est un « grand combat » : <span class=\"ta\">ra'rak</span>.",
  "Le passé se forme comme toujours avec <b>-ka</b> : <span class=\"ta\">rakka</span> (s'est battu), <span class=\"ta\">rakizka</span> (a gagné), <span class=\"ta\">vituka</span> (a perdu). Tu connais <span class=\"ta\">viti</span> (perdu, égaré) : il vient de <span class=\"ta\">vitu</span> (perdre)."
 ],
 voc:[
  ["rak","se battre, combattre"],["rakna","combat"],["takarr","attaquer"],["rasin","défendre"],["tak","coup"],["takith","frapper"],["drizo","tirer (une flèche)"],["jur","blesser"],
  ["domjha","blessure"],["rakiz","gagner, vaincre"],["rakizna","victoire"],["vitu","perdre"],["akriit","ennemi"],["samadiit","allié"],["ra'rak","guerre"],["santi","paix"]
 ],
 ex:[
  ["Ahzirr rak akrai akriit.","Nous combattons contre l'ennemi."],
  ["Akriit takarr tokono tenurr.","L'ennemi attaque pendant la nuit."],
  ["Ahziss rasin ahziss epako.","Je défends ma famille."],
  ["Jan drizo fa sahim.","Il tire une flèche."],
  ["Ahzirr rakizka !","Nous avons gagné !"],
  ["Jaadi vituka rakna.","Ils ont perdu le combat."],
  ["Ahziss boka santi, dov ra'rak.","Je veux la paix, pas la guerre."],
  ["Jer samadiit vara zegata.","Tes alliés sont forts."],
  ["Jer domjha naba jaga.","Ta blessure n'est pas grande."],
  ["Deba jurka hirsiniit.","L'ours a blessé le chasseur."]
 ],
 quiz:[
  ["« La guerre » (le « grand combat ») :",["rakna","ra'rak","rakizna"],1],
  ["« Nous avons gagné » :",["Ahzirr vituka.","Ahzirr rakizse.","Ahzirr rakizka."],2],
  ["« L'ennemi » :",["hirsiniit","akriit","samadiit"],1],
  ["« Défendre » :",["takith","rasin","takarr"],1]
 ],
 oral:[
  ["L'ennemi attaque !","Akriit takarr !"],
  ["Je ne veux pas me battre.","Ahziss bokoh rak."],
  ["La paix est bonne.","Santi vaba do."]
 ]
},
{
 t:"Les peuples de Tamriel",
 but:"Nommer les peuples que croise la caravane.",
 body:[
  "Les elfes sont les <span class=\"ta\">mer</span>, et chaque peuple porte un surnom : <span class=\"ta\">alimer</span> (les « hauts » : Altmers), <span class=\"ta\">drenamer</span> (ceux « du bois » : Bosmers), <span class=\"ta\">mormer</span> (les « sombres » : Dunmers), <span class=\"ta\">drelkamer</span> (ceux « du métal » : Orques), <span class=\"ta\">owazmer</span> (ceux « de la neige » : Falmers), <span class=\"ta\">dutomer</span> (ceux « des profondeurs » : Dwemers).",
  "Les Brétons, à moitié elfes, sont les <span class=\"ta\">aqomer</span> : les « demi-mer » (<span class=\"ta\">aqo</span>, la moitié).",
  "Les humains prennent <b>-iit</b> : <span class=\"ta\">tasmiit</span> (ceux du nord : les Nordiques), <span class=\"ta\">vethiit</span> (les « rouges » : les Rougegardes). Les Argoniens sont les <span class=\"ta\">sakhliit</span>.",
  "<span class=\"ta\">iss</span> désigne un seul peuple : celui des Khajiits."
 ],
 voc:[
  ["iss","le peuple khajiit"],["gerjo","race, espèce"],["alimer","Altmer, Haut-Elfe"],["drenamer","Bosmer, Elfe des bois"],["mormer","Dunmer, Elfe noir"],["drelkamer","Orque, Orsimer"],["owazmer","Falmer"],["dutomer","Dwemer"],
  ["aqomer","Bréton"],["tasmiit","Nordique"],["vethiit","Rougegarde"],["sakhliit","Argonien"],["imperial","Impérial"],["oviit","étranger"],["renad","pays, royaume"],["ri'renad","empire"]
 ],
 ex:[
  ["Tasmiit kud Skyrimiitay.","Les Nordiques viennent de Bordeciel."],
  ["Khajiit kud Elsweyriitay.","Les Khajiits viennent d'Elsweyr."],
  ["Alimer vaba zira apolt.","L'Altmer est très grand."],
  ["Drenamer vaba do hirsiniit.","Le Bosmer est bon chasseur."],
  ["Sakhliit kefa da'khe.","Les Argoniens aiment l'eau."],
  ["Ahziss va oviit etofor.","Je suis étranger ici."],
  ["Mormer rabiba veth atha'a.","Le Dunmer a les yeux rouges."],
  ["Ri'renad vaba jaga.","L'Empire est grand."],
  ["Tamriel rabiba na gerja.","Tamriel a beaucoup de races."],
  ["Jajo drelkamer vaba do drelkiit.","Cet Orque est un bon forgeron."]
 ],
 quiz:[
  ["« Mormer », les « mer sombres », sont…",["les Altmers","les Dunmers","les Orques"],1],
  ["« Tasmiit » (ceux du nord) :",["les Argoniens","les Nordiques","les Rougegardes"],1],
  ["« Un étranger » :",["oviit","gerjo","iss"],0],
  ["« L'empire » :",["renad","ri'renad","tarjhadat"],1]
 ],
 oral:[
  ["Je viens d'Elsweyr.","Ahziss kud Elsweyriitay."],
  ["Le Rougegarde a une épée.","Vethiit rabiba fa khelij."],
  ["Tu es un étranger.","Jer vara oviit."]
 ]
},
{
 t:"Les dieux et les lunes",
 but:"Parler de la foi des Khajiits.",
 body:[
  "Les dieux ont leur nom khajiit : <span class=\"ta\">Azurah</span> (Azura), <span class=\"ta\">Alkosh</span> (Akatosh), <span class=\"ta\">Khenarthi</span> (Kynareth), <span class=\"ta\">Lorkhaj</span> (Lorkhan), <span class=\"ta\">Sheggorath</span> (Shéogorath). Tu les as déjà croisés dans les jours de la semaine.",
  "<span class=\"ta\">ro'</span> marque le féminin : <span class=\"ta\">alij</span> (dieu) → <span class=\"ta\">ro'alij</span> (déesse) ; <span class=\"ta\">siniit</span> (prêtre) → <span class=\"ta\">ro'siniit</span> (prêtresse).",
  "<span class=\"ta\">athranzi</span>, les Aedra, sont les « esprits ancêtres » : <span class=\"ta\">athra</span> (esprit) et <span class=\"ta\">anzi</span> (ascendance). Avec la négation <b>-oh</b>, on obtient <span class=\"ta\">athranzoh</span>, les Daedra : ceux qui ne sont pas nos ancêtres.",
  "Les deux lunes ont un nom : <span class=\"ta\">zennji</span> (Jode, la grande) et <span class=\"ta\">zennrili</span> (Jone, la petite). La troisième, que l'on ne voit pas, est <span class=\"ta\">zhubhal'jay</span> : la lune fantôme, Lorkhaj."
 ],
 voc:[
  ["alij","dieu"],["ro'alij","déesse"],["athra","esprit"],["athranzi","Aedra"],["athranzoh","Daedra"],["zennji","Jode (la grande lune)"],["zennrili","Jone (la petite lune)"],["zhubhal'jay","la lune fantôme"],
  ["siniit","prêtre"],["ro'siniit","prêtresse"],["sina","religion"],["jhaza'dro","prière"],["jhazith'dro","prier"],["durravar","vénérer, adorer"],["zisa","destin"],["llesw'er","paradis"]
 ],
 ex:[
  ["Azurah vaba fa ro'alij.","Azurah est une déesse."],
  ["Alkosh vaba fa alij.","Alkosh est un dieu."],
  ["Siniit jhazith'dro shabar zalkavi.","Le prêtre prie dans le temple."],
  ["Khajiit durravar kha'jay.","Les Khajiits vénèrent les lunes."],
  ["Zennji vaba saa jaga elo zennrili.","Jode est plus grande que Jone."],
  ["Ahziss jhaza'dro vaba iso.","Ma prière est courte."],
  ["Jaji vaba ahziss zisa.","C'est mon destin."],
  ["Zhubhal'jay vaba mor.","La lune fantôme est sombre."],
  ["Ro'siniit pur wo athra'a.","La prêtresse parle avec les esprits."],
  ["Do khajiit khi llesw'erali.","Les bons Khajiits vont au paradis."]
 ],
 quiz:[
  ["« Ro'alij » est…",["une prêtresse","un dieu","une déesse"],2],
  ["« Athranzoh », « pas nos ancêtres », désigne…",["les Aedra","les prêtres","les Daedra"],2],
  ["« Zennji » est…",["la lune fantôme","Jode, la grande lune","Jone, la petite lune"],1],
  ["« Prier » :",["jhaza'dro","durravar","jhazith'dro"],2]
 ],
 oral:[
  ["Le prêtre parle.","Siniit pur."],
  ["Je prie chaque matin.","Ahziss jhazith'dro raj oonpal."],
  ["C'est ton destin.","Dat vaba jer zisa."]
 ]
},
{
 t:"La magie",
 but:"Parler des mages, du feu et des ombres.",
 body:[
  "Une seule racine pour trois mots : <span class=\"ta\">rishaj</span> (la magie), <span class=\"ta\">rishaji</span> (magique, avec <b>-i</b>), <span class=\"ta\">rishajiit</span> (le mage, avec <b>-iit</b>). La sorcière est une <span class=\"ta\">ro'rishajiit</span>.",
  "<span class=\"ta\">zalrishaj</span>, la magie de guérison, réunit <span class=\"ta\">zal</span> (la santé) et <span class=\"ta\">rishaj</span>.",
  "Le ta'agra a deux lumières : <span class=\"ta\">luz</span> est la lumière ordinaire, celle d'une torche ou d'une bougie ; <span class=\"ta\">siir</span> est la lumière du ciel, celle des lunes et des étoiles."
 ],
 voc:[
  ["rishaj","magie"],["rishaji","magique"],["rishajiit","mage"],["ro'rishajiit","sorcière"],["zalrishaj","magie de guérison"],["sava","amulette"],["alado","artefact"],["ako","feu"],
  ["zrege","brûler"],["pewapa","exploser"],["dekith","disparaître"],["vakovo","apparaître"],["kodesh","ombre"],["luz","lumière (d'une torche)"],["siir","lumière (des astres)"],["tarj","puissance, pouvoir (la force)"]
 ],
 ex:[
  ["Rishajiit ras ako.","Le mage fait du feu."],
  ["Ako zrege ra'shan.","Le feu brûle l'arbre."],
  ["Jaji sava vaba rishaji.","Cette amulette est magique."],
  ["Ro'rishajiit dekithka !","La sorcière a disparu !"],
  ["Fa athra vakovo tokono tenurr.","Un esprit apparaît pendant la nuit."],
  ["Ahziss vako fa kodesh dena jer.","Je vois une ombre derrière toi."],
  ["Siir di kha'jay vaba serush.","La lumière des lunes est belle."],
  ["Luz di voleq vaba bishu.","La lumière de la bougie est petite."],
  ["Jer rishaj vaba zegata.","Ta magie est forte."],
  ["Alado rabiba jaga tarj.","L'artefact a une grande puissance."]
 ],
 quiz:[
  ["« Rishajiit » est…",["magique","un mage","la magie"],1],
  ["La lumière des lunes et des étoiles :",["siir","luz","ako"],0],
  ["« Disparaître » :",["vakovo","zrege","dekith"],2],
  ["« Le feu brûle » :",["Ako zrege.","Zrege ako.","Ako pewapa."],0]
 ],
 oral:[
  ["Je veux apprendre la magie.","Ahziss boka dela rishaj."],
  ["Le feu est chaud.","Ako vaba fith."],
  ["L'ombre est grande.","Kodesh vaba jaga."]
 ]
},
{
 t:"La loi et les voleurs",
 but:"Parler de justice, de bandits et de liberté.",
 body:[
  "Deux verbes se disent en deux mots, et tous deux « volent » quelque chose : <span class=\"ta\">rava dar</span>, mot à mot « voler la liberté », veut dire arrêter quelqu'un ; <span class=\"ta\">var dar</span>, « voler la vie », veut dire tuer.",
  "C'est le second mot qui se conjugue : <span class=\"ta\">rava darka</span> (a arrêté), <span class=\"ta\">var daroh</span> (ne tue pas).",
  "<span class=\"ta\">rava</span> est la liberté, <span class=\"ta\">ravi</span> l'adjectif « libre ». De même <span class=\"ta\">zalva</span> (se faufiler) donne <span class=\"ta\">zalvi</span> (furtif).",
  "Celui qui défend (<span class=\"ta\">rasin</span>) est le <span class=\"ta\">rasiniit</span> : le garde."
 ],
 voc:[
  ["laa","loi"],["utrokuvona","justice"],["renrij","bandit"],["rasiniit","défenseur, garde"],["zalva","se faufiler, se glisser"],["zalvi","furtif, sournois"],["rava","liberté"],["ravi","libre"],
  ["rava dar","mettre en prison, arrêter (un voleur)"],["var dar","tuer"],["kurodat","serrure"],["mori","coupable"],["bani","innocent"],["katkuri","attraper"],["lhajiito","s'échapper"],["buzurr","secret"]
 ],
 ex:[
  ["Rasiniit rava dar dariit.","Le garde arrête le voleur."],
  ["Dariit zalva shabar paj.","Le voleur se glisse dans la maison."],
  ["Ahziss va bani !","Je suis innocent !"],
  ["Jan vaba mori.","Il est coupable."],
  ["Renrij lhajiitoka ketepajiitay.","Le bandit s'est échappé de la prison."],
  ["Jajo ziwo bago kurodat.","Cette clef ouvre la serrure."],
  ["Dat vaba fa buzurr.","C'est un secret."],
  ["Ahzirr boka utrokuvona.","Nous voulons la justice."],
  ["Rasiniit katkurika renrij.","Le garde a attrapé le bandit."],
  ["Dal, ahziss va ravi.","Maintenant, je suis libre."],
  ["Jajo dariit var daroh.","Ce voleur ne tue pas."]
 ],
 quiz:[
  ["« Rava dar », mot à mot « voler la liberté », veut dire…",["s'échapper","tuer","arrêter quelqu'un"],2],
  ["« Innocent » :",["mori","bani","ravi"],1],
  ["« Le voleur s'est échappé » :",["Dariit lhajiitose.","Dariit katkurika.","Dariit lhajiitoka."],2],
  ["« Un secret » :",["laa","kurodat","buzurr"],2]
 ],
 oral:[
  ["Je suis libre.","Ahziss va ravi."],
  ["Attrape le voleur !","Katkuri dariit !"],
  ["La loi est la loi.","Laa vaba laa."]
 ]
},
{
 t:"Devant la Crinière",
 but:"Se présenter aux gardes du palais et parler aux puissants.",
 body:[
  "Le chef de tous les Khajiits est le <span class=\"ta\">rid-t'har</span> : la Crinière. Un chef se dit <span class=\"ta\">t'har</span>, et diriger <span class=\"ta\">t'harith</span>. Le général est un « chef de combat » : <span class=\"ta\">rak't'har</span>.",
  "Autour du roi, <span class=\"ta\">aran</span>, on retrouve <span class=\"ta\">ro'</span> (féminin) et <span class=\"ta\">ja'</span> (jeune) : <span class=\"ta\">ro'aran</span> (la reine), <span class=\"ta\">ja'aran</span> (le prince), <span class=\"ta\">ja'ro'aran</span> (la princesse)."
 ],
 dialogue:[
  ["Rakiit","Dok ! Kaver vara jer ?","Halte ! Qui es-tu ?"],
  ["Toi","Ahziss va fa za'yariit. Ahziss boka vako rid-t'har.","Je suis un caravanier. Je veux voir la Crinière."],
  ["Rakiit","Kador ?","Pourquoi ?"],
  ["Toi","Ahziss dura fa sarefi dorr jan.","J'apporte un cadeau pour lui."],
  ["Rakiit","Thza etofor. Ahziss pur wo kapat.","Attends ici. Je parle au capitaine."],
  ["Kapat","Jer kiz labak. Bo jer epal maal etofor.","Tu peux passer. Mais ton arme reste ici."],
  ["Toi","Do. Ahziss tonsh jer, kapat.","Bien. Je te remercie, capitaine."],
  ["Kapat","Jobal kha'jay, za'yariit.","Lunes brillantes, caravanier."]
 ],
 voc:[
  ["aran","roi"],["ro'aran","reine"],["ja'aran","prince"],["ja'ro'aran","princesse"],["rid-t'har","la Crinière (chef des Khajiits)"],["t'har","chef"],["t'harith","diriger, mener"],["rak't'har","général"],
  ["kapat","capitaine"],["rakiit","soldat, guerrier"],["pelin","chevalier"],["krosho","forteresse, citadelle"],["trovise","rang, ordre"],["zeto","honneur"],["sadi","loyal, fidèle"],["arani","royal"]
 ],
 ex:[
  ["Aran t'harith renad.","Le roi dirige le pays."],
  ["Ro'aran vaba serush an zegata.","La reine est belle et forte."],
  ["Rid-t'har vaba t'har di khajiit.","La Crinière est le chef des Khajiits."],
  ["Rakiit mavos kapat.","Le soldat suit le capitaine."],
  ["Kaaka vaba jer trovise, rakiit ?","Quel est ton rang, soldat ?"],
  ["Jajo pelin vaba sadi.","Ce chevalier est loyal."],
  ["Ja'ro'aran kame fa siirto kafa.","La princesse monte un cheval blanc."],
  ["Krosho vaba tuj khedun.","La forteresse est au sommet de la montagne."],
  ["Zeto vaba saa zabish elo zivsho.","L'honneur est plus précieux que l'or."],
  ["Kapat t'harith de rakiit.","Le capitaine dirige dix soldats."]
 ],
 quiz:[
  ["« Ro'aran » est…",["la princesse","la reine","le roi"],1],
  ["« Rid-t'har » désigne…",["un général","un chevalier","la Crinière, chef des Khajiits"],2],
  ["« Le général » (le « chef de combat ») :",["kapat","rak't'har","rakiit"],1],
  ["« Tu peux passer » :",["Jer yuj labak.","Jer labakoh.","Jer kiz labak."],2]
 ],
 oral:[
  ["Le roi est vieux.","Aran vaba tarmo."],
  ["Je suis un soldat loyal.","Ahziss va fa sadi rakiit."],
  ["Suis le capitaine.","Mavos kapat."]
 ]
},
// ───────── Cinquième ciel : le corps, le cœur et l'esprit ─────────
{
 t:"La santé",
 but:"Dire que l'on est malade et se faire soigner.",
 body:[
  "Tout part de <span class=\"ta\">zal</span>, la santé : <span class=\"ta\">zali</span> (en bonne santé), <span class=\"ta\">zalith</span> (guérir), <span class=\"ta\">zalrishajiit</span> (le guérisseur, « mage de la santé »). Soigner se dit <span class=\"ta\">dazal</span>, mot à mot « donner la santé ».",
  "<span class=\"ta\">skrunar</span> veut dire « malade ». Avec <b>-iit</b>, le <span class=\"ta\">skrunariit</span> est « celui qui est malade » : le patient.",
  "Pour dire où l'on a mal, on dit que cette partie du corps est douloureuse : <span class=\"ta\">Ahziss baze vaba ranseji</span>, « ma tête est douloureuse » : j'ai mal à la tête."
 ],
 voc:[
  ["zal","santé"],["zali","en bonne santé"],["skrunar","malade"],["skromu","maladie"],["skrunariit","patient (le malade)"],["danzaliit","médecin"],["zalrishajiit","guérisseur"],["alkalai","remède, médicament"],
  ["zalith","guérir"],["dazal","soigner"],["ransej","douleur"],["ranseji","douloureux"],["gurosh","poison"],["mehig","sueur"],["wapu","faible"],["neroth","endurance"]
 ],
 ex:[
  ["Ahziss va skrunar.","Je suis malade."],
  ["Danzaliit dazal skrunariit.","Le médecin soigne le patient."],
  ["Ahziss baze vaba ranseji.","J'ai mal à la tête."],
  ["Jajo alkalai vaba do dorr jer.","Ce remède est bon pour toi."],
  ["Zalrishajiit zalithka ahziss domjha.","Le guérisseur a guéri ma blessure."],
  ["Jer vara zali an zegata.","Tu es en bonne santé et fort."],
  ["Toja jajo alkalai qo kona raj pal.","Bois ce remède deux fois chaque jour."],
  ["Jajo gurosh var dar.","Ce poison tue."],
  ["Ahziss fado vaba wapu jajopal.","Ma mère est faible aujourd'hui."],
  ["Zal vaba saa zabish elo zivsho.","La santé est plus précieuse que l'or."]
 ],
 quiz:[
  ["« Je suis malade » :",["Ahziss va skrunar.","Ahziss va wapu.","Ahziss va zali."],0],
  ["« Zalith » veut dire…",["guérir","tomber malade","empoisonner"],0],
  ["« Le médecin » :",["danzaliit","skrunariit","gurosh"],0],
  ["« J'ai mal au dos » :",["Ahziss junor vaba ranseji.","Ahziss junor vaba zali.","Ahziss junor vaba wapu."],0]
 ],
 oral:[
  ["Je ne suis pas malade.","Ahziss na skrunar."],
  ["Le remède est mauvais.","Alkalai vaba may'a."],
  ["Tu dois voir un médecin.","Jer yuj vako fa danzaliit."]
 ]
},
{
 t:"Les sentiments",
 but:"Dire ce que l'on ressent.",
 body:[
  "Avec <b>-na</b>, un adjectif devient un nom : <span class=\"ta\">kara</span> (heureux) → <span class=\"ta\">karana</span> (le bonheur) ; <span class=\"ta\">booril</span> (triste) → <span class=\"ta\">boorilna</span> (la tristesse).",
  "Deux façons d'aimer : <span class=\"ta\">kefa</span>, que tu connais, s'emploie pour ce que l'on apprécie (un plat, une saison) ; <span class=\"ta\">ari</span> est l'amour que l'on porte à quelqu'un.",
  "<span class=\"ta\">qoj</span> est la peur ; <span class=\"ta\">qojith</span>, avoir peur de quelque chose. <span class=\"ta\">kujo</span> est la colère ; <span class=\"ta\">kuji</span>, en colère."
 ],
 voc:[
  ["kara","heureux"],["karana","bonheur"],["booril","triste"],["boorilna","tristesse"],["kuji","en colère, fâché"],["kujo","colère"],["qoj","peur"],["qojith","avoir peur de, craindre"],
  ["ari","aimer (d'amour)"],["arina","amour"],["yath","haïr, détester"],["nezal","ressentir, éprouver"],["ibo","pleurer"],["krinith","rire"],["krimir","sourire"],["fano","seul"]
 ],
 ex:[
  ["Ahziss va kara jajopal.","Je suis heureux aujourd'hui."],
  ["Kador jer vara booril ?","Pourquoi es-tu triste ?"],
  ["Ahziss fado vaba kuji.","Ma mère est en colère."],
  ["Ahziss ari jer.","Je t'aime."],
  ["Ma ibo zato jan vaba fano.","L'enfant pleure parce qu'il est seul."],
  ["Ahziss qojithoh jer.","Je n'ai pas peur de toi."],
  ["Roj krimir raj pal.","Elle sourit chaque jour."],
  ["Ahzirr krinith wo trevana.","Nous rions avec les amis."],
  ["Ahziss yath ra'rak.","Je hais la guerre."],
  ["Ahziss nezal fa jaga karana.","Je ressens un grand bonheur."]
 ],
 quiz:[
  ["« Je t'aime » (d'amour) :",["Ahziss qojith jer.","Ahziss yath jer.","Ahziss ari jer."],2],
  ["« Triste » :",["kuji","booril","kara"],1],
  ["« Le bonheur » :",["karana","boorilna","kara"],0],
  ["« Pleurer » :",["krimir","ibo","krinith"],1]
 ],
 oral:[
  ["Je suis triste.","Ahziss va booril."],
  ["Pourquoi ris-tu ?","Kador jer krinith ?"],
  ["Je ne suis pas en colère.","Ahziss na kuji."]
 ]
},
{
 t:"Le caractère",
 but:"Décrire les qualités et les défauts de chacun.",
 body:[
  "Tu connais <span class=\"ta\">qoj</span>, la peur. Avec <b>-iit</b>, on obtient <span class=\"ta\">qojiit</span>, « celui qui a peur » : le lâche.",
  "Avec <b>-i</b>, un nom ou un verbe devient un adjectif : <span class=\"ta\">trevan</span> (ami) → <span class=\"ta\">trevani</span> (amical) ; <span class=\"ta\">ketra</span> (jouer) → <span class=\"ta\">ketri</span> (joueur).",
  "L'adjectif se place devant le nom : <span class=\"ta\">kestu siniit</span>, un prêtre sage ; <span class=\"ta\">jheshik bajiit</span>, un riche marchand."
 ],
 voc:[
  ["shurh'do","courageux, brave"],["qojiit","lâche, peureux"],["kestu","sage"],["yasir","intelligent, malin"],["wafa","stupide, bête"],["esho","gentil"],["rhogur","méchant"],["nimad","timide"],
  ["trevani","amical"],["ketri","joueur, espiègle"],["fea","calme, tranquille"],["da'ij","bruyant"],["itrola","laid"],["jheshik","riche"],["po","pauvre"],["epazi","célèbre"]
 ],
 ex:[
  ["Ahziss liter vaba shurh'do.","Mon frère est courageux."],
  ["Jer vara fa qojiit !","Tu es un lâche !"],
  ["Tarmo siniit vaba kestu.","Le vieux prêtre est sage."],
  ["Jajo ma vaba zira yasir.","Cet enfant est très intelligent."],
  ["Bajiit vaba jheshik, bo jan naba esho.","Le marchand est riche, mais il n'est pas gentil."],
  ["Ja'qara vaba ketri.","Le chaton est joueur."],
  ["Roj vaba nimad wo oviit.","Elle est timide avec les étrangers."],
  ["So'paj vaba da'ij tokono tenurr.","La taverne est bruyante pendant la nuit."],
  ["Jajo rian vaba itrola, bo trevani.","Ce chien est laid, mais amical."],
  ["Rid-t'har vaba epazi shabar Tamriel.","La Crinière est célèbre dans Tamriel."],
  ["Ahziss va po, bo kara.","Je suis pauvre, mais heureux."]
 ],
 quiz:[
  ["« Qojiit », « celui qui a peur », est…",["un ami","un sage","un lâche"],2],
  ["« Riche » :",["po","jheshik","epazi"],1],
  ["« Sage » :",["kestu","wafa","ketri"],0],
  ["« Il n'est pas méchant » :",["Jan vaba rhogur.","Jan naba rhogur.","Jan naba esho."],1]
 ],
 oral:[
  ["Tu es très gentil.","Jer vara zira esho."],
  ["Le roi est sage.","Aran vaba kestu."],
  ["Je ne suis pas riche.","Ahziss na jheshik."]
 ]
},
{
 t:"Matières et richesses",
 but:"Dire de quoi les choses sont faites et ce qu'elles valent.",
 body:[
  "La matière se place devant l'objet, sans rien ajouter : <span class=\"ta\">sejdah zrasharin</span>, un anneau d'argent ; <span class=\"ta\">drena rhalar</span>, une table en bois ; <span class=\"ta\">zukoa pavuj</span>, une coupe de verre.",
  "Tu connais <span class=\"ta\">zivsho</span> (l'or) et les adjectifs <span class=\"ta\">zivshi</span> (doré) et <span class=\"ta\">sejdahi</span> (argenté) : ils viennent du métal, avec <b>-i</b>.",
  "Le contraire de <span class=\"ta\">zabish</span> (cher) est <span class=\"ta\">jajahi</span> (bon marché) ; le contraire de <span class=\"ta\">natari</span> (rare) est <span class=\"ta\">tabi</span> (commun)."
 ],
 voc:[
  ["sejdah","argent (le métal)"],["omabi","cuivre"],["zukoa","verre"],["drena","bois (la matière)"],["thigul","argile"],["alaran","diamant"],["shije","gemme, pierre précieuse"],["batirbo","matière, matériau"],
  ["dojne","huile"],["tem","fil"],["jajahi","bon marché"],["natari","rare"],["tabi","commun, ordinaire"],["kaba","gagner (de l'argent)"],["wata","posséder"],["rifti","contrat"]
 ],
 ex:[
  ["Dat vaba fa sejdah zrasharin.","C'est un anneau d'argent."],
  ["Alaran vaba zira natari.","Le diamant est très rare."],
  ["Dan ahziss fa zukoa pavuj.","Donne-moi une coupe de verre."],
  ["Jaji vaba fa drena rhalar.","C'est une table en bois."],
  ["Jaji shije warith kele jaha.","Cette gemme coûte mille pièces."],
  ["Bajiit wata mi fasha.","Le marchand possède trois boutiques."],
  ["Ahziss kaba de jaha raj pal.","Je gagne dix pièces chaque jour."],
  ["Omabi vaba jajahi.","Le cuivre est bon marché."],
  ["Thigul uwo vaba tabi.","La marmite d'argile est ordinaire."],
  ["Dojne vaba shabar alku.","L'huile est dans la bouteille."],
  ["Ahzirr raba fa rifti.","Nous avons un contrat."]
 ],
 quiz:[
  ["« Sejdah » est…",["le cuivre","l'or","l'argent, le métal"],2],
  ["« Bon marché » :",["jajahi","zabish","natari"],0],
  ["« Une table en bois » :",["rhalar di drena'a","drena rhalar","rhalar drena"],1],
  ["« Posséder » :",["kaba","wata","rifti"],1]
 ],
 oral:[
  ["L'or est rare.","Zivsho vaba natari."],
  ["Je possède une maison.","Ahziss wata fa paj."],
  ["C'est bon marché.","Dat vaba jajahi."]
 ]
},
{
 t:"L'école et l'écriture",
 but:"Lire, écrire et poser des questions.",
 body:[
  "<span class=\"ta\">kor</span> (savoir) donne <span class=\"ta\">korna</span> (la connaissance). Enseigner se dit <span class=\"ta\">korna dan</span>, mot à mot « donner la connaissance » : c'est <span class=\"ta\">dan</span> qui se conjugue.",
  "De même <span class=\"ta\">pur</span> (parler) donne <span class=\"ta\">purna</span> : l'histoire que l'on raconte.",
  "Le ta'agra a deux « lettres » : <span class=\"ta\">mino</span> est celle que l'on envoie, <span class=\"ta\">mirese</span> celle de l'alphabet (<span class=\"ta\">abuka</span>).",
  "On écrit (<span class=\"ta\">dur</span>) avec une <span class=\"ta\">durrarr</span>, une plume."
 ],
 voc:[
  ["gesh","lire"],["dur","écrire"],["durrarr","plume (pour écrire)"],["shen","papier"],["khapa","page"],["mino","lettre (que l'on envoie)"],["mirese","lettre (de l'alphabet)"],["abuka","alphabet"],
  ["hazur","mot"],["gelwi","phrase"],["gano","question"],["purna","histoire, récit"],["korna","connaissance, le savoir"],["korna dan","enseigner"],["vuro","expliquer"],["pish","dessiner"]
 ],
 ex:[
  ["Ahziss gesh fa jabo.","Je lis un livre."],
  ["Roj dur fa mino dorr roj fado.","Elle écrit une lettre pour sa mère."],
  ["Korniit korna dan ma'a.","Le maître enseigne aux enfants."],
  ["Abuka rabiba na miresa.","L'alphabet a beaucoup de lettres."],
  ["Jajo hazur vaba saba.","Ce mot est difficile."],
  ["Ahziss rabi fa gano.","J'ai une question."],
  ["Vuro jaji gelwi, afa.","Explique cette phrase, s'il te plaît."],
  ["Dra'fado pur fa purna.","Grand-mère raconte une histoire."],
  ["Ma pish fa qara iso shen.","L'enfant dessine un chat sur le papier."],
  ["Jabo rabiba janto khapa'a.","Le livre a cent pages."],
  ["Dan ahziss jer durrarr.","Donne-moi ta plume."]
 ],
 quiz:[
  ["« Korna dan », « donner la connaissance », veut dire…",["enseigner","expliquer","apprendre"],0],
  ["Une lettre de l'alphabet :",["mino","mirese","hazur"],1],
  ["« J'écris » :",["Ahziss pish.","Ahziss gesh.","Ahziss dur."],2],
  ["« Une histoire » :",["gano","gelwi","purna"],2]
 ],
 oral:[
  ["Je lis une lettre.","Ahziss gesh fa mino."],
  ["Écris ton nom.","Dur jer nak."],
  ["J'ai une question.","Ahziss rabi fa gano."]
 ]
},
{
 t:"Musique et fêtes",
 but:"Chanter, danser et jouer.",
 body:[
  "<span class=\"ta\">zha'ja</span> est à la fois le nom et le verbe : la danse et danser. Celui qui danse est le <span class=\"ta\">zhajiit</span>.",
  "<span class=\"ta\">ritha</span> (chanter) donne <span class=\"ta\">rithana</span> (la chanson), avec <b>-na</b>.",
  "<span class=\"ta\">pa</span> veut dire « amusement », mais aussi « amusant » : <span class=\"ta\">Jajo zhab vaba pa</span>, ce jeu est amusant."
 ],
 voc:[
  ["kathil","musique"],["rithana","chanson"],["ritha","chanter"],["zha'ja","danse ; danser"],["zhajiit","danseur"],["barot","tambour"],["mizam","flûte"],["awad","luth"],
  ["qithar","lyre"],["taanga","rythme"],["pasho","air, mélodie"],["bay'arri","fête, festival"],["zhab","jeu"],["ketra","jouer"],["pa","amusement ; amusant"],["ros","voix"]
 ],
 ex:[
  ["Ahziss kefa kathil.","J'aime la musique."],
  ["Roj ritha fa serush rithana.","Elle chante une belle chanson."],
  ["Ahzirr zha'ja tokono bay'arri.","Nous dansons pendant la fête."],
  ["Zhajiit vaba fede.","Le danseur est rapide."],
  ["Ahziss aro fa barot.","J'entends un tambour."],
  ["Ma'a ketra shabar jana.","Les enfants jouent dans le jardin."],
  ["Jajo zhab vaba pa.","Ce jeu est amusant."],
  ["Jer ros vaba serush.","Ta voix est belle."],
  ["Taanga vaba fede.","Le rythme est rapide."],
  ["Bay'arri bida salatenurr.","La fête commence le soir."],
  ["Ahziss boka dojtha fa awad.","Je veux acheter un luth."]
 ],
 quiz:[
  ["« Zha'ja » veut dire…",["la danse et danser","le tambour","la chanson"],0],
  ["« Chanter » :",["ritha","ketra","rithana"],0],
  ["« Une fête » :",["taanga","zhab","bay'arri"],2],
  ["« Ta voix » :",["jer ros","jer pasho","jer awad"],0]
 ],
 oral:[
  ["Chante avec moi.","Ritha wo ahziss."],
  ["Les enfants jouent.","Ma'a ketra."],
  ["La musique est belle.","Kathil vaba serush."]
 ]
},
{
 t:"La ferme",
 but:"Parler des champs, des récoltes et des fruits.",
 body:[
  "Tu connais <span class=\"ta\">sekil</span>, la graine. Avec <b>-ith</b>, on obtient <span class=\"ta\">sekilith</span> : semer. De même <span class=\"ta\">husha</span> (la récolte) donne <span class=\"ta\">hushith</span> (récolter).",
  "La ferme se dit <span class=\"ta\">famad</span>, la terre que l'on cultive <span class=\"ta\">fama</span>, et le fermier <span class=\"ta\">famer</span>.",
  "Le pluriel suit la règle : <span class=\"ta\">ayzru</span> (feuille) → <span class=\"ta\">ayzra</span> ; <span class=\"ta\">vasashan</span> (racine) → <span class=\"ta\">vasashana</span>."
 ],
 voc:[
  ["famad","ferme"],["fama","terre (que l'on cultive)"],["husha","récolte"],["hushith","récolter"],["bajush","grain"],["sekilith","semer"],["jrantith","pousser, grandir"],["zrade","creuser"],
  ["vatovu","raisin"],["abeho","baie"],["mahay","banane"],["wize","citron"],["bama","mauvaise herbe"],["ayzru","feuille"],["vasashan","racine"],["jay","seau"]
 ],
 ex:[
  ["Famer sekilith bajush tokono projle.","Le fermier sème le grain au printemps."],
  ["Ahzirr hushith tokono jeh'sen.","Nous récoltons en automne."],
  ["Husha vaba do jajo shivat.","La récolte est bonne cette année."],
  ["Shan jrantith tokono letos.","La plante pousse pendant l'été."],
  ["Famer zrade fama.","Le fermier creuse la terre."],
  ["Ayzra vara veth tokono jeh'sen.","Les feuilles sont rouges en automne."],
  ["Vatovu vaba vari.","Le raisin est sucré."],
  ["Wize vaba qali.","Le citron est aigre."],
  ["Famad rabiba de mezuba an qo kafa'a.","La ferme a dix vaches et deux chevaux."],
  ["Dura fa jay di da'khe.","Apporte un seau d'eau."],
  ["Vasashana di ra'shan vara suta.","Les racines de l'arbre sont longues."]
 ],
 quiz:[
  ["« Sekilith » (de sekil, la graine) veut dire…",["creuser","semer","récolter"],1],
  ["« La récolte » :",["husha","famad","bajush"],0],
  ["« Les feuilles » :",["ayzrua","ayzru'a","ayzra"],2],
  ["« Le citron est aigre » :",["Mahay vaba qali.","Wize vaba vari.","Wize vaba qali."],2]
 ],
 oral:[
  ["La ferme est grande.","Famad vaba jaga."],
  ["Je mange une banane.","Ahziss rito fa mahay."],
  ["Le grain pousse.","Bajush jrantith."]
 ]
},
{
 t:"La mer",
 but:"Parler des navires, des marins et des pirates.",
 body:[
  "<span class=\"ta\">marr</span>, la mer, entre dans plusieurs mots : <span class=\"ta\">nirnimarr</span> (« la mer du monde » : l'océan), <span class=\"ta\">marrenrij</span> (« le bandit des mers » : le pirate), <span class=\"ta\">marrmer</span> (les elfes des mers).",
  "<span class=\"ta\">feso</span> (naviguer) donne <span class=\"ta\">fesona</span> (la voile) et <span class=\"ta\">fesiit</span> (le marin).",
  "<span class=\"ta\">izreho</span>, « à bord », vient de <span class=\"ta\">zreho</span>, le navire. Et <span class=\"ta\">duto</span> (profond) donne <span class=\"ta\">dutona</span> (la profondeur)."
 ],
 voc:[
  ["nirnimarr","océan"],["zreho","navire, bateau"],["feso","naviguer"],["fesona","voile"],["fesiit","marin"],["adima","amiral"],["marrenrij","pirate"],["marrmer","Maormer, elfe des mers"],
  ["teport","port"],["lijpa","vague"],["balu","nager"],["nuqo","couler, sombrer"],["izreho","à bord"],["duto","profond"],["bure","peu profond"],["dutona","profondeur"]
 ],
 ex:[
  ["Zreho gada teportiitay.","Le navire part du port."],
  ["Fesiit kor marr.","Le marin connaît la mer."],
  ["Marrenrija takarr zreho.","Les pirates attaquent le navire."],
  ["Ahziss dejoh balu.","Je ne peux pas nager."],
  ["Zreho nuqoka tokono torfo.","Le navire a coulé pendant la tempête."],
  ["Lijpa'a vara jaga jajopal.","Les vagues sont grandes aujourd'hui."],
  ["Marr vaba duto etofor.","La mer est profonde ici."],
  ["Da'khe vaba bure kranaj kalmir.","L'eau est peu profonde près de la plage."],
  ["Ahzirr vara izreho.","Nous sommes à bord."],
  ["Ahzirr feso tomirali.","Nous naviguons vers l'île."],
  ["Adima t'harith de zreha.","L'amiral dirige dix navires."],
  ["Zhan vaba do dorr fesona.","Le vent est bon pour la voile."]
 ],
 quiz:[
  ["« Marrenrij », le « bandit des mers », est…",["un marin","un pirate","un amiral"],1],
  ["« Nager » :",["balu","nuqo","feso"],0],
  ["« À bord » :",["zreho","teport","izreho"],2],
  ["« La mer est profonde » :",["Marr vaba duto.","Marr vaba bure.","Marr vaba dutona."],0]
 ],
 oral:[
  ["Le navire est grand.","Zreho vaba jaga."],
  ["Je nage dans le lac.","Ahziss balu shabar lesoge."],
  ["Le marin boit de la bière.","Fesiit toja pajap."]
 ]
},
{
 t:"Les cinq sens",
 but:"Voir, entendre, sentir, goûter et toucher.",
 body:[
  "Avec <b>-na</b>, le verbe devient le nom du sens : <span class=\"ta\">vako</span> (voir) → <span class=\"ta\">vakona</span> (la vue) ; <span class=\"ta\">aro</span> (entendre) → <span class=\"ta\">arona</span> (l'ouïe) ; <span class=\"ta\">zashto</span> (goûter) → <span class=\"ta\">zashtona</span> (le goût).",
  "Avec <b>-ozay</b> (sans), on perd ce sens : <span class=\"ta\">vakozay</span>, « sans voir » : aveugle ; <span class=\"ta\">arozay</span>, « sans entendre » : sourd.",
  "Pour interdire, on met le verbe à la forme négative : <span class=\"ta\">Zitayoh !</span>, ne touche pas !"
 ],
 voc:[
  ["vakona","vue"],["vakota","regarder, observer"],["arona","ouïe"],["sun","son, bruit"],["aki","sentir (une odeur)"],["aki'i","malodorant"],["zashtona","goût"],["zitay","toucher"],
  ["linu","doux (au toucher), mou"],["katro","dur"],["sashaa","silencieux"],["sashaana","silence"],["jhapith","chuchoter"],["yabi","crier, hurler"],["vakozay","aveugle"],["arozay","sourd"]
 ],
 ex:[
  ["Khajiit rabiba do vakona tokono tenurr.","Le Khajiit a une bonne vue pendant la nuit."],
  ["Ahziss aki jeke !","Je sens de la viande !"],
  ["Jer sotuda vara aki'i.","Tes bottes sentent mauvais."],
  ["Qara sej vaba linu.","La fourrure du chat est douce."],
  ["Kethba vaba katro.","La pierre est dure."],
  ["Ahzirr vakota silla'a.","Nous regardons les étoiles."],
  ["Zitayoh jaji !","Ne touche pas ça !"],
  ["Vana vaba sashaa.","La forêt est silencieuse."],
  ["Kador jer jhapith ?","Pourquoi chuchotes-tu ?"],
  ["Ma yabi zato jan qojith.","L'enfant crie parce qu'il a peur."],
  ["Tarmo ariit vaba arozay.","Le vieil homme est sourd."],
  ["Ahziss aro fa sun.","J'entends un bruit."]
 ],
 quiz:[
  ["« Vakozay », mot à mot « sans voir », veut dire…",["silencieux","sourd","aveugle"],2],
  ["« L'ouïe » :",["zashtona","arona","vakona"],1],
  ["« Ne touche pas » :",["Dov zitayka.","Zitayoh.","Zitay dov."],1],
  ["« Doux au toucher » :",["aki'i","katro","linu"],2]
 ],
 oral:[
  ["Je sens le feu.","Ahziss aki ako."],
  ["Le silence est bon.","Sashaana vaba do."],
  ["Regarde les lunes.","Vakota kha'jay."]
 ]
},
{
 t:"Sauter, grimper, tomber",
 but:"Décrire les mouvements du corps.",
 body:[
  "Tu te souviens de <span class=\"ta\">zaigu</span> (dormir) et <span class=\"ta\">zaigoh</span> (se réveiller) ? Même idée ici : <span class=\"ta\">shij</span> veut dire « être debout », et <span class=\"ta\">shijoh</span>, « ne plus être debout » : s'asseoir.",
  "<span class=\"ta\">hai</span> est le mouvement, <span class=\"ta\">haith</span> le verbe bouger. À la forme négative : <span class=\"ta\">Haithoh !</span>, ne bouge pas !",
  "Le passé reste régulier : <span class=\"ta\">japeka</span> (a sauté), <span class=\"ta\">khipeka</span> (a grimpé), <span class=\"ta\">ranjithka</span> (est tombé)."
 ],
 voc:[
  ["haith","bouger"],["hai","mouvement"],["jape","sauter"],["khipe","grimper, escalader"],["thosh","voler (dans les airs)"],["ranjith","tomber"],["zraga","tourner"],["zuth","pousser (avec les mains)"],
  ["zan","tirer (vers soi)"],["zito","lancer, jeter"],["feta","soulever"],["shota","tenir"],["nas","mettre, poser"],["shij","être debout"],["shijoh","s'asseoir"],["lurma","être couché, s'allonger"]
 ],
 ex:[
  ["Qara jape iso rhalar.","Le chat saute sur la table."],
  ["Ahziss khipe ra'shan.","Je grimpe à l'arbre."],
  ["Apash thosh vado vana.","L'oiseau vole au-dessus de la forêt."],
  ["Ma ranjithka shabar esush.","L'enfant est tombé dans le fleuve."],
  ["Zraga nuruj.","Tourne à gauche."],
  ["Zuth bago.","Pousse la porte."],
  ["Zito ahziss ziwo.","Lance-moi la clef."],
  ["Shijoh etofor, afa.","Assieds-toi ici, s'il te plaît."],
  ["Ahziss shota jer teno.","Je tiens ta main."],
  ["Nas jabo iso rhalar.","Pose le livre sur la table."],
  ["Jan lurma iso taguj.","Il est couché sur le lit."],
  ["Rakiit shij kranaj tarjipaj.","Le soldat est debout près du palais."]
 ],
 quiz:[
  ["« Shijoh » (ne plus être debout) veut dire…",["se lever","s'asseoir","tomber"],1],
  ["« L'oiseau vole » :",["Apash thosh.","Apash dar.","Apash jape."],0],
  ["« Ne bouge pas » :",["Haithoh.","Haith dov.","Hai dov."],0],
  ["« Il est tombé » :",["Jan ranjithka.","Jan ranjithse.","Jan ranjith."],0]
 ],
 oral:[
  ["Tourne à droite.","Zraga felor."],
  ["Je soulève la caisse.","Ahziss feta hefe."],
  ["Le chat saute.","Qara jape."]
 ]
},
{
 t:"Demander, promettre, mentir",
 but:"Rapporter ce que les gens disent.",
 body:[
  "Plusieurs verbes viennent d'un mot que tu connais, avec <b>-ith</b> : <span class=\"ta\">dras</span> (salut) → <span class=\"ta\">drasith</span> (saluer) ; <span class=\"ta\">urada</span> (désolé) → <span class=\"ta\">uradith</span> (s'excuser) ; <span class=\"ta\">wado</span> (promesse) → <span class=\"ta\">wadith</span> (promettre) ; <span class=\"ta\">yosh</span> (mensonge) → <span class=\"ta\">yoshith</span> (mentir).",
  "<span class=\"ta\">thzi</span> veut dire « vrai » et <span class=\"ta\">thzina</span>, « la vérité ». « Dire la vérité » a son expression toute faite : <span class=\"ta\">thzina ualizz</span>.",
  "Le nom se dit <span class=\"ta\">nak</span>, mais le verbe nommer a une autre racine : <span class=\"ta\">hasaa</span>."
 ],
 voc:[
  ["atarr","demander"],["hika","appeler"],["hasaa","nommer"],["wadith","promettre"],["wado","promesse"],["yoshith","mentir"],["yosh","mensonge"],["thzina","vérité"],
  ["thzi","vrai"],["suth","faux"],["beba","louer, féliciter"],["qato","interrompre"],["iqna","convaincre"],["vano","contredire"],["drasith","saluer"],["uradith","s'excuser"]
 ],
 ex:[
  ["Ahziss atarr fa gano.","Je pose une question."],
  ["Hika jer liter.","Appelle ton frère."],
  ["Jan wadithka kud.","Il a promis de venir."],
  ["Jaji vaba fa yosh.","C'est un mensonge."],
  ["Dat vaba thzi.","C'est vrai."],
  ["Dat vaba suth.","C'est faux."],
  ["Ahziss boka kor thzina.","Je veux savoir la vérité."],
  ["Qatoh ahziss, afa.","Ne m'interromps pas, s'il te plaît."],
  ["Roj drasith raj oviit.","Elle salue chaque étranger."],
  ["Jer dejoh iqna ahziss.","Tu ne peux pas me convaincre."],
  ["Korniit beba deliit.","Le maître félicite l'élève."],
  ["Jaadi hasaa ma Zakhar.","Ils nomment l'enfant Zakhar."]
 ],
 quiz:[
  ["« Yoshith » veut dire…",["promettre","mentir","saluer"],1],
  ["« C'est vrai » :",["Dat vaba suth.","Dat vaba thzi.","Dat vaba yosh."],1],
  ["« Je promets » :",["Ahziss wado.","Ahziss uradith.","Ahziss wadith."],2],
  ["« La vérité » :",["thzina","wado","thzi"],0]
 ],
 oral:[
  ["Je veux la vérité.","Ahziss boka thzina."],
  ["Appelle le médecin !","Hika danzaliit !"],
  ["Tu mens encore.","Jer yoshith pofa."]
 ]
},
{
 t:"Chez le guérisseur",
 but:"Expliquer ce qui ne va pas et suivre un conseil.",
 body:[
  "Un mot plein de poésie : <span class=\"ta\">wovar</span>, « vivant », est mot à mot « avec du sucre » (<span class=\"ta\">wo var</span>). Pour un Khajiit, le sucre et la vie ne font qu'un.",
  "Remarque le futur négatif dans le dialogue : <span class=\"ta\">sallidith</span> (mourir) → <span class=\"ta\">sallidithohse</span>, « ne mourra pas »."
 ],
 dialogue:[
  ["Zalrishajiit","Dras'kay. Rik vara ?","Bonjour. Comment vas-tu ?"],
  ["Toi","Na do. Ahziss mudu vaba ranseji.","Je ne vais pas bien. J'ai mal au ventre."],
  ["Zalrishajiit","Kaaka jer ritoka sunopal ?","Qu'as-tu mangé hier ?"],
  ["Toi","Tarmo marha an bisha skuma.","Du vieux poisson et trop de skooma."],
  ["Zalrishajiit","Jer vara skrunar, bo jer sallidithohse.","Tu es malade, mais tu ne mourras pas."],
  ["Toi","Do ! Kaaka ahziss yuj ras ?","Bien ! Que dois-je faire ?"],
  ["Zalrishajiit","Toja jajo alkalai an wano mi pala. An dov skuma !","Bois ce remède et repose-toi trois jours. Et pas de skooma !"],
  ["Toi","Ahziss wadith. Tonshe, zalrishajiit.","Je promets. Merci, guérisseur."]
 ],
 voc:[
  ["nojri","laver"],["ikasho","propre"],["fibi","sale"],["epusho","savon"],["dohi","serviette"],["sejika","peigne"],["wovar","vivant"],["sallidad","mort (qui ne vit plus)"],
  ["sallidith","mourir"],["nafi","maigre"],["gamin","gros, gras"],["athoku","cerveau"],["enartri","larme"],["zarpi","orteil"],["maku","coude"],["skuma","skooma"]
 ],
 ex:[
  ["Nojri jer tena suno wajo.","Lave tes mains avant le repas."],
  ["Ahziss tena vara ikasho.","Mes mains sont propres."],
  ["Jer budi vaba fibi.","Ta chemise est sale."],
  ["Ahziss deqe epusho an fa dohi.","J'ai besoin de savon et d'une serviette."],
  ["Tarmo aran sallidithka.","Le vieux roi est mort."],
  ["Jajo deba vaba sallidad.","Cet ours est mort."],
  ["Ahziss va wovar !","Je suis vivant !"],
  ["Jajo rian vaba bisha nafi.","Ce chien est trop maigre."],
  ["Ahziss qara vaba gamin.","Mon chat est gros."],
  ["Skuma vaba may'a dorr athoku.","Le skooma est mauvais pour le cerveau."],
  ["Fa enartri ranjith.","Une larme tombe."]
 ],
 quiz:[
  ["« Propre » :",["ikasho","nafi","fibi"],0],
  ["« Wovar », mot à mot « avec du sucre », veut dire…",["sucré","vivant","mort"],1],
  ["« Lave tes mains » :",["Nojri jer teno'a.","Ikasho jer tena.","Nojri jer tena."],2],
  ["« Tu ne mourras pas » :",["Jer sallidithohse.","Jer sallidithohka.","Jer sallidithse."],0]
 ],
 oral:[
  ["Mes mains sont sales.","Ahziss tena vara fibi."],
  ["Le chat est vivant.","Qara vaba wovar."],
  ["J'ai besoin de savon.","Ahziss deqe epusho."]
 ]
},
// ───────── Sixième ciel : la langue des lunes, grammaire fine et culture khajiit ─────────
{
 t:"J'étais, je serai",
 but:"Conjuguer être et avoir au passé et au futur.",
 body:[
  "Le verbe être a trois formes à chaque temps : une pour « je », une pour « il, elle », et une pour tous les autres (tu, nous, vous, ils).",
  "<b>Au passé :</b> <span class=\"ta\">vaber</span> (j'étais), <span class=\"ta\">vabera</span> (il était), <span class=\"ta\">vabeka</span> (tu étais, nous étions, ils étaient). <b>Au futur :</b> <span class=\"ta\">vase</span>, <span class=\"ta\">vabase</span>, <span class=\"ta\">varase</span>.",
  "<b>Avoir</b> suit le même dessin au passé : <span class=\"ta\">raber</span> (j'avais), <span class=\"ta\">rabera</span> (il avait), <span class=\"ta\">rabeka</span> (tu avais, nous avions, ils avaient).",
  "Pour la négation, le <span class=\"ta\">v</span> devient <span class=\"ta\">n</span>, comme au présent : <span class=\"ta\">naber</span> (je n'étais pas), <span class=\"ta\">nase</span> (je ne serai pas)."
 ],
 table:[
  ["je suis, j'étais, je serai","va / vaber / vase"],["il est, il était, il sera","vaba / vabera / vabase"],["tu es, nous sommes… (les autres)","vara / vabeka / varase"],
  ["j'ai, j'avais","rabi / raber"],["il a, il avait","rabiba / rabera"],["tu as, nous avons… (les autres)","raba / rabeka"],
  ["ne pas être, au passé","naber / nabera / nabeka"],["ne pas être, au futur","nase / nabase / narase"]
 ],
 voc:[
  ["vaber","j'étais"],["vabera","il était, elle était"],["vabeka","tu étais ; nous étions ; ils étaient"],["vase","je serai"],["vabase","il sera, elle sera"],["varase","tu seras ; nous serons ; ils seront"],["raber","j'avais"],["rabera","il avait, elle avait"],
  ["rabeka","tu avais ; nous avions ; ils avaient"],["naber","je n'étais pas"],["nabera","il n'était pas, elle n'était pas"],["nabeka","tu n'étais pas ; nous n'étions pas"],["nase","je ne serai pas"],["nabase","il ne sera pas, elle ne sera pas"],["madi","passé"],["musta","avenir, futur"]
 ],
 ex:[
  ["Sunopal, ahziss vaber skrunar.","Hier, j'étais malade."],
  ["Jer vabeka fa ma.","Tu étais un enfant."],
  ["Ahziss ahnurr vabera fa rakiit.","Mon père était soldat."],
  ["Ikopal, ahziss vase etofor.","Demain, je serai ici."],
  ["Jer varase fa do rishajiit.","Tu seras un bon mage."],
  ["Roj vabase kara.","Elle sera heureuse."],
  ["Ahziss raber fa rian.","J'avais un chien."],
  ["Jaadi rabeka na jah.","Ils avaient beaucoup d'argent."],
  ["Jan nabera etofor sunopal.","Il n'était pas ici hier."],
  ["Ahziss nase fano.","Je ne serai pas seul."],
  ["Ahzirr vabeka trevana.","Nous étions amis."],
  ["Madi vaba madi.","Le passé est le passé."]
 ],
 quiz:[
  ["« J'étais » :",["vase","vabera","vaber"],2],
  ["« Elle sera » :",["vabera","vabase","varase"],1],
  ["« Nous avions » :",["rabera","raber","rabeka"],2],
  ["« Il n'était pas ici » :",["Jan nabera etofor.","Jan nabase etofor.","Jan naba etofor."],0]
 ],
 oral:[
  ["J'étais fatigué.","Ahziss vaber zai."],
  ["Tu seras roi.","Jer varase aran."],
  ["Il avait une épée.","Jan rabera fa khelij."]
 ]
},
{
 t:"En train de…",
 but:"Dire ce qui est en cours, et qui a fait quoi.",
 body:[
  "<b>En train de :</b> on place le verbe être devant le verbe, qui ne change pas. <span class=\"ta\">Ahziss va ketra</span>, je suis en train de jouer ; <span class=\"ta\">Ahziss vaber ketra</span>, j'étais en train de jouer.",
  "<b>Le passif :</b> être au passé, puis le verbe au passé, et celui qui a fait l'action après <span class=\"ta\">iho</span> (par). <span class=\"ta\">Ahziss vaber jurka iho deba</span>, j'ai été blessé par l'ours. On préfère pourtant la phrase directe : <span class=\"ta\">Deba jurka ahziss</span>.",
  "Cette leçon rassemble aussi quelques petits mots très utiles : <span class=\"ta\">pe</span> (en haut de), <span class=\"ta\">fema</span> (en bas), <span class=\"ta\">ov</span> (hors de), <span class=\"ta\">tsin'ra</span> (tous)…"
 ],
 voc:[
  ["iho","par (celui qui fait l'action)"],["pe","en haut de"],["fema","vers le bas, en bas"],["huna","en arrière"],["ov","hors de"],["ajri","le long de"],["tohe'i","au travers de, de part en part"],["kerin","d'ici (un délai), au sein de"],
  ["uthevi","en face de, opposé"],["ihowodro","en passant par, via"],["tsin'ra","tous, tout entier"],["ash","n'importe quel"],["ashahz","n'importe qui"],["vaga","les autres"],["vayma","l'un ou l'autre"],["vaymoh","ni l'un ni l'autre"]
 ],
 ex:[
  ["Ahziss va rito.","Je suis en train de manger."],
  ["Roj vaba zaigu.","Elle est en train de dormir."],
  ["Ahzirr vara ketra.","Nous sommes en train de jouer."],
  ["Ahziss vaber gesh.","J'étais en train de lire."],
  ["Jaadi vabeka zha'ja.","Ils étaient en train de danser."],
  ["Ahziss vaber jurka iho deba.","J'ai été blessé par l'ours."],
  ["Ahziss vaber rava darka iho rasiniit.","J'ai été arrêté par le garde."],
  ["Qara khipe pe ra'shan.","Le chat grimpe en haut de l'arbre."],
  ["Qara heko ov paj.","Le chat court hors de la maison."],
  ["Ahzirr iit ajri esush.","Nous marchons le long du fleuve."],
  ["Wodro labak tohe'i vana.","La route passe au travers de la forêt."],
  ["Tsin'ra khajiit kefa var.","Tous les Khajiits aiment le sucre."],
  ["Ashahz dej dela ta'agra.","N'importe qui peut apprendre le ta'agra."],
  ["Vaga vara luk.","Les autres sont en retard."],
  ["Ahziss derodse kerin mi pala.","Je reviendrai d'ici trois jours."],
  ["So'paj vaba uthevi zalkavi.","La taverne est en face du temple."]
 ],
 quiz:[
  ["« Je suis en train de manger » :",["Ahziss ritoka.","Ahziss va rito.","Ahziss vaber rito."],1],
  ["« J'étais en train de lire » :",["Ahziss geshse.","Ahziss vaber gesh.","Ahziss va gesh."],1],
  ["Dans « Ahziss vaber jurka iho deba », le mot « iho » introduit…",["le lieu","celui qui a fait l'action","le moment"],1],
  ["« Tous les Khajiits » :",["vaga khajiit","tsin'ra khajiit","ash khajiit"],1]
 ],
 oral:[
  ["Je suis en train de boire.","Ahziss va toja."],
  ["Nous marchons le long de la route.","Ahzirr iit ajri wodro."],
  ["N'importe qui peut venir.","Ashahz dej kud."]
 ]
},
{
 t:"Moi-même, toi-même",
 but:"Parler de soi et raccourcir ses phrases.",
 body:[
  "<b>Soi-même :</b> on ajoute <span class=\"ta\">no</span> au pronom. <span class=\"ta\">jer</span> → <span class=\"ta\">jerno</span> (toi-même), <span class=\"ta\">jan</span> → <span class=\"ta\">janno</span>, <span class=\"ta\">roj</span> → <span class=\"ta\">rojno</span>. Pour « moi-même », on dit <span class=\"ta\">no</span> tout court : <span class=\"ta\">Ahziss nojri no</span>, je me lave.",
  "<b>Les formes courtes :</b> le pronom et le verbe être se soudent. <span class=\"ta\">ahziss va</span> → <span class=\"ta\">ziba</span> ; <span class=\"ta\">jer vara</span> → <span class=\"ta\">jera</span> ; <span class=\"ta\">jan vaba</span> → <span class=\"ta\">jaba</span> ; <span class=\"ta\">roj vaba</span> → <span class=\"ta\">roba</span> ; <span class=\"ta\">dat vaba</span> → <span class=\"ta\">daba</span>.",
  "<span class=\"ta\">etoba</span> veut dire « il y a ». Ne confonds pas <span class=\"ta\">jaba</span> (il est) avec <span class=\"ta\">jaba</span>, le pluriel de <span class=\"ta\">jabo</span> (les livres) : la phrase lève le doute. Et à l'oral, <span class=\"ta\">vara</span> se raccourcit souvent en <span class=\"ta\">ra</span>, <span class=\"ta\">vaba</span> en <span class=\"ta\">ba</span>."
 ],
 voc:[
  ["no","moi-même"],["jerno","toi-même"],["janno","lui-même"],["rojno","elle-même"],["dat'no","soi-même (pour une chose)"],["ahzirrno","nous-mêmes"],["balino","vous-mêmes"],["jaadino","eux-mêmes"],
  ["ziba","je suis (forme courte)"],["jera","tu es (forme courte)"],["jaba","il est (forme courte)"],["roba","elle est (forme courte)"],["daba","c'est (forme courte)"],["ahzirra","nous sommes (forme courte)"],["jaara","ils sont (forme courte)"],["etoba","il y a (forme courte)"]
 ],
 ex:[
  ["Ziba kara.","Je suis heureux."],
  ["Jera ahziss trevan.","Tu es mon ami."],
  ["Jaba fa do bajiit.","Il est un bon marchand."],
  ["Roba ahziss roliter.","Elle est ma sœur."],
  ["Daba zira fith jajopal.","Il fait très chaud aujourd'hui."],
  ["Ahzirra zai.","Nous sommes fatigués."],
  ["Jaara shabar so'paj.","Ils sont dans la taverne."],
  ["Etoba fa qara iso thzidi.","Il y a un chat sur le toit."],
  ["Ahziss nojri no.","Je me lave."],
  ["Jer vako jerno shabar da'khe.","Tu te vois dans l'eau."],
  ["Jan pur wo janno.","Il parle avec lui-même."],
  ["Roj kathith rojno.","Elle s'habille."],
  ["Ahzirr rasin ahzirrno.","Nous nous défendons."]
 ],
 quiz:[
  ["« Ziba » est la forme courte de…",["dat vaba","jer vara","ahziss va"],2],
  ["« Il y a un chat » :",["Daba fa qara.","Etoba fa qara.","Jaara fa qara."],1],
  ["« Je me lave » :",["No nojri ahziss.","Ahziss nojri no.","Ahziss nojri jerno."],1],
  ["« Eux-mêmes » :",["ahzirrno","jaadino","balino"],1]
 ],
 oral:[
  ["Je suis fatigué.","Ziba zai."],
  ["Il y a une tempête.","Etoba fa torfo."],
  ["Tu te défends.","Jer rasin jerno."]
 ]
},
{
 t:"Fabriquer des mots : -iit et -na",
 but:"Reconnaître et former soi-même des noms.",
 body:[
  "<b>-iit, celui qui… :</b> on l'ajoute à un nom ou à un verbe, en retirant la voyelle finale. <span class=\"ta\">pur</span> (parler) → <span class=\"ta\">puriit</span> (l'orateur) ; <span class=\"ta\">kame</span> (chevaucher) → <span class=\"ta\">kamiit</span> (le cavalier) ; <span class=\"ta\">dojtha</span> (acheter) → <span class=\"ta\">dojthiit</span> (l'acheteur).",
  "Le voisin est un <span class=\"ta\">sevepajiit</span> : celui de la maison (<span class=\"ta\">paj</span>) d'à côté (<span class=\"ta\">seve</span>).",
  "<b>-na, le nom de la chose :</b> on l'ajoute au mot entier. <span class=\"ta\">zegata</span> (fort) → <span class=\"ta\">zegatana</span> (la force) ; <span class=\"ta\">kestu</span> (sage) → <span class=\"ta\">kestuna</span> (la sagesse) ; <span class=\"ta\">bida</span> (commencer) → <span class=\"ta\">bidana</span> (le début). Seul un <span class=\"ta\">h</span> final tombe : <span class=\"ta\">valah</span> → <span class=\"ta\">valana</span>.",
  "Avec ces deux terminaisons, tu peux deviner des centaines de mots."
 ],
 voc:[
  ["puriit","orateur"],["zatiit","assistant"],["mavosiit","disciple, suiveur"],["dojthiit","acheteur"],["zarathiit","vagabond"],["kamiit","cavalier"],["durrarriit","écrivain"],["sevepajiit","voisin"],
  ["zegatana","force"],["serushna","beauté"],["kestuna","sagesse"],["eshona","gentillesse"],["zatayna","aide, secours"],["bidana","début"],["hanona","fin"],["deqena","besoin"]
 ],
 ex:[
  ["Ahziss sevepajiit vaba da'ij.","Mon voisin est bruyant."],
  ["Jajo puriit pur bisha.","Cet orateur parle trop."],
  ["Durrarriit dur fa ifa jabo.","L'écrivain écrit un nouveau livre."],
  ["Kamiit kame fa morto kafa.","Le cavalier monte un cheval noir."],
  ["Dojthiit boka fa do wara.","L'acheteur veut un bon prix."],
  ["Ahziss deqe jer zatayna.","J'ai besoin de ton aide."],
  ["Jer zegatana vaba jaga.","Ta force est grande."],
  ["Kestuna kud wo shivata.","La sagesse vient avec les années."],
  ["Serushna di Elsweyr vaba epazi.","La beauté d'Elsweyr est célèbre."],
  ["Dat vaba bidana di khisro.","C'est le début du voyage."],
  ["Dat vaba hanona di purna.","C'est la fin de l'histoire."],
  ["Zarathiit rabiboh pana.","Le vagabond n'a pas de foyer."]
 ],
 quiz:[
  ["« Sevepajiit », « celui de la maison d'à côté », est…",["le voisin","l'acheteur","le cavalier"],0],
  ["« La sagesse » (de kestu, sage) :",["kestith","kestiit","kestuna"],2],
  ["« La fin » :",["hanona","deqena","bidana"],0],
  ["« Celui qui écrit » :",["durrarriit","zatiit","puriit"],0]
 ],
 oral:[
  ["J'ai besoin d'aide.","Ahziss deqe zatayna."],
  ["C'est la fin.","Dat vaba hanona."],
  ["Mon voisin est gentil.","Ahziss sevepajiit vaba esho."]
 ]
},
{
 t:"Fabriquer des mots : -i, -ozay, -ith",
 but:"Former des adjectifs et des verbes.",
 body:[
  "<b>-i fait un adjectif :</b> après une consonne on ajoute <span class=\"ta\">i</span> (<span class=\"ta\">qoj</span>, la peur → <span class=\"ta\">qoji</span>, effrayant) ; une voyelle finale est remplacée (<span class=\"ta\">silla</span>, l'étoile → <span class=\"ta\">silli</span>, étoilé) ; après un <span class=\"ta\">i</span>, on écrit <span class=\"ta\">'i</span> (<span class=\"ta\">hadi</span>, utiliser → <span class=\"ta\">hadi'i</span>, utile).",
  "<b>-ozay veut dire « sans » :</b> <span class=\"ta\">qojozay</span> (sans peur), <span class=\"ta\">jahozay</span> (sans argent), <span class=\"ta\">hanozay</span> (sans fin), <span class=\"ta\">hadozay</span> (sans usage : inutile).",
  "<b>-ith fait un verbe :</b> <span class=\"ta\">dun</span> (bâtiment) → <span class=\"ta\">dunith</span> (construire) ; <span class=\"ta\">putuj</span> (peinture) → <span class=\"ta\">putujith</span> (peindre) ; <span class=\"ta\">fith</span> (chaud) → <span class=\"ta\">fithith</span> (chauffer)."
 ],
 voc:[
  ["qoji","effrayant"],["khiti","habile, adroit"],["hadi'i","utile"],["sharri","chanceux"],["seji","poilu, à fourrure"],["silli","étoilé"],["qojozay","sans peur, intrépide"],["jahozay","sans argent, fauché"],
  ["panozay","sans foyer, sans abri"],["hanozay","sans fin, infini"],["hadozay","inutile"],["khrassozay","sans griffes"],["dunith","construire, bâtir"],["putujith","peindre"],["fithith","chauffer"],["dushith","refroidir"]
 ],
 ex:[
  ["Jajo basik vaba qoji.","Cette grotte est effrayante."],
  ["Jajo drelkiit vaba zira khiti.","Ce forgeron est très habile."],
  ["Jindu vaba hadi'i.","La carte est utile."],
  ["Ahziss va sharri jajopal.","Je suis chanceux aujourd'hui."],
  ["Deba vaba fa seji naraj.","L'ours est un animal à fourrure."],
  ["Ayath vaba silli tokono tenurr.","Le ciel est étoilé pendant la nuit."],
  ["Jajo rakiit vaba qojozay.","Ce soldat est sans peur."],
  ["Ahziss va jahozay.","Je suis sans argent."],
  ["Khaj vaba hanozay.","Le désert est sans fin."],
  ["Fa dran khelij vaba hadozay.","Une épée émoussée est inutile."],
  ["Duniit dunith fa pojtri.","Le bâtisseur construit un pont."],
  ["Putujiit putujith hagi.","Le peintre peint le mur."],
  ["Ako fithith paj.","Le feu chauffe la maison."],
  ["Zhan dushith shamep.","Le vent refroidit la soupe."]
 ],
 quiz:[
  ["« Qojozay », « sans peur », veut dire…",["intrépide","lâche","effrayant"],0],
  ["« Inutile » (sans usage) :",["hadozay","hadi'i","hanozay"],0],
  ["« Construire » (de dun, le bâtiment) :",["duniit","dunozay","dunith"],2],
  ["« Étoilé » (de silla, l'étoile) :",["sillith","silli","sillozay"],1]
 ],
 oral:[
  ["C'est très utile.","Dat vaba zira hadi'i."],
  ["Je suis sans argent.","Ahziss va jahozay."],
  ["Le feu chauffe la soupe.","Ako fithith shamep."]
 ]
},
{
 t:"Noms et titres khajiit",
 but:"Comprendre les titres que portent les noms khajiits.",
 body:[
  "Beaucoup de Khajiits portent un titre accolé à leur nom. Il se choisit ou se reçoit du clan, et il vaut mieux n'en porter qu'un seul.",
  "<b>Devant le nom</b>, le titre est suivi d'une apostrophe et le nom garde sa majuscule : <span class=\"ta\">Ra'Zakhar</span>. <b>Après le nom</b>, il s'écrit en minuscules après un tiret : <span class=\"ta\">Garesh-ri</span>.",
  "Tu en reconnais plusieurs : <span class=\"ta\">ma</span> (l'enfant), <span class=\"ta\">ja'</span> (jeune), <span class=\"ta\">dar</span> (voler), et <span class=\"ta\">dro</span> et <span class=\"ta\">dra</span> que l'on retrouve dans <span class=\"ta\">dro'ahnurr</span> (grand-père) et <span class=\"ta\">dra'fado</span> (grand-mère)."
 ],
 table:[
  ["voleur, au sens de « malin » (homme)","Dar"],["la même chose pour une femme","Daro"],["guerrier","Do"],["grand-mère, vieille sage","Dra"],["grand-père, patriarche","Dro"],
  ["homme célibataire","J / Ja / Ji"],["mage, érudit ou guérisseur","Jo"],["mage, érudite ou guérisseuse","Ko"],["jeune femme de haute caste","La"],["jeune, enfant","M / Ma"],
  ["chef, homme de haut rang","Ra"],["général, homme du plus haut rang","Ri"],["adulte, ancien","S"]
 ],
 voc:[
  ["jhavanzi","tradition"],["jhavanzi'i","traditionnel"],["esashi","politesse, étiquette"],["anzi","lignée, ascendance"],["irot","important"],["irotna","importance"],["skai","fierté ; fier"],
  ["gaj","honte"],["aatot","conjoint (mari ou femme)"],["aaliter","frère ou sœur"],["redu","neveu"],["lisho","nièce"],["mama","petit-enfant"],["sa'barun","grand-parent"]
 ],
 ex:[
  ["Ahziss nak vaba Ra'Zakhar.","Mon nom est Ra'Zakhar."],
  ["Ra'Zakhar iit shothali.","Ra'Zakhar marche vers le marché."],
  ["Garesh-ri vaba fa jaga rak't'har.","Garesh-ri est un grand général."],
  ["Ma'Zakhar vaba fa ja'khajiit.","Ma'Zakhar est un jeune Khajiit."],
  ["Dro'Zakhar vaba ahziss sa'barun.","Dro'Zakhar est mon grand-parent."],
  ["Jhavanzi vaba irot dorr khajiit.","La tradition est importante pour les Khajiits."],
  ["Ahziss rabi qo aalitera.","J'ai deux frères et sœurs."],
  ["Ahziss redu vaba deliit.","Mon neveu est élève."],
  ["Ahziss lisho vaba zhajiit.","Ma nièce est danseuse."],
  ["Jer aatot vaba esho.","Ton conjoint est gentil."],
  ["Ahziss va skai.","Je suis fier."],
  ["Dat naba fa gaj.","Ce n'est pas une honte."],
  ["Jer anzi vaba tarmo an epazi.","Ta lignée est ancienne et célèbre."]
 ],
 quiz:[
  ["Dans « Ra'Zakhar », le titre « Ra » désigne…",["un enfant","un voleur","un chef, un homme de haut rang"],2],
  ["Un titre placé après le nom s'écrit…",["collé au nom : Gareshri","avec un tiret : Garesh-ri","avec une apostrophe : Garesh'ri"],1],
  ["« Dro » se donne à…",["une prêtresse","un grand-père, un patriarche","un jeune guerrier"],1],
  ["« La tradition » :",["jhavanzi","esashi","anzi"],0]
 ],
 oral:[
  ["Mon nom est Ra'Zakhar.","Ahziss nak vaba Ra'Zakhar."],
  ["La tradition est importante.","Jhavanzi vaba irot."],
  ["Ton neveu est gentil.","Jer redu vaba esho."]
 ]
},
{
 t:"Formes et mesures",
 but:"Décrire la forme et la taille des choses.",
 body:[
  "Tu connais <span class=\"ta\">seve</span>, le côté. Les figures comptent leurs côtés : <span class=\"ta\">miseve</span> (trois côtés : le triangle), <span class=\"ta\">sanseve</span> (quatre : le carré), puis <span class=\"ta\">vuseve</span>, <span class=\"ta\">shoseve</span>, <span class=\"ta\">ziseve</span> (cinq, six, huit côtés).",
  "Les dimensions se forment avec <b>-na</b> : <span class=\"ta\">suta</span> (long) → <span class=\"ta\">sutana</span> (la longueur) ; <span class=\"ta\">goru</span> (large) → <span class=\"ta\">goruna</span> ; <span class=\"ta\">ali</span> (haut) → <span class=\"ta\">alina</span> ; <span class=\"ta\">duto</span> (profond) → <span class=\"ta\">dutona</span>.",
  "On mesure à l'impériale : <span class=\"ta\">ins</span> (le pouce), <span class=\"ta\">fut</span> (le pied, pluriel <span class=\"ta\">futa</span>), <span class=\"ta\">pond</span> (la livre)."
 ],
 voc:[
  ["zrasha","cercle"],["sanseve","carré"],["miseve","triangle"],["ujki","ligne, trait"],["puk","point (petit rond)"],["jazrab","bord"],["metin","plat"],["gasefi","courbe, courbé"],
  ["fowe","étroit"],["iya","énorme"],["ali","élevé, haut (dans le ciel)"],["bushai","bas (peu élevé)"],["alina","hauteur"],["sutana","longueur"],["goruna","largeur"],["zwarhe","poids"]
 ],
 ex:[
  ["Zennji vaba fa jaga zrasha.","Jode est un grand cercle."],
  ["Miseve rabiba mi seva.","Le triangle a trois côtés."],
  ["Sanseve rabiba san seva.","Le carré a quatre côtés."],
  ["Pish fa ujki iso shen.","Dessine une ligne sur le papier."],
  ["Wodro vaba fowe etofor.","La route est étroite ici."],
  ["Jajo deba vaba iya !","Cet ours est énorme !"],
  ["Rhalar vaba metin.","La table est plate."],
  ["Khelij di vethiit vaba gasefi.","L'épée du Rougegarde est courbe."],
  ["Kaaka vaba alina di fasiiri ?","Quelle est la hauteur de la tour ?"],
  ["Kaaka vaba jer zwarhe ?","Quel est ton poids ?"],
  ["Khedun vaba ali, lozwe vaba bushai.","La montagne est haute, la vallée est basse."],
  ["Sutana di pojtri vaba janto futa.","La longueur du pont est de cent pieds."]
 ],
 quiz:[
  ["« Miseve », « trois côtés », est…",["un triangle","un cercle","un carré"],0],
  ["« Étroit » :",["metin","goru","fowe"],2],
  ["« La longueur » (de suta, long) :",["sutana","alina","goruna"],0],
  ["« Énorme » :",["ali","bushai","iya"],2]
 ],
 oral:[
  ["La route est étroite.","Wodro vaba fowe."],
  ["Dessine un cercle.","Pish fa zrasha."],
  ["La tour est haute.","Fasiiri vaba ali."]
 ]
},
{
 t:"Bénédictions et salutations",
 but:"Saluer et bénir comme un vrai Khajiit.",
 body:[
  "Les Khajiits se souhaitent le meilleur avec ce qu'ils ont de plus cher : les lunes, le sable chaud et le sucre. Tu connais <span class=\"ta\">Jobal kha'jay</span> et <span class=\"ta\">Ja'fith khaja</span> ; voici <span class=\"ta\">Sala kha'jay</span> (lunes radieuses) et <span class=\"ta\">Var an khaja</span> (sucre et sables).",
  "Pour souhaiter la réussite : <span class=\"ta\">Kha'jay siirithse jer draqo</span>, « les lunes éclaireront ton chemin ». Pour dire à quelqu'un qu'il a de la chance : <span class=\"ta\">Kha'jay krimir iso jer</span>, « les lunes te sourient ».",
  "Entre amis, on raccourcit : <span class=\"ta\">Jer do ?</span> (ça va ?). On répond <span class=\"ta\">Va do</span>, <span class=\"ta\">Na may'a</span> (pas mal) ou <span class=\"ta\">Va may'a</span> (ça va mal) : le « je » se devine.",
  "La surprise a son cri : <span class=\"ta\">Rajhin kodesh !</span>, « Ombre de Rajhin ! », du nom du dieu des voleurs."
 ],
 voc:[
  ["sala","radieux, lumineux"],["sala kha'jay","lunes radieuses"],["var an khaja","sucre et sables"],["kha'jay krimir iso jer","les lunes te sourient"],["kha'jay siirithse jer draqo","les lunes éclaireront ton chemin"],
  ["jer do ?","ça va ? (entre amis)"],["va may'a","je vais mal"],["na may'a","je ne vais pas mal"],["kaaka vara jer pur ?","que dis-tu ?"],["rajhin kodesh","ombre de Rajhin ! (surprise)"],
  ["sharra","chance"],["gzono","faveur"],["dalaa","pitié, clémence"],["hadal-ziir","gloire"]
 ],
 ex:[
  ["Sala kha'jay, trevan !","Lunes radieuses, ami !"],
  ["Var an khaja, za'yariit.","Sucre et sables, caravanier."],
  ["Kha'jay krimir iso jer.","Les lunes te sourient."],
  ["Kha'jay siirithse jer draqo.","Les lunes éclaireront ton chemin."],
  ["Rajhin kodesh ! Kaaka vaba jaji ?","Ombre de Rajhin ! Qu'est-ce que c'est ?"],
  ["Kaaka vara jer pur ?","Que dis-tu ?"],
  ["Na may'a, tonshe.","Pas mal, merci."],
  ["Ahziss deqe sharra.","J'ai besoin de chance."],
  ["Dalaa, afa !","Pitié, s'il te plaît !"],
  ["Hadal-ziir dorr rid-t'har !","Gloire à la Crinière !"],
  ["Ahziss atarr fa gzono.","Je demande une faveur."],
  ["Jer ifo vaba sala.","Ton visage est radieux."]
 ],
 quiz:[
  ["« Var an khaja » veut dire…",["lunes radieuses","bonne chasse","sucre et sables"],2],
  ["« Rajhin kodesh ! » exprime…",["la colère","la tristesse","la surprise"],2],
  ["« Les lunes te sourient » :",["Kha'jay vako jer.","Kha'jay krimir iso jer.","Kha'jay ibo iso jer."],1],
  ["« Na may'a » veut dire…",["je vais très bien","je vais mal","je ne vais pas mal"],2]
 ],
 oral:[
  ["Lunes radieuses !","Sala kha'jay !"],
  ["Sucre et sables.","Var an khaja."],
  ["Les lunes te sourient.","Kha'jay krimir iso jer."]
 ]
},
{
 t:"Jurons et moqueries",
 but:"Comprendre les piques que l'on se lance entre Khajiits.",
 body:[
  "Les moqueries khajiites sont imagées. <span class=\"ta\">jimetiit</span>, « celui qui boit du lait », se dit d'une mauviette. <span class=\"ta\">fumbadhassa</span>, « pattes lentes », d'un benêt. <span class=\"ta\">varzeva</span>, « queue de sucre », d'un maladroit.",
  "La pire honte est de ne pas avoir de griffes : <span class=\"ta\">khrassozay qojiit</span>, « lâche sans griffes ». Ceux qui n'ont pas de fourrure sont des <span class=\"ta\">jetwijijri</span> : des « peaux rasées ».",
  "Quand tout va de travers, on jure : <span class=\"ta\">Mor kha'jay !</span> (lunes sombres !), <span class=\"ta\">Dran khrassa !</span> (griffes émoussées !) ou simplement <span class=\"ta\">Ziss !</span>, dont personne ne sait plus le sens exact.",
  "À garder pour rire entre amis : un Khajiit a la griffe facile."
 ],
 voc:[
  ["jimetiit","buveur de lait (mauviette)"],["wafiit","idiot"],["thjiziit","sot, imbécile"],["thjiz","insensé"],["fumba","lent"],["fumbadhassa","pattes lentes (benêt)"],["varzeva","queue de sucre (maladroit)"],["khrassozay qojiit","lâche sans griffes"],
  ["ma'i","puéril, enfantin"],["dran khrassa","griffes émoussées ! (juron)"],["ziss","zut ! (juron)"],["mor kha'jay traajir jer","que les lunes sombres t'emportent !"],["taza","agacer"],["tazi","agaçant"],["mali","ennuyeux"],["o'zin","bizarre"]
 ],
 ex:[
  ["Jer vara fa jimetiit !","Tu es un buveur de lait !"],
  ["Haithoh, wafiit !","Ne bouge pas, idiot !"],
  ["Jer vara ma'i.","Tu es puéril."],
  ["Dran khrassa ! Ahziss vituka ahziss ziwo.","Griffes émoussées ! J'ai perdu ma clef."],
  ["Mor kha'jay traajir jer !","Que les lunes sombres t'emportent !"],
  ["Jan vaba fa khrassozay qojiit.","C'est un lâche sans griffes."],
  ["Jajo slarjay vaba zira fumba.","Ce chameau est très lent."],
  ["Jer taza ahziss.","Tu m'agaces."],
  ["Jaji rithana vaba tazi.","Cette chanson est agaçante."],
  ["Jajo jabo vaba mali.","Ce livre est ennuyeux."],
  ["Jaji vaba o'zin.","C'est bizarre."],
  ["Thjiziit pur, kestu ahz aro.","Le sot parle, le sage entend."]
 ],
 quiz:[
  ["« Jimetiit », « celui qui boit du lait », se dit d'…",["un ivrogne","un voleur","une mauviette"],2],
  ["« Varzeva », « queue de sucre », se moque d'…",["un gourmand","un maladroit","un menteur"],1],
  ["« Dran khrassa ! » veut dire…",["Lunes sombres !","Griffes émoussées !","Ombre de Rajhin !"],1],
  ["« Tu m'agaces » :",["Ahziss taza jer.","Jer taza ahziss.","Jer tazi ahziss."],1]
 ],
 oral:[
  ["Tu es puéril.","Jer vara ma'i."],
  ["C'est bizarre.","Jaji vaba o'zin."],
  ["Griffes émoussées !","Dran khrassa !"]
 ]
},
{
 t:"Penser, rêver, se souvenir",
 but:"Parler de ce qui se passe dans la tête.",
 body:[
  "Tu connais <span class=\"ta\">krozij</span> (penser) et <span class=\"ta\">kor</span> (savoir). <span class=\"ta\">korud</span> en est proche : c'est comprendre d'un coup, se rendre compte.",
  "Le rêve, <span class=\"ta\">aydo</span>, donne le verbe <span class=\"ta\">aydith</span> (rêver) ; le plan, <span class=\"ta\">naqo</span>, donne <span class=\"ta\">naqith</span> (prévoir).",
  "<span class=\"ta\">damith</span> veut dire « signifier » : <span class=\"ta\">Kaaka damith jajo hazur ?</span>, que signifie ce mot ? Le sens d'un mot se dit <span class=\"ta\">dama</span>.",
  "Après ces verbes, le second verbe reste tel quel : <span class=\"ta\">Ahzirr qidraka gada</span>, nous avons décidé de partir."
 ],
 voc:[
  ["anpa","se souvenir de"],["rajas","oublier"],["korud","réaliser, se rendre compte"],["qidra","décider"],["naqo","plan, projet"],["naqith","prévoir, planifier"],["ikeno","s'attendre à"],["zitra","soupçonner"],
  ["dosith","se demander"],["dosa","curieux"],["aydo","rêve"],["aydith","rêver"],["shay","sembler"],["damith","vouloir dire, signifier"],["dama","sens, signification"],["dayth","faire confiance à"]
 ],
 ex:[
  ["Ahziss anpa jer nak.","Je me souviens de ton nom."],
  ["Ahziss rajaska ahziss hovep.","J'ai oublié mon sac."],
  ["Rajasoh ahziss.","Ne m'oublie pas."],
  ["Ahzirr qidraka gada.","Nous avons décidé de partir."],
  ["Kaaka vaba jer naqo ?","Quel est ton plan ?"],
  ["Ahziss aydithka eja jer.","J'ai rêvé de toi."],
  ["Jer shay zai.","Tu sembles fatigué."],
  ["Kaaka damith jajo hazur ?","Que signifie ce mot ?"],
  ["Ahziss dayth jer.","Je te fais confiance."],
  ["Rasiniit zitra bajiit.","Le garde soupçonne le marchand."],
  ["Qara vaba dosa.","Le chat est curieux."],
  ["Ahziss dosith kador jan gadaka.","Je me demande pourquoi il est parti."],
  ["Dal ahziss korud.","Maintenant je me rends compte."]
 ],
 quiz:[
  ["« J'ai oublié » :",["Ahziss rajasoh.","Ahziss anpaka.","Ahziss rajaska."],2],
  ["« Un rêve » :",["dama","naqo","aydo"],2],
  ["« Que signifie ce mot ? » :",["Kaaka shay jajo hazur ?","Kaaka dama jajo hazur ?","Kaaka damith jajo hazur ?"],2],
  ["« Je te fais confiance » :",["Ahziss zitra jer.","Ahziss ikeno jer.","Ahziss dayth jer."],2]
 ],
 oral:[
  ["Je me souviens.","Ahziss anpa."],
  ["J'ai un plan.","Ahziss rabi fa naqo."],
  ["Tu sembles triste.","Jer shay booril."]
 ]
},
{
 t:"Le temps qui passe",
 but:"Parler de la vie, du passé et de ce qui change.",
 body:[
  "<span class=\"ta\">dre'i</span> veut dire « il y a », pour le temps écoulé. Il se place après la durée : <span class=\"ta\">mi shivata dre'i</span>, il y a trois ans.",
  "Tu connais <span class=\"ta\">ra'</span>, qui grandit les mots. <span class=\"ta\">ri'</span> va plus loin encore : <span class=\"ta\">tarmo</span> (vieux) devient <span class=\"ta\">ri'tarmo</span>, antique. L'histoire, <span class=\"ta\">madipurna</span>, est le « récit du passé » : <span class=\"ta\">madi</span> et <span class=\"ta\">purna</span>.",
  "Celui qui t'a précédé est un <span class=\"ta\">sunokhiit</span>, mot à mot « celui qui va avant » : <span class=\"ta\">suno</span>, <span class=\"ta\">khi</span> et <b>-iit</b>.",
  "Ce qui s'abîme : <span class=\"ta\">keja</span> (casser) → <span class=\"ta\">keji</span> (cassé) ; <span class=\"ta\">halku</span> (pourrir) → <span class=\"ta\">halki</span> (pourri). Et ce qui se répare : <span class=\"ta\">eks</span>."
 ],
 voc:[
  ["vijah","la vie (que l'on mène)"],["sallidadna","la mort"],["ri'tarmo","antique, très ancien"],["drithzaed","ère, époque"],["madipurna","histoire (le passé)"],["yena","changement"],["yenith","changer"],["tukbi","seconde (de temps)"],
  ["sunokhiit","prédécesseur"],["dre'i","il y a… (dans le passé)"],["keja","casser"],["keji","cassé"],["eks","réparer"],["halku","pourrir"],["halki","pourri"],["sri","garder"]
 ],
 ex:[
  ["Vijah vaba iso.","La vie est courte."],
  ["Ahziss kudka etofor mi shivata dre'i.","Je suis venu ici il y a trois ans."],
  ["Jajo zalkavi vaba ri'tarmo.","Ce temple est antique."],
  ["Skra'il yenith.","Tout change."],
  ["Ahziss kefa madipurna di Elsweyr.","J'aime l'histoire d'Elsweyr."],
  ["Jer kejaka ahziss pavuj !","Tu as cassé ma coupe !"],
  ["Eksiit eks keji bofu.","Le réparateur répare la chaise cassée."],
  ["Jeke halku tokono letos.","La viande pourrit pendant l'été."],
  ["Jajo vobil vaba halki.","Cette pomme est pourrie."],
  ["Sri jajo buzurr.","Garde ce secret."],
  ["Thza fa tukbi !","Attends une seconde !"],
  ["Dat vaba fa ifa drithzaed.","C'est une nouvelle ère."],
  ["Ahziss sunokhiit vabera fa kestu ariit.","Mon prédécesseur était un homme sage."]
 ],
 quiz:[
  ["« Il y a deux ans » :",["qo shivata dre'i","eta qo shivata","dre'i qo shivat"],0],
  ["« Madipurna », le « récit du passé », est…",["l'avenir","l'histoire","la mémoire"],1],
  ["« Cassé » :",["halki","keja","keji"],2],
  ["« Tout change » :",["Zwonil yenith.","Skra'il yenith.","Skra'il yena."],1]
 ],
 oral:[
  ["La vie est belle.","Vijah vaba serush."],
  ["Répare la porte.","Eks bago."],
  ["Garde la clef.","Sri ziwo."]
 ]
},
{
 t:"Le conte des lunes",
 but:"Écouter, au coin du feu, comment les Khajiits sont nés.",
 body:[
  "Les mots <span class=\"ta\">fado</span> (mère) et <span class=\"ta\">ahnurr</span> (père) viennent des deux premiers êtres des contes khajiits : Fadomai et Ahnurr. Voici leur histoire, telle qu'une grand-mère la raconte.",
  "Tu as maintenant tous les mots pour la suivre. <span class=\"ta\">Jobal kha'jay</span>, voyageur : ton ciel est complet."
 ],
 dialogue:[
  ["Dra'fado","Shijoh kranaj ako, ma. Ahziss pur fa ri'tarmo purna.","Assieds-toi près du feu, enfant. Je raconte une très vieille histoire."],
  ["Toi","Fa purna eja kha'jay ?","Une histoire sur les lunes ?"],
  ["Dra'fado","Jat. Kelemep shivata dre'i, Ahnurr an Fadomai vabeka fano shabar morna.","Oui. Il y a un million d'années, Ahnurr et Fadomai étaient seuls dans l'obscurité."],
  ["Dra'fado","Fadomai rabera na ma'a. Alkosh, Khenarthi, Azurah an vaga.","Fadomai eut beaucoup d'enfants : Alkosh, Khenarthi, Azurah et d'autres."],
  ["Toi","An kha'jay ?","Et les lunes ?"],
  ["Dra'fado","Zennji an zennrili vara zath ma'a di Fadomai.","Jode et Jone sont aussi des enfants de Fadomai."],
  ["Dra'fado","Fadomai danka Azurah buzurra di kha'jay.","Fadomai donna à Azurah les secrets des lunes."],
  ["Dra'fado","Arra Azurah raska khajiit.","Puis Azurah créa les Khajiits."],
  ["Toi","Jaji vaba fa ajo purna.","C'est une histoire merveilleuse."],
  ["Dra'fado","Anpa jaji. Khajiit vaba dov'kono fano vasa kha'jay.","Souviens-toi de cela : un Khajiit n'est jamais seul sous les lunes."]
 ],
 voc:[
  ["ajo","merveilleux"],["morna","obscurité"],["zrim","éclat, lueur"],["zrimi","scintillant"],["chi","air (que l'on respire)"],["saf","cendre"],["jiksho","poussière"],["yadi","écho"],
  ["khunu'tu","cœur (au sens figuré)"],["kasash","désir"],["anada","félicité, béatitude"],["nabuna","prophétie"],["nabiit","prophète"],["korotho","faucon"],["bazaro","aile"],["kruteso","plume (d'oiseau)"]
 ],
 ex:[
  ["Jajo purna vaba ajo.","Cette histoire est merveilleuse."],
  ["Ahziss qojithoh morna.","Je n'ai pas peur de l'obscurité."],
  ["Zrim di silla'a vaba serush.","L'éclat des étoiles est beau."],
  ["Chi vaba dush tuj khedun.","L'air est froid au sommet de la montagne."],
  ["Ako ras saf.","Le feu fait de la cendre."],
  ["Zhan torewah jiksho.","Le vent porte la poussière."],
  ["Ahziss aro fa yadi shabar basik.","J'entends un écho dans la grotte."],
  ["Jer vara shabar ahziss khunu'tu.","Tu es dans mon cœur."],
  ["Nabiit pur fa nabuna.","Le prophète dit une prophétie."],
  ["Korotho rabiba jaga bazara.","Le faucon a de grandes ailes."],
  ["Apash vituka fa kruteso.","L'oiseau a perdu une plume."],
  ["Santi vaba ahziss kasash.","La paix est mon désir."]
 ],
 quiz:[
  ["Dans le conte, qui crée les Khajiits ?",["Rajhin","Azurah","Alkosh"],1],
  ["« Merveilleux » :",["anada","zrimi","ajo"],2],
  ["« Un Khajiit n'est jamais seul » :",["Khajiit naba fano dal.","Khajiit vaba dov'kono fano.","Khajiit vaba raj'kono fano."],1],
  ["Le cœur, au sens figuré :",["khunu'tu","athoku","sunej"],0]
 ],
 oral:[
  ["Raconte une histoire.","Pur fa purna."],
  ["Tu es dans mon cœur.","Jer vara shabar ahziss khunu'tu."],
  ["Lunes brillantes, ami.","Jobal kha'jay, trevan."]
 ]
},
// ───────── Septième ciel : la guerre, les royaumes, les grands sentiments et les gestes ─────────
{
 t:"Idées, art et humour",
 but:"Parler de ce que l'on imagine et de ce qui fait rire.",
 body:[
  "Celui qui dessine, <span class=\"ta\">pish</span>, fait un <span class=\"ta\">pishna</span> : un dessin. C'est encore la terminaison <b>-na</b>, qui change un verbe en nom.",
  "<span class=\"ta\">fapa</span> est l'humour. Avec <b>-i</b> il donne <span class=\"ta\">fapi</span> (drôle), avec <b>-iit</b> le <span class=\"ta\">fapiit</span> : le bouffon, celui qui fait rire.",
  "<span class=\"ta\">zav</span> veut dire « certain ». Son contraire, <span class=\"ta\">radoz</span>, désigne ce que l'on ne connaît pas."
 ],
 voc:[
  ["zrini","idée, concept"],["jhav","moyen, manière"],["tele","lieu, endroit"],["taash","liste"],["kalaa","art"],["kali","artistique"],["watifad","image"],["pishna","dessin"],
  ["fapa","humour"],["fapi","drôle, comique"],["fapiit","bouffon, comédien"],["wakay","excuse"],["zav","certain, sûr"],["radoz","inconnu"],["kajarr","sport, compétition"],["zrakesho","course (sportive)"]
 ],
 ex:[
  ["Ahziss rabi fa zrini.","J'ai une idée."],
  ["Jaji vaba fa do zrini !","C'est une bonne idée !"],
  ["Etoba fa vago jhav.","Il y a un autre moyen."],
  ["Ahziss kor fa fea tele.","Je connais un endroit calme."],
  ["Bajiit dur fa taash.","Le marchand écrit une liste."],
  ["Kalaa di Elsweyr vaba epazi.","L'art d'Elsweyr est célèbre."],
  ["Jer pishna vaba zira kali.","Ton dessin est très artistique."],
  ["Jajo watifad vaba serush.","Cette image est belle."],
  ["Fapiit vaba zira fapi.","Le bouffon est très drôle."],
  ["Jer raboh fapa.","Tu n'as pas d'humour."],
  ["Jaji vaba fa may'a wakay.","C'est une mauvaise excuse."],
  ["Jer vara zav ?","Tu es sûr ?"],
  ["Wodro vaba radoz dorr ahziss.","La route m'est inconnue."],
  ["Kajarr vaba do dorr shu.","Le sport est bon pour le corps."],
  ["Fede kafa rakiz zrakesho.","Le cheval rapide gagne la course."]
 ],
 quiz:[
  ["« Une idée » :",["zrini","taash","tele"],0],
  ["« Fapi » veut dire…",["certain","artistique","drôle"],2],
  ["« Tu es sûr ? » :",["Jer vara fapi ?","Jer vara radoz ?","Jer vara zav ?"],2],
  ["« Zrakesho » est…",["une course","une excuse","une image"],0]
 ],
 oral:[
  ["J'ai une idée.","Ahziss rabi fa zrini."],
  ["C'est drôle.","Dat vaba fapi."],
  ["Je suis sûr.","Ahziss va zav."]
 ]
},
{
 t:"L'armée",
 but:"Nommer les grades et la vie des soldats.",
 body:[
  "Tu connais <span class=\"ta\">rakiit</span> (le soldat), <span class=\"ta\">kapat</span> (le capitaine) et <span class=\"ta\">rak't'har</span> (le général). Les autres grades sont des mots empruntés à la langue de Cyrodiil : <span class=\"ta\">korpo</span>, <span class=\"ta\">sargat</span>, <span class=\"ta\">lutet</span>, <span class=\"ta\">majo</span>, <span class=\"ta\">kerna</span>.",
  "L'officier, <span class=\"ta\">trovisiit</span>, est « celui du rang » : <span class=\"ta\">trovise</span> et <b>-iit</b>. L'écuyer, <span class=\"ta\">ja'pelin</span>, est un « jeune chevalier ».",
  "<span class=\"ta\">epalozay</span> : sans arme (<span class=\"ta\">epal</span>). <span class=\"ta\">samadi</span> est l'alliance, et <span class=\"ta\">samadith</span> le verbe : s'allier, unir."
 ],
 table:[
  ["caporal","korpo"],["sergent","sargat"],["lieutenant","lutet"],["capitaine","kapat"],["major","majo"],["colonel","kerna"],["général","rak't'har"]
 ],
 voc:[
  ["korpo","caporal"],["sargat","sergent"],["lutet","lieutenant"],["majo","major"],["kerna","colonel"],["trovisiit","officier"],["jihatt","mercenaire"],["ja'pelin","écuyer"],
  ["petan","groupe, équipe"],["ranarr","entraîner, s'entraîner"],["ranarrna","entraînement"],["samadi","alliance"],["samadith","s'allier, unir"],["rasina","défense"],["zerith","forcer, contraindre"],["epalozay","sans arme, désarmé"]
 ],
 ex:[
  ["Kerna pur wo rak't'har.","Le colonel parle avec le général."],
  ["Sargat ranarr ifa rakiit.","Le sergent entraîne les nouveaux soldats."],
  ["Ranarrna bida srenaz.","L'entraînement commence à l'aube."],
  ["Jihatt rak dorr jah.","Le mercenaire se bat pour l'argent."],
  ["Ja'pelin torewah qedin di pelin.","L'écuyer porte le bouclier du chevalier."],
  ["Lutet mavos kapat.","Le lieutenant suit le capitaine."],
  ["Korpo okuvo rakiit.","Le caporal compte les soldats."],
  ["Majo vaba fa trovisiit.","Le major est un officier."],
  ["Ahzirr samadithka wo tasmiit.","Nous nous sommes alliés avec les Nordiques."],
  ["Samadi vakiz qo renada vaba zegata.","L'alliance entre les deux royaumes est forte."],
  ["Rasina di jhadat vaba wapu.","La défense de la ville est faible."],
  ["Epalozay ahz dejoh rak.","Une personne sans arme ne peut pas se battre."],
  ["Aran zerith ahziss gada.","Le roi me force à partir."],
  ["Fa petan di rakiit rasin bago.","Un groupe de soldats défend la porte."]
 ],
 quiz:[
  ["« Sargat », mot emprunté à la langue de Cyrodiil, est…",["le garde","le siège","le sergent"],2],
  ["« S'entraîner » :",["ranarr","zerith","rasin"],0],
  ["« Epalozay » veut dire…",["sans peur","sans arme","sans défense"],1],
  ["« Une alliance » :",["rasina","samadi","petan"],1]
 ],
 oral:[
  ["Le sergent parle.","Sargat pur."],
  ["L'entraînement est difficile.","Ranarrna vaba saba."],
  ["Nous nous allions.","Ahzirr samadith."]
 ]
},
{
 t:"Le siège",
 but:"Raconter une ville assiégée, la conquête et la liberté.",
 body:[
  "Les machines de guerre disent ce qu'elles font : <span class=\"ta\">kethbazito</span>, la catapulte, est un « lance-pierre » (<span class=\"ta\">kethba</span> et <span class=\"ta\">zito</span>) ; <span class=\"ta\">khrazito</span>, la baliste, un « lance-griffe » ; <span class=\"ta\">bagokeja</span>, le bélier, un « casse-porte » (<span class=\"ta\">bago</span> et <span class=\"ta\">keja</span>).",
  "<span class=\"ta\">zrashadat</span>, le siège, vient de <span class=\"ta\">zrasha</span>, le cercle : on encercle la ville.",
  "De <span class=\"ta\">kete</span>, l'esclavage, viennent <span class=\"ta\">ketiit</span> (l'esclave) et <span class=\"ta\">ketepaj</span> (la prison). Son contraire, tu le connais : <span class=\"ta\">rava</span>, la liberté, d'où <span class=\"ta\">ravith</span>, libérer."
 ],
 voc:[
  ["zrashadat","siège (d'une ville)"],["zrashadith","assiéger"],["kethbazito","catapulte"],["khrazito","baliste"],["bagokeja","bélier (pour enfoncer les portes)"],["traajijazeri","s'emparer de, prendre de force"],["trajijazeriit","conquérant"],["vardariit","tueur, meurtrier"],
  ["ketiit","esclave"],["kete","esclavage"],["ravith","libérer"],["mezai","se soumettre"],["vadaj","dominer"],["vadajiit","maître (qui commande)"],["rakizi","victorieux"],["tuzdo","querelle, conflit"]
 ],
 ex:[
  ["Akriit zrashadith jhadat.","L'ennemi assiège la ville."],
  ["Zrashadat vabera suta.","Le siège fut long."],
  ["Kethbazito zito jaga kethba'a.","La catapulte lance de grosses pierres."],
  ["Bagokeja keja bago di krosho.","Le bélier casse la porte de la forteresse."],
  ["Khrazito vaba iso hagi.","La baliste est sur le mur."],
  ["Trajijazeriit traajijazerika renad.","Le conquérant s'est emparé du royaume."],
  ["Ketiit boka rava.","L'esclave veut la liberté."],
  ["Kete vaba may'a.","L'esclavage est mauvais."],
  ["Aran ravithka ketiit.","Le roi a libéré les esclaves."],
  ["Khajiit mezai dov'kono.","Un Khajiit ne se soumet jamais."],
  ["Vardariit vaba shabar ketepaj.","Le meurtrier est en prison."],
  ["Rakizi rakiit derod jhadatali.","Les soldats victorieux rentrent à la ville."],
  ["Aran vadaj renad.","Le roi domine le royaume."],
  ["Vadajiit hika ketiit.","Le maître appelle l'esclave."],
  ["Etoba fa tuzdo vakiz qo kapata.","Il y a une querelle entre les deux capitaines."]
 ],
 quiz:[
  ["« Bagokeja », le « casse-porte », est…",["la catapulte","le bélier","la prison"],1],
  ["« Libérer » :",["vadaj","mezai","ravith"],2],
  ["« L'ennemi assiège la ville » :",["Akriit zrashadat jhadat.","Akriit zrashadith jhadat.","Jhadat zrashadith akriit."],1],
  ["« Ketiit » veut dire…",["le maître","l'esclave","le conquérant"],1]
 ],
 oral:[
  ["Le siège est long.","Zrashadat vaba suta."],
  ["L'esclave est libre.","Ketiit vaba ravi."],
  ["Le roi est victorieux.","Aran vaba rakizi."]
 ]
},
{
 t:"Princes et hérétiques",
 but:"Connaître les noms khajiits des dieux, et parler du bien et du mal.",
 body:[
  "Les Khajiits donnent leurs propres noms aux dieux et aux Princes daedra. Tu en as déjà croisé plusieurs : <span class=\"ta\">Alkosh</span>, <span class=\"ta\">Khenarthi</span>, <span class=\"ta\">Azurah</span>, <span class=\"ta\">Lorkhaj</span>, <span class=\"ta\">Sheggorath</span>.",
  "En voici cinq autres : <span class=\"ta\">S'rendarr</span>, le dieu de la pitié ; <span class=\"ta\">Hermorah</span>, qui garde le savoir ; <span class=\"ta\">Merrunz</span>, le destructeur ; <span class=\"ta\">Mafala</span>, qui tisse les secrets ; et <span class=\"ta\">Sangiin</span>, le Prince des fêtes.",
  "<span class=\"ta\">moraz</span> est la faute morale, plus grave qu'un simple délit ; <span class=\"ta\">moraziit</span>, celui qui la commet. <span class=\"ta\">alijozay</span> : sans dieu (<span class=\"ta\">alij</span>)."
 ],
 table:[
  ["Akatosh","Alkosh"],["Kynareth","Khenarthi"],["Azura","Azurah"],["Lorkhan","Lorkhaj"],["Shéogorath","Sheggorath"],
  ["Stendarr","S'rendarr"],["Hermaeus Mora","Hermorah"],["Mérunès Dagon","Merrunz"],["Méphala","Mafala"],["Sanguine","Sangiin"]
 ],
 voc:[
  ["S'rendarr","Stendarr (dieu de la pitié)"],["Hermorah","Hermaeus Mora (Prince du savoir)"],["Merrunz","Mérunès Dagon (Prince de la destruction)"],["Mafala","Méphala (Prince des secrets)"],["Sangiin","Sanguine (Prince des fêtes)"],
  ["suthiit","hérétique"],["moraz","péché, faute grave"],["moraziit","pécheur"],["sinadath","cérémonie, rite"],["gatay","encens"],["sini","religieux"],["athri","spirituel"],["alijozay","impie, sans dieu"],["draj","le mal"],["khadok","chaos"],["khadoki","chaotique"]
 ],
 ex:[
  ["Hermorah kor tsin'ra buzurra.","Hermorah connaît tous les secrets."],
  ["Merrunz kefa khadok.","Merrunz aime le chaos."],
  ["Sangiin kefa vato an kathil.","Sangiin aime le vin et la musique."],
  ["S'rendarr vaba alij di dalaa.","S'rendarr est le dieu de la pitié."],
  ["Mafala sri na buzurra.","Mafala garde beaucoup de secrets."],
  ["Siniit dura gatay zalkaviali.","Le prêtre apporte de l'encens au temple."],
  ["Sinadath bida kumatenurr.","La cérémonie commence à minuit."],
  ["Suthiit daythoh alija.","L'hérétique ne croit pas aux dieux."],
  ["Moraziit atarr dalaa.","Le pécheur demande pitié."],
  ["Yosh vaba fa bishu moraz.","Un mensonge est une petite faute."],
  ["Jajo jabo vaba sini.","Ce livre est religieux."],
  ["Jajo ahz vaba alijozay.","Cette personne est impie."],
  ["Draj vaba zegata, bo zeto vaba saa zegata.","Le mal est fort, mais l'honneur est plus fort."],
  ["Ra'rak vaba khadoki.","La guerre est chaotique."]
 ],
 quiz:[
  ["« Hermorah » est le nom khajiit de…",["Mérunès Dagon","Stendarr","Hermaeus Mora"],2],
  ["« S'rendarr » est le dieu de…",["la fête","la guerre","la pitié"],2],
  ["« Le chaos » :",["khadok","moraz","draj"],0],
  ["« Alijozay » veut dire…",["sans fin","sans peur","sans dieu"],2]
 ],
 oral:[
  ["La cérémonie commence.","Sinadath bida."],
  ["Merrunz aime le chaos.","Merrunz kefa khadok."],
  ["C'est un péché.","Dat vaba fa moraz."]
 ]
},
{
 t:"Les deux royaumes",
 but:"Parler d'Elsweyr, de ses royaumes et de ce qui vient d'ailleurs.",
 body:[
  "Elsweyr est né de deux royaumes : <span class=\"ta\">Ne Quin-al</span> (Anequina), au nord, pays de désert et de guerriers, et <span class=\"ta\">Pa'alatiin</span> (Pellitine), au sud, pays de jungle et de marchands. Un mariage les a unis.",
  "Le mariage se dit <span class=\"ta\">rejizeva'a</span>, mot à mot « nouer les queues » : tu y reconnais <span class=\"ta\">zeva</span>, la queue.",
  "Pour dire d'où vient une chose, on ajoute <b>-i</b> : <span class=\"ta\">ne quin-ali</span> (d'Anequina), <span class=\"ta\">pa'alatiini</span> (de Pellitine). De même pour les peuples : <span class=\"ta\">alimer</span> → <span class=\"ta\">alimeri</span>, <span class=\"ta\">drenamer</span> → <span class=\"ta\">drenameri</span>, <span class=\"ta\">mormer</span> → <span class=\"ta\">mormeri</span>."
 ],
 voc:[
  ["Ne Quin-al","Anequina (le royaume du nord)"],["ne quin-ali","d'Anequina"],["Pa'alatiin","Pellitine (le royaume du sud)"],["pa'alatiini","de Pellitine"],["aa'aran","monarque"],["aa'aranana","monarchie"],["rejizeva'a","mariage"],["korahz","lien, relation"],
  ["alimeri","des Hauts-Elfes"],["drenameri","des Elfes des bois"],["mormeri","des Elfes noirs"],["dutomeri","des Dwemers"],["drelkameri","des Orques"],["owazmeri","des Falmers"],["yokudi","de Yokuda"]
 ],
 ex:[
  ["Elsweyr rabiba qo renada, Ne Quin-al an Pa'alatiin.","Elsweyr a deux royaumes : Anequina et Pellitine."],
  ["Ne Quin-al vaba tasmi renad.","Anequina est le royaume du nord."],
  ["Pa'alatiin vaba fa jheshik renad.","Pellitine est un royaume riche."],
  ["Fa rejizeva'a samadithka qo renada.","Un mariage a uni les deux royaumes."],
  ["Ne quin-ali rakiit vara zegata.","Les guerriers d'Anequina sont forts."],
  ["Pa'alatiini vato vaba epazi.","Le vin de Pellitine est célèbre."],
  ["Aa'aran vadaj renad.","Le monarque domine le royaume."],
  ["Rid-t'har naba fa aa'aran.","La Crinière n'est pas un monarque."],
  ["Alimeri jaba vara zabish.","Les livres des Hauts-Elfes sont chers."],
  ["Drenameri buna vara jai'do.","Les arcs des Elfes des bois sont les meilleurs."],
  ["Dutomeri duna vara ri'tarmo.","Les bâtiments des Dwemers sont antiques."],
  ["Drelkameri tedri vaba hokoh.","L'armure des Orques est lourde."],
  ["Mormeri kathil vaba o'zin.","La musique des Elfes noirs est bizarre."],
  ["Owazmeri basika vara mor.","Les grottes des Falmers sont sombres."],
  ["Yokudi khelija vara gasefi.","Les épées de Yokuda sont courbes."],
  ["Korahz vakiz qo renada vaba tarmo.","Le lien entre les deux royaumes est ancien."]
 ],
 quiz:[
  ["Les deux anciens royaumes d'Elsweyr sont…",["Ne Quin-al et Pa'alatiin","Zennji et Zennrili","Torval et Skyrim"],0],
  ["« Rejizeva'a », « nouer les queues », désigne…",["le mariage","la danse","la guerre"],0],
  ["« Le vin de Pellitine » :",["vato pa'alatiin","ne quin-ali vato","pa'alatiini vato"],2],
  ["« Un monarque » :",["aa'aran","aa'aranana","ja'aran"],0]
 ],
 oral:[
  ["Pellitine est riche.","Pa'alatiin vaba jheshik."],
  ["Le monarque est vieux.","Aa'aran vaba tarmo."],
  ["C'est un mariage.","Dat vaba fa rejizeva'a."]
 ]
},
{
 t:"Réussir et échouer",
 but:"Parler d'un problème, d'un risque et d'une réussite.",
 body:[
  "<span class=\"ta\">yajo</span> (réussir) et <span class=\"ta\">basar</span> (échouer) donnent leurs noms avec <b>-na</b> : <span class=\"ta\">yajona</span>, le succès, et <span class=\"ta\">basarna</span>, l'échec. De même <span class=\"ta\">wala</span> (essayer) donne <span class=\"ta\">walana</span>, la tentative.",
  "À un <span class=\"ta\">musha</span> (un problème) répond une <span class=\"ta\">rathana</span> (une solution), du verbe <span class=\"ta\">ratha</span>, résoudre.",
  "<span class=\"ta\">khat</span> est le risque : <span class=\"ta\">khati</span>, risqué, et <span class=\"ta\">khatith</span>, risquer. Avec <span class=\"ta\">ra'</span>, on voit grand : <span class=\"ta\">ra'kaba</span>, accomplir, et <span class=\"ta\">ra'kabana</span>, l'exploit."
 ],
 voc:[
  ["yajo","réussir"],["yajona","succès, réussite"],["basar","échouer"],["basarna","échec"],["musha","problème"],["ratha","résoudre"],["rathana","solution"],["khat","risque, danger"],
  ["khati","risqué, dangereux"],["khatith","risquer"],["walana","tentative, essai"],["ra'kaba","accomplir"],["ra'kabana","exploit, accomplissement"],["derabi","mériter"],["dahai","encourager, motiver"],["q'dai","se concentrer"]
 ],
 ex:[
  ["Ahziss walaka, bo ahziss basarka.","J'ai essayé, mais j'ai échoué."],
  ["Pofa wala, an jer yajose.","Essaie encore, et tu réussiras."],
  ["Ahzirr raba fa jaga musha.","Nous avons un gros problème."],
  ["Ahziss tosuvka fa rathana.","J'ai trouvé une solution."],
  ["Jer dej ratha jajo musha ?","Peux-tu résoudre ce problème ?"],
  ["Jajo wodro vaba khati tokono tenurr.","Cette route est dangereuse pendant la nuit."],
  ["Khatithoh jer vijah.","Ne risque pas ta vie."],
  ["Etoba fa jaga khat.","Il y a un grand danger."],
  ["Jer derabi fa sarefi.","Tu mérites un cadeau."],
  ["Kapat dahai rakiit.","Le capitaine encourage les soldats."],
  ["Q'dai, ma !","Concentre-toi, enfant !"],
  ["Jaji vabera fa jaga ra'kabana.","C'était un grand exploit."],
  ["Yajona kud wo zrishna.","Le succès vient avec le travail."],
  ["Dat vaba ahziss fatu walana.","C'est ma première tentative."],
  ["Basarna naba fa gaj.","L'échec n'est pas une honte."]
 ],
 quiz:[
  ["« J'ai échoué » :",["Ahziss yajoka.","Ahziss basarna.","Ahziss basarka."],2],
  ["« Une solution » :",["walana","rathana","musha"],1],
  ["« Khati » veut dire…",["mérité","risqué","réussi"],1],
  ["« Tu réussiras » :",["Jer yajona.","Jer yajose.","Jer yajoka."],1]
 ],
 oral:[
  ["J'ai un problème.","Ahziss rabi fa musha."],
  ["Essaie encore.","Pofa wala."],
  ["Tu mérites un cadeau.","Jer derabi fa sarefi."]
 ]
},
{
 t:"Regrets, envie et soucis",
 but:"Nommer les sentiments qui pèsent, et ceux qui consolent.",
 body:[
  "Tu connais <span class=\"ta\">kujo</span>, la colère. Avec <span class=\"ta\">ra'</span>, elle grandit : <span class=\"ta\">ra'kujo</span>, la fureur, et <span class=\"ta\">ra'kuji</span>, furieux.",
  "<span class=\"ta\">fus</span> est le regret, <span class=\"ta\">fusith</span> le verbe. Au pluriel : <span class=\"ta\">Ahziss raboh fusa</span>, je n'ai pas de regrets.",
  "<b>-na</b> fait les noms des sentiments : <span class=\"ta\">sadi</span> (loyal) → <span class=\"ta\">sadina</span> (la loyauté) ; <span class=\"ta\">mori</span> (coupable) → <span class=\"ta\">morina</span> (la culpabilité) ; <span class=\"ta\">yath</span> (haïr) → <span class=\"ta\">yathna</span> (la haine).",
  "Pour rassurer quelqu'un : <span class=\"ta\">Mokoh</span>, ne t'inquiète pas."
 ],
 voc:[
  ["fus","regret"],["fusith","regretter"],["yara","jalousie, envie"],["yari","jaloux, envieux"],["morina","culpabilité, remords"],["uradana","chagrin"],["mok","s'inquiéter"],["woorina","souci, inquiétude"],
  ["mala","ennui"],["kol","réconfort, confort"],["kolith","consoler, réconforter"],["ra'kujo","fureur, rage"],["ra'kuji","furieux"],["yathna","haine"],["peshar","audacieux, hardi"],["sadina","loyauté"]
 ],
 ex:[
  ["Ahziss raboh fusa.","Je n'ai pas de regrets."],
  ["Ahziss fusith ahziss hazura.","Je regrette mes mots."],
  ["Jan vaba yari eja ahziss ifa khelij.","Il est jaloux de ma nouvelle épée."],
  ["Yara vaba fa may'a trevan.","La jalousie est une mauvaise amie."],
  ["Mokoh, skra'il vaba do.","Ne t'inquiète pas, tout va bien."],
  ["Ahziss fado mok bisha.","Ma mère s'inquiète trop."],
  ["Jer raba fa woorina ?","Tu as un souci ?"],
  ["Roj kolith booril ma.","Elle console l'enfant triste."],
  ["Fa fith ako vaba fa jaga kol.","Un feu chaud est un grand réconfort."],
  ["Aran vaba ra'kuji.","Le roi est furieux."],
  ["Ra'kujo di Alkosh vaba qoji.","La fureur d'Alkosh est effrayante."],
  ["Yathna ras ra'rak.","La haine fait la guerre."],
  ["Peshar ahz yajo.","La personne audacieuse réussit."],
  ["Sadina vaba saa irot elo jah.","La loyauté est plus importante que l'argent."],
  ["Dariit rabiboh morina.","Le voleur n'a pas de remords."],
  ["Roj uradana vaba jaga.","Son chagrin est grand."],
  ["Mala vaba saa may'a elo zrishna.","L'ennui est pire que le travail."]
 ],
 quiz:[
  ["« Ne t'inquiète pas » :",["Mokka.","Mok.","Mokoh."],2],
  ["« Ra'kujo », une « grande colère », est…",["la jalousie","le regret","la fureur"],2],
  ["« La loyauté » (de sadi, loyal) :",["sadiit","sadina","sadith"],1],
  ["« Consoler » :",["kolith","fusith","mok"],0]
 ],
 oral:[
  ["Ne t'inquiète pas.","Mokoh."],
  ["Je n'ai pas de regrets.","Ahziss raboh fusa."],
  ["Le roi est furieux.","Aran vaba ra'kuji."]
 ]
},
{
 t:"Gestes et cris",
 but:"Décrire ce que font les corps, les pattes et les gueules.",
 body:[
  "Plusieurs de ces mots imitent un bruit : <span class=\"ta\">fassaa</span> (feuler, siffler comme un chat), <span class=\"ta\">kiitsi</span> (couiner), et <span class=\"ta\">qrarr</span> (grogner), que tu connais.",
  "<span class=\"ta\">shufuth</span>, s'incliner, c'est « plier le corps » : <span class=\"ta\">shu</span> (le corps) et <span class=\"ta\">futh</span> (plier).",
  "<span class=\"ta\">katataj</span> (mordre) donne <span class=\"ta\">katatajna</span>, la morsure ; <span class=\"ta\">ujith</span> (étreindre) va avec <span class=\"ta\">ujo</span>, l'étreinte."
 ],
 voc:[
  ["ujith","étreindre, serrer dans ses bras"],["ujo","étreinte, câlin"],["liski","embrasser"],["relith","lécher"],["katataj","mordre"],["katatajna","morsure"],["toket","griffer, gratter"],["bana","secouer"],
  ["foze","remuer (la queue)"],["fassaa","feuler, siffler"],["kiitsi","couiner"],["saniir","gémir, pleurnicher"],["mudra","geste, signe"],["shufuth","s'incliner"],["futh","plier, courber"],["udurr","frissonner"]
 ],
 ex:[
  ["Fado ujith roj ma.","La mère serre son enfant dans ses bras."],
  ["Dan ahziss fa ujo !","Donne-moi un câlin !"],
  ["Jan liski roj teno.","Il lui embrasse la main."],
  ["Qara relith dat dhass.","Le chat lèche sa patte."],
  ["Rian katatajka dariit.","Le chien a mordu le voleur."],
  ["Katatajna di mibek vaba bishu.","La morsure de la souris est petite."],
  ["Qara toket bago.","Le chat griffe la porte."],
  ["Rian foze dat zeva.","Le chien remue la queue."],
  ["Kuji qara fassaa.","Le chat en colère feule."],
  ["Mibek kiitsi vasa rhalar.","La souris couine sous la table."],
  ["Ma saniir zato jan vaba zai.","L'enfant pleurniche parce qu'il est fatigué."],
  ["Tsin'ra shufuth q'zi rid-t'har kud.","Tous s'inclinent quand la Crinière vient."],
  ["Bana ra'shan, an vobila ranjith.","Secoue l'arbre, et les pommes tombent."],
  ["Ahziss udurr zato dat vaba dush.","Je frissonne parce qu'il fait froid."],
  ["Jan ras fa mudra wo teno.","Il fait un geste avec la main."],
  ["Zegata zhan futh ra'shana.","Le vent fort plie les arbres."]
 ],
 quiz:[
  ["« Shufuth », « plier le corps », veut dire…",["s'incliner","mordre","frissonner"],0],
  ["« Le chien a mordu le voleur » :",["Rian katatajka dariit.","Dariit katatajka rian.","Rian katataj dariit."],0],
  ["« Un câlin » :",["mudra","ujo","foze"],1],
  ["« Fassaa » imite…",["un chien qui grogne","une souris qui couine","un chat qui feule"],2]
 ],
 oral:[
  ["Donne-moi un câlin.","Dan ahziss fa ujo."],
  ["Le chien remue la queue.","Rian foze dat zeva."],
  ["Je frissonne.","Ahziss udurr."]
 ]
},
{
 t:"Sous le toit",
 but:"Nommer encore la maison, ses objets et le ménage.",
 body:[
  "<span class=\"ta\">jhakapaj</span>, l'entrepôt, et <span class=\"ta\">ketepaj</span>, la prison, sont des maisons : tu y reconnais <span class=\"ta\">paj</span>.",
  "<span class=\"ta\">ikashith</span> (nettoyer) vient de <span class=\"ta\">ikasho</span> (propre), comme <span class=\"ta\">fithith</span> vient de <span class=\"ta\">fith</span>.",
  "<span class=\"ta\">lafana</span>, les ordures, vient du verbe <span class=\"ta\">lafa</span>, gaspiller : c'est ce que l'on a gâché."
 ],
 voc:[
  ["themer","plafond"],["sohanid","tapis"],["saiso","oreiller, coussin"],["zenabi","aiguille"],["krabakun","appartement"],["jhakapaj","entrepôt"],["zavahit","bureau (où l'on travaille)"],["yotra","coffre-fort"],
  ["basit","trou"],["kenibi","bâton, branche"],["zashka","balle, ballon"],["batodashi","tache"],["sipul","balayer"],["ikashith","nettoyer"],["lofith","envelopper, couvrir"],["lafana","ordures, déchets"]
 ],
 ex:[
  ["Themer vaba ali.","Le plafond est haut."],
  ["Qara zaigu iso sohanid.","Le chat dort sur le tapis."],
  ["Ahziss deqe fa linu saiso.","J'ai besoin d'un oreiller moelleux."],
  ["Budiit rabiba zenabi an tem.","Le tailleur a une aiguille et du fil."],
  ["Jah vaba shabar yotra.","L'argent est dans le coffre-fort."],
  ["Etoba fa basit shabar thzidi.","Il y a un trou dans le toit."],
  ["Ma'a ketra wo fa zashka.","Les enfants jouent avec une balle."],
  ["Rian dura fa kenibi.","Le chien apporte un bâton."],
  ["Jer budi rabiba fa batodashi.","Ta chemise a une tache."],
  ["Sipul jijri, afa.","Balaie le sol, s'il te plaît."],
  ["Ahziss ikashith ahziss vos raj vopom.","Je nettoie ma chambre chaque semaine."],
  ["Lofith barij shabar shen.","Enveloppe le pain dans du papier."],
  ["Zitoh lafana shabar esush !","Ne jette pas les ordures dans le fleuve !"],
  ["Jhakapaj vaba teko'i.","L'entrepôt est plein."],
  ["Ahziss krabakun vaba bishu bo ikasho.","Mon appartement est petit mais propre."],
  ["Kapat zrish shabar jan zavahit.","Le capitaine travaille dans son bureau."]
 ],
 quiz:[
  ["« Le plafond » :",["thzidi","sohanid","themer"],2],
  ["« Ikashith » (de ikasho, propre) veut dire…",["envelopper","nettoyer","balayer"],1],
  ["« Il y a un trou dans le toit » :",["Etoba fa basit shabar themer.","Etoba fa yotra shabar thzidi.","Etoba fa basit shabar thzidi."],2],
  ["« Une aiguille » :",["kenibi","zenabi","saiso"],1]
 ],
 oral:[
  ["Balaie le sol.","Sipul jijri."],
  ["Le plafond est haut.","Themer vaba ali."],
  ["Ta chemise a une tache.","Jer budi rabiba fa batodashi."]
 ]
},
{
 t:"La vie sauvage",
 but:"Parler des bêtes libres, de leurs petits et de la terre.",
 body:[
  "<span class=\"ta\">divifiba</span>, la boue, est de la « saleté mouillée » : <span class=\"ta\">divi</span> et <span class=\"ta\">fiba</span>. <span class=\"ta\">shupoma</span>, le squelette, ce sont les « os du corps » : <span class=\"ta\">shu</span> et <span class=\"ta\">upom</span>.",
  "Les petits prennent <span class=\"ta\">ma'</span> : <span class=\"ta\">ma'apash</span> (l'oisillon), <span class=\"ta\">ma'pograt</span> (le porcelet). Et <span class=\"ta\">ra'</span> grandit la tempête : <span class=\"ta\">ra'torfo</span>, l'ouragan.",
  "<span class=\"ta\">visu</span> est l'épine ; <span class=\"ta\">visi</span>, ce qui pique : pointu."
 ],
 voc:[
  ["sabaar","cactus"],["visu","épine, piquant"],["visi","pointu, épineux"],["divifiba","boue"],["fiba","saleté, terre (qui salit)"],["sashkre","champignon"],["esh","nid, tanière"],["yoka","bec"],
  ["ma'jot","insecte"],["sifa","proie"],["taro","prédateur"],["rhoj","sauvage"],["ma'apash","oisillon, poussin"],["jaibi","avorton (le plus petit de la portée)"],["shupoma","squelette"],["ra'torfo","ouragan"]
 ],
 ex:[
  ["Sabaar rabiba na visa.","Le cactus a beaucoup d'épines."],
  ["Sabaara jrantith shabar khaj.","Les cactus poussent dans le désert."],
  ["Etoba na divifiba iso wodro.","Il y a beaucoup de boue sur la route."],
  ["Etoba fiba iso jer budi.","Il y a de la saleté sur ta chemise."],
  ["Apash dunith fa esh shabar ra'shan.","L'oiseau construit un nid dans l'arbre."],
  ["Yoka di korotho vaba visi.","Le bec du faucon est pointu."],
  ["Mi ma'apasha vara shabar esh.","Trois oisillons sont dans le nid."],
  ["Taro oku dat sifa.","Le prédateur cherche sa proie."],
  ["Mibek vaba sifa di qara.","La souris est la proie du chat."],
  ["Jajo kafa vaba rhoj.","Ce cheval est sauvage."],
  ["Jaibi vaba jai bishu ja'qara.","L'avorton est le plus petit chaton."],
  ["Ahzirr tosuvka fa shupoma shabar basik.","Nous avons trouvé un squelette dans la grotte."],
  ["Ra'torfo kejaka thzidi di paj.","L'ouragan a cassé le toit de la maison."],
  ["Sashkra jrantith vasa ra'shana.","Les champignons poussent sous les arbres."],
  ["Ma'jot thosh kranaj luz.","L'insecte vole près de la lumière."]
 ],
 quiz:[
  ["« Divifiba », la « saleté mouillée », est…",["le champignon","la pluie","la boue"],2],
  ["« Une proie » :",["taro","esh","sifa"],2],
  ["« Ra'torfo », une « grande tempête », est…",["un squelette","un prédateur","un ouragan"],2],
  ["« Pointu » :",["rhoj","visu","visi"],2]
 ],
 oral:[
  ["Ce cheval est sauvage.","Jajo kafa vaba rhoj."],
  ["Le cactus a des épines.","Sabaar rabiba visa."],
  ["L'oiseau construit un nid.","Apash dunith fa esh."]
 ]
},
{
 t:"Couper, attacher, verser",
 but:"Donner des consignes à l'atelier et à la cuisine.",
 body:[
  "Voici des verbes de tous les jours. Pour donner un ordre, le verbe reste nu : <span class=\"ta\">Jeta barij</span>, coupe le pain.",
  "Pour interdire, on ajoute <b>-oh</b> après avoir retiré la voyelle finale : <span class=\"ta\">lafa</span> → <span class=\"ta\">Lafoh da'khe</span>, ne gaspille pas l'eau.",
  "<span class=\"ta\">koomurr</span>, sucrer, et <span class=\"ta\">soj</span>, brasser : deux verbes chers aux Khajiits."
 ],
 voc:[
  ["jeta","couper"],["foha","suspendre, accrocher"],["pefo","poser (à plat), coucher"],["hetu","fondre"],["boha","renverser, éclabousser"],["dajo","remuer (une soupe)"],["reji","attacher, nouer"],["prata","enlever, retirer"],
  ["qashar","éplucher, peler"],["koomurr","sucrer"],["soj","brasser"],["kamash","rétrécir, diminuer"],["tawa","équilibrer, tenir en équilibre"],["utan","atteindre"],["afo","vérifier, examiner"],["lafa","gaspiller"]
 ],
 ex:[
  ["Jeta barij wo ketud.","Coupe le pain avec le couteau."],
  ["Foha jer keshnip kranaj bago.","Accroche ton manteau près de la porte."],
  ["Pefo jabo iso rhalar.","Pose le livre sur la table."],
  ["Owaz hetu vasa magrus.","La neige fond sous le soleil."],
  ["Jer bohaka vato iso ahziss budi !","Tu as renversé du vin sur ma chemise !"],
  ["Dajo shamep, afa.","Remue la soupe, s'il te plaît."],
  ["Reji kafa kranaj ra'shan.","Attache le cheval près de l'arbre."],
  ["Prata jer tedri.","Enlève ton armure."],
  ["Qashar vobil dorr ma.","Épluche la pomme pour l'enfant."],
  ["Ahziss koomurr ahziss jimetu.","Je sucre mon lait."],
  ["Ahziss ahnurr soj do pajap.","Mon père brasse de la bonne bière."],
  ["Jer budi kamashka !","Ta chemise a rétréci !"],
  ["Zhajiit tawa iso fa dhass.","La danseuse tient en équilibre sur un pied."],
  ["Ahziss dejoh utan ovo.","Je ne peux pas atteindre le sommet."],
  ["Afo jer hovep suno jer gada.","Vérifie ton sac avant de partir."],
  ["Lafoh da'khe shabar khaj.","Ne gaspille pas l'eau dans le désert."]
 ],
 quiz:[
  ["« Coupe le pain » :",["Jeta barij.","Jetaka barij.","Jetoh barij."],0],
  ["« Ne gaspille pas » :",["Lafa.","Lafaka.","Lafoh."],2],
  ["« Koomurr » veut dire…",["éplucher","sucrer","brasser"],1],
  ["« Attacher » :",["reji","foha","prata"],0]
 ],
 oral:[
  ["Remue la soupe.","Dajo shamep."],
  ["Enlève ton manteau.","Prata jer keshnip."],
  ["Coupe la pomme.","Jeta vobil."]
 ]
},
{
 t:"Le contrat de la caravane",
 but:"Te faire engager par un maître de caravane.",
 body:[
  "Dernière halte de ce ciel : le maître de caravane te propose une place parmi les siens. Tout ce que tu as appris va servir.",
  "<span class=\"ta\">khivalah</span>, voyager, veut dire « aller loin » : <span class=\"ta\">khi</span> et <span class=\"ta\">valah</span>. <span class=\"ta\">zarathosh</span>, errer, a donné <span class=\"ta\">zarathiit</span>, le vagabond.",
  "<span class=\"ta\">saj</span> veut dire « faire » au sens d'agir ; pour fabriquer quelque chose, on garde <span class=\"ta\">ras</span>."
 ],
 dialogue:[
  ["Za'yariit","Jer boka khivalah wo ahzirr za'yar ?","Tu veux voyager avec notre caravane ?"],
  ["Toi","Jat. Kaaka ahziss yuj saj ?","Oui. Que dois-je faire ?"],
  ["Za'yariit","Jer ete kafa'a an jer sri jindu.","Tu t'occupes des chevaux et tu gardes la carte."],
  ["Toi","An kaaka ahziss yava ?","Et qu'est-ce que je reçois ?"],
  ["Za'yariit","Ahzirr daresh kabana. Raj ahz yava fa trun.","Nous partageons les gains : chaque personne reçoit une part."],
  ["Toi","Ahziss telai. Kalor ahziss zwintan ?","J'accepte. Où est-ce que je signe ?"],
  ["Za'yariit","Etofor. Dal jer vara fa za'yariit.","Ici. Maintenant, tu es un caravanier."],
  ["Toi","Q'zi ahzirr gada ?","Quand partons-nous ?"],
  ["Za'yariit","Ikopal, srenaz. Kafa'a fekamese etru khaj.","Demain, à l'aube. Les chevaux galoperont à travers le désert."],
  ["Za'yariit","Anpur ahziss, ahziss velk jer fa pajap.","Rappelle-moi : je te dois une bière."],
  ["Toi","Ahziss rajasohse.","Je n'oublierai pas."],
  ["Za'yariit","Do. Kha'jay siirithse ahzirr draqo.","Bien. Les lunes éclaireront notre chemin."]
 ],
 voc:[
  ["saj","agir, faire (une action)"],["yava","recevoir, obtenir"],["daresh","partager"],["telai","accepter"],["furo","révéler, dévoiler"],["s'virash","poursuivre"],["bek","mentionner"],["ete","gérer, s'occuper de"],
  ["zwintan","signer"],["anpur","rappeler (à quelqu'un)"],["talo","exiger"],["khivalah","voyager au loin"],["zarathosh","errer"],["fekame","galoper"],["kabana","gain, salaire"],["trun","part, morceau"]
 ],
 ex:[
  ["Kaaka jer saj ?","Que fais-tu ?"],
  ["Ahziss yavaka fa mino.","J'ai reçu une lettre."],
  ["Daresh jer barij wo jer trevan.","Partage ton pain avec ton ami."],
  ["Ahziss telai jer sarefi.","J'accepte ton cadeau."],
  ["Rishajiit furo fa buzurr.","Le mage révèle un secret."],
  ["Rasiniit s'virash dariit etru shothi.","Le garde poursuit le voleur à travers le marché."],
  ["Bekoh ahziss nak.","Ne mentionne pas mon nom."],
  ["Roj ete fa jaga fash.","Elle gère une grande boutique."],
  ["Zwintan rifti etofor.","Signe le contrat ici."],
  ["Anpur ahziss ikopal.","Rappelle-moi demain."],
  ["Aran talo jah.","Le roi exige de l'argent."],
  ["Ahziss boka khivalah Skyrimali.","Je veux voyager jusqu'en Skyrim."],
  ["Zarathiit zarathosh shabar khaj.","Le vagabond erre dans le désert."],
  ["Kafa fekame ajri esush.","Le cheval galope le long du fleuve."],
  ["Ahziss kabana vaba bishu.","Mon salaire est petit."],
  ["Dan ahziss fa trun di jeke.","Donne-moi un morceau de viande."]
 ],
 quiz:[
  ["Dans le dialogue, comment la caravane partage-t-elle les gains ?",["le maître garde tout","le plus fort prend tout","chacun reçoit une part"],2],
  ["« J'accepte » :",["Ahziss yava.","Ahziss telai.","Ahziss talo."],1],
  ["« Khivalah », « aller loin », veut dire…",["galoper","voyager","errer"],1],
  ["« Signe le contrat » :",["Furo rifti.","Zwintan rifti.","Bek rifti."],1]
 ],
 oral:[
  ["Que fais-tu ?","Kaaka jer saj ?"],
  ["J'accepte.","Ahziss telai."],
  ["Je veux voyager.","Ahziss boka khivalah."]
 ]
},
// ───────── Huitième ciel : les mots rares et l'art d'en fabriquer ─────────
{
 t:"Compter jusqu'au bout",
 but:"Compter les dizaines jusqu'à cent et classer jusqu'au douzième.",
 body:[
  "Tu as déjà croisé ces nombres dans les tableaux ; il est temps de t'en servir. Les dizaines ajoutent <b>-de</b> à l'unité : <span class=\"ta\">mi</span> → <span class=\"ta\">mide</span> (30), <span class=\"ta\">san</span> → <span class=\"ta\">sande</span> (40), <span class=\"ta\">sho</span> → <span class=\"ta\">shode</span> (60), et ainsi jusqu'à <span class=\"ta\">virde</span> (90).",
  "On juxtapose ensuite, la dizaine d'abord : <span class=\"ta\">sande qo</span> = 42, comme <span class=\"ta\">qode mi</span> = 23.",
  "<b>Classer :</b> le nombre, puis <b>-tu</b>. <span class=\"ta\">san</span> → <span class=\"ta\">santu</span> (quatrième), <span class=\"ta\">de</span> → <span class=\"ta\">detu</span> (dixième). Onze et douze se disent <span class=\"ta\">de fa</span> et <span class=\"ta\">de qo</span> ; pour les classer, on les écrit d'un seul tenant : <span class=\"ta\">defatu</span>, <span class=\"ta\">deqotu</span>."
 ],
 table:[
  ["30","mide"],["40","sande"],["50","vude"],["60","shode"],["70","rujade"],["80","zide"],["90","virde"],
  ["quatrième","santu"],["cinquième","vutu"],["sixième","shotu"],["septième","rujatu"],["huitième","zitu"],["neuvième","virtu"],["dixième","detu"],["onzième","defatu"],["douzième","deqotu"]
 ],
 voc:[
  ["mide","trente"],["sande","quarante"],["shode","soixante"],["rujade","soixante-dix"],["zide","quatre-vingts"],["virde","quatre-vingt-dix"],["santu","quatrième"],["vutu","cinquième"],
  ["shotu","sixième"],["rujatu","septième"],["zitu","huitième"],["virtu","neuvième"],["detu","dixième"],["defatu","onzième"],["deqotu","douzième"]
 ],
 ex:[
  ["Monkat rabiba mide pala.","Le mois a trente jours."],
  ["Jaji warith sande jaha.","Ça coûte quarante pièces."],
  ["Viha rabiba shode waka.","L'heure a soixante minutes."],
  ["Za'yar rabiba rujade slarjay'a.","La caravane a soixante-dix chameaux."],
  ["Etoba zide paja shabar shezov.","Il y a quatre-vingts maisons dans le village."],
  ["Virde an de vara janto.","Quatre-vingt-dix et dix font cent."],
  ["Sande qo rakiit rasin krosho.","Quarante-deux soldats défendent la forteresse."],
  ["Rawlteno vaba santu monkat.","Avril est le quatrième mois."],
  ["Roj vaba vutu shabar zrakesho.","Elle est cinquième dans la course."],
  ["Kumashivat vaba shotu monkat.","Juin est le sixième mois."],
  ["Jan vaba rujatu jor di aran.","Il est le septième fils du roi."],
  ["Ahziss gesh zitu khapa.","Je lis la huitième page."],
  ["Pajako vaba virtu monkat.","Septembre est le neuvième mois."],
  ["Jajopal vaba detu pal di khisro.","Aujourd'hui, c'est le dixième jour du voyage."],
  ["Magrus'balis vaba defatu monkat.","Novembre est le onzième mois."],
  ["Luksilla vaba deqotu monkat.","Décembre est le douzième mois."]
 ],
 quiz:[
  ["« Quarante » :",["santu","shode","sande"],2],
  ["« Detu » veut dire…",["dix","dixième","douzième"],1],
  ["Comment dit-on 42 ?",["sande qo","sande qotu","qo sande"],0],
  ["« Juin est le sixième mois » :",["Kumashivat vaba shode monkat.","Kumashivat vaba shotu monkat.","Kumashivat vaba sho monkata."],1]
 ],
 oral:[
  ["Ça coûte quarante pièces.","Jaji warith sande jaha."],
  ["Je suis le quatrième.","Ahziss va santu."],
  ["Le mois a trente jours.","Monkat rabiba mide pala."]
 ]
},
{
 t:"Devenir",
 but:"Dire ce que l'on devient, ce qui cause quoi et ce que l'on découvre.",
 body:[
  "<b>Devenir</b> se construit sur le verbe être, auquel on colle <span class=\"ta\">zeri</span> : <span class=\"ta\">va</span> → <span class=\"ta\">vazeri</span> (je deviens), <span class=\"ta\">vaba</span> → <span class=\"ta\">vabazeri</span> (il ou elle devient), <span class=\"ta\">vara</span> → <span class=\"ta\">varazeri</span> (tu deviens, nous devenons, ils deviennent).",
  "Au passé, « je suis devenu » se dit <span class=\"ta\">vaberzari</span> : on y reconnaît <span class=\"ta\">vaber</span>, j'étais, et la fin change un peu. Pour les autres personnes, les sources officielles ne s'accordent pas entre elles ; on s'en tient ici à cette forme sûre.",
  "<span class=\"ta\">ka</span> veut dire causer, et <span class=\"ta\">kana</span> est la cause. Ne le confonds pas avec la terminaison du passé : dans <span class=\"ta\">ritoka</span> (a mangé), <b>-ka</b> est collé au verbe ; ici, <span class=\"ta\">ka</span> est un mot à part.",
  "<span class=\"ta\">yotali</span>, c'est s'émerveiller, rester bouche bée, et non se poser une question : pour cela, on garde <span class=\"ta\">dosith</span>. <span class=\"ta\">nabu</span> (prédire) a donné <span class=\"ta\">nabuna</span>, la prophétie, et <span class=\"ta\">nabiit</span>, le prophète."
 ],
 table:[
  ["je deviens","vazeri"],["il devient, elle devient","vabazeri"],["tu deviens, nous devenons, vous devenez, ils deviennent","varazeri"],["je suis devenu","vaberzari"]
 ],
 voc:[
  ["vazeri","je deviens"],["vabazeri","il devient, elle devient"],["varazeri","tu deviens ; nous devenons ; ils deviennent"],["vaberzari","je suis devenu"],["ka","causer, provoquer"],["kana","cause"],["miira","réagir"],["miirana","réaction"],
  ["adrak","découvrir"],["adrakna","découverte"],["yotali","s'émerveiller"],["yotalina","émerveillement"],["woori","concerner"],["utrokuvo","justifier"],["nabu","prédire"]
 ],
 ex:[
  ["Ahziss vazeri tarmo.","Je deviens vieux."],
  ["Roj vabazeri fa ro'rishajiit.","Elle devient une sorcière."],
  ["Jer varazeri zegata.","Tu deviens fort."],
  ["Ja'qara'a varazeri qara'a.","Les chatons deviennent des chats."],
  ["Ahziss vaberzari fa bajiit.","Je suis devenu marchand."],
  ["Skuma ka skromu.","Le skooma cause la maladie."],
  ["Kaaka vaba kana di ako ?","Quelle est la cause du feu ?"],
  ["Rik jer miira ?","Comment réagis-tu ?"],
  ["Jan miirana vabera fede.","Sa réaction a été rapide."],
  ["Ahzirr boka adrak jajo tomir.","Nous voulons découvrir cette île."],
  ["Jajo adrakna vaba irot.","Cette découverte est importante."],
  ["Ma'a yotali tokono bay'arri.","Les enfants s'émerveillent pendant la fête."],
  ["Yotalina di ma vaba serush.","L'émerveillement de l'enfant est beau."],
  ["Jaji wooroh jer.","Cela ne te concerne pas."],
  ["Rik jer utrokuvo jer yosh ?","Comment justifies-tu ton mensonge ?"],
  ["Dovahz dej nabu musta.","Personne ne peut prédire l'avenir."]
 ],
 quiz:[
  ["« Je deviens » :",["vabazeri","varazeri","vazeri"],2],
  ["« Elle devient une sorcière » :",["Roj vabazeri fa ro'rishajiit.","Roj vazeri fa ro'rishajiit.","Roj vaberzari fa ro'rishajiit."],0],
  ["« Yotali » veut dire…",["se poser une question","s'émerveiller","prédire"],1],
  ["« Kana » est…",["une cause","une réaction","une découverte"],0]
 ],
 oral:[
  ["Je deviens vieux.","Ahziss vazeri tarmo."],
  ["Tu deviens fort.","Jer varazeri zegata."],
  ["Cela ne te concerne pas.","Jaji wooroh jer."]
 ]
},
{
 t:"Outils et savoir-faire",
 but:"Parler des outils, du talent et des affaires d'une compagnie.",
 body:[
  "Tu connaissais <span class=\"ta\">hadi'i</span> (utile) et <span class=\"ta\">hadozay</span> (inutile) : voici leur racine. <span class=\"ta\">hadi</span> veut dire utiliser, et <span class=\"ta\">hadina</span> est l'usage que l'on fait d'une chose.",
  "<span class=\"ta\">khito</span> est le talent, le savoir-faire. Tu connais déjà <span class=\"ta\">khiti</span> (habile) ; celui qui en manque est <span class=\"ta\">khitozay</span>.",
  "<span class=\"ta\">truqo</span>, le défaut, donne toute une famille : <span class=\"ta\">truqi</span> (défectueux) et <span class=\"ta\">truqozay</span> (sans défaut).",
  "<span class=\"ta\">etiit</span>, le gérant, est « celui qui gère » : <span class=\"ta\">ete</span> et <b>-iit</b>. Comme les autres noms en <b>-iit</b>, il garde la même forme au pluriel."
 ],
 voc:[
  ["bakat","outil"],["hadi","utiliser, se servir de"],["hadina","usage, emploi"],["khito","talent, savoir-faire"],["khitozay","malhabile, sans talent"],["sarik","compagnie, guilde"],["etiit","gérant"],["shabaja","investir, financer"],
  ["shabajana","investissement"],["durrarriss","faire don de"],["putuj","peinture (la matière)"],["sanvaga","motif"],["truqo","défaut"],["truqi","défectueux"],["truqozay","sans défaut"],["shesko","correct, passable"]
 ],
 ex:[
  ["Takji vaba fa bakat.","Le marteau est un outil."],
  ["Drelkiit hadi fa takji.","Le forgeron utilise un marteau."],
  ["Jajo bakat rabiba na hadina'a.","Cet outil a beaucoup d'usages."],
  ["Jer raba khito.","Tu as du talent."],
  ["Jajo putujiit vaba khitozay.","Ce peintre est malhabile."],
  ["Ahziss zrish dorr fa jaga sarik.","Je travaille pour une grande compagnie."],
  ["Etiit di sarik vaba jheshik.","Le gérant de la compagnie est riche."],
  ["Bajiit shabaja za'yar.","Le marchand finance la caravane."],
  ["Jaji vaba fa do shabajana.","C'est un bon investissement."],
  ["Jheshik bajiit durrarriss jah dorr zalkavi.","Le riche marchand fait don d'argent pour le temple."],
  ["Zitayoh hagi, putuj vaba yesho divi !","Ne touche pas le mur, la peinture est encore mouillée !"],
  ["Jajo qami rabiba fa serush sanvaga.","Ce tissu a un beau motif."],
  ["Jer khelij rabiba fa truqo.","Ton épée a un défaut."],
  ["Jajo qedin vaba truqi.","Ce bouclier est défectueux."],
  ["Jajo alaran vaba truqozay.","Ce diamant est sans défaut."],
  ["Jer zrishna vaba shesko.","Ton travail est correct."]
 ],
 quiz:[
  ["« Hadi » veut dire…",["peindre","investir","utiliser"],2],
  ["« Sans défaut » :",["truqi","truqozay","khitozay"],1],
  ["« Tu as du talent » :",["Jer raba truqo.","Jer raba khito.","Jer raba bakat."],1],
  ["« Etiit » est…",["le gérant","le motif","l'outil"],0]
 ],
 oral:[
  ["Tu as du talent.","Jer raba khito."],
  ["J'utilise un marteau.","Ahziss hadi fa takji."],
  ["C'est un bon investissement.","Jaji vaba fa do shabajana."]
 ]
},
{
 t:"Poids et mesures",
 but:"Mesurer en pouces, peser en livres et dire ce qui est serré, lisse ou régulier.",
 body:[
  "Les mesures viennent de la langue de Cyrodiil : <span class=\"ta\">ins</span> (le pouce), <span class=\"ta\">fut</span> (le pied), <span class=\"ta\">onz</span> (l'once), <span class=\"ta\">pond</span> (la livre) et <span class=\"ta\">ston</span> (le stone, un gros poids). Elles prennent le pluriel habituel : <span class=\"ta\">de futa</span>, dix pieds.",
  "Tu sais dire <span class=\"ta\">miseve</span> (triangle) et <span class=\"ta\">sanseve</span> (carré) : le nombre de côtés, puis <span class=\"ta\">seve</span>. On continue de la même façon : <span class=\"ta\">vuseve</span>, <span class=\"ta\">shoseve</span>, <span class=\"ta\">ziseve</span>.",
  "<span class=\"ta\">ja'dush</span> est un « petit froid » : frais. <span class=\"ta\">utro</span> se dit de ce qui est égal, plat, régulier ; avec <b>-ith</b>, on obtient <span class=\"ta\">utrith</span> : égaliser, aplanir. Et <span class=\"ta\">iken</span> est l'espace, le vide entre deux choses."
 ],
 table:[
  ["pouce","ins"],["pied","fut"],["once","onz"],["livre","pond"],["stone","ston"],["cinq côtés","vuseve"],["six côtés","shoseve"],["huit côtés","ziseve"]
 ],
 voc:[
  ["ins","pouce (la mesure)"],["fut","pied (la mesure)"],["onz","once"],["pond","livre (le poids)"],["ston","stone (mesure de poids)"],["repathdri","température"],["vuseve","pentagone"],["shoseve","hexagone"],
  ["ziseve","octogone"],["tatay","serré"],["slesan","lâche (pas serré)"],["kasi","lisse"],["ja'dush","frais"],["utro","régulier, égal"],["utrith","égaliser, aplanir"],["iken","espace"]
 ],
 ex:[
  ["Sutana di ketud vaba sho insa.","La longueur du couteau est de six pouces."],
  ["Alina di hagi vaba de futa.","La hauteur du mur est de dix pieds."],
  ["Zwarhe di jelwi vaba mi onza.","Le poids du bijou est de trois onces."],
  ["Dan ahziss qo ponda di jeke.","Donne-moi deux livres de viande."],
  ["Ahziss zwarhe vaba de stona.","Mon poids est de dix stones."],
  ["Kaaka vaba repathdri di da'khe ?","Quelle est la température de l'eau ?"],
  ["Vuseve rabiba vu seva.","Le pentagone a cinq côtés."],
  ["Shoseve rabiba sho seva.","L'hexagone a six côtés."],
  ["Ziseve rabiba zi seva.","L'octogone a huit côtés."],
  ["Jaja sotuda vara bisha tatay.","Ces bottes sont trop serrées."],
  ["Jer kraho vaba bisha slesan.","Ton pantalon est trop lâche."],
  ["Sej di jajo qara vaba kasi.","La fourrure de ce chat est lisse."],
  ["Tenurr vaba ja'dush shabar khaj.","La nuit est fraîche dans le désert."],
  ["Jajo wodro naba utro.","Cette route n'est pas régulière."],
  ["Duniit utrith jrobi.","Le bâtisseur égalise le plancher."],
  ["Etoba fa iken vakiz qo paja.","Il y a un espace entre les deux maisons."]
 ],
 quiz:[
  ["« Pond » est…",["un pied","une livre","un pouce"],1],
  ["Combien de côtés a un « shoseve » ?",["huit","six","cinq"],1],
  ["« Ces bottes sont trop serrées » :",["Jaja sotuda vara bisha kasi.","Jaja sotuda vara bisha slesan.","Jaja sotuda vara bisha tatay."],2],
  ["« Ja'dush », le « petit froid », veut dire…",["glacé","frais","tiède"],1]
 ],
 oral:[
  ["Dix pieds.","De futa."],
  ["La nuit est fraîche.","Tenurr vaba ja'dush."],
  ["C'est trop serré.","Dat vaba bisha tatay."]
 ]
},
{
 t:"Les petits mots précis",
 but:"Nuancer ce que l'on dit avec les petits mots qui changent tout.",
 body:[
  "<span class=\"ta\">to</span> situe à un endroit précis : <span class=\"ta\">to shothi</span>, au marché. <span class=\"ta\">izra</span> est le contraire de <span class=\"ta\">iso</span> (sur) : il dit que l'on quitte un support. <span class=\"ta\">toseve</span>, « au côté », veut dire de côté, à part.",
  "<span class=\"ta\">ba</span> veut dire « en tant que » : <span class=\"ta\">ba fa bajiit</span>, en tant que marchand. Pour dire que deux choses se ressemblent, on garde <span class=\"ta\">ifu</span> ; son contraire est <span class=\"ta\">ifoh</span>, contrairement à.",
  "<span class=\"ta\">ike</span> pose une condition (si tu viens…) ; <span class=\"ta\">ikeke</span> dit le doute entre oui et non : je ne sais pas <i>s'</i>il viendra.",
  "<span class=\"ta\">may'a</span> (mauvais) donne l'adverbe <span class=\"ta\">may'i</span> (mal) et sert à comparer : <span class=\"ta\">saa may'a</span>, « plus mauvais », pire ; <span class=\"ta\">jai may'a</span>, le pire. Enfin <span class=\"ta\">narase</span> complète le futur de « ne pas être » : <span class=\"ta\">nase</span>, <span class=\"ta\">nabase</span>, <span class=\"ta\">narase</span>."
 ],
 voc:[
  ["to","à (un endroit précis)"],["ba","en tant que"],["izra","de dessus, à bas de"],["toseve","de côté, à part"],["valqah","en l'absence de"],["valqahna","absence"],["ikeke","si (oui ou non)"],["ashrik","de toute façon"],
  ["vadoshij","à califourchon sur"],["ifoh","contrairement à"],["tsin'ri","entièrement"],["may'i","mal (la manière)"],["bishi","à peine"],["saa may'a","pire"],["jai may'a","le pire"],["narase","tu ne seras pas ; nous ne serons pas ; ils ne seront pas"]
 ],
 ex:[
  ["Ahziss va to shothi.","Je suis au marché."],
  ["Jan zrish ba fa barijiit.","Il travaille en tant que boulanger."],
  ["Qara jape izra rhalar.","Le chat saute de la table."],
  ["Nas jer khelij toseve.","Mets ton épée de côté."],
  ["Valqah aran, ro'aran t'harith.","En l'absence du roi, la reine dirige."],
  ["Jer valqahna vabera suta.","Ton absence a été longue."],
  ["Ahziss koroh ikeke jan kudse.","Je ne sais pas s'il viendra."],
  ["Ahziss khise ashrik.","J'irai de toute façon."],
  ["Ma shijoh vadoshij fa hagi.","L'enfant s'assied à califourchon sur un mur."],
  ["Ifoh ahziss liter, ahziss kefoh pajap.","Contrairement à mon frère, je n'aime pas la bière."],
  ["Alku vaba tsin'ri juna.","La bouteille est entièrement vide."],
  ["Jan ritha may'i.","Il chante mal."],
  ["Ahziss bishi aro jer.","Je t'entends à peine."],
  ["Jajo pajap vaba saa may'a elo da'khe.","Cette bière est pire que l'eau."],
  ["Jaji vaba jai may'a naqo.","C'est le pire plan."],
  ["Jer narase fano.","Tu ne seras pas seul."]
 ],
 quiz:[
  ["« Ikeke » sert à dire…",["si (à condition que)","parce que","si (oui ou non)"],2],
  ["« Je suis au marché » :",["Ahziss va izra shothi.","Ahziss va to shothi.","Ahziss va ba shothi."],1],
  ["« Pire », c'est-à-dire « plus mauvais » :",["jai may'a","may'i","saa may'a"],2],
  ["« Ashrik » veut dire…",["à peine","entièrement","de toute façon"],2]
 ],
 oral:[
  ["J'irai de toute façon.","Ahziss khise ashrik."],
  ["Il chante mal.","Jan ritha may'i."],
  ["Tu ne seras pas seul.","Jer narase fano."]
 ]
},
{
 t:"Le cœur et ses peines",
 but:"Parler de charme, d'amours et de regrets.",
 body:[
  "<span class=\"ta\">serush</span> se dit de toute beauté ; <span class=\"ta\">raijo</span> est le mot pour un bel homme, séduisant. <span class=\"ta\">jashe</span> veut dire charmer, et <span class=\"ta\">jashi</span>, charmant.",
  "Trois mots pour trois liens. <span class=\"ta\">aritrevan</span>, « ami d'amour », est le petit ami ou la petite amie : le mot ne change ni au féminin ni au pluriel. <span class=\"ta\">mahazi</span> est le compagnon ou la compagne avec qui l'on s'est engagé. <span class=\"ta\">walami</span> n'est qu'un amour de passage.",
  "<span class=\"ta\">rejizevith</span> (se marier) et la négation <b>-oh</b> donnent <span class=\"ta\">rejizevithoh</span> : divorcer.",
  "Sur <span class=\"ta\">fus</span>, le regret, on a fait <span class=\"ta\">wofus</span> (plein de regrets ; on y entend <span class=\"ta\">wo</span>, avec), <span class=\"ta\">wofusna</span> (le repentir) et <span class=\"ta\">fuski</span> (regrettable)."
 ],
 voc:[
  ["raijo","séduisant, bel homme"],["raijona","prestance, belle allure"],["jashe","charmer"],["jashi","charmant"],["mahazi","compagnon, compagne (de cœur)"],["aritrevan","petit ami, petite amie"],["walami","amant, amante (de passage)"],["vuzmi","plaisir"],
  ["vuzmi'i","agréable"],["krin","éclat de rire"],["jhapo","murmure"],["rejizevithoh","divorcer"],["wofus","plein de regrets"],["wofusna","repentir"],["fuski","regrettable"],["afeto","genre (garçon ou fille)"]
 ],
 ex:[
  ["Jajo pelin vaba raijo.","Ce chevalier est séduisant."],
  ["Raijona di ja'aran vaba epazi.","La prestance du prince est célèbre."],
  ["Roj ros jashe ahziss.","Sa voix me charme."],
  ["Jer vara zira jashi.","Tu es très charmant."],
  ["Roj vaba ahziss mahazi.","Elle est ma compagne."],
  ["Jan rabiba fa aritrevan.","Il a une petite amie."],
  ["Ro'aran rabiba fa walami.","La reine a un amant."],
  ["Zha'ja vaba ahziss vuzmi.","La danse est mon plaisir."],
  ["Jajo salatenurr vaba vuzmi'i.","Cette soirée est agréable."],
  ["Ahziss kefa jer krin.","J'aime ton rire."],
  ["Ahziss aro fa jhapo dena bago.","J'entends un murmure derrière la porte."],
  ["Jaadi boka rejizevithoh.","Ils veulent divorcer."],
  ["Dariit vaba wofus.","Le voleur est plein de regrets."],
  ["Jan wofusna vaba thzi.","Son repentir est vrai."],
  ["Jer valqahna vaba fuski.","Ton absence est regrettable."],
  ["Kaaka vaba afeto di ma'khajiit ?","De quel genre est le bébé khajiit ?"]
 ],
 quiz:[
  ["« Aritrevan », « ami d'amour », est…",["le petit ami ou la petite amie","le voisin","le mari"],0],
  ["« Divorcer » :",["rejizeva'a","rejizevith","rejizevithoh"],2],
  ["« Wofus » veut dire…",["agréable","charmant","plein de regrets"],2],
  ["« J'aime ton rire » :",["Ahziss kefa jer vuzmi.","Ahziss kefa jer jhapo.","Ahziss kefa jer krin."],2]
 ],
 oral:[
  ["Tu es charmant.","Jer vara jashi."],
  ["J'aime ton rire.","Ahziss kefa jer krin."],
  ["C'est regrettable.","Dat vaba fuski."]
 ]
},
{
 t:"Valeur, chance et bon sens",
 but:"Juger de ce qui a de la valeur, du sens, ou pas de chance.",
 body:[
  "<span class=\"ta\">yasta</span> est la valeur d'une personne ou d'une chose, celle qui ne se compte pas en pièces : pour le prix, on garde <span class=\"ta\">wara</span>. On en tire <span class=\"ta\">yasti</span> (digne, de valeur) et <span class=\"ta\">yastozay</span> (sans valeur).",
  "<span class=\"ta\">sharra</span> est la chance. Celui qu'elle a quitté est un <span class=\"ta\">k'sharraj</span>, un malchanceux ; l'adjectif est <span class=\"ta\">k'sharraji</span>.",
  "<span class=\"ta\">wodama</span> : « avec du sens » (<span class=\"ta\">wo</span> et <span class=\"ta\">dama</span>), ce qui veut dire quelque chose. Son contraire, <span class=\"ta\">gzalzi</span>, sert à la fois d'adjectif (absurde) et de nom (une absurdité).",
  "La terminaison <b>-na</b> fait encore des noms : <span class=\"ta\">yuj</span> (devoir) → <span class=\"ta\">yujna</span> (l'obligation) ; <span class=\"ta\">q'dai</span> (se concentrer) → <span class=\"ta\">q'daina</span> ; <span class=\"ta\">fifeh'rai</span> (se dépêcher) → <span class=\"ta\">fifeh'raina</span> (la hâte)."
 ],
 voc:[
  ["yasta","valeur (d'une personne)"],["yasti","digne, de valeur"],["yastozay","sans valeur"],["mezi","soumis"],["mezaina","soumission"],["k'sharraj","un malchanceux (la personne)"],["k'sharraji","malchanceux"],["wodama","plein de sens"],
  ["gzalzi","absurde ; absurdité"],["darr","sorte, type"],["baqu","trouvé, retrouvé"],["maaszi","nécessité"],["yujna","obligation"],["q'daina","concentration"],["fifeh'raina","hâte"],["rajasi","distrait, oublieux"]
 ],
 ex:[
  ["Jajo rakiit rabiba jaga yasta.","Ce soldat a une grande valeur."],
  ["Jan vaba fa yasti akriit.","C'est un ennemi digne."],
  ["Jajo sava vaba yastozay.","Cette amulette est sans valeur."],
  ["Jajo rian vaba mezi.","Ce chien est soumis."],
  ["Vadajiit talo mezaina.","Le maître exige la soumission."],
  ["Jan vaba fa k'sharraj.","C'est un malchanceux."],
  ["Ahziss va k'sharraji jajopal.","Je suis malchanceux aujourd'hui."],
  ["Jer hazura vara wodama.","Tes mots sont pleins de sens."],
  ["Jajo naqo vaba gzalzi.","Ce plan est absurde."],
  ["Kaaka darr di jhakri jer boka ?","Quelle sorte de thé veux-tu ?"],
  ["Viti jelwi vaba baqu.","Le bijou perdu est retrouvé."],
  ["Da'khe vaba fa maaszi shabar khaj.","L'eau est une nécessité dans le désert."],
  ["Bavto vaba fa yujna.","Payer est une obligation."],
  ["Jajo zhab deqe q'daina.","Ce jeu a besoin de concentration."],
  ["Fifeh'raina ka truqa.","La hâte cause des défauts."],
  ["Ahziss dro'ahnurr vaba rajasi.","Mon grand-père est distrait."]
 ],
 quiz:[
  ["« Yasta » est la valeur…",["d'un nombre","d'une personne, celle qui ne se compte pas","d'une marchandise, en pièces"],1],
  ["« Je suis malchanceux aujourd'hui » :",["Ahziss va rajasi jajopal.","Ahziss va k'sharraji jajopal.","Ahziss va sharri jajopal."],1],
  ["« Gzalzi » veut dire…",["plein de sens","absurde","soumis"],1],
  ["« Quelle sorte de thé veux-tu ? » :",["Kaaka yasta di jhakri jer boka ?","Kaaka yujna di jhakri jer boka ?","Kaaka darr di jhakri jer boka ?"],2]
 ],
 oral:[
  ["C'est absurde.","Dat vaba gzalzi."],
  ["Je suis malchanceux.","Ahziss va k'sharraji."],
  ["Quelle sorte ?","Kaaka darr ?"]
 ]
},
{
 t:"Ombres et malheurs",
 but:"Raconter les heures sombres : épreuves, drogues et folie.",
 body:[
  "<span class=\"ta\">jasiir</span> est la pénombre, cette lumière faible où tout devient gris. <span class=\"ta\">dek</span>, la disparition, a donné le verbe <span class=\"ta\">dekith</span> que tu connais.",
  "<span class=\"ta\">iya</span> (énorme) grossit les malheurs : dans <span class=\"ta\">iyamusha</span>, l'épreuve, on reconnaît <span class=\"ta\">musha</span>, le problème ; dans <span class=\"ta\">iyavardar</span>, le massacre, <span class=\"ta\">var dar</span>, tuer.",
  "<span class=\"ta\">raszai</span> ne se dit que des drogues qui font du mal, jamais d'un remède : pour soigner, on garde <span class=\"ta\">alkalai</span>. <span class=\"ta\">droqo</span> (étrangler, étouffer) a donné son nom à une plante : <span class=\"ta\">droqoshan</span>.",
  "<span class=\"ta\">ri'sallidad</span>, le martyr, est le « mort le plus honoré ». Les <span class=\"ta\">yenamer</span>, « elfes changés », sont les Chimers, ancêtres des Elfes noirs. Dans <span class=\"ta\">sheggorr</span>, la folie, on entend Sheggorath. Le dictionnaire écrit l'adjectif <span class=\"ta\">sheggorri</span>, avec deux r ; l'exclamation <span class=\"ta\">Jaji vaba sheggori !</span> que tu connais n'en prend qu'un."
 ],
 voc:[
  ["jasiir","pénombre"],["dek","disparition"],["iyamusha","épreuve, mauvaise passe"],["iyavardar","massacre"],["droqo","étrangler, étouffer"],["droqoshan","plante étrangleuse"],["raszai","drogue"],["raszith","droguer"],
  ["ri'sallidad","martyr"],["sheggorr","folie"],["sheggorri","fou, dément"],["yenamer","Chimer"],["raqona","duo de guerre"],["avek","passage"],["balej","organe"],["vijozay","sans vie"]
 ],
 ex:[
  ["Jasiir ranjith iso khaj.","La pénombre tombe sur le désert."],
  ["Dek di ja'aran vaba fa buzurr.","La disparition du prince est un secret."],
  ["Jajo zima vaba fa iyamusha dorr shezov.","Cet hiver est une épreuve pour le village."],
  ["Iyavardar di shezov vabera fa moraz.","Le massacre du village a été une faute grave."],
  ["Badab droqo jhadat.","Le brouillard étouffe la ville."],
  ["Fa droqoshan jrantith iso hagi.","Une plante étrangleuse pousse sur le mur."],
  ["Skuma vaba fa raszai.","Le skooma est une drogue."],
  ["Renrij raszithka rasiniit.","Le bandit a drogué le garde."],
  ["Rakiit sallidithka ifu fa ri'sallidad.","Le soldat est mort comme un martyr."],
  ["Sheggorath vaba alij di sheggorr.","Sheggorath est le dieu de la folie."],
  ["Jajo rishajiit vaba sheggorri.","Ce mage est fou."],
  ["Yenamer vaba anziit di mormer.","Le Chimer est l'ancêtre du Dunmer."],
  ["Ahziss liter an ahziss vara fa raqona.","Mon frère et moi formons un duo de guerre."],
  ["Etoba fa buzurr avek vasa tarjipaj.","Il y a un passage secret sous le palais."],
  ["Sunej vaba fa balej.","Le cœur est un organe."],
  ["Khaj shay vijozay, bo jaji naba thzi.","Le désert semble sans vie, mais ce n'est pas vrai."]
 ],
 quiz:[
  ["« Raszai » se dit…",["d'une drogue qui fait du mal","d'un remède","d'une épice"],0],
  ["« Iyamusha » est…",["un passage","une épreuve","un massacre"],1],
  ["« Le skooma est une drogue » :",["Skuma vaba fa balej.","Skuma vaba fa avek.","Skuma vaba fa raszai."],2],
  ["« Sheggorri » veut dire…",["sans vie","fou","martyr"],1]
 ],
 oral:[
  ["Le skooma est une drogue.","Skuma vaba fa raszai."],
  ["Ce mage est fou.","Jajo rishajiit vaba sheggorri."],
  ["Il y a un passage.","Etoba fa avek."]
 ]
},
{
 t:"Par tous les temps",
 but:"Décrire le temps et les paysages avec les adjectifs en -i.",
 body:[
  "Tu sais fabriquer un adjectif avec <b>-i</b>. Voici ce que cela donne pour le temps qu'il fait : <span class=\"ta\">rawl</span> (pluie) → <span class=\"ta\">rawli</span> (pluvieux), <span class=\"ta\">owaz</span> → <span class=\"ta\">owazi</span>, <span class=\"ta\">badab</span> → <span class=\"ta\">badabi</span>. Tu connaissais déjà <span class=\"ta\">buluti</span> et <span class=\"ta\">zhani</span>.",
  "Une voyelle finale est remplacée : <span class=\"ta\">torfo</span> → <span class=\"ta\">torfi</span> (orageux), <span class=\"ta\">zima</span> → <span class=\"ta\">zimi</span> (hivernal), <span class=\"ta\">vana</span> → <span class=\"ta\">vani</span> (boisé), <span class=\"ta\">jiksho</span> → <span class=\"ta\">jikshi</span> (poussiéreux), <span class=\"ta\">kethba</span> → <span class=\"ta\">kethbi</span> (pierreux).",
  "<span class=\"ta\">goorra</span>, le tonnerre, donne <span class=\"ta\">goorri</span> : tonitruant. Et <span class=\"ta\">bulutozay</span>, « sans nuage », se dit d'un ciel tout bleu.",
  "<span class=\"ta\">khaji</span> est l'adjectif de <span class=\"ta\">khaj</span>, le sable, le désert : sablonneux, désertique."
 ],
 voc:[
  ["rawli","pluvieux"],["owazi","neigeux"],["badabi","brumeux"],["torfi","orageux"],["zimi","hivernal"],["goorri","tonitruant"],["jikshi","poussiéreux"],["khaji","sablonneux, désertique"],
  ["vani","boisé"],["kodeshi","ombreux, ombragé"],["kethbi","pierreux"],["basiki","caverneux"],["da'khi","aqueux, plein d'eau"],["dreni","en bois"],["bulutozay","sans nuage"],["ikeni","spacieux"]
 ],
 ex:[
  ["Jajopal vaba fa rawli pal.","Aujourd'hui est un jour pluvieux."],
  ["Kheduna vara owazi tokono zima.","Les montagnes sont neigeuses pendant l'hiver."],
  ["Oonpal vaba badabi.","Le matin est brumeux."],
  ["Ayath vaba torfi, ahzirr maal etofor.","Le ciel est orageux, nous restons ici."],
  ["Fa zimi zhan kud tasmiitay.","Un vent hivernal vient du nord."],
  ["Deba rabiba fa goorri ros.","L'ours a une voix tonitruante."],
  ["Jajo jabo vaba jikshi.","Ce livre est poussiéreux."],
  ["Wodro vaba khaji.","La route est sablonneuse."],
  ["Lozwe vaba vani.","La vallée est boisée."],
  ["Ahzirr wano shabar fa kodeshi tele.","Nous nous reposons dans un lieu ombragé."],
  ["Draqo vaba kethbi an saba.","Le chemin est pierreux et difficile."],
  ["Jajo vos vaba mor an basiki.","Cette salle est sombre et caverneuse."],
  ["Shamep vaba bisha da'khi.","La soupe est trop aqueuse."],
  ["Ahziss rabi fa dreni epe.","J'ai un bol en bois."],
  ["Ayath vaba bulutozay jajopal.","Le ciel est sans nuage aujourd'hui."],
  ["Jer paj vaba ikeni.","Ta maison est spacieuse."]
 ],
 quiz:[
  ["« Rawli » veut dire…",["pluvieux","brumeux","neigeux"],0],
  ["« Hivernal » :",["zimi","zhani","torfi"],0],
  ["« Un ciel sans nuage » :",["Fa buluti ayath.","Fa torfi ayath.","Fa bulutozay ayath."],2],
  ["« Khaji » se dit d'un endroit…",["boisé","pierreux","sablonneux"],2]
 ],
 oral:[
  ["Le matin est brumeux.","Oonpal vaba badabi."],
  ["Le ciel est sans nuage.","Ayath vaba bulutozay."],
  ["Ta maison est spacieuse.","Jer paj vaba ikeni."]
 ]
},
{
 t:"À la cuisine et à la ferme",
 but:"Décrire les goûts et les gestes de la cuisine et de la ferme.",
 body:[
  "Quelques produits d'abord : <span class=\"ta\">aigam</span> (le bouillon), <span class=\"ta\">gijre</span> (l'orange, le fruit : la couleur se dit <span class=\"ta\">rovaj</span>) et <span class=\"ta\">zrajit</span>, l'alcool, qui a donné <span class=\"ta\">zrajiti</span>, ivre.",
  "Le petit du cochon se forme comme les autres petits : <span class=\"ta\">ma'pograt</span>, le porcelet.",
  "<b>-i</b> dit le goût ou l'odeur : <span class=\"ta\">shobi'i</span> (fruité), <span class=\"ta\">jimeti</span> (laiteux), <span class=\"ta\">dojni</span> (huileux), <span class=\"ta\">marhi</span> (qui sent le poisson). Et <span class=\"ta\">varozay</span> : sans sucre, un mot qu'un Khajiit prononce à contrecœur.",
  "<b>-ith</b> change le produit en geste : <span class=\"ta\">seduv</span> (épice) → <span class=\"ta\">seduvith</span> (épicer), <span class=\"ta\">alku</span> (bouteille) → <span class=\"ta\">alkith</span> (mettre en bouteille), <span class=\"ta\">sronup</span> (jus) → <span class=\"ta\">sronupith</span> (presser), <span class=\"ta\">jimetu</span> (lait) → <span class=\"ta\">jimetith</span> (traire), <span class=\"ta\">dojne</span> (huile) → <span class=\"ta\">dojnith</span> (huiler)."
 ],
 voc:[
  ["aigam","bouillon"],["gijre","orange (le fruit)"],["zrajit","alcool"],["ma'pograt","porcelet"],["jeki","riche en viande"],["jimeti","laiteux"],["dojni","huileux"],["shobi'i","fruité"],
  ["pihalki","au fromage"],["marhi","qui sent le poisson"],["varozay","sans sucre"],["seduvith","épicer"],["alkith","mettre en bouteille"],["sronupith","presser (un fruit)"],["jimetith","traire"],["dojnith","huiler"]
 ],
 ex:[
  ["Tajiit ras fa fith aigam.","Le cuisinier fait un bouillon chaud."],
  ["Ahziss qashar fa gijre.","J'épluche une orange."],
  ["Zrajit vaba may'a dorr ma'a.","L'alcool est mauvais pour les enfants."],
  ["Ma'pograt mavos pograt.","Le porcelet suit le cochon."],
  ["Jajo shamep vaba zira jeki.","Cette soupe est très riche en viande."],
  ["Jajo jhakri vaba jimeti.","Ce thé est laiteux."],
  ["Jajo marha vaba bisha dojni.","Ce poisson est trop huileux."],
  ["Jajo vato vaba shobi'i.","Ce vin est fruité."],
  ["Ahziss kefa pihalki barij.","J'aime le pain au fromage."],
  ["Jer tena vara marhi.","Tes mains sentent le poisson."],
  ["Ahziss toja varozay jhakri.","Je bois du thé sans sucre."],
  ["Tajiit seduvith jeke.","Le cuisinier épice la viande."],
  ["Sojiit alkith pajap.","Le brasseur met la bière en bouteille."],
  ["Ahziss sronupith qo wiza.","Je presse deux citrons."],
  ["Famer jimetith mezuba raj oonpal.","Le fermier trait les vaches chaque matin."],
  ["Drelkiit dojnith kurodat.","Le forgeron huile la serrure."]
 ],
 quiz:[
  ["« Gijre » est…",["un porcelet","une orange","un bouillon"],1],
  ["« Varozay » veut dire…",["très sucré","sans sucre","sans sel"],1],
  ["« Le fermier trait les vaches » :",["Famer jimetith mezuba.","Famer dojnith mezuba.","Famer alkith mezuba."],0],
  ["« Marhi » se dit de ce qui…",["sent le fromage","sent le poisson","est plein d'huile"],1]
 ],
 oral:[
  ["J'épluche une orange.","Ahziss qashar fa gijre."],
  ["Ce vin est fruité.","Jajo vato vaba shobi'i."],
  ["Du thé sans sucre.","Varozay jhakri."]
 ]
},
{
 t:"Du nom au geste",
 but:"Changer un nom ou un adjectif en verbe avec -ith.",
 body:[
  "La terminaison <b>-ith</b> fait un verbe de presque tout. D'un nom : <span class=\"ta\">gano</span> (question) → <span class=\"ta\">ganith</span> (questionner) ; <span class=\"ta\">gurosh</span> (poison) → <span class=\"ta\">guroshith</span> (empoisonner) ; <span class=\"ta\">takji</span> (marteau) → <span class=\"ta\">takjith</span> (marteler) ; <span class=\"ta\">esh</span> (nid) → <span class=\"ta\">eshith</span> (nicher).",
  "D'un adjectif : <span class=\"ta\">baso</span> (simple) → <span class=\"ta\">basith</span> (simplifier) ; <span class=\"ta\">saba</span> (difficile) → <span class=\"ta\">sabith</span> (compliquer) ; <span class=\"ta\">mali</span> (ennuyeux) → <span class=\"ta\">malith</span> (ennuyer) ; <span class=\"ta\">kuji</span> (en colère) → <span class=\"ta\">kujith</span> (fâcher).",
  "La voyelle finale tombe toujours : <span class=\"ta\">paj</span> garde tout (<span class=\"ta\">pajith</span>, héberger), mais <span class=\"ta\">drelka</span> (métal) devient <span class=\"ta\">drelkith</span> : travailler le métal, forger.",
  "Ces verbes se conjuguent comme les autres : <span class=\"ta\">guroshithka</span> (a empoisonné), <span class=\"ta\">pajithse</span> (hébergera), <span class=\"ta\">sabithoh</span> (ne complique pas)."
 ],
 voc:[
  ["ganith","questionner, interroger"],["guroshith","empoisonner"],["takjith","marteler"],["pajith","héberger, abriter"],["drelkith","forger"],["basith","simplifier"],["sabith","compliquer"],["pesharith","braver, oser"],
  ["yarith","envier"],["malith","ennuyer"],["kujith","fâcher, mettre en colère"],["zrimith","briller"],["yadith","résonner"],["eshith","nicher"],["morazith","pécher"],["gajith","faire honte à"]
 ],
 ex:[
  ["Rasiniit ganith dariit.","Le garde questionne le voleur."],
  ["Egahz guroshithka vato di aran.","Quelqu'un a empoisonné le vin du roi."],
  ["Drelkiit takjith ra'hara.","Le forgeron martèle l'acier."],
  ["Ikepa pajith za'yariit.","L'auberge héberge les caravaniers."],
  ["Ahziss ahnurr drelkith khelija.","Mon père forge des épées."],
  ["Korniit basith gelwi dorr deliit.","Le maître simplifie la phrase pour l'élève."],
  ["Sabithoh jer vijah !","Ne complique pas ta vie !"],
  ["Pelin pesharith torfo.","Le chevalier brave la tempête."],
  ["Ahziss yarith jer khito.","J'envie ton talent."],
  ["Jajo purna malith ahziss.","Cette histoire m'ennuie."],
  ["Jer yosha kujith ahziss.","Tes mensonges me fâchent."],
  ["Silla'a zrimith shabar ayath.","Les étoiles brillent dans le ciel."],
  ["Ahziss ros yadith shabar basik.","Ma voix résonne dans la grotte."],
  ["Apasha eshith shabar ra'shan.","Les oiseaux nichent dans l'arbre."],
  ["Dariit morazith q'zi jan dar.","Le voleur pèche quand il vole."],
  ["Jer qoj gajith jer epako.","Ta peur fait honte à ta famille."]
 ],
 quiz:[
  ["« Ganith » vient de « gano », la question, et veut dire…",["questionner","deviner","répondre"],0],
  ["« Compliquer » :",["sabith","basith","malith"],0],
  ["« Les étoiles brillent » :",["Silla'a yadith.","Silla'a eshith.","Silla'a zrimith."],2],
  ["« Guroshithka » veut dire…",["a empoisonné","empoisonnera","n'empoisonne pas"],0]
 ],
 oral:[
  ["Les étoiles brillent.","Silla'a zrimith."],
  ["Cette histoire m'ennuie.","Jajo purna malith ahziss."],
  ["Ne complique pas.","Sabithoh."]
 ]
},
{
 t:"L'adieu du maître",
 but:"Remercier ton maître et lui dire au revoir.",
 body:[
  "Dernière halte du chemin : ton maître te laisse partir. Pour lui répondre, il te faut des noms, et tu sais les fabriquer : <b>-na</b> change un verbe ou un adjectif en nom.",
  "<span class=\"ta\">wano</span> (se reposer) → <span class=\"ta\">wanona</span> (le repos) ; <span class=\"ta\">yato</span> (rencontrer) → <span class=\"ta\">yatona</span> (la rencontre) ; <span class=\"ta\">dayth</span> (faire confiance) → <span class=\"ta\">daythna</span> (la confiance) ; <span class=\"ta\">saba</span> (difficile) → <span class=\"ta\">sabana</span> (la difficulté).",
  "<span class=\"ta\">korna'a</span>, les enseignements, est simplement le pluriel de <span class=\"ta\">korna</span>, la connaissance.",
  "Et après ? Il reste à parler. <span class=\"ta\">Kha'jay draqith jer</span> : que les lunes te guident."
 ],
 dialogue:[
  ["Korniit","Dras'kay, deliit. Jer khisro hano jajopal.","Bonjour, élève. Ton voyage finit aujourd'hui."],
  ["Toi","Tonshe dorr jer korna'a, korniit.","Merci pour tes enseignements, maître."],
  ["Korniit","Jer raba shurh'dona an dosana.","Tu as du courage et de la curiosité."],
  ["Toi","Ahziss raber na sabana'a.","J'avais beaucoup de difficultés."],
  ["Korniit","Raj sabana rabiba fa rathana.","Chaque difficulté a une solution."],
  ["Toi","Kaaka ahziss yuj saj dal ?","Que dois-je faire maintenant ?"],
  ["Korniit","Fatu, wanona. Arra, pur ta'agra wo tsin'ra khajiit.","D'abord, du repos. Puis parle ta'agra avec tous les Khajiits."],
  ["Toi","Ahziss rajasohse jajo yatona.","Je n'oublierai pas cette rencontre."],
  ["Korniit","Sri fa do anpana di ahzirr.","Garde un bon souvenir de nous."],
  ["Toi","Jer raba ahziss daythna, raj'kono.","Tu as ma confiance, toujours."],
  ["Korniit","Ahziss rabi fa zavina, jer yajose.","J'ai une certitude : tu réussiras."],
  ["Toi","Gadana, korniit. Kha'jay draqith jer.","Au revoir, maître. Que les lunes te guident."],
  ["Korniit","Sala kha'jay, trevan. Jer narase fano.","Lunes radieuses, ami. Tu ne seras pas seul."]
 ],
 voc:[
  ["korna'a","enseignements"],["shurh'dona","courage"],["dosana","curiosité"],["sabana","difficulté"],["wanona","repos"],["yatona","rencontre, réunion"],["anpana","souvenir"],["daythna","confiance"],
  ["fanona","solitude"],["zaiguna","sommeil"],["vituna","perte"],["bebana","louange, éloge"],["thzana","attente"],["basona","simplicité"],["tawana","équilibre"],["zavina","certitude"]
 ],
 ex:[
  ["Tonshe dorr jer korna'a.","Merci pour tes enseignements."],
  ["Jer raba shurh'dona.","Tu as du courage."],
  ["Dosana vaba bidana di korna.","La curiosité est le début de la connaissance."],
  ["Raj sabana rabiba fa rathana.","Chaque difficulté a une solution."],
  ["Ahziss deqe wanona.","J'ai besoin de repos."],
  ["Ahziss rajasohse jajo yatona.","Je n'oublierai pas cette rencontre."],
  ["Sri fa do anpana di ahzirr.","Garde un bon souvenir de nous."],
  ["Jer raba ahziss daythna.","Tu as ma confiance."],
  ["Fanona vaba hokoh.","La solitude est lourde."],
  ["Fa do zaiguna vaba fa alkalai.","Un bon sommeil est un remède."],
  ["Vituna di fa trevan vaba ranseji.","La perte d'un ami est douloureuse."],
  ["Jer derabi jajo bebana.","Tu mérites cette louange."],
  ["Thzana vabera suta.","L'attente a été longue."],
  ["Ahziss kefa basona di jajo paj.","J'aime la simplicité de cette maison."],
  ["Tawana vakiz zrishna an wanona vaba irot.","L'équilibre entre le travail et le repos est important."],
  ["Ahziss rabi fa zavina, jer yajose.","J'ai une certitude : tu réussiras."]
 ],
 quiz:[
  ["Dans le dialogue, que conseille d'abord le maître ?",["un combat","du repos","un long voyage"],1],
  ["« Merci pour tes enseignements » :",["Tonshe dorr jer korna'a.","Tonshe dorr jer bebana.","Tonshe dorr jer sabana'a."],0],
  ["« Yatona » vient de « yato » et veut dire…",["une rencontre","un souvenir","une attente"],0],
  ["« Tu as ma confiance » :",["Jer raba ahziss daythna.","Jer raba ahziss fanona.","Jer raba ahziss zavina."],0]
 ],
 oral:[
  ["Merci pour tes enseignements.","Tonshe dorr jer korna'a."],
  ["J'ai besoin de repos.","Ahziss deqe wanona."],
  ["Tu as ma confiance.","Jer raba ahziss daythna."]
 ]
}
];
/** Les ciels : douze leçons chacun. [nom, ce que l'on y apprend] */
const CIELS=[
 ["Le ciel du voyageur","Les premiers pas"],
 ["Le ciel du foyer","La vie de tous les jours"],
 ["Le ciel du sablier","Le temps, les nombres et les liens"],
 ["Le ciel de Tamriel","Les terres, les peuples et les dieux"],
 ["Le ciel des sages","Le corps, le cœur et l'esprit"],
 ["Le ciel des lunes","La langue fine et l'âme khajiit"],
 ["Le ciel des griffes","La guerre, les royaumes et les gestes"],
 ["Le ciel des maîtres","Les mots rares et l'art d'en fabriquer"]
];
/** Noms propres : ils gardent leur majuscule sur les tuiles, même en tête de phrase. */
const PROPRES=["Elsweyr","Zakhar","Tamriel","Torval","Skyrim","Cyrodiil","Azurah","Alkosh","Khenarthi","Lorkhaj","Sheggorath","Rajhin","Mara","Ra'Zakhar","Ma'Zakhar","Dro'Zakhar","Garesh","Fadomai","Hermorah","Merrunz","Mafala","Sangiin","S'rendarr","Pa'alatiin","Quin-al","Anequina","Pellitine","Jode","Jone","Bordeciel","Yokuda"];
