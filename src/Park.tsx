import {titleOf} from './model'
export const colors=['#c1fa70','#bba6ff','#ffac82','#80d8ff','#ff9dcf','#ffd563']
export function Panop({slot=0,size}:{slot?:number,size?:number}){
 return <svg width={size??"100%"} height={size??"100%"} className="panop" viewBox="0 0 24 24" shapeRendering="crispEdges" aria-label="パノップ">
 <path fill="#151925" d="M6 7h12v2h3v3h2v7h-3v2h-2v2h-4v-2h-4v2H6v-2H4v-2H1v-7h2V9h3z"/>
 <path fill="white" d="M8 11h3v6H8zm6 0h3v6h-3z"/>
 <path fill="#161728" d="M9 12h2v4H9zm6 0h2v4h-2z"/>
 <path fill={colors[slot%6]} d={['M11 8V6H6V4H4V2h6v2h2V2h3V1h6v3h-2v2h-5v2z','M3 17h17v3H8v3H3v-2h2v-1H3z','M7 8V3h3v2h4V3h4v5h-5V7h-2v1z','M1 17v-6h2V8h2V6h14v2h2v3h2v6h-4v-7h-2V8H7v2H5v7z','M4 10V5h3V3h7v2h3v3h4v2z','M5 10V6H3V3h3v2h3V3h2V1h2v2h2v2h3V3h3v3h-2v4z'][slot%6]}/>
 </svg>
}
const tree=<g>
 <ellipse cx="0" cy="1" rx="12" ry="4" fill="#418354"/>
 <path fill="#714834" d="M-3 1v-14h6V1z"/><path fill="#c68d4a" d="M-2 0v-8h2v8z"/>
 <path fill="#175443" d="M-12 -7h-3v-11h3v-6h5v-5H6v3h5v6h4v11h-4v4h-18v-2z"/>
 <path fill="#389358" d="M-14 -12v-7h4v-6h5v-6h11v6h4v7h3v6H8v4H2v-4h-5v3h-7v-3z"/>
 <path fill="#7ac549" d="M-12 -16v-5h3v-6h5v-4h9v4h3v6H4v3h-6v-3h-3v5zM4 -14h5v2H4z"/>
 <path fill="#c0e560" d="M-7 -24v-4h4v-3h6v3h-5v4zM-10 -19h3v2h-3z"/>
</g>
const flower=<g><path fill="#45833b" d="M0 0v-4h1v3h2v1z"/><path fill="currentColor" d="M-1 -2v-1h-1v-2h1v-1h3v1h1v2H2v1z"/><path fill="#ffe368" d="M0 -5h1v2H0z"/></g>
const props=[
 <g><path fill="#92563b" d="M0 11h23v8H0z"/><path fill="#efb761" d="M0 12h23v2H0z"/>{[3,7,11,15,19].map((x,i)=><g key={x} color={i%2?'#ff6172':'#fff'} transform={'translate('+x+' '+(i%2?10:12)+') scale(1.4)'}>{flower}</g>)}</g>,
 <g><ellipse cx="12" cy="16" rx="12" ry="5" fill="#647487"/><ellipse cx="12" cy="14" rx="12" ry="5" fill="#ffe5b0"/><ellipse cx="12" cy="14" rx="10" ry="3" fill="#55cced"/><path stroke="#c7ffff" strokeWidth="2" fill="none" d="M4 13Q5 -3 12 12Q18 -3 20 13M12 13V1"/><path fill="#c09575" d="M9 9h6v6H9z"/></g>,
 <g><path stroke="#593934" strokeWidth="2" d="M4 6v14M19 6v14"/><path fill="#c56837" d="M1 4h21v7H1zM0 13h23v4H0z"/><path stroke="#ffce75" d="M1 5h21M1 8h21M0 13h23"/></g>,
 <g><path fill="#ffbc45" d="M0 19L8 3h9l7 16z"/><path fill="#e76837" d="M0 19L8 3l8 16z"/><path fill="#542f37" d="M4 19l4-10 4 10z"/></g>,
 <g><path fill="#ffe1a3" d="M2 7h20v14H2z"/><path fill="#aa4137" d="M0 10L12 0l12 10z"/><path fill="#764238" d="M5 13h5v8H5zM14 13h5v5h-5z"/><path fill="#fff889" d="M15 14h3v3h-3z"/></g>,
 <g><ellipse cx="12" cy="21" rx="7" ry="1.6" fill="#356333" opacity=".55"/><path stroke="#70452f" strokeWidth="2" d="M12 8v13"/>
 <g className="wind">{['#fa5653','#ffe074','#67c6ff','#fff6dc'].map((color,i)=><path key={color} transform={'rotate('+i*90+' 12 9)'} d="M12 9L5 2h7l2 4z" fill={color} stroke="#563d43" strokeWidth=".5"/>)}
 <circle cx="12" cy="9" r="1.7" fill="#703646"/></g></g>]
props.push(
 <g><path fill="#824128" d="M10 20V8h4v12z"/><path fill="#308742" d="M1 14V6h4V2h14v4h4v8h-4v3H5v-3z"/><path fill="#f75539" d="M6 6h3v3H6zm8 4h4v3h-4zm0-7h3v3h-3z"/></g>,
 <g><path fill="#fff4bf" d="M6 21L9 4h6l3 17z"/><path fill="#da5242" d="M7 14h10v4H7zM6 7h12v4H6zM4 3l8-5 8 5z"/><path fill="#ffdd60" d="M8 3h8v4H8z"/></g>,
 <g><path fill="#ffe097" d="M4 20V9h16v11z"/><path fill="#ea5450" d="M0 12V7h3V4h4V1h10v3h4v3h3v5z"/><path fill="#fff" d="M5 6h3v3H5zm9-3h3v3h-3z"/><path fill="#764539" d="M10 15h4v6h-4z"/></g>,
 <g><path fill="#934a32" d="M6 21V6h12v15z"/><path fill="#304969" d="M2 6l10-8 10 8z"/><circle cx="12" cy="11" r="5" fill="#ffefcd"/><path d="M12 7v4h3" fill="none" stroke="#293250"/></g>
)
function art(i:number){return props[i<0?5:i%9<5?i%9:i%9+1]}
export function Item({index}:{index:number}){return <svg viewBox="0 -2 24 26" width="38" height="38" aria-hidden="true">{art(index)}</svg>}
export type Reaction={kind:'new'|'ask'|'win'|'note'|'undo'|'wave',slot:number,from?:number,key:number}
const lake="M-60 -14h6v-12h10v-9h14v-6h17v-4h30v4h17v6h14v8h9v12h5v29h-6v11h-9v8H34v6H18v5h-34v-4h-17v-6h-13v-7h-9V15h-5Z"
const isle="M-30 -6h4v-6h7v-4h10v-2h20v2h9v4h6v5h4V6h-4v6h-7v4H9v2h-20v-2h-9v-4h-6V7h-4Z"
const spots=[[86,65],[198,63],[201,122]]
const openSpots=[[48,65],[174,122],[188,62]]
const palettes=[
 ['#8dcc54','#b6df69','#317caa'],['#62b96e','#9dd874','#309595'],['#efa663','#ffd487','#8b88be'],['#e4a6bc','#fbdac1','#ae79ae'],['#97c9d6','#e4f7fb','#6898c9']
]
type MapProps={bridgeOpen?:boolean,walking?:boolean,seed?:number,planted?:boolean,reaction?:Reaction,slots:number[],layout?:number[],choose?:(i:number)=>void,place?:(pos:number)=>void,moving?:number,zone?:number,island?:boolean,ready?:boolean,opening?:boolean,plant?:()=>void}
export function Park({bridgeOpen=false,walking=false,planted=false,seed=0,reaction,slots,layout=[],choose,place,moving,zone=0,island=false,ready=false,opening=false,plant}:MapProps){
 const positions=walking&&island?[[98,76]]:walking?[[76,101],[169,62],[198,110],[90,59],[10,118],[148,103]]:zone?[[65,85],[120,72],[159,82],[20,94],[200,100],[53,108]]:[[101,82],[146,83],[187,83],[70,109],[170,112],[14,107]]
 const plots=zone?openSpots:spots
 const theme=zone%5
 const [grass,lawn,water]=palettes[theme]
 const close=island||opening
 const points=(i:number)=>({left:plots[i][0]/2.4+'%',top:plots[i][1]/1.85+'%'})
 return <div className={'park world'+(close?' closeup':'')+(walking?' exploring':'')} aria-label={close?'はじまりの島':'みんなの公園'}>
 <svg viewBox="0 0 240 185" shapeRendering="crispEdges" aria-label={close?'湖に浮かぶ小島':'パノップたちの広場'}>
 <defs><g id="oak">{tree}</g><g id="petal">{flower}</g></defs>
 <g className="camera">
 <g key={zone} className={zone?'terrain':''}>
 <rect width="240" height="185" fill={grass}/>
 <path fill={lawn} d="M0 48h42V34h96v7h72v8h30v83h-32v15H66v-9H22v-12H0z"/>
 {Array.from({length:245},(_,i)=><rect key={i} x={(i*71+zone*7)%241} y={(i*i*19+i)%153} width={i%3+1} height="1" fill={i%3?'#ffffad':'#477f4a'} opacity=".45"/>)}
 {!close&&!zone&&<>
 <path d="M25 0Q71 55 45 91T61 190" fill="none" stroke="#ffde98" strokeWidth="24"/>
 <path d="M25 0Q71 55 45 91T61 190" fill="none" stroke={water} strokeWidth="20"/>
 <path d="M25 0Q71 55 45 91T61 190" fill="none" stroke="#8be4e5" strokeWidth="2" strokeDasharray="3 13"/>
 </>}
 {zone>0&&<path d={'M'+(70+zone*9%65)+' 0Q64 53 100 92T90 190'} stroke={water} strokeWidth="24" fill="none"/>}
 {!close&&['#e1aa6a','#ffe4a7'].map((stroke,i)=><path key={i} d="M0 92H240M140 72V132" stroke={stroke} strokeWidth={i?14:17} strokeLinecap="round"/>)}
 {!close&&<g transform={zone?undefined:"translate(-49 2)"}><rect x="69" y="80" width="52" height="21" fill="#804632"/>{Array.from({length:8},(_,i)=><rect key={i} x={71+i*6} y="82" width="5" height="17" fill="#e9ac63"/>)}</g>}
 <g style={{filter:['none','hue-rotate(38deg)','hue-rotate(-65deg)','hue-rotate(228deg) saturate(.67) brightness(1.4)','hue-rotate(85deg) saturate(.45) brightness(1.4)'][theme]}}>
 {[13,30,47,171,188,204].map(y=><g key={y}>{Array.from({length:13},(_,i)=><use key={i} href="#oak" x={i*21+(y%17)-10} y={y+(i*11+zone*7)%8}/>)}</g>)}
 {[0,233].map(x=><g key={x}><use href="#oak" x={x} y="74"/><use href="#oak" x={x} y="139"/></g>)}</g>
 {Array.from({length:29},(_,i)=><use href="#petal" key={i} color={['#fff','#f97f89','#ffb938'][i%3]} x={[18,157,72,211,133,54][i%6]+i*7%17} y={[79,73,66,88,132,128][i%6]+i*13%8}/>)}
 {close&&<g transform="translate(120 91)">
 <path d={lake} fill="#ffda8c" transform="scale(1.09)"/>
 <path d={lake} fill="#84ede0" transform="scale(1.04)"/>
 <path d={lake} fill="#44c1cd"/><path d={lake} fill={["#33a8c3","#497bc1","#229fa6","#407ba7","#538cc4"][seed%5]} transform="scale(.92)"/>
 {Array.from({length:58},(_,i)=><path key={i} className="ripples" d={'M'+(i*31%99-49)+' '+(i*19%65-32)+'h8'} stroke={i%3?'#83dfdf':'#d5ffff'} strokeDasharray="3 6" opacity=".7" strokeWidth=".7"/>)}
 {[-40,38,-30,23].map((x,i)=><g key={x} transform={'translate('+x+' '+[-14,15,23,-23][i]+')'}><ellipse rx="4" ry="2" fill="#71c94f"/><use href="#petal" color="#ff8ba8" transform="scale(.7)"/></g>)}
 {(!walking||bridgeOpen)&&<g className="footbridge"><rect x="28" y="-5" width="41" height="12" fill="#834932"/>{Array.from({length:8},(_,i)=><rect key={i} x={29+i*5} y="-4" width="4" height="10" fill="#e6a052"/>)}</g>}
 <path d={isle} fill="#80e6da" transform="translate(0 2) scale(1.09)"/>
 <path d={isle} fill="#bd804d" transform="translate(0 2)"/>
 <path d={isle} fill="#ffdf97"/><path d={isle} fill="#91c957" transform="translate(0 -1) scale(.95 .9)"/>
 <path d={isle} fill={["#bce367","#ffcb9a","#cce49b","#ffc5ce","#afe391","#ffe191"][seed%6]} transform="translate(0 -2) scale(.88 .75)"/>
 {[-22,-18,-3,17,20,0].map((x,i)=><use key={i} href="#petal" transform={'translate('+x+' '+[-5,-7,11,9,7,-11][i]+') scale(.66)'} color={i%2?'#fff':'#ffaf38'}/>)}
 {walking&&<path d={bridgeOpen?'M-20 4H30M-10 4V-6':'M-20 4H20M-10 4V-6'} fill="none" stroke="#ffe6a3" strokeWidth="5" strokeLinecap="round"/>}
 {island&&!planted?<ellipse cx="10" cy="1" rx="9" ry="5" fill="#629e43" stroke="#fffbd0" strokeDasharray="2 1"/>:<g transform="translate(0 -15) scale(.81)"><g className="land">{art(-1)}</g></g>}
 </g>}
 {plots.map(([x,y],j)=>{
 const i=layout.indexOf(zone*3+j)
 return <g key={j} transform={'translate('+x+' '+y+')'}>{i<0?(!place?null:<ellipse rx="12" ry="5" fill="#28492724" stroke="#fffa" strokeDasharray="3 2"/>):<g key={i} transform="translate(-12 -11)" style={{filter:'hue-rotate('+Math.floor(i/9)*42+'deg)'}}><g className="land">{art(i)}</g></g>}</g>
 })}
 </g>
 {slots.slice(0,6).map((s,i)=>{
 const kind=reaction?.slot===s?reaction.kind:reaction?.from===s?'wave':''
 return <g key={s} transform={'translate('+positions[i][0]+' '+positions[i][1]+')'+(walking&&island?' scale(.55)':'')}>
 <g className={walking&&island?"":close&&!i?"isleWalk":"walk"} style={{animationDelay:(-i*2.3)+'s'}}>
 <ellipse cx="8" cy="15" rx="8" ry="2" fill="#745631" opacity=".35"/>
 <g key={kind?reaction?.key:'idle'}>
 <g className={kind?'react '+kind:'hop'}><Panop slot={s} size={16}/></g>
 {kind&&<g className="speech" style={close?{scale:"0.65",transformOrigin:"8px 0px"}:undefined} shapeRendering="geometricPrecision">
 <path fill="#fffde9" stroke="#203825" strokeWidth=".6" d="M3 -25h10q4 0 4 4v7q0 4-4 4h-2l-4 4v-4H3q-4 0-4-4v-7q0-4 4-4Z"/>
 <text textAnchor="middle" x="8" y="-13.5" fontSize="11" fontWeight="900" fill={kind==='win'?'#ee9200':'#193322'}>{{new:'!',ask:'?',win:'★',wave:'♪',note:'✓',undo:'…'}[kind]}</text>
 {kind==='win'&&[-1,1].map(n=><path key={n} className="spark" fill="#fff881" stroke="#b77615" strokeWidth=".4" transform={'translate('+(8+n*15)+' -5)'} d="M0 -5L1 -1L4 0L1 1L0 5L-1 1L-4 0L-1 -1Z"/>)}
 </g>}</g></g></g>})}
 </g></svg>
 {island&&plant&&<button className={'isleSlot'+(ready?' available':'')} aria-label={ready?'島にかざぐるまを置く':'かざぐるまの獲得条件'} onClick={plant}>{ready?'＋':<svg width="17" height="19" viewBox="0 0 18 20"><path d="M4 9V6a5 5 0 0110 0v3" fill="none" stroke="currentColor" strokeWidth="2"/><rect x="1" y="8" width="16" height="11" rx="3" fill="currentColor"/></svg>}</button>}
 {!close&&choose&&plots.map((_,j)=>{
 const pos=zone*3+j,i=layout.indexOf(pos)
 if(place)return i===moving||(moving===layout.length&&i>=0)?null:<button className="spot" key={j} aria-label={'配置場所 '+(pos+1)} style={points(j)} onClick={()=>place(pos)}>＋</button>
 return i<0?null:<button className="mapItem" key={j} aria-label={titleOf(i)+'の詳細'} onClick={()=>choose(i)} style={points(j)}/>
 })}
 </div>
}
