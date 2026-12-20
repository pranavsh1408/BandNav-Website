const preview=document.querySelector('.stage .face')
const layout=document.querySelector('#layout')
const turn=document.querySelector('#turn')
const siteTheme=document.querySelector('#siteTheme')
const wristTheme=document.querySelector('#wristTheme')
const themeHelp=document.querySelector('#themeHelp')
function isLight(mode){
  if(mode!=='Auto') return mode==='Light'
  const hour=new Date().getHours()
  return hour>=6 && hour<18
}
function applySiteTheme(){
  const day=isLight(siteTheme.value)
  document.documentElement.classList.toggle('daySite',day)
  display(document.querySelector('.art .face'),1,day)
}
try{
  const saved=localStorage.getItem('bandnav-theme')
  if(['Auto','Light','Dark'].includes(saved)) siteTheme.value=saved
}catch{}
siteTheme.addEventListener('change',()=>{
  applySiteTheme()
  try{localStorage.setItem('bandnav-theme',siteTheme.value)}catch{}
})
const toggles=['duration','km','eta'].map(id=>document.getElementById(id))
function updatePreview(){
  let fields=Number(layout.value)
  toggles.forEach((toggle,i)=>{
    const bit=1<<(4+i)
    fields=toggle.checked?fields|bit:fields&~bit
  })
  preview.classList.toggle('minimal',fields===5)
  const day=isLight(wristTheme.value)
  themeHelp.hidden=wristTheme.value!=='Auto'
  display(preview,turn.selectedIndex,day,fields)
}
layout.addEventListener('change',()=>{
  toggles.forEach((toggle,i)=>toggle.checked=Boolean(Number(layout.value)&(1<<(4+i))))
})
document.querySelector('.settings').addEventListener('change',updatePreview)
function refreshThemes(){
  applySiteTheme()
  updatePreview()
}
refreshThemes()
document.addEventListener('visibilitychange',()=>{
  if(!document.hidden) refreshThemes()
})
setInterval(()=>{
  if(siteTheme.value==='Auto' || wristTheme.value==='Auto') refreshThemes()
},60000)
const video=document.querySelector('video')
if(matchMedia('(prefers-reduced-motion: reduce)').matches){
  video.autoplay=false
  video.pause()
}
document.querySelector('.play').addEventListener('click',()=>{
  video.currentTime=0
  video.play().catch(()=>video.controls=true)
})

const install = document.getElementById('installDemo')
const remove = document.getElementById('removeDemo')
const confirmRemoval = document.getElementById('confirmDemo')
const sampleApp = document.getElementById('sampleApp')
const bandState = document.getElementById('bandState')
const demoState = document.getElementById('demoState')
const reset = document.getElementById('resetDemo')

install.onclick = () => {
  bandState.textContent = 'app.bandnav.live'
  install.textContent = 'Installed'
  install.disabled = true
  demoState.textContent = 'BandNav 1.2.0 is installed on the demo band.'
}
remove.onclick = () => {
  confirmRemoval.hidden = false
  document.getElementById('cancelDemo').focus()
}
document.getElementById('cancelDemo').onclick = () => {
  confirmRemoval.hidden = true
  remove.focus()
}
document.getElementById('approveDemo').onclick = () => {
  confirmRemoval.hidden = true
  sampleApp.hidden = true
  demoState.textContent = 'Trail Timer was removed from the demo band.'
  reset.focus()
}
reset.onclick = () => {
  confirmRemoval.hidden = true
  sampleApp.hidden = false
  install.disabled = false
  install.textContent = 'Install'
  bandState.textContent = 'Bundled · v1.2.0'
  demoState.textContent = 'Try installing BandNav or removing Trail Timer.'
}
