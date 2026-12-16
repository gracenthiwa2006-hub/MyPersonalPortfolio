
document.getElementById('y').textContent=new Date().getFullYear();
// Theme toggle
var root=document.documentElement,tb=document.getElementById('theme');
function setTheme(t){root.setAttribute('data-theme',t);tb.textContent=t==='dark'?'Light mode':'Dark mode';try{localStorage.setItem('theme',t)}catch(e){}}
var saved=null;try{saved=localStorage.getItem('theme')}catch(e){}
setTheme(saved||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
tb.onclick=function(){setTheme(root.getAttribute('data-theme')==='dark'?'light':'dark')};
// Project filter
var fb=document.querySelectorAll('.filters button'),ps=document.querySelectorAll('.project');
fb.forEach(function(b){b.onclick=function(){
  fb.forEach(function(x){x.setAttribute('aria-pressed',x===b)});
  ps.forEach(function(p){p.hidden=!(b.dataset.f==='all'||p.dataset.cat===b.dataset.f)});
}});
// Contact form opens the visitor's email app
document.getElementById('cf').onsubmit=function(ev){
  ev.preventDefault();
  var n=document.getElementById('n').value,e=document.getElementById('e').value,m=document.getElementById('m').value;
  location.href='mailto:gracenthiwa6@gmail.com?subject='+encodeURIComponent('Portfolio message from '+n)+'&body='+encodeURIComponent(m+'\n\nReply to: '+e);
};
