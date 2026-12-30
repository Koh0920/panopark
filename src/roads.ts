// Coordinates are in the park SVG's 240 x 185 viewBox.
export type Position={area:number,x:number,y:number}
export const directions=[
 {key:'ArrowUp',label:'上',dx:0,dy:-1},
 {key:'ArrowRight',label:'右',dx:1,dy:0},
 {key:'ArrowDown',label:'下',dx:0,dy:1},
 {key:'ArrowLeft',label:'左',dx:-1,dy:0}
]
export const islandStart={area:-1,x:110,y:95}
export const parkStart={area:0,x:140,y:92}
export function step(p:Position,dir:number,last:number,unlocked:boolean):Position|null{
 const d=directions[dir],isle=p.area<0,n=isle?10:20
 const x=p.x+d.dx*n,y=p.y+d.dy*n,area=p.area
 if(isle){
   if(x===160&&y===95&&unlocked)return {...parkStart,x:20}
   if((y===95&&x>=100&&x<=(unlocked?150:140))||(x===110&&y===85))return {area,x,y}
 }else{
   if(y===92&&x===0)return area?{area:area-1,x:220,y}:{area:-1,x:150,y:95}
   if(y===92&&x===240&&area<last)return {area:area+1,x:20,y}
   if((y===92&&x>=20&&x<=220)||(x===140&&y>=72&&y<=132))return {area,x,y}
 }
 return null
}

// A map boundary costs its own tap, even if the road is continuous.
export function travel(p:Position,dir:number,last:number,unlocked:boolean){
 let end=step(p,dir,last,unlocked)
 if(!end||end.area!==p.area)return end
 for(;;){
   const next=step(end,dir,last,unlocked)
   if(!next||next.area!==p.area)return end
   end=next
 }
}
