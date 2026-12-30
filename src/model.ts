export type Task={id:string,title:string,owner:number,due:number,done:number,ping:number,from?:number,habit?:Habit,steps?:number[],windmillAt?:number,spent?:number}
export type Award={slot:number,date:string,at:number,title:string,name:string,id:string}
export type AtlasData={awards:Award[],acquiredAt:number[],placedAt:number[]}
export type Board=AtlasData&{layout:number[],items:Task[],side:number,code:string,people:{slot:number,name:string,island:string,spent?:number}[]}
export function change(items:Task[],side:number,act:string,id:string,title:string,due:number,now:number){
 if(act==='add' && typeof title==='string' && title.trim() && title.length<=80 && Number.isSafeInteger(due) && due>now && due<now+366*86400000 && items.length<1000)
 return [...items,{id:crypto.randomUUID(),owner:side,title:title.trim(),due,done:0,ping:0}]
 const t=items.find(i=>i.id===id)
 if(!t||t.steps)return null
 if(t.habit && (act!=='ping'||t.habit.retired||rhythm(t.habit,day(now)).met||t.habit.pace==='free'))return null
 if(act==='check' && t.owner===side)t.done=t.done?0:now
 else if(act==='ping' && t.owner!==side && !t.done && now-t.ping>=3600000){t.ping=now;t.from=side}
 else return null
 return items
}

export type Pace='daily'|'week'|'month'|'free'
export type Habit={quota?:number,pace?:Pace,days?:number,since?:string,goals?:Record<string,number>,goal:number,unit:string,logs:Record<string,number>,retired?:boolean}
export const day=(ms:number)=>new Date(ms+9*3600000).toISOString().slice(0,10)
export function target(h:Habit,date:string){
 const key=Object.keys(h.goals??{}).sort().reverse().find(d=>d<=date)
 return key?h.goals![key]:h.goal
}
// Placement order determines the number of open districts. The island is separate.
export function atlasData(raw:string|null):AtlasData&{plots:number[]}{
 const saved=JSON.parse(raw||'{}')
 return {plots:saved.plots??[],awards:saved.awards??[],acquiredAt:saved.acquiredAt??[],placedAt:saved.placedAt??[]}
}
export const district=(count:number)=>Math.floor(count/3)
export const price=(index:number)=>index<0?0:3*(index+1)+Math.floor(index/3)*2
export const sharedStars=(items:Task[])=>stamps(items.filter(t=>!t.steps))
export const titleOf=(i:number)=>i<0?'かざぐるま':['花壇','噴水','ベンチ','キャンプ場','みんなの家','果樹','灯台','キノコの家','時計台'][i%9]
export const zoneName=(n:number)=>['湖畔の広場','木もれびの森','夕焼けの岬','さくらの丘','雪あかりの庭'][n%5]+(n>=5?' '+(Math.floor(n/5)+1):'')
export function placeItem(state:AtlasData&{plots:number[]},index:number,pos:number,now:number){
 const plots=state.plots
 if(!Number.isSafeInteger(index)||!Number.isSafeInteger(pos)||index<0||index>plots.length||pos<0||district(index)!==district(pos))return false
 const other=plots.indexOf(pos)
 if(index===plots.length){
  if(other!==-1||!state.acquiredAt[index])return false
  state.placedAt.push(now)
 }
 if(plots[index]===pos)return false
 if(other!==-1)plots[other]=plots[index]
 plots[index]=pos
 return true
}
export const stamps=(items:Task[])=>items.reduce((n,t)=>n+(t.steps?t.steps.length:t.habit?Object.entries(t.habit.logs).filter(([d,v])=>v>=target(t.habit!,d)).length:Number(!!t.done)),0)
export function record(items:Task[],side:number,input:any,now:number){
 const {act,id,title,unit,goal,value}=input
 const valid=(v:number)=>Number.isInteger(v)&&v>=0&&v<=99999
 const pace=input.pace??(act==='habit'?'daily':undefined)
 const quota=input.quota
 if(quota!==undefined&&(!valid(quota)||!quota||!['week','month'].includes(pace)||goal!==1))return null
 const days=quota!==undefined?1:pace==='month'||pace==='week'?input.days:1
 if(pace!==undefined&&(!['daily','week','month','free'].includes(pace)||!Number.isInteger(days)||days<1||days>(pace==='week'?7:28)))return null
 if(act==='habit'){
  if(typeof title!=='string'||!title.trim()||title.length>40||typeof unit!=='string'||!unit.trim()||unit.length>8||!valid(goal)||!goal||items.length>=1000)return null
  return [...items,{owner:side,id:crypto.randomUUID(),title:title.trim(),done:0,ping:0,due:0,habit:{pace,days,quota,since:day(now),goal,unit:unit.trim(),logs:{}}}]
 }
 const task=items.find(t=>t.id===id&&t.owner===side)
 const h=task?.habit
 if(!h||h.retired)return null
 if(act==='editHabit'){
  if(typeof title!=='string'||!title.trim()||title.length>40||!valid(goal)||!goal)return null
  task!.title=title.trim()
  if(pace!==undefined)Object.assign(h,{pace,days,quota})
  h.goals={...h.goals,[day(now)]:goal}
 }else if(act==='retire')h.retired=true
 else if(act==='log'&&valid(value)&&typeof input.date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(input.date)
 &&input.date<=day(now)&&input.date>=(h.since||'2026-12-30')&&Number.isFinite(Date.parse(input.date))&&day(Date.parse(input.date))===input.date)h.logs[input.date]=value
 else return null
 return items
}

// The welcome record ID is the permanent island ID for this membership.
export function welcome(owner:number,now:number):Task {
 return {id:crypto.randomUUID(),owner,title:'はじめの一歩',due:0,ping:0,done:0,steps:[now]}
}
// Adapted from koh0920/panopark server.js. Souvenirs survive undo.
export function award(state:AtlasData,items:Task[],side:number,name:string,input:{act:string,id:string,date?:string},now:number){
 const t=items.find(t=>t.owner===side&&t.id===input.id&&!t.steps)
 if(!t||!['check','log','editHabit'].includes(input.act))return
 const date=input.act==='log'?input.date!:day(now)
 const done=t.habit?(t.habit.logs[date]||0)>=target(t.habit,date):!!t.done
 if(done&&!state.awards.some(a=>a.slot===side&&a.date===date)){
   state.awards.push({slot:side,date,at:now,title:t.title,name,id:t.id})
   const island=items.find(i=>i.steps&&i.owner===side)
   if(island&&!island.windmillAt)island.windmillAt=now
 }
 const score=sharedStars(items)
 while(score>=price(state.acquiredAt.length))state.acquiredAt.push(now)
}
export function activity(items:Task[]){
 const counts=new Map<string,number>()
 function add(date:string){counts.set(date,(counts.get(date)||0)+1)}
 for(const t of items){
   if(t.steps)continue
   if(t.habit){for(const [d,v] of Object.entries(t.habit.logs))if(v>0)add(d)}
   else if(t.done)add(day(t.done))
 }
 return counts
}

export function rhythm(h:Habit,date:string){
 const monthly=h.pace==='month',weekly=h.pace==='week'
 const start=monthly?date.slice(0,8)+'01':weekly?day(Date.parse(date)-(new Date(date).getUTCDay()+6)%7*86400000):date
 const count=Object.entries(h.logs).reduce((n,[d,v])=>d>=start&&d<=date?n+v:n,0)
 // Existing day-count habits retain their equivalent total quantity.
 const goal=h.quota??(target(h,date)*(monthly||weekly?h.days||1:1))
 const label=h.pace==='free'?'マイペース':(monthly?'今月 ':weekly?'今週 ':'今日 ')+count+'/'+goal+h.unit
 return {count,goal,label,met:h.pace==='free'?false:count>=goal}
}

export const fare=1
export function wallet(items:Task[],side:number){
 const mine=items.filter(t=>t.owner===side)
 const spent=mine.find(t=>t.steps)?.spent??0
 return {spent,balance:Math.max(0,stamps(mine)-spent)}
}
