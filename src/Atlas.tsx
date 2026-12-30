// Port of koh0920/panopark Atlas.js (fc20d68), using the original TSX components.
import {useState,useRef,useEffect,type ReactNode} from 'react'
import {Map as Chart,TreePine,ChartNoAxesColumn,Gift} from 'lucide-react'
import {type Board,titleOf,district,zoneName,price,sharedStars} from './model'
import {Park,Panop,type Reaction} from './Park'
import {IslandMap,Shelf,type Pay} from './IslandMap'
import {Walk} from './Walk'
import {islandStart,parkStart,type Position} from './roads'

export const stamp = (t:number) =>
  new Date(t).toLocaleString("ja-JP", {
    timeZone: "Asia/Tokyo",
    hour12: false,
  });
type Props={pay:Pay,place:(i:number)=>void,room:Board,today:string,reaction?:Reaction,children:(show:(lines:string[])=>void)=>ReactNode,items:()=>void,busyJourney:(value:boolean)=>void}
export function Atlas({pay,place,room,today,reaction,children,items,busyJourney}:Props) {
  const { side, people, awards } = room;
  const self = people.find((p) => p.slot === side)!
  const mine=awards.filter(a=>a.slot===side)
  const [map,setMap]=useState('habits')
  const [pos,setPos]=useState<Position>(mine.length?parkStart:islandStart)
  const score=sharedStars(room.items),next=room.acquiredAt.length
  const park=pos.area>=0
  const last=district(room.layout.length)
  const zone=Math.min(pos.area,last)
  const slots=people.filter(p=>p.slot!==side).map(p=>p.slot).sort((a,b)=>Number(b===reaction?.slot)-Number(a===reaction?.slot))
  const [details,show]=useState<string[]|null>(null)
  const [visitor,visit]=useState(self.island)
  const host=people.find(p=>p.island===visitor)||self
  const wind=awards.find(a=>a.slot===host.slot)
  const dialog=useRef<HTMLDialogElement>(null)
  useEffect(()=>{if(details)dialog.current?.showModal()},[details])
  const had = useRef(mine.length);
  const go = (where:string) => {
    busyJourney(where==="bridge");window.scrollTo({top:0});
    show(null);
    setMap(where);
  };
  useEffect(() => {
    if (!had.current && mine.length) {

      visit(self.island);setPos(islandStart);go('walk')
      show(['かざぐるまを獲得！','島に橋がかかりました。右へ歩いて、みんなの公園へ行こう。'])
    }
    had.current = mine.length;
  }, [mine.length]);
  useEffect(() => {
    if (map !== "bridge") return;
    const id = setTimeout(
      () => {setMap("walk");busyJourney(false)},
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
        ? 0
        : 1450,
    );
    return () => clearTimeout(id);
  }, [map]);
 const here=park?'park'+zone:host.island
 function arrive(id:string,area?:number){
   if(id!==here){
    visit(area===undefined?id:self.island)
    setPos(area===undefined?islandStart:{...parkStart,area})
   }
   go('walk')
 }
 return <section className="atlas" style={{background:map==='habits'?'#13251e':'linear-gradient(#193b38,#28666d 50%)'}}>
  <div className="routes">
   <button aria-pressed={map==='habits'} onClick={()=>go('habits')}><ChartNoAxesColumn size={15}/>習慣の記録</button>
   <button aria-pressed={map==='walk'||map==='bridge'} onClick={()=>go('walk')}><TreePine size={15}/>ごほうび公園</button>
   <button aria-pressed={map==='chart'} onClick={()=>go('chart')}><Chart size={15}/>島の地図</button>
   <button onClick={items}><Gift size={15}/>アイテム</button>
  </div>
  {map==='habits'?children(show):map==='chart'?<div className="terrace"><IslandMap room={room} pay={pay} current={here} go={arrive}/><Shelf room={room} place={place} items={items}/></div>:map==='bridge'?<div className={'cross'+(park?'':' reverse')} aria-live="polite">
    <div className="planks"><span><Panop slot={side} size={48}/></span></div>
    <button onClick={()=>go('walk')}>{park?'公園へ →':'← 島へ'}</button>
  </div>:<div className="terrace">
   <div className="walkHead"><strong>{park?zoneName(zone):host.name+'の島'}</strong><span>みんなの ★ {score}　{titleOf(next)}まであと{Math.max(0,price(next)-score)}</span></div>
   <Walk key={pos.area+'-'+host.island} position={pos} slot={side} last={last} unlocked={!!mine.length} reaction={reaction} move={next=>{
     setPos(next)
     if((next.area>=0)!==park){visit(self.island);go('bridge')}
   }}>
    {park?<Park walking slots={slots} reaction={reaction} zone={zone} layout={room.layout} choose={i=>show([titleOf(i),stamp(room.acquiredAt[i])+' 獲得',stamp(room.placedAt[i])+' 初回配置'])}/>:<>
      <Park walking island slots={host.slot===side?[]:[host.slot]} planted={!!wind} bridgeOpen={!!mine.length} seed={host.slot}/>
      {wind&&<button className="windInfo" aria-label="かざぐるまの獲得日時" onClick={()=>show([host.name+'のかざぐるま',stamp(wind.at)+' 獲得',wind.title])}/>}
    </>}
   </Walk>
   <div className="walkHint" aria-live="polite">{park?(zone?'← 前の広場':'← わたしの島'):'島'}<span> {park&&pos.x===20?'もう一度 ← で移動':(park&&pos.x===220&&zone<last)||(!park&&pos.x===150)?'もう一度 → で移動':'方向をタップで道の端へ'}</span>{park?(zone<last?'次の広場 →':''):(mine.length?'公園 →':'達成で開通')}</div>
   {(pos.x!==(park?140:110)||pos.y!==(park?92:95))&&<button className="forkHint" onClick={()=>setPos({...pos,...(park?parkStart:islandStart),area:pos.area})}>＋ 分かれ道に戻る</button>}
   <Shelf room={room} place={place} items={items}/>
  </div>}
  {details&&<dialog ref={dialog} onClose={()=>show(null)}><h2>{details[0]}</h2>{details.slice(1).map((d,i)=><p key={i}>{d}</p>)}<button onClick={()=>dialog.current?.close()}>閉じる</button></dialog>}
 </section>
}
