/* genus-bank.js — masculine or feminine? Words for the exercise on gender (js/genus.js in deutsch-trainer, docs/engine.md there).
   Words that are used in both genders (طريق, سوق, سكين, روح …) are left out on purpose. A mark after the word says why it is what it is:
   *b part of the body in a pair, *w a woman, *x to be learned by heart, *r ى or اء belongs to the word itself, *m a man in spite of ة.
   Each word becomes [word, gender, meaning, why]. */
(()=>{
'use strict';
const LANG=window.LANG,T=LANG.two;
const WHY=T({
  b:'Parts of the body that come in pairs are usually feminine, even without ة.‖Körperteile, die es doppelt gibt, sind meist weiblich, auch ohne ة.',
  w:'The word names a woman or a girl, so it is feminine without ة.‖Das Wort bezeichnet eine Frau oder ein Mädchen und ist deshalb auch ohne ة weiblich.',
  x:'Feminine without any ending: learn this one by heart.‖Weiblich ohne Endung: Dieses Wort musst du dir merken.',
  r:'Masculine: ى or اء belongs to the word itself here and is not a feminine ending.‖Männlich: ى oder اء gehört hier zum Wort selbst und ist keine weibliche Endung.',
  m:'An exception: it ends in ة but names a man, so it is masculine.‖Eine Ausnahme: Es endet auf ة, bezeichnet aber einen Mann und ist deshalb männlich.',
  ta:'The ending ة almost always marks a feminine word.‖Die Endung ة zeigt fast immer ein weibliches Wort.',
  aa:'Feminine: ى, ا or اء is a feminine ending here.‖Weiblich: ى, ا oder اء ist hier eine weibliche Endung.',
  no:'No feminine ending, and not one of the exceptions: masculine.‖Keine weibliche Endung und keine der Ausnahmen: männlich.'});
const why=(w,g,k)=>WHY[k||(g==='m'?/ة$/.test(w)?'m':/(ى|اء)$/.test(w)?'r':'no':/ة$/.test(w)?'ta':/([ىا]|اء)$/.test(w)?'aa':'x')];
const TAG={};
const W=(m,f)=>[[m,'m'],[f,'f']].flatMap(([s,g])=>s.split(';').map(x=>{const[l,t]=x.trim().split('='),[w,k]=l.split('*');if(k)TAG[w]=k;return[w,g,T(t),why(w,g,k)]}));
/* ---------- the learner's own words ---------- */
/* nouns of the lessons and practice texts, so that a saved one is known: masculine, then feminine without ة or with a beginning
   that could also be بِـ. A noun ending in ة is feminine anyway */
const M=`طَبِيب صَفّ صُنْدُوق أَخ جَار مَطْبَخ صَدِيق عَصِير دِينَار نَادِل مَخْبَز عَشَاء أَرُزّ مُنَبِّه نِصْف تَمْرِين مَقْعَد مَسْرَح ذَهَب مَنْظَر إِيجَار ثَمَن
مستشار خاتم ملصق حائط تقرير سباق عرس طابع شاهد أثاث ضغط دليل نادٍ ملّاح طمع قائد صنبور تابوت جدار تعادل تشاؤم إنعاش عريس محرّر إسكافي خفّ خرّيج شغف فضول صيّاد
بَوَّاب طَابِق رَفّ دَرَج جُبْن فُنْدُق سَرِير نَعْنَاع مِصْعَد سَائِق ظُهْر مَسْبَح رَصِيف صَوْت لَيْل دَرْس دَوَاء صَيْدَلِيّ تَدْخِين مَغْرِب فُسْتَان مُتْحَف دَفْتَر طَبْخ خَطّ جَدّ رَأْس تُفَّاح سُكَّر لَحْم فُول مِصْبَاح مَوْقِف
حُلْم تَمْر عُود ظَهْر مَوْضُوع بُرْج اِزْدِحَام بَطَل أَثَاث خُضَار دُكَّان مُصَوِّر مَتْجَر جَزَر إِطَار مُحَرِّك جَبَل مُسَاعِد جَنُوب مُرْشِد رَمْل مِعْطَف جَيْب زَوْج مُمَثِّل دُخُول مُزَارِع نَاي رَاعٍ قَرْن هَيْل نَادٍ سَمَك طَقْس تَقْرِير دَخْل تَسْجِيل عَرْض بَحَّار لُؤْلُؤ نِفْط غَوَّاص رِبْح
نِظَام مَوْقِع ظَلَام إِنْقَاذ جِهَاز تَنَقُّل هَامِش مَالِك مُسْتَأْجِر حَادِث نَحْل أَلَم عِلَاج مَخْطُوط خَطَّاط قَصَب قَفَص حَفِيد إِزْعَاج رَدّ مِينَاء كَرَم سُلَّم شَطْرَنْج مُصَمِّم مُحَاسِب إِمْلَاء حَرّ عَكْس عَمَل مُخْرِج قَلْب
قَبْو فُسْتُق مَضِيق طِين إِهْمَال جَفَاف خَرُوف حَبْل شِوَاء حَوْض مَصْدَر فَصْل زُقَاق عَدَس سُعَال اِعْتِرَاض مَبْلَغ اِشْتِرَاك مُسْتَهْلِك إِتْقَان مُتَقَدِّم تَوْأَم شَبَح عِمْلَاق تَخْرِيب مَرْصَد دِمَاغ تَعَاطُف مَلَل خَيَال ظُلْم اِكْتِشَاف رِيف مُدَقِّق مُتَطَوِّع إِرْهَاق رِوَائِيّ زِرّ مِعْيَار إِيقَاع تَعْوِيض هَدْم وَفَاء
مُهَجَّر قَاضٍ مُحَامٍ مِنْشَار بُسْتَان جَرَّاح لَوْم مِشْرَط زُجَاج مُكَيِّف سَجِين خَلّ عُرْف مُرَشَّح مَيْل اِنْحِيَاز فِقْدَان إِثْبَات لِحَام عَدَم رَمْز تَزْوِير مَوْرِد تَوَاضُع عَمُود إِعْجَاب وَفْد ضَبَاب قَطِيع إِدْرَاك صَبْر مُضِيف نِفَاق حَرِير بَأْس بَلَاغِيّ حَاجِب زَعْتَر مُتَّهَم قَيْح مَعْرُوف نَاسِك سَمْن غُلَام فَرَاغ صَبِيّ تَقَاعُد لَحْن خُبْث مَقْلَع دُرْج مُدَرَّج تَوَقُّع طَرَب مُتَلَقٍّ لَفْظ صُدَاع بَنْد تَشْوِيق إِخْفَاق عَزَاء خِلَاف تُرَاث مُنْعَطَف
اِسْم وَقْت يَوْم شَهْر عَام أُسْبُوع زَمَن مَكَان بَلَد حَيّ سَقْف جِسْر نَهْر مَطَر نُور ضَوْء لَوْن رَقْم سِعْر مَال عَمّ خَال اِبْن طِفْل طَالِب مُعَلِّم مُهَنْدِس مُدِير وَجْه أَنْف فَم شَعْر بَطْن حَلِيب مِلْح زَيْت صَبَاح مَسَاء شِتَاء صَيْف رَبِيع خَرِيف مِنْدِيل قِطّ كَلْب جَمَل أَسَد حِصَان حَاسُوب بَرْنَامَج خَبَر سُؤَال جَوَاب حَلّ`;
const F=`بِطَاقَة بَطَّارِيَّة بُحَيْرَة بَطَّانِيَّة بَيْضَة بُطُولَة بَلَدِيَّة بَرَاعَة بَقَرَة بَوَّابَة بِدَايَة بُومَة لَهْجَة مُوسِيقَى سِينِمَا حَلْوَى كَهْرَبَاء شَكْوَى عَدْوَى دُنْيَا ذِكْرَى فُصْحَى عُطْلَة
عَرُوس*w زَيْنَب*w سَاق*b قَدَم*b رُكْبَة أُذُن*b عَيْن*b جَهَنَّم*x فَرَس*x أَرْض*x شَمْس*x نَار*x`;
/* ة, but men or several people; two genders in use */
const NOT=new Set('فجأة أسئلة أدوية أجهزة أطعمة ألبسة مارة طلبة قادة سادة إخوة أساتذة'.split(' ')),MEN='رَحَّالَة طَاغِيَة خَلِيفَة عَلَّامَة';
const SIGNS=/[\u064B-\u0650\u0652\u0670]/,strip=w=>w.normalize('NFC').replace(/^ال(?=[\u0621-\u064A]{1,2})(.)([\u064B-\u0650]?)\u0651?/u,(m,a,b)=>a+(b||'')).replace(/[\u064C\u064E\u064F\u0650]$/,'');
const bare=w=>LANG.norm(w);let full=null,plain=null;
const add=(w,g,k)=>{const e=[w,g,k];full.set(w.normalize('NFC'),e);const b=bare(w),o=plain.get(b);plain.set(b,o===undefined||o&&o[1]===g?o||e:null)}; // null: without vowel signs it could be two words
const load=()=>{full=new Map();plain=new Map();for(const ws of Object.values(LANG.GENUS.words))for(const[w,g]of ws)add(w,g,TAG[w]);
  for(const[s,g]of[[M,'m'],[MEN,'m'],[F,'f']])for(const x of s.split(/\s+/)){const[w,k]=x.split('*');add(w,g,k)}};
/* a saved word → [word, gender, why], or null when it is no single noun or the gender is not certain. genus: what the dictionary answered */
const of=(de,{genus,ar}={})=>{
  const w=strip(String(de||'').trim());if(!w||/[\s.!?؟،/]/.test(w))return null;
  if(genus==='m'||genus==='f')return[w,genus,why(w,genus)];
  if(/^(he|she|it|they|er|sie|es) /i.test(ar||'')||/\u064B$|ًا$/.test(w))return null; // verbs, adverbs
  if(!full)load();
  const e=full.get(w)||!SIGNS.test(w)&&plain.get(bare(w));if(e)return[w,e[1],why(w,e[1],e[2])];
  if(/ة$/.test(w)&&!NOT.has(bare(w))&&!/^(ب|كال|لل|لِل)/.test(w))return[w,'f',WHY.ta];
  return null};
LANG.GENUS={of,
  tip:T('Look at the end of the word first. No feminine ending and not one of the exceptions? Then it is masculine.‖Schau zuerst auf das Wortende. Keine weibliche Endung und keine der Ausnahmen? Dann ist das Wort männlich.'),
  rules:T([
    ['f','Words that end in ة are feminine, with very few exceptions.‖Wörter auf ة sind weiblich, mit sehr wenigen Ausnahmen.',['مَدْرَسَة','سَيَّارَة']],
    ['f','The endings ى, ا and اء are feminine when they were added to the word.‖Die Endungen ى, ا und اء sind weiblich, wenn sie an das Wort angehängt sind.',[['ى','ذِكْرَى','حَلْوَى'],['ا','دُنْيَا'],['اء','صَحْرَاء','كَهْرَبَاء']]],
    ['f','Words for women are feminine, even without ة.‖Wörter für Frauen sind weiblich, auch ohne ة.',['أُمّ','بِنْت','أُخْت']],
    ['f','Parts of the body that come in pairs are usually feminine.‖Körperteile, die es doppelt gibt, sind meist weiblich.',['يَد','عَيْن','رِجْل']],
    ['f','A few words are feminine without any sign. Learn them by heart.‖Einige Wörter sind ohne jedes Zeichen weiblich. Lerne sie auswendig.',['شَمْس','أَرْض','نَار','حَرْب']],
    ['m','All other words are masculine.‖Alle anderen Wörter sind männlich.',['بَيْت','كِتَاب','بَاب']],
    ['m','Careful: ى or اء can belong to the word itself. Then it is masculine.‖Achtung: ى oder اء kann zum Wort selbst gehören. Dann ist es männlich.',[['ى','مُسْتَشْفَى','مَقْهَى'],['اء','مَاء','هَوَاء']]],
    ['m','A few words for men end in ة and are still masculine.‖Einige Wörter für Männer enden auf ة und sind trotzdem männlich.',['خَلِيفَة','رَحَّالَة']]]),
  cats:[{g:'m',de:'مُذَكَّر',ar:T('masculine‖männlich')},{g:'f',de:'مُؤَنَّث',ar:T('feminine‖weiblich')}],
  show:(w,g)=>(g==='f'?'هٰذِهِ ':'هٰذَا ')+w,
  words:{
A1:W('بَيْت=house‖Haus;كِتَاب=book‖Buch;قَلَم=pen‖Stift;بَاب=door‖Tür;وَلَد=boy‖Junge;رَجُل=man‖Mann;مَاء*r=water‖Wasser;خُبْز=bread‖Brot;شَاي=tea‖Tee;مَكْتَب=desk, office‖Schreibtisch, Büro;كُرْسِيّ=chair‖Stuhl;هَاتِف=telephone‖Telefon',
 'سَيَّارَة=car‖Auto;مَدْرَسَة=school‖Schule;غُرْفَة=room‖Zimmer;صُورَة=picture‖Bild;قَهْوَة=coffee‖Kaffee;طَاوِلَة=table‖Tisch;مَدِينَة=city‖Stadt;شَجَرَة=tree‖Baum;بِنْت*w=girl‖Mädchen;أُمّ*w=mother‖Mutter;شَمْس*x=sun‖Sonne;يَد*b=hand‖Hand'),
A2:W('قِطَار=train‖Zug;شَارِع=street‖Straße;مَطْعَم=restaurant‖Restaurant;مَطَار=airport‖Flughafen;مُسْتَشْفَى*r=hospital‖Krankenhaus;قَمِيص=shirt‖Hemd;طَعَام=food‖Essen;مِفْتَاح=key‖Schlüssel;حِذَاء*r=shoe‖Schuh;مَقْهَى*r=café‖Café;بَحْر=sea‖Meer;ثَلْج=snow‖Schnee',
 'حَقِيبَة=bag‖Tasche;تَذْكِرَة=ticket‖Fahrkarte;رِحْلَة=trip‖Reise;شَرِكَة=company‖Firma;ثَلَّاجَة=fridge‖Kühlschrank;رِسَالَة=letter, message‖Brief, Nachricht;أُخْت*w=sister‖Schwester;عَيْن*b=eye‖Auge;أُذُن*b=ear‖Ohr;رِجْل*b=leg‖Bein;نَار*x=fire‖Feuer;أَرْض*x=earth, floor‖Erde, Boden'),
B1:W('اِجْتِمَاع=meeting‖Besprechung;مُوَظَّف=employee (man)‖Angestellter;هَوَاء*r=air‖Luft;عَقْد=contract‖Vertrag;مَوْعِد=appointment‖Termin;مُجْتَمَع=society‖Gesellschaft;اِمْتِحَان=exam‖Prüfung;تَأْمِين=insurance‖Versicherung;رَاتِب=salary‖Gehalt;نَجَاح=success‖Erfolg',
 'تَجْرِبَة=experience, experiment‖Erfahrung, Versuch;مُقَابَلَة=interview‖Vorstellungsgespräch, Interview;بِيئَة=environment‖Umwelt;صِحَّة=health‖Gesundheit;مُشْكِلَة=problem‖Problem;وَظِيفَة=job‖Stelle;صَحْرَاء=desert‖Wüste;قَدَم*b=foot‖Fuß;حَرْب*x=war‖Krieg;رِيح*x=wind‖Wind'),
B2:W('اِقْتِصَاد=economy‖Wirtschaft;تَطَوُّر=development‖Entwicklung;غِذَاء*r=nourishment‖Nahrung;قَانُون=law‖Gesetz;تَأْثِير=influence‖Einfluss;مَعْنَى*r=meaning‖Bedeutung;مُسْتَوَى*r=level‖Niveau;قَرَار=decision‖Entscheidung;اِسْتِهْلَاك=consumption‖Verbrauch;تَعَاوُن=cooperation‖Zusammenarbeit',
 'طَاقَة=energy‖Energie;مَسْؤُولِيَّة=responsibility‖Verantwortung;حُرِّيَّة=freedom‖Freiheit;ذِكْرَى=memory, anniversary‖Erinnerung, Jahrestag;صِنَاعَة=industry‖Industrie;عَلَاقَة=relationship‖Beziehung;سَاق*b=lower leg‖Unterschenkel;كَأْس*x=glass, cup‖Glas, Pokal;فَأْس*x=axe‖Axt;بِئْر*x=well‖Brunnen'),
C1:W('اِنْتِمَاء*r=belonging‖Zugehörigkeit;مَغْزَى*r=moral, deeper meaning‖tieferer Sinn;تَنَاقُض=contradiction‖Widerspruch;خَلِيفَة*m=caliph, successor‖Kalif, Nachfolger;اِزْدِهَار=prosperity‖Blüte, Aufschwung;مَنْهَج=method, curriculum‖Methode, Lehrplan;عِبْء=burden‖Last;صَدَى*r=echo‖Echo',
 'فَلْسَفَة=philosophy‖Philosophie;هُوِيَّة=identity‖Identität;عَدَالَة=justice‖Gerechtigkeit;رُؤْيَا=vision, dream‖Vision, Traum;فَوْضَى=chaos‖Chaos;دَعْوَى=lawsuit, claim‖Klage, Anspruch;كِبْرِيَاء=pride‖Stolz;حُمَّى=fever‖Fieber'),
C2:W('عَلَّامَة*m=great scholar‖großer Gelehrter;دَهَاء*r=cunning‖Schläue;مَجَاز=figurative language‖bildliche Sprache;هَاجِس=haunting thought‖quälender Gedanke;بُرْهَان=proof‖Beweis;رِثَاء*r=elegy‖Totenklage;إِيجَاز=concision‖Kürze, Prägnanz;إِطْنَاب=long-windedness‖Weitschweifigkeit',
 'بَلَاغَة=eloquence, rhetoric‖Beredsamkeit, Rhetorik;كِنَايَة=metonymy, allusion‖Metonymie, Anspielung;أَفْعَى=viper‖Viper;بَيْدَاء=wilderness‖Einöde;مَأْسَاة=tragedy‖Tragödie;نَعْل*x=sandal, sole‖Sandale, Sohle;عَصَا*x=stick‖Stock;اِسْتِعَارَة=metaphor‖Metapher')}
};
})();
