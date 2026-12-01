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
  exp:'Tito retiró la llave maestra a las 19:35 y grabó la cinta B-7 a las 19:45. Dejó un temporizador programado y, a las 20:30, la cinta se reprodujo sola mientras todos miraban la señal. El disco de oro desapareció poco después. La señal llegó antes de ser enviada: era la distracción.',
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
 titulos:{2:'El peso del marco',3:'El mensaje del reverso',4:'Los días de la donación',5:'Quién estaba dónde',6:'El crucigrama del museo',7:'La donante anónima'},
 teases:{1:'Mañana: algo en los marcos no cierra.',2:'Mañana: un mensaje escondido en el reverso de una tela.',3:'Mañana: ordená los días en que llegaron las obras.',4:'Mañana: ubicá a cada uno en el plano del museo.',5:'Mañana: un crucigrama con las piezas de la semana.',6:'Mañana, domingo: El Gran Caso.',7:'Mañana arranca una semana nueva de expedientes.'},

 /* LUNES · interrogatorio (modo A, 4 sospechosos) */
 lunes:{titulo:'El certificado de la donación',
  escena:'Lunes, 17:40. En el Museo Municipal de Artes Visuales desapareció, de la oficina del director, el certificado de aceptación de la donación de tres pinturas. Había cuatro personas en el edificio. Solo una dice algo falso.',
  sos:[
   {id:'l',n:'Leandro Quiroga',r:'Director',d:'«Estuve en la sala de juntas, en una videollamada con la Municipalidad.»'},
   {id:'i',n:'Inés Carbone',r:'Curadora',d:'«Revisaba las fichas de la sala 2. Marina estaba conmigo.»'},
   {id:'m',n:'Marina Lugones',r:'Restauradora',d:'«Yo trabajaba en el taller de restauración.»'},
   {id:'b',n:'Bruno Salas',r:'Guardia',d:'«Hice la ronda y después me quedé en la entrada.»'}],
  rondas:[
   {q:'¿Quién fue?',resp:'i',pistas:[
     {src:'Registro de la videollamada',t:'Leandro conectado desde la sala de juntas de 17:20 a 18:10.',desc:T(['l'],'Estuvo en la videollamada durante toda la desaparición.')},
     {src:'Planilla de la sala 2',t:'Inés firmó el control de fichas de la sala 2 a las 16:50.',desc:[],sen:'Pista engañosa: firmó a las 16:50, casi una hora antes de la desaparición (17:40). No prueba dónde estaba después.'},
     {src:'Cámara del taller',t:'Marina sola, trabajando con un lienzo, de 17:15 a 18:00.',desc:T(['l','m','b'],'Inés dijo que Marina estaba con ella en la sala 2, pero Marina estaba sola en el taller: mintió Inés. Como solo hay una persona que miente, las demás dicen la verdad.')},
     {src:'Cámara de la entrada',t:'Bruno detrás del mostrador, atendiendo, de 17:30 a 17:55.',desc:T(['b'],'Estaba a la vista en la entrada cuando desapareció el certificado.')},
     {src:'Archivo de seguros',t:'Las tres obras originales siguen aseguradas a nombre de la donante.',desc:[]}]},
   {q:'¿Por qué lo hizo?',ops:[{id:'plata',n:'Dinero'},{id:'venganza',n:'Venganza'},{id:'miedo',n:'Miedo'}],resp:'miedo',pistas:[
     {src:'Valor del documento',t:'Sin el sello oficial, el certificado no vale nada fuera del museo y nadie intentó venderlo.',desc:T(['plata'],'Nadie roba por dinero un papel que no se puede vender.')},
     {src:'Evaluación del personal',t:'Esta semana la dirección felicitó a Inés por su trabajo.',desc:T(['venganza'],'Quien acaba de ser felicitado no busca vengarse.')}]}],
  exp:'Inés dijo que revisaba fichas con Marina en la sala 2, pero Marina estaba sola en el taller: mintió ella. El certificado no se podía vender y a ella la acababan de felicitar. Lo tomó por miedo: había firmado la aceptación de la donación sin pedir ningún peritaje y ese papel la dejaba en evidencia.',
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
  gente:[{id:'l',n:'Leandro Quiroga',r:'Director'},{id:'i',n:'Inés Carbone',r:'Curadora'},{id:'m',n:'Marina Lugones',r:'Restauradora'},{id:'b',n:'Bruno Salas',r:'Guardia'}],
  lug:[{id:'s1',n:'Sala 1'},{id:'s2',n:'Sala 2'},{id:'tal',n:'Taller'},{id:'ent',n:'Entrada'}],
  sol:{l:'s1',i:'s2',m:'tal',b:'ent'},
  pistas:[['Cámara de la entrada','Bruno detrás del mostrador, atendiendo, de 21:00 a 23:00.'],['Cerradura del taller','El taller solo se abre con la llave de la restauradora, y estuvo ocupado de 20:00 a 23:00.'],['Alarma de la sala 2','Se desactivó a las 22:00 con la tarjeta de la curadora.'],['Conexión de internet','La sala 1 es la única con conexión estable, y el director estuvo en una videollamada desde las 22:00.'],['Alarma del depósito','No se abrió entre el viernes 6 a las 18:00 y el lunes 9 a las 8:00.']],
  exp:'Bruno estaba en la entrada, Marina en el taller, Inés en la sala 2 y Leandro en la sala 1. Y mientras tanto el depósito, con los tres embalajes adentro, no se abrió ni una vez hasta el lunes 9.'},
 cruci:{inicio:3,fil:9,col:8,
  words:[{n:1,dir:'v',r:0,c:5,w:'FIRMA',cl:'La curadora la puso en el acta de aceptación sin pedir ningún peritaje.'},
   {n:2,dir:'v',r:1,c:3,w:'TELA',cl:'Sobre ella se pinta; la de las obras donadas no tenía ni un año.'},
   {n:3,dir:'v',r:1,c:7,w:'MUSEO',cl:'Allí desapareció el certificado de la donación.'},
   {n:4,dir:'h',r:4,c:0,w:'EMBALAJE',cl:'Caja de protección en la que viajan las obras. Los tres llegaron cerrados.'},
   {n:5,dir:'v',r:4,c:1,w:'MARCO',cl:'La palabra del martes: rodea la pintura y los de la donación eran nuevos.'}],
  exp:'Las cinco palabras son las piezas de la semana: la FIRMA de la curadora, la TELA pintada este año, el MUSEO, el EMBALAJE cerrado y el MARCO nuevo. Al completar la grilla aparece una nota pegada en el taller de restauración: «El craquelado de las tres obras es artificial».'},
 gran:{
  exp:'La donante propuso la donación por carta y el museo la aceptó sin peritaje. Los tres embalajes llegaron cerrados y, al abrirlos, las obras eran copias recientes: marcos nuevos, tela pintada en octubre y un craquelado artificial. El cambio se hizo antes de que llegaran al museo, porque el depósito nunca se abrió. Los originales siguen asegurados a nombre de la donante: la donante nunca regaló las obras originales.',
  exp7:[
   {d:0,src:'Lunes · Archivo de seguros',t:'Las tres obras originales siguen aseguradas a nombre de la donante.'},
   {d:0,src:'Lunes · Ficha de aceptación',t:'La curadora firmó la aceptación de la donación sin pedir ningún peritaje.'},
   {d:1,src:'Martes · Informe del carpintero',t:'La madera de los marcos de las tres pinturas está cortada este año.'},
   {d:2,src:'Miércoles · Mensaje del reverso',t:'«LA TELA SE PINTO EN OCTUBRE».'},
   {d:3,src:'Jueves · Registros de la donación',t:'Carta: 2/11. Acta de aceptación: 4/11. Llegada del camión: 6/11. Embalajes cerrados en el depósito hasta el 9/11, cuando los abrió la restauradora.'},
   {d:4,src:'Viernes · Alarma del depósito',t:'No se abrió entre el viernes 6/11 a las 18:00 y el lunes 9/11 a las 8:00.'},
   {d:5,src:'Sábado · Nota en el taller',t:'«El craquelado de las tres obras es artificial».'}],
  preg:[
   {q:'¿Qué eran las obras que llegaron al museo?',ops:[{id:'orig',n:'Los originales, dañados'},{id:'copias',n:'Copias recientes'},{id:'otro',n:'Obras de otro museo'}],resp:'copias',
    no:{orig:'No: la madera de los marcos y la tela son de este año. No son obras antiguas.',otro:'No: el craquelado es artificial y la tela se pintó en octubre; son obras nuevas, no de otro museo.'}},
   {q:'¿Cuándo se cambiaron las obras por las copias?',ops:[{id:'dep',n:'Dentro del depósito del museo'},{id:'rest',n:'Durante la restauración'},{id:'antes',n:'Antes de llegar al museo'}],resp:'antes',
    no:{dep:'No: el depósito no se abrió desde la llegada del camión hasta el lunes 9.',rest:'No: la restauradora abrió los embalajes el lunes 9 y las copias ya estaban adentro.'}},
   {q:'¿Qué pasó con las obras originales?',ops:[{id:'otro',n:'La donante las donó a otro museo'},{id:'quedo',n:'La donante se las quedó'},{id:'rotas',n:'La donante las destruyó'}],resp:'quedo',
    no:{otro:'No: siguen aseguradas a nombre de la donante, no de ningún museo.',rotas:'No: si las hubiera destruido no seguirían aseguradas a su nombre.'}}]}
}

];
})();
