const points={head:[80,20],neck:[80,37],trap:[68,44],shoulder:[55,50],left:[105,50],clav:[68,49],upper:[51,69],elbow:[46,88],fore:[41,103],wrist:[37,120],hand:[34,132],pec:[68,60],chest:[80,61],belly:[80,98],pelvis:[80,119],hip:[59,122],groin:[72,125],thigh:[65,150],inner:[73,177],outer:[57,177],knee:[65,177],below:[65,184],shin:[64,205],fib:[57,204],ankle:[62,232],foot:[58,243],heel:[62,240],calf:[64,198],soleus:[64,214],achilles:[62,228],back:[80,72],lumbar:[80,100],blade:[65,62],lscap:[65,62],rhom:[74,62],rib:[60,75],lat:[64,82],glute:[66,128],glat:[60,116],adductor:[75,143]}
const figure=(rear)=>`<g stroke="#456963" stroke-width="1" fill="#e1eee9" stroke-linejoin="round"><path d="M72 28L72 37Q70 41 55 44Q46 45 45 61L40 86Q35 98 33 118L27 129L28 142Q33 147 36 137L39 130Q39 138 42 134L41 120L53 90L59 69L64 95L58 112Q50 135 59 170L58 182Q52 197 58 221L58 233L50 244Q49 250 65 247L68 233L72 202L72 180L80 137L88 180L88 202L92 233L95 247Q111 250 110 244L102 233L102 221Q108 197 102 182L101 170Q110 135 102 112L96 95L101 69L107 90L119 120L118 134Q121 138 121 130L124 137Q127 147 132 142L133 129L127 118Q125 98 120 86L115 61Q114 45 105 44Q90 41 88 37L88 28Z"/>
<path fill="#f3ddd0" d="M68 17Q67 5 80 5Q93 5 92 17L90 27Q80 41 70 27Z"/>
<path fill="#294947" d="M68 21Q63 3 80 3Q97 3 92 21${rear?'L89 30H71Z':'L88 13Q75 17 71 14Z'}"/>
<path fill="#a2d4c9" d="M70 39Q80 46 90 39L108 45Q114 48 116 62L102 66L96 95L101 111H59L64 95L58 66L44 62Q46 47 52 45Z"/>
<path fill="#436863" d="M59 110H101Q108 130 105 142L82 144L80 137L78 144L55 142Q52 130 59 110Z"/>
<path fill="none" stroke="#698b84" d="${rear?'M80 44V101M60 56L74 60L69 77ZM100 56L86 60L91 77Z':'M67 49L80 52L93 49M60 66Q71 70 80 66Q90 70 100 66'}M60 174Q65 180 70 174M90 174Q95 180 100 174"/></g>`
function art(id){
if(/^[pscomv]\d/.test(id)){
const n=parseInt(id.slice(1)),p=id[0]==='p',file=p?'poses':id[0]
return `<div aria-hidden="true" class="art ${p?'wide':''}" style="background-image:url(${file}.${file==='v'?'webp':'png'});background-size:${p?'204% auto':'300% 400%'};background-position:${p?(n%2?99:0):n%3*50}% ${p?[15.6,54.8,99.5][n>>1]:Math.floor(n/3)*100/3}%;${p?'aspect-ratio:550/368;':''}${id.endsWith('x')?'transform:scaleX(-1)':''}"></div>`
}
let [k,d]=id.replace('!','').split('.'),rear=id.startsWith('!')
let arrows={u:'↑',v:'↓',l:'←',r:'→',dr:'↘',dl:'↙',in:'↻',out:'↺',a:'← →',t:'→ ←'}
let svg=''
if(k==='skin'||k==='deep'){
svg='<rect width="180" height="110" x="30" y="65" rx="12" fill="#f4cfb9"/><rect width="180" height="60" x="30" y="115" rx="10" fill="#de9383"/><path d="M30 80H210" stroke="#aa604b" stroke-width="5"/><circle cx="120" cy="'+(k==='skin'?78:145)+'" r="11" fill="#00685d" stroke="white" stroke-width="4"/>'
}else if(['palm','thumb','digits','index','little','fist'].includes(k)){
let pt={thumb:[57,126],index:[90,56],little:[172,88],palm:[125,147],digits:[126,78],fist:[120,120]}[k]
svg='<g fill="#e1eee9" stroke="#34665d" stroke-width="3">'+(k==='fist'?'<rect x="60" y="86" width="125" height="104" rx="32"/>'+[67,96,125,154].map(x=>'<rect x="'+x+'" y="67" width="30" height="63" rx="14"/>').join('')+'<rect x="55" y="114" width="85" height="29" rx="14"/>':'<path d="M96 214L96 192L49 128Q45 109 62 114L83 137L78 56Q88 35 100 55L106 102L106 34Q118 15 128 35L130 102L135 49Q144 32 156 50L154 110L166 84Q180 69 186 87L175 159L157 192V214Z"/>')+'</g>'+spot(...pt,10)
}else{
let [x,y]=points[k];if(rear&&k!=='lscap')x=160-x
let side=rear?'Со спины':'Спереди'
svg=`<svg x="-14" y="0" width="146" height="231" viewBox="0 0 160 254">${figure(rear)}${spot(x,y,5)}</svg><svg x="114" y="54" width="122" height="122" viewBox="${x-26} ${y-26} 52 52"><rect x="${x-26}" y="${y-26}" width="52" height="52" rx="6" fill="#f2f7f4"/>${figure(rear)}${spot(x,y,3)}</svg><text x="58" y="242" font-size="12" text-anchor="middle" fill="#365b56">${side}</text>`
}
return '<div aria-hidden="true" class="art"><svg viewBox="0 0 240 248">'+svg+(d?'<text x="172" y="231" text-anchor="middle" font-size="36" fill="#037267">'+arrows[d]+'</text>':'')+'</svg></div>'
}
function spot(x,y,r){return `<circle cx="${x}" cy="${y}" r="${r*1.7}" fill="#f0584070"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ca3b24" stroke="white" stroke-width="1"/>`}
