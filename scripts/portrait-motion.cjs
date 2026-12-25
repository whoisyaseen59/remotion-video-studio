// node scripts/portrait-motion.cjs > frames.rgba (1280x720 at 24 fps)
const {createCanvas,loadImage}=require('@napi-rs/canvas');
const {once}=require('events');
const canvas=createCanvas(1280,720), c=canvas.getContext('2d');
const ink='#1b1131', violet='#6731d4';
const clamp=x=>Math.min(1,Math.max(0,x)), ease=x=>1-(1-clamp(x))**4;
function text(str,x,y,width,size,color,alpha=1,font='900 Inter'){
 c.save(); c.globalAlpha=alpha; c.fillStyle=color;
 c.font=font.replace(' ', ' '+size+'px '); c.textAlign='center';
 c.translate(x,y); c.scale(width/c.measureText(str).width,1); c.fillText(str,0,0); c.restore();
}
function line(x,y,X,Y,color,w=2){
 c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.lineWidth=w;c.strokeStyle=color;c.stroke();
}
function draw(photo,f,end){
 const t=f/24, show=ease((t-(end?.04:.39))/.84), enter=ease((t-.74)/.7);
 const glow=c.createRadialGradient(640+80*Math.sin(t*1.8),360,20,640,360,720);
 glow.addColorStop(0,'#ddc6ff');glow.addColorStop(.62,'#f4eeff');glow.addColorStop(1,'#fffeff');
 c.fillStyle=glow;c.fillRect(0,0,1280,720);
 for(let i=0;i<3;i++){
  c.beginPath();c.arc(640,383,205+54*i+54*show+8*Math.sin(t*2-i),0,Math.PI*2);
  c.strokeStyle='#ffffff99'; c.lineWidth=1.5;c.stroke();
 }
 text('Yaseen',88,48,86,23,ink);text('DM',151,48,37,23,violet);
 text(end?'Get in touch':'yaseendm.site',1156,48,150,20,ink,1,'500 Inter');
 const title=end?'LET’S TALK':'PORTFOLIO';
 const widths=[...title].map(ch=>ch==='I'?.4:ch==='’'?.34:ch===' '?.5:1);
 const step=1160/widths.reduce((a,b)=>a+b);
 let x=60;
 for(let i=0;i<title.length;i++){
  let a=ease((t+.1-i*.033)/.52);
  const width=step*widths[i];
  text(title[i],x+width/2,395+95*(1-a)-55*show,width*.95,290,violet,a*(.95-.78*show));
  x+=width;
 }
 for(const side of [-1,1]){
  let x=640+side*(245+65*(1-show)),y=89;
  line(x,y,x-side*42*show,y,violet);line(x,y,x,y+42*show,violet);
 }
 const w=685+37*show+8*Math.sin(t*1.55);
 c.imageSmoothingQuality='high';
 c.drawImage(photo,640-w/2,728-w+730*(1-show),w,w);
 const y=485+42*(1-enter);
 if(!end){
  text('Hi, I’m',174,y-54,121,51,violet,enter,'700 Caveat');
  text('YaseenDM',174,y+4,257,51,ink,enter);
  text('Digital marketer',1101,y-32,258,32,ink,enter,'700 Inter');
  text('& entrepreneur',1101,y+9,241,32,violet,enter,'700 Inter');
 }else{
  text('Let’s grow',179,y-34,246,48,ink,enter);
  text('together.',179,y+18,215,48,violet,enter);
  c.save();c.globalAlpha=enter;c.fillStyle=violet;
  c.beginPath();c.roundRect(958,y-65,286,72,36);c.fill();c.restore();
  text('yaseendm.site',1081,y-20,195,26,'white',enter,'700 Inter');
  let x=1205+4*Math.sin(t*5);
  if(enter>.5){line(x-14,y-22,x,y-36,'white',3);line(x-13,y-36,x,y-36,'white',3);line(x,y-36,x,y-23,'white',3)}
 }
 const pen=ease((t-1.08)/.54);
 c.beginPath();for(let j=0;j<=180*pen;j++) c.lineTo(85+j,y+34-7*Math.sin(j/78));
 c.strokeStyle=violet;c.lineWidth=3;c.stroke();
 if(!end && f>71){c.fillStyle='rgba(178,141,237,'+clamp((f-71)/8)**2+')';c.fillRect(0,0,1280,720)}
}
(async()=>{
 const photo=await loadImage(__dirname+'/../public/yaseen-motion/portrait-cutout.webp');
 for(const end of [false,true])for(let f=0;f<(end?70:79);f++){
  draw(photo,f,end);
  if(!process.stdout.write(canvas.data()))await once(process.stdout,'drain');
 }
})();
