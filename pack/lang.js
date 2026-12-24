/* pack/lang.js — everything about Arabic that is not a lesson: its name, voice codes, app identity, grammar syllabus, topics,
   goals, sounds, signs. Loaded before the engine, which reads it as LANG.….
   The engine lives in ammarbadr1/deutsch-trainer (docs/engine.md there). «de» in a field name means «the language taught»: Arabic.
   «ar» means «the learner's language»: here every such text is written twice, 'English‖Deutsch', and LANG.two() keeps the half
   that goes with the interface language. */
window.LANG={};(()=>{
'use strict';
const LANG=window.LANG;
/* English or German: the learner's choice (saved by the engine), before that the language of the device */
const ui=(()=>{try{const p=JSON.parse(localStorage.getItem('ar_prefs_v1')||'{}');if(p.lang==='en'||p.lang==='de')return p.lang}catch{}
  try{return/^de/i.test(navigator.language)?'de':'en'}catch{return'en'}})();
LANG.two=x=>typeof x==='string'?(x.includes('‖')?x.split('‖')[ui==='de'?1:0].trim():x):Array.isArray(x)?x.map(LANG.two):x&&x.constructor===Object||x&&Object.prototype.toString.call(x)==='[object Object]'?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,LANG.two(v)])):x;

/* the interface is written for the German app (for Arabic speakers); this puts Arabic in at display time */
const rules=xs=>xs.sort((a,b)=>b[0].length-a[0].length);
const UI={
 en:[rules([['in your language, German or English','in your language or Arabic'],['in Arabic or German','in English or Arabic'],['in German, Arabic or English','in Arabic or English'],['An Arabic or English word','An English word'],['Arabic translation','translation'],['Difference from Arabic','Difference from English'],['Compared with Arabic','Compared with your language'],['think in Arabic','think in English'],['Your name in Arabic','Your name in Arabic'],
   [' (like DTZ)',''],[', or DTZ exam practice',''],[', or the DTZ exam',''],[' (with der/die/das for nouns)',''],['; its colour shows its gender: der, die or das',''],['the DE-DE-AR dictionary','the dictionary'],['Deutsch, then','Arabic, then']]),
  rules([['in Germany','in an Arab country'],['Germans','Arabic speakers'],['A German','An Arabic'],['a German','an Arabic'],['German','Arabic'],['Deutsch','Arabic'],['Transkript','Transcript'],['Feierabend','بِالعَافِيَة']])],
 de:[rules([['Vergleich mit Arabisch','Vergleich mit deiner Sprache'],['auf Deutsch, Arabisch oder Englisch','auf Arabisch oder Deutsch'],['auf Arabisch oder Deutsch','auf Deutsch oder Arabisch'],['arabische Übersetzung','Übersetzung'],['arabischen Übersetzung','Übersetzung'],[' (wie DTZ)',''],[' (mit der/die/das bei Nomen)','']]),
  rules([['in Deutschland','in einem arabischen Land'],['Deutschlerner','Arabischlerner'],['Deutschkurs','Arabischkurs'],['Deutschen','Arabischsprachigen'],['Deutsche ','Arabische '],['deutsche','arabische'],['Deutsche','Arabische'],['deutsch','arabisch'],['Deutsch','Arabisch'],['Feierabend','بِالعَافِيَة']])]
};
Object.assign(LANG,{
  code:'ar',bcp:'ar-SA',voiceRe:/^ar/i,name:'Arabic',greeting:'مَرْحَبًا! كَيْفَ حَالُكَ اليَوْم؟',
  /* store and col must never change once the app is published. version: raise it with every release of this pack */
  app:{id:'arabic-trainer',title:LANG.two('Arabic Coach‖Arabisch-Coach'),tagline:'Learn Arabic',store:'ar',col:'ar_',shareFile:'arabic-lesson.jpg',repo:'ammarbadr1/arabic-trainer',site:'https://ammarbadr1.github.io/arabic-trainer/',version:11,
    index:{description:'Learn Modern Standard Arabic from A1 to C2, with explanations in English and German: lessons, conversation, review cards and pronunciation.',tag:'تَكَلَّمِ العَرَبِيَّة',writePlaceholder:'اكتب هنا بالعربية …',graphPlaceholder:'كتاب، ذهب، جميل …',wordPlaceholder:'مَوْعِد',themeColor:'#0f766e'}},
  has:{exam:false,bridge:false,alphabet:true,pronlab:true,stories:true,dictionary:false},
  tf:['صَحِيح','خَطَأ'],
  uiLangs:ui==='de'?['de','en']:['en','de'],
  dictCdn:'',
  /* right to left, its letters (with vowel signs), and what does not count when two answers are compared:
     vowel signs, the seat of the hamza on alif, tatweel, Arabic punctuation */
  rtl:true,letters:'\u0621-\u064A\u064B-\u0652\u0670\u0671',
  norm:s=>s.normalize('NFC').replace(/[\u064B-\u0652\u0670\u0640\u200c\u200d]/g,'').replace(/[أإآٱ]/g,'ا').replace(/[،؛؟]/g,' '),
  keyboard:{ask:LANG.two('Do you have an Arabic keyboard on this device?‖Hast du auf diesem Gerät eine arabische Tastatur?'),rows:[[...'ضصثقفغعهخحج'],[...'شسيبلاتنمكط'],[...'ذءؤرىةوزظد'],[...'أإآئ؟،']],signs:['َ','ُ','ِ','ْ','ّ','ً','ٌ','ٍ']},
  uiText:(s,l)=>{for(const part of UI[l==='de'?'de':'en'])for(const[a,b]of part)if(s.includes(a))s=s.split(a).join(b);return s},
  nativeNames:{ar:'Arabic',en:'English',de:'German',other:'another language'},
  fromNative:{English:'from English',German:'from German',other:'from the first language'},
  genders:{},legend:null,
  needOf:{chat:'Speaking',listen:'Listening',read:'Reading',write:'Writing'},
  infinitiveGuesses:()=>[]
});

/* ---------- word forms in texts: the word with article, and with the small words written onto it ---------- */
LANG.heur=function(lemma){
  const l=LANG.norm(lemma).replace(/^ال/,''),f=new Set([l,'ال'+l]);if(l.length<3)return f;
  for(const p of['و','ف','ب','ك','ل'])f.add(p+l),p!=='ل'&&f.add(p+'ال'+l);
  f.add('لل'+l);const st=l.endsWith('ة')?l.slice(0,-1)+'ت':l;
  for(const s of['ي','ك','ه','ها','نا','كم','هم'])f.add(st+s);
  if(l.endsWith('ة'))f.add(l.slice(0,-1)+'ات').add('ال'+l.slice(0,-1)+'ات');
  return f;
};
const NEVER=/^(?!)/;
LANG.ART=NEVER;
LANG.PRON=/^(أَنَا|أَنْتَ|أَنْتِ|هُوَ|هِيَ|نَحْنُ|أَنْتُمْ|هُمْ)\s+([\u0621-\u0652]+)(.*)$/u;
LANG.WQ=/^(مَنْ?|مَا|مَاذَا|أَيْنَ|مَتَى|لِمَاذَا|كَيْفَ|كَمْ|أَيّ)(?=\s|$)/;
LANG.SEP_PARTS=new Set();
LANG.IRREGULAR={};
LANG.re={article:NEVER,articleSp:NEVER,clause:/[.!?؟;؛:،,«»()\n]/g,articleI:NEVER,articleReflI:NEVER,articleReflZu:NEVER,articleOneI:/^()(?!)/,articleSpI:NEVER,determiners:/(?!)/g,vowelGroups:/[\u064E\u064F\u0650\u064B-\u064D]/g};

/* ---------- the alphabet ---------- */
LANG.ABC_INTRO=LANG.two('Tap a letter to hear its name. Arabic has 28 letters and is written from right to left. Most letters join up, so each has up to four forms: alone, at the start, in the middle and at the end of a word.‖Tippe auf einen Buchstaben, um seinen Namen zu hören. Arabisch hat 28 Buchstaben und wird von rechts nach links geschrieben. Die meisten werden verbunden und haben deshalb bis zu vier Formen: allein, am Anfang, in der Mitte und am Ende.');
LANG.ABC_CAPS=LANG.two('There are no capital letters. Short vowels are small signs above or below the letter; everyday texts leave them out: ‖Es gibt keine Großbuchstaben. Kurze Vokale sind kleine Zeichen über oder unter dem Buchstaben; in Alltagstexten fehlen sie: ');
/* alone · start · middle · end; these letters never join to the one after them */
const NOJOIN=new Set([...'اأدذرزوءةى']);
LANG.ABC_FORMS=l=>l==='ء'?l:NOJOIN.has(l)?`${l} ـ${l}`:`${l} ${l}ـ ـ${l}ـ ـ${l}`;
/* letter, name, what the voice says, sound, example, meaning, meaning, note */
const T=LANG.two;
LANG.ABC_ROWS=[
['ا','أَلِف','أَلِف','aa','بَاب','door‖Tür',"Long a. At the start of a word it carries another vowel.‖Langes a. Am Wortanfang trägt es einen anderen Vokal."],
['ب','بَاء','بَاء','b','بَيْت','house‖Haus',''],
['ت','تَاء','تَاء','t','تُفَّاح','apples‖Äpfel',''],
['ث','ثَاء','ثَاء','th','ثَلْج','snow, ice‖Schnee, Eis','As in “think”, never s.‖Wie englisch „think“, nie s.'],
['ج','جِيم','جِيم','j','جَمَل','camel‖Kamel','As in “job”; in Egypt a hard g.‖Wie in „Job“; in Ägypten wie g.'],
['ح','حَاء','حَاء','ḥ','حَلِيب','milk‖Milch','A strong, breathy h from the throat, as when you clean glasses.‖Ein kräftig gehauchtes h aus der Kehle, wie beim Brilleputzen.'],
['خ','خَاء','خَاء','kh','خُبْز','bread‖Brot','As in Scottish “loch”.‖Wie in „Bach“.'],
['د','دَال','دَال','d','دَرْس','lesson‖Lektion',''],
['ذ','ذَال','ذَال','dh','ذَهَب','gold‖Gold','As in “this”.‖Wie englisch „this“.'],
['ر','رَاء','رَاء','r','رَجُل','man‖Mann','Rolled with the tip of the tongue.‖Mit der Zungenspitze gerollt.'],
['ز','زَاي','زَاي','z','زَيْت','oil‖Öl','As in “zoo”.‖Stimmhaft wie in „Rose“, nie ts.'],
['س','سِين','سِين','s','سَمَك','fish‖Fisch','Always sharp, as in “sun”.‖Immer scharf wie in „Bus“.'],
['ش','شِين','شِين','sh','شَمْس','sun‖Sonne','As in “shop”.‖Wie sch.'],
['ص','صَاد','صَاد','ṣ','صَبَاح','morning‖Morgen','A dark s: the back of the tongue is raised.‖Ein dunkles s: Der hintere Teil der Zunge hebt sich.'],
['ض','ضَاد','ضَاد','ḍ','ضَوْء','light‖Licht','A dark d.‖Ein dunkles d.'],
['ط','طَاء','طَاء','ṭ','طَالِب','student‖Student','A dark t without a puff of air.‖Ein dunkles t ohne Hauch.'],
['ظ','ظَاء','ظَاء','ẓ','ظُهْر','noon‖Mittag','A dark “th” as in “this”.‖Ein dunkles „th“ wie in „this“.'],
['ع','عَيْن','عَيْن','ʿ','عَيْن','eye‖Auge','A voiced sound squeezed deep in the throat.‖Ein stimmhafter, tief in der Kehle gepresster Laut.'],
['غ','غَيْن','غَيْن','gh','غُرْفَة','room‖Zimmer','Like a French r.‖Wie das deutsche Zäpfchen-r.'],
['ف','فَاء','فَاء','f','فِيل','elephant‖Elefant',''],
['ق','قَاف','قَاف','q','قَلَم','pen‖Stift','A k made far back in the throat.‖Ein k ganz hinten in der Kehle.'],
['ك','كَاف','كَاف','k','كِتَاب','book‖Buch',''],
['ل','لَام','لَام','l','لَيْل','night‖Nacht',''],
['م','مِيم','مِيم','m','مَاء','water‖Wasser',''],
['ن','نُون','نُون','n','نُور','light‖Licht',''],
['ه','هَاء','هَاء','h','هَاتِف','telephone‖Telefon','A light h, always pronounced, even at the end.‖Ein leichtes h, das man immer hört, auch am Wortende.'],
['و','وَاو','وَاو','w / uu','وَلَد','boy‖Junge','w as in “we”, or a long u.‖w wie englisch „we“ oder langes u.'],
['ي','يَاء','يَاء','y / ii','يَد','hand‖Hand','y as in “yes”, or a long i.‖Wie j in „ja“ oder langes i.'],
['ء','هَمْزَة','هَمْزَة','ʾ','سَمَاء','sky‖Himmel','A short stop in the throat, as in “uh-oh”. Often written on a carrier: أ إ ؤ ئ.‖Ein kurzer Stopp in der Kehle, wie in „be-achten“. Oft auf einem Träger: أ إ ؤ ئ.'],
['ة','تَاء مَرْبُوطَة','تَاء مَرْبُوطَة','a(t)','سَيَّارَة','car‖Auto','Only at the end of a word: usually shows that it is feminine.‖Nur am Wortende: zeigt meist, dass das Wort weiblich ist.'],
['ى','أَلِف مَقْصُورَة','أَلِف مَقْصُورَة','aa','مُسْتَشْفَى','hospital‖Krankenhaus','A long a at the end of a word.‖Ein langes a am Wortende.'],
].map(([l,n,say,snd,ex,m,note])=>[l,n,say,snd,ex,T(m),T(m),T(note)]);
LANG.CODE=Object.fromEntries([['ا','alif'],['ب','ba'],['ت','ta'],['ث','tha'],['ج','jim'],['ح','hha'],['خ','kha'],['د','dal'],['ذ','dhal'],['ر','ra'],['ز','zay'],['س','sin'],['ش','shin'],['ص','sad'],['ض','dad'],['ط','tta'],['ظ','zza'],['ع','ayn'],['غ','ghayn'],['ف','fa'],['ق','qaf'],['ك','kaf'],['ل','lam'],['م','mim'],['ن','nun'],['ه','ha'],['و','waw'],['ي','ya'],['ء','hamza'],['ة','marbuta'],['ى','maqsura']]);
LANG.SAY=Object.fromEntries(LANG.ABC_ROWS.map(r=>[r[0],r[2]]));
LANG.IPA={'ا':'ʔalif','ب':'baːʔ','ت':'taːʔ','ث':'θaːʔ','ج':'dʒiːm','ح':'ħaːʔ','خ':'xaːʔ','د':'daːl','ذ':'ðaːl','ر':'raːʔ','ز':'zaːj','س':'siːn','ش':'ʃiːn','ص':'sˤaːd','ض':'dˤaːd','ط':'tˤaːʔ','ظ':'ðˤaːʔ','ع':'ʕajn','غ':'ɣajn','ف':'faːʔ','ق':'qaːf','ك':'kaːf','ل':'laːm','م':'miːm','ن':'nuːn','ه':'haːʔ','و':'waːw','ي':'jaːʔ','ء':'hamza','ة':'taːʔ marbuːtˤa','ى':'ʔalif maqsˤuːra'};
LANG.CONFUSE=[['ب','ت','ث','ن'],['ج','ح','خ'],['د','ذ','ض'],['ر','ز','و'],['س','ش','ص'],['ط','ظ','ت'],['ع','غ','ء'],['ف','ق','ك'],['ه','ة','ح'],['ا','ى','ل'],['ي','ى','م']];
/* letter dictation: short words, spelled letter by letter */
LANG.ABBR=[['باب','door‖Tür'],['بيت','house‖Haus'],['قلم','pen‖Stift'],['نور','light‖Licht'],['شمس','sun‖Sonne'],['خبز','bread‖Brot'],['ملح','salt‖Salz'],['درس','lesson‖Lektion'],['ولد','boy‖Junge'],['سوق','market‖Markt'],['صديق','friend‖Freund'],['طعام','food‖Essen']].map(([w,m])=>[w,T(m),T(m)]);
LANG.SURNAMES=['سمير','كريم','ليلى','سلمى','يوسف','طارق','نور','خالد','هدى','مريم','جميل','زينب','حسن','فاطمة','منصور'];
/* signs and letter groups: what is written, sound, clip code, what the voice says, IPA, wrong choices, words (Arabic|meaning) */
/* the signs above and below the letters (Ammar, 2026-12-22): [sign, name, explanation, [[word, meaning], …]] */
LANG.ABC_SIGNS=T({title:'The signs above and below the letters‖Die Zeichen über und unter den Buchstaben',
  intro:'They tell you what to say after a letter. You see them in the first lessons; later texts mostly leave them out.‖Sie zeigen, was man nach einem Buchstaben spricht. In den ersten Lektionen stehen sie immer da, spätere Texte lassen sie meist weg.',
  rows:[
    ['بَ','فَتْحَة','A short a after the letter.‖Ein kurzes a nach dem Buchstaben.',[['قَلَم','pen‖Stift']]],
    ['بِ','كَسْرَة','A short i after the letter. Of the three short vowels only this one stands below the letter.‖Ein kurzes i nach dem Buchstaben. Von den drei kurzen Vokalen steht nur dieser unter dem Buchstaben.',[['بِنْت','girl‖Mädchen']]],
    ['بُ','ضَمَّة','A short u after the letter.‖Ein kurzes u nach dem Buchstaben.',[['خُبْز','bread‖Brot']]],
    ['بْ','سُكُون','No vowel: the letter is spoken on its own, and the next one follows directly.‖Kein Vokal: Der Buchstabe wird allein gesprochen, der nächste folgt direkt.',[['شَمْس','sun‖Sonne']]],
    ['بّ','شَدَّة','The letter is doubled: you write it once and say it twice. Hold it a little longer, the first ends one syllable and the second begins the next: dar-ras. This can change the meaning. The vowel sign stands on top of the shadda; an i is often written right below it.‖Der Buchstabe ist verdoppelt: Man schreibt ihn einmal und spricht ihn zweimal. Halte ihn etwas länger, der erste beendet eine Silbe, der zweite beginnt die nächste: dar-ras. Das kann die Bedeutung ändern. Das Vokalzeichen steht über der Schadda; ein i steht oft direkt darunter.',[['دَرَسَ','he studied‖er lernte'],['دَرَّسَ','he taught‖er unterrichtete'],['حَمَام','pigeons‖Tauben'],['حَمَّام','bathroom‖Badezimmer']]],
    ['بًا بٍ بٌ','تَنْوِين','A doubled vowel sign at the end of a word: -an, -in, -un. It is mostly the ending of a noun without ال. When a word stands alone, only words with ـًا keep it.‖Ein verdoppeltes Vokalzeichen am Wortende: -an, -in, -un. Es ist meist die Endung eines Nomens ohne ال. Steht ein Wort allein, behalten es nur Wörter mit ـًا.',[['شُكْرًا','thank you‖danke'],['بَيْتٌ كَبِير','a big house‖ein großes Haus']]]]});
LANG.COMBO_GAP=500; // sound · half a second · sound · half a second · word
LANG.COMBO_ROWS=[
['بَ','ba','fatha','بَ','ba','بِ بُ بُو','بَيْت|house‖Haus,بَحْر|sea‖Meer,بَقَرَة|cow‖Kuh,بَلَد|country‖Land'],
['بِ','bi','kasra','بِ','bi','بَ بُ بُو','بِنْت|girl‖Mädchen,بِلَاد|country‖Land,بِطَاقَة|card‖Karte,بِدَايَة|beginning‖Anfang'],
['بُ','bu','damma','بُ','bu','بَ بِ بِي','بُرْتُقَال|oranges‖Orangen,بُرْج|tower‖Turm,بُسْتَان|orchard‖Obstgarten,بُحَيْرَة|lake‖See'],
['بَا','baa','long-a','بَا','baː','بُو بِي بِ','بَاب|door‖Tür,بَارِد|cold‖kalt,بَاص|bus‖Bus,صَبَاح|morning‖Morgen'],
['بُو','buu','long-u','بُو','buː','بَا بِي بَ','بُومَة|owl‖Eule,أَبُو|father of‖Vater von,حُبُوب|grains, pills‖Körner, Tabletten,بُوق|horn‖Horn'],
['بِي','bii','long-i','بِي','biː','بَا بُو بَ','كَبِير|big‖groß,طَبِيب|doctor‖Arzt,حَبِيب|darling‖Liebling,حَلِيبِي|my milk‖meine Milch'],
['نْ','n','sukun','إِنْ','ʔin','نَ نُ نِ','بِنْت|girl‖Mädchen,عِنْدِي|I have‖ich habe,أَنْتَ|you (m.)‖du (m.),مِنْ|from‖aus, von'],
['رَّ','rra','shadda','أَرَّ','arra','رَ رِ رُ','مَرَّة|once‖einmal,جَرَّة|jar‖Krug,حَرَّان|hot (person)‖(mir ist) heiß,قَرَّرَ|he decided‖er entschied'],
['ًا','an','tanwin','أَنْ','an','ِي ُو َة','شُكْرًا|thank you‖danke,مَرْحَبًا|hello‖hallo,غَدًا|tomorrow‖morgen,أَيْضًا|also‖auch'],
['َة','a','marbuta','أَهْ','ah','ًا ِي ُو','مَدْرَسَة|school‖Schule,قَهْوَة|coffee‖Kaffee,صُورَة|picture‖Bild,سَاعَة|clock, hour‖Uhr, Stunde'],
['َى','aa','maqsura','آ','aː','َة ِي ُو','عَلَى|on‖auf,إِلَى|to‖zu, nach,مَتَى|when?‖wann?,مُسْتَشْفَى|hospital‖Krankenhaus'],
['لَا','laa','lam-alif','لَا','laː','لِي لُو لَ','سَلَام|peace‖Friede,ثَلَاثَة|three‖drei,لَا|no‖nein,بِلَاد|country‖Land'],
['القَ','al-qa','moon','أَلْقَ','alqa','الشَّ السَّ النُّ','القَمَر|the moon‖der Mond,القَلَم|the pen‖der Stift,القَهْوَة|the coffee‖der Kaffee,القَلْب|the heart‖das Herz'],
['الشَّ','ash-sha','sun','أَشَّ','aʃʃa','القَ البَ المَ','الشَّمْس|the sun‖die Sonne,الشَّارِع|the street‖die Straße,الشَّاي|the tea‖der Tee,الشَّهْر|the month‖der Monat'],
].map(([c,ar,code,say,ipa,no,ws])=>[c,ar,code,say,ipa,no,ws.split(/,(?=[\u0600-\u06FF])/).map(w=>{const[a,m]=w.split('|');const t=T(m).replace(/,/g,' /');return`${a}|${t}|${t}`}).join(',')]);
LANG.ABC_STYLE={
  letters:'Clear, calm teacher of Modern Standard Arabic. Slow and distinct: names of single letters, as when spelling a word. Same pitch, volume and falling tone for each one.',
  sounds:'Clear, calm teacher of Modern Standard Arabic. Slow and distinct: tiny syllables exactly as vocalized, never spelled out. Same volume for each one.',
  words:'Clear, calm teacher of Modern Standard Arabic reading a word list to beginners in pausal form (each word ends on a consonant, no case vowel, no tanwin): slow and distinct, same volume and falling tone for each word.',
  phrases:'Clear, friendly teacher of Modern Standard Arabic reading single example sentences to beginners (a single word alone ends in pausal form): a little slow, natural intonation, no long pause inside a sentence.'};

/* ---------- Latin transcription ---------- */
/* Fully vocalized Arabic in Latin letters, for beginners who cannot read the script yet. The same signs as in LANG.ABC_ROWS:
   aa ii uu are long, a dot below marks ḥ ṣ ḍ ṭ ẓ, ʿ is ع and ʾ the hamza (left out at the start of a word).
   Shown by the engine on the alphabet page and in the pronoun lesson. */
LANG.LATIN_NOTE=LANG.two('Small Latin letters show the sound: aa, ii, uu are long vowels, a dot below marks the strong sounds (ḥ, ṣ, ḍ, ṭ, ẓ), ʿ is ع.‖Die kleine lateinische Schrift zeigt den Klang: aa, ii, uu sind lange Vokale, ein Punkt unter dem Buchstaben steht für die starken Laute (ḥ, ṣ, ḍ, ṭ, ẓ), ʿ ist ع.');
const LAT={ا:'',أ:'ʾ',إ:'ʾ',آ:'ʾaa',ؤ:'ʾ',ئ:'ʾ',ء:'ʾ',ٱ:'',ب:'b',ت:'t',ث:'th',ج:'j',ح:'ḥ',خ:'kh',د:'d',ذ:'dh',ر:'r',ز:'z',س:'s',ش:'sh',ص:'ṣ',ض:'ḍ',ط:'ṭ',ظ:'ẓ',ع:'ʿ',غ:'gh',ف:'f',ق:'q',ك:'k',ل:'l',م:'m',ن:'n',ه:'h',و:'w',ي:'y',ى:'',ة:'t'},
  SIGN={'\u064E':'a','\u064F':'u','\u0650':'i','\u064B':'an','\u064C':'un','\u064D':'in','\u0670':'aa'},SUN=new Set([...'تثدذرزسشصضطظلن']);
/* one word; joined: the word before ends in a vowel, so the article loses its a */
const latWord=(w,joined)=>{
  if(w==='أَنَا')return'ana'; // written with a long a, spoken with a short one
  if(/^وَ(?=[أمت]|هُ|هِ|لِي)/.test(w))return'wa-'+latWord(w.slice(2)); // «and» is written together with the next word
  const us=[...w.matchAll(/([\u0621-\u064A\u0671])([\u064B-\u0652\u0670]*)/g)].map(m=>{const s=m[2],v=[...s].map(c=>SIGN[c]||'').join('');return{l:m[1],v:s.includes('\u0670')?'aa':v,dbl:s.includes('\u0651'),none:s.includes('\u0652')}});
  let out='',i=0;const al=()=>us[i]&&us[i].l==='ا'&&!us[i].v&&us[i+1]&&us[i+1].l==='ل'&&!us[i+1].v&&us[i+2];
  /* و ف ب ك written together with the article */
  if(!al()&&us.length>4&&'وفبك'.includes(us[0].l)&&us[0].v){i=1;if(al())out=LAT[us[0].l]+us[0].v+'-';else i=0}
  if(al()){const n=us[i+2],sun=SUN.has(n.l)&&n.dbl;out+=(joined||out?'':'a')+(sun?LAT[n.l]:'l')+'-';if(sun)n.dbl=false;i+=2}
  const from=i;
  for(;i<us.length;i++){const{l,v,dbl,none}=us[i],p=out.slice(-1),last=i===us.length-1;
    if(!v&&!dbl&&!none){if((l==='ا'||l==='ى')&&(p==='a'||out.endsWith('an'))){if(p==='a'&&!out.endsWith('aa'))out+='a';continue}
      if(l==='و'&&p==='u'||l==='ي'&&p==='i'){out+=p;continue}}
    if(l==='ة'&&last&&!v)continue;
    let c=LAT[l]||'';if(i===from&&!out&&c[0]==='ʾ')c=c.slice(1);
    out+=c;if(dbl)out+=c;out+=v}
  return out};
/* a single word outside a sentence ends on a consonant: no last vowel, no tanwin (Ammar, 2026-12-22). A voice left alone with
   «بَيْت» may add a case ending, so it gets «بَيْتْ». The ending stays where it is what the word means or teaches: pronouns, «you»
   endings (ذَهَبْتَ / ذَهَبْتِ, بَيْتُكَ / بَيْتُكِ), adverbs and objects written with ًا (شُكْرًا), single letters and endings */
const KEEP=new Set(['أَنَا','أَنْتَ','أَنْتِ','هُوَ','هِيَ','نَحْنُ','لَكَ','لَكِ','مَعَكَ','بِكَ','عِنْدَكَ','لَدَيْكَ']),T_NOUN=/^(?:بَيْت|بِنْت|أُخْت|تَحْت|وَقْت|سَبْت|زَيْت|صَوْت|مَوْت)/;
const bare=w=>w.replace(/[\u064B-\u0652\u0670]/g,'');
const pausal=w=>{
  const b=bare(w);if(b.length<2||KEEP.has(w)||KEEP_IN.test(w)||/[ـًٱ]/.test(w.slice(0,1))||/ًا$|اً$|ءً$/.test(w))return w;
  if(!/^ال/.test(b)&&(/[\u0652\u0621-\u0626\u0628-\u064A]ت[َُِ]$/.test(w)&&!/اتُ?[َُِ]?$/.test(b+w.slice(-1))&&!T_NOUN.test(w)||/[ُْو]\u0651?كَ$|كِ$/.test(w)))return w;
  const s=w.replace(/[\u064B-\u0650]+(\u0651?)$/,'$1').replace(/\u0651[\u064B-\u0650]+$/,'\u0651'),l=s.slice(-1),p=s.slice(-2,-1);
  if(/[\u0651\u0652\u0670اىةآ]/.test(l))return s;
  if(/[وي]/.test(l)&&!/[ا\u0652]/.test(p))return s; // a long vowel, or not certain without signs
  if(s===b&&(b==='أنت'||b==='نحن'||b.length>3&&l==='ت'))return s; // without signs: ذهبت can be I, you or she
  return s+'\u0652'};
const AR_WORD=/^[\u0621-\u0652\u0670\u0671]+$/;
/* in a sentence the word before every pause (comma, full stop, question mark, end of the text …) ends the same way (Ammar, 2026-12-22),
   there also «you» endings: مِنْ فَضْلِكْ. Only pronouns standing by themselves keep their vowel: أَنْتَ / أَنْتِ, هُوَ, هِيَ, أَنَا */
const KEEP_IN=/^(?:[وف]َ)?(?:أَنَا|أَنْتَ|أَنْتِ|هُوَ|هِيَ)$/,HAS_END=/[\u064B-\u0650]\u0651?$|\u0651[\u064B-\u0650]$/;
const pausalIn=w=>{if(KEEP_IN.test(w))return w;if(!HAS_END.test(w)||bare(w).length<2||/^[ـ\u064B-\u0652]|ًا$|اً$|ءً$/.test(w))return pausal(w);
  const s=w.replace(/[\u064B-\u0650]+(\u0651?)$/,'$1').replace(/\u0651[\u064B-\u0650]+$/,'\u0651');
  return/[\u0651اىةآ]$/.test(s)||/[^ا\u0652][وي]$/.test(s)?s:s+'\u0652'};
const PAUSE=/[\u0621-\u0652\u0670\u0671]+(?=[»"”’')\]]*\s*(?:[.,،؛;:!?؟…/\n–—]|-\s|$))/g;
/* every part between commas and slashes is one word: words standing alone; else a sentence */
LANG.spoken=t=>{t=String(t||'');const ps=t.split(/(\s*[,،/]\s*)/),w=ps.map(p=>p.match(/^(\s*)([^\s.!?؟…]+)([\s.!?؟…]*)$/));
  if(!ps.every((p,i)=>i%2||w[i]&&AR_WORD.test(w[i][2])))return t.replace(PAUSE,pausalIn);
  return ps.map((p,i)=>i%2?p:w[i][1]+pausal(w[i][2])+w[i][3]).join('')};
/* letter names too, also inside a spelled word and in names of two words: «تَاءْ مَرْبُوطَة» */
for(const r of LANG.ABC_ROWS)r[2]=LANG.SAY[r[0]]=r[2].split(' ').map(pausal).join(' ');
LANG.latin=t=>{let end='';return LANG.spoken(String(t||'').replace(/\[\[|\]\]/g,'')).replace(/[\u0621-\u0652\u0670\u0671]+|[^\u0621-\u0652\u0670\u0671]+/g,w=>{
  if(/[\u0621-\u064A]/.test(w)){const r=latWord(w,/[aiu]$/.test(end));end=r;return r}
  if(/[^ ]/.test(w))end='';
  return w.replace(/؟/g,'?').replace(/،/g,',').replace(/؛/g,';').replace(/ـ/g,'')})};

/* ---------- the lesson on letter shapes, after the alphabet (Ammar, 2026-12-22) ---------- */
/* words: [Arabic, meaning, place of the letter shown (from 0)] */
LANG.FORMS={
  nojoin:[...NOJOIN].join('')+'آإؤٱ',
  intro:T('Arabic letters in a word hold hands, as in joined handwriting. So a letter looks a little different depending on whether it is joined to the letter before it, to the one after it, to both or to neither. The core of the letter and its dots stay the same.‖Arabische Buchstaben halten sich im Wort an den Händen, wie in einer Schreibschrift. Deshalb sieht ein Buchstabe etwas anders aus, je nachdem, ob er mit dem Buchstaben davor, mit dem danach, mit beiden oder mit keinem verbunden ist. Der Kern des Buchstabens und seine Punkte bleiben gleich.'),
  t:T({when:'Which shape when? The letter ب as an example‖Welche Form wann? Am Beispiel ب',decide:'How to decide‖So findest du die richtige Form',six:'Six letters never join the next one‖Sechs Buchstaben verbinden sich nie nach links',all:'All letters in all shapes‖Alle Buchstaben in allen Formen',tap:'Tap a shape to hear the letter.‖Tippe auf eine Form, um den Buchstaben zu hören.',special:'Good to know‖Gut zu wissen',
    whichLetter:'Which letter is this?‖Welcher Buchstabe ist das?',whichShape:'Which shape does the red letter have?‖Welche Form hat der rote Buchstabe?',joinThem:'Which word is written correctly?‖Welches Wort ist richtig geschrieben?',typeIt:'Type the word. The letters join by themselves.‖Tippe das Wort. Die Buchstaben verbinden sich von selbst.',
    ex1:'Recognize the letter‖Buchstaben erkennen',ex2:'Which shape?‖Welche Form?',ex3:'Join the letters‖Buchstaben verbinden',ex4:'Write words‖Wörter schreiben'}),
  pos:T({alone:['Alone‖Allein','Joined on neither side.‖Auf keiner Seite verbunden.'],start:['Start‖Anfang','Not joined to the letter before it, but to the next one.‖Nicht mit dem Buchstaben davor verbunden, aber mit dem nächsten.'],mid:['Middle‖Mitte','Joined on both sides.‖Auf beiden Seiten verbunden.'],end:['End‖Ende','Joined only to the letter before it.‖Nur mit dem Buchstaben davor verbunden.']}),
  show:T([['بَيْت','house‖Haus',0],['كَبِير','big‖groß',1],['كَلْب','dog‖Hund',2],['كِتَاب','book‖Buch',3]]),
  steps:T(['Read from right to left. Look at the letter before: does it join the next one? All letters do, except the six below.‖Lies von rechts nach links. Schau auf den Buchstaben davor: Verbindet er sich mit dem nächsten? Alle tun das, außer den sechs unten.','Does another letter follow, and is your own letter not one of the six? Then it joins that one, too.‖Folgt noch ein Buchstabe, und gehört dein Buchstabe nicht zu den sechs? Dann verbindet er sich auch mit diesem.','Joined on both sides: middle shape. Only to the next: start shape. Only to the one before: end shape. On neither side: alone.‖Auf beiden Seiten verbunden: Form für die Mitte. Nur mit dem nächsten: Anfang. Nur mit dem davor: Ende. Auf keiner Seite: allein.']),
  sixShown:'ا د ذ ر ز و',
  sixText:T('These letters join the one before them, but never the one after. The next letter starts anew, with its start shape or alone, even in the middle of a word. “Start” and “end” therefore mean the joined group, not the whole word.‖Diese Buchstaben verbinden sich mit dem davor, aber nie mit dem danach. Der nächste Buchstabe fängt neu an, mit der Anfangsform oder allein, auch mitten im Wort. „Anfang“ und „Ende“ meinen also die verbundene Gruppe, nicht das ganze Wort.'),
  sixWords:T([['دَرْس','lesson: س stands alone, because ر does not join‖Lektion: س steht allein, weil ر sich nicht verbindet',2],['مَدْرَسَة','school: س has its start shape in the middle of the word‖Schule: س hat mitten im Wort die Anfangsform',3],['سُوق','market: ق stands alone after و‖Markt: ق steht nach و allein',2]]),
  groups:T([
    {l:'بتثني',note:'One small tooth, only the dots differ. Alone and at the end, ن and ي have a deep bowl of their own.‖Ein kleiner Zacken, nur die Punkte sind verschieden. Allein und am Ende haben ن und ي einen eigenen tiefen Bogen.'},
    {l:'جحخ',note:'At the start and in the middle the big bowl disappears.‖Am Anfang und in der Mitte verschwindet der große Bogen.'},
    {l:'سشصض',note:'The tail is only there alone and at the end.‖Den Bogen nach unten gibt es nur allein und am Ende.'},
    {l:'طظ',note:'Almost the same in every shape.‖In jeder Form fast gleich.'},
    {l:'عغ',note:'These change the most: open at the start, a small closed knot in the middle.‖Sie ändern sich am stärksten: am Anfang offen, in der Mitte ein kleiner geschlossener Knoten.'},
    {l:'فق',note:'A small loop. ف has one dot, ق has two; only at the end are the tails different.‖Eine kleine Schlaufe. ف hat einen Punkt, ق zwei; nur am Ende ist der Bogen verschieden.'},
    {l:'كلمه',note:'Look closely at ه: it has four quite different shapes.‖Schau dir ه genau an: Es hat vier recht verschiedene Formen.'},
    {l:'ادذرزو',note:'The six that never join the next letter: only two shapes, with or without a line to the letter before.‖Die sechs, die sich nie nach links verbinden: nur zwei Formen, mit oder ohne Strich zum Buchstaben davor.'}]),
  special:T(['ة and ى stand only at the end of a word: مَدْرَسَة, عَلَى.‖ة und ى stehen nur am Wortende: مَدْرَسَة, عَلَى.','The hamza ء on its own never joins: مَاء, سَمَاء.‖Das einzelne Hamza ء verbindet sich nie: مَاء, سَمَاء.','ل and ا together are written as one sign: لا, as in سَلَام.‖ل und ا zusammen schreibt man als ein Zeichen: لا, wie in سَلَام.','On a phone or computer you type only the letters. The right shape appears by itself.‖Am Handy oder Computer tippst du nur die Buchstaben. Die richtige Form erscheint von selbst.']),
  which:[['بَيْت',0],['كَبِير',1],['كَلْب',2],['كِتَاب',3],['عَيْن',0],['سَاعَة',2],['شَارِع',3],['هَاتِف',0],['نَهْر',1],['دَرْس',2],['مَدْرَسَة',3],['قَلَم',2]],
  join:T([['كِتَاب','book‖Buch'],['بَيْت','house‖Haus'],['قَلَم','pen‖Stift'],['مَدْرَسَة','school‖Schule'],['جَمِيل','beautiful‖schön'],['هَاتِف','telephone‖Telefon'],['طَالِب','student‖Student'],['بِنْت','girl‖Mädchen'],['مَطْعَم','restaurant‖Restaurant'],['حَلِيب','milk‖Milch']]), // at least two joins each
  type:T([['بَاب','door‖Tür'],['بِنْت','girl‖Mädchen'],['خُبْز','bread‖Brot'],['صَدِيق','friend‖Freund'],['مَطْعَم','restaurant‖Restaurant'],['سَيَّارَة','car‖Auto'],['حَلِيب','milk‖Milch'],['طَاوِلَة','table‖Tisch'],['نَهْر','river‖Fluss'],['شَمْس','sun‖Sonne']])};

/* ---------- onboarding, topics, goals ---------- */
LANG.NEEDS=T([['Speaking','Speaking with confidence‖Sicher sprechen'],['Listening','Understanding what I hear‖Verstehen, was ich höre'],['Reading','Reading Arabic script and texts‖Arabische Schrift und Texte lesen'],['Writing','Writing messages‖Nachrichten schreiben'],['Grammar','Grammar‖Grammatik'],['Vocabulary','Vocabulary‖Wortschatz'],['Pronunciation','Pronunciation‖Aussprache']]);
LANG.BRIDGE_CHIPS=[];
LANG.MONO=T([['A1','مَاذَا تَرَى الآن؟','What can you see right now?‖Was siehst du gerade?'],['A2','مَاذَا فَعَلْتَ أَمْسِ؟','What did you do yesterday?‖Was hast du gestern gemacht?'],['B1','ما الصعب اليوم؟','What was difficult today?‖Was war heute schwierig?'],['C1','ما العادة التي تريد تغييرها؟','Which habit would you like to change?‖Welche Gewohnheit möchtest du ändern?']]);
LANG.LEVELS={A1:[T('A1 — Beginner‖A1 — Anfänger'),'very simple, short sentences, nominal sentences and present tense, common everyday words, fully vocalized'],A2:[T('A2 — Elementary‖A2 — Grundstufe'),'simple sentences, past, present and future, everyday vocabulary, fully vocalized'],B1:[T('B1 — Intermediate‖B1 — Mittelstufe'),'normal everyday Standard Arabic, also clauses with أن، لأن، الذي, vowel signs only where a word could be misread'],B2:[T('B2 — Upper intermediate‖B2 — Obere Mittelstufe'),'natural Standard Arabic with complex sentences, as in newspapers and at work'],C1:[T('C1 — Advanced‖C1 — Fortgeschritten'),'complex, precise Standard Arabic, idiomatic expressions, demanding topics'],C2:[T('C2 — Proficient‖C2 — Annähernd muttersprachlich'),'near-native, nuanced Standard Arabic with fine differences of style and register, also classical expressions']};
LANG.TOPICS={
 alltag:['Everyday life and family‖Alltag und Familie','Everyday life and family'],
 einkaufen:['Shopping and the market‖Einkaufen und Markt','Shopping at the market or in a clothes shop (you play the seller)'],
 nachbarn:['Neighbours and visits‖Nachbarn und Besuche','A visit or a chat with a neighbour (you play the neighbour)'],
 freizeit:['Hobbies and free time‖Hobbys und Freizeit','A chat about hobbies, weekends and free time'],
 essen:['Restaurant and café‖Restaurant und Café','Ordering in a restaurant or café (you play the waiter)'],
 verkehr:['Getting around‖Unterwegs in der Stadt','Taking a taxi or bus, asking for directions (you play a helpful local)'],
 reise:['Airport and hotel‖Flughafen und Hotel','Travel: check-in at the airport or hotel (you play the member of staff)'],
 arzt:['At the doctor‖Beim Arzt','At the doctor: describing symptoms (you play the doctor)'],
 termin:['Appointments‖Termine','Making, moving or cancelling an appointment on the phone (you play the receptionist)'],
 wohnung:['Home and landlord‖Wohnung und Vermieter','Looking for a flat or solving a problem with the landlord (you play the landlord)'],
 schule:['School and children‖Schule und Kinder','A talk with a child’s teacher (you play the teacher)'],
 bewerbung:['Job interview‖Vorstellungsgespräch','A job interview (you play the interviewer)'],
 arbeit:['At work‖Bei der Arbeit','Conversations at work with colleagues and the manager'],
 beruf:['My profession‖Mein Beruf','A professional conversation in the learner’s field ({prof}): typical situations and vocabulary'],
 medien:['News and media‖Nachrichten und Medien','Talking about a piece of news'],
 kultur:['Culture and traditions‖Kultur und Traditionen','A conversation about festivals, food, music and customs in the Arab world'],
 meinung:['Opinions and discussion‖Meinung und Diskussion','A discussion: exchanging opinions, giving reasons, agreeing and disagreeing'],
 uni:['Studies and university‖Studium und Universität','A talk with a student adviser about a course (you play the adviser)'],
 frei:['Free conversation‖Freies Gespräch','A free conversation about the learner’s interests']
};
LANG.TOPICS=T(LANG.TOPICS);
LANG.GOALS=T([
 {id:'travel',t:'Travel‖Reisen',d:'Airport, hotel, market and finding your way‖Flughafen, Hotel, Markt und Orientierung',topics:['reise','essen','verkehr'],rel:['daily','culture'],de:'travel in the Arab world with confidence'},
 {id:'family',t:'Family and partner‖Familie und Partner',d:'Talk to your in-laws, relatives and friends‖Mit Schwiegereltern, Verwandten und Freunden sprechen',topics:['alltag','nachbarn','essen'],rel:['daily','culture'],de:'talk to Arabic-speaking family and friends'},
 {id:'roots',t:'My roots‖Meine Wurzeln',d:'Learn to read, write and speak the language of my family‖Die Sprache meiner Familie lesen, schreiben und sprechen',topics:['alltag','kultur','freizeit'],rel:['family','read'],de:'learn the heritage language of the family properly'},
 {id:'work',t:'Work‖Arbeit',d:'Colleagues, customers, projects‖Kollegen, Kunden, Projekte',topics:['arbeit','bewerbung','termin'],rel:['prof','news'],de:'communicate in Arabic at work'},
 {id:'prof',t:'My profession‖Mein Fachgebiet',d:'The language of my job‖Die Sprache meines Berufs',topics:['beruf','arbeit'],rel:['work'],de:'work in the learner’s own profession in Arabic'},
 {id:'study',t:'Studies‖Studium',d:'University, exams and academic texts‖Universität, Prüfungen und Fachtexte',topics:['uni','meinung','medien'],rel:['news','read'],de:'study Arabic or study in Arabic'},
 {id:'read',t:'Read books‖Bücher lesen',d:'From signs and messages to literature‖Von Schildern und Nachrichten bis zur Literatur',topics:['kultur','medien'],rel:['news','culture'],de:'read Arabic texts and literature'},
 {id:'news',t:'News‖Nachrichten',d:'Understand newspapers and broadcasts‖Zeitungen und Sendungen verstehen',topics:['medien','meinung'],rel:['study'],de:'understand Arabic news'},
 {id:'culture',t:'Culture‖Kultur',d:'Music, food, history and traditions‖Musik, Essen, Geschichte und Traditionen',topics:['kultur','essen','freizeit'],rel:['travel','read'],de:'get to know Arab culture'},
 {id:'daily',t:'Everyday life‖Alltag',d:'Shopping, neighbours and appointments‖Einkaufen, Nachbarn und Termine',topics:['einkaufen','nachbarn','termin'],rel:['family'],de:'manage everyday life in an Arab country'}
]);
LANG.CATS=T({artikel:'The article ال and gender‖Der Artikel ال und das Geschlecht',verb:'Verbs and tenses‖Verben und Zeiten',wortstellung:'Word order and agreement‖Wortstellung und Übereinstimmung',praeposition:'Prepositions‖Präpositionen',wortschatz:'Vocabulary‖Wortschatz',rechtschreibung:'Spelling‖Rechtschreibung',woertlich:'Word-for-word translation‖Wörtliche Übersetzung',andere:'Other mistakes‖Andere Fehler'});
LANG.CATDE={artikel:'the article ال, definite and indefinite, masculine and feminine',verb:'verb forms (person, tense, negation)',wortstellung:'word order and agreement (adjective after noun, same gender, number and definiteness; idafa)',praeposition:'prepositions',wortschatz:'suitable words and expressions',rechtschreibung:'spelling (similar letters, hamza, ta marbuta, long and short vowels)',woertlich:'thinking in Arabic instead of translating word for word',andere:'common mistakes'};
LANG.EXAM=[
 {id:'place',n:0,ar:T('Placement by conversation‖Einstufung im Gespräch'),d:T('A short talk with questions of rising difficulty that completes the placement test.‖Ein kurzes Gespräch mit immer schwierigeren Fragen, das den Einstufungstest ergänzt.'),mins:4,
  make:()=>({task_ar:T('Answer the coach’s questions as well as you can. They get harder step by step.‖Beantworte die Fragen des Coachs, so gut du kannst. Sie werden nach und nach schwieriger.'),points:[],
   de:'Placement talk in Modern Standard Arabic: ask 6 questions one after another with rising difficulty (A1 → B2), one question per turn. Do not make them easier.'})}
];
LANG.NO_DE_VOICE=T('Your device has no Arabic voice, so it reads Arabic with the voice of another language. Install Arabic in the device settings under text-to-speech, then open the app again.‖Dein Gerät hat keine arabische Stimme und liest Arabisch mit der Stimme einer anderen Sprache vor. Installiere Arabisch in den Geräteeinstellungen unter „Sprachausgabe“ und öffne die App dann neu.');
LANG.MALE_V=/\bmale|\bman\b|maged|majed|tarik|hamed|shakir|naayf|bassel|fahed|hamdan|jamal|omar|rami|taim|abdullah|ali\b/i;
LANG.FEMALE_V=/female|laila|layla|mariam|zariyah|salma|hoda|amina|amany|fatima|iman|mouna|noura|rana|sana|aysha|amal|google/i;
LANG.FAIL_RE=/(لا\s+(يمكن|أستطيع|يمكنني)\s+(الوصول|فتح|تحميل)|تعذ[ّ]?ر\s+(الوصول|التحميل)|cannot\s+access|can't\s+access|unable\s+to\s+(access|retrieve)|access\s+denied|not\s+(available|accessible))/i;

/* ---------- grammar syllabus: the units of the learning path ---------- */
LANG.GRAMMAR={
 A1:[['الجُمْلَةُ الاِسْمِيَّة','Sentences without a verb: I am, you are‖Sätze ohne Verb: ich bin, du bist'],['المُذَكَّرُ وَالمُؤَنَّث','Masculine and feminine, this is‖Männlich und weiblich, das ist'],['أَلْ التَّعْرِيف','The article ال, sun and moon letters‖Der Artikel ال, Sonnen- und Mondbuchstaben'],['ضَمَائِرُ المِلْكِيَّة','My, your, his, her‖Mein, dein, sein, ihr'],['عِنْدِي وَالأَعْدَاد','To have, and numbers‖Haben und Zahlen'],['الصِّفَة','Adjectives and agreement‖Adjektive und ihre Angleichung'],['الفِعْلُ المُضَارِع','The present tense‖Die Gegenwart'],['السُّؤَالُ وَالنَّفْي','Questions and negation‖Fragen und Verneinung']],
 A2:[['الفِعْلُ المَاضِي','The past tense‖Die Vergangenheit'],['نَفْيُ المَاضِي','The past with مَا and لَمْ: did not‖Verneinte Vergangenheit mit مَا und لَمْ'],['المُسْتَقْبَل','The future with سَـ and سَوْفَ‖Die Zukunft mit سَـ und سَوْفَ'],['الجَمْع','Plurals‖Der Plural'],['المُثَنَّى','The dual: two of something‖Der Dual: zwei von etwas'],['الإِضَافَة','The idafa: the door of the house‖Die Idafa: die Tür des Hauses'],['اِسْمُ التَّفْضِيل','Comparing: bigger, the biggest‖Vergleichen: größer, am größten'],['فِعْلُ الأَمْر','Commands and requests‖Aufforderungen und Bitten']],
 B1:[['أَنْ وَالفِعْلُ المُضَارِع','Want to, have to, can: verbs with أن‖Wollen, müssen, können: Verben mit أن'],['الاِسْمُ المَوْصُول','Relative clauses with الذي, التي‖Relativsätze mit الذي, التي'],['كَانَ وَأَخَوَاتُهَا','Was, became, is still: كان and its sisters‖War, wurde, ist noch: كان und Verwandte'],['إِنَّ وَأَخَوَاتُهَا','That, because, but: إنّ and its sisters‖Dass, weil, aber: إنّ und Verwandte'],['العَدَدُ وَالمَعْدُود','Counting things: 3 to 100‖Dinge zählen: 3 bis 100'],['إِذَا وَلَوْ','If: real and unreal‖Wenn: möglich und unmöglich'],['أَوْزَانُ الفِعْلِ II–IV','Verb patterns II, III and IV‖Verbstämme II, III und IV'],['المَصْدَر','The verbal noun‖Das Verbalnomen']],
 B2:[['أَوْزَانُ الفِعْلِ V–X','Verb patterns V to X‖Verbstämme V bis X'],['المَبْنِيُّ لِلْمَجْهُول','The passive‖Das Passiv'],['اِسْمُ الفَاعِلِ وَاسْمُ المَفْعُول','Active and passive participles‖Partizipien'],['الحَال','Describing how: the circumstantial accusative‖Umstände beschreiben: der Hal'],['الأَفْعَالُ المُعْتَلَّة','Weak verbs‖Schwache Verben'],['الشَّرْطُ بِإِنْ وَمَنْ وَمَهْمَا','Conditions with إن, من, مهما‖Bedingungen mit إن, من, مهما'],['أَدَوَاتُ الرَّبْط','Linking words: although, while, therefore‖Verknüpfungen: obwohl, während, deshalb'],['الكَلَامُ المَنْقُول','Reported speech‖Die indirekte Rede']],
 C1:[['الإِعْرَاب','Case endings as a whole‖Die Fälle im Überblick'],['المَفْعُولُ المُطْلَقُ وَالمَفْعُولُ لِأَجْلِه','Emphasis and purpose with a noun‖Nachdruck und Grund durch ein Nomen'],['التَّمْيِيز','Specifying: more beautiful in…‖Näher bestimmen: der Tamyiz'],['الاِسْتِثْنَاءُ وَالحَصْر','Except and only‖Außer und nur'],['التَّقْدِيمُ وَالتَّأْخِير','Word order for emphasis‖Wortstellung zur Hervorhebung'],['أَفْعَالُ المُقَارَبَةِ وَالشُّرُوع','Almost, begin to: كاد, أخذ‖Beinahe, anfangen: كاد, أخذ'],['النِّسْبَةُ وَالمَصْدَرُ الصِّنَاعِيّ','Building terms: ـيّ and ـيّة‖Begriffe bilden: ـيّ und ـيّة'],['لُغَةُ الصِّحَافَة','The language of the press‖Die Sprache der Presse']],
 C2:[['التَّشْبِيهُ وَالاِسْتِعَارَة','Simile and metaphor‖Vergleich und Metapher'],['الكِنَايَة','Allusion and implied meaning‖Anspielung und indirekte Bedeutung'],['المُحَسِّنَاتُ البَدِيعِيَّة','Rhyme, contrast and wordplay‖Reim, Gegensatz und Wortspiel'],['الإِيجَازُ وَالإِطْنَاب','Saying it briefly or at length‖Knapp oder ausführlich'],['الأَمْثَالُ وَالحِكَم','Proverbs and sayings‖Sprichwörter und Redensarten'],['الفُصْحَى وَالعَامِّيَّة','Standard Arabic and the dialects‖Hocharabisch und Dialekte'],['الحِجَاجُ وَالخَطَابَة','Argument and public speaking‖Argumentation und Rede'],['لُغَةُ التُّرَاث','The language of classical texts‖Die Sprache klassischer Texte']]
};
LANG.GRAMMAR=T(LANG.GRAMMAR);

/* ---------- pronunciation: what English and German speakers find hard ---------- */
LANG.SOUNDS=T([
 {id:'ayn',t:'ع',ipa:'ʕ',tip:'A voiced sound: tighten the throat as if you swallowed the start of “ah”. Not a pause, not a plain a.‖Ein stimmhafter Laut: Die Kehle verengt sich, als würdest du den Anfang von „ah“ verschlucken. Keine Pause, kein einfaches a.',ex:['عَيْن','عَرَبِيّ','مَعَ','سَاعَة','شَارِع'],pairs:[['عَلَم','أَلَم'],['سَعَلَ','سَأَلَ']],s:'عِنْدِي سَاعَةٌ عَرَبِيَّة.'},
 {id:'hha',t:'ح / ه',ipa:'ħ / h',tip:'ح is breathed strongly from a narrow throat, as when you clean glasses. ه is the light h of “house”.‖ح wird kräftig aus der engen Kehle gehaucht, wie beim Brilleputzen. ه ist das leichte h in „Haus“.',ex:['حَلِيب','صَبَاح','بَحْر','هُوَ','نَهْر'],pairs:[['حَرَم','هَرَم'],['نَحْر','نَهْر']],s:'أَحْمَدُ يُحِبُّ الحَلِيب.'},
 {id:'kha_ghayn',t:'خ / غ',ipa:'x / ɣ',tip:'خ as in “Bach”; غ is the same place with voice, close to a French r.‖خ wie in „Bach“; غ an derselben Stelle, aber stimmhaft, ähnlich dem deutschen Zäpfchen-r.',ex:['خُبْز','أَخ','خَمْسَة','غُرْفَة','صَغِير'],pairs:[['خَابَ','غَابَ'],['خَالِي','غَالِي']],s:'خَالِدٌ فِي غُرْفَةٍ صَغِيرَة.'},
 {id:'qaf',t:'ق / ك',ipa:'q / k',tip:'ك is an ordinary k. For ق the back of the tongue touches much further back, and the vowel sounds darker.‖ك ist ein normales k. Bei ق berührt die Zunge viel weiter hinten, und der Vokal klingt dunkler.',ex:['قَلَم','قَهْوَة','سُوق','كِتَاب','مَلِك'],pairs:[['قَلْب','كَلْب'],['قَالَ','كَالَ']],s:'القَهْوَةُ قَرِيبَةٌ مِنَ الكِتَاب.'},
 {id:'sad',t:'ص / س',ipa:'sˤ / s',tip:'For ص raise the back of the tongue: the a next to it sounds dark. س stays bright.‖Bei ص hebt sich der hintere Teil der Zunge: Das a daneben klingt dunkel. س bleibt hell.',ex:['صَبَاح','صُورَة','صَدِيق','سَمَك','سَلَام'],pairs:[['صَيْف','سَيْف'],['صَارَ','سَارَ']],s:'صَدِيقِي سَمِيرٌ فِي الصُّورَة.'},
 {id:'tta',t:'ط / ت',ipa:'tˤ / t',tip:'ط is a dark t without a puff of air; ت is bright.‖ط ist ein dunkles t ohne Hauch; ت ist hell.',ex:['طَالِب','طَعَام','مَطَر','تَمْر','بَيْت'],pairs:[['طِين','تِين'],['طَابَ','تَابَ']],s:'الطَّالِبُ يَأْكُلُ التَّمْر.'},
 {id:'dad',t:'ض / د',ipa:'dˤ / d',tip:'ض is a dark d; د is an ordinary d.‖ض ist ein dunkles d; د ist ein normales d.',ex:['ضَوْء','أَبْيَض','مَرِيض','دَرْس','وَلَد'],pairs:[['ضَرْب','دَرْب'],['ضَلَّ','دَلَّ']],s:'الوَلَدُ مَرِيضٌ وَالدَّرْسُ طَوِيل.'},
 {id:'th',t:'ث / ذ / ظ',ipa:'θ / ð / ðˤ',tip:'The tip of the tongue between the teeth: ث as in “think”, ذ as in “this”, ظ like ذ but dark.‖Zungenspitze zwischen die Zähne: ث wie „think“, ذ wie „this“, ظ wie ذ, aber dunkel.',ex:['ثَلَاثَة','ثَلْج','هٰذَا','ذَهَب','ظُهْر'],pairs:[['ثَارَ','سَارَ'],['ذَلَّ','زَلَّ']],s:'هٰذَا ثَلْجٌ كَثِير.'},
 {id:'hamza',t:'ء',ipa:'ʔ',tip:'A short, clear stop, also in the middle and at the end of a word.‖Ein kurzer, deutlicher Stopp, auch in der Wortmitte und am Ende.',ex:['أَنَا','سُؤَال','مَاء','رَأْس','سَأَلَ'],pairs:[],s:'أَسْأَلُ سُؤَالًا عَنِ المَاء.'},
 {id:'long',t:'َ / ا',ipa:'a / aː',tip:'Long vowels last about twice as long, and that changes the meaning.‖Lange Vokale dauern etwa doppelt so lang, und das ändert die Bedeutung.',ex:['كِتَاب','كَبِير','سُوق','نُور','جَمِيل'],pairs:[['كَتَبَ','كَاتَبَ'],['جَمَل','جَمَال'],['مَطَر','مَطَار']],s:'فِي السُّوقِ كِتَابٌ جَمِيل.'},
 {id:'shadda',t:'ّ',ipa:'Cː',tip:'Hold the consonant: the doubled sound belongs to two syllables, dar-rasa.‖Halte den Konsonanten: Der doppelte Laut gehört zu zwei Silben, dar-rasa.',ex:['مُدَرِّس','سَيَّارَة','تُفَّاح','شُبَّاك','مُعَلِّم'],pairs:[['دَرَسَ','دَرَّسَ'],['حَمَام','حَمَّام']],s:'المُعَلِّمُ فِي السَّيَّارَة.'},
 {id:'r',t:'ر',ipa:'r',tip:'A short roll with the tip of the tongue, as in Spanish.‖Kurz mit der Zungenspitze gerollt, wie im Spanischen.',ex:['رَجُل','مَدْرَسَة','بَرْد','نَهْر','كُرْسِيّ'],pairs:[],s:'الرَّجُلُ يَرَى النَّهْر.'},
 {id:'sun',t:'الشَّمْس / القَمَر',ipa:'aʃʃ / alq',tip:'Before sun letters the l of the article disappears and the letter is doubled: ash-shams. Before moon letters you hear it: al-qamar.‖Vor Sonnenbuchstaben verschwindet das l des Artikels, und der Buchstabe wird verdoppelt: asch-schams. Vor Mondbuchstaben hört man es: al-qamar.',ex:['الشَّمْس','النُّور','السَّلَام','القَمَر','البَيْت'],pairs:[],s:'الشَّمْسُ فِي النَّهَارِ وَالقَمَرُ فِي اللَّيْل.'}
]);

/* ---------- skills and stories ---------- */
LANG.LISTEN_SHAPE={dialog:'a natural dialogue in Standard Arabic between two people with names (e.g. ليلى، كريم، الأستاذ حسن), preferably a woman and a man, 8–12 short turns; gender m or f for each person',announce:'a voicemail or a public announcement, 4–7 sentences, with concrete information (time, place, number)',story:'a short story in 6–9 sentences'};
LANG.READ_SHAPE={email:'an email or letter (e.g. from a landlord, school, employer or friend), 80–150 words',ads:'3–4 short ads or notices (e.g. classes, flats, jobs, offers) with concrete details',info:'a short information text or part of a leaflet, 100–160 words',story:'a short story, 100–150 words'};
LANG.WRITE_SHAPE={email:'a semi-formal or formal email (e.g. to a landlord, teacher, doctor’s office or colleague) with 4 points to cover',sms:'a short private message to a friend or neighbour with 3 points to cover',describe:'a short text about a day or an experience with 3–4 guiding questions',opinion:'an opinion text on one question with 3 points (opinion, reasons, example)'};
LANG.WORLDS=T([
 {id:'amman',t:'My first week in Amman‖Meine erste Woche in Amman',de:'أُسْبُوعِي الأَوَّلُ فِي عَمَّان',d:'You have just arrived: a new flat, curious neighbours and a lost key.‖Du bist gerade angekommen: neue Wohnung, neugierige Nachbarn und ein verlorener Schlüssel.',c:['#0f766e','#ffffff'],p:'The main character has just moved to Amman. First week: a lost key, hospitable neighbours, shared taxis, first friendships. Everyday adventures with humour and warmth.'},
 {id:'mystery',t:'The missing ring‖Der verschwundene Ring',de:'لُغْزُ الخَاتَم',d:'A ring disappears from a café in Cairo, and you are the only witness.‖In einem Café in Kairo verschwindet ein Ring, und du bist der einzige Mensch, der etwas gesehen hat.',c:['#2b2d42','#f2c14e'],p:'A valuable ring disappears from a small café in Cairo. The main character was there and helps Inspector Nadia solve the case. Witnesses contradict each other: whoever listens carefully finds the truth. Exciting, but not violent.'},
 {id:'job',t:'The dream job‖Der Traumjob',de:'وَظِيفَةُ الأَحْلَام',d:'An ad, an interview, a first day at work. Your decisions shape your career.‖Eine Anzeige, ein Gespräch, ein erster Arbeitstag. Deine Entscheidungen bestimmen deinen Weg.',c:['#1f7a4d','#ffffff'],p:'The main character finds a job ad in Dubai that fits their profession, applies, has an interview and lives through the first days at work with colleagues, a strict manager and one helpful coworker.'},
 {id:'desert',t:'A trip to the desert‖Ausflug in die Wüste',de:'رِحْلَةٌ إِلَى الصَّحْرَاء',d:'A car breaks down, the stars come out, and the guide tells an old story.‖Ein Auto bleibt stehen, die Sterne gehen auf, und der Reiseführer erzählt eine alte Geschichte.',c:['#b45309','#fff7ed'],p:'A trip to Wadi Rum: a car problem, a night under the stars, a mix-up with the luggage, and an odd but lovable guide named Abu Salim.'},
 {id:'tale',t:'A tale from the old market‖Ein Märchen vom alten Markt',de:'حِكَايَةٌ مِنَ السُّوقِ القَدِيم',d:'A clever cat, an old bookseller and a lamp that grants no wishes.‖Eine kluge Katze, ein alter Buchhändler und eine Lampe, die keine Wünsche erfüllt.',c:['#5b2a86','#f4e9d8'],p:'A fairy tale in the old market of Damascus: a talking clever cat, an old bookseller and a lamp that refuses to grant wishes. Fairy-tale tone, but clear language.'},
 {id:'goal',t:'A story from my life‖Eine Geschichte aus meinem Leben',de:'قِصَّتِي',d:'Built on your goals, your job and your everyday life.‖Rund um deine Ziele, deinen Beruf und deinen Alltag.',c:['#5b6bd6','#ffffff'],p:''}
]);
LANG.STYLE=['A1: nominal sentences and present tense only, very short sentences (at most 7 words), basic vocabulary, fully vocalized.','A2: past, present and future, short sentences, simple clauses with لأنّ and عندما, everyday vocabulary, fully vocalized.','B1: narration in the past, clauses with أن، الذي، إذا, natural dialogue, few vowel signs.','B2: more complex sentences, conditions, passive, idiomatic expressions.','C1: nuanced, literary style, reported speech, hints the reader has to work out.','C2: rich literary Arabic with imagery, irony, proverbs and changes of register.'];
})();

/* ---------- interface strings that only this app uses come translated already; nothing to add ---------- */
window.LANG.i18n={};
