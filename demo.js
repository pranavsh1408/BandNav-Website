const cues = [
  ['straight','Continue','500 m','Lakeview Road'],
  ['left','Turn left','200 m','Park Avenue'],
  ['right','Turn right','100 m','Station Road'],
  ['uturn','U-turn','50 m','Market Street'],
  ['done','Arrived','0 m','City Gardens']
]
function display(root,index,day=false,fields=511){
  const [icon,action,distance,road]=cues[index]
  root.classList.toggle('day',day)
  const show=bit=>fields & (1<<bit)
  const trip=index!==4
  const details=[trip?'12 min left':'',trip?'4.2 km left':'',trip?'ETA 10:53':'']
  const rows=details.map((value,i)=>show(i+4)&&value?'<div>'+value+'</div>':'').join('')
  root.innerHTML=`
    <div class="time">${show(7)?'10:41':''}</div>
    <div class="middle">
      ${show(0)?'<img alt="" src="assets/'+(day?'day_':'')+icon+'.png">':''}
      ${show(1)||!trip?'<div class="action">'+action+'</div>':''}
      ${show(2)?'<b>'+distance+'</b>':''}
      ${show(3)?'<div class="road">'+road+'</div>':''}
      ${rows?'<div class="trip">'+rows+'</div>':''}
    </div>
    <div class="status">${show(8)?'SCREEN ON':''}</div>`
}
function drawMap(canvas){
  const ctx=canvas.getContext('2d')
  canvas.width=2000
  canvas.height=1500
  ctx.scale(2,2)
  ctx.fillStyle='#0a191e'
  ctx.fillRect(0,0,1000,750)
  let seed=45
  function random(){
    seed=seed*16807%2147483647
    return seed/2147483647
  }
  ctx.save()
  ctx.rotate(-0.35)
  for(let x=-460;x<1100;x+=92){
    for(let y=-50;y<1200;y+=48){
      ctx.fillStyle=random()<0.08?'#10352f':'#1a3035'
      ctx.fillRect(x,y,89,45)
      ctx.fillStyle=random()<0.5?'#0e2026':'#102128'
      ctx.fillRect(x+2,y+2,85,41)
      for(let k=0;k<5;k++){
        ctx.fillStyle='#15292f'
        ctx.fillRect(x+6+16*k,y+5,12,9+22*random())
      }
    }
  }
  ctx.restore()
  ctx.lineJoin='round'
  ctx.lineCap='round'
  function stroke(path,color,width){
    ctx.strokeStyle=color
    ctx.lineWidth=width
    ctx.stroke(new Path2D(path))
  }
  stroke('M850 -30 Q700 180 830 333 T900 860','#0c3742',74)
  for(const path of [
    'M30 510L290 415 Q340 398 360 330L461 -10',
    'M195 800 L365 583 Q408 533 502 536 L1060 520',
    'M123 82 L366 172 Q434 202 526 172L1030 0',
    'M468 821L622 637Q675 577 661 491L573 -20',
    'M256 780L230 608Q218 540 308 485L1010 272',
    'M900 -20L750 220Q720 275 730 335L826 810']){
    stroke(path,'#091c21',15)
    stroke(path,'#264046',9)
    stroke(path,'#182e34',6)
  }
  const route='M24 727L230 652Q250 644 244 623L213 536Q207 518 226 511L422 441Q442 434 435 414L399 314Q392 294 413 287L685 189Q704 183 698 164L676 102'
  ctx.shadowColor='#18edbf'
  ctx.shadowBlur=38
  stroke(route,'#22efba',7)
  ctx.shadowBlur=0
  stroke(route,'#87ffdf',2)
  for(const [x,y] of [[232,587],[676,102]]){
    ctx.beginPath()
    ctx.arc(x,y,27,0,Math.PI*2)
    ctx.fillStyle='#49ffca33'
    ctx.fill()
    ctx.beginPath()
    ctx.arc(x,y,12,0,Math.PI*2)
    ctx.fillStyle='#48efbf'
    ctx.fill()
    ctx.lineWidth=4
    ctx.strokeStyle='white'
    ctx.stroke()
  }
}
document.querySelectorAll('canvas').forEach(drawMap)
document.querySelectorAll('.watch').forEach(w=>{
  w.innerHTML='<div class="case"><div class="face"></div></div>'
  display(w.querySelector('.face'),1)
})
