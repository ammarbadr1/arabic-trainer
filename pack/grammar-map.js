/* grammar-map.js — the knowledge graph of Arabic grammar for the Grammar Learning Engine (docs/grammar-engine.md in deutsch-trainer).
   Every unit of the course is a concept here; a unit gets a lesson of the engine when pack/grammar-<level>.js has one for it. The others are an
   outline and keep their old cards. Names of units come from LANG.GRAMMAR. Check: node ../deutsch-trainer/tools/check-grammar.mjs . */
(()=>{
'use strict';
const concepts=[],relations=[];
/* grammar_id, unit, what it needs (! = cannot do without it), related, leads to. LANG.GRAMMAR already holds the learner's language only */
const U=(id,level,i,needs='',related='',leads='')=>{const n=LANG.GRAMMAR[level][i][1];concepts.push({grammar_id:id,name:{en:n,de:n},level,units:[[level,i]]});
  for(const x of needs.split(' ').filter(Boolean))relations.push({from:id,to:x.replace('!',''),type:x[0]==='!'?'hard_prerequisite':'soft_prerequisite'});
  for(const to of related.split(' ').filter(Boolean))relations.push({from:id,to,type:'related_concept'});for(const to of leads.split(' ').filter(Boolean))relations.push({from:id,to,type:'advanced_extension'})};

/* ---------- A1 ---------- */
U('nominal-sentence','A1',0,'','gender','inna');
U('gender','A1',1,'','nominal-sentence','relative');
U('article','A1',2,'','gender','idafa');
U('possessive','A1',3,'gender','','idafa');
U('have-numbers','A1',4,'possessive','','counting');
U('adjective','A1',5,'!gender article','','comparative');
U('present','A1',6,'','gender','an-verbs');
U('question-negation','A1',7,'nominal-sentence present','','past-negation');
/* ---------- A2 ---------- */
U('past','A2',0,'present','','kana');
U('past-negation','A2',1,'!past present');
U('future','A2',2,'!present','','an-verbs');
U('plural','A2',3,'gender article','dual','counting');
U('dual','A2',4,'gender','','counting');
U('idafa','A2',5,'!article possessive','','cases');
U('comparative','A2',6,'!adjective','','tamyiz');
U('imperative','A2',7,'!present');
/* ---------- B1 ---------- */
U('an-verbs','B1',0,'!present future','verbal-noun');
U('relative','B1',1,'gender adjective');
U('kana','B1',2,'!past adjective','inna','cases');
U('inna','B1',3,'nominal-sentence','','reported-speech');
U('counting','B1',4,'have-numbers plural gender');
U('if','B1',5,'past','','conditions');
U('forms-2-4','B1',6,'past present','','forms-5-10');
U('verbal-noun','B1',7,'idafa forms-2-4','','absolute-object');
/* ---------- B2 ---------- */
U('forms-5-10','B2',0,'!forms-2-4');
U('passive','B2',1,'past present','','press');
U('participles','B2',2,'forms-2-4','','hal');
U('hal','B2',3,'participles');
U('weak-verbs','B2',4,'past present');
U('conditions','B2',5,'!if');
U('connectors','B2',6,'inna an-verbs','','argument');
U('reported-speech','B2',7,'!inna','','press');
/* ---------- C1 ---------- */
U('cases','C1',0,'idafa kana inna');
U('absolute-object','C1',1,'verbal-noun cases');
U('tamyiz','C1',2,'comparative cases');
U('exception','C1',3,'question-negation cases');
U('word-order','C1',4,'nominal-sentence cases','','style-devices');
U('almost-begin','C1',5,'an-verbs kana');
U('nisba','C1',6,'adjective','','press');
U('press','C1',7,'passive reported-speech');
/* ---------- C2 ---------- */
U('metaphor','C2',0,'','allusion');
U('allusion','C2',1,'metaphor','proverbs');
U('style-devices','C2',2,'metaphor');
U('brevity','C2',3,'style-devices');
U('proverbs','C2',4,'allusion');
U('dialects','C2',5,'cases');
U('argument','C2',6,'connectors style-devices');
U('classical','C2',7,'cases brevity');

/* lists of skills, cards and questions are filled by the lesson files (pack/grammar-<level>.js) */
LANG.GRAM={concepts,relations,skills:[],terms:{},cards:{},lessons:[],activities:[],errors:{},error_sets:{},aliases:{},detect:{},course:{},course_skills:{}};
LANG.GRAM.add=x=>{const G=LANG.GRAM;for(const k of['concepts','relations','skills','lessons','activities'])G[k].push(...(x[k]||[]));for(const k of['cards','errors','error_sets','aliases','detect','course','course_skills'])Object.assign(G[k],x[k]||{})};
})();
