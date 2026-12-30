"use client"
import {useState,useEffect,useRef} from 'react'
import {ListFilter,Repeat2,ChevronDown,Star,ChevronLeft,ChevronRight,Pencil,LockKeyhole,CalendarDays,TreePine,Check,Plus,Bell,Clock3,Users,Copy,X,Share2,UserPlus,Settings2,Link2} from 'lucide-react'
import {rhythm,type Habit,activity,type Task,Board,day,target,stamps,sharedStars,district,price,titleOf,zoneName} from './model'
import {type Reaction,Park,Item,Panop,colors} from './Park'
import {HabitProgress} from './HabitProgress'
import {Atlas,stamp} from './Atlas'
const parkName='みんなの有言実行公園'
const starterStars=(board:Board|null)=>board?stamps(board.items.filter(t=>t.owner===board.side&&t.steps)):0
const dt=(n:number)=>Math.abs(n)<86400000?'1970-01-01T00:00':new Date(n-new Date(n).getTimezoneOffset()*60000).toISOString().slice(0,16)
const starter='深呼吸を1回する'
function Schedule({habit,today}:{habit?:Habit,today:string}){
 const [pace,setPace]=useState<string>(habit?(habit.pace||'daily'):'week')
 const [quantity,setQuantity]=useState(String(habit?rhythm(habit,today).goal:3))
 const [unit,setUnit]=useState(habit?.unit||'回')
 const prefix=pace==='week'?'週に':pace==='month'?'月に':'毎日'
 return <>
 <label>頻度<select className="pace" name="pace" value={pace} onChange={e=>setPace(e.target.value)}>
 <option value="daily">毎日</option><option value="week">毎週</option><option value="month">毎月</option><option value="free">マイペース</option></select></label>
 <div className="goal">{pace!=='free'&&<label>目標数量<input type="number" name="quantity" min={1} max={99999} required value={quantity} onChange={e=>setQuantity(e.target.value)}/></label>}
 <label>単位<input name="unit" required maxLength={8} placeholder="回、冊、分など" readOnly={!!habit} value={unit} onChange={e=>setUnit(e.target.value)}/></label></div>
 <p className="planPreview">{pace==='free'?'目標を決めず、できた分だけ記録します。':prefix+quantity+unit.trim()+(pace==='week'?'（月〜日曜の合計）':pace==='month'?'（月初〜月末の合計）':'')}</p>
 </>
}
function plan(f:FormData){
 const pace=f.get('pace'),quantity=Number(f.get('quantity'))
 return {pace,goal:pace==='daily'?quantity:1,quota:pace==='week'||pace==='month'?quantity:undefined}
}
export default function Home(){


 const [now,time]=useState(0),[data,set]=useState<Board|null>(null),[modal,open]=useState(''),[error,msg]=useState(''),[filter,select]=useState('未完了'),[loaded,ready]=useState(false),[busy,wait]=useState(false),[copied,copy]=useState(false)
 const [page,flip]=useState(0),[recordDate,pick]=useState(''),[toast,notify]=useState(''),[editing,edit]=useState(''),[moving,move]=useState(-1),[detail,inspect]=useState('')
 useEffect(()=>{if(!toast)return;const tid=setTimeout(()=>notify(''),3000);return()=>clearTimeout(tid)},[toast])
 const [reaction,react]=useState<Reaction>(),[daily,repeat]=useState(false)
 const [zone,pan]=useState(0),[journey,setJourney]=useState(false),[editingMap,mapEdit]=useState(false)
 const [prizes,queue]=useState<number[]>([])
 const prizeDialog=useRef<HTMLDialogElement>(null)
 const previous=useRef<Board|null>(null)
 useEffect(()=>{
   if(!reaction)return
   const timer=setTimeout(()=>react(undefined),2300)
   return ()=>clearTimeout(timer)
 },[reaction])
 function respond(board:Board,act:string,id?:string){
   const old=previous.current
   previous.current=board
   if(!old||old.code!==board.code)return
   if(board.acquiredAt.length>old.acquiredAt.length){
    queue(list=>[...list,...board.acquiredAt.map((_,i)=>i).slice(old.acquiredAt.length)])
   }
   if(act==='get'&&board.layout.length!==old.layout.length)move(-1)
   const byId=new Map(old.items.map(t=>[t.id,t]))
   const date=day(Date.now())
   const order=id?[...board.items].sort((a,b)=>Number(b.id===id)-Number(a.id===id)):board.items
   for(const t of order){
     const before=byId.get(t.id)
     let kind:Reaction['kind']|undefined
     if(!before)kind='new'
     else if(t.ping>before.ping)kind='ask'
     else if(stamps([t])!==stamps([before]))kind=stamps([t])>stamps([before])?'win':'undo'
     else if(t.habit&&(before.habit?.logs[date]!==t.habit.logs[date]||act==='log'&&t.id===id))kind='note'
     if(!kind)continue
     react({kind,slot:t.owner,from:kind==='ask'?t.from:undefined,key:Date.now()})
     if(act==='add'||act==='habit')window.scrollTo({top:0})
     if(kind==='ask')notify(t.owner===board.side?'「'+t.title+'」の進捗どうなった？':ownerName(board,t.owner)+'に進捗を聞きました')
     break
   }
 }
 function ownerName(board:Board,slot:number){return board.people.find(p=>p.slot===slot)?.name||'メンバー'}
 const lock=useRef(false)
 async function send(act:string,fields:any={}){
 if(lock.current){if(act!=="get")msg("同期中です。もう一度押してください。");return}
 lock.current=true
 if(act!=='get'){wait(true);msg('')}
 try{
 const r=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({act,...fields})})


 if(!r.ok)throw Error(r.status===401?'ログインして再読み込みしてください。':act==='join'?'コードが無効か、すでに参加済みです。':'更新できませんでした。期限や最新の状態を確認してください。')
 const b=await r.json() as Board|null
 // Standalone servers keep island identity and travel costs on each member.
 if(b)for(const person of b.people)b.items.push({id:person.island,owner:person.slot,title:'はじめの一歩',steps:[0],spent:person.spent||0,done:0,ping:0,due:0})
 if(b)respond(b,act,fields.id);else {previous.current=null;queue([])}
 const earned=starterStars(b),prior=starterStars(data)
 if(b&&earned>prior&&act!=='get'){
  notify((earned===1?'名前が決まったね！':act==='visit'?'はじめの一歩、達成！':'')+' ★ ＋'+(earned-prior))
  if(act!=='add'&&act!=='habit')react({kind:'win',slot:b.side,key:Date.now()})
  window.scrollTo({top:0})
 }
 if(b&&data&&(act==='log'||act==='check')){
  const before=stamps(data.items),after=stamps(b.items)
  notify(after>before?'記録しました！ スタンプ ＋1':'記録を更新しました')
 }
 if(act==='place'){mapEdit(false);notify(titleOf(fields.index)+'を配置しました');react({kind:'win',slot:b!.side,key:Date.now()})}
 if(!b){pan(0);mapEdit(false);setJourney(false)}
 set(b);ready(true)
 if(act!=='get'){move(-1);if(['habit','add','join','leave'].includes(act)){flip(0);if(person!==b?.side||!['habit','add'].includes(act))focus(-1)};if(act!=='visit')open('');if(['join','leave','add'].includes(act)){select('未完了');setCode('');history.replaceState(null,'',location.pathname)}}
 if(act==='travel')return true
 if(act==='get')msg(e=>e.startsWith('ログイン')||e.startsWith('同期')?'':e)
 }catch(e){msg(act==='get'&&!String(e).includes('ログイン')?'同期できません。再接続中です。':String((e as Error).message))}
 finally{lock.current=false;wait(false)}
 }
 useEffect(()=>{time(Date.now());send('get');const t=setInterval(()=>{time(Date.now());if(!document.hidden)send('get')},10000);return()=>clearInterval(t)},[])
 const b:Board=data??{layout:[],awards:[],placedAt:[],acquiredAt:[],people:[],items:[],side:-1,code:''}
 const me=data?.people.find(p=>p.slot===data.side)?.name
 const show=(m:string)=>{if(m==='items'||m==='history'||m==='share')inspect('');if(m==='add'||m==='habit')repeat(m==='habit');open(m==='habit'?'add':m);copy(false);if(loaded)msg('')}
 const [person,focus]=useState(-1),[code,setCode]=useState(''),[fallback,manual]=useState('')
 useEffect(()=>{
  function receive(){
   let token=new URLSearchParams(location.hash.slice(1)).get('join')
   if(new URLSearchParams(location.search).has('resume')){
    const next=sessionStorage.getItem('startMode')
    sessionStorage.removeItem('startMode')
    if(next==='join')open('join')
    token=token||sessionStorage.getItem('pendingJoin')
    sessionStorage.removeItem('pendingJoin')
    history.replaceState(null,'','/')
   }
   if(token&&/^[a-f0-9]{16}$/i.test(token)){setCode(token);open('join')}
  }
  receive();window.addEventListener('hashchange',receive)
  return()=>window.removeEventListener('hashchange',receive)
 },[])
 useEffect(()=>{manual('');copy(false)},[modal])
 const people=[...b.people].sort((a,c)=>Number(c.slot===b.side)-Number(a.slot===b.side))
 const selected=people.find(p=>p.slot===person)
 const visible=b.items.filter(t=>!t.steps&&(!selected||t.owner===person))
 const personal=b.items.filter(t=>!t.steps&&t.owner===b.side&&!t.habit?.retired)
 const learning=!b.awards.some(a=>a.slot===b.side)&&(!selected||person===b.side)
 function seeHistory(){flip(0);show('history')}
 const list=visible.filter(t=>!t.habit)
 const habits=visible.filter(t=>t.habit)
 const current=b.items.find(t=>t.id===editing)
 const today=day(now),total=sharedStars(b.items),plots=b.layout||[],next=plots.length,lastZone=district(next)
 const placing=next===moving
 const zoneIndex=Math.min(zone,lastZone)
 const prize=data&&!modal&&!editingMap&&!journey?prizes[0]:undefined
 const canPlace=next<b.acquiredAt.length
 function startMove(i:number){
   pan(district(plots[i]??next));move(i);mapEdit(true);show('');window.scrollTo({top:0})
 }
 useEffect(()=>{
   if(prize===undefined)return
   const dialog=prizeDialog.current
   const timer=setTimeout(()=>dialog?.showModal(),450)
   return ()=>{clearTimeout(timer);dialog?.close()}
 },[prize])
 function acceptPrize(place:boolean){
  queue(list=>list.slice(1));notify('');window.scrollTo({top:0})
  if(place&&prize!==undefined){startMove(prize)}
 }
 const counts=modal==='history'?activity(visible):new Map<string,number>()
 const sunday=Date.parse(today)+((7-new Date(today).getUTCDay())%7-84*page)*86400000
 const days=Array.from({length:84},(_,i)=>day(sunday-(83-i)*86400000))
 function enter(id:string,d:string){edit(id);pick(d);show('log')}
 const chosen=detail||today
 const single=list.filter(t=>t.done&&day(t.done)===chosen)
 const complete=(t:Task)=>t.habit?(t.habit.pace==='free'?!!t.habit.logs[today]:rhythm(t.habit,today).met):!!t.done
 const active=visible.filter(t=>!t.habit?.retired)
 const optional=(t:Task)=>!!t.habit&&(t.habit.pace==='free'||rhythm(t.habit,today).met)
 const singles=active.filter(t=>!t.habit)
 const pending=active.filter(t=>!complete(t)&&!optional(t)).sort((a,b)=>(a.due||Infinity)-(b.due||Infinity))
 const later=pending.filter(t=>t.due&&day(t.due)>today)
 const tasks=pending.filter(t=>!t.habit&&(!t.due||day(t.due)<=today))
 const finished=singles.filter(t=>complete(t)&&day(t.done)===today)
 const doneToday=finished.length+active.filter(t=>t.habit&&complete(t)).length

 const actors=people.map(p=>p.slot)
 if(reaction)for(const slot of [reaction.from,reaction.slot])if(slot!==undefined&&actors.indexOf(slot)>=6)actors.unshift(...actors.splice(actors.indexOf(slot),1))
 const owner=(slot:number)=>people.find(p=>p.slot===slot)?.name||'メンバー'
 const tint=(slot:number)=>colors[slot%colors.length]
 const url=now&&data?location.origin+'/#join='+data.code:''
 const report=[parkName+'｜未完了 '+pending.length+'件',...pending.map(t=>owner(t.owner)+' ・ '+t.title+'（'+(t.habit?rhythm(t.habit,today).label:dt(t.due).replace('T',' '))+'）')].join('\n')
 async function share(text:string,link='',clipboard=false){
  msg('');copy(false)
  if(!clipboard&&navigator.share){
   try{await navigator.share({title:'Panopark',text,...(link?{url:link}:{})});return}
   catch(e){if((e as Error).name==='AbortError')return}
  }
  const value=[text,link].filter(Boolean).join('\n')
  try{await navigator.clipboard.writeText(value);copy(true)}
  catch{manual(value)}
 }
 const action=(act:string,id:string)=>data?send(act,{id,previous:act==='check'?data.items.find(t=>t.id===id)?.done:undefined}):show('join')
 const invite=()=>show(data?'invite':'join')
 function row(t:Task){
   const h=t.habit,done=complete(t),other=t.owner!==b.side,ping=!!t.ping&&now-t.ping<3600000
   const late=!h&&!done&&t.due<now
   const grouped=h?.pace==='week'||h?.pace==='month'
   const toggle=()=>grouped?enter(t.id,today):h?send('log',{id:t.id,date:today,value:done?0:target(h,today)}):action('check',t.id)
   return <div className="row" key={t.id}>
    <button className="box" aria-label={grouped?t.title+'の数量を記録':t.title+(done?'を未完了に戻す':'を完了にする')} disabled={other||busy} aria-pressed={done} onClick={toggle}>{done?<Check size={17}/>:grouped?<Plus size={16}/>:null}</button>
    <div className="task">
     <button className="summary" onClick={()=>{edit(t.id);if(h&&!other)enter(t.id,today);else show('task')}}>
      <span className={done?'done':''}>{t.title}</span>
      {h?<small><Repeat2 size={15}/>今日 {h.logs[today]||0}{h.unit}</small>:
      <small className={late?'red':''}><Clock3 size={15}/>{day(t.due)===today?'':dt(t.due).slice(5,10).replace('-','/')} {dt(t.due).slice(-5)} {late?'期限超過':done&&t.done>t.due?'期限後に完了':''}</small>}
     </button>
     {other&&!done&&!optional(t)&&<button className="askBtn" disabled={ping||busy} onClick={()=>action('ping',t.id)}><Bell size={14}/>{ping?'送信済み':'進捗どうなった？'}</button>}
     {!other&&!done&&!optional(t)&&ping&&<small>{owner(t.from??-1)}から「進捗どうなった？」</small>}
    </div>
    <span className="avatar" role="img" title={owner(t.owner)} aria-label={'担当者 '+owner(t.owner)} style={{background:tint(t.owner)}}><Panop slot={t.owner} size={32}/></span>
   </div>
 }
 return <><header className={data?'overlay':''}><nav><strong><Panop size={36}/><span className="roomTitle">Panopark{data&&<small>{parkName} · {people.length}人</small>}</span></strong>
 {data&&<div className="tools">
 <button aria-label="友だちを招待" onClick={invite}><UserPlus size={23}/></button>
 {data&&<button aria-label="参加者の設定" onClick={()=>show('settings')}><Settings2 size={20}/></button>}</div>}</nav></header>
 {!data?<main className="guide">
 <Park island slots={[0]}/>
 <h1>{parkName}</h1>
 <p>「今日はこれをやる」って、友だちに宣言しよう。<br/>一人ひとりが約束を果たすたび、公園が育ちます。</p>
 <div className="choices">
 <button className="lime" onClick={()=>show('join')}><Link2 size={18}/>招待コードで参加</button>
 <button onClick={()=>{setCode('');show('create')}}>公園をつくる</button>
 </div>
 <p className="note">参加者全員に、名前・やること・進捗が見えます。</p>
 {error&&!modal&&<p role="alert">{error}</p>}
 </main>:<main className="home">
 <div className="scene">
 <div hidden={editingMap}><Atlas pay={async(origin,destination,spent)=>!!(await send('travel',{origin,destination,spent}))} place={startMove} key={data.people.find(p=>p.slot===data.side)?.island} room={data} today={today} reaction={reaction} busyJourney={setJourney} items={()=>show('items')}>{showDetails=>(
 <section className="growth dashboard">
 <div className="line heading"><h1>達成度 <sub>{doneToday}/{doneToday+tasks.length+pending.filter(t=>t.habit).length}</sub></h1><button className="lime" onClick={()=>show(learning&&!personal.length?'starter':'add')}><Plus size={18}/>追加</button></div>
 {error&&!modal&&<p role="alert">{error}</p>}
 <div role="group" className="taskFilter" aria-label="担当者で絞り込み">
 <ListFilter size={17} aria-hidden/>
 <button aria-pressed={!selected} onClick={()=>focus(-1)}>全員</button>
 <button aria-pressed={person===b.side} onClick={()=>focus(b.side)}>自分だけ</button>
 {people.length>1&&<select aria-label="他のメンバーで絞り込み" value={selected&&person!==b.side?person:''} onChange={e=>focus(e.target.value===''?-1:Number(e.target.value))}>
 <option value="">メンバー</option>
 {people.filter(p=>p.slot!==b.side).map(p=><option key={p.slot} value={p.slot}>{p.name}</option>)}
 </select>}
 </div>
 {learning&&<div className="first"><div className="trail"><b>はじめの一歩</b><span>あと1件</span></div>
 <button disabled={busy} onClick={()=>{
   const first=personal.find(t=>!complete(t))
   if(!first)return show('starter')
   if(first.habit)return enter(first.id,today)
   edit(first.id);show('task')
 }}><Item index={-1}/>{personal.length?'最初のやることを完了しよう':'「深呼吸を1回する」を追加しよう'}<ChevronRight size={18}/></button></div>}
 <HabitProgress room={b} today={today} habits={habits.filter(t=>!t.habit?.retired)} renderRow={row} show={showDetails} add={()=>show('habit')}/>
 <h2 className="onceTitle">一度だけのやること</h2>
 {tasks.map(row)}
 {!tasks.length&&!learning&&selected&&person!==b.side&&<p>今日の未完了の単発タスクはありません</p>}
 {!tasks.length&&!learning&&(!selected||person===b.side)&&<button className="startHabit" onClick={()=>show('add')}>やることを追加 <Plus size={16}/></button>}
 <button className="fold" aria-expanded={filter==='完了'} onClick={()=>select(filter==='完了'?'未完了':'完了')}><ChevronDown size={19}/>今日の完了　{finished.length}</button>
 {filter==='完了'&&(finished.length?finished.map(row):<p>完了したらここに表示されます。</p>)}
 {!!later.length&&<details><summary>これからの予定　{later.length}</summary>{later.map(row)}</details>}
 <div className="more"><button onClick={seeHistory}><CalendarDays size={16}/>みんなの記録</button><button onClick={()=>show('share')}><Share2 size={16}/>共有</button></div>
 </section>
 )}</Atlas></div>
 {editingMap&&<>
 <Park moving={moving} reaction={reaction} slots={actors} layout={plots} choose={startMove} zone={zoneIndex} place={moving>=0?(pos)=>send('place',{index:moving,pos}):undefined}/>
 {moving<0&&lastZone>0&&<div className="districtNav">
 <button aria-label="前のエリア" disabled={!zoneIndex} onClick={()=>pan(zoneIndex-1)}><ChevronLeft size={20}/></button>
 <span>{zoneName(zoneIndex)}　{zoneIndex+1}/{lastZone+1}</span>
 <button aria-label="次のエリア" disabled={zoneIndex>=lastZone} onClick={()=>pan(zoneIndex+1)}><ChevronRight size={20}/></button></div>}
 <div className="placing badge"><b>{moving>=0?titleOf(moving)+'の置き場所を選ぶ':'配置の編集'}</b><button onClick={()=>{move(-1);mapEdit(false)}}>戻る</button></div>
 </>}
 </div>

 {toast&&!modal&&prize===undefined&&<div role="status" className="toast">{toast}</div>}
  </main>}
 {prize!==undefined&&<dialog ref={prizeDialog} key={prize} className="unlock" aria-labelledby="prizeName" onCancel={e=>{e.preventDefault();acceptPrize(false)}}>
 <div className="prizeArt"><Item index={prize}/>{[0,1,2,3,4,5].map(i=><Star key={i} size={i%2?12:19} fill="currentColor"/>)}</div>
 <b>みんなで ★ {price(prize)} スタンプ達成</b>
 <h2 id="prizeName">{titleOf(prize)}を獲得！</h2>
 <p>{stamp(b.acquiredAt[prize])} 獲得</p>
 <button className="lime" autoFocus onClick={()=>acceptPrize(prize===next)}>{prize===next?'置き場所を選ぶ':'閉じる'}</button>
 {prize===next&&<button onClick={()=>acceptPrize(false)}>あとで置く</button>}
 </dialog>}
 {modal&&<div className="shade" onClick={()=>show('')}><aside role="dialog" aria-modal onClick={e=>e.stopPropagation()}><button className="x" aria-label="閉じる" onClick={()=>show('')}><X/></button>
 {!loaded?<p>{error||'接続中…'}</p>:modal==='items'?<><h2>公園のアイテム</h2><p>みんなの達成　★ {total} 個</p>
 <button onClick={()=>{pan(0);mapEdit(true);show('');window.scrollTo({top:0})}}>配置を見る</button>
 <div className="inventory collection">{Array.from({length:Math.max(b.acquiredAt.length+1,3)},(_,i)=><button key={i} aria-label={titleOf(i)+'の詳細'} onClick={()=>{inspect(String(i));show('reward')}}>
 <Item index={i}/>{titleOf(i)}<small>{i<next?'配置済み':b.acquiredAt[i]?'獲得済み':<><LockKeyhole size={12}/>{price(i)}</>}</small></button>)}</div>
 </>:
 modal==='history'?<><h2>みんなの記録</h2>{toast&&<b role="status" className="intro">{toast}</b>} <div className="people">
 <button aria-pressed={!selected} onClick={()=>focus(-1)}><i><Users size={32}/></i>全員</button>
 {people.map(p=><button key={p.slot} title={p.name} aria-pressed={person===p.slot} onClick={()=>focus(p.slot===person?-1:p.slot)}>
 <i style={{background:tint(p.slot)}}><Panop slot={p.slot} size={48}/><b>{b.items.filter(t=>!t.steps&&t.owner===p.slot&&(t.habit?!t.habit.retired&&!optional(t)&&!complete(t):!t.done)).length}</b></i>
 <span>{p.name}{p.slot===b.side?' (自分)':''}</span></button>)}
 <button onClick={invite}><i className="dashed"><Plus size={28}/></i>招待</button></div>
 <div className="line range">
 <button aria-label="前の12週間" onClick={()=>{flip(page+1);inspect(day(sunday-84*86400000))}}><ChevronLeft size={18}/></button>
 <button onClick={()=>{flip(0);inspect('')}}>{page?days[0].slice(0,7).replace('-','.')+' – '+days[83].slice(0,7).replace('-','.'):'直近12週間'}</button>
 <button aria-label="次の12週間" disabled={!page} onClick={()=>{flip(page-1);inspect(page===1?'':day(sunday+84*86400000))}}><ChevronRight size={18}/></button>
 </div>
 <div className="heat">
 {days.map(d=>{
 const n=counts.get(d)||0,info=d+' ・ '+n+'件'
 return <button key={d} aria-label={info} title={info} disabled={d>today} aria-pressed={d===chosen} onClick={()=>inspect(d)}><i data-level={Math.min(n,4)}/></button>
 })}
 </div>
 <div className="legend"><b>{days.reduce((sum,d)=>sum+(counts.get(d)||0),0)} 件の記録</b>少{[0,1,2,3,4].map(n=><i key={n} data-level={n}/>)}多</div>
 {detail&&<h3 className="picked">{chosen.replaceAll('-','/')}　{counts.get(chosen)||0}件</h3>}
 {single.map(t=><div className="entry" key={t.id}><Check size={16}/><span>{t.title}</span><small>{owner(t.owner)}</small><button disabled={busy} onClick={()=>{if(t.owner===b.side)action('check',t.id);else{edit(t.id);show('task')}}}>{t.owner===b.side?'未完了に戻す':'詳細'}</button></div>)}
 {habits.map(t=>{
 const h=t.habit!,mine=t.owner===b.side&&!h.retired,allowed=chosen>=(h.since||'2026-12-30')
 if(!allowed||(!h.logs[chosen]&&h.retired))return null
 return <div className="entry" key={t.id}>
 <span>{t.title}<small>{owner(t.owner)}{h.retired?' ・ 終了済み':''}</small></span>
 <button disabled={!mine} onClick={()=>enter(t.id,chosen)}>{h.logs[chosen]||0}{h.unit}{mine?' ・ 記録':''}</button>
 {mine&&<button aria-label={t.title+'を編集'} onClick={()=>{edit(t.id);show('editHabit')}}><Pencil size={16}/></button>}
 </div>})}
 </>:
 modal==='task'&&current?<><h2>{current.title}</h2><p>{owner(current.owner)} ・ {current.habit?rhythm(current.habit,today).label:dt(current.due).replace('T',' ')}</p>
 {current.owner===b.side&&!current.habit&&<button className="lime" disabled={busy} onClick={()=>action('check',current.id)}>{current.done?'未完了に戻す':'完了にする'}</button>}
 {current.owner!==b.side&&!complete(current)&&!optional(current)&&<button disabled={busy||now-current.ping<3600000} onClick={()=>action('ping',current.id)}>{now-current.ping<3600000?'送信済み':'進捗どうなった？'}</button>}
 <button onClick={seeHistory}>みんなの記録</button></>:
 modal==='reward'?<div className="preview"><Item index={Number(detail)}/><h2>{titleOf(Number(detail))}</h2>
 <p>{b.acquiredAt[+detail]?stamp(b.acquiredAt[+detail])+' 獲得':'みんなの達成スタンプ '+price(+detail)+' 個で獲得'}</p>
 {!!b.placedAt[+detail]&&<p>{stamp(b.placedAt[+detail])} 初回配置</p>}
 {+detail<=next&&b.acquiredAt[+detail]?<button className="lime" onClick={()=>startMove(+detail)}>{+detail===next?'置く':'移動する'}</button>:+detail>next&&<p>先に{titleOf(next)}を置こう。</p>}
 <button onClick={()=>show('items')}>一覧に戻る</button></div>:
 modal==='editHabit'&&current?.habit?<form onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);send('editHabit',{id:editing,title:f.get('title'),...plan(f)})}}>
 <h2>習慣を編集</h2><label>習慣名<input required name="title" maxLength={40} defaultValue={current.title}/></label><Schedule habit={current.habit} today={today}/><button className="lime" disabled={busy}>保存する</button><button type="button" onClick={()=>show('retire')}>この習慣を終了</button></form>:
 modal==='log'&&current?.habit?<form onSubmit={e=>{e.preventDefault();send('log',{id:editing,date:recordDate,value:Number(new FormData(e.currentTarget).get('value'))})}}>
 <h2>{current.title}</h2><label>{recordDate===today?'今日':recordDate}の合計（{current.habit.unit}）<input name="value" type="number" min={0} max={99999} defaultValue={current.habit.logs[recordDate]??(current.habit.pace==='week'||current.habit.pace==='month'?1:target(current.habit,recordDate))} required/></label>
 <p>{rhythm(current.habit,recordDate).label}。同じ日に追加する場合は、合計を入力してください。</p>
 <button className="lime" disabled={busy}>記録する</button><button type="button" onClick={()=>show('editHabit')}>習慣を編集</button><button type="button" onClick={seeHistory}>みんなの記録</button></form>:
 modal==='retire'?<><h2>習慣を終了しますか？</h2><p>過去の記録は達成度に残ります。終了後は新しい記録を追加できません。</p><button onClick={()=>send('retire',{id:editing})}>終了する</button></>:
 modal==='starter'?<form onSubmit={e=>{e.preventDefault();send('add',{title:new FormData(e.currentTarget).get('title'),due:Date.now()+3600000})}}>
 <h2>はじめの一歩</h2><p>最初のお題は「{starter}」。追加したら、ゆっくり深呼吸して、左の丸を押そう。</p>
 <label>やること<input autoFocus required name="title" pattern={starter} title={starter+' と入力してください'} defaultValue={starter}/></label>
 <button className="lime" disabled={busy}>追加する</button></form>:
 modal==='add'?<form onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);const title=f.get('title');daily?send('habit',{title,unit:f.get('unit'),...plan(f)}):send('add',{title,due:Date.parse(String(f.get('due')))})}}>
 <h2>{daily?'習慣を追加':'やることを追加'}</h2>
 <div className="kind">{['一度だけ','習慣にしたいこと'].map((v,i)=><button type="button" key={v} aria-pressed={daily===!!i} onClick={()=>repeat(!!i)}>{v}</button>)}</div>
 <label>{daily?'続けたいこと':'何をやる？'}<input autoFocus required name="title" placeholder={daily?'例：寝る前に本を読む':'例：手紙を出す'} maxLength={daily?40:80}/></label>
 {daily?<Schedule today={today}/>:
 <label key="due">期限<input name="due" required type="datetime-local" min={dt(now+60000)} defaultValue={dt(now+3600000)}/></label>}
 <button className="lime" disabled={busy}>追加する</button></form>:
 modal==='leave'?<><h2>自分をリセットしますか？</h2><p>あなたの名前、やること、記録、スタンプは削除され、元に戻せません。{people.length>1?'再参加には招待リンクが必要です。':'最後の参加者が退出すると公園も削除されます。'}</p>{people.length===1&&<code>{data?.code}</code>}<button disabled={busy} onClick={()=>send('leave')}>自分の記録を削除して退出</button><button onClick={()=>show('')}>キャンセル</button></>:
 modal==='invite'&&data?<><h2>友だちを招待</h2>
 <p>リンクを受け取った人は、名前を入力すると参加できます。全員のやることが見えるので、招待したい人にだけ送ってください。</p>
 <button className="lime" onClick={()=>share(parkName+'で、今日やることを宣言しよう！ 招待コード '+data.code,url)}><Share2 size={18}/>招待リンクを共有</button>
 <button onClick={()=>share(url,'',true)}><Link2 size={18}/>リンクをコピー</button>
 <label>招待コード</label><button onClick={()=>share(data.code,'',true)}><code>{data.code}</code><Copy size={16}/></button></>:
 modal==='share'&&data?<><h2>未完了のやることを共有</h2><p>表示中のメンバーの未完了のやること一覧をテキストで共有します。招待リンクは含みません。</p>
 <pre>{report}</pre><button disabled={!pending.length} className="lime" onClick={()=>share(report)}><Share2 size={18}/>一覧を共有</button>
 <button onClick={()=>show('invite')}><UserPlus size={18}/>友だちを招待</button></>:
 modal==='join'&&data?<><h2>すでに参加しています</h2><button onClick={()=>show('')}>公園に戻る</button></>:
 <><h2>{data?'参加者の設定':parkName+'に参加'}</h2>
 <form onSubmit={e=>{
 e.preventDefault()
 const name=String(new FormData(e.currentTarget).get('name')).trim()
 if(!name)return msg('名前を入力してください。')
 if(modal==='join'&&!code.trim())return msg('招待コードを入力してください。')
 send(data?'rename':'join',{name,code:modal==='create'?'':code.trim().toLowerCase()})
 }}>
 {!data&&<div className="intro"><Panop size={42}/><b>はじめの一歩　★ ＋1</b></div>}
 <label>{data?'表示名':'公園での名前を決めよう'}<input name="name" defaultValue={me} placeholder="あなたの名前" maxLength={24} required/></label>
 {modal==='join'?<><label>招待コード<input value={code} onChange={e=>setCode(e.target.value.trim())} placeholder="16桁の招待コード" pattern="[a-fA-F0-9]{16}" required/></label>
 <p>参加者全員に名前・やること・進捗が共有されます。</p></>:null}
 <button className="lime" disabled={busy||!loaded}>{data?'名前を保存':'参加する'}</button>
 </form>
 {data&&<button onClick={()=>show('leave')}>自分をリセットして退出</button>}
 </>}
 {copied&&<p role="status">コピーしました</p>}
 {fallback&&<label>選択してコピー<textarea readOnly value={fallback} onFocus={e=>e.target.select()}/></label>}
 {loaded&&error&&<p role="alert">{error}</p>}</aside></div>}
 </>
}
