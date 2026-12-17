(function(){
  var sl=[].slice.call(document.querySelectorAll('.hero>img.slide'));
  if(sl.length&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    addEventListener('load',function(){
      sl.forEach(function(i){i.src=i.dataset.src});
      var cur=-1;
      setInterval(function(){
        if(document.hidden)return;
        var next=cur+1<sl.length?cur+1:-1,prev=cur;
        if(next>=0&&!(sl[next].complete&&sl[next].naturalWidth))return;
        if(next>=0){sl[next].classList.add('on');if(prev>=0)setTimeout(function(){sl[prev].classList.remove('on')},1500)}
        else if(prev>=0)sl[prev].classList.remove('on');
        cur=next;
      },6000);
    });
  }
  var shown=false;[].forEach.call(document.querySelectorAll('.next-race'),function(nr){var live=!shown&&new Date()<=new Date(nr.dataset.until);nr.hidden=!live;if(live)shown=true});
  var bar=document.querySelector('.bar'),t=document.querySelector('.toggle');
  if(bar){var s=function(){bar.classList.toggle('solid',scrollY>40)};s();addEventListener('scroll',s,{passive:true})}
  if(t){
    t.addEventListener('click',function(){var o=bar.classList.toggle('open');t.setAttribute('aria-expanded',o)});
    document.querySelectorAll('.menu a').forEach(function(a){a.addEventListener('click',function(){bar.classList.remove('open');t.setAttribute('aria-expanded','false')})});
  }
  var st=document.querySelector('.strip');
  if(st){
    var orig=[].slice.call(st.children);
    orig.forEach(function(b){var c=b.cloneNode(true);c.setAttribute('data-clone','');c.setAttribute('aria-hidden','true');c.tabIndex=-1;c.querySelector('img').alt='';c.addEventListener('click',function(){b.click()});st.appendChild(c)});
    var setW=function(){return st.children[orig.length].offsetLeft-orig[0].offsetLeft},
        calm=matchMedia('(prefers-reduced-motion:reduce)').matches,
        stopped=calm,hold=0,over=false,seen=true,pos=0,last=0,
        pb=document.querySelector('.s-pause');
    var setP=function(on){stopped=on;pb.textContent=on?'Play':'Pause';pb.setAttribute('aria-pressed',on)};
    setP(calm);
    pb.addEventListener('click',function(){setP(!stopped)});
    var wrap=function(){var w=setW();if(st.scrollLeft>=w)st.scrollLeft-=w;else if(st.scrollLeft<=0)st.scrollLeft+=w};
    var jump=function(d){wrap();hold=performance.now()+1200;st.scrollBy({left:d*Math.min(st.clientWidth*.7,520),behavior:calm?'auto':'smooth'})};
    document.querySelector('.s-prev').addEventListener('click',function(){jump(-1)});
    document.querySelector('.s-next').addEventListener('click',function(){jump(1)});
    st.addEventListener('mouseenter',function(){over=true});
    st.addEventListener('mouseleave',function(){over=false});
    st.addEventListener('focusin',function(){over=true});
    st.addEventListener('focusout',function(){over=false});
    ['touchstart','touchmove','wheel'].forEach(function(e){st.addEventListener(e,function(){hold=performance.now()+3000},{passive:true})});
    if('IntersectionObserver' in window)new IntersectionObserver(function(e){seen=e[0].isIntersecting}).observe(st);
    var dlg=document.querySelector('dialog.view');
    var tick=function(t){
      var dt=Math.min(t-last,60);last=t;
      if(stopped||over||!seen||t<hold||(dlg&&dlg.open)){pos=st.scrollLeft}
      else{pos+=dt*.035;var w=setW();if(pos>=w)pos-=w;st.scrollLeft=pos}
      requestAnimationFrame(tick)};
    requestAnimationFrame(tick);
  }
  var v=document.querySelector('dialog.view');if(!v)return;
  var pics=[].slice.call(document.querySelectorAll('.grid button,.strip button:not([data-clone])')),big=v.querySelector('img'),i=0;
  function show(n){i=(n+pics.length)%pics.length;var p=pics[i].querySelector('img');big.src=p.currentSrc||p.src;big.alt=p.alt}
  pics.forEach(function(b,n){b.addEventListener('click',function(){show(n);v.showModal()})});
  v.querySelector('.x').addEventListener('click',function(){v.close()});
  v.querySelector('.pv').addEventListener('click',function(){show(i-1)});
  v.querySelector('.nx').addEventListener('click',function(){show(i+1)});
  v.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
  v.addEventListener('click',function(e){if(e.target===v)v.close()});
})();

// The Paddock Edit category filters (link straight to one with /the-paddock-edit/#on-track)
(function(){
  var f=document.querySelector('.pe-filters');if(!f)return;
  var btns=[].slice.call(f.querySelectorAll('button')),items=[].slice.call(document.querySelectorAll('.pe-list [data-cat]')),empties=[].slice.call(document.querySelectorAll('[data-empty]'));
  function pick(c,push){
    if(!btns.some(function(b){return b.dataset.filter===c}))c='all';
    btns.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.filter===c?'true':'false')});
    var n=0;items.forEach(function(a){var on=c==='all'||a.dataset.cat===c;a.hidden=!on;if(on)n++});
    empties.forEach(function(e){e.hidden=!(n===0&&e.dataset.empty===c)});
    if(push&&history.replaceState)history.replaceState(null,'',c==='all'?location.pathname:'#'+c);
  }
  btns.forEach(function(b){b.addEventListener('click',function(){pick(b.dataset.filter,true)})});
  pick(location.hash.slice(1)||'all',false);
})();
