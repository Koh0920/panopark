import {type ReactNode} from 'react'
import {Plus,ChevronRight} from 'lucide-react'
import {day,rhythm,type Board,type Task} from './model'


type Props={habits:Task[],renderRow:(t:Task)=>ReactNode,room:Board,today:string,add:()=>void,show:(lines:string[])=>void}
export function HabitProgress({room,today,add,show,habits,renderRow}:Props){
 const dates=Array.from({length:28},(_,i)=>day(Date.parse(today)-(27-i)*86400000))
 return <section className="habitList" aria-label="習慣の達成度">
   <div className="growthHead"><h2>習慣の達成度</h2><button onClick={add}><Plus size={16}/>習慣を追加</button></div>
   {!habits.length?<p>ここに続けたい習慣と達成度が並びます。</p>:<>
   <div className="growthKey">直近28日<span><i/>記録なし<i className="hit"/>記録あり</span></div>
   {habits.map(t=>{
    const h=t.habit!,name=room.people.find(p=>p.slot===t.owner)?.name
    const entries=Object.entries(h.logs).filter(([d,v])=>d<=today&&v>0).sort(([a],[b])=>b.localeCompare(a))
    const total=entries.length
    const {count:amount,goal,label}=rhythm(h,today),free=h.pace==='free'
    const recent=dates.filter(d=>h.logs[d]>0).length
    const score=free?'合計 '+entries.reduce((sum,[,v])=>sum+v,0)+h.unit:label
    return <article className="habitCard" key={t.id}>{renderRow(t)}<button className="stats" aria-label={t.title+'の達成履歴'} onClick={()=>show([t.title,name+' ・ '+(free?'マイペース':score),'累計 '+total+'日記録　合計 '+entries.reduce((sum,[,v])=>sum+v,0)+h.unit,...entries.map(([d,v])=>d.replaceAll('-','/')+'　'+v+h.unit),...(!entries.length?['まだ記録がありません']:[])])}>

      <span className="habitScore"><b>{score}</b><small>{free?'マイペース':amount>=goal?'目標達成！':'あと'+(goal-amount)+h.unit}</small></span>
      {!free&&<span className="meter"><i style={{width:Math.min(100,amount/goal*100)+'%'}}/></span>}
      <span className="pixels" aria-hidden>{dates.map(d=><i key={d} className={h.logs[d]>0?'hit':h.since&&d<h.since?'before':''}/>)}</span>
      <span className="habitFoot"><small>28日間で {recent}日記録</small><small>累計 {total}日記録 <ChevronRight size={14}/></small></span>
    </button></article>
   })}</>}
 </section>
}
