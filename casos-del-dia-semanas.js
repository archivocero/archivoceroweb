/* ===========================================================================
   EL CASO DEL DÍA · CONTENIDO POR SEMANA
   Cada elemento de CD_SEMANA_DATOS es una semana (la 0 arranca el lunes 2026-11-30).
   Lunes = interrogatorio (caso propio o, si es null, el caso 1 del banco).
   Martes = La clave · Miércoles = El cifrado · Jueves = La línea de tiempo
   Viernes = El plano · Sábado = El crucigrama · Domingo = El Gran Caso
   Regla de oro: cada día aporta un dato NUEVO; ningún día repite ni adelanta los siguientes.
   =========================================================================== */
(function(){
function T(ids,p){return ids.map(function(id){return {id:id,p:p}})}
/* --- ayudas para escribir las semanas --- */
// Crucigrama de 9 filas x 8 columnas: palabra horizontal de 8 letras (sp) en la fila 4 y 4 verticales que la cruzan.
// a: 5 letras, empieza con sp[1] · b: 4 letras, termina en sp[3] · c: 5 letras, termina en sp[5] · d: 5 letras, tiene sp[7] en la posición 4.
// cl = [definición de c, de b, de d, de sp, de a]
function CRUCI(sp,a,b,c,d,cl,exp){
  var ok=sp.length===8&&a.length===5&&b.length===4&&c.length===5&&d.length===5&&a[0]===sp[1]&&b[3]===sp[3]&&c[4]===sp[5]&&d[3]===sp[7];
  if(!ok&&window.console)console.warn('Crucigrama inválido: '+sp);
  return {inicio:3,fil:9,col:8,words:[
    {n:1,dir:'v',r:0,c:5,w:c,cl:cl[0]},{n:2,dir:'v',r:1,c:3,w:b,cl:cl[1]},{n:3,dir:'v',r:1,c:7,w:d,cl:cl[2]},
    {n:4,dir:'h',r:4,c:0,w:sp,cl:cl[3]},{n:5,dir:'v',r:4,c:1,w:a,cl:cl[4]}],exp:exp}}
// Interrogatorio del lunes (4 sospechosos, 1 miente). alib: coartadas de 2 inocentes; contra: prueba que desmiente al culpable y despeja a los otros 3.
function LUN(o){
  var p=[];
  o.alib.forEach(function(x){p.push({src:x[0],t:x[1],desc:T([x[2]],x[3])})});
  p.splice(1,0,{src:o.sen[0],t:o.sen[1],desc:[],sen:o.sen[2]});
  p.splice(2,0,{src:o.contra[0],t:o.contra[1],desc:T(o.contra[3],o.contra[2])});
  p.push({src:o.ruido[0],t:o.ruido[1],desc:[]});
  return {titulo:o.titulo,escena:o.escena,
    sos:o.pers.map(function(x){return {id:x[0],n:x[1],r:x[2],d:x[3]}}),
    rondas:[{q:'¿Quién fue?',resp:o.culp,pistas:p},
      {q:'¿Por qué lo hizo?',ops:o.ops.map(function(x){return {id:x[0],n:x[1]}}),resp:o.resp,pistas:[
        {src:o.c1[0],t:o.c1[1],desc:T([o.c1[2]],o.c1[3])},{src:o.c2[0],t:o.c2[1],desc:T([o.c2[2]],o.c2[3])}]}],
    exp:o.exp,tease:o.tease}}

window.CD_SEMANA_DATOS=[

/* ======================= SEMANA 1 · LA SEÑAL FANTASMA (Radio Eco Sur) ======================= */
{
 titulos:{2:'La cinta sin etiqueta',3:'El mensaje de la casetera',4:'La noche en Eco Sur',5:'Quién estaba dónde',6:'El crucigrama del expediente',7:'La señal fantasma'},
 teases:{1:'Mañana: una cinta sin etiqueta aparece en el estudio B.',2:'Mañana: un papel con un mensaje que nadie puede leer.',3:'Mañana: ordená la noche en que todo pasó.',4:'Mañana: ubicá a cada uno en el plano de la radio.',5:'Mañana: un crucigrama con las piezas de la semana.',6:'Mañana, domingo: El Gran Caso.',7:'Mañana arranca una semana nueva de expedientes.'},
 lunes:null,
 clave:{w:'CINTA',
  hints:[[0,'Objeto hallado en la casetera del estudio B, sin etiqueta.'],[2,'Se usaba para guardar sonido mucho antes del streaming.'],[4,'Tiene grabada la señal extraña que se escuchó al aire el lunes a las 20:30.'],[5,'Empieza con C.']],
  exp:'La palabra era CINTA: la cinta B-7, que alguien dejó sin etiqueta en la casetera del estudio B. Tiene grabada la señal extraña que se escuchó al aire el lunes a las 20:30. Nadie sabe quién la dejó ahí.'},
 cifrado:{plano:'LA CINTA SE GRABO CON UNA LLAVE MAESTRA',clave:6,
  pistas:[['Nota manuscrita','«La llave es la cantidad de letras del nombre de la radio.»'],['Cartel de la puerta','RADIO ECO SUR · FM 98.7']],
  exp:'La nota decía que la clave era la cantidad de letras del nombre de la radio: ECO SUR, seis letras. Con esa clave el mensaje dice «LA CINTA SE GRABO CON UNA LLAVE MAESTRA»: el estudio B se abrió con una llave maestra.'},
 tiempo:{titulo:'La noche, en orden',
  evt:{a:'Tito abre la radio por la puerta de la calle',b:'Se graba la cinta B-7 en el estudio B',c:'Camila empieza el programa al aire',d:'Sale al aire la señal misteriosa',e:'Desaparece el disco de oro del depósito'},
  orden:['a','b','c','d','e'],baraja:['d','a','e','c','b'],
  pistas:[['Puerta de calle','La primera apertura de la puerta fue a las 19:30. Antes de eso no había nadie en el edificio.'],['Planilla del estudio B','La cinta B-7 ya estaba grabada cuando empezó el programa, pero el estudio estaba cerrado hasta que se abrió la puerta.'],['Audio al aire','El programa de Camila empezó a las 20:00.'],['Registro de emisión','La señal misteriosa salió 30 minutos después de que empezara el programa.'],['Depósito','El disco todavía estaba en su lugar cuando salió la señal.']],
  exp:'La puerta se abrió a las 19:30 (Tito), la cinta B-7 se grabó antes de las 20:00, el programa empezó a las 20:00, la señal salió a las 20:30 y el disco se vio vacío después de la señal. Ese fue el orden de la noche.'},
 plano:{regla:'<b>Armá el plano de las 20:30</b>, cuando salió la señal. Ubicá a cada persona en su lugar con las pruebas.',
  gente:[{id:'c',n:'Camila Ortiz',r:'Locutora'},{id:'r',n:'Ramiro Blanco',r:'Técnico de sonido'},{id:'e',n:'Elena Vidal',r:'Productora'},{id:'t',n:'Tito Gómez',r:'Conserje'}],
  lug:[{id:'cab',n:'Cabina'},{id:'ter',n:'Terraza'},{id:'pas',n:'Pasillo'},{id:'dep',n:'Depósito'}],
  sol:{c:'cab',r:'ter',e:'pas',t:'dep'},
  pistas:[['Audio al aire','Durante el programa, de 20:00 a 22:00, se escucha solo la voz de Camila.'],['Central telefónica','Las 14 llamadas del interno del pasillo fueron atendidas por una voz de mujer.'],['Cerradura de la terraza','La puerta de la terraza solo se abre con la llave del técnico.'],['Registro de portería','A las 19:35 el conserje retiró la llave maestra, que abre el depósito y el estudio B.'],['Cámara del pasillo','Camila entra a la cabina a las 19:40 y no sale hasta las 22:00.']],
  exp:'Camila estaba en cabina, al aire; Ramiro en la terraza, con la llave del técnico; Elena en el pasillo, atendiendo llamadas; y Tito en el depósito, con la llave maestra. A las 20:30, cuando salió la señal, cada uno estaba en su puesto.'},
 cruci:{inicio:4,fil:7,col:8,
  words:[{n:1,dir:'v',r:0,c:1,w:'LLAVE',cl:'Se usó una maestra para abrir el estudio B, donde apareció la cinta.'},
   {n:2,dir:'v',r:0,c:3,w:'DISCO',cl:'Objeto de oro que desapareció el lunes.'},
   {n:3,dir:'v',r:0,c:7,w:'RADIO',cl:'Eco Sur es una, y es donde pasó todo.'},
   {n:4,dir:'v',r:1,c:5,w:'CABINA',cl:'Lugar desde donde Camila salía al aire.'},
   {n:5,dir:'h',r:4,c:0,w:'DEPOSITO',cl:'Allí colgaba el disco de oro antes de desaparecer.'}],
  exp:'Las cinco palabras son las piezas de la semana: la LLAVE maestra, el DISCO de oro, la RADIO, la CABINA de Camila y el DEPOSITO. Al completar la grilla aparece una nota pegada en el depósito, donde colgaba el disco: «Temporizador programado: 20:30, cinta B-7».'},
 gran:{
  exp:'Tito retiró la llave maestra a las 19:35 y grabó la cinta B-7 a las 19:45. Dejó un temporizador programado y, a las 20:30, la cinta se reprodujo sola mientras todos miraban la señal. El disco de oro desapareció poco después. Era la distracción: la señal fantasma no era un fantasma.',
  exp7:[
   {d:0,src:'Lunes · Cámara de la terraza',t:'Una sola figura entre las 20:00 y las 21:00. Tito había dicho estar ahí con Ramiro.'},
   {d:0,src:'Lunes · Casa de empeño',t:'Recibió un disco de oro sin un rasguño, el martes a la mañana.'},
   {d:0,src:'Lunes · Agenda de Tito',t:'Ninguna salida ni mensaje con compañeros de la radio en los últimos seis meses.'},
   {d:1,src:'Martes · Casetera del estudio B',t:'Una cinta B-7, sin etiqueta, con la señal extraña que se escuchó el lunes a las 20:30.'},
   {d:2,src:'Miércoles · Mensaje del papel',t:'«LA CINTA SE GRABO CON UNA LLAVE MAESTRA».'},
   {d:3,src:'Jueves · Planilla del estudio B',t:'La cinta se grabó a las 19:45. El programa empezó a las 20:00, la señal salió a las 20:30 y el disco se vio vacío después de la señal.'},
   {d:4,src:'Viernes · Plano de las 20:30',t:'Camila en cabina, Ramiro en la terraza, Elena en el pasillo, Tito en el depósito.'},
   {d:4,src:'Viernes · Registro de portería',t:'A las 19:35 el conserje retiró la llave maestra, que abre el depósito y el estudio B.'},
   {d:4,src:'Viernes · Audio al aire',t:'Durante el programa, de 20:00 a 22:00, se escucha solo la voz de Camila.'},
   {d:4,src:'Viernes · Cámara del pasillo',t:'Camila entra a la cabina a las 19:40 y no sale hasta las 22:00.'},
   {d:5,src:'Sábado · Nota en el depósito',t:'«Temporizador programado: 20:30, cinta B-7».'}],
  preg:[
   {q:'¿Quién grabó la cinta B-7?',ops:[{id:'c',n:'Camila Ortiz',r:'Locutora'},{id:'r',n:'Ramiro Blanco',r:'Técnico de sonido'},{id:'e',n:'Elena Vidal',r:'Productora'},{id:'t',n:'Tito Gómez',r:'Conserje'}],resp:'t',
    no:{c:'No: la cámara del pasillo la ubica en cabina desde las 19:40 y la cinta se grabó a las 19:45.',r:'No: la llave maestra la retiró el conserje, no Ramiro.',e:'No: la llave maestra la retiró el conserje, no Elena.'}},
   {q:'¿Cómo salió la señal a las 20:30?',ops:[{id:'a',n:'Camila la emitió en vivo'},{id:'b',n:'La cinta se reprodujo sola'},{id:'c',n:'La transmitieron desde la terraza'}],resp:'b',
    no:{a:'No: durante el programa solo se escucha la voz de Camila. La señal misteriosa no era ella.',c:'No: en la terraza había una sola persona, con la antena. Ahí no se transmite nada.'}},
   {q:'¿Para qué quería Tito esa señal?',ops:[{id:'fama',n:'Fama'},{id:'venganza',n:'Venganza'},{id:'distraccion',n:'Distraer a todos'}],resp:'distraccion',
    no:{fama:'No: nadie se llevó crédito ni apareció en la señal.',venganza:'No: el disco se vendió sin un rasguño, no se lo rompió ni se lo expuso.'}}]}
},

/* ======================= SEMANA 2 · LAS OBRAS DEL MUSEO ======================= */
{
 titulos:{2:'El peso del marco',3:'El mensaje del reverso',4:'Los días de la donación',5:'Quién estaba dónde',6:'El crucigrama del museo',7:'Las obras que llegaron'},
 teases:{1:'Mañana: algo en los marcos no cierra.',2:'Mañana: un mensaje escondido en el reverso de una tela.',3:'Mañana: ordená los días en que llegaron las obras.',4:'Mañana: ubicá a cada uno en el plano del museo.',5:'Mañana: un crucigrama con las piezas de la semana.',6:'Mañana, domingo: El Gran Caso.',7:'Mañana arranca una semana nueva de expedientes.'},

 /* LUNES · interrogatorio (modo A, 4 sospechosos) */
 lunes:{titulo:'El certificado de la donación',
  escena:'Lunes, 17:40. En el Museo de Artes Plásticas de Villa Larralde desapareció, de la oficina del director, el certificado de aceptación de la donación de tres pinturas. Había cuatro personas en el edificio. Solo una dice algo falso.',
  sos:[
   {id:'l',n:'Leandro Quiroga',r:'Director',d:'«Estuve en la sala de juntas, en una videollamada con la Municipalidad.»'},
   {id:'i',n:'Silvana Carbone',r:'Curadora',d:'«Revisaba las fichas de la sala 2. Marina estaba conmigo.»'},
   {id:'m',n:'Marina Lugones',r:'Restauradora',d:'«Yo trabajaba en el taller de restauración.»'},
   {id:'b',n:'Bruno Salas',r:'Guardia',d:'«Hice la ronda y después me quedé en la entrada.»'}],
  rondas:[
   {q:'¿Quién fue?',resp:'i',pistas:[
     {src:'Registro de la videollamada',t:'Leandro conectado desde la sala de juntas de 17:20 a 18:10.',desc:T(['l'],'Estuvo en la videollamada durante toda la desaparición.')},
     {src:'Planilla de la sala 2',t:'Silvana firmó el control de fichas de la sala 2 a las 16:50.',desc:[],sen:'Pista engañosa: firmó a las 16:50, casi una hora antes de la desaparición (17:40). No prueba dónde estaba después.'},
     {src:'Cámara del taller',t:'Marina sola, trabajando con un lienzo, de 17:15 a 18:00.',desc:T(['l','m','b'],'Silvana dijo que Marina estaba con ella en la sala 2, pero Marina estaba sola en el taller: mintió Silvana. Como solo hay una persona que miente, las demás dicen la verdad.')},
     {src:'Cámara de la entrada',t:'Bruno detrás del mostrador, atendiendo, de 17:30 a 17:55.',desc:T(['b'],'Estaba a la vista en la entrada cuando desapareció el certificado.')},
     {src:'Archivo de seguros',t:'Las tres obras figuran aseguradas por el valor que declaró la donante en su carta.',desc:[]}]},
   {q:'¿Por qué lo hizo?',ops:[{id:'plata',n:'Dinero'},{id:'venganza',n:'Venganza'},{id:'miedo',n:'Miedo'}],resp:'miedo',pistas:[
     {src:'Valor del documento',t:'Sin el sello oficial, el certificado no vale nada fuera del museo y nadie intentó venderlo.',desc:T(['plata'],'Nadie roba por dinero un papel que no se puede vender.')},
     {src:'Evaluación del personal',t:'Esta semana la dirección felicitó a Silvana por su trabajo.',desc:T(['venganza'],'Quien acaba de ser felicitado no busca vengarse.')}]}],
  exp:'Silvana dijo que revisaba fichas con Marina en la sala 2, pero Marina estaba sola en el taller: mintió ella. El certificado no se podía vender y a ella la acababan de felicitar. Lo tomó por miedo: había firmado la aceptación de la donación sin ver las obras y ese papel la dejaba en evidencia.',
  tease:'Mañana: algo en los marcos no cierra.'},

 clave:{w:'MARCO',
  hints:[[0,'Lo que rodea a una pintura y la sostiene en la pared.'],[2,'El carpintero del museo revisó los de las tres obras donadas.'],[4,'Dijo que la madera de esos tres estaba cortada este año.'],[5,'Empieza con M.']],
  exp:'La palabra era MARCO. El carpintero del museo revisó los marcos de las tres pinturas donadas: la madera está cortada este año, no tienen ni un año de antigüedad.'},
 cifrado:{plano:'LA TELA SE PINTO EN OCTUBRE',clave:4,
  pistas:[['Nota manuscrita','«La llave es la cantidad de salas de exhibición del museo.»'],['Plano del museo','SALA 1 · SALA 2 · SALA 3 · SALA 4']],
  exp:'La nota decía que la clave era la cantidad de salas de exhibición: cuatro. Con esa clave el mensaje dice «LA TELA SE PINTO EN OCTUBRE»: el lienzo se pintó este año.'},
 tiempo:{titulo:'Los días de la donación',
  evt:{a:'La donante propone la donación por carta',b:'El museo firma el acta de aceptación',c:'Llega el camión con tres embalajes cerrados',d:'Los embalajes quedan guardados, sin abrir, en el depósito',e:'La restauradora abre los embalajes'},
  orden:['a','b','c','d','e'],baraja:['c','e','a','d','b'],
  pistas:[['Carta de la donante','Está fechada el lunes 2 de noviembre.'],['Acta de aceptación','Se firmó el miércoles 4 de noviembre, antes de que llegaran las obras.'],['Remito del transporte','El camión entregó los tres embalajes el viernes 6 de noviembre.'],['Registro del depósito','Los embalajes se guardaron el viernes 6 y permanecieron cerrados hasta el lunes 9.'],['Informe de restauración','La restauradora abrió los tres embalajes el lunes 9 de noviembre.']],
  exp:'La carta es del lunes 2, el acta se firmó el miércoles 4, el camión llegó el viernes 6, los embalajes estuvieron cerrados en el depósito hasta el lunes 9 y ese día la restauradora los abrió. El museo aceptó la donación antes de ver las obras.'},
 plano:{regla:'<b>Armá el plano de las 22:10 del viernes 6 de noviembre</b>, la noche en que llegaron las obras. Ubicá a cada persona en su lugar con las pruebas.',
  gente:[{id:'l',n:'Leandro Quiroga',r:'Director'},{id:'i',n:'Silvana Carbone',r:'Curadora'},{id:'m',n:'Marina Lugones',r:'Restauradora'},{id:'b',n:'Bruno Salas',r:'Guardia'}],
  lug:[{id:'s1',n:'Sala 1'},{id:'s2',n:'Sala 2'},{id:'tal',n:'Taller'},{id:'ent',n:'Entrada'}],
  sol:{l:'s1',i:'s2',m:'tal',b:'ent'},
  pistas:[['Cámara de la entrada','Bruno detrás del mostrador, atendiendo, de 21:00 a 23:00.'],['Cerradura del taller','El taller solo se abre con la llave de la restauradora, y estuvo ocupado de 20:00 a 23:00.'],['Alarma de la sala 2','Se desactivó a las 22:00 con la tarjeta de la curadora.'],['Conexión de internet','La sala 1 es la única con conexión estable, y el director estuvo en una videollamada desde las 22:00.'],['Alarma del depósito','No se abrió entre el viernes 6 a las 18:00 y el lunes 9 a las 8:00.']],
  exp:'Bruno estaba en la entrada, Marina en el taller, Silvana en la sala 2 y Leandro en la sala 1. Y mientras tanto el depósito, con los tres embalajes adentro, no se abrió ni una vez hasta el lunes 9.'},
 cruci:{inicio:3,fil:9,col:8,
  words:[{n:1,dir:'v',r:0,c:5,w:'FIRMA',cl:'La curadora la puso en el acta de aceptación sin haber visto las obras.'},
   {n:2,dir:'v',r:1,c:3,w:'TELA',cl:'Sobre ella se pinta; la de las obras donadas no tenía ni un año.'},
   {n:3,dir:'v',r:1,c:7,w:'MUSEO',cl:'Allí desapareció el certificado de la donación.'},
   {n:4,dir:'h',r:4,c:0,w:'EMBALAJE',cl:'Caja de protección en la que viajan las obras. Los tres llegaron cerrados.'},
   {n:5,dir:'v',r:4,c:1,w:'MARCO',cl:'La palabra del martes: rodea la pintura y los de la donación eran nuevos.'}],
  exp:'Las cinco palabras son las piezas de la semana: la FIRMA de la curadora, la TELA pintada este año, el MUSEO, el EMBALAJE cerrado y el MARCO nuevo. Al completar la grilla aparece una nota pegada en el taller de restauración: «El craquelado de las tres obras es artificial».'},
 gran:{
  exp:'El museo aceptó la donación sin ver las obras: la carta es del 2 de noviembre, el acta se firmó el 4 y el camión llegó recién el 6. Los embalajes quedaron cerrados en el depósito hasta el lunes 9 y, cuando la restauradora los abrió, las obras eran copias recientes: marcos nuevos, tela pintada en octubre y un craquelado artificial. Tres obras no eran lo que parecían.',
  exp7:[
   {d:0,src:'Lunes · Ficha de aceptación',t:'La curadora firmó la aceptación de la donación sin haber visto las obras.'},
   {d:1,src:'Martes · Informe del carpintero',t:'La madera de los marcos de las tres pinturas está cortada este año.'},
   {d:2,src:'Miércoles · Mensaje del reverso',t:'«LA TELA SE PINTO EN OCTUBRE».'},
   {d:3,src:'Jueves · Registros de la donación',t:'Carta: 2/11. Acta de aceptación: 4/11. Llegada del camión: 6/11. Embalajes cerrados en el depósito hasta el 9/11, cuando los abrió la restauradora.'},
   {d:4,src:'Viernes · Alarma del depósito',t:'No se abrió entre el viernes 6/11 a las 18:00 y el lunes 9/11 a las 8:00.'},
   {d:5,src:'Sábado · Nota en el taller',t:'«El craquelado de las tres obras es artificial».'}],
  preg:[
   {q:'¿Qué eran las obras que llegaron al museo?',ops:[{id:'orig',n:'Obras antiguas, dañadas'},{id:'copias',n:'Copias recientes'},{id:'otro',n:'Obras de otro museo'}],resp:'copias',
    no:{orig:'No: la madera de los marcos y la tela son de este año. No son obras antiguas.',otro:'No: el craquelado es artificial y la tela se pintó en octubre; son obras nuevas, no de otro museo.'}},
   {q:'¿Qué pasó con los embalajes entre su llegada y el lunes 9?',ops:[{id:'cerrados',n:'Quedaron cerrados en el depósito'},{id:'abiertos',n:'Alguien los abrió de noche'},{id:'taller',n:'Pasaron al taller de restauración'}],resp:'cerrados',
    no:{abiertos:'No: la alarma del depósito no se abrió entre el viernes 6 a las 18:00 y el lunes 9 a las 8:00.',taller:'No: la restauradora los abrió recién el lunes 9, cuando los sacaron del depósito.'}},
   {q:'¿Qué no hizo el museo antes de aceptar la donación?',ops:[{id:'ver',n:'Ver las obras'},{id:'firmar',n:'Firmar el acta de aceptación'},{id:'guardar',n:'Guardar los embalajes'}],resp:'ver',
    no:{firmar:'No: el acta de aceptación se firmó el miércoles 4 de noviembre.',guardar:'No: los embalajes se guardaron en el depósito el viernes 6 de noviembre.'}}]}
},

/* ======================= SEMANA 3 · LAS FIRMAS DE LA PLAZA (Vecinal Los Ceibos) ======================= */
{
 titulos:{2:'La tinta de la planilla',3:'La nota de la carpeta',4:'Las semanas de la petición',5:'Quién estaba dónde',6:'El crucigrama de la plaza',7:'Las firmas de la plaza'},
 teases:{1:'Mañana: la tinta de la planilla cuenta algo.',2:'Mañana: una nota escondida entre las hojas.',3:'Mañana: ordená las semanas de la petición.',4:'Mañana: ubicá a cada uno en el plano del barrio.',5:'Mañana: un crucigrama con las piezas de la semana.',6:'Mañana, domingo: El Gran Caso.',7:'Mañana arranca una semana nueva de expedientes.'},
 lunes:LUN({titulo:'La carpeta de las planillas',
  escena:'Lunes, 19:10. En el salón de la Vecinal Los Ceibos desapareció la carpeta con la copia de las planillas de firmas de la petición por la plaza. Había cuatro personas en el salón. Solo una dice algo falso.',
  pers:[['o','Olga Ferrandis','Presidenta','«Estuve en la cocina del salón, preparando el café para la reunión.»'],['c','Cristian Zamudio','Tesorero','«Revisaba las cuentas en la oficina del fondo, con la puerta cerrada.»'],['d','Dalila Ortega','Secretaria','«Atendía la mesa de entrada con el libro de actas.»'],['n','Néstor Palavecino','Vecino','«Yo estaba en la plaza, pegando carteles de la reunión.»']],
  culp:'c',
  alib:[['Libro de actas','Dalila anotó cada llegada de 18:45 a 19:30, con su firma y la hora.','d','Estuvo en la mesa de entrada anotando llegadas.'],['Cámara de la plaza','Néstor pegando carteles en el árbol de la esquina, de 18:55 a 19:20.','n','Estaba en la plaza, a la vista.']],
  sen:['Cuaderno de caja','Cristian firmó el cuaderno de caja a las 18:20.','Pista engañosa: firmó a las 18:20, casi una hora antes de la desaparición (19:10). No prueba dónde estaba después.'],
  contra:['Cámara de la oficina del fondo','La oficina estuvo vacía de 18:50 a 19:30.','Cristian dijo estar en la oficina del fondo y estaba vacía: mintió. Como solo hay una persona que miente, las demás dicen la verdad.',['o','d','n']],
  ruido:['Registro de la petición','La petición presentada al municipio tiene 412 firmas; el mínimo exigido es 400.'],
  ops:[['plata','Dinero'],['venganza','Venganza'],['miedo','Miedo']],resp:'miedo',
  c1:['Valor de las copias','Son fotocopias: las originales ya están en el municipio y nadie ofreció comprarlas.','plata','Nadie roba por dinero fotocopias que no valen nada.'],
  c2:['Acta de la comisión','Esta semana la vecinal reeligió a Cristian como tesorero por unanimidad.','venganza','Quien acaba de ser reelegido por todos no busca vengarse.'],
  exp:'Cristian dijo que revisaba las cuentas en la oficina del fondo, pero la cámara la muestra vacía de 18:50 a 19:30: mintió. Las copias no valían nada y acababan de reelegirlo. Se llevó la carpeta por miedo: había presentado las planillas ante el municipio y quería revisarlas antes de que alguien las mirara.',
  tease:'Mañana: la tinta de la planilla cuenta algo.'}),
 clave:{w:'TINTA',
  hints:[[0,'Con ella se firma, y cuesta borrarla.'],[2,'El tesorero pidió revisar las planillas con una lupa.'],[4,'En 85 de los 412 renglones es la misma, de una birome azul.'],[5,'Empieza con T.']],
  exp:'La palabra era TINTA. El tesorero revisó las planillas con una lupa: 85 de los 412 renglones están escritos con la misma birome azul.'},
 cifrado:{plano:'NOS FALTAN OCHENTA FIRMAS',clave:5,
  pistas:[['Nota manuscrita','«La llave es la cantidad de plazas y plazoletas del barrio.»'],['Mapa del barrio','PLAZA CEIBOS · PLAZA CHICA · PLAZA VIEJA · PLAZOLETA SUR · PLAZA DEL TALA']],
  exp:'La nota decía que la clave era la cantidad de plazas y plazoletas del barrio: cinco. Con esa clave el mensaje dice «NOS FALTAN OCHENTA FIRMAS»: una nota de la comisión, guardada en la carpeta.'},
 tiempo:{titulo:'Las semanas de la petición',
  evt:{a:'Se abre la recolección de firmas en la plaza',b:'La comisión anota que faltan ochenta firmas',c:'Néstor entrega planillas nuevas, ya completas',d:'El tesorero cuenta el total: 412 firmas',e:'Se presenta la petición al municipio'},
  orden:['a','b','c','d','e'],baraja:['d','a','e','c','b'],
  pistas:[['Libro de actas','La recolección empezó el lunes 2 de noviembre.'],['Nota de la comisión','Está fechada el sábado 28 de noviembre.'],['Recibo de planillas','Néstor entregó las planillas nuevas el lunes 30 de noviembre.'],['Acta del tesorero','El recuento se hizo el martes 1 de diciembre.'],['Sello del municipio','La petición se presentó el jueves 3 de diciembre.']],
  exp:'La recolección empezó el lunes 2 de noviembre. El sábado 28 faltaban ochenta firmas, el lunes 30 Néstor entregó planillas nuevas, el martes 1 se contó el total y el jueves 3 se presentó la petición. Las firmas que faltaban aparecieron en apenas dos días.'},
 plano:{regla:'<b>Armá el plano de las 18:00 del lunes 30 de noviembre</b>, cuando Néstor entregó las planillas nuevas. Ubicá a cada persona en su lugar con las pruebas.',
  gente:[{id:'o',n:'Olga Ferrandis',r:'Presidenta'},{id:'c',n:'Cristian Zamudio',r:'Tesorero'},{id:'d',n:'Dalila Ortega',r:'Secretaria'},{id:'n',n:'Néstor Palavecino',r:'Vecino'}],
  lug:[{id:'sal',n:'Salón'},{id:'bib',n:'Biblioteca'},{id:'pla',n:'Plaza'},{id:'kio',n:'Kiosco'}],
  sol:{o:'sal',c:'bib',d:'pla',n:'kio'},
  pistas:[['Cámara de la plaza','Una mujer con el sello de la secretaría tomando firmas, de 17:30 a 19:00.'],['Libro del salón','La presidenta encabezó la reunión de comisión de 17:45 a 19:15.'],['Registro de la biblioteca','El tesorero sacó dos libros a las 17:50 y no volvió a salir hasta las 18:40.'],['Kiosco de la esquina','Un vecino que no integra la comisión ocupó la mesa del fondo toda la tarde.'],['Mozo del kiosco','Ese cliente escribía con una birome azul, siguiendo una lista de nombres.']],
  exp:'Olga estaba en el salón, Cristian en la biblioteca, Dalila en la plaza, con el sello de la secretaría, y Néstor en el kiosco, escribiendo con una birome azul una lista de nombres.'},
 cruci:CRUCI('PLANILLA','LISTA','PLAN','PAPEL','MESAS',['Material en el que se escriben las planillas.','Proyecto de la vecinal para defender la plaza.','Se instalaron tres en la plaza para tomar firmas.','Hoja en la que se anotan las firmas, renglón por renglón.','Nombres anotados uno debajo del otro.'],'Las cinco palabras son las piezas de la semana: la PLANILLA, la LISTA, el PLAN, el PAPEL y las MESAS. Al completar la grilla aparece una nota prendida a la carpeta: «Doce renglones repiten el mismo número de documento».'),
 gran:{
  exp:'El sábado 28 faltaban ochenta firmas y el lunes 30 Néstor entregó planillas nuevas y completas. Esa tarde se la pasó en el kiosco con una lista de nombres y una birome azul, y con la misma mano escribió casi todas las firmas que faltaban: doce de ellas repiten el mismo número de documento. Muchas firmas eran de la misma mano.',
  exp7:[
   {d:0,src:'Lunes · Registro de la petición',t:'La petición presentada al municipio tiene 412 firmas; el mínimo exigido es 400.'},
   {d:1,src:'Martes · Informe de la lupa',t:'85 de los 412 renglones están escritos con la misma birome azul.'},
   {d:2,src:'Miércoles · Nota de la comisión',t:'«NOS FALTAN OCHENTA FIRMAS».'},
   {d:3,src:'Jueves · Fechas de la petición',t:'Recolección: 2/11. Faltaban ochenta: 28/11. Planillas nuevas de Néstor: 30/11. Recuento: 1/12. Presentación: 3/12.'},
   {d:4,src:'Viernes · Plano de las 18:00',t:'Olga en el salón, Cristian en la biblioteca, Dalila en la plaza y Néstor en el kiosco.'},
   {d:4,src:'Viernes · Mozo del kiosco',t:'El cliente de la mesa del fondo escribía con una birome azul, siguiendo una lista de nombres.'},
   {d:5,src:'Sábado · Nota en la carpeta',t:'«Doce renglones repiten el mismo número de documento».'}],
  preg:[
   {q:'¿Qué tenían de raro las firmas nuevas?',ops:[{id:'mano',n:'Casi todas eran de la misma mano'},{id:'idioma',n:'Estaban escritas en otro idioma'},{id:'fecha',n:'No tenían fecha'}],resp:'mano',
    no:{idioma:'No: las firmas están en castellano. Lo que se repite es la tinta y los números de documento.',fecha:'No: las planillas nuevas se entregaron con fecha, el lunes 30.'}},
   {q:'¿Cuándo se completaron esas firmas?',ops:[{id:'ini',n:'En las primeras semanas de la petición'},{id:'entre',n:'Entre el sábado 28 y el lunes 30'},{id:'desp',n:'Después de presentarla al municipio'}],resp:'entre',
    no:{ini:'No: el sábado 28 todavía faltaban ochenta firmas.',desp:'No: la petición se presentó el jueves 3 con las 412 firmas ya contadas.'}},
   {q:'¿Quién pasó la tarde del lunes 30 escribiendo en el kiosco?',ops:[{id:'o',n:'Olga Ferrandis',r:'Presidenta'},{id:'c',n:'Cristian Zamudio',r:'Tesorero'},{id:'d',n:'Dalila Ortega',r:'Secretaria'},{id:'n',n:'Néstor Palavecino',r:'Vecino'}],resp:'n',
    no:{o:'No: Olga encabezaba la reunión en el salón.',c:'No: Cristian estaba en la biblioteca.',d:'No: Dalila tomaba firmas en la plaza.'}}]}
},

/* ======================= SEMANA 4 · EL CORREO QUE NO LLEGÓ (Estudio Brújula) ======================= */
{
 titulos:{2:'El buzón del estudio',3:'La nota del filtro',4:'Los días del contrato',5:'Quién estaba dónde',6:'El crucigrama del correo',7:'El correo que no llegó'},
 teases:{1:'Mañana: el buzón del estudio guarda algo.',2:'Mañana: una nota sobre un filtro.',3:'Mañana: ordená los días del contrato.',4:'Mañana: ubicá a cada uno a las 18:00.',5:'Mañana: un crucigrama con las piezas de la semana.',6:'Mañana, domingo: El Gran Caso.',7:'Mañana arranca una semana nueva de expedientes.'},
 lunes:LUN({titulo:'El sello del estudio',
  escena:'Lunes, 17:40. En el Estudio Brújula, de arquitectura, desapareció del escritorio del socio el sello del estudio. Había cuatro personas en el estudio. Solo una dice algo falso.',
  pers:[['f','Facundo Arrieta','Socio','«Estuve en la sala de reuniones con un cliente.»'],['l','Lorena Basualdo','Administrativa','«Atendía el teléfono en recepción.»'],['t','Tadeo Iriarte','Pasante','«Armaba una maqueta en la sala de maquetas.»'],['m','Mirta Quesada','Contadora','«Preparaba la liquidación de sueldos en el cuarto contable.»']],
  culp:'l',
  alib:[['Agenda del cliente','Reunión en la sala de reuniones de 17:15 a 18:00, con Facundo.','f','Estuvo en la reunión durante toda la desaparición.'],['Cámara de la sala de maquetas','Tadeo pegando piezas de una maqueta, de 17:15 a 17:55.','t','Estaba en la sala de maquetas, a la vista.']],
  sen:['Hoja de turnos','Lorena firmó la hoja de turnos de recepción a las 16:30.','Pista engañosa: firmó a las 16:30, más de una hora antes de la desaparición (17:40). No prueba dónde estaba después.'],
  contra:['Central telefónica','No hubo ninguna llamada atendida desde recepción entre las 17:10 y las 17:50.','Lorena dijo que atendía el teléfono en recepción y la central no registra ninguna llamada atendida ahí: mintió. Como solo hay una persona que miente, las demás dicen la verdad.',['f','t','m']],
  ruido:['Registro de correos','El cliente Ledesma asegura que mandó el contrato firmado el lunes 30 de noviembre a las 18:00.'],
  ops:[['plata','Dinero'],['venganza','Venganza'],['error','Un error']],resp:'error',
  c1:['Estado del sello','Apareció a la mañana siguiente en el cajón de Lorena.','plata','Quien roba por dinero no devuelve un sello que no vale nada.'],
  c2:['Mensaje de Facundo','Esta semana Facundo felicitó a Lorena por su trabajo.','venganza','Quien acaba de ser felicitado no busca vengarse.'],
  exp:'Lorena dijo que atendía el teléfono en recepción, pero la central no registra ninguna llamada atendida ahí entre las 17:10 y las 17:50: mintió. El sello apareció en su cajón y a ella la acababan de felicitar. Se lo llevó por un error: lo guardó sin darse cuenta junto con unos papeles y, al notarlo, no se animó a decirlo.',
  tease:'Mañana: el buzón del estudio guarda algo.'}),
 clave:{w:'BUZON',
  hints:[[0,'Donde llegan los mensajes de correo.'],[2,'El del estudio registra cada mensaje que entra.'],[4,'Anotó el del cliente el lunes 30 de noviembre a las 18:01.'],[5,'Empieza con B.']],
  exp:'La palabra era BUZON: el servidor de correo registra que el mensaje del cliente sí llegó al buzón del estudio, el lunes 30 de noviembre a las 18:01.'},
 cifrado:{plano:'EL FILTRO LO ENVIO A OTRA CARPETA',clave:4,
  pistas:[['Hoja de configuración del correo','«La clave es la cantidad de personas que trabajan en el estudio.»'],['Cartel de la puerta','ESTUDIO BRUJULA · FACUNDO · LORENA · TADEO · MIRTA']],
  exp:'La nota decía que la clave era la cantidad de personas que trabajan en el estudio: cuatro. Con esa clave el mensaje dice «EL FILTRO LO ENVIO A OTRA CARPETA»: algo en el correo desvió el mensaje.'},
 tiempo:{titulo:'Los días del contrato',
  evt:{a:'Tadeo crea una regla para ordenar el correo',b:'El cliente envía el contrato firmado',c:'El mensaje llega al buzón del estudio',d:'La regla manda el mensaje a otra carpeta',e:'Facundo reclama porque el contrato no llegó'},
  orden:['a','b','c','d','e'],baraja:['d','a','e','c','b'],
  pistas:[['Registro de reglas','La regla se creó el miércoles 25 de noviembre.'],['Correo del cliente','El contrato se envió el lunes 30 de noviembre a las 18:00.'],['Servidor de correo','El mensaje llegó al buzón a las 18:01.'],['Registro de la regla','La regla se aplicó a ese mensaje a las 18:02.'],['Correo de Facundo','El reclamo salió el miércoles 2 de diciembre a las 9:00.']],
  exp:'La regla se creó el miércoles 25, el cliente envió el contrato el lunes 30 a las 18:00, el mensaje llegó al buzón a las 18:01, la regla lo movió a las 18:02 y Facundo reclamó el miércoles 2 a las 9:00.'},
 plano:{regla:'<b>Armá el plano de las 18:00 del lunes 30 de noviembre</b>, cuando el cliente envió el contrato. Ubicá a cada persona en su lugar con las pruebas.',
  gente:[{id:'f',n:'Facundo Arrieta',r:'Socio'},{id:'l',n:'Lorena Basualdo',r:'Administrativa'},{id:'t',n:'Tadeo Iriarte',r:'Pasante'},{id:'m',n:'Mirta Quesada',r:'Contadora'}],
  lug:[{id:'obr',n:'Obra'},{id:'ban',n:'Banco'},{id:'est',n:'Estudio'},{id:'cas',n:'Casa'}],
  sol:{f:'obr',l:'ban',t:'est',m:'cas'},
  pistas:[['Parte de obra','El socio firmó el parte de la visita de obra a las 17:45 y siguió allí hasta las 19:00.'],['Turno del banco','Lorena sacó turno a las 17:30 y la atendieron a las 18:10.'],['Registro del estudio','El pasante estuvo solo en el estudio desde las 17:00 y cerró la puerta a las 19:30.'],['Clase virtual','La contadora participó de una clase virtual desde su casa, de 17:30 a 19:00.'],['Registro de reglas del correo','La regla manda a otra carpeta todo mensaje con un adjunto de más de 10 MB.']],
  exp:'Facundo estaba en la obra, Lorena en el banco, Tadeo en el estudio y Mirta en su casa. Y la regla del correo manda a otra carpeta todo mensaje con un adjunto de más de 10 MB.'},
 cruci:CRUCI('ADJUNTOS','DATOS','MENU','ROBOT','CAUSA',['Programa que ordena el correo sin que nadie lo toque.','Lista de opciones del programa de correo.','Lo que se busca cuando un mensaje no llega.','Archivos que se envían junto a un correo.','Información que contienen los archivos.'],'Las cinco palabras son las piezas de la semana: los ADJUNTOS, los DATOS, el MENU, el ROBOT y la CAUSA. Al completar la grilla aparece una nota pegada en el escritorio de Facundo: «El contrato firmado pesaba 14 MB».'),
 gran:{
  exp:'El contrato firmado del cliente sí llegó al buzón del estudio el lunes 30 a las 18:01, pero pesaba 14 MB y una regla creada por Tadeo el miércoles 25 mandaba a otra carpeta todo mensaje con un adjunto de más de 10 MB. El correo que buscaban estaba en spam.',
  exp7:[
   {d:0,src:'Lunes · Registro de correos',t:'El cliente Ledesma asegura que mandó el contrato firmado el lunes 30 de noviembre a las 18:00.'},
   {d:1,src:'Martes · Servidor de correo',t:'El mensaje del cliente llegó al buzón del estudio el lunes 30 a las 18:01.'},
   {d:2,src:'Miércoles · Hoja de configuración',t:'«EL FILTRO LO ENVIO A OTRA CARPETA».'},
   {d:3,src:'Jueves · Registros del correo',t:'Regla creada por Tadeo: mié 25/11. Envío del cliente: lun 30/11, 18:00. Llegada: 18:01. Regla aplicada: 18:02. Reclamo de Facundo: mié 2/12, 9:00.'},
   {d:4,src:'Viernes · Registro de reglas',t:'La regla manda a otra carpeta todo mensaje con un adjunto de más de 10 MB.'},
   {d:5,src:'Sábado · Nota en el escritorio',t:'«El contrato firmado pesaba 14 MB».'}],
  preg:[
   {q:'¿Dónde estaba el correo del cliente?',ops:[{id:'spam',n:'En la carpeta de spam'},{id:'borrado',n:'Borrado'},{id:'nunca',n:'Nunca llegó al estudio'}],resp:'spam',
    no:{borrado:'No: el servidor registra que el mensaje llegó y que una regla lo movió a otra carpeta; no que lo borraran.',nunca:'No: el servidor registra que el mensaje llegó al buzón a las 18:01.'}},
   {q:'¿Por qué la regla lo mandó ahí?',ops:[{id:'peso',n:'Tenía un adjunto de más de 10 MB'},{id:'palabra',n:'Tenía una palabra prohibida'},{id:'nuevo',n:'Venía de un remitente nuevo'}],resp:'peso',
    no:{palabra:'No: la regla habla del tamaño de los adjuntos, no de las palabras.',nuevo:'No: la regla habla del tamaño de los adjuntos, no de quién escribe.'}},
   {q:'¿Quién había creado esa regla?',ops:[{id:'f',n:'Facundo Arrieta',r:'Socio'},{id:'l',n:'Lorena Basualdo',r:'Administrativa'},{id:'t',n:'Tadeo Iriarte',r:'Pasante'},{id:'m',n:'Mirta Quesada',r:'Contadora'}],resp:'t',
    no:{f:'No: la regla la creó el pasante, el miércoles 25 de noviembre.',l:'No: la regla la creó el pasante, el miércoles 25 de noviembre.',m:'No: la regla la creó el pasante, el miércoles 25 de noviembre.'}}]}
},

/* ======================= SEMANA 5 · LA COMIDA DEL REFUGIO (Refugio de gatos Bigotes de Barrio) ======================= */
{
 titulos:{2:'La bolsa de alimento',3:'La nota del depósito',4:'Las semanas del conteo',5:'Quién estaba dónde',6:'El crucigrama del refugio',7:'La comida del refugio'},
 teases:{1:'Mañana: una bolsa de alimento cuenta algo.',2:'Mañana: una nota escondida en el depósito.',3:'Mañana: ordená las semanas del conteo.',4:'Mañana: ubicá a cada uno al amanecer.',5:'Mañana: un crucigrama con las piezas de la semana.',6:'Mañana, domingo: El Gran Caso.',7:'Mañana arranca una semana nueva de expedientes.'},
 lunes:LUN({titulo:'El cuaderno del depósito',
  escena:'Lunes, 17:50. En el refugio de gatos Bigotes de Barrio desapareció el cuaderno donde se anota el stock de alimento. Había cuatro personas en el refugio. Solo una dice algo falso.',
  pers:[['b','Beatriz Cantero','Coordinadora','«Estaba en la sala de adopciones, atendiendo a una familia.»'],['m','Matías Orellana','Tesorero voluntario','«Contaba las donaciones en la oficina, con la puerta cerrada.»'],['r','Rocío Villalba','Veterinaria','«Revisaba a los gatos recién llegados en el consultorio.»'],['a','Ariel Duarte','Voluntario','«Limpiaba las gateras del fondo.»']],
  culp:'m',
  alib:[['Ficha de adopción','La familia firmó la ficha a las 17:45; Beatriz la acompañó desde las 17:25.','b','Estaba en la sala de adopciones con la familia.'],['Historias clínicas','Rocío cargó tres historias clínicas entre las 17:30 y las 17:55.','r','Estaba en el consultorio durante toda la desaparición.']],
  sen:['Planilla de donaciones','Matías firmó la planilla de donaciones a las 16:40.','Pista engañosa: firmó a las 16:40, más de una hora antes de la desaparición (17:50). No prueba dónde estaba después.'],
  contra:['Cámara de la oficina','La oficina estuvo vacía de 17:35 a 18:05.','Matías dijo que contaba donaciones en la oficina y estaba vacía: mintió. Como solo hay una persona que miente, las demás dicen la verdad.',['b','r','a']],
  ruido:['Foto del cuaderno','Tomada el viernes: anota 40 bolsas de alimento de 10 kilos, recibidas el lunes 2 de noviembre.'],
  ops:[['plata','Dinero'],['venganza','Venganza'],['miedo','Miedo']],resp:'miedo',
  c1:['Valor del cuaderno','Es un cuaderno común: nadie intentó venderlo.','plata','Nadie roba por dinero un cuaderno de anotaciones.'],
  c2:['Mensaje de Beatriz','Esta semana Beatriz le agradeció a Matías su trabajo en la tesorería.','venganza','Quien acaba de recibir un agradecimiento no busca vengarse.'],
  exp:'Matías dijo que contaba donaciones en la oficina, pero la cámara la muestra vacía de 17:35 a 18:05: mintió. El cuaderno no valía nada y la coordinadora le había agradecido. Lo tomó por miedo: había unas cuentas que no le cerraban y todavía no quería mostrarlas.',
  tease:'Mañana: una bolsa de alimento cuenta algo.'}),
 clave:{w:'BOLSA',
  hints:[[0,'Envase en el que llega el alimento del refugio.'],[2,'El refugio gasta seis por semana.'],[4,'Cada una pesa diez kilos.'],[5,'Empieza con B.']],
  exp:'La palabra era BOLSA. El refugio gasta seis bolsas de alimento por semana, y cada una pesa diez kilos.'},
 cifrado:{plano:'FALTAN OCHO BOLSAS',clave:5,
  pistas:[['Nota pegada en el depósito','«La clave es la cantidad de gateras del fondo.»'],['Plano del fondo','GATERA 1 · GATERA 2 · GATERA 3 · GATERA 4 · GATERA 5']],
  exp:'La nota decía que la clave era la cantidad de gateras del fondo: cinco. Con esa clave el mensaje dice «FALTAN OCHO BOLSAS».'},
 tiempo:{titulo:'Las semanas del conteo',
  evt:{a:'Llegan las 40 bolsas de la donación',b:'El primer conteo cierra: quedan 28',c:'El segundo conteo no cierra: quedan 8 y deberían ser 16',d:'La comisión pide revisar las cámaras del depósito',e:'La cámara muestra a alguien saliendo de madrugada con una bolsa'},
  orden:['a','b','c','d','e'],baraja:['c','e','a','d','b'],
  pistas:[['Remito de la donación','Llegaron 40 bolsas el lunes 2 de noviembre.'],['Acta del primer conteo','Se contaron 28 el lunes 16 de noviembre.'],['Acta del segundo conteo','Se contaron 8 el lunes 30 de noviembre; con seis por semana deberían ser 16.'],['Pedido de la comisión','Se pidió revisar las cámaras el martes 1 de diciembre.'],['Cámara del depósito','Muestra a alguien saliendo con una bolsa el miércoles 2 de diciembre a las 5:50.']],
  exp:'Las 40 bolsas llegaron el lunes 2 de noviembre, el lunes 16 quedaban 28, el lunes 30 quedaban 8 y deberían ser 16, el martes 1 se pidió revisar las cámaras y el miércoles 2 a las 5:50 se vio salir a alguien con una bolsa.'},
 plano:{regla:'<b>Armá el plano de las 5:50 del miércoles 2 de diciembre</b>, cuando la cámara vio salir a alguien con una bolsa. Ubicá a cada persona en su lugar con las pruebas.',
  gente:[{id:'b',n:'Beatriz Cantero',r:'Coordinadora'},{id:'m',n:'Matías Orellana',r:'Tesorero voluntario'},{id:'r',n:'Rocío Villalba',r:'Veterinaria'},{id:'a',n:'Ariel Duarte',r:'Voluntario'}],
  lug:[{id:'cas',n:'Casa'},{id:'gim',n:'Gimnasio'},{id:'gua',n:'Guardia'},{id:'pla',n:'Plaza'}],
  sol:{b:'cas',m:'gim',r:'gua',a:'pla'},
  pistas:[['Registro de la clínica','Rocío estuvo de guardia en una clínica veterinaria de 22:00 a 7:00.'],['Videoportero','La puerta del edificio de Beatriz no se abrió entre las 23:00 y las 7:30.'],['Registro del gimnasio','Matías pasó la tarjeta a las 5:30 y salió a las 7:00.'],['Cámara de la plaza','Una persona dejó platitos con comida a las 5:55.'],['Llaves del depósito','La copia del turno de noche se retiró el martes 1 a las 23:00 y se devolvió el miércoles 2 a las 7:00.']],
  exp:'Beatriz estaba en su casa, Matías en el gimnasio, Rocío de guardia y Ariel en la plaza. Y la copia de la llave del turno de noche estuvo afuera de las 23:00 a las 7:00.'},
 cruci:CRUCI('CUIDADOR','UNION','EDAD','SALUD','CARRO',['La veterinaria controla la de cada gato.','Se anota en la ficha de cada gato que llega.','Con él se mueven las bolsas por el depósito.','Persona que se ocupa de los gatos del refugio.','Lo que forma el equipo de voluntarios.'],'Las cinco palabras son las piezas de la semana: el CUIDADOR, la UNION, la EDAD, la SALUD y el CARRO de las bolsas. Al completar la grilla aparece una nota de una vecina: «Desde noviembre hay una colonia de gatos en la plaza y alguien les deja comida cada madrugada».'),
 gran:{
  exp:'Las bolsas que faltaban no se perdieron: alguien las llevaba de madrugada, con la copia de la llave del turno de noche, a una plaza donde una colonia de gatos callejeros comía todos los días. Ariel, el voluntario nocturno, estaba en la plaza cuando la cámara vio salir la bolsa. La comida que faltaba alimentaba otra colonia.',
  exp7:[
   {d:0,src:'Lunes · Foto del cuaderno',t:'Anota 40 bolsas de alimento de 10 kilos, recibidas el lunes 2 de noviembre.'},
   {d:1,src:'Martes · Consumo del refugio',t:'El refugio gasta seis bolsas de diez kilos por semana.'},
   {d:2,src:'Miércoles · Nota en el depósito',t:'«FALTAN OCHO BOLSAS».'},
   {d:3,src:'Jueves · Actas de conteo',t:'Llegaron 40 el 2/11. El 16/11 quedaban 28. El 30/11 quedaban 8 y deberían ser 16. El 2/12 a las 5:50 la cámara ve salir a alguien con una bolsa.'},
   {d:4,src:'Viernes · Plano de las 5:50',t:'Beatriz en su casa, Matías en el gimnasio, Rocío de guardia y Ariel en la plaza.'},
   {d:4,src:'Viernes · Llaves del depósito',t:'La copia del turno de noche se retiró el martes 1 a las 23:00 y se devolvió el miércoles 2 a las 7:00.'},
   {d:5,src:'Sábado · Nota de una vecina',t:'«Desde noviembre hay una colonia de gatos en la plaza y alguien les deja comida cada madrugada».'}],
  preg:[
   {q:'¿Qué pasó con las bolsas que faltaban?',ops:[{id:'colonia',n:'Se usaron para alimentar a otra colonia de gatos'},{id:'vendio',n:'Alguien las vendió'},{id:'vencio',n:'Se echaron a perder en el depósito'}],resp:'colonia',
    no:{vendio:'No: la cámara de la plaza muestra platitos con comida, no una venta.',vencio:'No: la cámara las muestra saliendo del depósito de madrugada, no echándose a perder.'}},
   {q:'¿Quién las llevaba?',ops:[{id:'b',n:'Beatriz Cantero',r:'Coordinadora'},{id:'m',n:'Matías Orellana',r:'Tesorero voluntario'},{id:'r',n:'Rocío Villalba',r:'Veterinaria'},{id:'a',n:'Ariel Duarte',r:'Voluntario'}],resp:'a',
    no:{b:'No: Beatriz estaba en su casa y su videoportero no se abrió esa madrugada.',m:'No: Matías estaba en el gimnasio desde las 5:30.',r:'No: Rocío estaba de guardia en la clínica.'}},
   {q:'¿Cuándo las llevaban?',ops:[{id:'madru',n:'De madrugada, con la llave del turno de noche'},{id:'medio',n:'Al mediodía, durante la reunión'},{id:'finde',n:'Solo los fines de semana'}],resp:'madru',
    no:{medio:'No: la cámara las muestra saliendo a las 5:50 y la llave se devolvió a las 7:00.',finde:'No: el miércoles 2 fue un día de semana y la cámara ya vio salir una bolsa.'}}]}
},

/* ======================= SEMANA 6 · LA ESTACIÓN DEL CERRO (Estación meteorológica) ======================= */
{
 titulos:{2:'Una lectura imposible',3:'La nota del refugio',4:'La noche del sensor',5:'Quién estaba dónde',6:'El crucigrama de la estación',7:'La estación del cerro'},
 teases:{1:'Mañana: una lectura que no tiene sentido.',2:'Mañana: una nota que explica algo del refugio.',3:'Mañana: ordená la noche del sensor.',4:'Mañana: ubicá a cada uno en el refugio.',5:'Mañana: un crucigrama con las piezas de la semana.',6:'Mañana, domingo: El Gran Caso.',7:'Mañana arranca una semana nueva de expedientes.'},
 lunes:LUN({titulo:'La libreta de lecturas',
  escena:'Lunes, 17:30. En la Estación Meteorológica del Cerro Pelado desapareció la libreta con las lecturas del sensor de temperatura. Había cuatro personas en la estación. Solo una dice algo falso.',
  pers:[['i','Ismael Cuevas','Jefe de estación','«Estaba en la cocina, preparando la cena.»'],['b','Brenda Tolosa','Meteoróloga','«Revisaba las nubes con el telescopio en el observatorio.»'],['m','Mateo Gallardo','Técnico','«Cambiaba una pieza del pluviómetro en el taller.»'],['r','Renata Ibáñez','Operadora','«Transmitía el parte del día desde la sala de radio.»']],
  culp:'m',
  alib:[['Registro de radio','El parte del día se transmitió de 17:10 a 17:40, con la voz de Renata.','r','Estaba transmitiendo durante toda la desaparición.'],['Cámara del observatorio','Brenda frente al telescopio, de 17:15 a 17:50.','b','Estaba en el observatorio, a la vista.']],
  sen:['Planilla de mantenimiento','Mateo firmó el cambio de la pieza del pluviómetro a las 16:20.','Pista engañosa: firmó a las 16:20, más de una hora antes de la desaparición (17:30). No prueba dónde estaba después.'],
  contra:['Cámara del taller','El taller estuvo vacío de 17:10 a 17:50.','Mateo dijo estar en el taller y estaba vacío: mintió. Como solo hay una persona que miente, las demás dicen la verdad.',['i','b','r']],
  ruido:['Registro de lecturas','En la madrugada del jueves el sensor marcó 31 grados, con nevada afuera.'],
  ops:[['plata','Dinero'],['venganza','Venganza'],['miedo','Miedo']],resp:'miedo',
  c1:['Valor de la libreta','Es un cuaderno común con cifras: nadie intentó venderlo.','plata','Nadie roba por dinero un cuaderno de cifras.'],
  c2:['Informe del jefe','Esta semana el jefe de estación felicitó a Mateo por su trabajo.','venganza','Quien acaba de ser felicitado no busca vengarse.'],
  exp:'Mateo dijo que cambiaba una pieza del pluviómetro en el taller, pero la cámara lo muestra vacío de 17:10 a 17:50: mintió. La libreta no se podía vender y a él lo acababan de felicitar. La tomó por miedo: él había instalado el sensor y temía que las lecturas lo dejaran mal parado.',
  tease:'Mañana: una lectura que no tiene sentido.'}),
 clave:{w:'CALOR',
  hints:[[0,'Lo que produce una estufa encendida.'],[2,'El sensor de la estación midió una cifra altísima en la madrugada del jueves.'],[4,'Afuera, esa madrugada, hacía 4 grados bajo cero.'],[5,'Empieza con C.']],
  exp:'La palabra era CALOR: esa madrugada el sensor marcó una cifra imposible mientras afuera hacía 4 grados bajo cero.'},
 cifrado:{plano:'EL SENSOR ESTA PEGADO A LA COCINA',clave:5,
  pistas:[['Nota del jefe','«La clave es la cantidad de ambientes del refugio.»'],['Plano del refugio','COCINA · COMEDOR · OBSERVATORIO · TALLER · SALA DE RADIO']],
  exp:'La nota decía que la clave era la cantidad de ambientes del refugio: cinco. Con esa clave el mensaje dice «EL SENSOR ESTA PEGADO A LA COCINA».'},
 tiempo:{titulo:'La noche del sensor',
  evt:{a:'Empieza a nevar sobre el cerro',b:'Se enciende la estufa de la cocina',c:'La lectura del sensor sube de 3 a 31 grados',d:'El termómetro de la galería marca 4 bajo cero',e:'La estación manda una alerta por temperatura imposible'},
  orden:['a','b','c','d','e'],baraja:['e','c','a','d','b'],
  pistas:[['Registro del viento','La nevada empezó a las 22:00.'],['Libreta del jefe','La estufa de la cocina se encendió a las 23:30.'],['Registro del sensor','La lectura subió de 3 a 31 grados a las 00:30.'],['Termómetro de la galería','Marcó 4 grados bajo cero a la 1:00.'],['Registro de alertas','La alerta salió a la 1:15.']],
  exp:'Nevó desde las 22:00, la estufa se encendió a las 23:30, el sensor subió de 3 a 31 grados a las 00:30, a la 1:00 el termómetro de la galería marcaba 4 bajo cero y a la 1:15 salió la alerta.'},
 plano:{regla:'<b>Armá el plano de las 00:30</b>, cuando el sensor subió a 31 grados. Ubicá a cada persona en su lugar con las pruebas.',
  gente:[{id:'i',n:'Ismael Cuevas',r:'Jefe de estación'},{id:'b',n:'Brenda Tolosa',r:'Meteoróloga'},{id:'m',n:'Mateo Gallardo',r:'Técnico'},{id:'r',n:'Renata Ibáñez',r:'Operadora'}],
  lug:[{id:'coc',n:'Cocina'},{id:'obs',n:'Observatorio'},{id:'tal',n:'Taller'},{id:'rad',n:'Radio'}],
  sol:{i:'coc',b:'obs',m:'tal',r:'rad'},
  pistas:[['Cerradura de la cocina','La puerta de la cocina se abrió con la llave del jefe a las 23:25.'],['Cámara del cielo','Brenda registró nubes con el telescopio de 00:00 a 01:00.'],['Consumo del taller','El soldador estuvo conectado de 00:10 a 00:50.'],['Registro de radio','Hubo un enlace con la base de 00:15 a 00:45, con la voz de Renata.'],['Libreta del jefe','La estufa se apagó a las 02:00 y a las 02:10 el sensor volvió a marcar 4 grados.']],
  exp:'Ismael estaba en la cocina, Brenda en el observatorio, Mateo en el taller y Renata en la radio. Y cuando la estufa se apagó, a las 02:00, el sensor volvió a marcar 4 grados.'},
 cruci:CRUCI('SENSORES','ENERO','DIAS','CALOR','BRISA',['La palabra del martes: eso producía la estufa.','Se cuentan por 24 horas cada uno, y se anotan en la libreta.','Viento suave y fresco.','Aparatos que miden temperatura, lluvia o viento.','Primer mes del año.'],'Las cinco palabras son las piezas de la semana: los SENSORES, ENERO, los DIAS, el CALOR y la BRISA. Al completar la grilla aparece una nota del refugio: «La estufa de la cocina está a menos de un metro del sensor».'),
 gran:{
  exp:'El sensor estaba pegado a la cocina, a menos de un metro de la estufa. Cuando Ismael la encendió, a las 23:30, el aire junto al sensor se calentó y la lectura subió a 31 grados, mientras afuera hacían 4 bajo cero. Al apagarse la estufa, a las 02:00, el sensor volvió a marcar 4. El sensor siempre estuvo cerca del calor.',
  exp7:[
   {d:0,src:'Lunes · Registro de lecturas',t:'En la madrugada del jueves el sensor marcó 31 grados, con nevada afuera.'},
   {d:1,src:'Martes · Termómetro exterior',t:'Afuera hacía 4 grados bajo cero esa madrugada.'},
   {d:2,src:'Miércoles · Nota del jefe',t:'«EL SENSOR ESTA PEGADO A LA COCINA».'},
   {d:3,src:'Jueves · Registros de la noche',t:'Nevada: 22:00. Estufa encendida: 23:30. Sensor de 3 a 31 grados: 00:30. Alerta: 1:15.'},
   {d:4,src:'Viernes · Libreta del jefe',t:'La estufa se apagó a las 02:00 y a las 02:10 el sensor volvió a marcar 4 grados.'},
   {d:5,src:'Sábado · Nota del refugio',t:'«La estufa de la cocina está a menos de un metro del sensor».'}],
  preg:[
   {q:'¿Qué estaba midiendo realmente el sensor?',ops:[{id:'coc',n:'El aire caliente junto a la estufa'},{id:'ext',n:'El aire frío de afuera'},{id:'roto',n:'Nada: estaba roto'}],resp:'coc',
    no:{ext:'No: afuera hacía 4 grados bajo cero y el sensor marcó 31.',roto:'No: cuando se apagó la estufa el sensor volvió a marcar 4 grados, así que funcionaba.'}},
   {q:'¿Cuándo empezó a subir la lectura?',ops:[{id:'desp',n:'Después de encender la estufa'},{id:'antes',n:'Antes de encender la estufa'},{id:'nieve',n:'Apenas empezó a nevar'}],resp:'desp',
    no:{antes:'No: la estufa se encendió a las 23:30 y la lectura subió a las 00:30.',nieve:'No: la nevada empezó a las 22:00 y a esa hora la lectura seguía en 3 grados.'}},
   {q:'¿Qué temperatura había afuera esa madrugada?',ops:[{id:'31',n:'31 grados'},{id:'cero',n:'Unos 4 grados bajo cero'},{id:'3',n:'3 grados sobre cero'}],resp:'cero',
    no:{'31':'No: esa era la lectura del sensor, pegado a la estufa.','3':'No: 3 grados era la lectura del sensor antes de que subiera, ya dentro del refugio.'}}]}
},

/* ======================= SEMANA 7 · LA NOCHE DE LA INAUGURACIÓN (Galería Cantagallo) ======================= */
{
 titulos:{2:'Doce ventas, trece señas',3:'El mensaje del cajón',4:'La noche de la inauguración',5:'Quién estaba dónde',6:'El crucigrama de la galería',7:'La obra siete'},
 teases:{1:'Mañana: los números del libro no cierran.',2:'Mañana: un mensaje escondido en un cajón.',3:'Mañana: ordená la noche de la inauguración.',4:'Mañana: ubicá a cada uno en la galería.',5:'Mañana: un crucigrama con las piezas de la semana.',6:'Mañana, domingo: El Gran Caso.',7:'Mañana arranca una semana nueva de expedientes.'},
 lunes:LUN({titulo:'El libro de ventas',
  escena:'Lunes, 18:00. En la Galería Cantagallo desapareció el libro donde se anotaron las ventas de la noche de inauguración. Había cuatro personas en la galería. Solo una dice algo falso.',
  pers:[['r','Ramona Echagüe','Galerista','«Estaba en la oficina, hablando por teléfono con un cliente.»'],['u','Ulises Benavídez','Vendedor','«Acomodaba obras en el depósito de la galería.»'],['p','Pía Montenegro','Contadora','«Preparaba la rendición de cuentas en el escritorio de contaduría.»'],['e','Elías Cabral','Artista','«Yo estaba en el patio, retocando el cartel de la muestra.»']],
  culp:'u',
  alib:[['Registro telefónico','Llamada de 17:20 a 17:55 desde el teléfono de la oficina, con la voz de Ramona.','r','Estaba hablando por teléfono durante toda la desaparición.'],['Cámara del patio','Elías con una escalera, pintando el cartel, de 17:25 a 18:00.','e','Estaba en el patio, a la vista.']],
  sen:['Planilla de obras','Ulises firmó el control del depósito a las 16:10.','Pista engañosa: firmó a las 16:10, casi dos horas antes de la desaparición (18:00). No prueba dónde estaba después.'],
  contra:['Cámara del depósito','El depósito estuvo vacío de 17:15 a 17:55.','Ulises dijo acomodar obras en el depósito y estaba vacío: mintió. Como solo hay una persona que miente, las demás dicen la verdad.',['r','p','e']],
  ruido:['Fotocopia del libro','Anota doce ventas de la noche, con el nombre de cada comprador.'],
  ops:[['plata','Dinero'],['venganza','Venganza'],['verguenza','Vergüenza']],resp:'verguenza',
  c1:['Valor del libro','Es un cuaderno de papel: nadie intentó venderlo ni cobrar por él.','plata','Nadie roba por dinero un cuaderno de anotaciones.'],
  c2:['Mensaje de Ramona','Esta semana Ramona le agradeció a Ulises por la noche de ventas.','venganza','Quien acaba de recibir un agradecimiento no busca vengarse.'],
  exp:'Ulises dijo que acomodaba obras en el depósito, pero la cámara lo muestra vacío de 17:15 a 17:55: mintió. El libro no valía nada y su jefa le había agradecido. Lo tomó por vergüenza: había anotado mal una de las ventas de la noche y no quería que se viera.',
  tease:'Mañana: los números del libro no cierran.'}),
 clave:{w:'VENTA',
  hints:[[0,'Lo que se anotó doce veces en el libro de esa noche.'],[2,'La caja del mostrador cuenta las señas cobradas.'],[4,'Registró trece, contra doce ventas anotadas en el libro.'],[5,'Empieza con V.']],
  exp:'La palabra era VENTA: el libro de la galería anota doce ventas de la noche, pero la caja del mostrador registró trece señas.'},
 cifrado:{plano:'LA OBRA SIETE TIENE DOS SENAS',clave:2,
  pistas:[['Nota en el cajón','«La clave es la cantidad de salas de la galería.»'],['Plano de la galería','SALA NORTE · SALA SUR']],
  exp:'La nota decía que la clave era la cantidad de salas de la galería: dos. Con esa clave el mensaje dice «LA OBRA SIETE TIENE DOS SENAS»: la obra 7 aparece con dos señas cobradas.'},
 tiempo:{titulo:'La noche de la inauguración',
  evt:{a:'Se inaugura la muestra',b:'Un comprador deja una seña por la obra 7',c:'Elías retira y embala la obra 7',d:'Otro comprador deja una seña por la misma obra',e:'Se cierra la caja de la noche'},
  orden:['a','b','c','d','e'],baraja:['d','a','e','c','b'],
  pistas:[['Invitación','La muestra se inauguró a las 20:00.'],['Libro de ventas','La primera seña por la obra 7 se anotó a las 20:40.'],['Registro del depósito','El embalaje de la obra 7 se selló a las 21:20.'],['Caja del mostrador','La segunda seña por la obra 7 se cobró a las 22:10.'],['Cierre de caja','La caja se cerró a las 23:00.']],
  exp:'La muestra se inauguró a las 20:00, la primera seña por la obra 7 se anotó a las 20:40, el embalaje de esa obra se selló a las 21:20, la segunda seña se cobró a las 22:10 y la caja se cerró a las 23:00.'},
 plano:{regla:'<b>Armá el plano de las 22:10</b>, cuando se cobró la segunda seña. Ubicá a cada persona en su lugar con las pruebas.',
  gente:[{id:'r',n:'Ramona Echagüe',r:'Galerista'},{id:'u',n:'Ulises Benavídez',r:'Vendedor'},{id:'p',n:'Pía Montenegro',r:'Contadora'},{id:'e',n:'Elías Cabral',r:'Artista'}],
  lug:[{id:'pat',n:'Patio'},{id:'mos',n:'Mostrador'},{id:'ofi',n:'Oficina'},{id:'dep',n:'Depósito'}],
  sol:{r:'pat',u:'mos',p:'ofi',e:'dep'},
  pistas:[['Cámara del patio','Ramona saludando invitados, de 21:50 a 22:30.'],['Caja del mostrador','Ulises cobró una seña a las 22:10 en el mostrador.'],['Sistema contable','Pía cargó la rendición de cuentas desde la oficina, de 22:00 a 22:30.'],['Registro del depósito','Elías selló el embalaje de la obra 7 a las 21:20 y se quedó limpiando el depósito.'],['Mensaje del segundo comprador','«El vendedor me aseguró que la obra 7 estaba disponible».']],
  exp:'Ramona estaba en el patio, Ulises en el mostrador, Pía en la oficina y Elías en el depósito. Y el segundo comprador escribió que el vendedor le aseguró que la obra 7 estaba disponible.'},
 cruci:CRUCI('CATALOGO','AVISO','OBRA','LIBRO','COLOR',['Donde se anotaron las ventas de la noche.','La número 7 tenía dos señas.','Lo que más destacaba en la obra 7: un rojo intenso.','Lista ilustrada de las obras de la muestra.','Cartelito que se pega junto a una obra vendida.'],'Las cinco palabras son las piezas de la semana: el CATALOGO, el AVISO de vendida, la OBRA 7, el LIBRO de ventas y el COLOR de la obra. Al completar la grilla aparece una nota de Pía: «Las dos señas son del mismo monto».'),
 gran:{
  exp:'La obra 7 se vendió dos veces. El primer comprador dejó su seña a las 20:40; a las 21:20 Elías embaló la obra y, a las 22:10, Ulises cobró otra seña por la misma pieza, asegurándole al segundo comprador que estaba disponible. Dos compradores pagaron por el mismo cuadro.',
  exp7:[
   {d:0,src:'Lunes · Fotocopia del libro',t:'Anota doce ventas de la noche, con el nombre de cada comprador.'},
   {d:1,src:'Martes · Caja del mostrador',t:'Registró trece señas, contra doce ventas anotadas en el libro.'},
   {d:2,src:'Miércoles · Mensaje del cajón',t:'«LA OBRA SIETE TIENE DOS SENAS».'},
   {d:3,src:'Jueves · Registros de la noche',t:'Primera seña por la obra 7: 20:40. Embalaje sellado: 21:20. Segunda seña por la obra 7: 22:10.'},
   {d:4,src:'Viernes · Plano de las 22:10',t:'Ramona en el patio, Ulises en el mostrador, Pía en la oficina y Elías en el depósito.'},
   {d:4,src:'Viernes · Mensaje del segundo comprador',t:'«El vendedor me aseguró que la obra 7 estaba disponible».'},
   {d:5,src:'Sábado · Nota de Pía',t:'«Las dos señas son del mismo monto».'}],
  preg:[
   {q:'¿Qué pasó con la obra 7?',ops:[{id:'dos',n:'Se vendió dos veces'},{id:'rob',n:'Se la robaron'},{id:'dan',n:'Se dañó en el embalaje'}],resp:'dos',
    no:{rob:'No: la obra se embaló a las 21:20 y no hay ninguna señal de robo.',dan:'No: nada indica daños; lo que sobra es una seña.'}},
   {q:'¿Cuándo se cobró la segunda seña?',ops:[{id:'antes',n:'Antes de que la obra se embalara'},{id:'despues',n:'Después de que la obra ya estaba embalada'},{id:'cierre',n:'Después de cerrar la caja'}],resp:'despues',
    no:{antes:'No: el embalaje se selló a las 21:20 y la segunda seña es de las 22:10.',cierre:'No: la segunda seña se cobró a las 22:10 y la caja se cerró a las 23:00.'}},
   {q:'¿Quién le dijo al segundo comprador que la obra estaba disponible?',ops:[{id:'ram',n:'La galerista'},{id:'ven',n:'El vendedor del mostrador'},{id:'art',n:'El artista'}],resp:'ven',
    no:{ram:'No: Ramona estaba en el patio, saludando invitados.',art:'No: Elías estaba en el depósito, limpiando después de embalar.'}}]}
},

/* ======================= SEMANA 8 · EL ACTA DE LA ASAMBLEA (Consorcio) ======================= */
{
 titulos:{2:'Los votos del acta',3:'La nota del libro',4:'Los días de la asamblea',5:'Quién estaba dónde',6:'El crucigrama del edificio',7:'El acta de la asamblea'},
 teases:{1:'Mañana: los votos del acta se pueden contar.',2:'Mañana: una nota doblada dentro del libro.',3:'Mañana: ordená los días de la asamblea.',4:'Mañana: ubicá a cada uno en el salón.',5:'Mañana: un crucigrama con las piezas de la semana.',6:'Mañana, domingo: El Gran Caso.',7:'Mañana, el misterio sigue en el próximo expediente.'},
 lunes:LUN({titulo:'El libro de actas',
  escena:'Lunes, 18:30. En un edificio de departamentos de la calle Brandsen desapareció del salón de usos múltiples el libro de actas del consorcio. Había cuatro personas en el edificio. Solo una dice algo falso.',
  pers:[['m','Marta Olivares','Administradora','«Estaba en la administración, en la planta baja, atendiendo reclamos.»'],['h','Hugo Sabaté','Propietario','«Estaba en mi departamento del cuarto piso, mirando televisión.»'],['e','Estela Frías','Propietaria','«Estaba en la terraza, regando las plantas.»'],['l','Lisandro Cabrera','Encargado','«Limpiaba el hall de entrada.»']],
  culp:'h',
  alib:[['Libro de reclamos','Marta anotó tres reclamos entre 18:10 y 18:40, con su firma y la hora.','m','Estaba en la administración durante toda la desaparición.'],['Cámara de la terraza','Estela regando las plantas, de 18:15 a 18:50.','e','Estaba en la terraza, a la vista.']],
  sen:['Cédula del buzón','Hugo retiró su correspondencia del buzón a las 17:20.','Pista engañosa: la retiró a las 17:20, más de una hora antes de la desaparición (18:30). No prueba dónde estaba después.'],
  contra:['Cámara del hall','Hugo cruza el hall hacia el salón de usos múltiples a las 18:15 y vuelve a las 18:45.','Hugo dijo estar en su departamento mirando televisión, pero la cámara lo muestra cruzando el hall hacia el salón: mintió. Como solo hay una persona que miente, las demás dicen la verdad.',['m','e','l']],
  ruido:['Reglamento del consorcio','Para aprobar una obra se necesitan los votos de 14 de los 20 propietarios.'],
  ops:[['plata','Dinero'],['venganza','Venganza'],['miedo','Miedo']],resp:'miedo',
  c1:['Valor del libro','Es un libro de papel con actas: nadie intentó venderlo.','plata','Nadie roba por dinero un libro de actas.'],
  c2:['Mensaje de la administradora','Esta semana Marta saludó a Hugo con afecto en la reunión de la comisión.','venganza','Quien es tratado con afecto no busca vengarse.'],
  exp:'Hugo dijo que miraba televisión en su departamento, pero la cámara lo muestra cruzando el hall hacia el salón a las 18:15 y volviendo a las 18:45: mintió. El libro no valía nada y Marta lo trataba con afecto. Lo tomó por miedo: había votado una obra sin leer el acta y temía lo que dijera.',
  tease:'Mañana: los votos del acta se pueden contar.'}),
 clave:{w:'VOTOS',
  hints:[[0,'Se levantan manos para dar uno.'],[2,'El acta de la asamblea dice cuántos se contaron.'],[4,'La lista de presentes del acta tiene 20 casilleros, con 11 firmas.'],[5,'Empieza con V.']],
  exp:'La palabra era VOTOS: en la lista de presentes del acta hay 20 casilleros y solo 11 tienen firma.'},
 cifrado:{plano:'EL ACTA DICE QUINCE VOTOS A FAVOR',clave:5,
  pistas:[['Nota doblada en el libro','«La clave es la cantidad de pisos del edificio, sin contar la planta baja.»'],['Cartel del ascensor','PLANTA BAJA · PISO 1 · PISO 2 · PISO 3 · PISO 4 · PISO 5']],
  exp:'La nota decía que la clave era la cantidad de pisos, sin contar la planta baja: cinco. Con esa clave el mensaje dice «EL ACTA DICE QUINCE VOTOS A FAVOR».'},
 tiempo:{titulo:'Los días de la asamblea',
  evt:{a:'Se envía la citación a los propietarios',b:'Se abre la asamblea en el salón',c:'Se vota la instalación del ascensor',d:'Se levanta la sesión',e:'La administradora firma el acta'},
  orden:['a','b','c','d','e'],baraja:['d','a','e','c','b'],
  pistas:[['Citación','Se envió el lunes 5 de octubre.'],['Libro de asistencia','La asamblea se abrió el jueves 15 de octubre a las 20:00.'],['Grabación de la sesión','La votación ocurrió a las 20:40.'],['Grabación de la sesión','La sesión se levantó a las 21:10.'],['Acta','La administradora la firmó el viernes 16 de octubre.']],
  exp:'La citación salió el lunes 5 de octubre, la asamblea se abrió el jueves 15 a las 20:00, la votación fue a las 20:40, la sesión se levantó a las 21:10 y la administradora firmó el acta el viernes 16.'},
 plano:{regla:'<b>Armá el plano de las 20:15 del jueves 15 de octubre</b>, durante la asamblea. Ubicá a cada persona en su lugar con las pruebas.',
  gente:[{id:'m',n:'Marta Olivares',r:'Administradora'},{id:'h',n:'Hugo Sabaté',r:'Propietario'},{id:'e',n:'Estela Frías',r:'Propietaria'},{id:'l',n:'Lisandro Cabrera',r:'Encargado'}],
  lug:[{id:'mes',n:'Mesa'},{id:'fon',n:'Fondo'},{id:'coc',n:'Cocina'},{id:'pue',n:'Puerta'}],
  sol:{m:'mes',h:'fon',e:'coc',l:'pue'},
  pistas:[['Borrador del acta','Marta escribía en la mesa de la presidencia, de 20:00 a 21:00.'],['Grabación de la asamblea','Desde el fondo del salón se escucha la voz de Hugo pidiendo la palabra a las 20:15.'],['Cámara de la cocina','Estela preparando café, de 20:05 a 20:30.'],['Registro de ingresos','Lisandro anotó cada ingreso en la puerta, uno por uno, de 19:45 a 20:30.'],['Registro de ingresos','En total, Lisandro anotó 11 ingresos de propietarios.']],
  exp:'Marta estaba en la mesa, Hugo en el fondo del salón, Estela en la cocina y Lisandro en la puerta. Y en la puerta se anotaron 11 ingresos de propietarios.'},
 cruci:CRUCI('ESCALERA','SALON','ACTA','NOCHE','VOTAN',['Hora de la asamblea: ya había oscurecido.','Documento que se firma al terminar la reunión.','Lo que hacen los propietarios con la mano levantada.','Por ella se llega a cada piso cuando falla el ascensor.','Lugar de usos múltiples donde se reunieron.'],'Las cinco palabras son las piezas de la semana: la ESCALERA, el SALON, el ACTA, la NOCHE de la asamblea y los que VOTAN. Al completar la grilla aparece una nota en el salón: «Hay cuatro votos anotados a nombre de propietarios que no estaban».'),
 gran:{
  exp:'Para aprobar la obra se necesitaban 14 votos de 20 propietarios. A la asamblea entraron solo 11, pero el acta, firmada por la administradora, dice que hubo quince a favor, incluyendo cuatro a nombre de propietarios que no estaban. La asamblea nunca reunió el quórum necesario.',
  exp7:[
   {d:0,src:'Lunes · Reglamento del consorcio',t:'Para aprobar una obra se necesitan los votos de 14 de los 20 propietarios.'},
   {d:1,src:'Martes · Lista de presentes',t:'El acta tiene 20 casilleros, con 11 firmas.'},
   {d:2,src:'Miércoles · Nota en el libro',t:'«EL ACTA DICE QUINCE VOTOS A FAVOR».'},
   {d:3,src:'Jueves · Fechas de la asamblea',t:'Citación: 5/10. Asamblea: 15/10 a las 20:00. Votación: 20:40. Sesión levantada: 21:10. Acta firmada: 16/10.'},
   {d:4,src:'Viernes · Registro de ingresos',t:'Lisandro anotó 11 ingresos de propietarios en la puerta.'},
   {d:5,src:'Sábado · Nota en el salón',t:'«Hay cuatro votos anotados a nombre de propietarios que no estaban».'}],
  preg:[
   {q:'¿Cuántos propietarios asistieron a la asamblea?',ops:[{id:'once',n:'Once'},{id:'catorce',n:'Catorce'},{id:'quince',n:'Quince'}],resp:'once',
    no:{catorce:'No: catorce es la cantidad de votos que se necesitaban, no los que asistieron.',quince:'No: quince es lo que dice el acta, pero en la puerta solo se anotaron once ingresos.'}},
   {q:'¿Qué dice el acta que no pudo haber pasado?',ops:[{id:'quince',n:'Que hubo quince votos a favor'},{id:'noche',n:'Que se votó de noche'},{id:'firma',n:'Que la administradora la firmó'}],resp:'quince',
    no:{noche:'No: la votación fue a las 20:40 y eso es perfectamente posible.',firma:'No: que la administradora firmara el acta el viernes 16 no es imposible; lo imposible es la cantidad de votos.'}},
   {q:'¿Cuántos votos hacían falta para aprobar la obra?',ops:[{id:'veinte',n:'Veinte'},{id:'catorce',n:'Catorce'},{id:'once',n:'Once'}],resp:'catorce',
    no:{veinte:'No: veinte es la cantidad total de propietarios, no los votos necesarios.',once:'No: once es la cantidad de propietarios que asistieron, y no alcanza.'}}]}
}


];
})();
