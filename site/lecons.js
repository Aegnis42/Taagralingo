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
}
];
