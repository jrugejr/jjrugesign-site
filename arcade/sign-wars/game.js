const products=[
 ['Showcards',5,24,0.25,0.25],['Snapper specials',10,46,1,1],['Menu boards',25,78,2,1],['Sandwich boards',40,122,2,2],['Faux antiques',50,178,3,2],['Shop signs',100,285,4,3],['Reverse glass',125,390,5,2],['Mechanical signs',500,1210,8,5]
]
const towns=[
 ['Brush Creek','Factory gates & lunch counters',3,5],
 ['Gilded Heights','Old money, older buildings',4,6],
 ['Pounce Junction','Truck stops & roadside diners',1,2],
 ['Smalt Beach','Boardwalks & bait shops',2,3],
 ['New Helvetica','Corporate hellscape',0,6],
 ['Dead Letter Gulch','Route 66 kitsch',4,7]
]
const gigs=[
 ['Window splash',2,58,'Paint SALE across a window that already says SALE.'],
 ['Truck lettering',4,145,'Two doors. Four phone numbers. One very proud plumber.'],
 ['Wall lettering',6,240,'A ghost sign needs a fresh coat of yesterday.'],
 ['Gold leaf job',8,435,'The dentist wants real gold. His name has eighteen letters.'],
 ['Quick touch-up',1,27,'Fix the missing L in PUBLIC LIBRARY. Please hurry.']
]
const news=[
 ['County fair rolls in','Showcards & snappers ×3',0,1],
 ['Preservation grant','Antiques & reverse glass ×2',4,6],
 ['Brewery grand opening','Menu & sandwich boards ×2',2,3],
 ['A casino needs a moving sign','Mechanical signs ×2',7],
 ['Main Street makeover','Shop signs ×2',5],
 ['Old-timer retires','Material costs halved'],
 ['Vinyl plotter sale','Showcards & snappers halved',0,1],
 ['Enamel shortage','Material costs up 40%']
]
const rand=n=>Math.floor(Math.random()*n)
const amount=(n)=>'$'+n.toLocaleString('en-US')
function start(){
 const s={balanceVersion:2,day:1,town:0,cash:700,debt:5000,bank:0,bags:products.map(()=>[]),rack:0,kit:0,binder:false,permit:0,patience:10,ioafs:1,visits:0,won:0,sold:0,log:'',end:false}
 market(s);return s
}
const space=s=>s.bags.reduce((sum,b,i)=>sum+b.length*products[i][4],0)
const capacity=s=>10+s.rack*5
const hours=s=>10+s.kit*2
const interest=debt=>Math.ceil(debt/100)
function updateRun(s){
 if(s.balanceVersion===2)return
 if(!s.end)s.left+=2
 s.balanceVersion=2
}
const dry=(s,i)=>s.bags[i].filter(x=>x.day<s.day).length
const preferred=(t,i)=>towns[t].slice(2).includes(i)
function market(s){
 s.left=hours(s);s.event=s.day===1?5:rand(10)
 s.prices=products.map(([,cost,base],i)=>{
 const hot=!!news[s.event]?.slice(2).includes(i)
 let ask=base*(.10+rand(97)/100)*(preferred(s.town,i)?1.55:1)*(hot?(s.event===6?.5:s.event===0?3:2):1)
 return [Math.max(1,Math.round(cost*(.6+rand(81)/100)*(s.event===5?.5:s.event===7?1.4:1))),Math.round(ask)]
 })
 let g=s.day===1?1:rand(gigs.length)
 s.job={id:g,pay:Math.round(gigs[g][2]*(.75+rand(71)/100)),done:false}
 s.check=null
 if(s.day>1&&rand(100)<24){
 s.visits++
 if(s.permit>=s.day)s.log='Permit accepted. The inspector waves you through.'
 else s.check={confidence:8,reply:'“Got a permit for that?”'}
 }
}
function maxQty(s,i,sell){
 const [,,,time,slots]=products[i]
 return sell?dry(s,i):s.day===30?0:Math.min(Math.floor(s.left/time),Math.floor(s.cash/s.prices[i][0]),Math.floor((capacity(s)-space(s))/slots))
}
function trade(s,i,sell,n){
 if(s.check||s.end||!Number.isInteger(n)||n<1||n>maxQty(s,i,sell))return false
 const total=n*s.prices[i][+sell]
 if(sell){
 const spent=s.bags[i].splice(0,n).reduce((a,c)=>a+c.cost,0)
 s.cash+=total;s.sold+=n;s.log='Sold '+n+' · '+(total>=spent?'+':'−')+amount(Math.abs(total-spent))+' net.'
 }else{
 s.cash-=total;s.left-=products[i][3]*n
 for(let j=0;j<n;j++)s.bags[i].push({day:s.day,cost:s.prices[i][0]})
 s.log='Painted '+n+'. Dry tomorrow.'
 }
 return true
}
function job(s){
 if(s.end||s.check||s.job.done||s.left<gigs[s.job.id][1])return
 s.job.done=true;s.cash+=s.job.pay;s.left-=gigs[s.job.id][1];s.log='Commission paid +'+amount(s.job.pay)+'.'
}
function travel(s,t){
 if(s.day>=30||s.end||s.check||t===s.town||!towns[t])return
 s.day++;s.town=t;s.debt+=interest(s.debt);s.bank=Math.floor(s.bank*1005/1000)
 s.log='Arrived in '+towns[t][0]+'.';market(s);roadside(s)
}
function money(s,action,n){
 if(s.check||s.end||!Number.isSafeInteger(n)||n<=0)return
 if(action==='pay'&&n<=s.cash&&n<=s.debt){s.cash-=n;s.debt-=n;s.log=s.debt?'Paid '+amount(n)+' toward the debt.':'Debt cleared! Build your nest egg.'}
 if(action==='save'&&n<=s.cash){s.cash-=n;s.bank+=n;s.log='Deposited '+amount(n)+'.'}
 if(action==='withdraw'&&n<=s.bank){s.cash+=n;s.bank-=n;s.log='Withdrew '+amount(n)+'.'}
}
function upgrades(s){return [
 ['Roof rack','+5 van spaces',250*(1+s.rack),s.rack>=2],
 ['Better brushes','+2 hours per day, starting now',450*(1+s.kit),s.kit>=2],
 ['Code binder','Stronger arguments at inspections',300,s.binder],
 ['City Hall permit','Covers the next 5 travel days',180,s.permit>=s.day||s.day===30],
 ['Diner coffee','Restore all 10 patience',40,s.patience===10]
]}
function buy(s,i){
 const [name,,cost,locked]=upgrades(s)[i]
 if(s.check||s.end||s.cash<cost||locked)return
 s.cash-=cost
 if(i===0)s.rack++
 if(i===1){s.kit++;s.left+=2}
 if(i===2)s.binder=true
 if(i===3)s.permit=s.day+5
 if(i===4)s.patience=10
 s.log=name+' purchased.'
}
function inspect(s,a){
 if(!s.check)return
 if(a==='pass'&&s.ioafs){s.ioafs--;s.log='It’s only a f*cking sign. The inspector agrees.'}
 else if(a==='flee'){s.left=Math.max(0,s.left-3);s.log='Escaped in the van. Lost 3 hours.'}
 else if(a==='argue'){
 const roll=2+rand(3)+(s.binder?2:0)
 s.check.confidence-=roll
 if(s.check.confidence<=0){s.won++;s.log='Case dismissed. The clipboard retreats.'}
 else{
 const hit=1+rand(3);s.patience=Math.max(0,s.patience-hit)
 if(s.patience){s.check.reply=['“Wrong shade of beige.”','“That’s a mural by definition.”','“You need form 12-B.”'][rand(3)]+' You lost '+hit+' patience.';return}
 const fine=Math.min(s.cash,220);s.cash-=fine;s.patience=5;s.left-=2;s.log='Fined '+amount(fine)+'. Lost 2 hours. Patience reset to 5.'
 }
 }else return
 s.check=null
}
function finish(s){
 if(s.end||s.check||s.day!==30)return
 for(let i=0;i<products.length;i++)trade(s,i,true,dry(s,i))
 const paid=Math.min(s.cash+s.bank,s.debt)
 s.cash+=s.bank-paid;s.bank=0;s.debt-=paid;s.end=true
}
// One roadside stop at a time. Stock tuples are [product, quantity, repair hours].
const finds=[
 ['Estate sale','An old walldog’s daughter spots the ladder on your van. “Dad would want these back on the street. Take a stack before my brother makes a coffee table.”',[0,4,0],[4,1,1]],
 ['Last call at the diner','The new owner wants QR codes on every table. The cook points at the old boards by the register. “Take your pick.”',[2,2,0],[3,1,0]],
 ['A snapper skips town','A painter flags you down at the bus depot. “Apparently you can’t check a six-foot sign as luggage.”',[1,3,0],[5,1,2]],
 ['The county fair packs up','The carnival has already left. The groundskeeper is holding a stack of prize cards and a sign advertising the world’s smallest horse. It’s a very large sign.',[0,3,0],[3,2,1]],
 ['Free to a good home','A retired gilder is clearing a bench. “That pane survived three moves and a divorce. Wrap it in something better than a damn newspaper.”',[6,1,2],[1,2,0]],
 ['The arrow still blinks','A motel owner offers you the old VACANCY sign. The arrow points straight down and the motor sounds like a coffee grinder. There’s a smaller sign, too.',[7,1,5],[4,1,0]]
]
function roadside(s){
 s.find=null
 const seen=s.seenFinds||[]
 if(s.day<2||s.day>=30||s.check||seen.length>=3||s.day-(s.lastFind||-1)<3)return
 const estate=s.event===5&&!seen.includes(0)
 if(!estate&&rand(100)>=14)return
 const pool=[1,2,3,4].filter(i=>!seen.includes(i))
 const id=estate?0:(!seen.includes(5)&&rand(10)===0?5:pool[rand(pool.length)])
 s.find={id,open:true}
 s.seenFinds=[...seen,id];s.lastFind=s.day
}
function loadFind(s,index){
 if(!s.find||s.end||s.check||![2,3].includes(index))return false
 const [i,count,time]=finds[s.find.id][index]
 if(s.left<time||capacity(s)-space(s)<products[i][4]*count)return false
 s.left-=time
 for(let n=0;n<count;n++)s.bags[i].push({day:s.day,cost:0})
 s.find=null;s.found=(s.found||0)+count
 s.log='Loaded '+count+' free. Sell next stop.'
 return true
}
