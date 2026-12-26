const $=id=>document.getElementById(id),dlg=$('modal'),key='jj-sign-wars-v1'
let best=null,s
try{s=JSON.parse(localStorage.getItem(key));best=JSON.parse(localStorage.getItem(key+'best'))}catch{}
s??=start()
updateRun(s)
let item=0,qty=1,sell=false
const price=amount
function fraction(n){
 const units=Math.floor(n)
 return (units||n===0?String(units):'')+['','¼','½','¾'][Math.round((n-units)*4)]
}
const vanSize=n=>fraction(n)+(n<=1?' space':' spaces')
function duration(h){
 const mins=Math.round(h*60)
 if(mins<60)return mins+' min'
 return mins%60?Math.floor(mins/60)+'h '+mins%60+'m':mins/60+' h'
}
const act=(id,label,main=false,no=false)=>`<button class="key ${main?'primary':''}" data-a="${id}" ${no?'disabled':''}>${label}</button>`
const option=(a,n,right,detail,no=false)=>`<button class=option data-a="${a}" ${no?'disabled':''}><strong>${right}</strong><h3>${n}</h3><small>${detail}</small></button>`
const pair=(a,b)=>'<div class=flex><span>'+a+'</span><b>'+b+'</b></div>'
function panel(title,body,lock=false){
 dlg.innerHTML='<div class="flex top"><h2>'+title+'</h2>'+(lock?'':'<button class=tiny data-a=close>Close ×</button>')+'</div>'+body
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
}
const recordsKey=key+'-records'
let records
try{records=JSON.parse(localStorage.getItem(recordsKey))}catch{}
if(!records){
 const legacy=Number.isFinite(best)&&!(s.end&&s.cash-s.debt===best)
 records={scores:legacy?[{score:best}]:[],earned:{}}
}
function badges(){
 const high=Math.max(0,best??0)
 return [
 ['First coat','Sell your first sign',s.sold,1],
 ['Stack attack','Carry 40 showcards at once',s.bags[0].length,40],
 ['Double trouble','Carry two mechanical signs at once',s.bags[7].length,2],
 ['Roadside royalty','Find five free signs in one run',s.found||0,5],
 ['Clipboard crusher','Win three arguments in one run',s.won,3],
 ['Fully loaded','Upgrade the roof rack twice',s.rack,2],
 ['Century club','Sell 100 signs in one run',s.sold,100],
 ['Sign factory','Sell 250 signs in one run',s.sold,250],
 ['Free & clear','Pay off the loan',Number(!s.debt||high>0),1],
 ['Five figures','Finish with a $10,000 net score',high,10000]
 ]
}
const dateLabel=t=>new Date(t).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})
function tally(){
 const now=Date.now()
 if(s.end&&!s.ranked){
  records.scores.unshift({score:s.cash-s.debt,sold:s.sold,date:now})
  records.scores.sort((a,b)=>b.score-a.score)
  records.scores.length=Math.min(10,records.scores.length)
  s.ranked=true
 }
 s.awards??=[]
 for(const [title,,n,target] of badges()){
  if(n>=target&&!records.earned[title]){
   records.earned[title]=now;s.awards.push(title)
  }
 }
 $('total').textContent=Object.keys(records.earned).length+'/'+badges().length+' ›'
 try{localStorage.setItem(recordsKey,JSON.stringify(records))}catch{}
}
function hall(awards){
 const tabs='<div class=flex>'+act('hall','Top 10',!awards)+act('awards','Achievements',awards)+'</div>'
 const scores=records.scores.map(({date,score,sold},i)=>
  '<div class=medal>'+pair('#'+String(i+1).padStart(2,'0'),price(score))+'<small>'+(date?dateLabel(date)+' · '+sold+' sold':'Previous best · before tracking')+'</small></div>').join('')
 const medals=badges().map(([title,info,n,target])=>{
  const won=records.earned[title],value=Math.min(n,target)
  return '<div class=medal><div class=flex><h3 class="'+(won?'gold':'')+'">'+(won?'★ ':'☆ ')+title+'</h3><small class="'+(won?'mint':'')+'">'+(won?'Unlocked':target===1?'Locked':value+'/'+target)+'</small></div><small>'+info+'</small>'+(won?'':'<progress aria-label="'+title+'" max="'+target+'" value="'+value+'"></progress>')+'</div>'
 }).join('')
 panel('Hall of fame',tabs+(awards?medals:scores||'<p>Finish a 30-day run to set your first score.</p>')+'<p><small>Saved in this browser · '+(awards?'Unlocks carry over to new runs.':'Ranked by net score after settling up.')+'</small></p>'+(s.end?'<div class=flex>'+act('result','Back to results')+'</div>':''),s.end)
}

function render(){
 if(s.end&&(best===null||s.cash-s.debt>best))best=s.cash-s.debt
 tally()
 try{localStorage.setItem(key,JSON.stringify(s));localStorage.setItem(key+'best',JSON.stringify(best))}catch{}
 paint(s.town)
 $('stats').innerHTML=[['CASH',price(s.cash),'mint'],['DEBT',price(s.debt),'red'],[s.helper?'TIME +'+fraction(s.helper):s.left<=4-s.kit?'OT':'TIME',duration(s.left),s.left<=4-s.kit?'red':'gold'],['VAN',fraction(space(s))+'/'+capacity(s),'blue']].map(([label,v,c])=>'<div class='+c+'><small>'+label+'</small>'+v+'</div>').join('')
 $('town').innerHTML='<h1>'+towns[s.town][0]+'</h1><span class=gold>DAY '+s.day+' / 30</span>'
 const e=news[s.event]
 $('news').innerHTML=s.day===30&&!(e?.length>2)?'Last call! Sell up and settle your tab.':e?e[0]+' · '+e[1]+'<small>Today only · Already in '+(e.length>2?'SELL':'MAKE')+' prices</small>':towns[s.town][1]+' · ★ Local favorites'
 const free=capacity(s)-space(s)
 $('market').innerHTML=products.map(([name,,,time,slots],i)=>{
 let [m,v]=s.prices[i],n=s.bags[i].length
 return `<button class=row data-a="item${i}"><span>${name}${preferred(s.town,i)?' <em>★</em>':''}<small class="needs"><span class="${time>shopHours(s)?'red':''}">${duration(time)}</span> · <span class="${slots>free?'red':''}">${vanSize(slots)}</span></small></span><span class=blue>${s.day===30?'—':price(m)}</span><span class=mint>${price(v)}</span><span class="${n?'gold':''}">${n}${dry(s,i)<n?'*':''}</span><span class=arr>›</span></button>`}).join('')
 $('road').textContent=s.day===30?'Finish':'Travel ›'
 $('msg').textContent=s.log||'Pay off $5,000 in 30 days. Tap a sign.'
 $('best').textContent=best===null?'GET RICH OR DRY TRYING':'BEST '+price(best)
 $('find').hidden=!s.find
 if(s.check)inspection()
 else if(s.find?.open)showFind()
 else if(s.end)results()
}
function done(){dlg.close();render()}
function forecast(s,time,n){
 const groups={}
 for(let i=1;i<=n;i++){
  const pct=risk(s,time*i)
  groups[pct]=(groups[pct]||0)+1
 }
 const text=Object.entries(groups).map(([pct,count])=>count+' at '+pct+'%').join(' · ')
 return '<p class="'+(risk(s,time*n)?'red':'mint')+'">Ruin risk per sign · '+text+'</p>'
}
function tradePanel(){
 const [name,,base,time,slots]=products[item],max=maxQty(s,item,sell),bag=s.bags[item],ready=dry(s,item)
 qty=Math.min(Math.max(1,qty),max)
 const value=s.prices[item][+sell],cost=bag.slice(0,qty).reduce((sum,b)=>sum+b.cost,0)
 const reason=sell?(bag.length?'Wet signs dry after travel.':'No signs in the van.'):s.day===30?'No drying time left.':time>shopHours(s)?'Out of shop hours.':slots+space(s)>capacity(s)?'Not enough van space.':'Not enough cash.'
 const tip=sell?'Net '+price(qty*value-cost)+' after materials.':duration(qty*time)+' · '+vanSize(qty*slots)+' · Sell tomorrow.'
 const likes=towns.filter((t,i)=>preferred(i,item)).map(t=>t[0]).join(', ')
 panel(name,`<p>${duration(time)} each · ${vanSize(slots)} · Guide price ${price(base)}</p><small>IN DEMAND · ${likes}</small>
 <div class=block>${pair('Ready / wet',ready+' / '+(bag.length-ready))}${pair('Cash on hand',price(s.cash))}</div>
 <div class=flex><h3>${sell?'Selling':'Making'} · ${price(value)} each</h3>
 ${sell?(s.day<30?'<button class=tiny data-a=make>Make instead</button>':''):(ready?'<button class=tiny data-a=sell>Sell instead</button>':'')}</div>
 ${max>1?`<div class=flex>${act('minus','−',false,qty<=1)}<span id=qty>${qty}</span>${act('plus','+',false,qty>=max)}${act('max',sell?'All':'Max',false,qty>=max)}</div>`:''}
 <p>${max?tip:reason}</p>${!sell&&max?pair('Time left',duration(s.left)+(s.helper?' + '+duration(s.helper)+' help':''))+forecast(s,time,qty):''}<div class=flex>${act('trade',(sell?(qty===max&&max>1?'Sell all ':'Sell '):'Make ')+qty+' · '+price(value*qty),true,!max)}</div>`)

}
function showFind(){
 const data=finds[s.find.id],free=capacity(s)-space(s)
 const choice=k=>{
  const [i,n,h]=data[k],slots=n*products[i][4]
  const block=slots>free?'Make room first':h>s.left?'Not enough hours':''
  const details=vanSize(slots)+' · '+(h?h+' h repair':'Ready to load')+' · '+(block||'Guide '+price(products[i][2]*n))
  return option('take'+k,n+' × '+products[i][0],'FREE',details,!!block)
 }
 panel(data[0],'<p class=gold>★ ROADSIDE FIND</p><p>'+data[1]+'</p><div class=block>'+pair('Van space left',fraction(free))+pair('Shop hours',duration(s.left))+'</div><p>Pick one lot. Sell it at your next stop.</p>'+choice(2)+choice(3)+'<p><small>Need room? Sell some stock, then tap ★ Find before leaving town.</small></p><div class=flex>'+act('later','Back to market')+'</div>',true)
}
function inspection(){
 panel('Code enforcement',`<p>A white municipal SUV pulls up beside your van. Out comes the clipboard.</p>
 <div class=block>${pair('Their confidence',s.check.confidence+'/8')}${pair('Your patience',s.patience+'/10')}</div>
 <p class=gold>${s.check.reply}</p>
 ${option('argue',s.binder?'Quote the binder':'Argue the code',s.binder?'−4 to 6':'−2 to 4','Lose 1–3 patience if they push back. At zero, pay up to $220 and lose 2 hours.')}
 ${option('flee','Drive away','−3 h','No fine. No questions. Just floor it.')}
 ${option('pass','IOAFS',s.ioafs?'1 left':'Used','It’s only a f*cking sign. Ends the encounter.',!s.ioafs)}`,true)
}
function bank(){
 panel('Bank & loan',pair('Cash',price(s.cash))+pair('Savings · +0.5% daily',price(s.bank))+pair('Debt · +1% daily',price(s.debt))+pair('Next interest charge',price(interest(s.debt)))+
 '<p>Enter an amount or leave blank for the maximum.</p><input type=number min=1 step=1 inputmode=numeric id=sum aria-label="Dollar amount" placeholder="Maximum"><p id=error class=red></p><div class=flex>'+act('pay','Pay debt',true,!s.debt||!s.cash)+act('save','Deposit',false,!s.cash)+act('withdraw','Withdraw',false,!s.bank)+'</div>')
}
function results(){
 panel(s.debt?'Still on the hook':'Free & clear',`<p>${s.debt?'The old timer kept your favorite mahl stick.':'The van’s yours. So is every dollar left in it.'}</p>
 <div class=block>${pair('Net score',price(s.cash-s.debt))}${pair('Best run',price(best))}${pair('Signs sold',s.sold)+pair('Ruined in overtime',s.ruined)+pair('Free signs found',s.found||0)}${pair('Inspections',s.visits)}${pair('Arguments won',s.won)}</div><p>All inventory sold and savings applied to the loan.</p><div id=won></div><div class=flex>${act('hall','Top 10')}${act('awards','Achievements')}</div><div class=flex>${act('new','Play again',true)}</div>`,true)
 if(s.awards.length)$('won').textContent='★ Unlocked this run · '+s.awards.join(' · ')
}
function action(a){
 if(a==='hall'||a==='awards'){hall(a==='awards');return}
 if(a==='result'&&s.end){results();return}
 if(a==='new'){s=start();done();return}
 if(s.end)return
 if(s.check){if(['argue','pass','flee'].includes(a)){inspect(s,a);if(s.check)render();else done()}return}
 if(a==='find'&&s.find){showFind();return}
 if(s.find&&a==='later'){s.find.open=false;done();return}
 if(a==='take2'||a==='take3'){if(loadFind(s,Number(a.slice(-1))))done();return}
 if(a==='close'){dlg.close();return}
 if(a.startsWith('item')){item=+a.slice(4);sell=s.day===30||dry(s,item)>0;qty=sell?dry(s,item):1;tradePanel();return}
 if(a==='make'||a==='sell'){sell=a==='sell';qty=sell?dry(s,item):1;tradePanel();return}
 if(['minus','plus','max'].includes(a)){qty=a==='max'?999:qty+(a==='plus'?1:-1);tradePanel();return}
 if(a==='trade'){trade(s,item,sell,qty);done();return}
 if(a==='jobs'){
 const [name,time,,desc]=gigs[s.job.id]
 panel('Local commission','<p class=gold>'+towns[s.town][0]+'</p><h2>'+name+'</h2><p>'+desc+'</p>'+pair('Time required',time+' h')+pair('Take-home pay',price(s.job.pay))+'<p>Paid immediately. One local job per day.</p><div class=flex>'+act('work',s.job.done?'Already completed':s.left<time?'Not enough hours':'Take job',true,s.job.done||s.left<time)+'</div>');return
 }
 if(a==='work'){job(s);done();return}
 if(a==='shop'){panel('The paint shack',pair('Cash',price(s.cash))+pair('Patience',s.patience+'/10')+pair('Safe hours left',duration(Math.max(0,s.left-4+s.kit)))+pair('Apprentice',duration(s.helper))+pair('Permit',s.permit>=s.day?'Through day '+s.permit:'None')+upgrades(s).map(([n,d,c,l],i)=>option('buy'+i,n,l?'—':price(c),d,l||c>s.cash)).join(''));return}
 if(a.startsWith('buy')){buy(s,+a.slice(3));done();return}
 if(a==='bank'){bank();return}
 if(['pay','save','withdraw'].includes(a)){
 let limit=a==='withdraw'?s.bank:a==='pay'?Math.min(s.cash,s.debt):s.cash,n=$('sum').value===''?limit:Number($('sum').value)
 if(!Number.isSafeInteger(n)||n<1||n>limit){$('error').textContent='Use whole dollars from $1 to '+price(limit)+'.';return}
 money(s,a,n);done();return
 }
 if(a==='road'){
 if(s.day===30){panel('Settle up?','<p>This sells all signs at today’s rates, withdraws savings and pays the loan. Finish any local work first.</p>'+pair('Projected score',price(s.cash+s.bank-s.debt+s.bags.reduce((n,b,i)=>n+b.length*s.prices[i][1],0)))+'<div class=flex>'+act('finish','Settle up',true)+'</div>');return}
 panel('Hit the road',(s.find?'<p class=gold>Leaving now passes up the free lot in town.</p>':'')+'<p>Sleep 8 hours. Signs dry and prices change. The drive comes out of tomorrow’s 16 hours. Interest adds '+price(interest(s.debt))+' to your debt.</p>'+towns.map(([town,,x,y],i)=>i===s.town?'':option('go'+i,town,drive(s.town,i)+' h drive', (16-drive(s.town,i))+' h left · '+products[x][0]+' · '+products[y][0])).join(''));return
 }
 if(a.startsWith('go')){travel(s,+a.slice(2));done();return}
 if(a==='finish'){finish(s);done();return}
 if(a==='restart'){panel('Start over?','<p>Your current run will be lost. Your high score stays.</p><div class=flex>'+act('new','New run',true)+'</div>');return}
 if(a==='help')panel('30 days to pay up',`<p>You owe a retired walldog <b>$5,000</b>. You’ve got $700, a blue van and a ladder that rattles at every stoplight.</p>
 <p><b>1 · Make.</b> You get 16 waking hours for driving, jobs, repairs and painting. Each row shows hours and van space per sign. Red means you’re short on that resource. Four showcards take one hour and one van space. Tap a sign. Pay the material cost and spend shop hours. QTY counts what’s in the van. An asterisk means some paint is still wet.</p>
 <p><b>Overtime.</b> Each sign finishing after hour 12 has a 5% chance of ruin, rising to 10% after hour 14. Ruined signs cost time and materials. Each brush upgrade pushes both thresholds back an hour. Lighting and gas station coffee each halve risk and stack. The apprentice paints first without using your time. Unused help expires at bedtime.</p>
 <p><b>2 · Travel.</b> Pick a town with a taste for your work. Stars mark local favorites. Offers vary, so a good price is never guaranteed. Each trip ends the day. Sleep 8 hours, then spend 1–3 hours driving.</p>
 <p><b>3 · Sell.</b> Tap a sign to sell all dry stock of that type. Tap − to sell fewer. Older pieces sell first. Check net earnings before you commit.</p>
 <p><b>Roadside finds.</b> Sometimes a local offers free inventory. Pick one lot or leave it behind. Some pieces take repair time. Use ★ Find to return before traveling.</p>
 <p><b>Need cash?</b> Job pays on the spot. Shop upgrades your van and tools. A permit keeps inspectors away. IOAFS gets you out of trouble once per run.</p>
 <p><b>Bank.</b> Debt grows 1% each trip, rounded up. Savings earn 0.5%, rounded down. Pay early to save interest.</p>
 <p><b>Day 30.</b> Finish sells your stock and settles your tab. Clear the debt to win. Your score is what’s left. Progress saves in this browser.</p>`)
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled)action(b.dataset.a)})
dlg.addEventListener('cancel',e=>{if(s.end){e.preventDefault();results()}else if(s.check)e.preventDefault();else if(s.find?.open){e.preventDefault();action('later')}})
render()
