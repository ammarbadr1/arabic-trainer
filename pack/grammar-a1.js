/* grammar-a1.js — lessons of the Grammar Learning Engine for the units of level A1. Notation: js/gle-kit.js in deutsch-trainer.
   Written with Claude for Arabic, not translated. Fully vocalized, pausal form at the end of a sentence. Vowel signs do not count in typed
   answers, so nothing that differs only in them is asked in a gap. Situations of the test (travel, music, sports, neighbors) never appear in a lesson. */
(()=>{
'use strict';
const U=LANG.GRAM.unit;

/* ---------- a1-2: masculine and feminine ---------- */
U('A1',1,{focus:'form',core:['d'],minutes:12,about:"Every noun is masculine or feminine, and هٰذَا or هٰذِهِ follows it.|Jedes Nomen ist männlich oder weiblich, und هٰذَا oder هٰذِهِ richtet sich danach.",
 skills:{
  g:["Masculine or feminine?|Männlich oder weiblich?",'ru',"Look at the last letter: ة means feminine. Without ة the word is usually masculine. Learn the exceptions أُمّ, بِنْت and شَمْس.|Schau auf den letzten Buchstaben: ة heißt weiblich. Ohne ة ist das Wort meistens männlich. Lerne die Ausnahmen أُمّ, بِنْت und شَمْس."],
  d:["هٰذَا or هٰذِهِ|هٰذَا oder هٰذِهِ",'rc',"هٰذَا with a masculine word, هٰذِهِ with a feminine one. There is no word for “is” and none for “a”.|هٰذَا bei einem männlichen Wort, هٰذِهِ bei einem weiblichen. Ein Wort für „ist“ und für „ein“ gibt es nicht."],
  p:["He is …, she is …|Er ist …, sie ist …",'rc',"For a woman, most job words get ة: هُوَ طَبِيب, but هِيَ طَبِيبَة.|Bei einer Frau bekommen die meisten Berufe ein ة: هُوَ طَبِيب, aber هِيَ طَبِيبَة."]},
 cards:{
  need:["Why do you need this?|Wozu brauchst du das?","You point at things and ask what they are. In Arabic the word for “this” already shows whether the thing is masculine or feminine.|Du zeigst auf Dinge und fragst, was das ist. Im Arabischen zeigt schon das Wort für „das“, ob das Ding männlich oder weiblich ist."],
  context:["In a new flat|In einer neuen Wohnung",{ex:[["[[هٰذَا]] بَاب.","This is a door.|Das ist eine Tür."],["[[هٰذِهِ]] غُرْفَة.","This is a room.|Das ist ein Zimmer."],["[[هٰذَا]] كُرْسِيّ.","This is a chair.|Das ist ein Stuhl."],["[[هٰذِهِ]] طَاوِلَة.","This is a table.|Das ist ein Tisch."]]},"“This is” has two forms here. Look at the end of the words: what is different?|„Das ist“ hat hier zwei Formen. Schau auf das Ende der Wörter: Was ist anders?"],
  g:["The last letter tells you|Der letzte Buchstabe verrät es",{table:[["Masculine|Männlich","Feminine|Weiblich"],["بَيْت","غُرْفَ[[ة]]"],["كِتَاب","صُورَ[[ة]]"],["قَلَم","سَيَّارَ[[ة]]"]]},"ة is only written at the end of a word. Before a pause you hear a short “a”.|ة steht nur am Wortende. Vor einer Pause hörst du ein kurzes „a“.","Three common words are feminine without ة:|Drei häufige Wörter sind ohne ة weiblich:",{ex:[["أُمّ","mother|Mutter"],["بِنْت","girl|Mädchen"],["شَمْس","sun|Sonne"]]}],
  d:["Two words for “this”|Zwei Wörter für „das“",{pair:[["Masculine|Männlich","[[هٰذَا]] كِتَاب.","This is a book.|Das ist ein Buch."],["Feminine|Weiblich","[[هٰذِهِ]] صُورَة.","This is a picture.|Das ist ein Bild."]]},"For a question put هَلْ in front. Nothing else changes.|Für eine Frage stellst du هَلْ davor. Sonst ändert sich nichts.",{ex:[["[[هَلْ]] هٰذَا قَلَم؟","Is this a pen?|Ist das ein Stift?"],["[[هَلْ]] هٰذِهِ سَيَّارَة؟","Is this a car?|Ist das ein Auto?"]]}],
  p:["He and she|Er und sie",{table:[["هُوَ","هِيَ",""],["طَبِيب","طَبِيبَ[[ة]]","doctor|Arzt, Ärztin"],["مُدَرِّس","مُدَرِّسَ[[ة]]","teacher|Lehrer, Lehrerin"],["طَالِب","طَالِبَ[[ة]]","student|Student, Studentin"]]},{ex:[["هُوَ [[طَبِيب]].","He is a doctor.|Er ist Arzt."],["هِيَ [[طَبِيبَة]].","She is a doctor.|Sie ist Ärztin."]]}],
  bridge:["What is different from your language|Was anders ist als in deiner Sprache","English has no gender for things: a table is “it”. In Arabic a table is a “she”. But you rarely have to guess, because ة shows it.|Deutsch hat drei Geschlechter, Arabisch nur zwei. Verlass dich nicht auf das Deutsche: „der Tisch“ ist im Arabischen weiblich. Dafür musst du selten raten, denn ة zeigt es."]},
 errors:{
  fem:['d',"The word is feminine.|Das Wort ist weiblich.","It ends in ة, or it is one of the exceptions, so هٰذِهِ goes with it.|Es endet auf ة oder gehört zu den Ausnahmen, deshalb steht هٰذِهِ.","هٰذِهِ غُرْفَة.","This is a room.|Das ist ein Zimmer."],
  mas:['d',"The word is masculine.|Das Wort ist männlich.","It has no ة at the end, so هٰذَا goes with it.|Am Ende steht kein ة, deshalb steht هٰذَا.","هٰذَا بَيْت.","This is a house.|Das ist ein Haus."],
  is:['d',"There is a word too many.|Ein Wort ist zu viel.","Arabic does not say “is” here: this + thing is a full sentence.|Arabisch sagt hier kein „ist“: das + Ding ist ein ganzer Satz.","هٰذَا كِتَاب.","This is a book.|Das ist ein Buch."],
  nota:['p',"ة is missing.|Das ة fehlt.","For a woman the word needs ة at the end.|Bei einer Frau braucht das Wort am Ende ein ة.","هِيَ مُدَرِّسَة.","She is a teacher.|Sie ist Lehrerin."],
  ta:['p',"There is a ة too many.|Hier ist ein ة zu viel.","For a man the word stays without ة.|Bei einem Mann bleibt das Wort ohne ة.","هُوَ مُدَرِّس.","He is a teacher.|Er ist Lehrer."],
  look:['g',"Look at the last letter again.|Schau noch einmal auf den letzten Buchstaben.","ة means feminine. أُمّ, بِنْت and شَمْس are feminine without it.|ة heißt weiblich. أُمّ, بِنْت und شَمْس sind auch ohne ة weiblich.","هٰذِهِ بِنْت.","This is a girl.|Das ist ein Mädchen."]},
 q:[
 ['g','d','d',1,'home',"___ غُرْفَة.",'هٰذِهِ','',"This is a room.|Das ist ein Zimmer.",{cue:'هٰذَا / هٰذِهِ',bad:{'هٰذَا':'fem'}}],
 ['g','d','d',1,'home',"___ بَاب.",'هٰذَا','',"This is a door.|Das ist eine Tür.",{cue:'هٰذَا / هٰذِهِ',bad:{'هٰذِهِ':'mas'}}],
 ['m','d','b',1,'school','',["هٰذَا","هٰذِهِ"],"",{p:"___ قَلَم.",tr:"This is a pen.|Das ist ein Stift.",bad:{1:'mas'}}],
 ['m','d','b',1,'city','',["هٰذِهِ","هٰذَا"],"",{p:"___ سَيَّارَة.",tr:"This is a car.|Das ist ein Auto.",bad:{1:'fem'}}],
 ['m','d','c',1,'home',"When do we say هٰذِهِ?|Wann sagen wir هٰذِهِ?",["when the word ends in ة|wenn das Wort auf ة endet","when the thing is small|wenn das Ding klein ist","in a question|in einer Frage"],"",{dim:'r',p:"هٰذَا بَاب. هٰذِهِ غُرْفَة. هٰذِهِ طَاوِلَة.",tr:"This is a door. This is a room. This is a table.|Das ist eine Tür. Das ist ein Zimmer. Das ist ein Tisch."}],
 ['m','g','p',1,'home',"Which word is feminine?|Welches Wort ist weiblich?",["صُورَة","كِتَاب","بَيْت"],"",{tr:"picture, book, house|Bild, Buch, Haus",late:1,bad:{1:'look',2:'look'}}],
 ['m','g','pr',1,'city',"Which word is masculine?|Welches Wort ist männlich?",["بَيْت","سَيَّارَة","شَقَّة"],"",{tr:"house, car, flat|Haus, Auto, Wohnung",late:1,bad:{1:'look',2:'look'}}],
 ['m','g','p',2,'family',"Which word is feminine, although it has no ة?|Welches Wort ist weiblich, obwohl es kein ة hat?",["بِنْت","وَلَد","قَلَم"],"",{tr:"girl, boy, pen|Mädchen, Junge, Stift",late:1,bad:{1:'look',2:'look'}}],
 ['f','d','p',1,'home',"هٰذَا طَاوِلَة.","هٰذِهِ طَاوِلَة.","","This is a table.|Das ist ein Tisch.",{bad:[["هذا",'fem']]}],
 ['g','d','p',1,'school',"هَلْ ___ كِتَاب؟",'هٰذَا','',"Is this a book?|Ist das ein Buch?",{cue:'هٰذَا / هٰذِهِ',bad:{'هٰذِهِ':'mas'}}],
 ['o','d','pr',2,'home',"هَلْ هٰذِهِ شَقَّةٌ جَدِيدَة؟","","Is this a new flat?|Ist das eine neue Wohnung?"],
 ['m','d','p',1,'work',"What does this sentence mean?|Was bedeutet dieser Satz?",["This is a chair.|Das ist ein Stuhl.","The chair is here.|Der Stuhl ist hier.","Is this a chair?|Ist das ein Stuhl?"],"“This” and the thing are enough. There is no word for “is”.|„Das“ und das Ding genügen. Ein Wort für „ist“ gibt es nicht.",{dim:'r',p:"هٰذَا كُرْسِيّ."}],
 ['g','p','p',1,'work',"هِيَ ___.",'طَبِيبَة','',"She is a doctor.|Sie ist Ärztin.",{cue:'طَبِيب',bad:{'طَبِيب':'nota'}}],
 ['m','p','p',1,'school','',["مُدَرِّس","مُدَرِّسَة"],"",{p:"مَارِك ___. هُوَ مِنْ بَرْلِين.",tr:"Mark is a teacher. He is from Berlin.|Mark ist Lehrer. Er ist aus Berlin.",bad:{1:'ta'}}],
 ['c','p','pr',2,'family',"Say it about a woman. Start with هِيَ.|Sag es über eine Frau. Beginne mit هِيَ.","هُوَ طَالِب.","هِيَ طَالِبَة.","","She is a student.|Sie ist Studentin.",{bad:[["طالب$",'nota']]}],
 ['g','d','i',2,'family',"___ أُمِّي. هِيَ مُدَرِّسَة.",'هٰذِهِ','',"This is my mother. She is a teacher.|Das ist meine Mutter. Sie ist Lehrerin.",{cue:'هٰذَا / هٰذِهِ',bad:{'هٰذَا':'fem'}}],
 ['f','p','i',2,'work',"سَلْمَى طَبِيب.","سَلْمَى طَبِيبَة.","","Salma is a doctor.|Salma ist Ärztin.",{bad:[["طبيب$",'nota']]}],
 ['k','d','i',2,'school',"Ask: Is this a picture?|Frage: Ist das ein Bild?","هَلْ / … / صُورَة","هَلْ هٰذِهِ صُورَة؟","","Is this a picture?|Ist das ein Bild?",{bad:[["هذا",'fem']]}],
 ['w','d','w',2,'my room',"What is in your room? Write three sentences with هٰذَا or هٰذِهِ.|Was ist in deinem Zimmer? Schreibe drei Sätze mit هٰذَا oder هٰذِهِ.","هٰذِهِ غُرْفَة. هٰذَا كُرْسِيّ. وَهٰذِهِ طَاوِلَة.",{re:"(?<!\\p{L})و?هذه (\\p{L}+ة|\\p{L}+تي|امي|ام|بنت|شمس)(?!\\p{L})|(?<!\\p{L})و?هذا (?!\\p{L}*ة(?!\\p{L}))\\p{L}+",words:['هٰذَا','هٰذِهِ','بَاب','غُرْفَة','كُرْسِيّ','طَاوِلَة','صُورَة']}],
 ['g','d','Tb',1,'travel',"___ حَقِيبَة.",'هٰذِهِ','',"This is a suitcase.|Das ist ein Koffer.",{cue:'هٰذَا / هٰذِهِ',bad:{'هٰذَا':'fem'}}],
 ['m','g','Tb',1,'travel',"Which word is feminine?|Welches Wort ist weiblich?",["مَحَطَّة","مَطَار","قِطَار"],"",{tr:"station, airport, train|Bahnhof, Flughafen, Zug",late:1,bad:{1:'look',2:'look'}}],
 ['g','p','Tb',1,'music',"هِيَ ___.",'عَازِفَة','',"She is a musician.|Sie ist Musikerin.",{cue:'عَازِف',bad:{'عَازِف':'nota'}}],
 ['f','d','Ta',2,'sports',"هٰذِهِ مَلْعَب.","هٰذَا مَلْعَب.","","This is a sports field.|Das ist ein Sportplatz.",{bad:[["هذه",'mas']]}],
 ['c','p','Ta',2,'sports',"Say it about a man. Start with هُوَ.|Sag es über einen Mann. Beginne mit هُوَ.","هِيَ لَاعِبَة.","هُوَ لَاعِب.","","He is a player.|Er ist Spieler.",{bad:[["لاعبة",'ta']]}],
 ['o','d','Ta',2,'travel',"هَلْ هٰذَا فُنْدُقٌ جَدِيد؟","","Is this a new hotel?|Ist das ein neues Hotel?"],
 ['k','d','Tt',2,'neighbors',"Point at your neighbour’s daughter: This is a girl.|Zeig auf die Tochter der Nachbarn: Das ist ein Mädchen.","… / بِنْت","هٰذِهِ بِنْت.","","This is a girl.|Das ist ein Mädchen.",{bad:[["هذا",'fem']]}],
 ['f','p','Tt',2,'neighbors',"جَارَتِي مُهَنْدِس.","جَارَتِي مُهَنْدِسَة.","","My neighbour (a woman) is an engineer.|Meine Nachbarin ist Ingenieurin.",{bad:[["مهندس$",'nota']]}],
 ['w','d','Tp',2,'neighbors',"Show a neighbour round your street: write three sentences with هٰذَا or هٰذِهِ.|Zeig einer Nachbarin deine Straße: Schreibe drei Sätze mit هٰذَا oder هٰذِهِ.","هٰذَا بَيْت. هٰذِهِ سَيَّارَة. وَهٰذِهِ مَدْرَسَة.",{re:"(?<!\\p{L})و?هذه (\\p{L}+ة|\\p{L}+تي|امي|ام|بنت|شمس)(?!\\p{L})|(?<!\\p{L})و?هذا (?!\\p{L}*ة(?!\\p{L}))\\p{L}+",words:['هٰذَا','هٰذِهِ','بَيْت','شَارِع','سَيَّارَة','مَدْرَسَة']}]
 ]});
})();
