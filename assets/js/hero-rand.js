/* Picks one of the hero videos at random on every page load. Add new files to the list. */
(function(){
  var list=['assets/video/sh-hero-dj.mp4','assets/video/sh-hero-dj-2.mp4'];
  var v=document.currentScript&&document.currentScript.previousElementSibling;
  if(!v||v.tagName!=='VIDEO')return;
  v.src=list[Math.floor(Math.random()*list.length)];
  var p=v.play&&v.play();if(p&&p.catch)p.catch(function(){});
})();
