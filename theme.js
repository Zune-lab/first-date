/* Dùng chung cho index + invite: đổi sáng/tối (nhớ lựa chọn, đồng bộ khi quay lại trang) và nền động. Nạp trong <head>. */
(function(){
  var K='gift-theme',root=document.documentElement,dark=true,txt=0,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,bg,px=0,py=0,tx=0,ty=0,raf=0,bx=null,by=0;
  function read(){try{return localStorage.getItem(K)!=='light'}catch(e){return true}}
  function apply(){
    root.setAttribute('data-theme',dark?'dark':'light');
    var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',dark?'#030b1e':'#4aa8ee');
    var b=document.getElementById('theme');if(b)b.textContent=dark?'☀️':'🌙';
  }
  dark=read();apply();
  function R(a,b){return a+Math.random()*(b-a)}
  var BOAT='<svg class="bg-boat" viewBox="0 0 60 60"><rect x="29" y="4" width="2" height="38" fill="#0b2a47"/><path d="M28 6L28 40L9 40Z" fill="#fff"/><path d="M32 12L32 40L50 40Z" fill="#ffd6e7"/><path d="M5 42H55L47 55H13Z" fill="#0b2a47"/></svg>';
  function wave(){var d='M0 60Q100 10 200 60',i;for(i=1;i<12;i++)d+='T'+(200+i*200)+' 60';return '<path d="'+d+'V200H0Z"/>'}
  function build(){
    var SA='<rect x="24" y="86" width="252" height="46" rx="23"/><circle cx="82" cy="90" r="40"/><circle cx="138" cy="66" r="52"/><circle cx="204" cy="76" r="44"/><circle cx="252" cy="100" r="30"/><circle cx="44" cy="106" r="24"/>',
        SB='<rect x="20" y="58" width="180" height="34" rx="17"/><circle cx="62" cy="62" r="26"/><circle cx="112" cy="46" r="34"/><circle cx="162" cy="62" r="28"/>',
        HL=function(x,y,rx,ry,a){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" transform="rotate('+a+' '+x+' '+y+')" style="fill:var(--hl)"/>'},
        SYM=function(id,vb,sh,sx,sy,srx,sry,hl){return '<clipPath id="'+id+'c">'+sh+'</clipPath><symbol id="'+id+'" viewBox="'+vb+'" fill="url(#cg)">'+sh+'<g clip-path="url(#'+id+'c)"><ellipse cx="'+sx+'" cy="'+sy+'" rx="'+srx+'" ry="'+sry+'" style="fill:var(--cs)" opacity=".5"/></g>'+hl+'</symbol>'};
    var h='<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--cloud)"/><stop offset=".55" style="stop-color:var(--cloud)"/><stop offset="1" style="stop-color:var(--cs)"/></linearGradient></defs>'
      +SYM('cldA','0 0 300 140',SA,150,150,200,42,HL(120,38,26,12,-20)+HL(72,70,15,7,-25)+HL(192,54,17,8,-22))
      +SYM('cldB','0 0 220 100',SB,110,105,140,30,HL(102,28,18,8,-20)+HL(56,50,11,5,-25))+'</svg>';
    /* sao: chỉ 3 lớp (mỗi lớp nhiều chấm bằng box-shadow) để điện thoại không phải gánh hàng chục layer */
    var st='',g,j,sh;for(g=0;g<3;g++){sh=[];for(j=0;j<16;j++)sh.push(R(0,100).toFixed(1)+'vw '+R(0,60).toFixed(1)+'vh #fff');st+='<i class="bg-sg" style="--s:'+[1.5,2,2.6][g]+'px;--t:'+(3+g*1.7)+'s;--d:-'+(g*1.3)+'s;box-shadow:'+sh.join(',')+'"></i>'}
    h+='<div class="bg-night"><i class="bg-sky"></i><i class="bg-au"></i>'+st+'<i class="bg-shoot"></i><i class="bg-moon"></i></div><div class="bg-day"><i class="bg-sky"></i><i class="bg-rays"></i><i class="bg-sun"></i></div>';
    var C=[[8,'B',150,100],[22,'A',250,135],[40,'B',130,85],[56,'A',210,115]],i;
    for(i=0;i<C.length;i++)h+='<svg class="bg-cl" viewBox="'+(C[i][1]==='A'?'0 0 300 140':'0 0 220 100')+'" style="top:'+C[i][0]+'%;width:'+C[i][2]+'px;--sp:'+C[i][3]+'s;--dl:-'+R(0,C[i][3]).toFixed(0)+'s;--x:'+R(0,80).toFixed(0)+'vw"><use href="#cld'+C[i][1]+'"/></svg>';
    for(i=0;i<8;i++)h+='<i class="bg-bb" style="--l:'+R(2,96).toFixed(1)+'%;--w:'+R(6,18).toFixed(0)+'px;--t:'+R(9,18).toFixed(1)+'s;--d:-'+R(0,16).toFixed(1)+'s;--dx:'+R(-40,40).toFixed(0)+'px"></i>';
    var W=[['26vh',38,'normal',10],['20vh',30,'reverse',16],['15vh',23,'normal',24],['10vh',17,'reverse',34]];
    for(i=0;i<W.length;i++){if(i===2)h+=BOAT;h+='<svg class="bg-wv" viewBox="0 0 2400 200" preserveAspectRatio="none" style="--h:'+W[i][0]+';--sp:'+W[i][1]+'s;--dir:'+W[i][2]+';--k:'+W[i][3]+';--c:var(--w'+(i+1)+')">'+wave()+'</svg>'}
    bg=document.createElement('div');bg.className='bgfx';bg.setAttribute('aria-hidden','true');bg.innerHTML=h;
    document.body.insertBefore(bg,document.body.firstChild);
  }
  /* parallax: nền xê dịch nhẹ theo chuột (máy tính) hoặc độ nghiêng máy (điện thoại); gốc nghiêng tự thích nghi với cách bạn cầm máy */
  function tick(){px+=(tx-px)*.08;py+=(ty-py)*.08;bg.style.setProperty('--px',px.toFixed(3));bg.style.setProperty('--py',py.toFixed(3));raf=(Math.abs(tx-px)+Math.abs(ty-py)>.002)?requestAnimationFrame(tick):0}
  function aim(x,y){tx=Math.max(-1,Math.min(1,x));ty=Math.max(-1,Math.min(1,y));if(!raf)raf=requestAnimationFrame(tick)}
  function gyro(e){
    if(e.gamma==null||e.beta==null||innerWidth>innerHeight)return;
    if(bx===null){bx=e.gamma;by=e.beta}
    bx+=(e.gamma-bx)*.002;by+=(e.beta-by)*.002;
    aim((e.gamma-bx)/18,(e.beta-by)/18);
  }
  function parallax(){
    if(rm)return;
    addEventListener('pointermove',function(e){if(e.pointerType==='mouse')aim((e.clientX/innerWidth-.5)*2,(e.clientY/innerHeight-.5)*2)});
    var DO=window.DeviceOrientationEvent;
    if(DO&&typeof DO.requestPermission==='function'){addEventListener('click',function f(){removeEventListener('click',f);try{DO.requestPermission().then(function(r){if(r==='granted')addEventListener('deviceorientation',gyro)}).catch(function(){})}catch(e){}})}
    else if(DO)addEventListener('deviceorientation',gyro);
  }
  /* chạm vào chỗ trống: bay lên một ngôi sao / trái tim nhỏ */
  var lastTap=0;
  function sparkle(e){
    var t=e.target,n=Date.now();if(n-lastTap<120||(t.closest&&t.closest('a,button,.row,input,textarea,select,.tile,.fld,.sheet')))return;lastTap=n;
    var s=document.createElement('i'),dx=R(-24,24);
    s.className='tap';s.textContent=['✦','♡','✧','🌸','✿'][Math.random()*5|0];
    s.style.cssText='left:'+e.clientX+'px;top:'+e.clientY+'px;font-size:'+R(14,24).toFixed(0)+'px';document.body.appendChild(s);
    s.animate([{transform:'translate(-50%,-50%) scale(.4)',opacity:0},{transform:'translate(calc(-50% + '+dx+'px),-90%) scale(1.1)',opacity:1,offset:.25},{transform:'translate(calc(-50% + '+dx*1.6+'px),-260%) scale(.9)',opacity:0}],{duration:900,easing:'ease-out'}).onfinish=function(){s.remove()};
  }
  function sync(){var v=read();if(v!==dark){dark=v;apply()}}
  function ready(){
    build();parallax();if(!rm)addEventListener('pointerdown',sparkle,{passive:true});
    var b=document.getElementById('theme');
    if(!b){b=document.createElement('button');b.id='theme';b.className='theme';b.type='button';b.setAttribute('aria-label','Đổi giao diện sáng/tối');document.body.appendChild(b)}
    b.addEventListener('click',function(){
      b.classList.remove('spin');void b.offsetWidth;b.classList.add('spin');
      root.classList.add('tx');clearTimeout(txt);txt=setTimeout(function(){root.classList.remove('tx')},800);
      dark=!dark;try{localStorage.setItem(K,dark?'dark':'light')}catch(e){}apply();
    });
    apply();
  }
  /* quay lại bằng nút Back trên điện thoại (trang được khôi phục từ bộ nhớ đệm) hoặc đổi theme ở tab khác: đọc lại lựa chọn */
  addEventListener('pageshow',sync);addEventListener('storage',sync);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else ready();
})();
