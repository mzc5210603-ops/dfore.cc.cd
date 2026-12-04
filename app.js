/* PALETTIA */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
var POOLS={
  warm:['#ff6b6b','#f06595','#ffa94d','#ffd43b','#f783ac','#e8590c','#ff922b','#fac5cd'],
  cool:['#4dabf7','#3bc9db','#38d9a0','#5c7cfa','#748ffc','#22b8cf','#66d9e8','#8b9ef7'],
  vivid:['#e03131','#f76707','#f59f00','#2f9e44','#0ca678','#1971c2','#7048e8','#c2255c'],
  soft:['#ffe3e3','#ffdeeb','#fff3bf','#d3f9d8','#d0ebff','#e5dbff','#f1f3f5','#ffe8cc']
};
var NAMES=['暮光','蜜桃','海盐','薄雾','珊瑚','苔原','糖霜','晚风','晨曦','微醺','青柠','琥珀','霁蓝','豆沙','鸢尾','奶盖'];
var used=[];
function rnd(a){return a[Math.floor(Math.random()*a.length)]}
function gen(){
  var mood=$('#mood').value,cnt=parseInt($('#cnt').value);
  var pool=mood==='all'?Object.keys(POOLS).reduce(function(a,k){return a.concat(POOLS[k])},[]):POOLS[mood];
  var grid=$('#grid'),html='';
  for(var g=0;g<12;g++){
    var colors=[],usedSet={};
    while(colors.length<cnt){var c=rnd(pool);if(!usedSet[c]){usedSet[c]=1;colors.push(c)}}
    var name=rnd(NAMES)+' '+String(Math.floor(Math.random()*90)+10);
    html+='<div class="card" data-c="'+colors.join(',')+'"><div class="strip" style="background:linear-gradient(135deg,'+colors[0]+','+colors[colors.length-1]+')"></div><div class="swatches">'+colors.map(function(c){return '<i style="background:'+c+'"></i>'}).join('')+'</div><div class="meta"><b>'+name+'</b><span>'+cnt+' COLORS</span></div></div>';
  }
  grid.innerHTML=html;
  Array.prototype.forEach.call(grid.children,function(card){
    card.addEventListener('click',function(){
      var t=card.getAttribute('data-c');
      if(navigator.clipboard)navigator.clipboard.writeText(t);
      var toast=$('#toast');toast.classList.add('show');setTimeout(function(){toast.classList.remove('show')},1300);
    });
  });
}
$('#gen').addEventListener('click',gen);
$('#mood').addEventListener('change',gen);
$('#cnt').addEventListener('change',gen);
gen();
})();
