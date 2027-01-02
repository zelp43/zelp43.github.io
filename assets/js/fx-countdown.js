/* SelectaFX Pack 2 countdown. It sits in the Pack 2 row until the drop, then goes away.
   To sell the pack: paste its link below (price is optional).
   With no link, Pack 2 just goes back to "Coming soon". */
(function(){
  var LINK='';   /* e.g. 'https://juggernautmusic.gumroad.com/l/...' */
  var PRICE='';  /* e.g. '$24.99' */
  var opens=new Date('2027-01-15T00:00:00-05:00').getTime(); /* midnight US Eastern, same as the Pool */
  var card=document.querySelector('[data-pack="2"]');
  if(!card)return;
  function release(){
    if(!LINK)return;
    var a=document.createElement('a');
    a.className='era';a.href=LINK;a.target='_blank';a.rel='noopener noreferrer';
    a.innerHTML='<span class="era__n">Pack 2</span><span class="era__y"></span><span class="era__p"></span><span class="era__go" aria-hidden="true">&rarr;</span>';
    a.querySelector('.era__p').textContent=PRICE||'Get it';
    card.replaceWith(a);
  }
  if(Date.now()>=opens)return release();

  var label=card.querySelector('.era__p'),timer,box=document.createElement('span');
  label.textContent='Drops Jan 15';
  box.className='cd';
  box.setAttribute('role','timer');
  box.innerHTML='<span class="cd__row">'+
    ['Days','Hours','Mins','Secs'].map(function(l){return '<span class="cd__u"><b>00</b><small>'+l+'</small></span>'}).join('')+'</span>';
  var nums=box.querySelectorAll('b');
  card.classList.add('era--count');
  card.appendChild(box);
  function tick(){
    var s=Math.ceil((opens-Date.now())/1000);
    if(s<=0){
      clearInterval(timer);
      box.remove();
      card.classList.remove('era--count');
      label.textContent='Coming soon';
      return release();
    }
    [Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].forEach(function(n,i){nums[i].textContent=(n<10?'0':'')+n});
  }
  timer=setInterval(tick,1000);
  tick();
})();
