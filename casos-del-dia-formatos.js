/* ===========================================================================
   EL CASO DEL DÍA · FORMATOS DE LA SEMANA
   Lunes usa el motor de "Interrogatorio" (en la página).
   Acá están: Martes (La clave), Miércoles (El cifrado), Jueves (La línea de tiempo),
   Viernes (El plano) y Domingo (El Gran Caso).
   Semana 1 · "La señal fantasma" · Radio Eco Sur
   =========================================================================== */
(function(){
'use strict';
var TZ='America/Argentina/Buenos_Aires',K='cd4_',INICIO='2026-11-30';
var Q=new URLSearchParams(window.CD_PROD?'':location.search);   // en la web publicada no hay parámetros de prueba
function $(s){return document.querySelector(s)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function ls(k,def){try{var v=localStorage.getItem(K+k);return v?JSON.parse(v):def}catch(e){return def}}
function ss(k,v){try{localStorage.setItem(K+k,JSON.stringify(v))}catch(e){}}
function ev(n,p){try{if(typeof gtag==='function')gtag('event',n,p||{})}catch(e){}}
function hoyBA(){return Q.get('hoy')||new Intl.DateTimeFormat('en-CA',{timeZone:TZ}).format(new Date())}
function utc(s){var p=s.split('-');return Date.UTC(+p[0],+p[1]-1,+p[2])}
function dias(a,b){return Math.round((utc(b)-utc(a))/864e5)}
function dow(s){return new Date(utc(s)).getUTCDay()}
function mod(a,n){return((a%n)+n)%n}
function semanaDe(f){return Math.floor(dias(INICIO,f)/7)}
function quedan(){var p=new Intl.DateTimeFormat('en-GB',{timeZone:TZ,hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).formatToParts(new Date()),o={};p.forEach(function(x){o[x.type]=+x.value});var s=86400-(o.hour%24*3600+o.minute*60+o.second);return[Math.floor(s/3600),Math.floor(s%3600/60),s%60].map(function(x){return String(x).padStart(2,'0')}).join(':')}
function rango(n){return n>=30?'Comisario/a':n>=15?'Inspector/a':n>=5?'Detective':'Aprendiz'}
function tiempo(ms){var s=Math.max(1,Math.round(ms/1000)),m=Math.floor(s/60);return m+':'+String(s%60).padStart(2,'0')}

var NOM=['','Interrogatorio','La clave','El cifrado','La línea de tiempo','El plano','El crucigrama','El Gran Caso'];
var LARGO=['','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
var CORTO=['','Lun','Mar','Mié','Jue','Vie','Sáb','Dom'];
var hoy=hoyBA();

/* --- qué día es --- */
var DIA=0;
if(Q.get('dia'))DIA=Math.max(1,Math.min(7,+Q.get('dia')||1));
else if(Q.has('dom'))DIA=7;
else if(!Q.has('caso')){var w=dow(hoy);DIA=w===0?7:w}
window.CD_DIA=DIA;
window.CD_TEASE={1:'Mañana: una cinta sin etiqueta aparece en el estudio B.'};
window.cdBarra=function(d){if(window.CD_PROD)return '';var l='';for(var i=1;i<=7;i++)l+='<a href="?dia='+i+'"'+(i===d?' style="border-color:#d4a017;color:#d4a017"':'')+'>'+CORTO[i]+'</a>';return '<div class="cd-test">🧪 PRUEBA · semana completa: '+l+'<button id="cdReset">borrar mi avance</button></div>'};
/* --- cupón semanal: 20% en el caso de la semana (códigos ofuscados en casos-del-dia-datos.js) --- */
function decod(hex){var k='archivo0',s='';for(var i=0;i<hex.length;i+=2)s+=String.fromCharCode(parseInt(hex.substr(i,2),16)^k.charCodeAt((i/2)%k.length));return s}
function fdm(s){var p=s.split('-');return p[2]+'/'+p[1]}
window.cdCuponHtml=function(si){
  var C=(window.CD_CUPONES||[])[si===undefined?semanaDe(hoy):si];
  if(!C)return '<div class="cd-cupon"><small>Frase completa</small><span>Esta semana todavía no tiene cupón cargado.</span></div>';
  var code=decod(C.c),vencido=hoy>C.h,pronto=hoy<C.d;
  var h='<div class="cd-cupon"><small>Frase completa · tu código</small>';
  h+=vencido?'<b style="opacity:.4;text-decoration:line-through">'+esc(code)+'</b><span>Este código venció el '+fdm(C.h)+'.</span>':'<b>'+esc(code)+'</b>';
  h+='<span>20% de descuento en <a href="'+C.u+'" style="color:#d4a017">'+esc(C.p)+'</a> · 1 uso por cliente · válido del '+fdm(C.d)+' al '+fdm(C.h)+'</span>';
  if(pronto)h+='<span style="color:#e2604f">Todavía no está activo: empieza a valer el '+fdm(C.d)+'.</span>';
  if(!vencido)h+='<button type="button" class="cd-btn sec" data-copiar="'+esc(code)+'" style="margin-top:.6rem">COPIAR CÓDIGO</button><a class="cd-btn" id="cdUsar" href="https://archivocero.mitiendanube.com/discount/'+encodeURIComponent(code)+'" target="_blank" rel="noopener" style="display:block;text-align:center;text-decoration:none">USAR AHORA EN LA TIENDA</a>';
  return h+'</div>'};
document.addEventListener('click',function(e){
  var b=e.target.closest('[data-copiar]');if(b){var c=b.getAttribute('data-copiar');ev('cd4_copiar_cupon',{semana:semanaDe(hoy)});
    if(navigator.clipboard)navigator.clipboard.writeText(c).then(function(){b.textContent='¡Copiado!';setTimeout(function(){b.textContent='COPIAR CÓDIGO'},1800)});return}
  if(e.target.closest('#cdUsar'))ev('cd4_usar_cupon',{semana:semanaDe(hoy)})});
/* --- suscripción al newsletter (mismo formulario de Brevo que newsletter.js: doble confirmación por email) --- */
var NEWS_ACTION='https://5ae6c970.sibforms.com/serve/MUIFAPN0edqQURoxvviGSyNaFxAeIFBvqOjiKRIitwddyN8SC1z3VZYc7NCUtGQdaVKXT6YUtH7xktbOXp9dbIyf9x4hyPIijGoLr2d2gnTdIHfnQ-fFJJnXHtoroc58qeldA_wMlgdAlR7E6nfNrD1sHfjVQO7gEegSInwjFoF0qzSSjDzwZeF1b-hHDRfL576tOyEmqIoihYx50Q==';
(function(){if(!document.getElementsByName('cd-news-frame').length){var i=document.createElement('iframe');i.name='cd-news-frame';i.title='';i.style.display='none';i.setAttribute('aria-hidden','true');document.body.appendChild(i)}})();
window.cdNewsHtml=function(){
  if(ls('news_ok',false))return '<div class="cd-card" style="margin-top:1.1rem;text-align:center"><h2>¡Casi listo!</h2><p class="cd-escena" style="font-size:.98rem">Te enviamos un email para confirmar tu suscripción. Si no lo ves, revisá spam o promociones.</p></div>';
  return '<div class="cd-card" style="margin-top:1.1rem"><h2>Descuentos y novedades</h2><p class="cd-escena" style="font-size:.98rem">Dejá tu email y recibí casos nuevos, descuentos y novedades de Archivo Cero. Sin spam.</p><form id="cdNewsF" class="cd-nl" method="post" action="'+NEWS_ACTION+'" target="cd-news-frame" novalidate><input type="email" name="EMAIL" id="cdNewsE" placeholder="tu@email.com" autocomplete="email" required><input type="text" name="email_address_check" value="" tabindex="-1" autocomplete="off" aria-hidden="true" class="cd-hp"><input type="hidden" name="locale" value="es"><input type="hidden" name="html_type" value="simple"><button type="submit" class="cd-btn">SUSCRIBIRME</button></form><p class="cd-nota" id="cdNewsErr" style="color:#e2604f;text-align:left"></p><p class="cd-nota" style="text-align:left">Te mandamos un email para confirmar la suscripción. Podés darte de baja cuando quieras.</p></div>'};
document.addEventListener('submit',function(e){
  var f=e.target;if(!f||f.id!=='cdNewsF')return;
  var inp=f.querySelector('#cdNewsE'),err=document.getElementById('cdNewsErr'),v=(inp.value||'').trim();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){e.preventDefault();if(err)err.textContent='Revisá el email: parece que falta algo.';inp.focus();return}
  ev('newsletter_suscripcion',{origen:'caso_del_dia'});
  setTimeout(function(){ss('news_ok',true);var c=f.closest('.cd-card');if(c)c.outerHTML=window.cdNewsHtml()},500)});
/* --- contexto de la semana: "Semana N · Día X de 7", frase con tus palabras y tarjeta de qué es esto --- */
var introAbierta=!ls('intro_visto',false);ss('intro_visto',true);
document.addEventListener('toggle',function(e){if(e.target&&e.target.id==='cdIntro'){introAbierta=e.target.open;ev('cd4_intro_'+(introAbierta?'abrir':'cerrar'),{})}},true);
window.cdContextoHtml=function(d){
  if(!d)return '';
  var si=Math.max(0,semanaDe(hoy)),S=(window.CD_SEMANAS||[])[mod(si,Math.max((window.CD_SEMANAS||[]).length,1))]||{frase:[],caso:{nombre:'',url:'/'}};
  var fr=ls('frag_'+si,[]),frase=S.frase||[],caso=S.caso||{nombre:'',url:'/'};
  var sin=S.sinopsis||'Cada día hay un expediente nuevo con un formato distinto, y las pistas de la semana se van uniendo en una misma historia.';
  var h='<div class="cd-prog"><small>Semana '+(si+1)+(S.nombre?' · '+esc(S.nombre):'')+' · Día '+d+' de 7</small><div class="cd-frag">';
  frase.forEach(function(w,i){var ok=fr.indexOf(i)>=0;h+='<span class="'+(ok?'ok':(i===d-1?'hoy':''))+'">'+(ok?esc(w):'•••')+'</span>'});
  h+='</div></div>';
  h+='<details class="cd-intro" id="cdIntro"'+(introAbierta?' open':'')+'><summary>¿De qué va esto?</summary><div class="cd-intro-c">';
  h+='<p><b>El Caso del Día</b> es un expediente nuevo cada día, de lunes a domingo. Cada día es un juego distinto, pero todos cuentan la misma historia durante la semana.</p>';
  h+='<p><b>Esta semana:</b> '+esc(sin)+'</p>';
  h+='<p><b>Cómo se gana:</b> cada caso que resolvés revela una palabra de la frase de la semana. Con las 7 armás la frase y ganás un 20% de descuento en <a href="'+caso.url+'" style="color:#d4a017">'+esc(caso.nombre)+'</a>.</p>';
  h+='<p class="cd-nota" style="text-align:left;margin:.4rem 0 0">Los casos se juegan el día en que salen.</p></div></details>';
  return h};
/* --- web publicada: solo hay contenido escrito para SEM_ACTIVAS semanas; antes y después se muestra una pantalla de espera --- */
var SEM_ACTIVAS=1;
if(window.CD_PROD){
  var sw=semanaDe(hoy);
  if(sw<0||sw>=SEM_ACTIVAS){
    window.CD_PAUSA=true;
    var ap=$('#cd'),h0='<div class="cd-top"><p class="cd-kicker">// Archivo Cero® · un expediente por día</p><h1>El <span class="a">Caso</span> del Día</h1>';
    if(sw<0)h0+='<p class="cd-titulo">Arranca el lunes '+fdm(INICIO)+'</p></div><div class="cd-card"><p class="cd-escena">Un expediente nuevo cada día, de lunes a domingo. Cada día es un juego distinto y todos cuentan una misma historia. Volvé el lunes.</p></div>';
    else{
      h0+='<p class="cd-titulo">La próxima semana está en preparación</p></div><div class="cd-card"><p class="cd-escena">Terminó la primera semana de El Caso del Día. Estamos armando los próximos expedientes. Dejá tu email y te avisamos cuando vuelva.</p></div>';
      var f7=ls('f7',null),gano=(ls('frag_0',[]).length>=7)||!!(f7&&f7.frase&&f7.frase.ok),C0=(window.CD_CUPONES||[])[0];
      if(gano&&C0&&hoy<=C0.h)h0+='<div class="cd-card"><h2>Tu código de la semana 1</h2>'+window.cdCuponHtml(0)+'</div>'}
    h0+=window.cdNewsHtml()+'<p class="cd-nota" style="margin-top:1.2rem"><a href="/" style="color:#d4a017">← Volver al inicio</a></p>';
    ap.innerHTML=h0;ev('cd4_pausa',{semana:sw});
    return}}if([2,3,4,5,6,7].indexOf(DIA)<0)return;   // lunes y sábado: motor de interrogatorio

var app=$('#cd');
var SEM=window.CD_SEMANAS||[],S0=SEM[mod(semanaDe(hoy),Math.max(SEM.length,1))]||{frase:[],caso:{nombre:'',url:'/'}};
var FRASE=S0.frase,CASO=S0.caso;

function racha(){return ls('racha',{ult:'',n:0,total:0})}
function registrar(idx){
  var r=racha(),ayer=new Date(utc(hoy)-864e5).toISOString().slice(0,10);
  if(r.ult!==hoy){r.n=(r.ult===ayer)?r.n+1:1;r.ult=hoy;r.total=(r.total||0)+1;ss('racha',r)}
  var sem=semanaDe(hoy),fr=ls('frag_'+sem,[]),nuevo=fr.indexOf(idx)<0;if(nuevo){fr.push(idx);ss('frag_'+sem,fr)}return nuevo}
function norm(s){return String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toUpperCase().replace(/[^A-Z]/g,'')}
function bloqueFrag(fr,nuevo){
  var f7=ls('f7',null),okFrase=!!(f7&&f7.frase&&f7.frase.ok);
  if(okFrase){fr=[];FRASE.forEach(function(w,i){fr.push(i)})}
  var h='<div class="cd-card"><h2>Misterio de la semana</h2><p class="cd-nota" style="text-align:left;margin:0 0 .4rem">Cada caso resuelto revela una palabra. Con las 7 armás la frase de la semana y ganás un código de descuento para <a href="'+CASO.url+'" style="color:#d4a017">'+CASO.nombre+'</a>.</p><div class="cd-frag">';
  FRASE.forEach(function(w,i){var ok=fr.indexOf(i)>=0;h+='<span class="'+(ok?(i===nuevo?'ok nuevo':'ok'):'')+'">'+(ok?esc(w):'•••')+'</span>'});
  h+='</div>';
  if(fr.length>=FRASE.length&&FRASE.length)h+=window.cdCuponHtml();
  return h+'</div>'}
function cabeceraBase(d,titulo){
  var r=racha();
  return '<div class="cd-top"><p class="cd-kicker">// Archivo Cero® · un expediente por día</p><h1>El <span class="a">Caso</span> del Día</h1><p class="cd-titulo">'+LARGO[d]+' · '+NOM[d]+'<br>«'+esc(titulo)+'»</p><div class="cd-meta"><div><small>Expediente</small><b>#'+d+'</b></div><div><small>Próximo en</small><b id="cdCuenta">'+quedan()+'</b></div><div><small>Racha</small><b>'+r.n+'</b></div><div><small>Rango</small><b class="rg">'+rango(r.total||0)+'</b></div></div></div>'}
function cabecera(d,titulo){return cabeceraBase(d,titulo)+window.cdContextoHtml(d)}
function arranca(st){if(!st.t0)st.t0=Date.now()}

/* --- cierre común (resultado, compartir, CTA, tease) --- */
function cierre(d,st,o){
  var t=tiempo((st.t1||Date.now())-(st.t0||Date.now())),fr=ls('frag_'+semanaDe(hoy),[]),h;
  if(st.perdido){
    h='<div class="cd-res no"><h2>CASO PERDIDO</h2><div class="cd-sello perdido"><b>✕ ✕ ✕</b><small>Expediente #'+d+' · sin resolver</small></div>'+(o.extra||'')+'<div class="cd-ex"><small>Cómo se resolvía</small><p>'+esc(o.exp)+'</p></div></div>'+bloqueFrag(fr,-1)+'<p class="cd-nota" style="margin:-.6rem 0 1rem">Hoy no sumás palabra a la frase.</p>'
  }else{
    h='<div class="cd-res"><h2>CASO RESUELTO</h2><div class="cd-sello"><b>ARCHIVO<i>_</i>CERO</b><small>Caso cerrado · Expediente #'+d+'</small></div>'+(o.extra||'')+'<p style="text-align:center">Resuelto en <b style="color:#d4a017">'+t+'</b>.</p><div class="cd-ex"><small>Cómo se resolvía</small><p>'+esc(o.exp)+'</p></div></div>'+bloqueFrag(fr,st.nuevo?d-1:-1)}
  h+=(o.despues||'');
  h+='<button class="cd-btn" id="cdShare">Compartir mi resultado</button>';
  h+='<div class="cd-card" style="margin-top:1.1rem;text-align:center"><h2>¿Querés un caso entero?</h2><p class="cd-escena" style="font-size:.98rem">Probá dos casos completos <b style="color:#d4a017">gratis</b>: uno en PDF y otro interactivo online.</p><a class="cd-btn" id="cdCta" href="/caso-gratis" style="display:block;text-align:center;text-decoration:none">PEDIR LOS CASOS GRATIS</a></div>';
  h+=window.cdNewsHtml();
  h+='<p class="cd-tease">'+esc(o.tease)+'</p>';
  return h}
function textoCompartir(d,st,lineas){
  var t=tiempo((st.t1||Date.now())-(st.t0||Date.now()));
  return 'El Caso del Día · Expediente #'+d+' ('+NOM[d]+')\n'+(lineas?lineas+'\n':'')+(st.perdido?'✕ CASO PERDIDO':'ARCHIVO_CERO · CASO CERRADO en '+t)+'\narchivo0.com.ar/caso-del-dia'}
function ganar(d,st){st.fin=true;st.t1=Date.now();st.nuevo=registrar(d-1);ev('cd4_resuelto',{expediente:d,formato:NOM[d],segundos:Math.round((st.t1-(st.t0||st.t1))/1000)})}
function perder(d,st){st.fin=true;st.t1=Date.now();st.perdido=true;ev('cd4_perdido',{expediente:d,formato:NOM[d]})}

/* ==========================  MARTES · LA CLAVE  ========================== */
var W='CINTA',HINTS=[[0,'Objeto hallado en la casetera del estudio B, sin etiqueta.'],[2,'Se usaba para guardar sonido mucho antes del streaming.'],[4,'Tiene grabada la señal extraña que se escuchó al aire el lunes a las 20:30.'],[5,'Empieza con C.']];
var D2={tease:'Mañana: un papel con un mensaje que nadie puede leer.',exp:'La palabra era CINTA: la cinta B-7, que alguien dejó sin etiqueta en la casetera del estudio B. Tiene grabada la señal extraña que se escuchó al aire el lunes a las 20:30. Nadie sabe quién la dejó ahí.'};
function evalG(g){var r=['0','0','0','0','0'],cnt={},i;for(i=0;i<5;i++){if(g[i]===W[i])r[i]='2';else cnt[W[i]]=(cnt[W[i]]||0)+1}for(i=0;i<5;i++){if(r[i]!=='2'&&cnt[g[i]]>0){r[i]='1';cnt[g[i]]--}}return r.join('')}
var st2=ls('f2',null)||{g:[],act:'',fin:false,perdido:false,t0:0,t1:0},msg2='';
function vClave(){
  var h=cabecera(2,'La cinta sin etiqueta');
  h+='<div class="cd-regla"><b>Adiviná la palabra del expediente.</b> Tiene 5 letras y tenés 6 intentos. <span class="wd-ley c2">dorado</span> en su lugar · <span class="wd-ley c1">rojo</span> está, pero en otro lugar · <span class="wd-ley c0">gris</span> no está.</div>';
  var nG=st2.g.length,kb={},i,j;
  h+='<div class="cd-card"><div class="wd">';
  for(i=0;i<6;i++){
    h+='<div class="wd-row">';
    var ev2=i<nG?evalG(st2.g[i]):null;
    for(j=0;j<5;j++){
      var ch='',cl='wd-t';
      if(i<nG){ch=st2.g[i][j];cl+=' c'+ev2[j];var s=+ev2[j];if(kb[ch]===undefined||s>kb[ch])kb[ch]=s}
      else if(i===nG&&!st2.fin){ch=st2.act[j]||'';if(ch)cl+=' lleno'}
      h+='<div class="'+cl+'">'+ch+'</div>'}
    h+='</div>'}
  h+='</div>'+(msg2?'<p class="cd-msg mal">'+esc(msg2)+'</p>':'')+'</div>';
  h+='<div class="cd-card"><h2>Pistas</h2><div class="cd-pistas">';
  HINTS.forEach(function(p){if(nG>=p[0]||st2.fin)h+='<div class="cd-pista"><small>Pista '+(HINTS.indexOf(p)+1)+'</small>'+esc(p[1])+'</div>';else h+='<div class="cd-pista lock"><small>Pista '+(HINTS.indexOf(p)+1)+'</small>🔒 Se abre tras '+p[0]+' intentos</div>'});
  h+='</div></div>';
  if(!st2.fin){
    var rows=['QWERTYUIOP','ASDFGHJKLÑ','ZXCVBNM'];
    h+='<div class="wd-kb">';
    rows.forEach(function(r,ri){h+='<div class="wd-kr">';if(ri===2)h+='<button type="button" class="wd-k wide" data-k="ENTER">ENVIAR</button>';r.split('').forEach(function(c){var s=kb[c];h+='<button type="button" class="wd-k'+(s===2?' c2':s===1?' c1':s===0?' c0':'')+'" data-k="'+c+'">'+c+'</button>'});if(ri===2)h+='<button type="button" class="wd-k wide" data-k="BACK">⌫</button>';h+='</div>'});
    h+='</div>'}
  else{
    var lin=st2.g.map(function(g){return evalG(g).split('').map(function(x){return x==='2'?'■':x==='1'?'▣':'□'}).join('')}).join('\n');
    h+=cierre(2,st2,{exp:D2.exp,tease:D2.tease,extra:'<p style="text-align:center">La palabra era <b style="color:#d4a017">'+W+'</b>.</p>',lineas:lin})}
  return h+window.cdBarra(2)}
function lineasClave(){return st2.g.map(function(g){return evalG(g).split('').map(function(x){return x==='2'?'■':x==='1'?'▣':'□'}).join('')}).join('\n')}
function tecla(k){
  if(st2.fin)return;msg2='';
  if(k==='ENTER'){
    if(st2.act.length<5){msg2='Faltan letras.';vista();return}
    arranca(st2);st2.g.push(st2.act);var g=st2.act;st2.act='';ev('cd4_clave_intento',{n:st2.g.length});
    if(g===W)ganar(2,st2);else if(st2.g.length>=6)perder(2,st2);
  }else if(k==='BACK'){st2.act=st2.act.slice(0,-1)}
  else if(st2.act.length<5){st2.act+=k}
  ss('f2',st2);vista()}

/* ========================  MIÉRCOLES · EL CIFRADO  ======================== */
var PLANO='LA CINTA SE GRABO CON UNA LLAVE MAESTRA',CLAVE=6,MAXI=5;
function desp(s,n){return s.replace(/[A-Z]/g,function(c){return String.fromCharCode((((c.charCodeAt(0)-65+n)%26)+26)%26+65)})}
var CIF=desp(PLANO,CLAVE);
var D3={tease:'Mañana: ordená la noche en que todo pasó.',exp:'La nota decía que la clave era la cantidad de letras del nombre de la radio: ECO SUR, seis letras. Con esa clave el mensaje dice «'+PLANO+'»: el estudio B se abrió con una llave maestra.'};
var st3=ls('f3',null)||{disc:3,ints:[],fin:false,perdido:false,t0:0,t1:0};
function vCifrado(){
  var h=cabecera(3,'El mensaje de la casetera');
  h+='<div class="cd-regla"><b>Descifrá el mensaje.</b> Cada letra está corrida hacia adelante tantos lugares como indique la clave. Elegí una clave y probala: tenés '+MAXI+' intentos.</div>';
  h+='<div class="cd-card"><h2>El papel</h2><p class="cd-cifra">'+esc(CIF)+'</p></div>';
  h+='<div class="cd-card"><h2>Pistas</h2><div class="cd-pistas"><div class="cd-pista"><small>Nota manuscrita</small>«La llave es la cantidad de letras del nombre de la radio.»</div><div class="cd-pista"><small>Cartel de la puerta</small>RADIO ECO SUR · FM 98.7</div></div></div>';
  h+='<div class="cd-card"><h2>El disco</h2>';
  if(!st3.fin)h+='<div class="dk"><button type="button" class="dk-b" data-disc="-1">−</button><div class="dk-n"><small>Clave</small><b>'+st3.disc+'</b></div><button type="button" class="dk-b" data-disc="1">+</button></div><button class="cd-btn" id="cdProbar">PROBAR CLAVE '+st3.disc+'</button><p class="cd-nota">Intentos: '+st3.ints.length+' de '+MAXI+'</p>';
  if(st3.ints.length){h+='<h3 class="cd-h3">Tus intentos</h3><div class="cd-pistas">';st3.ints.forEach(function(n){h+='<div class="cd-pista'+(n===CLAVE?'':' lock')+'"><small>Clave '+n+'</small>'+esc(desp(CIF,-n))+'</div>'});h+='</div>'}
  h+='</div>';
  if(st3.fin)h+=cierre(3,st3,{exp:D3.exp,tease:D3.tease,extra:'<p class="cd-cifra" style="color:#d4a017;margin:.4rem 0">'+esc(PLANO)+'</p>',lineas:''});
  return h+window.cdBarra(3)}
function probar(){
  if(st3.fin||st3.ints.indexOf(st3.disc)>=0)return;arranca(st3);st3.ints.push(st3.disc);ev('cd4_cifrado_intento',{clave:st3.disc});
  if(st3.disc===CLAVE)ganar(3,st3);else if(st3.ints.length>=MAXI)perder(3,st3);
  ss('f3',st3);vista()}

/* =====================  JUEVES · LA LÍNEA DE TIEMPO  ===================== */
var EVT={a:'Tito abre la radio por la puerta de la calle',b:'Se graba la cinta B-7 en el estudio B',c:'Camila empieza el programa al aire',d:'Sale al aire la señal misteriosa',e:'Desaparece el disco de oro del depósito'};
var ORDEN=['a','b','c','d','e'],BARAJA=['d','a','e','c','b'],MAXE=3;
var PIST4=[['Puerta de calle','La primera apertura de la puerta fue a las 19:30. Antes de eso no había nadie en el edificio.'],['Planilla del estudio B','La cinta B-7 ya estaba grabada cuando empezó el programa, pero el estudio estaba cerrado hasta que se abrió la puerta.'],['Audio al aire','El programa de Camila empezó a las 20:00.'],['Registro de emisión','La señal misteriosa salió 30 minutos después de que empezara el programa.'],['Depósito','El disco todavía estaba en su lugar cuando salió la señal.']];
var D4={tease:'Mañana: ubicá a cada uno en el plano de la radio.',exp:'La puerta se abrió a las 19:30 (Tito), la cinta B-7 se grabó antes de las 20:00, el programa empezó a las 20:00, la señal salió a las 20:30 y el disco desapareció después. Ese fue el orden de la noche.'};
var st4=ls('f4',null)||{ord:[],err:0,fin:false,perdido:false,t0:0,t1:0},msg4='';
function vTiempo(){
  var h=cabecera(4,'La noche en Eco Sur');
  h+='<div class="cd-regla"><b>Ordená los hechos.</b> Tocá primero lo que pasó antes y seguí hasta lo último. Cada error cuenta: con '+MAXE+' errores se cierra el caso.</div>';
  h+='<div class="cd-card"><h2>Las pruebas</h2><div class="cd-pistas">';PIST4.forEach(function(p){h+='<div class="cd-pista"><small>'+esc(p[0])+'</small>'+esc(p[1])+'</div>'});h+='</div></div>';
  h+='<div class="cd-card"><h2>La noche, en orden</h2>';
  h+='<ol class="tl">';
  var fin=st4.fin,lista=fin&&st4.perdido?ORDEN:st4.ord;
  lista.forEach(function(id,i){h+='<li class="'+((fin&&st4.perdido&&st4.ord.indexOf(id)<0)?'falta':'ok')+'"><span>'+(i+1)+'</span>'+esc(EVT[id])+'</li>'});
  h+='</ol>';
  if(!fin){
    h+='<h3 class="cd-h3">¿Qué pasó '+(st4.ord.length?'después':'primero')+'?</h3><div class="cd-ops">';
    BARAJA.forEach(function(id){if(st4.ord.indexOf(id)<0)h+='<button type="button" class="cd-op" data-ev="'+id+'"><span class="cd-on" style="font-size:1.15rem">'+esc(EVT[id])+'</span></button>'});
    h+='</div>'+(msg4?'<p class="cd-msg mal">'+esc(msg4)+'</p>':'')+'<p class="cd-nota">Errores: '+st4.err+' de '+MAXE+'</p>'}
  h+='</div>';
  if(fin)h+=cierre(4,st4,{exp:D4.exp,tease:D4.tease,lineas:'Errores: '+(st4.err?new Array(st4.err+1).join('✕'):'0')});
  return h+window.cdBarra(4)}
function tocaEv(id){
  if(st4.fin||st4.ord.indexOf(id)>=0)return;arranca(st4);msg4='';
  if(id===ORDEN[st4.ord.length]){st4.ord.push(id);if(st4.ord.length===ORDEN.length)ganar(4,st4)}
  else{st4.err++;msg4='No: antes pasó otra cosa. Revisá las pruebas.';if(st4.err>=MAXE)perder(4,st4)}
  ss('f4',st4);vista()}

/* =========================  VIERNES · EL PLANO  ========================= */
var GENTE=[{id:'c',n:'Camila Ortiz',r:'Locutora'},{id:'r',n:'Ramiro Blanco',r:'Técnico de sonido'},{id:'e',n:'Elena Vidal',r:'Productora'},{id:'t',n:'Tito Gómez',r:'Conserje'}];
var LUG=[{id:'cab',n:'Cabina'},{id:'ter',n:'Terraza'},{id:'pas',n:'Pasillo'},{id:'dep',n:'Depósito'}];
var SOL5={c:'cab',r:'ter',e:'pas',t:'dep'},INT5=3;
var PIST5=[['Audio al aire','Durante el programa, de 20:00 a 22:00, se escucha solo la voz de Camila.'],['Central telefónica','Las 14 llamadas del interno del pasillo fueron atendidas por una voz de mujer.'],['Cerradura de la terraza','La puerta de la terraza solo se abre con la llave del técnico.'],['Registro de portería','A las 19:35 el conserje retiró la llave maestra, que abre el depósito y el estudio B.'],['Cámara del pasillo','Camila entra a la cabina a las 19:40 y no sale hasta las 22:00.']];
var D5={tease:'Mañana: un crucigrama con las piezas de la semana.',exp:'Camila estaba en cabina, al aire; Ramiro en la terraza, con la llave del técnico; Elena en el pasillo, atendiendo llamadas; y Tito en el depósito, con la llave maestra. A las 20:30, cuando salió la señal, cada uno estaba en su puesto.'};
var st5=ls('f5',null)||{asig:{},ints:[],fin:false,perdido:false,t0:0,t1:0},msg5='';
if(!st5.asig)st5.asig={};if(!st5.ints)st5.ints=[];
function vPlano(){
  var h=cabecera(5,'Quién estaba dónde');
  h+='<div class="cd-regla"><b>Armá el plano de las 20:30</b>, cuando salió la señal. Ubicá a cada persona en su lugar con las pruebas. Cada lugar tiene una sola persona. Tenés '+INT5+' intentos y después de cada uno te decimos cuántos acertaste.</div>';
  h+='<div class="cd-card"><h2>Las pruebas</h2><div class="cd-pistas">';PIST5.forEach(function(p){h+='<div class="cd-pista"><small>'+esc(p[0])+'</small>'+esc(p[1])+'</div>'});h+='</div></div>';
  h+='<div class="cd-card"><h2>El plano</h2><div class="pl">';
  GENTE.forEach(function(g){
    var sel=st5.fin&&st5.perdido?SOL5[g.id]:st5.asig[g.id];
    h+='<div class="pl-f"><div class="pl-p"><b>'+esc(g.n)+'</b><small>'+esc(g.r)+'</small></div><div class="pl-l">';
    LUG.forEach(function(l){h+='<button type="button" class="pl-b'+(sel===l.id?' on':'')+(st5.fin&&sel===l.id?' ok':'')+'" data-pl="'+g.id+':'+l.id+'" '+(st5.fin?'disabled':'')+'>'+esc(l.n)+'</button>'});
    h+='</div></div>'});
  h+='</div>';
  if(!st5.fin){
    h+='<button class="cd-btn" id="cdVerif">VERIFICAR PLANO</button>'+(msg5?'<p class="cd-msg mal">'+esc(msg5)+'</p>':'')+'<p class="cd-nota">Intentos: '+st5.ints.length+' de '+INT5+'</p>'}
  if(st5.ints.length){h+='<h3 class="cd-h3">Tus intentos</h3><div class="cd-pistas">';st5.ints.forEach(function(n,i){h+='<div class="cd-pista'+(n===4?'':' lock')+'"><small>Intento '+(i+1)+'</small>'+n+' de 4 en su lugar</div>'});h+='</div>'}
  h+='</div>';
  if(st5.fin)h+=cierre(5,st5,{exp:D5.exp,tease:D5.tease,lineas:''});
  return h+window.cdBarra(5)}
function tocaPl(g,l){
  if(st5.fin)return;msg5='';
  for(var k in st5.asig)if(k!==g&&st5.asig[k]===l)delete st5.asig[k];   // un lugar, una persona
  if(st5.asig[g]===l)delete st5.asig[g];else st5.asig[g]=l;
  ss('f5',st5);vista()}
function verificar(){
  if(st5.fin)return;
  if(Object.keys(st5.asig).length<4){msg5='Falta ubicar a alguien.';vista();return}
  arranca(st5);var ok=0;GENTE.forEach(function(g){if(st5.asig[g.id]===SOL5[g.id])ok++});
  st5.ints.push(ok);ev('cd4_plano_intento',{aciertos:ok,n:st5.ints.length});
  if(ok===4)ganar(5,st5);else if(st5.ints.length>=INT5)perder(5,st5);
  ss('f5',st5);vista()}

/* =====================  SÁBADO · EL CRUCIGRAMA  ===================== */
var CW=[{n:1,dir:'v',r:0,c:1,w:'LLAVE',cl:'Se usó una maestra para abrir el estudio B, donde apareció la cinta.'},
 {n:2,dir:'v',r:0,c:3,w:'DISCO',cl:'Objeto de oro que desapareció el lunes.'},
 {n:3,dir:'v',r:0,c:7,w:'RADIO',cl:'Eco Sur es una, y es donde pasó todo.'},
 {n:4,dir:'v',r:1,c:5,w:'CABINA',cl:'Lugar desde donde Camila salía al aire.'},
 {n:5,dir:'h',r:4,c:0,w:'DEPOSITO',cl:'Allí colgaba el disco de oro antes de desaparecer.'}];
var FIL6=7,COL6=8,SOL6={},PER6={},ORDEN6=[];
CW.forEach(function(p,i){for(var k=0;k<p.w.length;k++){var r=p.r+(p.dir==='v'?k:0),c=p.c+(p.dir==='h'?k:0),key=r+','+c;SOL6[key]=p.w[k];(PER6[key]=PER6[key]||[]).push(i);if(k===0)p.k0=key}});
var D6={tease:'Mañana, domingo: El Gran Caso.',exp:'Las cinco palabras son las piezas de la semana: la LLAVE maestra, el DISCO de oro, la RADIO, la CABINA de Camila y el DEPOSITO. Al completar la grilla aparece una nota pegada en el depósito, donde colgaba el disco: «Temporizador programado: 20:30, cinta B-7».'};
var st6=ls('f6',null)||{L:{},rev:0,fin:false,perdido:false,t0:0,t1:0};
if(!st6.L)st6.L={};
var curW6=4,sel6=CW[4].k0,mal6={},rendir6=false,MAXREV6=3,MAXPIS6=3;
function enPalabra(i){var p=CW[i],a=[];for(var k=0;k<p.w.length;k++)a.push((p.r+(p.dir==='v'?k:0))+','+(p.c+(p.dir==='h'?k:0)));return a}
function vCruci(){
  var h=cabecera(6,'El crucigrama del expediente');
  h+='<div class="cd-regla"><b>Completá el crucigrama.</b> Tocá una casilla y escribí con el teclado. Debajo del teclado tenés todas las definiciones. Podés pedir <b>REVISAR</b> para marcar los errores, pero cada revisión queda en tu resultado.</div>';
  h+='<div class="cd-card"><div class="cx">';
  var enP=st6.fin?[]:enPalabra(curW6);
  for(var r=0;r<FIL6;r++)for(var c=0;c<COL6;c++){
    var key=r+','+c;
    if(!SOL6[key]){h+='<div class="cx-x"></div>';continue}
    var num='';CW.forEach(function(p){if(p.k0===key)num='<i>'+p.n+'</i>'});
    var cl='cx-c'+(key===sel6&&!st6.fin?' sel':enP.indexOf(key)>=0?' enw':'')+(mal6[key]?' mal':'')+(st6.fin?' ok':'');
    h+='<button type="button" class="'+cl+'" data-cx="'+key+'" '+(st6.fin?'disabled':'')+'>'+num+((st6.perdido?SOL6[key]:st6.L[key])||'')+'</button>'}
  h+='</div></div>';
  if(!st6.fin){
    var pa=CW[curW6];
    h+='<div class="cx-activa"><small>'+pa.n+' · '+(pa.dir==='h'?'Horizontal':'Vertical')+' · '+pa.w.length+' letras</small>'+esc(pa.cl)+'</div>';
    var rows=['QWERTYUIOP','ASDFGHJKLÑ','ZXCVBNM'];
    h+='<div class="wd-kb">';
    rows.forEach(function(rw,ri){h+='<div class="wd-kr">';rw.split('').forEach(function(ch){h+='<button type="button" class="wd-k" data-k="'+ch+'">'+ch+'</button>'});if(ri===2)h+='<button type="button" class="wd-k wide" data-k="BACK">⌫</button>';h+='</div>'});
    var qRev=MAXREV6-st6.rev,qPis=MAXPIS6-(st6.pis||0);
    h+='</div><div class="cx-ayudas"><button class="cd-btn sec" id="cdRev" '+(qRev<=0?'disabled':'')+'>REVISAR · quedan '+Math.max(qRev,0)+'</button><button class="cd-btn sec" id="cdPista" '+(qPis<=0?'disabled':'')+'>PISTA · quedan '+Math.max(qPis,0)+'</button></div><p class="cd-nota">Revisar marca tus errores. La pista te regala una letra de la palabra seleccionada. Cada ayuda queda en tu resultado y se acaban.</p>'}
  h+='<div class="cd-card"><h2>Definiciones</h2><div class="cd-pistas">';
  CW.forEach(function(p,i){h+='<button type="button" class="cd-pista cx-def'+(i===curW6&&!st6.fin?' act':'')+'" data-cxw="'+i+'"><small>'+p.n+' · '+(p.dir==='h'?'Horizontal':'Vertical')+' · '+p.w.length+' letras</small>'+esc(p.cl)+'</button>'});
  h+='</div></div>';
  if(!st6.fin)h+='<button class="cd-btn sec" id="cdRendir" style="border-color:rgba(226,96,79,.5);color:#e2604f">'+(rendir6?'¿SEGURO? SE CIERRA EL CASO · TOCÁ DE NUEVO':'ME RINDO')+'</button>';
  else h+=cierre(6,st6,{exp:D6.exp,tease:D6.tease,lineas:''});
  return h+window.cdBarra(6)}
function completo6(){for(var k in SOL6)if(st6.L[k]!==SOL6[k])return false;return true}
function selCx(key){
  var ps=PER6[key]||[];if(!ps.length)return;
  if(key===sel6&&ps.length>1){curW6=ps[(ps.indexOf(curW6)+1)%ps.length]}
  else if(ps.indexOf(curW6)<0)curW6=ps[0];
  sel6=key;vista()}
function selDef(i){curW6=i;sel6=CW[i].k0;vista()}
function teclaCx(k){
  if(st6.fin)return;
  var ws=enPalabra(curW6),pos=ws.indexOf(sel6);if(pos<0){pos=0;sel6=ws[0]}
  arranca(st6);delete mal6[sel6];
  if(k==='BACK'){if(st6.L[sel6])delete st6.L[sel6];else if(pos>0){sel6=ws[pos-1];delete st6.L[sel6]}}
  else{st6.L[sel6]=k;if(pos<ws.length-1)sel6=ws[pos+1]}
  if(completo6())ganar(6,st6);
  ss('f6',st6);vista()}
function rendirse6(){
  if(st6.fin)return;
  if(!rendir6){rendir6=true;vista();return}
  rendir6=false;arranca(st6);perder(6,st6);ss('f6',st6);vista()}
function pista6(){
  if(st6.fin||(st6.pis||0)>=MAXPIS6)return;
  var ws=enPalabra(curW6),obj=null,i;
  if(sel6&&st6.L[sel6]!==SOL6[sel6])obj=sel6;                       // primero la casilla elegida
  if(!obj)for(i=0;i<ws.length;i++)if(st6.L[ws[i]]!==SOL6[ws[i]]){obj=ws[i];break}   // si no, la primera pendiente de la palabra
  if(!obj)for(var k in SOL6)if(st6.L[k]!==SOL6[k]){obj=k;break}
  if(!obj)return;
  arranca(st6);st6.L[obj]=SOL6[obj];st6.pis=(st6.pis||0)+1;delete mal6[obj];sel6=obj;
  ev('cd4_crucigrama_pista',{n:st6.pis});
  if(completo6())ganar(6,st6);
  ss('f6',st6);vista()}
function revisar6(){
  if(st6.fin||st6.rev>=MAXREV6)return;arranca(st6);st6.rev++;mal6={};
  for(var k in st6.L)if(st6.L[k]!==SOL6[k])mal6[k]=1;
  ev('cd4_crucigrama_revision',{n:st6.rev,errores:Object.keys(mal6).length});ss('f6',st6);vista()}

/* ======================  DOMINGO · EL GRAN CASO  ====================== */
/* Tres preguntas encadenadas. Las pruebas son datos crudos de la semana (sin conclusiones)
   y solo se desbloquean los días que resolviste. Dos errores en total cierran el caso. */
var EXP7=[
 {d:0,src:'Lunes · Cámara de la terraza',t:'Una sola figura entre las 20:00 y las 21:00. Tito había dicho estar ahí con Ramiro.'},
 {d:0,src:'Lunes · Casa de empeño',t:'Recibió un disco de oro sin un rasguño, el martes a la mañana.'},
 {d:0,src:'Lunes · Agenda de Tito',t:'Ninguna salida ni mensaje con compañeros de la radio en los últimos seis meses.'},
 {d:1,src:'Martes · Casetera del estudio B',t:'Una cinta B-7, sin etiqueta, con la señal extraña que se escuchó el lunes a las 20:30.'},
 {d:2,src:'Miércoles · Mensaje del papel',t:'«'+PLANO+'».'},
 {d:3,src:'Jueves · Planilla del estudio B',t:'La cinta se grabó a las 19:45. El programa empezó a las 20:00, la señal salió a las 20:30 y el disco se vio vacío después de la señal.'},
 {d:4,src:'Viernes · Plano de las 20:30',t:'Camila en cabina, Ramiro en la terraza, Elena en el pasillo, Tito en el depósito.'},
 {d:4,src:'Viernes · Registro de portería',t:'A las 19:35 el conserje retiró la llave maestra, que abre el depósito y el estudio B.'},
 {d:4,src:'Viernes · Audio al aire',t:'Durante el programa, de 20:00 a 22:00, se escucha solo la voz de Camila.'},
 {d:4,src:'Viernes · Cámara del pasillo',t:'Camila entra a la cabina a las 19:40 y no sale hasta las 22:00.'},
 {d:5,src:'Sábado · Nota en el depósito',t:'«Temporizador programado: 20:30, cinta B-7».'}];
var PREG7=[
 {q:'¿Quién grabó la cinta B-7?',ops:[{id:'c',n:'Camila Ortiz',r:'Locutora'},{id:'r',n:'Ramiro Blanco',r:'Técnico de sonido'},{id:'e',n:'Elena Vidal',r:'Productora'},{id:'t',n:'Tito Gómez',r:'Conserje'}],resp:'t',
  no:{c:'No: la cámara del pasillo la ubica en cabina desde las 19:40 y la cinta se grabó a las 19:45.',r:'No: la llave maestra la retiró el conserje, no Ramiro.',e:'No: la llave maestra la retiró el conserje, no Elena.'}},
 {q:'¿Cómo salió la señal a las 20:30?',ops:[{id:'a',n:'Camila la emitió en vivo'},{id:'b',n:'La cinta se reprodujo sola'},{id:'c',n:'La transmitieron desde la terraza'}],resp:'b',
  no:{a:'No: durante el programa solo se escucha la voz de Camila. La señal misteriosa no era ella.',c:'No: en la terraza había una sola persona, con la antena. Ahí no se transmite nada.'}},
 {q:'¿Para qué quería Tito esa señal?',ops:[{id:'fama',n:'Fama'},{id:'venganza',n:'Venganza'},{id:'distraccion',n:'Distraer a todos'}],resp:'distraccion',
  no:{fama:'No: nadie se llevó crédito ni apareció en la señal.',venganza:'No: el disco se vendió sin un rasguño, no se lo rompió ni se lo expuso.'}}];
var VIDAS7=2;
var D7={tease:'Mañana arranca una semana nueva de expedientes.',exp:'Tito retiró la llave maestra a las 19:35 y grabó la cinta B-7 a las 19:45. Dejó un temporizador programado y, a las 20:30, la cinta se reprodujo sola mientras todos miraban la señal. El disco de oro desapareció poco después. La señal llegó antes de ser enviada: era la distracción.'};
var st7=ls('f7',null)||{q:0,err:0,tach:{},fin:false,perdido:false,t0:0,t1:0,fallo:''},conf7='';
if(!st7.tach)st7.tach={};
function vGran(){
  var fr=ls('frag_'+semanaDe(hoy),[]);
  var h=cabecera(7,'La señal fantasma');
  h+='<div class="cd-regla"><b>Cierre de la semana.</b> Son tres preguntas encadenadas. Usá las pruebas que reuniste de lunes a viernes: solo ves las de los días que resolviste. <b>Dos errores y se cierra el caso.</b></div>';
  h+='<div class="cd-card"><h2>Tu expediente de la semana</h2><div class="cd-pistas">';
  EXP7.forEach(function(p){if(fr.indexOf(p.d)>=0)h+='<div class="cd-pista"><small>'+esc(p.src)+'</small>'+esc(p.t)+'</div>';else h+='<div class="cd-pista lock"><small>'+esc(p.src)+'</small>🔒 No resolviste ese día</div>'});
  h+='</div></div>';
  var hasta=Math.min(st7.q,PREG7.length-1);
  for(var i=0;i<=hasta;i++){
    var P=PREG7[i],hecha=i<st7.q||(st7.fin&&!st7.perdido),cur=(i===st7.q&&!st7.fin);
    h+='<div class="cd-card cd-ronda'+(hecha?' hecha':'')+'"><p class="cd-paso">Pregunta '+(i+1)+' de '+PREG7.length+'</p><h2>'+esc(P.q)+'</h2><div class="cd-ops">';
    P.ops.forEach(function(o){
      var key=i+':'+o.id,off=!!st7.tach[key],win=(hecha||(st7.fin&&st7.perdido&&i===st7.q))&&o.id===P.resp,fl=st7.fin&&st7.perdido&&i===st7.q&&o.id===st7.fallo;
      var cl='cd-op'+(off&&!fl?' off':'')+(win?' culp':'')+(fl?' fail':'')+(conf7===key?' conf':'');
      h+='<button type="button" class="'+cl+'" data-gran="'+key+'" '+((!cur||off)?'disabled':'')+'><span class="cd-on">'+esc(o.n)+(o.r?' <small style="font-family:Courier Prime,monospace;font-size:.62rem;letter-spacing:.14em;color:#d4a017;text-transform:uppercase">· '+esc(o.r)+'</small>':'')+'</span>';
      if(off||fl)h+='<div class="cd-porque"><b>'+(fl?'Era un error.':'Descartado.')+'</b> '+esc(P.no[o.id]||'')+'</div>';
      else if(win)h+='<div class="cd-porque ok"><b>Correcto.</b></div>';
      else if(cur&&conf7===key)h+='<div class="cd-conf">¿Esta es tu respuesta? <b>Si te equivocás, perdés una oportunidad.</b> Tocá de nuevo para confirmar.</div>';
      else if(cur)h+='<div class="cd-tocar">Tocá para responder</div>';
      h+='</button>'});
    h+='</div></div>'}
  if(!st7.fin)h+='<p class="cd-nota">Oportunidades: '+(VIDAS7-st7.err)+' de '+VIDAS7+'</p>';
  if(st7.fin)h+=cierre(7,st7,{exp:D7.exp,tease:D7.tease,lineas:'',despues:cardFrase()});
  return h+window.cdBarra(7)}
/* --- completar la frase a mano: hasta 2 palabras faltantes, 3 intentos --- */
var MAXFALTAN=2,INTFRASE=3;
function faltan7(){var fr=ls('frag_'+semanaDe(hoy),[]),a=[];FRASE.forEach(function(w,i){if(fr.indexOf(i)<0)a.push(i)});return a}
function cardFrase(){
  var f=st7.frase||(st7.frase={ok:false,ints:0,vals:{}}),fal=faltan7();
  if(!fal.length||f.ok)return '';
  var h='<div class="cd-card"><h2>Completá la frase</h2>';
  if(fal.length>MAXFALTAN)return h+'<p class="cd-nota" style="text-align:left">Te faltan '+fal.length+' palabras. Para completar la frase a mano hay que haber conseguido al menos '+(FRASE.length-MAXFALTAN)+' de las '+FRASE.length+'.</p></div>';
  if(f.ints>=INTFRASE)return h+'<p class="cd-nota" style="text-align:left">Se acabaron los intentos. La frase era: <b style="color:#d4a017">'+esc(FRASE.join(' '))+'</b>.</p></div>';
  h+='<p class="cd-nota" style="text-align:left;margin:0 0 .6rem">Te faltan '+fal.length+(fal.length===1?' palabra':' palabras')+'. Deducilas con el resto de la frase y escribilas. Tenés '+(INTFRASE-f.ints)+' de '+INTFRASE+' intentos.</p><div class="cd-frag">';
  FRASE.forEach(function(w,i){if(fal.indexOf(i)<0)h+='<span class="ok">'+esc(w)+'</span>';else h+='<input class="cx-in'+(f.mal&&f.mal.indexOf(i)>=0?' mal':'')+'" data-fw="'+i+'" type="text" maxlength="14" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="•••" value="'+esc((f.vals&&f.vals[i])||'')+'">'});
  return h+'</div><button class="cd-btn" id="cdFrase">COMPLETAR LA FRASE</button></div>'}
function enviarFrase(){
  var f=st7.frase,fal=faltan7(),ok=0,mal=[];
  f.vals=f.vals||{};
  fal.forEach(function(i){var inp=document.querySelector('[data-fw="'+i+'"]'),v=inp?inp.value:'';f.vals[i]=v;if(norm(v)===norm(FRASE[i]))ok++;else mal.push(i)});
  f.ints++;f.mal=mal;ev('cd4_frase_intento',{n:f.ints,aciertos:ok,faltaban:fal.length});
  if(!mal.length){f.ok=true;ev('cd4_frase_completa',{faltaban:fal.length})}
  ss('f7',st7);vista()}
function tocaGran(key){
  if(st7.fin)return;
  var pr=key.split(':'),i=+pr[0],id=pr[1];if(i!==st7.q)return;
  if(conf7!==key){conf7=key;vista();return}
  conf7='';arranca(st7);var P=PREG7[i];
  if(id===P.resp){st7.q++;if(st7.q>=PREG7.length)ganar(7,st7)}
  else{st7.err++;st7.tach[key]=1;if(st7.err>=VIDAS7){st7.fallo=id;perder(7,st7)}}
  ss('f7',st7);vista()}

/* --- despachador --- */
var VISTAS={2:vClave,3:vCifrado,4:vTiempo,5:vPlano,6:vCruci,7:vGran};
var ESTADOS={2:function(){return st2},3:function(){return st3},4:function(){return st4},5:function(){return st5},6:function(){return st6},7:function(){return st7}};
var LINEAS={2:lineasClave,3:function(){return 'Intentos: '+st3.ints.length+' de '+MAXI},4:function(){return 'Errores: '+(st4.err?new Array(st4.err+1).join('✕'):'0')},5:function(){return 'Intentos: '+st5.ints.length+' de '+INT5},6:function(){return 'Revisiones: '+st6.rev+' · Pistas: '+(st6.pis||0)},7:function(){return 'Errores: '+(st7.err?new Array(st7.err+1).join('✕'):'0')}};
function vista(){app.innerHTML=VISTAS[DIA]()}
app.addEventListener('click',function(e){
  var t=e.target.closest('[data-k]');if(t){(DIA===6?teclaCx:tecla)(t.getAttribute('data-k'));return}
  t=e.target.closest('[data-cx]');if(t&&!t.disabled){selCx(t.getAttribute('data-cx'));return}
  t=e.target.closest('[data-cxw]');if(t){selDef(+t.getAttribute('data-cxw'));return}
  if(e.target.closest('#cdRev')){revisar6();return}
  if(e.target.closest('#cdPista')){pista6();return}
  if(e.target.closest('#cdRendir')){rendirse6();return}
  if(e.target.closest('#cdFrase')){enviarFrase();return}
  t=e.target.closest('[data-disc]');if(t){st3.disc=mod(st3.disc+(+t.getAttribute('data-disc')),26);ss('f3',st3);vista();return}
  if(e.target.closest('#cdProbar')){probar();return}
  t=e.target.closest('[data-ev]');if(t){tocaEv(t.getAttribute('data-ev'));return}
  t=e.target.closest('[data-pl]');if(t&&!t.disabled){var pp=t.getAttribute('data-pl').split(':');tocaPl(pp[0],pp[1]);return}
  if(e.target.closest('#cdVerif')){verificar();return}
  t=e.target.closest('[data-gran]');if(t&&!t.disabled){tocaGran(t.getAttribute('data-gran'));return}
  if(e.target.closest('#cdShare')){
    var txt=textoCompartir(DIA,ESTADOS[DIA](),LINEAS[DIA]());ev('cd4_compartir',{expediente:DIA});
    if(navigator.share){navigator.share({text:txt}).catch(function(){})}
    else if(navigator.clipboard){navigator.clipboard.writeText(txt).then(function(){var b=$('#cdShare');b.textContent='¡Copiado!';setTimeout(function(){b.textContent='Compartir mi resultado'},1800)})}
    return}
  if(e.target.closest('#cdCta')){ev('cd4_cta_gratis',{expediente:DIA});return}
  if(e.target.closest('#cdReset')){if(confirm('¿Borrar todo tu avance de prueba?')){try{Object.keys(localStorage).filter(function(k){return k.indexOf(K)===0}).forEach(function(k){localStorage.removeItem(k)})}catch(x){}location.reload()}}
});
document.addEventListener('keydown',function(e){
  if((DIA!==2&&DIA!==6)||e.ctrlKey||e.metaKey||e.altKey)return;
  var fn=(DIA===6?teclaCx:tecla);if(e.key==='Enter'){if(DIA===2)tecla('ENTER');e.preventDefault()}
  else if(e.key==='Backspace'){fn('BACK');e.preventDefault()}
  else if(/^[a-zñA-ZÑ]$/.test(e.key)){fn(e.key.toUpperCase())}
});
setInterval(function(){var c=$('#cdCuenta');if(c)c.textContent=quedan()},1000);
ev('cd4_vista',{expediente:DIA,formato:NOM[DIA]});
vista();
})();
