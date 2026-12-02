(function(){
var mb=document.getElementById('menubtn'),nl=document.getElementById('navlinks');
if(mb&&nl){mb.addEventListener('click',function(){var o=nl.classList.toggle('open');mb.setAttribute('aria-expanded',o?'true':'false');});}
var items=document.querySelectorAll('.navitem>button');
for(var i=0;i<items.length;i++){items[i].addEventListener('click',function(e){var p=this.parentNode;var o=p.classList.toggle('open');this.setAttribute('aria-expanded',o?'true':'false');});}
})();