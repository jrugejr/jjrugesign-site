function paint(t){
const g=document.querySelector('canvas').getContext('2d')
function r(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
const ink='#121326',cream='#fff0bb',gold='#ffc257',red='#cb4839',aqua='#62ceb6'
g.setTransform(2,0,0,2,0,0)
let sky=g.createLinearGradient(0,0,0,44)
sky.addColorStop(0,['#242657','#432758','#292e59','#134460','#362e5e','#4c2450'][t])
sky.addColorStop(.65,'#bf545b');sky.addColorStop(1,'#ffac51')
r(0,0,252,53,sky)
for(let i=1;i<31;i++)r(i*53%251,i*i%24,1,1,'#ffc988')
for(let y=-16;y<=16;y++){let w=Math.round(Math.sqrt(265-y*y));if(y<6||y%3)r(207-w,22+y,2*w,1,y<0?cream:gold)}
for(let j=0;j<24;j++)r(j*73%250,17+(j*23%17),j%13+2,1,'#ef8d7680')
for(let x=0;x<252;x+=2)r(x,33+4*Math.sin(x/9+t)+3*Math.cos(x/5),2,14,'#783852')
for(let x=0;x<252;){
 const w=6+(x+t)%9,y=23+(x*7+t*11)%17
 r(x,y,w,44-y,'#37203d');r(x+1,y-2,3,2,'#37203d')
 for(let k=1;k<w-1;k+=3)r(x+k,y+2,1,2,k%2?gold:red)
 x+=w+1
}
r(0,41,252,12,ink)
for(let i=0;i<10;i++)r(i*27,49,14,1,'#a36761')
for(let x of [145,241]){r(x,10,2,31,ink);r(x-4,14,10,1,ink);r(x-3,12,1,2,ink);r(x+3,12,1,2,ink)}
for(let x=145;x<242;x++)r(x,14+5*Math.sin((x-145)*Math.PI/96),1,1,ink)
// Side-on panel van. Coordinates are native pixels on the 504px canvas.
g.save()
g.translate(149,5)
g.scale(.5,.5)
const blue='#2172b1',deep='#103571',glint='#4bb1e1',steel='#7f96b5',light='#d4e5ee'
function stroke(x,y,X,Y,c,w=1){
 const n=Math.max(Math.abs(X-x),Math.abs(Y-y),1)
 for(let k=0;k<=n;k++)r(x+(X-x)*k/n,y+(Y-y)*k/n,w,w,c)
}
function disc(x,y,n,c){for(let j=-n;j<=n;j++){let dx=Math.round(Math.sqrt(n*n-j*j));r(x-dx,y+j,dx*2+1,1,c)}}
r(1,77,171,3,'#09091c')
r(13,80,145,1,'#080915')
// Taper at the tail, stepped A pillar and descending bonnet.
for(let y=11;y<=70;y++){
 const l=y<14?17-(y-11)*2:y<40?12-Math.floor((y-14)/3):y<60?3:3+Math.floor((y-59)**2/11)
 const h=y<14?122+(y-11)*2:y<32?127+(y-14):y<39?146+3*(y-32):y<62?166:166-Math.floor((y-61)/2)
 r(l,y,h-l,1,ink)
 if(y>=13&&y<69)r(l+2,y,h-l-4,1,y<15?light:y<17?glint:y<48?blue:y<58?'#195492':deep)
}
stroke(126,15,143,32,glint,2);stroke(144,32,162,38,light)
r(7,48,155,2,'#0c356b')
r(8,46,151,2,glint)
r(9,51,87,2,gold);r(9,53,87,1,'#e37a37')
r(98,17,2,48,deep);stroke(98,17,103,13,deep)
r(99,65,19,1,ink);stroke(117,65,130,49,deep,2)
r(131,31,2,19,deep)
for(let y=0;y<18;y++){
 const w=18+Math.min(11,Math.max(0,y-2))
 r(103,16+y,w,1,ink)
 if(y>1&&y<16)r(105,16+y,w-4,1,y<6?'#365473':'#182940')
}
stroke(105,28,114,19,'#53789a',2);stroke(109,30,119,20,'#37597c',2)
r(104,36,9,3,ink);r(105,36,7,1,light)
r(132,30,5,6,ink);r(133,30,4,3,steel)
r(3,44,5,13,ink);r(4,45,3,4,gold);r(4,49,3,6,'#ff4936')
r(159,39,7,11,ink);r(160,40,5,6,cream);r(160,46,5,3,'#ff963e')
r(161,51,4,7,ink)
for(let x of [2,157]){r(x,59,13,7,ink);r(x+1,60,11,2,light);r(x+1,62,11,2,steel)}
for(let x of [34,142]){
 for(let y=-16;y<1;y++){
 const w=Math.round(Math.sqrt(268-y*y))
 r(x-w,68+y,w*2+1,1,y<-14?glint:ink)
 }
 r(x-14,67,29,4,ink)
 disc(x,68,12,ink);disc(x,68,10,'#28293a');disc(x,68,8,ink)
 disc(x,68,7,light);disc(x,68,6,steel);disc(x,68,3,deep)
 r(x-3,63,6,2,cream);r(x-1,66,3,3,light)
}
const letters={S:'01111100001000001110000010000111110',I:'1111111',G:'01111100001000010111100011000101111',N:'10001110011100110101100111001110001',A:'01110100011000111111100011000110001',R:'11110100011000111110101001001010001'}
const small={H:'HHVHH',A:'EHVHH',N:'HPLJH',D:'UHHHU',P:'UHUGG',I:'GGGGG',T:'V4444',E:'VGUGV'}
let pen=23
for(const ch of 'HAND PAINTED'){
 if(ch===' '){pen+=5;continue}
 for(let j=0;j<5;j++)for(let i=0;i<5;i++)if(parseInt(small[ch][j],32)&(16>>i))r(pen+i,20+j,1,1,cream)
 pen+=ch==='I'?2:6
}
for(let j=0;j<2;j++){
 let left=25
 for(const ch of 'SIGNS'){
  const bits=letters[ch],cols=bits.length/7
  for(let k=0;k<bits.length;k++){
   const y=Math.floor(k/cols)
   if(bits[k]==='1')r(left+(k%cols)*2+Math.floor((7-y)/3)+1-j,27+2*y+2-2*j,3,2,j?(y<3?cream:gold):ink)
  }
  left+=cols*2+4
 }
}
for(let x of [27,103])r(x,7,4,5,ink)
r(18,8,101,2,ink);r(18,8,101,1,steel)
r(16,0,108,8,ink);r(17,1,106,2,gold);r(17,5,106,2,'#d58c40')
for(let x=18;x<123;x+=10)r(x,3,2,3,'#edb15c')
for(let x of [27,106])r(x,0,3,9,'#ae463b')
g.restore()

// Proportional title lettering, independent of the van's script.
const title={...letters,W:[
 '1000001','1000001','1001001','1001001','1001001','1010101','0110110'
].join('')}
let x=8
for(const ch of 'SIGN WARS'){
 if(ch===' '){x+=6;continue}
 const bits=title[ch],cols=bits.length/7,step=ch==='W'?3:2.6
 for(const [w,h,color] of [[5,9,ink],[3,6,red],[3,4,null]]){
  for(let k=0;k<bits.length;k++)if(bits[k]==='1'){
   const row=Math.floor(k/cols)
   r(x+(k%cols)*step,11+row*4,w,h,color||(k<Math.floor(bits.length/2)?cream:gold))
  }
 }
 x+=Math.round((cols-1)*step)+6
}
}
