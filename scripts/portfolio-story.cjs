// 24 fps, all timing is local to each cut. No existing video pixels are composited.
const {draw,canvas,c}=require('./portrait-motion.cjs');
const {loadImage}=require('@napi-rs/canvas');
const {once}=require('node:events');
const ink='#1b1131',purple='#662cd5',muted='#554571',white='#ffffff',pale='#ede4ff',border='#d6c6f6';
const sections=require('../portfolio/sections.json');
const clamp=n=>Math.max(0,Math.min(1,n)),ease=n=>1-(1-clamp(n))**4;
let f,t;
function label(str,x,y,s,color=ink,align='left',weight=750,width=1160){
 c.fillStyle=color;c.textAlign=align;c.font=Math.round(weight/100)*100+' '+s+'px Inter';c.fillText(str,x,y,width);
}
function box(x,y,w,h,r,fill,stroke){
 c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();
 if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.stroke()}
}
function dot(x,y,r,color){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill()}
function path(points,color=purple,size=4){
 c.lineWidth=size;c.lineCap='round';c.lineJoin='round';c.strokeStyle=color;c.beginPath();
 points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()
}
function pop(delay,fn,move=40){
 const p=ease((f-delay)/16);if(!p)return;c.save();c.globalAlpha*=p;c.translate(0,(1-p)*move);fn();c.restore()
}
function panel(x,y,w,h,r=32){
 c.save();c.shadowColor='#54269b1a';c.shadowBlur=28;c.shadowOffsetY=13;box(x,y,w,h,r,'#ffffffef');c.restore();box(x,y,w,h,r,'transparent',border)
}
function center(str,y,s,color=ink,x=640,w=1150){label(str,x,y,s,color,'center',850,w)}
function tick(x,y){dot(x,y,21,purple);path([[x-9,y],[x-2,y+7],[x+10,y-7]],white,4)}
function headline(a,b){
 pop(-2,()=>label(a,66,302,67,ink,'left',850,557));
 pop(3,()=>label(b,66,382,67,purple,'left',850,555))
}
function note(str){pop(9,()=>label(str,69,452,26,muted,'left',550,548))}
function pointer(x,y){
 c.save();c.translate(x,y);c.rotate(-.29);c.fillStyle=ink;c.strokeStyle=white;c.lineWidth=3;
 c.beginPath();c.moveTo(0,0);c.lineTo(3,53);c.lineTo(16,39);c.lineTo(28,60);c.lineTo(40,54);c.lineTo(27,34);c.lineTo(47,33);c.closePath();c.fill();c.stroke();c.restore()
}
function base(i){
 const g=c.createRadialGradient(800+225*Math.sin(t*2+i),340+90*Math.sin(i),0,640,350,850);
 g.addColorStop(0,'#dfceff');g.addColorStop(.6,'#f5efff');g.addColorStop(1,'white');c.fillStyle=g;c.fillRect(0,0,1280,720);
 label('Yaseen',44,48,23,ink,'left',900,87);label('DM',132,48,23,purple,'left',900);
 label('yaseendm.site',1232,48,20,muted,'right',550);
}
function story(i){
 base(i);
 switch(i){
 case 1:
  pop(-3,()=>center('People click your ads.',302,81));
  pop(4,()=>center('What happens next?',408,91,purple));
  pop(10,()=>{let x=977-265*ease((f-10)/38);pointer(x,482-50*t);path([[345,453],[365+483*ease((f-10)/24),453]],purple,5)});break;
 case 2: case 3:{
  const names=i===2?['Shafqatism LLC P','Sitbai','Incorbase']:['Darul Yaseen','YR Tech Growth','SkillCame'];
  pop(-2,()=>center(i===2?'I lead multiple startups.':'More ventures I work on.',193,65));
  names.forEach((name,j)=>pop(j*4+2,()=>{
   const x=249+391*j,y=392+6*Math.sin(6*t+j),k=j+(i===2?0:3);
   panel(x-184,y-125,368,255);c.save();c.translate(x,y-35);c.rotate(t*.65);
   for(let a=0;a<k+3;a++){c.rotate(2*Math.PI/(k+3));box(-10,5,20,46,10,a%2?purple:'#a376f7')}
   c.restore();center(name,y+69,34,ink,x,324)
  },80));
  pop(15,()=>center(i===2?'My work spans marketing, websites and automation.':'And there’s more in the works.',610,29,muted));break}
 case 4:{
  headline('I start with','a search.');note('Darul Yaseen  •  Example campaign');
  pop(1,()=>{panel(656,206,565,277);box(679,237,520,77,38,ink);
   dot(718,273,14,white);dot(718,273,11,ink);path([[728,284],[738,294]],white,3);
   label('online Quran classes'.slice(0,Math.ceil(20*clamp((f-2)/22))),759,285,31,white,'left',600,410);
   pop(19,()=>{tick(716,370);label('Search intent',757,380,29);label('Find a class and book a lesson',700,441,25,muted,'left',500)})
  });break}
 case 5:
  pop(-2,()=>center('One offer. Three ways to reach buyers.',165,52));
  ['Google','Meta','TikTok'].forEach((name,j)=>pop(3+j*4,()=>{
   let x=250+j*390,y=397+Math.sin(5*t+j)*8;
   panel(x-175,y-148,350,306);dot(x,y-59,52,pale);
   if(j===0){dot(x-5,y-65,24,purple);dot(x-5,y-65,18,pale);path([[x+12,y-48],[x+30,y-30]],purple,7)}
   if(j===1){for(let a of [-1,1]){dot(x+a*17,y-59,22,purple);dot(x+a*17,y-59,15,pale)}}
   if(j===2){for(let a=-2;a<=2;a++){let h=16+12*Math.sin(t*13+a);path([[x+12*a,y-59-h],[x+12*a,y-59+h]],purple,7)}}
   center(name,y+48,38,ink,x);center(['Search ads','Social campaigns','Short videos'][j],y+98,25,muted,x)
  }));break;
 case 6:{
  headline('Show the','first step.');note('An ad should answer a real question.');
  pop(-1,()=>{c.save();c.translate(913,366);c.rotate(-.08+.05*t);box(-167,-264,334,528,45,ink);box(-155,-251,310,502,35,white);box(-51,-240,102,20,12,ink);
   label('SAMPLE AD',-125,-158,19,purple);['Looking for','a Quran tutor','for your child?'].forEach((s,j)=>pop(4+j*3,()=>label(s,-126,-78+j*47,36,ink,'left',800,258)));
   pop(16,()=>{box(-129,122,258,71,35,purple);center('See class times',167,24,white,0)});c.restore()});
  pop(19,()=>pointer(1180-207*ease((f-18)/30),607-86*ease((f-18)/30)));break}
 case 7:
  pop(-1,()=>center('Which message earns a booking?',165,59));
  ['Meet your tutor','Choose a class time'].forEach((s,j)=>pop(3+j*5,()=>{
   const x=353+573*j;panel(x-265,232,530,312);
   box(x-222,269,90,47,23,pale);center(j?'B':'A',302,26,purple,x-177);
   center(s,393,39,ink,x,477);box(x-211,443,422,58,29,pale);box(x-211,443,Math.max(1,(j?330:232)*ease((f-10)/36)),58,29,purple)
  }));pop(14,()=>center('Example A/B test   •   Compare completed bookings',621,25,muted));break;
 case 8:
  headline('Make booking','easy.');note('Let families pick a time in a few taps.');
  pop(0,()=>{panel(659,139,549,446);label('Choose a lesson',699,216,37);['Mon','Tue','Wed','Thu','Fri'].forEach((s,j)=>{
   let x=731+j*100,sel=j===2&&f>19;box(x-39,254,78,98,20,sel?purple:pale);center(s,313,22,sel?white:purple,x)
  });box(698,380,465,72,25,pale);center('4:00 pm – 4:30 pm',426,28,purple,930);
  box(698,479,465,72,36,f>44?ink:purple);center(f>44?'Lesson booked':'Book lesson',525,28,white,930);
  pointer(1129-199*ease(f/19)+131*ease((f-20)/24),196+127*ease(f/19)+201*ease((f-20)/24))});break;
 case 9:
  pop(-2,()=>center('Keep the conversation going.',171,59));
  ['Booking','Confirmation','Reminder'].forEach((s,j)=>{
    let x=242+398*j;pop(2+j*8,()=>{dot(x,357,83,white);dot(x,357,57,purple);center('0'+(j+1),370,37,white,x);center(s,503,33,ink,x)});
    if(j<2)pop(6+j*8,()=>{path([[x+94,357],[x+304,357]],border,4);dot(x+94+210*((t*2)%1),357,9,purple)},0)
  });pop(21,()=>center('Automated replies give families the details they need.',611,27,muted));break;
 case 10:
  headline('Where do','buyers leave?');note('I track each step from click to booking.');
  ['Ad clicks','Page visits','Bookings'].forEach((s,j)=>pop(j*4,()=>{
   let y=208+j*127;label(s,683,y,28);box(683,y+22,488,42,20,white);box(683,y+22,Math.max(1,(469-j*149)*ease((f-4*j)/24)),42,21,purple)
  }));label('Illustrative funnel',682,591,21,muted);break;
 case 11:
  pop(-1,()=>center('Here’s what I’d change.',165,65));
  [['Clicks but few visits','Check page speed'],['Visits but few bookings','Simplify the form'],['Bookings but missed lessons','Send a reminder']].forEach(([a,b],j)=>pop(j*6+3,()=>{
   let y=262+j*131;panel(117,y-53,1046,106,23);label(a,152,y+11,30,ink,'left',600,471);
   let x=657+6*Math.sin(t*7+j);path([[x-25,y],[x+20,y]],purple);path([[x+9,y-10],[x+20,y],[x+9,y+10]],purple);
   label(b,732,y+11,30,purple,'left',800,405)
  }));break;
 case 12:
  headline('What I look for','each week.');note('I use these signals to plan the next test.');
  pop(0,()=>{panel(662,138,535,442);label('Weekly review',704,211,36);
   ['What drew attention','What led to sales','What to test next'].forEach((s,j)=>pop(4+j*7,()=>{
    const y=294+j*99;tick(721,y);label(s,762,y+10,28,ink,'left',600,403);if(j<2)path([[699,y+50],[1151,y+50]],pale,2)
   }))});break;
 case 13:
  pop(-1,()=>center('Tell me what you sell.',297,78));
  pop(5,()=>center('Where are buyers getting stuck?',397,65,purple));
  pop(13,()=>{box(409,469,462,75,38,ink);center('Visit yaseendm.site',516,25,white)});break;
 }
}
async function main(){
 const photo=await loadImage(__dirname+'/../public/yaseen-motion/portrait-cutout.webp');
 const preview=process.argv.includes('--preview');
 const arg=process.argv.indexOf("--section");
 const selected=arg<0 ? -1 : sections.findIndex(s=>s.name===process.argv[arg+1]);
 if(arg>=0 && selected<0)throw Error("Unknown section. See portfolio/sections.json");
 for(let i=0;i<sections.length;i++){
  if(selected>=0 && i!==selected)continue;
  let n=sections[i].frames;
  for(f=0;f<n;f++){
   if(preview&&f!==Math.floor(n*.72))continue;
   t=f/n;c.save();
   if(i===0||i===14)draw(photo,f,i===14);else story(i);
   c.restore();
   if(!process.stdout.write(canvas.data()))await once(process.stdout,'drain');
  }
 }
}
main().catch(err=>{console.error(err);process.exitCode=1});
