import {useState} from 'react'
import {type Board,fare,wallet,zoneName,district,titleOf,price,sharedStars} from './model'
import {Panop,Item} from './Park'
import {TreePine,MapPin} from 'lucide-react'

export type Pay=(origin:string,destination:string,spent:number)=>Promise<boolean>
type Destination={id:string,name:string,slot?:number,area?:number}
export function IslandMap({room,current,go,pay}:{room:Board,current:string,go:(id:string,area?:number)=>void,pay:Pay}){
 const [choice,choose]=useState(''),[waiting,wait]=useState(false),[error,warn]=useState('')
 const self=room.people.find(p=>p.slot===room.side)!
 const {balance,spent}=wallet(room.items,room.side)
 const open=room.awards.some(a=>a.slot===room.side)
 const places:Destination[]=[
   {id:self.island,name:'わたしの島',slot:self.slot},
   ...Array.from({length:district(room.layout.length)+1},(_,area)=>({id:'park'+area,name:zoneName(area),area})),
   ...room.people.filter(p=>p.slot!==room.side).map(p=>({id:p.island,name:p.name+'の島',slot:p.slot}))
 ]
 const selected=places.find(p=>p.id===choice)
 const cost=(p:Destination)=>p.area===undefined&&p.id!==self.island&&p.id!==current?fare:0
 async function depart(p:Destination){
   if(waiting)return
   wait(true)
   try{
     if(cost(p)&&!await pay(self.island,p.id,spent)){warn('移動できませんでした。残高と行き先を確認してください。');return}
     go(p.id,p.area)
   }finally{wait(false)}
 }
 return <section className="seaChart" aria-label="島の地図">
   <div className="walkHead"><strong>島の地図</strong><span>自分のスター　★ {balance}</span></div>
   <div className="islands">
   {places.map((p,i)=><button disabled={waiting} key={p.id} aria-pressed={choice===p.id} onClick={()=>{choose(p.id);warn('')}}>
     <svg viewBox="0 0 96 60" aria-hidden="true" shapeRendering="crispEdges">
       <ellipse cx="48" cy="42" rx="46" ry="17" fill="#80ebeb88"/>
       <path fill="#ab7245" d="M9 35h8v-7h61v7h9v12H76v6H21v-6H9z"/>
       <path fill="#ffe2a2" d="M9 31h8v-7h61v7h9v12H76v6H21v-6H9z"/>
       <path fill={['#a6d458','#b8eb72','#f4bf89','#ffc1cf'][i%4]} d="M13 30h9v-8h52v8h9v10H69v5H27v-5H13z"/>
       <path stroke="#fff7ca" strokeWidth="3" d="M20 35h4m43-3h4m-10 7h4"/>
       <g transform="translate(30 1)">{p.slot!==undefined?<Panop slot={p.slot} size={34}/>:<TreePine size={35} fill="#248746" stroke="#154d35"/>}</g>
     </svg>
     <b>{p.name}</b><small>{p.id===current?<><MapPin size={12}/>現在地</>:!open?'未開通':cost(p)?'★ '+fare:'無料'}</small>
   </button>)}
   </div>
   <div className="boarding" aria-live="polite">
    {!open?'やることをひとつ達成すると橋が開通します。':!selected?'行き先を選ぼう。友だちの島は1回 ★ 1、自分の島と公園は無料です。':<>
      <b>{selected.name}</b>
      {cost(selected)>balance?<p>スターが足りません。やることを達成して集めよう。</p>:
      <button className="lime" disabled={waiting} onClick={()=>depart(selected)}>{waiting?'移動中…':selected.id===current?'現在地に戻る':cost(selected)?'★ '+fare+' を使って移動（残り '+(balance-fare)+'）':'無料で移動'}</button>}
      {error&&<p role="alert">{error}</p>}
    </>}
   </div>
 </section>
}

export function Shelf({room,place,items}:{room:Board,place:(i:number)=>void,items:()=>void}){
 const next=room.layout.length
 const available=room.acquiredAt.slice(0,next+1).map((_,i)=>i).reverse()
 return <section className="shelf" aria-label="公園に置けるアイテム">
   <div><b>公園に置けるアイテム</b><button onClick={items}>すべて見る ›</button></div>
   {available.length?<div className="shelfRail">{available.map(i=><button key={i} onClick={()=>place(i)} className={i===next?'fresh':''}><Item index={i}/><span>{titleOf(i)}</span><small>{i===next?'置く':'配置換え'}</small></button>)}</div>:
   <p><Item index={0}/>花壇まであと ★ {Math.max(0,price(0)-sharedStars(room.items))}</p>}
 </section>
}
