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
const why=(w,g,k)=>k?WHY[k]:g==='m'?WHY.no:/ة$/.test(w)?WHY.ta:WHY.aa;
const W=(m,f)=>[[m,'m'],[f,'f']].flatMap(([s,g])=>s.split(';').map(x=>{const[l,t]=x.trim().split('='),[w,k]=l.split('*');return[w,g,T(t),why(w,g,k)]}));
LANG.GENUS={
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
