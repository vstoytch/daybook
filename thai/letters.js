/* The Letters tab in thai.html: read Thai step by step, with a lot of repetition. Needs topics.js first (word meanings come from there).
   LESSONS: [id, name, note, letters, words]. One line per letter:
     letter|sound|name word|its sound|its meaning|picture|class (m, h, l)|sound at the end of a word|how to remember it
     letter|sound|spoken as|kind (vowel, mark, number)|how to remember it
   Words: separated by spaces, only letters taught so far. A word that is not in the word list: word|how it sounds|meaning, one per line.
   Every letter must be right NEED times in its lesson, then it comes back after 1, 2, 4, 7, 14, 30 and 60 days. */
window.THAILETTERS=(()=>{
const NEED=5,WNEED=2,RNEED=3,STEP=[1,2,4,7,14,30,60],KEY='thai.letters';
const LESSONS=[
['1','First four letters','Thai is read from left to right, with no spaces between words. Most letters start with a small loop: that is where the pen starts too.',`
ม|m|ม้า|máa|horse|🐴|l|m|Two loops, both on the left: top and bottom.
น|n|หนู|nǔu|mouse|🐭|l|n|Two loops: top left, then bottom right, like a mouse’s tail curling up. m has both on the left.
ก|g|ไก่|gài|chicken|🐔|m|k|No loop at all. A chicken’s head, with a small beak on the left.
า|aa|อา|vowel|A long “aa”, as in “father”. It stands after its consonant.`,`มา มาก นาน
นา|naa|rice field
กา|gaa|crow, or kettle`],
['2','Good, have, sleep','A vowel can stand after, before, above or below its consonant. The consonant is always said first.',`
ด|d|เด็ก|dèk|child|🧒|m|t|A round head with a loop inside, like a child’s face from the side.
บ|b|ใบไม้|bai-máai|leaf|🍃|m|p|An open box with a loop at the top left. B for box.
อ|aw|อ่าง|àang|basin|🛁|m||Two jobs. After a consonant it is the vowel “aw”. At the start of a word it is silent and only carries the vowel.
◌ี|ii|อี|vowel|A long “ee”, as in “see”. A little hat with a stick, above the consonant.`,`ดี มี มีด อีก บอก นอน ออก 
ดีมาก|dii-mâak|very good`],
['3','Go, fish, far','ai is written before the consonant but said after it: ไป is bp + ai.',`
ร|r|เรือ|ruea|boat|⛵|l|n|One loop at the bottom and a wavy sail on top.
ล|l|ลิง|ling|monkey|🐒|l|n|A curl with a loop at the bottom left, like a monkey’s tail.
ย|y|ยักษ์|yák|giant|👹|l|i|A loop at the top left and a dent in the left side.
ป|bp|ปลา|bplaa|fish|🐟|m|p|Like บ, but the right side is tall: a fish jumping out of the box. Between b and p, with no puff of air.
ไ◌|ai|ไอ|vowel|“ai”, as in “Thai”. A tall hook, written before the consonant.`,`ไป ยา ปี ปลา ไกล รีบ ยาก ปาก รอ`],
['4','Eye, look, eat','',`
ต|dt|เต่า|dtào|turtle|🐢|m|t|Like ด, but with a dent in the top. Between d and t, with no puff of air.
ว|w|แหวน|wǎen|ring|💍|l|o|A simple curve with one loop at the bottom.
◌ิ|i|อิ|vowel|A short “i”, as in “sit”. The hat without the stick: ◌ี is long, ◌ิ is short.
◌ู|uu|อู|vowel|A long “oo”, as in “moon”. It hangs below the consonant.`,`ตา ดู กิน ปิด รูป ลูก ตี ยาว ตอบ`],
['5','Two small marks','The marks change the tone, not the letters. For now just notice them: the tones have their own lesson later. ห in front of another consonant is often silent.',`
ท|th|ทหาร|thá-hǎan|soldier|💂|l|t|A loop at the top left, then straight up and down. A t with a puff of air, never the English “th”.
ห|h|หีบ|hìip|chest|🧰|h||Two loops: one at the top left, one at the top right.
◌่|mark 1|ไม้เอก|mark|One small stroke: mark 1, called mái èek.
◌้|mark 2|ไม้โท|mark|Looks like a small 2 with a tail: mark 2, called mái thoo.`,`ไม่ ที่ นี้ บ้าน ได้ ห้า ไก่ ร้อน หา ว่า`],
['6','Mother, cat, work','e and ae are written before the consonant, like ai.',`
ค|kh|ควาย|khwaai|buffalo|🐃|l|k|Very close to ด. Look at the loop: it turns the other way. A k with a puff of air.
ง|ng|งู|nguu|snake|🐍|l|ng|A snake lifting its head. As in “singing”, also at the start of a word.
เ◌|ee|เอ|vowel|A long “eh”. One loop with a stick, before the consonant.
แ◌|ae|แอ|vowel|A long “ae”, as in “bad”. Two of เ side by side.`,`แม่ แมว งาน ทาง แดด เอง คอ ห้อง แก้ว แต่ กางเกง เวลา ราคา`],
['7','Love, two, three','ะ is always short. Put after another vowel it makes that vowel short too: และ is a short “lae”.',`
ส|s|เสือ|sǔea|tiger|🐯|h|t|Like ล, with a tail at the top right: a tiger’s tail.
พ|ph|พาน|phaan|tray|🏆|l|p|A w with the loop turned out to the left. A p with a puff of air, never “f”.
◌ั|a|อะ|vowel|A short “a”, as in “cut”. It sits above, always with a consonant after it.
◌ะ|a (at the end)|อะ|vowel|The same short “a”, at the end of a syllable. Two small loops, one above the other.`,`วัน รัก สอง สาม สี่ สิบ พ่อ พี่ นะ แพง กับ นั่ง`],
['8','Name, rice, hand','',`
ข|kh|ไข่|khài|egg|🥚|h|k|A narrow letter with a loop and a small bend at the top left. Same sound as ค, other class.
ช|ch|ช้าง|cháang|elephant|🐘|l|t|Like ข, with a tail at the top right: an elephant’s raised trunk.
◌ุ|u|อุ|vowel|A short “oo”, as in “put”. ◌ู has a longer foot and is long.
◌ื|uue|อือ|vowel|Say “ee”, then keep the tongue there and smile less. Two sticks on the hat.`,`ชื่อ ขอ ข้าว ชอบ ไข่ คือ มือ ทุก ชา ช้า คืน กุ้ง`],
['9','Do, water, heart','There are two letters for ai. ใ is used in only 20 words, but common ones: ใช่, ให้, ใหม่, ใน, ใกล้, ใจ.',`
จ|j|จาน|jaan|plate|🍽️|m|t|A curve with a loop inside on the left. Like the j in “jar”.
โ◌|oo|โอ|vowel|A long “oh”, as in “go”. A tall flag, before the consonant.
ใ◌|ai (rolled)|ใอ|vowel|The same “ai” as ไ, with a rolled-up top.
◌ำ|am|อำ|vowel|“am”. A small circle above and า after: the circle is the hidden m.`,`ทำ น้ำ ใช่ ให้ ใหม่ จาน โมง จำ โสด ใน จอด จะ ใกล้`],
['10','The vowel you can’t see','Two consonants with no vowel between them: say a short “o”. คน is kh + o + n, “khon”.',`
ผ|ph|ผึ้ง|phûeng|bee|🐝|h||Like พ, but the loop turns in. Same sound, other class.
ถ|th|ถุง|thǔng|bag|🛍️|h|t|ก with a loop at the bottom left. A t with a puff of air.
ฝ|f|ฝา|fǎa|lid|🫙|h||ผ with a tall right side. At last a real f.`,`คน นม ผม ฝน รถ หก ลม ถาม ผัก ถุง ผิด บน`],
['11','Buy, listen, coffee','',`
ซ|s|โซ่|sôo|chain|⛓️|l|t|ช with a dent in its head.
ฟ|f|ฟัน|fan|tooth|🦷|l|p|พ with a tall right side. พ is ph, ฟ is f.
ธ|th|ธง|thong|flag|🚩|l|t|A flag waving over a flat base.
ณ|n|เณร|neen|young monk|🙏|l|n|A wide letter that ends in the loop of น. Another n, best known from คุณ.
ศ|s|ศาลา|sǎa-laa|pavilion|🛖|h|t|ค with a tail at the top right.`,`ซื้อ ไฟ ฟัน ฟัง แฟน ซ้าย คุณ ซอย กาแฟ รถไฟ ศอก`],
['12','Vowels in several pieces','These vowels are written around the consonant. See the pieces as one picture. When a consonant follows, ◌ัว is written with only the ว: สวย, ช่วย.',`
เ◌า|ao|เอา|vowel|A short “ao”, as in “now”. เ before, า after, but no “e” in it.
เ◌ีย|ia|เอีย|vowel|“ia”, as in “Maria”. เ before, ◌ี above, ย after.
เ◌ือ|uea|เอือ|vowel|◌ื sliding into “a”. เ before, ◌ื above, อ after.
◌ัว|ua|อัว|vowel|“ua”, as in “tour”. ◌ั above and ว after.`,`เขา เรา เก่า เข้า เสีย เรียน เพื่อน เดือน เรือ เมือง ตัว หัว กลัว สวย ช่วย`],
['13','Seven, walk, arrive','',`
◌ึ|ue|อึ|vowel|The short ◌ื. A small circle on the hat.
◌็|short|ไม้ไต่คู้|mark|Makes the vowel short: เป็น, เจ็ด. Looks like a tiny ก with a curl.
เ◌ิ|oe (inside)|เออ|vowel|“er”, as in British “her”, when a consonant follows: เดิน.
เ◌อ|oe (at the end)|เออ|vowel|The same “er” at the end of a word: เจอ.
เ◌าะ|aw (short)|เอาะ|vowel|A short “o”, as in “hot”. Three pieces: เ, า and ะ.`,`เป็น เย็น เจ็ด เล็ก ถึง หนึ่ง เดิน เปิด เจอ เธอ เกาะ เพราะ`],
['14','The last small signs','',`
◌์|silent|การันต์|mark|The letter under it is not said. You see it on foreign words: เบียร์ is “bia”.
ๆ|say it twice|ไม้ยมก|mark|Say the word before it twice: ช้าๆ is cháa-cháa.
◌๊|mark 3|ไม้ตรี|mark|Looks like a small 7: mark 3, called mái dtrii. Always a high tone.
◌๋|mark 4|ไม้จัตวา|mark|A small plus: mark 4, called mái jàt-dtà-waa. Always a rising tone.`,`เบียร์ ช้าๆ โต๊ะ ตั๋ว รถเมล์ เดี๋ยว แอร์ กระเป๋า`],
['15','Big, language, I','From here on the letters are rarer, but these five are in words you know.',`
ภ|ph|สำเภา|sǎm-phao|sailing ship|⛵|l|p|Like ถ, but the loop at the bottom turns out to the left.
ษ|s|ฤๅษี|rue-sǐi|hermit|🧙|h|t|บ with a small knot on the right side.
ญ|y|หญิง|yǐng|woman|👩|l|n|A wide letter with a separate curl below.
ฉ|ch|ฉิ่ง|chìng|small cymbals|🔔|h||A loop inside on the left, and the loop of น at the bottom right.
ฐ|th|ฐาน|thǎan|base, pedestal|🏛️|h|t|A wavy top like ธ, with a curl below.`,`ภาษา ฉัน ใหญ่ ผู้หญิง ภูเขา ภาษาไทย กระดาษ
รัฐบาล|rát-thà-baan|government`],
['16','Rare letters, part one','You only need to recognise these. Each one shares its sound with a letter you know.',`
ฮ|h|นกฮูก|nók-hûuk|owl|🦉|l||อ with a curl on its head: the owl’s tuft.
ฆ|kh|ระฆัง|rá-khang|bell|🛎️|l|k|A dented head like ซ and a loop at the bottom like ม.
ฬ|l|จุฬา|jù-laa|kite|🪁|l|n|Like ห or พ with a curly tail flying at the top right.
ฎ|d|ชฎา|chá-daa|dancer’s crown|👑|m|t|Like ภ, with a curl under the foot.
ฏ|dt|ปฏัก|bpà-dtàk|goad, a pointed stick|🥢|m|t|Like ฎ, but the curl below has an extra dent.`,`กีฬา นาฬิกา เมฆ ฮัลโหล กรกฎาคม`],
['17','Rare letters, part two','That is every consonant in use. Two more, ฃ and ฅ, are in the alphabet but nobody writes them any more.',`
ฑ|th|มณโฑ|mon-thoo|Montho, a queen in a tale|👸|l|t|ท with a dent in its head.
ฒ|th|ผู้เฒ่า|phûu-thâo|old man|👴|l|t|A dented head like ต and the loop of ม at the bottom.
ฌ|ch|เฌอ|choe|tree|🌳|l||A wide letter: ถ and ม in one.
ฤ|rue or ri|รึ|vowel|A letter with its vowel built in. Like ถ with a long leg. อังกฤษ is ang-grìt.`,`อังกฤษ พฤษภาคม
ผู้เฒ่า|phûu-thâo|old man`],
['18','Thai numbers 0 to 4','You see these on temples, banknotes and sometimes on price signs. At some places the price for foreigners is in normal numbers and the Thai price in these.',`
๐|0|ศูนย์|number|A circle, the easy one.
๑|1|หนึ่ง|number|A curl, like a snail.
๒|2|สอง|number|A tall stroke at the left and a dent.
๓|3|สาม|number|Like a round m.
๔|4|สี่|number|Open, with a loop inside and a tail up to the right.`,`
๑๐|sìp|10
๒๐|yîi-sìp|20
๓๐|sǎam-sìp|30
๔๐|sìi-sìp|40
๑๐๐|nùeng-ráwy|100`],
['19','Thai numbers 5 to 9','',`
๕|5|ห้า|number|Like ๔ with an extra loop on top.
๖|6|หก|number|A round belly with a tail up to the left.
๗|7|เจ็ด|number|Like ๓ with a high right side.
๘|8|แปด|number|Two humps lying down, with a tail up to the right.
๙|9|เก้า|number|A loop, a dent and a long tail up to the right.`,`
๕๐|hâa-sìp|50
๖๐|hòk-sìp|60
๗๕|jèt-sìp-hâa|75
๘๐|bpàet-sìp|80
๙๙|gâao-sìp-gâao|99`]];
/* letters that are easy to mix up */
const TWINS=['กถภฤ','ดตคศ','บปษ','ผพฝฟ','ขชซฆ','มนณญ','อฮ','สลศ','ฎฏ','ฑทห','ฒฌ','๔๕','๓๗',['◌ิ','◌ี','◌ึ','◌ื'],['◌ุ','◌ู'],['ไ◌','ใ◌','โ◌'],['เ◌','แ◌'],['◌่','◌้','◌๊','◌๋'],['◌ั','◌็','◌์']].map(x=>[...x]);
const CLASS={m:'middle',h:'high',l:'low'},ORDER=[...'กขคฆงจฉชซฌญฎฏฐฑฒณดตถทธนบปผฝพฟภมยรลวศษสหฬอฮ'];
const dict=new Map(THAITOPICS.dict.map(d=>[d.th,d])),missing=[];
const items=[],by=new Map();
const lessons=LESSONS.map(([id,name,note,src,ws])=>{
  const L={id,name,note,letters:[],words:[]};
  for(const l of src.trim().split('\n')){const p=l.split('|'),c=p[0];
    const x=p.length>6?{c,sound:p[1],th:p[2],say:p[3],en:p[4],pic:p[5],cls:p[6],end:p[7],tip:p[8],kind:'consonant',speak:c+'อ '+p[2]}:{c,sound:p[1],speak:p[2],kind:p[3],tip:p[4]};
    if(c==='อ')x.speak='ออ อ่าง';
    x.lesson=id;L.letters.push(x);items.push(x);by.set(c,x)}
  for(const l of ws.trim().split('\n')){
    /* a line may hold plain words, and at its end one word with its own sound and meaning */
    const i=l.indexOf('|'),head=(i<0?l:l.slice(0,i)).split(' '),own=i<0?null:[head.pop(),...l.slice(i+1).split('|')];
    for(const w of head)if(w){const d=dict.get(w);d?L.words.push({th:w,say:d.say,en:d.en}):missing.push(w)}
    if(own)L.words.push({th:own[0],say:own[1],en:own[2]})}
  return L});
const at=id=>lessons.findIndex(l=>l.id===id);

/* progress, on this device: letter -> [step, day due, times right, times wrong]; d: lesson -> times finished */
const day=()=>{const d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
let P={c:{},d:{}};
const load=()=>{try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.c&&s.d)P=s}catch(e){}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}};
const seen=x=>!!P.c[x.c],strong=x=>seen(x)&&P.c[x.c][0]>=4;
const due=()=>items.filter(x=>seen(x)&&P.c[x.c][1]<=day());
const count=(x,ok)=>{const s=P.c[x.c];if(s){s[ok?2:3]++;save()}};
/* the end of a round for one letter: clean means no mistake in it. Practising early never moves a letter further away */
function mark(x,clean,right,wrong){const t=day(),s=P.c[x.c];
  if(!s)P.c[x.c]=[clean?1:0,t+1,right,wrong];
  else if(!clean){s[0]=Math.max(0,s[0]-2);s[1]=t+1}
  else if(s[1]<=t){s[0]=Math.min(s[0]+1,STEP.length);s[1]=t+STEP[s[0]-1]}
  save()}

/* the tone of a one-syllable word, from its spelling. Used to explain the answer; test: tone(word,say).tone must match the sound given */
const LEAD=/^[เแโไใ]/,CONS=/[ก-ฮ]/,NAMES={mid:'middle',low:'low',fall:'falling',high:'high',rise:'rising'};
const heard=say=>{const s=say.normalize('NFD');return/\u0300/.test(s)?'low':/\u0302/.test(s)?'fall':/\u0301/.test(s)?'high':/\u030c/.test(s)?'rise':'mid'};
function tone(th,say){
  const r=th.replace(LEAD,''),a=r[0],b=r.replace(/[^ก-ฮ]/g,'')[1],lead=a==='ห'&&/[งญนมยรลว]/.test(r[1]||'')&&r.length>2,x=by.get(a);
  const cls=x.cls,m=(th.match(/[่้๊๋]/)||[''])[0],lat=say.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const stop=/[ktp]$/.test(lat),short=/[ะัิึุ็]/.test(th)||!/[าีืูเแโอำไใว]/.test(th.slice(th.indexOf(a)===0?1:0)),dead=stop||/ะ$/.test(th)||(/[^aeiou][aeiou]$/.test(lat)&&/[ิึุ]$/.test(th));
  let t,why;const C=`${a} is ${cls==='m'?'middle':cls==='h'?'high':'low'} class`+(lead?`, and it is silent here: it only makes the word high class`:'');
  if(m==='๊'){t='high';why='Mark 3 is always a high tone.'}
  else if(m==='๋'){t='rise';why='Mark 4 is always a rising tone.'}
  else if(m==='่'){t=cls==='l'?'fall':'low';why=`${C}. With mark 1 that gives a ${NAMES[t]} tone.`}
  else if(m==='้'){t=cls==='l'?'high':'fall';why=`${C}. With mark 2 that gives a ${NAMES[t]} tone.`}
  else if(dead){t=cls!=='l'?'low':short?'high':'fall';why=`${C}. No mark, and the word stops short${stop?` (it ends in ${lat.slice(-1)})`:''}: ${cls==='l'?`with a ${short?'short':'long'} vowel that is a ${NAMES[t]} tone.`:'a low tone.'}`}
  else{t=cls==='h'?'rise':'mid';why=`${C}. No mark, and you can hold the end: a ${NAMES[t]} tone.`}
  return{tone:t,why}}
const toneWords=lessons.slice(0,14).flatMap(l=>l.words).filter(w=>!/-/.test(w.say)&&!/ๆ|์/.test(w.th)&&tone(w.th,w.say).tone===heard(w.say)); /* leaves out the few irregular ones, such as เขา */

/* the page */
let $,say,voice,esc,box,timer=0,run=0;
const mixed=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const kindName=x=>x.kind==='consonant'?`Consonant, ${CLASS[x.cls]} class`:x.kind==='vowel'?'Vowel':x.kind==='number'?'Number':'Sign';
const btn=(id,t,go)=>`<button class="btn${go?' go':''}" id="${id}">${t}</button>`;
const link=(h,t,go)=>`<a class="btn${go?' go':''}" style="display:inline-flex;align-items:center;text-decoration:none" href="${h}">${t}</a>`;
const bars=x=>{const s=seen(x)?Math.max(1,Math.min(5,P.c[x.c][0])):0;return`<i class="ltb" aria-hidden="true">${[1,2,3,4,5].map(n=>`<i${n<=s?' class="f"':''}></i>`).join('')}</i>`};
function info(x){
  return`<p class="ltbig" lang="th">${x.c}</p><p class="q">${esc(x.sound)}</p>${x.kind==='consonant'?`<p>${x.pic} <b lang="th">${x.c} ${esc(x.th)}</b> ${esc(x.sound==='aw'?'aw':x.sound+'aw')} ${esc(x.say)}, ${esc(x.en)}</p>`:''}
  <p style="max-width:44ch">${esc(x.tip)}</p><p class="small">${kindName(x)}${x.kind==='consonant'?x.end?x.end!==x.sound?`. At the end of a word it sounds like ${x.end}`:'':'. Never the end sound of a word':''}</p><p class="small">On modern signs: <span class="ltmod" lang="th">${x.c}</span></p>`}
function draw(el){
  load();clearTimeout(timer);run++;
  const d=due().length,got=items.filter(seen).length,nx=lessons.find(l=>l.letters.some(x=>!seen(x))),right=Object.values(P.c).reduce((n,s)=>n+s[2],0),tw=twinSets().length;
  const more=[['#letters-build','Build words','How letters become a word, with a word builder'],got>1&&['#exercise-letters-mix','Drill my letters','30 quick questions, weakest letters first'],tw&&['#exercise-letters-twins','Look-alikes','Only letters that are easy to mix up'],got>8&&['#exercise-letters-words','Read words','20 words with the letters you know']].filter(Boolean);
  el.innerHTML=`<h1 tabindex="-1">Thai letters</h1><p class="sub">Four or five letters at a time. In a lesson you meet each one at least ${NEED} times: read it, hear it, pick it, write it. After that it comes back over days and weeks. One lesson takes 5 to 10 minutes. Do a new one only when the last one feels easy.</p>
  <div class="acts">${d?link('#exercise-letters-review',`Review ${d} letter${d===1?'':'s'}`,1):''}${nx?link('#exercise-letters-'+nx.id,`${got?'Next lesson':'Start'}: ${esc(nx.name)}`,!d):''}</div>
  <div class="meter" aria-hidden="true"><i style="width:${100*got/items.length}%"></i></div><p class="small">${got} of ${items.length} letters and signs learned, ${items.filter(strong).length} of them strong. ${right} right answers so far. Saved on this device.</p>
  ${more.length?`<section class="sec"><h2>${got>1?'Repeat as often as you like':'From letters to words'}</h2><div class="grid">${more.map(([h,t,s])=>`<a class="tp lttp" href="${h}"><b>${t}</b><span>${s}</span></a>`).join('')}</div></section>`:''}
  <section class="sec"><h2>Lessons</h2><ul class="goals">${lessons.map(l=>{const n=l.letters.filter(seen).length,t=l.letters.length,row=`<li><a href="#exercise-letters-${l.id}"${n===t?' class="done"':''}><b>${l.id}. ${esc(l.name)}</b><span class="n">${n===t?`Done ${P.d[l.id]||1}×`:`${n} of ${t}`}</span><span class="ltset" lang="th">${l.letters.map(x=>x.c).join('  ')}</span></a></li>`;
    return row+(l.id==='14'?`<li><a href="#letters-tones"${P.d.tones?' class="done"':''}><b>How to read the tone</b><span class="n">${P.d.tones?`Done ${P.d.tones}×`:''}</span><span>The rules in one table, then an exercise</span></a></li>`:'')}).join('')}</ul></section>
  <section class="sec"><h2>All letters</h2><p class="small">Tap one to hear it and see how to remember it. The bars show how well you know it.</p>${[['Consonants',ORDER.map(c=>by.get(c))],['Vowels',items.filter(x=>x.kind==='vowel')],['Signs',items.filter(x=>x.kind==='mark')],['Numbers',items.filter(x=>x.kind==='number')]].map(([n,a])=>`<h3 style="margin-top:24px">${n}</h3><div class="ltg">${a.map(x=>`<button type="button" data-l="${x.c}" aria-expanded="false" aria-label="${esc(x.c+' '+x.sound)}"><b lang="th">${x.c}</b><span>${esc(x.sound.replace(/ \(.*/,''))}</span>${bars(x)}</button>`).join('')}</div>`).join('')}</section>`;
  el.onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;const x=by.get(b.dataset.l),old=el.querySelector('.ltinfo'),was=b.getAttribute('aria-expanded')==='true';
    if(old)old.remove();for(const o of el.querySelectorAll('[data-l][aria-expanded=true]'))o.setAttribute('aria-expanded','false');if(was)return;
    b.setAttribute('aria-expanded','true');const p=document.createElement('div');p.className='fc ltinfo';p.innerHTML=info(x);
    /* below the whole row, so the grid keeps its shape */
    let n=b;while(n.nextElementSibling&&n.nextElementSibling.offsetTop===b.offsetTop)n=n.nextElementSibling;n.after(p);p.scrollIntoView({block:'nearest'});say(x.speak,.7)};
}
function drawTones(el){
  load();clearTimeout(timer);run++;
  const cell=(t,w)=>`<td><b>${t}</b><span lang="th">${w}</span> ${esc(dict.get(w).say)}</td>`,cl=k=>ORDER.filter(c=>by.get(c).cls===k).join(' ');
  el.innerHTML=`<a class="back" href="#letters">All letters</a><h1 tabindex="-1">How to read the tone</h1><p class="sub">The spelling tells you the tone. Ask two questions: which class is the first consonant, and is there a mark?</p>
  <section class="sec"><h2>1. The class</h2><p class="sub">Learn the middle and high ones. Everything else is low.</p><p class="note"><b>Middle</b><br><span class="ltset" lang="th">${cl('m')}</span></p><p class="note"><b>High</b><br><span class="ltset" lang="th">${cl('h')}</span></p><p class="note"><b>Low</b><br><span class="ltset" lang="th">${cl('l')}</span></p></section>
  <section class="sec"><h2>2. The mark</h2><div class="ltt"><table><thead><tr><th></th><th>Middle</th><th>High</th><th>Low</th></tr></thead><tbody>
  <tr><th>No mark</th>${cell('middle','ตา')}${cell('rising','ขอ')}${cell('middle','มา')}</tr>
  <tr><th>No mark, stops short</th>${cell('low','ปาก')}${cell('low','ผัก')}${(cell('falling if long','มาก')+cell('high if short','รัก')).replace('</td><td>','')}</tr>
  <tr><th>Mark 1 <span lang="th">◌่</span></th>${cell('low','ไก่')}${cell('low','ไข่')}${cell('falling','ไม่')}</tr>
  <tr><th>Mark 2 <span lang="th">◌้</span></th>${cell('falling','บ้าน')}${cell('falling','ห้า')}${cell('high','ช้า')}</tr></tbody></table></div>
  <p class="sub">“Stops short” means the word ends in k, t, p or a short vowel, so you can’t hold the last sound.</p><p class="note">Mark 3 <span lang="th">◌๊</span> is always high and mark 4 <span lang="th">◌๋</span> always rising. A silent ห in front (<span lang="th">หมา</span>, mǎa) makes a low letter behave like a high one.</p></section>
  <p class="sub">Nobody learns this table by heart in a day. Do the exercise often: after each answer it tells you why.</p><div class="acts">${link('#exercise-letters-tones','Start the exercise',1)}</div>`;
}
const twinSets=()=>TWINS.map(s=>s.map(c=>by.get(c)).filter(x=>x&&seen(x))).filter(s=>s.length>1);

/* a round: letters and words, each with a number of right answers still needed */
const HASH=()=>location.hash;
function start(id,el){
  load();box=el;clearTimeout(timer);const me=++run,back='#letters',here=HASH(),L=lessons.find(l=>l.id===id);
  const alive=()=>me===run&&HASH()===here;
  if(id==='tones')return toneRound(alive);if(id==='build')return buildRound(alive);
  const node=(x,need,intro,word)=>({x,need,first:need,right:0,wrong:0,intro,word,last:-9});
  let wait=[],live=[],turn=0,onlyTwins=false,title='';
  const known=items.filter(seen);
  if(L){title=`Lesson ${L.id}`;const old=mixed(known.filter(x=>x.lesson!==id)).sort((a,b)=>P.c[a.c][0]-P.c[b.c][0]).slice(0,3);
    wait=[...L.letters.map(x=>node(x,NEED,!seen(x))),...old.map(x=>node(x,1)),...L.words.slice(0,99).map(w=>node(w,WNEED,false,true))]}
  else if(id==='review'){title='Review';wait=mixed(due()).slice(0,14).map(x=>node(x,RNEED));const top=Math.max(0,...known.map(x=>at(x.lesson)));wait.push(...mixed(lessons.slice(0,top+1).filter(l=>l.letters.every(seen)).flatMap(l=>l.words)).slice(0,6).map(w=>node(w,1,false,true)))}
  else if(id==='mix'){title='Drill';wait=mixed(known).sort((a,b)=>{const f=x=>P.c[x.c][0]-Math.min(3,P.c[x.c][3]/4);return f(a)-f(b)}).slice(0,15).map(x=>node(x,2))}
  else if(id==='twins'){title='Look-alikes';onlyTwins=true;wait=mixed(twinSets()).slice(0,6).flatMap(s=>s.map(x=>node(x,2)))}
  else if(id==='words'){title='Read words';wait=mixed(lessons.filter(l=>l.letters.every(seen)).flatMap(l=>l.words)).slice(0,20).map(w=>node(w,1,false,true))}
  /* the same letter can be in two look-alike sets */
  wait=[...new Map(wait.map(n=>[n.word?'w'+n.x.th:n.x.c,n])).values()];
  if(!wait.length){location.replace(back);return}
  const all=[...wait];let cur=null,firstTry=0,asked=0;
  const pool=()=>{const top=L?at(id):Math.max(0,...known.map(x=>at(x.lesson)));return items.filter(x=>seen(x)||at(x.lesson)<=top)};
  const head=t=>{const done=all.reduce((n,a)=>n+a.right,0),rest=all.reduce((n,a)=>n+a.need,0);
    return`<div class="pbar"><span class="small">${title}${t?' · '+t:''}</span><a class="btn" style="display:inline-flex;align-items:center;text-decoration:none" href="${back}">Stop</a></div><div class="meter" style="margin:12px 0 0" role="progressbar" aria-label="Progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(100*done/(done+rest))}"><i style="width:${100*done/(done+rest)}%"></i></div>`};
  const next=()=>{if(!alive())return;clearTimeout(timer);
    /* few things at once: a new one joins when the ones in play have been right once or twice */
    const open=live.filter(n=>n.need>0),busy=open.filter(n=>n.right<2&&n.first>2).length;
    if(wait.length&&(open.length<2||(open.length<6&&!busy))){const n=wait.shift();live.push(n);cur=n;if(n.intro)return intro(n);return ask(n)}
    if(!open.length)return end();
    const c=open.filter(n=>n!==cur),a=(c.length?c:open).sort((p,q)=>p.last-q.last);cur=a[Math.floor(Math.random()*Math.min(2,a.length))];ask(cur)};
  const intro=n=>{const tip=L&&L.note&&n.x===L.letters[0]?`<p class="note" style="margin-top:14px">${esc(L.note)}</p>`:'';box.innerHTML=head('new')+tip+`<div class="fc">${info(n.x)}<div class="acts" style="margin:0;justify-content:center">${btn('hear','Listen')}</div></div><p class="small" style="margin-top:12px">Say it out loud three times, then go on.</p><div class="two one">${btn('nx','Next',1)}</div>`;
    $('hear').onclick=()=>say(n.x.speak,.6);say(n.x.speak,.6);$('nx').onclick=()=>{n.last=turn++;ask(n,'sound')};$('nx').focus({preventScroll:true});scrollTo(0,0)};
  const result=(n,ok,slow)=>{asked++;n.last=turn++;
    if(ok){n.right++;n.need--;if(!n.wrong)firstTry++}else{n.wrong++;if(n.need<n.first+1)n.need++}
    if(!n.word){count(n.x,ok);if(ok&&!n.need)mark(n.x,!n.wrong||(n.first>=NEED&&n.wrong<2),n.right,n.wrong)}
    if(ok&&!slow)timer=setTimeout(next,1000)};
  /* choices: one right, three wrong ones. Look-alikes first, never two that are both right */
  const others=(x,same)=>{const tw=TWINS.filter(s=>s.includes(x.c)).flat().map(c=>by.get(c)),p=pool().filter(y=>y.kind===x.kind),far=pool(),o=[],us=new Set([same(x)]);
    for(const y of[...mixed(tw.filter(y=>y&&(seen(y)||p.includes(y)))),...(onlyTwins?mixed(tw):[]),...mixed(p),...mixed(far)]){if(o.length===3)break;if(y.c!==x.c&&!us.has(same(y))){us.add(same(y));o.push(y)}}return o};
  const choose=(n,q,opts,good,show,after)=>{
    box.innerHTML=head()+`<div class="fc" style="min-height:210px">${q}</div><div class="opts ltopts">${opts.map((o,k)=>`<button data-k="${k}">${show(o)}</button>`).join('')}</div><div id="after" aria-live="polite"></div>`;
    const B=[...box.querySelectorAll('.ltopts button')];
    B.forEach(b=>b.onclick=()=>{const o=opts[b.dataset.k],ok=o===good;B.forEach((z,k)=>{z.disabled=true;if(opts[k]===good)z.className='r'});if(!ok)b.className='w';
      after(ok,o);result(n,ok)});
    scrollTo(0,0)};
  const tell=(n,ok,o)=>{const x=n.x;say(n.word?x.th:x.speak,.7);
    if(ok){$('after').innerHTML='<p class="good" style="margin:14px 0 0">Correct</p>';return}
    const mine=!n.word&&o&&o.c&&o.c!==x.c?`<p class="small" style="margin-top:8px"><b lang="th">${o.c}</b> is ${esc(o.sound)}. ${esc(o.tip)}</p>`:'';
    $('after').innerHTML=`<div class="note"><b lang="th" style="font-size:26px">${n.word?x.th:x.c}</b> ${esc(n.word?x.say+', '+x.en:'is '+x.sound+'. '+x.tip)}${mine}</div><div class="two one">${btn('nx','Got it',1)}</div>`;$('nx').onclick=next;$('nx').focus({preventScroll:true});$('nx').scrollIntoView({block:'nearest'})};
  const listen=()=>`<div class="acts" style="margin:0;justify-content:center">${btn('hear','Listen',1)}${btn('slow','Slowly')}</div>`;
  const wire=t=>{$('hear').onclick=()=>say(t,.7);$('slow').onclick=()=>say(t,.45);say(t,.7)};
  function ask(n,force){if(!alive())return;const x=n.x;if(n.word)return askWord(n);
    const k=force||(onlyTwins?['pick','sound']:n.first>=NEED?['sound','pick','trace','hear','sound','pick']:n.first>=RNEED?['sound','trace','hear','pick']:mixed(['sound','pick','hear']))[(n.right+n.wrong)%(onlyTwins?2:n.first>=NEED?6:n.first>=RNEED?4:3)];
    if(k==='trace')return trace(n);
    const mk=x.kind==='mark';
    if(k==='sound'){const o=mixed([x,...others(x,y=>y.sound.replace(/ \(.*/,''))]);
      return choose(n,`<p class="small">${mk?'What is this sign?':x.kind==='number'?'Which number is this?':'Which sound is this?'}</p><p class="ltbig" lang="th">${x.c}</p>`,o,x,y=>`<b>${esc(y.sound.replace(/ \(.*/,''))}</b>`,(ok,o)=>tell(n,ok,o))}
    const heardIt=k==='hear'&&voice()&&!mk,o=mixed([x,...others(x,y=>y.sound.replace(/ \(.*/,''))]);
    choose(n,heardIt?`<p class="small">Listen. Which one is it?</p>${listen()}`:`<p class="small">Which one is it?</p><p class="q">${esc(x.sound)}</p>${x.kind==='consonant'?`<p>${x.pic} ${esc(x.say)}, ${esc(x.en)}</p>`:''}`,o,x,y=>`<b class="ltl" lang="th">${y.c}</b>`,(ok,o)=>tell(n,ok,o));
    if(heardIt)wire(x.speak)}
  const readable=()=>{const top=L?at(id):Math.max(0,...known.map(x=>at(x.lesson)));return[...new Map(lessons.slice(0,top+1).flatMap(l=>l.words).map(w=>[w.th,w])).values()]};
  function askWord(n){const w=n.x,num=/[๐-๙]/.test(w.th),t=n.right+n.wrong,ks=num?['read','means']:[...w.th].length<=7?['read','build','means','hear']:['read','means','hear'],k=n.first>1&&t===0?'read':ks[(n.first>1?t:Math.floor(Math.random()*ks.length))%ks.length];
    if(k==='build')return build(n);
    const f=k==='read'?y=>y.say:y=>y.en,us=new Set([f(w)]),o=[],R=mixed(readable().filter(y=>/[๐-๙]/.test(y.th)===num));
    /* prefer words that start with the same letter, so that guessing from one letter does not work */
    for(const y of[...R.filter(y=>y.th[0]===w.th[0]),...R]){if(o.length===3)break;if(y.th!==w.th&&!us.has(f(y))){us.add(f(y));o.push(y)}}
    const opts=mixed([w,...o]);
    if(k==='hear'&&voice()){choose(n,`<p class="small">Listen. Which word is it?</p>${listen()}`,opts,w,y=>`<b class="ltl" lang="th">${esc(y.th)}</b>`,(ok,o)=>tell(n,ok,o));return wire(w.th)}
    choose(n,`<p class="small">${k==='read'?'Read it out loud. How does it sound?':'What does it mean?'}</p><p class="ltbig" lang="th" style="font-size:clamp(48px,15vw,84px)">${esc(w.th)}</p>`,opts,w,y=>`<b>${esc(f(y))}</b>`,(ok,o)=>tell(n,ok,o))}
  /* put a word together from its letters. The order of signs on one consonant does not matter */
  const norm=s=>s.replace(/ำ([่้๊๋])/g,'$1ำ').replace(/[ัิ-ฺ็-๎]+/g,m=>[...m].sort().join(''));
  function build(n){const w=n.x,T=mixed([...w.th].map((c,i)=>({c,i}))),put=[];let tries=0;
    const lab=c=>/[ัิ-ฺ็-๎ำ]/.test(c)?'◌'+c:c;
    const paint=()=>{$('mine').textContent=put.map(t=>t.c).join('')||' ';box.querySelectorAll('.lttiles button').forEach((b,k)=>{b.disabled=put.includes(T[k])});$('undo').disabled=!put.length};
    box.innerHTML=head()+`<div class="fc" style="min-height:210px"><p class="small">Write the word: tap the letters in order</p><p class="q">${esc(w.say)}</p><p>${esc(w.en)}</p><p class="ltbig" id="mine" lang="th" style="font-size:52px;min-height:1.7em"></p></div><div class="lttiles">${T.map((t,k)=>`<button type="button" data-k="${k}" lang="th">${lab(t.c)}</button>`).join('')}</div><div id="after" aria-live="polite"></div><div class="two one" id="u">${btn('undo','Take back')}</div>`;
    paint();say(w.th,.7);scrollTo(0,0);$('undo').onclick=()=>{put.pop();paint()};
    box.querySelector('.lttiles').onclick=e=>{const b=e.target.closest('[data-k]');if(!b||b.disabled)return;put.push(T[b.dataset.k]);paint();if(put.length<T.length)return;
      const ok=norm(put.map(t=>t.c).join(''))===norm(w.th);
      if(!ok&&!tries++){$('after').innerHTML='<p class="small" style="margin-top:12px">Not in this order. Look for a vowel that stands in front, and try once more.</p>';put.length=0;paint();return}
      $('u').remove();tell(n,ok,null);result(n,ok)}}
  /* write a letter over a pale one */
  function trace(n){const x=n.x,Z=280;let ink=false,on=false;
    box.innerHTML=head('writing')+`<div class="fc"><p class="small">Write it with your finger. Start at the small loop, if there is one.</p><canvas id="cv" width="${Z*2}" height="${Z*2}" aria-label="Writing area for ${esc(x.sound)}"></canvas><p class="small" id="ts" aria-live="polite">${esc(x.sound)}${x.kind==='consonant'?` · ${x.pic} ${esc(x.say)}`:''}</p></div><div class="two">${btn('clr','Clear')}${btn('ok','Done',1)}</div><button class="lnk" id="skip">Skip writing</button>`;
    const cv=$('cv'),g=cv.getContext('2d',{willReadFrequently:true}),css=getComputedStyle(cv),gh=document.createElement('canvas'),ov=document.createElement('canvas');gh.width=gh.height=ov.width=ov.height=Z*2;const G=gh.getContext('2d',{willReadFrequently:true}),O=ov.getContext('2d',{willReadFrequently:true});
    const paint=()=>{g.clearRect(0,0,Z*2,Z*2);g.globalAlpha=.22;g.drawImage(gh,0,0);g.globalAlpha=1;g.drawImage(ov,0,0)};
    const ghost=()=>{G.clearRect(0,0,Z*2,Z*2);G.fillStyle=css.color;G.textBaseline='alphabetic';let s=360;const f=()=>{G.font=`600 ${s}px "Noto Sans Thai Looped","Thonburi","Leelawadee UI",sans-serif`};f();
      let m=G.measureText(x.c);const wd=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,ht=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;s*=Math.min(1.25,Z*1.6/wd,Z*1.6/ht);f();m=G.measureText(x.c);
      G.fillText(x.c,Z-(m.actualBoundingBoxRight-m.actualBoundingBoxLeft)/2,Z+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);paint()};
    ghost();if(document.fonts&&document.fonts.load)document.fonts.load('600 40px "Noto Sans Thai Looped"',x.c).then(()=>{if(alive()&&cv.isConnected)ghost()}).catch(()=>{});
    O.strokeStyle=css.borderTopColor;O.lineWidth=34;O.lineCap=O.lineJoin='round';
    const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*Z*2/r.width,(e.clientY-r.top)*Z*2/r.height]};
    cv.onpointerdown=e=>{e.preventDefault();on=ink=true;try{cv.setPointerCapture(e.pointerId)}catch(_){}O.beginPath();O.moveTo(...pt(e));O.lineTo(...pt(e));O.stroke();paint()};
    cv.onpointermove=e=>{if(!on)return;for(const v of(e.getCoalescedEvents&&e.getCoalescedEvents().length?e.getCoalescedEvents():[e]))O.lineTo(...pt(v));O.stroke();paint()};cv.onpointerup=cv.onpointercancel=()=>{on=false};
    $('clr').onclick=()=>{ink=false;O.clearRect(0,0,Z*2,Z*2);paint()};
    const pass=()=>{result(n,true,true);next()};$('skip').onclick=pass;
    $('ok').onclick=()=>{let a=0,b=0;if(ink){const p=G.getImageData(0,0,Z*2,Z*2).data,q=O.getImageData(0,0,Z*2,Z*2).data;for(let i=3;i<p.length;i+=64)if(p[i]>99){a++;if(q[i]>99)b++}}
      if(!ink||b<a*.55){$('ts').textContent=ink?'Follow the whole pale letter, then tap Done.':'Write over the pale letter first.';return}
      $('ok').disabled=true;$('ts').innerHTML='<span class="good">Good</span>';say(x.speak,.7);result(n,true)};
    say(x.speak,.7);scrollTo(0,0)}
  function end(){const hard=all.filter(n=>n.wrong).sort((a,b)=>b.wrong-a.wrong),nx=L&&lessons[at(id)+1];if(L){P.d[id]=(P.d[id]||0)+1;save()}
    box.innerHTML=`<h1 tabindex="-1">Well done</h1><p class="sub">${asked} answers${hard.length?`. These were harder:`:', and not one mistake.'}</p>${hard.length?`<div class="ltg">${hard.map(n=>`<button type="button" data-s="${esc(n.word?n.x.th:n.x.speak)}"${n.word?' class="ltw"':''}><b lang="th">${n.word?n.x.th:n.x.c}</b><span>${esc(n.word?n.x.say:n.x.sound)}</span></button>`).join('')}</div>`:''}
    <p class="sub">${L?hard.length>2?'Do this lesson once more, now or tomorrow, before the next one.':'These letters come back tomorrow for a short review.':'Come back tomorrow for the next review.'}</p><div class="acts">${btn('again',L?'Repeat this lesson':'Once more',!L||hard.length>2)}${nx&&hard.length<=2?link('#exercise-letters-'+nx.id,'Next: '+esc(nx.name),1):''}<a class="back" href="${back}">Back to the letters</a></div>`;
    $('again').onclick=()=>start(id==='review'?'mix':id,box);box.onclick=e=>{const b=e.target.closest('[data-s]');if(b)say(b.dataset.s,.7)};box.querySelector('h1').focus({preventScroll:true});scrollTo(0,0)}
  box.onclick=null;next();
}
/* build a word: start + vowel + end + mark. In a pattern C is the start, F the end, M the place of the mark.
   [id, sound, picture, pattern without an end, pattern with an end, short, where it goes] */
const VOW=[['aa','aa','◌า','CMา','CMาF',0,'after the consonant'],['a','a','◌ะ ◌ั','CMะ','CัMF',1,'after it, or above it when an end letter follows'],['ii','ii','◌ี','CีM','CีMF',0,'above the consonant'],['i','i','◌ิ','CิM','CิMF',1,'above the consonant'],['uu','uu','◌ู','CูM','CูMF',0,'below the consonant'],['u','u','◌ุ','CุM','CุMF',1,'below the consonant'],['uue','uue','◌ือ ◌ื','CืMอ','CืMF',0,'above the consonant, with an extra อ when nothing follows'],['ue','ue','◌ึ','CึM','CึMF',1,'above the consonant'],
['ee','ee','เ◌','เCM','เCMF',0,'before the consonant'],['ae','ae','แ◌','แCM','แCMF',0,'before the consonant'],['oo','oo','โ◌','โCM','โCMF',0,'before the consonant'],['aw','aw','◌อ','CMอ','CMอF',0,'after the consonant'],['o','o','not written','','CMF',1,'nowhere: it is not written'],['ai','ai','ไ◌','ไCM','',0,'before the consonant'],['ao','ao','เ◌า','เCMา','',0,'around the consonant'],['am','am','◌ำ','CMำ','',0,'above and after the consonant'],
['ia','ia','เ◌ีย','เCีMย','เCีMยF',0,'around the consonant'],['uea','uea','เ◌ือ','เCืMอ','เCืMอF',0,'around the consonant'],['ua','ua','◌ัว ◌ว','CัMว','CMวF',0,'above and after it, or only ว when an end letter follows'],['oe','oe','เ◌อ เ◌ิ','เCMอ','เCิMF',0,'around the consonant']].map(([id,sound,pic,open,shut,short,where])=>({id,sound,pic,open,shut,short,where}));
const VO=new Map(VOW.map(v=>[v.id,v])),STARTS=[...'กจดตบปอขฉถผฝสหคงชซทนพฟมยรลว'],ENDS=['',...'นมงกดบ'],MARKS=['','่','้','๊','๋'],SIGN={mid:'',low:'\u0300',fall:'\u0302',high:'\u0301',rise:'\u030c'};
/* gives null when Thai has no such spelling */
function make(c,v,f,m){
  const V=VO.get(v),x=by.get(c),p=f?V.shut:V.open;if(!p||(m>2&&x.cls!=='m'))return null;
  const th=p.replace('C',c).replace('F',f).replace('M',MARKS[m]),e=f?by.get(f).end:'',dead=/[ktp]/.test(e)||(!f&&!!V.short);
  const t=m===4?'rise':m===3?'high':m===2?(x.cls==='l'?'high':'fall'):m===1?(x.cls==='l'?'fall':'low'):dead?(x.cls!=='l'?'low':V.short?'high':'fall'):x.cls==='h'?'rise':'mid';
  const say=((c==='อ'?'':x.sound)+V.sound+e).replace(/[aeiou]/,a=>a+SIGN[t]).normalize('NFC');
  return{th,say,tone:t,dead,c,v,f,m}}
/* every word on the Thai pages that can be built this way */
const made=[];for(const c of STARTS)for(const{id:v}of VOW)for(const f of ENDS)for(let m=0;m<5;m++){const w=make(c,v,f,m),d=w&&dict.get(w.th);if(d&&d.say.normalize('NFC')===w.say)made.push({...w,en:d.en})}
function toneWhy(w){const x=by.get(w.c),k=`${w.c} is ${CLASS[x.cls]} class`;
  return w.m>2?`Mark ${w.m} always gives a ${NAMES[w.tone]} tone.`:w.m?`${k}, and with mark ${w.m} the tone is ${NAMES[w.tone]}.`:w.dead?`${k}, there is no mark and the word stops short: ${NAMES[w.tone]} tone.`:`${k} and there is no mark: ${NAMES[w.tone]} tone.`}
let mix={c:'ม',v:'aa',f:'ก',m:0};
function drawBuild(el){
  load();clearTimeout(timer);run++;
  const ex=(a,b,c)=>`<li><b class="ltx" lang="th">${a}</b><span>${b}</span><span class="ltx" lang="th">${c}</span></li>`;
  el.innerHTML=`<a class="back" href="#letters">All letters</a><h1 tabindex="-1">How to build a word</h1><p class="sub">Thai words are made of syllables, and every syllable is built the same way. You put it together in four steps.</p>
  <ol class="ltsteps"><li><b>Start</b> with a consonant. It is always said first. If the word starts with a vowel sound, use the silent <span lang="th">อ</span>.</li><li><b>Add the vowel.</b> It can stand after, before, above, below or around the consonant.</li><li><b>Add an end letter</b>, if there is one. Only n, m, ng, k, t, p and the glides i and o can end a syllable.</li><li><b>Add the tone mark</b>, if there is one. It sits above the start consonant, on top of any vowel there.</li></ol>
  <section class="sec"><h2>Try it</h2><p class="small">Change one part and watch the word change.</p><div class="fc ltout" id="out" aria-live="polite"></div><div id="picks"></div></section>
  <div class="acts">${link('#exercise-letters-build','Build words step by step',1)}</div>
  <section class="sec"><h2>Where the vowel goes</h2><p class="small">The same letter <span lang="th">ก</span> with different vowels.</p><ul class="ltrows">${ex('กา','gaa','after')}${ex('เก','gee','before')}${ex('กี','gii','above')}${ex('กู','guu','below')}${ex('เกา','gao','around')}${ex('กก','gòk','not written')}</ul></section>
  <section class="sec"><h2>Longer words</h2><p class="sub">Cut them into syllables and read one after the other. There are no spaces, so look for the vowels: one that stands in front, such as <span lang="th">เ แ โ ไ</span>, always starts a new syllable.</p><ul class="ltrows">${[['กา + แฟ','กาแฟ'],['อา + หาร','อาหาร'],['โรง + แรม','โรงแรม'],['เว + ลา','เวลา'],['ห้อง + น้ำ','ห้องน้ำ'],['รอง + เท้า','รองเท้า']].map(([p,w])=>`<li><button type="button" data-say="${w}"><b class="ltx" lang="th">${p}</b><span>${esc(dict.get(w).say)}</span><span>${esc(dict.get(w).en)}</span></button></li>`).join('')}</ul></section>
  <section class="sec"><h2>Three things that surprise you</h2><p class="note"><b>Two consonants at the start.</b> <span lang="th">ปลา</span> is bplaa: say them together. The vowel in front goes before both: <span lang="th">ไกล</span> is glai.</p><p class="note"><b>A silent ห.</b> In <span lang="th">ใหม่</span>, mài, you don’t hear the <span lang="th">ห</span>. It only changes the tone.</p><p class="note"><b>A hidden short “a”.</b> In some longer words the first consonant gets an “a” that nobody writes: <span lang="th">ตลาด</span> is dtà-làat, <span lang="th">สบาย</span> is sà-baai.</p></section>`;
  const paint=()=>{const w=make(mix.c,mix.v,mix.f,mix.m),x=by.get(mix.c),V=VO.get(mix.v),d=w&&dict.get(w.th),mine=d&&d.say.normalize('NFC')===w.say;
    const parts=[mix.c+' '+(mix.c==='อ'?'(silent)':x.sound),V.sound,mix.f&&mix.f+' '+by.get(mix.f).end,mix.m&&'mark '+mix.m].filter(Boolean);
    $('out').innerHTML=w?`<p class="small">${parts.map(p=>`<span>${p}</span>`).join(' + ')}</p><p class="ltbig" lang="th">${w.th}</p><p class="q">${esc(d?d.say:w.say)}</p><p>${mine?`<b class="good">A real word:</b> ${esc(d.en)}`:d?`<b class="good">A real word:</b> ${esc(d.en)}. <span class="small">It breaks the rule a little: by its spelling it would be ${esc(w.say)}.</span>`:'<span class="small">Good for practice, but not a word in your list.</span>'}</p><p class="small">${V.id==='o'?'The vowel is not written':'The vowel goes '+V.where}. ${d&&!mine?'':toneWhy(w)}</p>${btn('hear','Listen')}`
      :`<p>${!(mix.f?V.shut:V.open)?mix.v==='o'?'The hidden “o” needs an end letter. Choose one in step 3.':`“${V.sound}” already ends the syllable. Choose “none” in step 3.`:'Marks 3 and 4 are only used with middle class letters.'}</p>`;
    if($('hear'))$('hear').onclick=()=>say(w.th,.7);
    const row=(k,t,a)=>`<h3>${t}</h3><div class="ltpick" role="group" aria-label="${t.replace(/<.*?>/g,'')}">${a.map(([v,big,small])=>`<button type="button" data-p="${k}" data-v="${v}" aria-pressed="${String(mix[k])===String(v)}"><b lang="th">${big}</b><span>${small}</span></button>`).join('')}</div>`;
    const keep=[...$('picks').querySelectorAll('.ltpick')].map(e=>e.scrollLeft);
    $('picks').innerHTML=row('c','1. Start',STARTS.map(c=>[c,c,c==='อ'?'silent':by.get(c).sound]))+row('v','2. Vowel',VOW.map(v=>[v.id,v.id==='o'?'–':v.pic,v.id==='o'?'hidden o':v.sound]))+row('f','3. End',ENDS.map(f=>[f,f||'–',f?by.get(f).end:'none']))+row('m','4. Mark',MARKS.map((m,i)=>[i,m?'◌'+m:'–',i?'mark '+i:'none']));
    [...$('picks').querySelectorAll('.ltpick')].forEach((e,i)=>{if(keep.length)e.scrollLeft=keep[i];else{const a=e.querySelector('[aria-pressed=true]');e.scrollLeft=a.offsetLeft-e.offsetLeft-e.clientWidth/2+a.offsetWidth/2}});return w};
  paint();
  el.onclick=e=>{const s=e.target.closest('[data-say]');if(s)return say(s.dataset.say,.7);const b=e.target.closest('[data-p]');if(!b)return;const k=b.dataset.p;mix[k]=k==='m'?+b.dataset.v:b.dataset.v;const w=paint(),f=$('picks').querySelector(`[data-p="${k}"][aria-pressed=true]`);if(f)f.focus({preventScroll:true});if(w)say(w.th,.7)};
}
/* the exercise: one word at a time, one step at a time */
function buildRound(alive){
  const ok=c=>seen(by.get(c)),lv=c=>{const x=by.get(c)||by.get('◌'+c)||by.get(c+'◌');return x?at(x.lesson):0};
  const hard=w=>Math.max(...[...w.th].map(lv),w.v==='o'?9:0),mine=made.filter(w=>[...w.th].every(c=>{const x=by.get(c)||by.get('◌'+c)||by.get(c+'◌');return x&&seen(x)})&&(w.v!=='o'||P.d['10']));
  const from=mine.length>=8?mine:[...made].sort((a,b)=>hard(a)-hard(b)).slice(0,16),W=mixed(from).slice(0,8);let i=0,good=0,steps=0;
  const word=()=>{if(!alive())return;const w=W[i],V=VO.get(w.v),x=by.get(w.c),todo=['c','v','f',...(w.dead?[]:['m'])];let s=0,slip=false;
    const now=()=>s===0?'':s===1?w.c:s===2?(V.open||w.c).replace('C',w.c).replace('M',''):make(w.c,w.v,w.f,0).th;
    const step=()=>{if(!alive())return;const k=todo[s];if(!k)return done();
      let o,ask,lab,right=w[k];
      if(k==='c'){const u=new Set([x.sound]);o=[w.c];for(const c of[...mixed(STARTS.filter(ok)),...mixed([...'มนกดบรลยปตวอ'])])if(o.length<4&&!u.has(by.get(c).sound)){u.add(by.get(c).sound);o.push(c)}ask=w.c==='อ'?'It starts with a vowel sound. Which letter carries it?':`Which letter starts it with “${x.sound}”?`;lab=c=>c}
      else if(k==='v'){o=[w.v,...mixed(VOW.filter(v=>v.id!==w.v&&(w.f?v.shut:v.open)&&v.id!=='o')).slice(0,3).map(v=>v.id)];ask=`Which one makes “${V.sound}” here?`;lab=v=>{const p=w.f?VO.get(v).shut:VO.get(v).open;return p.replace('M','').replace('F','').replace('C',w.c)+(v==='o'?' (nothing)':'')}}
      else if(k==='f'){o=['',...(w.f?[w.f]:[]),...mixed(ENDS.filter(f=>f&&f!==w.f))].slice(0,4);ask='Does it need an end letter?';lab=f=>f||'No end letter'}
      else{o=x.cls==='m'?[0,1,2,3,4]:[0,1,2];ask=`${w.c} is ${CLASS[x.cls]} class. Which mark makes the tone ${NAMES[w.tone]}?`;lab=m=>m?'◌'+MARKS[m]:'No mark'}
      if(k!=='m')o=mixed(o);
      box.innerHTML=`<div class="pbar"><span class="small">Word ${i+1} of ${W.length} · step ${s+1} of ${todo.length}</span><a class="btn" style="display:inline-flex;align-items:center;text-decoration:none" href="#letters-build">Stop</a></div><div class="fc" style="min-height:210px"><p class="q">${esc(w.say)}</p><p>${esc(w.en)}</p><p class="ltbig" lang="th" style="font-size:64px;min-height:1.5em">${now()}</p>${btn('hear','Listen')}</div><p style="margin:16px 0 0;font-weight:700">${ask}</p><div class="opts ltopts">${o.map((v,n)=>`<button data-k="${n}"><b class="ltl" lang="th"${/[a-z]/i.test(lab(v))?' style="font-size:19px"':''}>${lab(v)}</b></button>`).join('')}</div><div id="after" aria-live="polite"></div>`;
      $('hear').onclick=()=>say(w.th,.6);if(!s)say(w.th,.6);
      const B=[...box.querySelectorAll('.ltopts button')];B.forEach(b=>b.onclick=()=>{const yes=o[b.dataset.k]===right;steps++;if(yes)good++;else slip=true;B.forEach((z,n)=>{z.disabled=true;if(o[n]===right)z.className='r'});if(!yes)b.className='w';
        if(yes&&k!=='m'){$('after').innerHTML='<p class="good" style="margin:14px 0 0">Correct</p>';timer=setTimeout(()=>{s++;step()},700);return}
        $('after').innerHTML=`<div class="note"><b>${yes?'Correct.':'Not quite.'}</b> ${k==='c'?`<span lang="th">${w.c}</span>: ${esc(x.tip)}`:k==='v'?V.id==='o'?'The short “o” is not written.':`“${V.sound}” goes ${V.where}.`:k==='f'?w.f?`It ends in ${by.get(w.f).end}: that is <span lang="th">${w.f}</span>.`:'You hear nothing after the vowel.':toneWhy(w)}</div><div class="two one">${btn('nx','Go on',1)}</div>`;$('nx').onclick=()=>{s++;step()};$('nx').focus({preventScroll:true});$('nx').scrollIntoView({block:'nearest'})});scrollTo(0,0)};
    const done=()=>{if(slip&&!w.again&&W.length<12)W.push({...w,again:true});say(w.th,.7);
      box.innerHTML=`<div class="pbar"><span class="small">Word ${i+1} of ${W.length}</span><a class="btn" style="display:inline-flex;align-items:center;text-decoration:none" href="#letters-build">Stop</a></div><div class="fc"><p class="good">You built it</p><p class="ltbig" lang="th">${w.th}</p><p class="q">${esc(w.say)}</p><p>${esc(w.en)}</p><p class="small">${toneWhy(w)}</p>${btn('hear','Listen')}</div><p class="small" style="margin-top:12px">Say it out loud three times, then go on.</p><div class="two one">${btn('nx',i<W.length-1?'Next word':'See the result',1)}</div>`;
      $('hear').onclick=()=>say(w.th,.6);$('nx').onclick=()=>{i++;i<W.length?word():end()};$('nx').focus({preventScroll:true});scrollTo(0,0)};
    step()};
  const end=()=>{P.d.build=(P.d.build||0)+1;save();box.innerHTML=`<h1 tabindex="-1">Well done</h1><p class="sub">You built these words. ${good} of ${steps} steps right.</p><div class="ltg">${[...new Map(W.map(w=>[w.th,w])).values()].map(w=>`<button type="button" class="ltw" data-s="${w.th}"><b lang="th">${w.th}</b><span>${esc(w.say)}</span></button>`).join('')}</div><div class="acts">${btn('again','Build some more',1)}<a class="back" href="#letters-build">Back to the builder</a></div>`;
    $('again').onclick=()=>start('build',box);box.onclick=e=>{const b=e.target.closest('[data-s]');if(b)say(b.dataset.s,.7)};box.querySelector('h1').focus({preventScroll:true});scrollTo(0,0)};
  box.onclick=null;word();
}
function toneRound(alive){
  const Q=[...mixed(ORDER.filter(c=>'กจดตบปอขฉถผฝสหศคงชซทนพฟมยรลว'.includes(c))).slice(0,6).map(c=>({x:by.get(c)})),...mixed(toneWords).slice(0,14).map(w=>({w}))];let i=0,good=0;
  const T=['mid','low','fall','high','rise'];
  const ask=()=>{if(!alive())return;const{x,w}=Q[i],t=w&&tone(w.th,w.say),o=x?['m','h','l']:T,right=x?x.cls:t.tone;
    box.innerHTML=`<div class="pbar"><span class="small">Tones: ${i+1} of ${Q.length}</span><a class="btn" style="display:inline-flex;align-items:center;text-decoration:none" href="#letters-tones">Stop</a></div><div class="fc" style="min-height:190px"><p class="small">${x?'Which class is this letter?':'Which tone does it have?'}</p><p class="ltbig" lang="th">${x?x.c:w.th}</p>${w?`<p class="small">${esc(w.en)}</p>`:''}</div>
    <div class="opts ltopts">${o.map(k=>`<button data-k="${k}"><b>${x?CLASS[k][0].toUpperCase()+CLASS[k].slice(1):NAMES[k][0].toUpperCase()+NAMES[k].slice(1)}</b></button>`).join('')}</div><div id="after" aria-live="polite"></div>`;
    const B=[...box.querySelectorAll('.ltopts button')];B.forEach(b=>b.onclick=()=>{const ok=b.dataset.k===right;if(ok)good++;B.forEach(z=>{z.disabled=true;if(z.dataset.k===right)z.className='r'});if(!ok)b.className='w';say(x?x.speak:w.th,.7);
      $('after').innerHTML=`<div class="note"><b>${ok?'Correct.':'Not quite.'}</b> ${x?`<span lang="th">${x.c}</span> is ${CLASS[x.cls]} class.`:`<b>${esc(w.say)}</b>. ${esc(t.why)}`}</div><div class="two one">${btn('nx',i<Q.length-1?'Next':'See the result',1)}</div>`;$('nx').onclick=()=>{i++;i<Q.length?ask():end()};$('nx').focus({preventScroll:true});$('nx').scrollIntoView({block:'nearest'})});scrollTo(0,0)};
  const end=()=>{P.d.tones=(P.d.tones||0)+1;save();box.innerHTML=`<h1 tabindex="-1">${good} of ${Q.length} right</h1><p class="sub">${good>=16?'You can read tones. Now say each word out loud with its tone.':'This takes many rounds. Look at the table again, then do one more.'}</p><div class="acts">${btn('again','Once more',1)}<a class="back" href="#letters-tones">Back to the table</a></div>`;$('again').onclick=()=>start('tones',box);box.querySelector('h1').focus({preventScroll:true});scrollTo(0,0)};
  box.onclick=null;ask();
}
return{lessons,items,missing,tone,heard,toneWords,start,draw,drawTones,drawBuild,make,made,due:()=>{load();return due().length},
  init(o){({$,say,voice,esc}=o)}};
})();
