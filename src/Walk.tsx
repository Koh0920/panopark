import {useEffect,useState,type ReactNode} from 'react'
import {ChevronUp} from 'lucide-react'
import {Panop,type Reaction} from './Park'
import {travel,islandStart,parkStart,directions,type Position} from './roads'
type Props={position:Position,slot:number,last:number,unlocked:boolean,move:(p:Position)=>void,children:ReactNode,reaction?:Reaction}
export function Walk({position,slot,last,unlocked,move,children,reaction}:Props){
 const {x,y,area}=position
 const island=area<0
 const left=(island?120+(x-120)*2.72:x)/2.4
 const top=(island?91+(y-91)*2.72:y)/1.85
 const fork=island?islandStart:parkStart
 const atFork=x===fork.x&&y===fork.y
 const exits=(i:number)=>{const next=travel(position,i,last,unlocked);return next&&next.area!==area}
 const [blocked,bump]=useState(false)
 function walk(i:number){
   const next=travel(position,i,last,unlocked)
   bump(!next)
   if(next)move(next)
 }
 useEffect(()=>{
   function key(e:KeyboardEvent){
     const i=directions.findIndex(d=>d.key===e.key)
     if(i<0||e.target instanceof HTMLInputElement||e.target instanceof HTMLSelectElement||document.querySelector('dialog[open],.shade')||document.querySelector('.walkMap')?.closest('[hidden]'))return
     e.preventDefault()
     if(!e.repeat)walk(i)
   }
   window.addEventListener('keydown',key)
   return ()=>window.removeEventListener('keydown',key)
 })
 const kind=reaction?.slot===slot?reaction.kind:reaction?.from===slot?'wave':''
 return <div className="walkMap" role="group" aria-label="道の方向をタップして移動" onClick={e=>{
   if((e.target as Element).closest('button'))return
   const r=e.currentTarget.getBoundingClientRect()
   const dx=e.clientX-r.left-r.width*left/100,dy=e.clientY-r.top-r.height*top/100+r.width*(island ? 0.047 : 0.035)
   if(Math.max(Math.abs(dx),Math.abs(dy))>6)walk(Math.abs(dx)>Math.abs(dy)?dx>0?1:3:dy>0?2:0)
 }}>
   {children}
   {!atFork&&<button className="fork" aria-label="分かれ道に戻る" onClick={()=>move({...fork,area})} style={{left:(island?92.8:140)/2.4+'%',top:(island?101.88:92)/1.85+'%'}}>＋</button>}
   <div className={'walker'+(island?' big':'')} style={{left:left+'%',top:top+'%'}}>
     <div className={blocked?'bump':''} onAnimationEnd={()=>bump(false)}>
       <div key={x+'-'+y+'-'+reaction?.key} className={kind?'react '+kind:'stride'}><Panop slot={slot}/></div>
     </div>
     {directions.map((d,i)=>travel(position,i,last,unlocked)&&<button key={d.key} className={exits(i)?'way exit':'way'} aria-label={d.label+'へ移動'} style={{transform:'translate(-50%,-50%) rotate('+i*90+'deg) translateY(-1em)'}} onClick={()=>walk(i)}><ChevronUp size={16} strokeWidth={4}/></button>)}
   </div>
 </div>
}
