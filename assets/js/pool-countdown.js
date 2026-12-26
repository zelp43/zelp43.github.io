/* Selecta Pool stays locked until it opens. Change the date here to move the launch. */
(function(){
  var opens=new Date('2027-01-15T00:00:00-05:00').getTime(); /* midnight US Eastern */
  var wrap=document.querySelector('.soonwrap');
  if(!wrap)return;
  var cover=wrap.querySelector('.soonwrap__o'),box=cover.querySelector('p'),timer;
  function unlock(){
    clearInterval(timer);
    var locked=wrap.querySelector('[inert]');
    if(locked)locked.removeAttribute('inert');
    cover.remove();
  }
  if(Date.now()>=opens)return unlock();
  box.className='cd';
  box.setAttribute('role','timer');
  box.innerHTML='<span class="cd__h">Opens Jan 15</span><span class="cd__row">'+
    ['Days','Hours','Mins','Secs'].map(function(l){return '<span class="cd__u"><b>00</b><small>'+l+'</small></span>'}).join('')+'</span>';
  var nums=box.querySelectorAll('b');
  function tick(){
    var s=Math.ceil((opens-Date.now())/1000);
    if(s<=0)return unlock();
    [Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].forEach(function(n,i){nums[i].textContent=(n<10?'0':'')+n});
  }
  tick();
  timer=setInterval(tick,1000);
})();
