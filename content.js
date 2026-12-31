'use strict';
const CONFIG = { title:'Constellations', subtitle:'Heirs of the Firmament', academy:'Constellation Academy', tagline:'The stars grant power. Legacy is earned.' };
const FACTIONS = [
 {id:'cinder-crown',key:'fire',name:'Cinder Crown',element:'Fire',color:'#db806d',symbol:'♌',prefect:'Lance Goldmane',mentor:'Miriam Holloway',tagline:'Courage, ambition and the discipline to guide a flame.'},
 {id:'foundation',key:'earth',name:'The Foundation',element:'Earth',color:'#a5c997',symbol:'♉',prefect:'Hana Sheafield',mentor:'Matthias Tidehorn',tagline:'Strength, ingenuity and the resolve to hold fast.'},
 {id:'high-current',key:'air',name:'High Current',element:'Air',color:'#87b5e2',symbol:'♎',prefect:'Julia Evenhand',mentor:'Declan Ward',tagline:'Curiosity, thought and the freedom to find another way.'},
 {id:'tidemark',key:'water',name:'Tidemark',element:'Water',color:'#ad92d8',symbol:'♏',prefect:'Gwen Thornveil',mentor:'Marianne Shellward',tagline:'Adaptability, intuition and the quiet strength of deep waters.'},
 {id:'independent',key:'independent',name:'Independent enrolment',element:'Unclassified',color:'#e3c485',symbol:'✦',tagline:'Some students defy easy classification.'}
];
const ROUTES = [
 {id:'legacy',number:'I',title:'Write Your Own Legacy',badge:'Default • Open-ended academy life',symbol:'✦',copy:'You are a newly enrolled Awakened with a constellation of your own. Choose your affinity, House and background, then make a name for yourself through classes, friendships, rivalries and field missions.',guide:'Introduce your name, age (18–24), appearance, background, compatible non-Zodiac constellation, element and desired House. Describe what your magic can do, including its limitations. You may arrive experienced or newly Awakened. The Academy does not decide your reputation or relationships for you.'},
 {id:'heir',number:'II',title:'Heir to the Zodiac',badge:'Alternate • Inherited prestige',symbol:'♌',copy:'You enter as the designated student heir of one of the twelve historic Zodiac families. Your name carries expectations, connections and obligations. Find out what you want that name to mean.',guide:'Introduce your name, age (18–24), appearance, chosen Zodiac lineage, background and an expression of its elemental magic. You are the student heir in your own right. Existing relatives may remain at the Academy without holding your heirship; no prefectship, relationship or past achievement is automatically yours.'},
 {id:'thirteenth',number:'III',title:'The Thirteenth',badge:'Special • Celestial mystery',symbol:'⛎',copy:'Your admission examination reveals a resonance the Academy’s instruments were not prepared to find: Ophiuchus. The staff are divided over what it means. Your life at the Academy is still yours to shape.',guide:'Introduce your name, age (18–24), appearance and background, and how much you already know about your Awakening. Your resonance is Ophiuchus; its unusual relationship with the elements must be discovered and trained rather than instantly mastered. Choose how you react to the faculty’s attention.'}
];
const LOCATIONS = [
 {id:'arrival',name:'Arrival at the Academy',region:'Campus · Orientation',text:['The Academy is a prestigious international institution, with ceremonial architecture, modern conveniences and a railway connection to the surrounding world. New students arrive from many backgrounds.'],notable:['Admissions','Orientation','House registration']},
 {id:'study',name:'Study & Training',region:'Campus · Academics',text:['Students study celestial theory, practical magic, ethics, teamwork and the handling of Nocturne incidents. Practice grounds allow students to test what they learn before facing real danger.'],notable:['Classes','Exams','Sparring']},
 {id:'social',name:'Beyond the classroom',region:'Campus · Daily life',text:['Academy life is not all assignments. Clubs, friendships, festivals, competitions and quiet time give classmates opportunities to find their own people.'],notable:['Clubs','Festivals','Friendship']},
 {id:'field',name:'Into the field',region:'Beyond campus · Deployments',text:['Supervised field assignments teach students how to investigate threats, safeguard civilians and work together. Real Nocturne incidents are dangerous, and responsible deployment matters.'],notable:['Investigations','Emergency response','Teamwork']}
];
const ACCORDION = [
 {title:'Who are the Awakened?',body:['Awakened are rare people with celestial affinities, capable of seeing and fighting Nocturnes. A constellation influences how magic manifests, but not a person’s destiny, temperament or worth.']},
 {title:'Why the Zodiac matters',body:['The twelve Zodiac lineages have exceptional historical prestige, not an exclusive claim to power. Other Awakened train and fight alongside the heirs. A family name brings social advantages and expectations; it does not determine a person’s skill.']},
 {title:'How the Houses work',body:['Fire, Earth, Air and Water organize teaching, mentorship and team activities. Each House has a student prefect and faculty mentor. The Houses are not personality categories and are not independent governments.']},
 {title:'Independent practitioners',body:['The Academy is the only internationally sanctioned Awakened training institution. Smaller informal training groups and independent protectors exist, and are not inherently criminal. Their relationship with the Academy varies.']},
 {title:'How to play',body:['Build your character in the way appropriate to the selected opening. Develop relationships organically, attend lessons and activities, explore the setting or pursue field missions. Your character’s actions, speech and feelings are yours to decide.','Use /OOC to communicate directly with the game’s AI, /debug if something goes wrong, and /antiimpersonation if it starts speaking or acting on your behalf.']}
];
const GLOSSARY = [
 {term:'Awakened',def:'A person capable of wielding celestial magic and perceiving Nocturnes.'},
 {term:'Resonance',def:'The expression of an Awakened person’s constellation affinity.'},
 {term:'Zodiac lineage',def:'One of twelve historic families with celebrated celestial affinities; prestige is social, not innate strength.'},
 {term:'House',def:'An elemental teaching and mentorship community within the Academy.'},
 {term:'Prefect',def:'A student entrusted with leadership responsibilities; not a hereditary office.'},
 {term:'Nocturne',def:'A shifting parasitic entity feeding on positive emotion and life energy.'},
 {term:'Domain',def:'An area from which a Nocturne draws energy; its reach can grow.'},
 {term:'Threat classification',def:'An assessment of the danger, reach and persistence of a Nocturne incident.'}
];
const DOMAIN_INTRO = ['Nocturnes settle into domains and feed on positive emotion and life energy. Ordinary people can feel the effects, but ordinarily only Awakened can see the creatures. Their forms are strange, shifting interpretations of familiar things.','Threat classes describe the scale of an incident, not a fixed species. Small manifestations may be dealt with by supervised teams; the largest require coordinated specialist responses.'];
const NOCTURNE_CLASSES = [
 ['Dusk','An individual','Minor manifestation; investigate the source.'],
 ['Twilight','A small room or shop','Local disruption and shortened tempers.'],
 ['Nightfall','Household or workplace','Persistent exhaustion and distress.'],
 ['Moonless','A building','Widening effects and greater risk to civilians.'],
 ['Midnight','A street or neighbourhood','Community-scale disruption; coordinated action.'],
 ['Witching Hour','A district','Specialists and extensive civilian protection.'],
 ['Blackout','A city','A crisis demanding a large coordinated response.'],
 ['Eclipse','A region or beyond','Extraordinary severity; rare and poorly understood.']
].map(([name,domain,text],i)=>({name,domain,text,mark:['I','II','III','IV','V','VI','VII','VIII'][i]}));
