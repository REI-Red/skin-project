const c=document.getElementById('skin');
const ctx=c.getContext('2d');
ctx.fillStyle='#ffffff';
ctx.fillRect(0,0,64,64);
let draw=false,erase=false;
document.getElementById('brush').onclick=()=>erase=false;
document.getElementById('eraser').onclick=()=>erase=true;
c.onpointerdown=()=>draw=true;
window.onpointerup=()=>draw=false;
c.onpointermove=e=>{
 if(!draw)return;
 const r=c.getBoundingClientRect();
 const x=Math.floor((e.clientX-r.left)/(r.width/64));
 const y=Math.floor((e.clientY-r.top)/(r.height/64));
 ctx.fillStyle=erase?'#ffffff':document.getElementById('color').value;
 ctx.fillRect(x,y,1,1);
};
document.getElementById('export').onclick=()=>{
 const a=document.createElement('a');
 a.href=c.toDataURL('image/png');
 a.download='skin.png';
 a.click();
};
document.getElementById('import').onchange=e=>{
 const f=e.target.files[0];
 if(!f)return;
 const img=new Image();
 img.onload=()=>{ctx.clearRect(0,0,64,64);ctx.drawImage(img,0,0,64,64);}
 img.src=URL.createObjectURL(f);
};