/* Page transitions (the "slate" veil) only play when heading to the home page.
   Every other internal link navigates straight away. To restore transitions
   everywhere, remove the <script src=".../no-transitions.js"> tags. */
(function(){
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]');
    if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button||a.target||a.hasAttribute('download'))return;
    if(a.origin!==location.origin||!/^https?:$/.test(a.protocol))return;
    if(a.pathname===location.pathname&&a.search===location.search&&a.hash)return;
    var p=a.pathname.toLowerCase();
    if(p==='/'||/\/index\.html$/.test(p)||/\/$/.test(p))return; /* home keeps its transition */
    e.preventDefault();
    location.href=a.href;
  },true);
})();
