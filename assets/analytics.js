(function(){
  var ID='G-JDV90GXQ8S',KEY='lf-cookies';
  /* Solo se envían datos desde el dominio real; en local los eventos se muestran en la consola */
  var LIVE=/(^|\.)lifeus\.cl$/.test(location.hostname),on=false;

  function read(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function save(v){try{localStorage.setItem(KEY,v)}catch(e){}}

  /* Google Analytics se carga únicamente si la persona acepta las cookies */
  function start(){
    if(on)return;on=true;
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){window.dataLayer.push(arguments)};
    window.gtag('js',new Date());
    window.gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
    if(!LIVE)return;
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;
    document.head.appendChild(s);
  }
  function clearCookies(){
    document.cookie.split(';').forEach(function(c){
      var n=c.split('=')[0].trim();
      if(n.indexOf('_ga')!==0)return;
      ['',';domain=.lifeus.cl',';domain='+location.hostname].forEach(function(d){document.cookie=n+'=;max-age=0;path=/'+d});
    });
  }

  function track(name,params){
    if(!on)return;
    if(!LIVE&&window.console)console.log('[analytics]',name,JSON.stringify(params));
    window.gtag('event',name,params);
  }

  /* Dónde estaba el enlace: sirve para saber qué botón se usa más */
  function place(a){
    if(a.closest('.wa-float'))return 'boton_flotante';
    if(a.closest('.sw'))return 'selector';
    if(a.closest('.hd'))return 'menu';
    if(a.closest('footer'))return 'footer';
    var s=a.closest('section');return s&&s.id?s.id:'pagina';
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
    var h=a.getAttribute('href'),p={ubicacion:place(a)};
    if(h.indexOf('https://wa.me/')===0)track('whatsapp_click',p);
    else if(h.indexOf('linkedin.com/')>-1)track('linkedin_click',p);
    else if(h==='#contacto')track('agendar_click',p);
    else if(h==='/logistica/'||h==='/ingenieria/'){p.linea=h.replace(/\//g,'');track('linea_click',p)}
  });
  /* Formulario enviado con éxito (lo avisa site.js). No se envía ningún dato escrito en el formulario */
  document.addEventListener('lf:lead',function(e){track('generate_lead',{linea:e.detail.linea})});

  /* Aviso de cookies */
  var box=null;
  function close(){if(box){box.remove();box=null;document.body.classList.remove('has-ck')}}
  function banner(){
    if(box)return;
    box=document.createElement('div');box.className='ck-b';box.setAttribute('role','dialog');box.setAttribute('aria-label','Aviso de cookies');
    box.innerHTML='<p>Usamos cookies de Google Analytics para medir las visitas y mejorar el sitio. Solo se activan si las aceptas.</p><div><button type="button" class="ck-y">Aceptar</button><button type="button" class="ck-n">Rechazar</button></div>';
    box.querySelector('.ck-y').addEventListener('click',function(){save('si');window['ga-disable-'+ID]=false;start();close()});
    box.querySelector('.ck-n').addEventListener('click',function(){
      save('no');window['ga-disable-'+ID]=true;clearCookies();on=false;close();
    });
    document.body.appendChild(box);document.body.classList.add('has-ck');
  }

  /* Enlace en el pie para cambiar la decisión cuando se quiera */
  var foot=document.querySelector('.ft-b');
  if(foot){
    var b=document.createElement('button');b.type='button';b.className='ck-l';b.textContent='Preferencias de cookies';
    b.addEventListener('click',banner);foot.appendChild(b);
  }

  var choice=read();
  if(choice==='si')start();else if(choice!=='no')banner();
})();
