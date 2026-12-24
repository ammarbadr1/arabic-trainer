/* grammar-kit.js — the Arabic app's texts for the short notation of the grammar lessons. The notation is explained in js/gle-kit.js
   (deutsch-trainer). Texts of the lessons and meanings of the sentences: 'English|German'. */
(()=>{
'use strict';
GLE.kit(LANG.GRAM,{langs:['en','de'],tr:['en','de'],bridge:['en','de'],plain:LANG.norm,
 Q:{g:'Complete the sentence.|Ergänze den Satz.',m:'Choose the right answer.|Wähle die richtige Antwort.',s:'Which sentence fits the situation?|Welcher Satz passt zur Situation?',o:'Put the words in order.|Bringe die Wörter in die richtige Reihenfolge.',f:'There is one mistake. Write the sentence correctly.|Ein Fehler steckt im Satz. Schreibe ihn richtig.',k:'Make a sentence with these words.|Bilde einen Satz mit diesen Wörtern.'},
 own:'Only the form of the rule is checked.|Geprüft wird nur die Form der Regel.',
 cause:n=>({en:`Maybe «${n.en}» needs more practice.`,de:`Vielleicht braucht «${n.de}» mehr Übung.`})
});
})();
