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
// Blue panel van
g.save()
g.translate(146,8)
g.scale(.5,.5)
const blue='#125396',deep='#082f64',glint='#4198da',steel='#8295ad',light='#e8ebdd'
function line(x,y,X,Y,c,w=1){let n=Math.max(Math.abs(X-x),Math.abs(Y-y),1);for(let i=0;i<=n;i++)r(x+(X-x)*i/n,y+(Y-y)*i/n,w,w,c)}
r(2,69,168,3,'#080915')
r(5,39,161,26,ink);r(10,16,142,23,ink)
for(let k=0;k<=22;k++){
 const left=10-Math.floor(k/6),right=153+Math.floor(k*.46)
 r(left,17+k,right-left,1,ink)
 r(left+2,18+k,right-left-4,1,blue)
}
r(11,17,140,2,glint);r(9,19,146,2,light)
r(7,39,157,24,blue);r(8,55,155,8,deep)
r(9,39,154,1,glint);r(8,41,154,1,deep)
// Forward-control cab, driver over the axle and glass almost to the nose.
r(96,21,52,39,deep);r(97,22,50,36,blue)
r(99,22,47,17,ink);r(101,24,43,13,'#223552')
r(101,24,43,3,'#4c6e8b')
for(let x of [108,131]){
 line(x,35,x+6,25,'#6686a0',2)
 line(x+5,35,x+11,25,'#435f7c')
}
r(112,22,4,16,ink);r(113,22,2,16,glint)
r(99,38,47,1,light)
for(let k=0;k<17;k++){
 const dx=Math.floor(k*.44)
 r(147,22+k,7+dx,1,ink)
 r(149+dx,22+k,3,1,'#46749a')
 r(153+dx,22+k,1,1,cream)
}
r(149,39,14,2,glint);r(161,40,3,16,steel)
r(100,42,9,3,ink);r(100,42,8,1,light)
line(148,42,153,34,ink,2);r(151,29,7,9,ink);r(152,30,5,6,steel);r(152,30,3,4,light)
r(9,61,153,1,steel);r(9,62,153,1,light)
r(6,42,4,12,ink);r(7,43,3,4,gold);r(7,47,3,6,'#ff4936')
r(151,44,13,12,ink);disc(157,48,5,steel);disc(157,48,4,cream);r(155,45,3,2,light)
r(155,52,6,2,'#ffa438');r(146,43,3,2,gold)
for(let x of [2,151]){r(x,56,17,6,ink);r(x+1,57,15,1,light);r(x+1,58,15,2,steel)}
function disc(x,y,n,c){for(let j=-n;j<=n;j++){let dx=Math.round(Math.sqrt(n*n-j*j));r(x-dx,y+j,dx*2+1,1,c)}}
for(let x of [34,130]){
 disc(x,61,14,deep);disc(x,61,13,ink);disc(x,61,11,'#282733');disc(x,61,9,ink)
 disc(x,61,8,cream);disc(x,61,7,steel);disc(x,61,6,ink);disc(x,61,5,steel)
 r(x-4,58,8,2,light);r(x-3,62,7,2,'#465269');r(x-3,63,2,1,cream)
}
const letters={S:'01111100001000001110000010000111110',I:'11111001000010000100001000010011111',G:'01111100001000010111100011000101111',N:'10001110011100110101100111001110001',W:'10001100011000110101101011101101010',A:'01110100011000111111100011000110001',R:'11110100011000111110101001001010001'}
r(11,21,83,32,deep);r(12,22,80,30,blue)
r(12,22,80,1,glint)
const small={H:'HHVHH',A:'EHVHH',N:'HPLJH',D:'UHHHU',P:'UHUGG',I:'V444V',T:'V4444',E:'VGUGV'}
let pen=16
for(const ch of 'HAND PAINTED'){
 if(ch===' '){pen+=5;continue}
 for(let j=0;j<5;j++)for(let i=0;i<5;i++)if(parseInt(small[ch][j],32)&(16>>i))r(pen+i,25+j,1,1,cream)
 pen+=6
}
for(let j=0;j<2;j++)for(let i=0;i<5;i++)for(let k=0;k<35;k++){
 const y=Math.floor(k/5)
 if(letters['SIGNS'[i]][k]==='1')r(16+i*14+(k%5)*2+Math.floor((7-y)/3)+1-j,32+2*y+2-2*j,3,2,j?(y<3?cream:gold):ink)
}
for(let x of [26,48,92,109])r(x,10,3,8,ink)
r(18,13,101,2,ink);r(18,13,101,1,steel)
r(16,5,113,8,ink);r(17,6,111,2,gold);r(17,10,111,2,'#d58c40')
for(let x=18;x<128;x+=10)r(x,7,2,4,'#edb15c')
for(let x of [27,106])r(x,5,3,9,'#ae463b')
g.restore()

let x=7
for(let ch of 'SIGN WARS'){
 if(ch===' '){x+=6;continue}
 const bits=letters[ch]
 for(let k=0;k<35;k++)if(bits[k]==='1')r(x+k%5*2.6,11+Math.floor(k/5)*4,5,9,ink)
 for(let k=0;k<35;k++)if(bits[k]==='1')r(x+k%5*2.6,11+Math.floor(k/5)*4,3,6,red)
 for(let k=0;k<35;k++)if(bits[k]==='1')r(x+k%5*2.6,11+Math.floor(k/5)*4,3,4,k<17?cream:gold)
 x+=16
}
}
