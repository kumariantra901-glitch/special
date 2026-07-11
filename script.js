const env=document.getElementById('envelope');
const scr=document.getElementById('envelopeScreen');
const main=document.getElementById('main');
env.onclick=()=>{scr.classList.add('hidden');main.classList.remove('hidden');petals();}

const msgs=[
"🎂 Happy Birthday, Pratibha! ❤️",
"Today the world celebrates someone whose kindness quietly makes every place brighter.",
"Thank you for every smile, every laugh, and every little moment of friendship that became a memory.",
"I hope this year surprises you with opportunities, peace, genuine happiness, and people who always appreciate your heart.",
"Whenever life becomes difficult, remember this: you are stronger than you believe, kinder than you realize, and deeply valued by the people lucky enough to know you.",
`<h2 style='color:#ffd76a'>Happy Birthday, Pratibha ❤️</h2>
Some gifts are wrapped in paper, but the best ones are wrapped in memories.<br><br>
May every candle you blow out today become a wish that slowly comes true.<br><br>
Never stop smiling, dreaming, learning, and being the wonderfully kind person you are.<br><br>
May this new chapter be filled with laughter, adventure, peace, and countless beautiful moments.<br><br>
✨ Wishing you the happiest birthday ever! 🎉`
];
let i=-1;
const msg=document.getElementById('msg');
function next(){i++;if(i<msgs.length)type(msgs[i]);if(i===msgs.length-1)fireworks();}
document.getElementById('heart').onclick=next;
document.getElementById('next').onclick=next;

function type(html){msg.innerHTML='';let k=0;let t=setInterval(()=>{msg.innerHTML=html.slice(0,k++);if(k>html.length)clearInterval(t);},16);}

function petals(){setInterval(()=>{let p=document.createElement('div');p.className='petal';p.textContent=['🌹','🌸','💖'][Math.floor(Math.random()*3)];p.style.left=Math.random()*100+'vw';p.style.animationDuration=(5+Math.random()*5)+'s';document.body.appendChild(p);setTimeout(()=>p.remove(),10000);},250);}

function fireworks(){
const c=document.getElementById('fx');const x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;
let pts=[];for(let n=0;n<500;n++)pts.push({x:c.width/2,y:c.height/2,vx:(Math.random()-.5)*10,vy:(Math.random()-.5)*10,h:Math.random()*360,r:2+Math.random()*2});
(function a(){x.clearRect(0,0,c.width,c.height);pts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.03;x.fillStyle=`hsl(${p.h},100%,60%)`;x.beginPath();x.arc(p.x,p.y,p.r,0,6.28);x.fill();});requestAnimationFrame(a);})();
}
