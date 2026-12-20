const BRAND=[
 'Des lunettes françaises, lancées en 1993 par l’opticien Jean Lempereur. Karavan part d’un esprit de liberté et d’audace.',
 'Son design s’inspire de l’architecture, avec des associations de couleurs vives. Le but affiché : célébrer l’individualité par une expression artistique affirmée.',
 'Chaque modèle doit se démarquer, attirer la curiosité et affirmer un style unique : formes audacieuses, couleurs expressives, contrastes marqués.'];
const TECH=['Sourcils (partie supérieure de la monture) en acier inoxydable, en coloris éclatants, en camaïeu ou contrastés.','Tenons coudés pour faciliter l’ajustage.','Touche de couleur sur les embouts, avec gravure «\u00a0KA\u00a0» et laminage.'];
const MODELS=[
 {id:'basalte-08',name:'BASALTE 08',col:'BB',img:'img/basalte-08.jpg',k:'teal',tech:false},
 {id:'basalte-09',name:'BASALTE 09',col:'BB',img:'img/basalte-09.jpg',k:'blue',tech:true},
 {id:'basalte-10',name:'BASALTE 10',col:'BC',img:'img/basalte-10.jpg',k:'cobalt',tech:false},
 {id:'basalte-11',name:'BASALTE 11',col:'BY',img:'img/basalte-11.jpg',k:'navy',tech:true},
 {id:'malachite-03',name:'MALACHITE 03',col:'OB',img:'img/malachite-03.jpg',small:true,k:'orange',tech:false}];
const S20='Karavan, ce sont des lunettes françaises au caractère affirmé : des formes audacieuses, des couleurs expressives, des contrastes marqués. Un style inspiré de l’architecture, pour se démarquer. Laquelle essayons-nous ?';
const S60=['Karavan est née en 1993, lancée par un opticien, Jean Lempereur, avec un esprit de liberté et d’audace.','Le design s’inspire de l’architecture : des associations de couleurs vives, des formes audacieuses, des contrastes marqués. Chaque modèle est pensé pour attirer la curiosité et affirmer un style unique.','Sur les BASALTE 09 et BASALTE 11, les sourcils en acier inoxydable apportent la couleur. Les tenons coudés facilitent l’ajustage, et une touche de couleur marque les embouts, avec la gravure «\u00a0KA\u00a0».','Quelle couleur vous attire ? On essaie ?'];
const FAQ=[
 {q:'«\u00a0C’est une marque connue ?\u00a0»',t:'off',a:'Karavan a été lancée en 1993 par un opticien, Jean Lempereur.'},
 {q:'«\u00a0Ce sont des lunettes françaises ?\u00a0»',t:'off',a:'Karavan se présente comme «\u00a0des lunettes françaises au caractère affirmé\u00a0».'},
 {q:'«\u00a0Ce n’est pas trop voyant ?\u00a0»',t:'arg',a:'Le style est assumé : couleurs expressives, contrastes marqués. C’est voulu, chaque modèle doit se démarquer. Le mieux est de l’essayer pour voir l’effet sur le visage.'},
 {q:'«\u00a0Comment la monture s’ajuste-t-elle ?\u00a0»',t:'off',a:'Sur BASALTE 09 et BASALTE 11, les tenons coudés sont indiqués comme facilitant l’ajustage.'},
 {q:'«\u00a0De quoi est faite la monture ?\u00a0»',t:'tbc',a:'La page officielle ne cite que les sourcils en acier inoxydable (BASALTE 09 et 11). Pour les autres matières, à confirmer auprès de Design Eyewear Group.'},
 {q:'«\u00a0Quel est le prix ?\u00a0»',t:'',a:'Les tarifs ne figurent pas dans cet assistant. À voir avec votre contact Design Eyewear Group.'}];
const QUIZ=[
 ['En quelle année Karavan a-t-elle été lancée ?',['1983','1993','2003','1998'],1],
 ['Qui a lancé la marque ?',['Un architecte parisien','Un créateur de mode','Un opticien, Jean Lempereur'],2],
 ['De quoi le design Karavan s’inspire-t-il ?',['De la nature','De l’architecture','De l’aviation'],1],
 ['En quelle matière sont les sourcils des BASALTE 09 et 11 ?',['Acétate','Titane','Acier inoxydable','Bois'],2],
 ['Quelle gravure figure sur les embouts ?',['«\u00a0KA\u00a0»','«\u00a0KV\u00a0»','«\u00a0DEG\u00a0»'],0]];
