/* ===========================================================================
   EL CASO DEL DÍA · BANCO DE CASOS
   Orden = día de la semana. Cada semana son 6 casos (Lun a Sáb); el domingo es "El Gran Caso".
     1-3 / 7-9   → Lun a Mié: pistas abiertas desde el inicio (modo A).
     4,5,6 / 10,11,12 → Jue a Sáb: modo investigación (hay más pruebas que aperturas).
   Reglas del juego:
     - Hay UN culpable. Se pierde SOLO si se descarta al culpable.
     - Todas las pruebas son ciertas. Solo uno miente (el culpable) y puede mentir en lo que dice de sí o de otros.
     - desc = a quién deja descartado esa prueba y por qué (se muestra al tachar).
   Cada caso: escena, 4-5 sospechosos con declaración, pregunta 1 (¿quién?) y pregunta 2 (¿por qué?).
   =========================================================================== */
(function(){
function T(ids,p){return ids.map(function(id){return {id:id,p:p}})}

window.CD_SEMANAS=[
 {nombre:'La señal fantasma',sinopsis:'Un lunes a la noche, en la Radio Eco Sur, desaparece el disco de oro y, casi al mismo tiempo, sale al aire una señal extraña que nadie dice haber mandado. ¿Quién la envió, cómo y para qué? Cada día aparece una pista nueva y la investigás con un juego distinto.',frase:['LA','SEÑAL','FANTASMA','NO','ERA','UN','FANTASMA'],caso:{nombre:'La Última Señal',url:'/la-ultima-senal'}},
 {nombre:'Las obras del museo',sinopsis:'En el Museo de Artes Plásticas de Villa Larralde llegan tres pinturas donadas. Días después desaparece el certificado de la donación y algo en las obras no cuadra. Es una historia aparte: no adelanta nada de ningún caso completo. Cada día aparece una pista nueva y la investigás con un juego distinto.',frase:['TRES','OBRAS','NO','ERAN','LO','QUE','PARECÍAN'],caso:{nombre:'La Donante Anónima',url:'/la-donante-anonima'}},
 {nombre:'Las firmas de la plaza',sinopsis:'Los vecinos de un barrio juntan firmas para salvar una plaza. Cuando llega el momento de presentarlas al municipio, algo en las planillas no cuadra. Es una historia aparte: no adelanta nada de ningún caso completo. Cada día aparece una pista nueva y la investigás con un juego distinto.',frase:['MUCHAS','FIRMAS','ERAN','DE','LA','MISMA','MANO'],caso:{nombre:'La Última Firma',url:'/la-ultima-firma'}},
 {nombre:'El correo que no llegó',sinopsis:'Un cliente asegura que mandó un contrato firmado, pero en el estudio de arquitectura nadie lo recibió. Es una historia aparte: no adelanta nada de ningún caso completo. Cada día aparece una pista nueva y la investigás con un juego distinto.',frase:['EL','CORREO','QUE','BUSCABAN','ESTABA','EN','SPAM'],caso:{nombre:'El Último Backup',url:'/el-ultimo-backup'}},
 {nombre:'La comida del refugio',sinopsis:'En un refugio de gatos las bolsas de alimento no alcanzan y nadie sabe adónde fueron. Es una historia aparte: no adelanta nada de ningún caso completo. Cada día aparece una pista nueva y la investigás con un juego distinto.',frase:['LA','COMIDA','QUE','FALTABA','ALIMENTABA','OTRA','COLONIA'],caso:{nombre:'Rastro Perdido',url:'/rastro-perdido'}},
 {nombre:'La estación del cerro',sinopsis:'Una estación meteorológica de montaña manda una lectura imposible en plena nevada. Es una historia aparte: no adelanta nada de ningún caso completo. Cada día aparece una pista nueva y la investigás con un juego distinto.',frase:['EL','SENSOR','SIEMPRE','ESTUVO','CERCA','DEL','CALOR'],caso:{nombre:'La Última Señal',url:'/la-ultima-senal'}},
 {nombre:'La noche de la inauguración',sinopsis:'En la inauguración de una galería de arte los números de las ventas no cierran. Es una historia aparte: no adelanta nada de ningún caso completo. Cada día aparece una pista nueva y la investigás con un juego distinto.',frase:['DOS','COMPRADORES','PAGARON','POR','EL','MISMO','CUADRO'],caso:{nombre:'La Donante Anónima',url:'/la-donante-anonima'}},
 {nombre:'El acta de la asamblea',sinopsis:'En un edificio se vota la instalación de un ascensor, y los números del acta despiertan sospechas. Es una historia aparte: no adelanta nada de ningún caso completo. Cada día aparece una pista nueva y la investigás con un juego distinto.',frase:['LA','ASAMBLEA','NUNCA','REUNIÓ','EL','QUÓRUM','NECESARIO'],caso:{nombre:'La Última Firma',url:'/la-ultima-firma'}}
];


window.CD_CASOS=[
/* ============================ SEMANA 1 ============================ */
 /* 1 · LUNES */
 {titulo:'El disco de oro',
  escena:'Lunes, 20:45. En la radio comunitaria Eco Sur desapareció el disco de oro que colgaba en el depósito. Había cuatro personas en el edificio. Solo una dice algo falso.',
  sos:[
   {id:'c',n:'Camila Ortiz',r:'Locutora',d:'«Estuve en la cabina, al aire, toda la noche.»'},
   {id:'r',n:'Ramiro Blanco',r:'Técnico de sonido',d:'«Yo estaba en la terraza, ajustando la antena.»'},
   {id:'e',n:'Elena Vidal',r:'Productora',d:'«Me quedé en el pasillo, atendiendo llamadas.»'},
   {id:'t',n:'Tito Gómez',r:'Conserje',d:'«Estuve en la terraza, con Ramiro, mirando las estrellas.»'}],
  rondas:[
   {q:'¿Quién fue?',resp:'t',pistas:[
     {src:'Audio de la cabina',t:'Voz de Camila al aire de 20:00 a 22:00, sin cortes.',desc:T(['c'],'Su coartada está comprobada: el audio la ubica en la cabina.')},
     {src:'Planilla del conserje',t:'Ronda de Tito: depósito a las 19:30, terraza a las 19:50.',desc:[],sen:'Pista engañosa: su ronda por la terraza fue a las 19:50, antes del robo (20:30). No prueba dónde estaba después.'},
     {src:'Cámara de la terraza',t:'Una única figura entre las 20:00 y las 21:00.',desc:[
        {id:'r',p:'Ramiro y Tito decían estar juntos en la terraza, pero había una sola persona. Si mintiera Ramiro, la frase de Tito («con Ramiro») también sería falsa: dos mentirosos, y solo hay uno. Así que Ramiro dice la verdad.'},
        {id:'e',p:'El choque es entre Ramiro y Tito. Elena no tiene ninguna contradicción.'}]},
     {src:'Central telefónica',t:'14 llamadas atendidas desde el interno del pasillo, entre las 20:15 y las 20:45.',desc:T(['e'],'El registro de llamadas confirma que Elena estaba en el pasillo.')}]},
   {q:'¿Por qué lo hizo?',ops:[{id:'deuda',n:'Deuda'},{id:'celos',n:'Celos'},{id:'venganza',n:'Venganza'}],resp:'deuda',pistas:[
     {src:'Casa de empeño',t:'Recibió un disco de oro, sin un rasguño, el martes a la mañana.',desc:T(['venganza'],'Quien busca vengarse rompe o expone el disco. Este se vendió.')},
     {src:'Agenda de Tito',t:'Ninguna salida ni mensaje con compañeros de la radio en los últimos seis meses.',desc:T(['celos'],'Sin vínculos personales no hay celos que valgan.')}]}],
  exp:'Tito dijo estar en la terraza con Ramiro, pero la cámara grabó a una sola persona: mentía él. En realidad estaba en el depósito, donde tenía la llave. Vendió el disco en una casa de empeño: lo movía la deuda.',
  tease:'Mañana: un cuaderno de recetas que vale más que toda la pizzería.'},

 /* 2 · MARTES */
 {titulo:'La receta de la Nonna',
  escena:'Martes, 22:10. En la pizzería La Nonna desapareció el cuaderno de recetas de la dueña, que guardaba bajo llave en la oficina. Esa noche trabajaban cuatro personas. Solo una dice algo falso.',
  sos:[
   {id:'m',n:'Marcos Ferri',r:'Cocinero',d:'«Estuve en la cocina todo el turno. Lucía atendió el salón.»'},
   {id:'l',n:'Lucía Paz',r:'Cajera',d:'«Yo cobré en el salón. Beto estaba en el depósito.»'},
   {id:'b',n:'Beto Núñez',r:'Repartidor',d:'«Yo acomodaba cajas en el depósito. Silvia estuvo en la oficina.»'},
   {id:'s',n:'Silvia Ledesma',r:'Hermana de la dueña',d:'«Estaba en la cocina, probando la salsa con Marcos.»'}],
  rondas:[
   {q:'¿Quién fue?',resp:'s',pistas:[
     {src:'Caja registradora',t:'38 ventas entre las 21:00 y las 23:00, todas con el usuario de Lucía.',desc:T(['l'],'La caja demuestra que Lucía estuvo en el salón.')},
     {src:'Mensaje de Silvia a la dueña',t:'«Estoy en la pizzería, ¿te llevo algo?», enviado a las 20:45.',desc:[],sen:'Pista engañosa: es de las 20:45, no dice en qué lugar estaba y no cubre las 22:10 del robo.'},
     {src:'Cámara de la cocina',t:'Una sola persona, con delantal de cocinero, de 20:00 a 23:00.',desc:[
        {id:'m',p:'Su coartada está en video: estuvo en la cocina.'},
        {id:'b',p:'Beto y Silvia se contradecían sobre dónde estaba ella. Si Silvia nunca estuvo en la cocina con Marcos, mintió ella; y como solo hay uno que miente, Beto dice la verdad.'}]},
     {src:'Inventario de cocina',t:'La olla de salsa del turno noche, sin una sola cucharada menos.',desc:T(['b'],'Silvia dijo que probaba la salsa y la olla estaba intacta: mintió ella. Beto dice la verdad.')}]},
   {q:'¿Por qué lo hizo?',ops:[{id:'receta',n:'Vender la receta'},{id:'venganza',n:'Venganza'},{id:'celos',n:'Celos'}],resp:'receta',pistas:[
     {src:'Foto del domingo',t:'Silvia y la dueña, brindando en un almuerzo familiar.',desc:T(['venganza'],'Nadie brinda en familia con quien quiere vengarse.')},
     {src:'Redes de Silvia',t:'Soltera, sin menciones ni fotos con nadie del local.',desc:T(['celos'],'Sin una persona de por medio, no hay celos.')}]}],
  exp:'Silvia dijo que estaba en la cocina con Marcos, pero las cámaras muestran a Marcos solo toda la noche: mintió. La oficina se abrió una sola vez y fue ella. Lo hizo para vender la receta, no por rencor ni por celos.',
  tease:'Mañana: una llave de archivo que nadie dice haber tocado.'},

 /* 3 · MIÉRCOLES */
 {titulo:'La carpeta del archivo',
  escena:'Miércoles, 19:05. Del archivo de la oficina desapareció una carpeta de contratos. La llave del archivo se usó una sola vez, a esa hora. Cuatro personas trabajaban esa tarde. Solo una dice algo falso.',
  sos:[
   {id:'d',n:'Dante Ríos',r:'Contador',d:'«Me fui a las 18:00. Eva se quedó trabajando.»'},
   {id:'e',n:'Eva Luján',r:'Gerenta',d:'«Me quedé hasta las 19:30. Fabián ya se había ido.»'},
   {id:'f',n:'Fabián Sosa',r:'Pasante',d:'«Me fui a las 18:30. Gema se quedó con Eva.»'},
   {id:'g',n:'Gema Ibarra',r:'Recepcionista',d:'«Me fui a las 18:00, junto con Dante.»'}],
  rondas:[
   {q:'¿Quién fue?',resp:'f',pistas:[
     {src:'Control de acceso',t:'Dante y Gema pasan el torniquete de salida a las 18:00.',desc:T(['d','g'],'Su salida a las 18:00 está registrada: no estaba cuando se usó la llave.')},
     {src:'Planilla de horarios',t:'La jornada de Fabián, según contrato, termina a las 18:30.',desc:[],sen:'Pista engañosa: es su horario teórico, no su salida real. El ticket de estacionamiento muestra que se quedó hasta las 19:10.'},
     {src:'Ticket de estacionamiento',t:'Fabián: salida a las 19:10.',desc:T(['e'],'Fabián dijo que se fue a las 18:30 y su ticket es de las 19:10: mintió. También dijo que Gema se quedó, cuando el registro la muestra saliendo a las 18:00. Solo hay un mentiroso, así que Eva dice la verdad.')},
     {src:'Registro del archivo',t:'Una única apertura con llave, a las 19:05.',desc:[]}]},
   {q:'¿Por qué lo hizo?',ops:[{id:'plata',n:'Dinero'},{id:'venganza',n:'Venganza'},{id:'ascenso',n:'Ascenso'}],resp:'venganza',pistas:[
     {src:'Contratos desaparecidos',t:'Son acuerdos internos, sin valor fuera de la empresa.',desc:T(['plata'],'Nadie roba por dinero algo que no se puede vender.')},
     {src:'Legajo de Fabián',t:'Pasante con contrato hasta el 31/12, sin postulaciones internas.',desc:T(['ascenso'],'Sin puesto al que aspirar, no lo movía un ascenso.')}]}],
  exp:'Fabián dijo haberse ido a las 18:30, pero su ticket de estacionamiento es de las 19:10: seguía en el edificio cuando se usó la llave. Los contratos no se podían vender y él no buscaba un ascenso: lo movió la venganza por un aumento que le negaron.',
  tease:'Mañana: un libro raro que nadie vio salir de la biblioteca.'},

 /* 4 · JUEVES (modo investigación, 4 sospechosos) */
 {titulo:'El libro de la reserva',nivel:'Nivel jueves',
  escena:'Jueves, 18:40. De la sala de reserva de la Biblioteca Popular desapareció una edición antigua de poemas. Había cuatro personas en el edificio. Solo una dice algo falso, y no vas a poder revisar todas las pruebas.',
  sos:[
   {id:'o',n:'Olga Pérez',r:'Bibliotecaria',d:'«Estuve en el mostrador toda la tarde. Clara estaba en la sala de lectura.»'},
   {id:'n',n:'Nelson Ruiz',r:'Estudiante',d:'«Yo estudiaba en la sala de lectura, con auriculares.»'},
   {id:'c',n:'Clara Vega',r:'Investigadora',d:'«Revisaba documentos en la sala de lectura. Hugo bajó al sótano a las 18:30.»'},
   {id:'h',n:'Hugo Salas',r:'Encargado de limpieza',d:'«Estuve en el sótano, cambiando fusibles.»'}],
  rondas:[
   {q:'¿Quién fue?',abrir:4,resp:'n',pistas:[
     {src:'Registro de préstamos',t:'Nelson retiró un libro de la sala de lectura a las 17:55.',desc:[],sen:'Pista engañosa: el préstamo es de las 17:55, casi una hora antes del robo (18:40).'},
     {src:'Cámara del mostrador',t:'Olga atendiendo préstamos de 17:30 a 19:00.',desc:T(['o'],'Estuvo en el mostrador todo el tiempo: su coartada está en video.')},
     {src:'Planilla de mantenimiento',t:'Orden de cambio de fusibles firmada por Hugo, a las 18:35, en el sótano.',desc:T(['h'],'Estaba en el sótano a las 18:35: no pudo estar en la sala de reserva.')},
     {src:'Registro de la sala de lectura',t:'Clara firma entrada a las 17:50 y salida a las 19:00; sus papeles siguen sin moverse sobre la mesa.',desc:T(['c'],'No se movió de su mesa durante todo el robo.')},
     {src:'Cámara de la sala de lectura',t:'A las 18:40 hay una silla vacía junto a unos auriculares.',desc:T(['o','c','h'],'La silla vacía era la de Nelson: dijo estar ahí y no estaba. Mintió él y, como solo hay un mentiroso, los demás dicen la verdad.')},
     {src:'Libro de visitas',t:'Treinta y dos personas visitaron la biblioteca este jueves.',desc:[]}]},
   {q:'¿Por qué lo hizo?',ops:[{id:'plata',n:'Dinero'},{id:'venganza',n:'Venganza'},{id:'obsesion',n:'Obsesión'}],resp:'obsesion',pistas:[
     {src:'Correo de Nelson',t:'Rechazó tres veces una beca con sueldo para seguir con su tesis sobre ese poeta.',desc:T(['plata'],'Quien rechaza dinero tres veces no roba por dinero.')},
     {src:'Carnet de socio',t:'Olga le entregó a Nelson un carnet de socio honorario el mes pasado.',desc:T(['venganza'],'Quien acaba de ser reconocido no busca vengarse.')}]}],
  exp:'Nelson dijo estudiar en la sala de lectura, pero la cámara muestra su silla vacía a las 18:40, con los auriculares sobre la mesa: mintió. Como solo hay un mentiroso, los demás decían la verdad. No buscaba dinero ni rencor: lo movía la obsesión por ese poeta.',
  tease:'Mañana: una caja fuerte que alguien abrió de madrugada.'},

 /* 5 · VIERNES (modo investigación, 5 sospechosos) */
 {titulo:'La caja fuerte del hotel',nivel:'Nivel viernes',
  escena:'Viernes, 03:10. En el Hotel Mirador alguien abrió la caja fuerte de la gerencia y se llevó una carpeta. Había cinco personas despiertas en el edificio. Solo una dice algo falso, y no vas a poder revisar todas las pruebas.',
  sos:[
   {id:'b',n:'Bruno Salvatierra',r:'Recepcionista nocturno',d:'«Estuve en la recepción toda la noche. Tomás hizo una ronda por los pasillos.»'},
   {id:'l',n:'Lidia Cabral',r:'Camarera',d:'«Yo limpiaba el piso 3. Valeria estaba en su habitación.»'},
   {id:'e',n:'Esteban Roldán',r:'Gerente',d:'«Dormía en mi departamento, dentro del hotel. Bruno estaba en la recepción.»'},
   {id:'v',n:'Valeria Nuñez',r:'Huésped',d:'«Estaba en mi habitación, la 204. Tomás me trajo una botella de agua a las 3.»'},
   {id:'t',n:'Tomás Ibáñez',r:'Botones',d:'«Hice la ronda de pasillos y le subí agua a Valeria. Bruno estaba en recepción.»'}],
  rondas:[
   {q:'¿Quién fue?',abrir:5,resp:'l',pistas:[
     {src:'Carrito de limpieza',t:'El sensor del ascensor registra el carrito de Lidia en el piso 3 a las 01:50.',desc:[],sen:'Pista engañosa: fue a las 01:50, más de una hora antes del robo (03:10).'},
     {src:'Cámara de recepción',t:'Bruno detrás del mostrador de 02:00 a 04:00, sin moverse.',desc:T(['b'],'No se movió de la recepción: su coartada está en video.')},
     {src:'Tarjeta de la habitación 204',t:'Entrada a la 01:30; la puerta se abrió una sola vez más, a las 03:00, para recibir un servicio.',desc:T(['v'],'Estuvo encerrada en su habitación: la tarjeta lo prueba.')},
     {src:'Ronda digital de seguridad',t:'Tomás escanea los puntos de control cada 15 minutos entre las 02:30 y las 03:30.',desc:T(['t'],'Cada escaneo lo ubica en los pasillos: no estuvo en la gerencia.')},
     {src:'Teléfono del departamento',t:'Llamada de 40 minutos con una hermana desde el interno del gerente, desde las 02:55.',desc:T(['e'],'Estaba en su departamento, hablando por teléfono.')},
     {src:'Planilla de limpieza',t:'El piso 3 estaba clausurado por refacción: no hay tareas registradas ahí esa noche.',desc:T(['b','v','e','t'],'Lidia dijo estar limpiando el piso 3, que estaba clausurado: mintió. Como solo hay un mentiroso, los demás dicen la verdad.')},
     {src:'Libro de huéspedes',t:'18 de las 40 habitaciones estaban ocupadas.',desc:[]}]},
   {q:'¿Por qué lo hizo?',ops:[{id:'plata',n:'Dinero'},{id:'venganza',n:'Venganza'},{id:'chantaje',n:'Chantaje'}],resp:'venganza',pistas:[
     {src:'La caja fuerte',t:'El efectivo estaba intacto; faltaba solo la carpeta con las planillas de sueldos.',desc:T(['plata'],'Quien busca dinero se lleva el efectivo, no una carpeta de papeles.')},
     {src:'Registro telefónico',t:'Lidia no hizo ni recibió llamadas fuera del hotel en toda la semana.',desc:T(['chantaje'],'Para chantajear hay que comunicarse con alguien.')}]}],
  exp:'Lidia dijo que limpiaba el piso 3, pero estaba clausurado: mintió. El efectivo quedó intacto y ella no hablaba con nadie de afuera. Se llevó las planillas de sueldos por venganza: le habían negado el pago de sus horas extra.',
  tease:'Mañana: un violín antiguo y cinco sospechosos.'},

 /* 6 · SÁBADO (modo investigación, 5 sospechosos) */
 {titulo:'El violín del teatro',nivel:'Nivel sábado',
  escena:'Sábado, 22:15. Durante la gala del Teatro Colón del Sur desapareció un violín antiguo del camerino. Había cinco personas en el edificio. Solo una dice algo falso, y no vas a poder revisar todas las pruebas.',
  sos:[
   {id:'u',n:'Ulises Brandt',r:'Director de la gala',d:'«Estuve en el palco toda la función. Renzo estaba en el bar.»'},
   {id:'m',n:'Marta Quiroga',r:'Violinista',d:'«Yo estaba en el escenario, tocando. Ulises estaba en el palco.»'},
   {id:'j',n:'Joaquín Paz',r:'Utilero',d:'«Estuve en el depósito de utilería, ordenando el vestuario.»'},
   {id:'p',n:'Pilar Soto',r:'Periodista',d:'«Estuve en el hall, entrevistando invitados. A Joaquín no lo vi en toda la noche.»'},
   {id:'r',n:'Renzo Cruz',r:'Mozo',d:'«Yo servía en el bar. Marta tocaba en el escenario.»'}],
  rondas:[
   {q:'¿Quién fue?',abrir:4,resp:'j',pistas:[
     {src:'Planilla de utilería',t:'Joaquín firma el inventario de vestuario a las 21:05.',desc:[],sen:'Pista engañosa: firmó a las 21:05, una hora antes del robo (22:15). No prueba dónde estaba después.'},
     {src:'Grabación del concierto',t:'Marta toca sin interrupciones entre las 22:00 y las 22:30.',desc:T(['m'],'Está grabada tocando durante todo el robo: su coartada está comprobada.')},
     {src:'Libro de visitas del palco',t:'Un asistente anota que Ulises recibió a un invitado a las 22:10 y a otro a las 22:20.',desc:T(['u'],'Estuvo en el palco recibiendo invitados a las 22:10 y a las 22:20: no pudo estar en el camerino a las 22:15.')},
     {src:'Facturación del bar',t:'Tickets emitidos por Renzo cada cinco minutos entre las 22:00 y las 22:30.',desc:T(['r'],'Estuvo cobrando en el bar todo el tiempo.')},
     {src:'Cámara del hall',t:'Pilar aparece entrevistando a las 22:12 y a las 22:18.',desc:T(['p'],'Está en el hall justo antes y después del robo: no pudo estar en el camerino.')},
     {src:'Registro de llaves',t:'La llave del depósito de utilería no salió del tablero en toda la noche.',desc:T(['u','m','p','r'],'El depósito estuvo cerrado: Joaquín no pudo estar ahí, así que mintió él. Como solo hay un mentiroso, los demás dicen la verdad.')},
     {src:'Lista de invitados',t:'Doce invitados confirmaron su asistencia a la gala; once se presentaron.',desc:[]}]},
   {q:'¿Por qué lo hizo?',ops:[{id:'plata',n:'Dinero'},{id:'venganza',n:'Venganza'},{id:'fama',n:'Fama'}],resp:'plata',pistas:[
     {src:'Redes de Joaquín',t:'Sin cuentas públicas, sin notas de prensa ni entrevistas.',desc:T(['fama'],'Sin ninguna presencia pública, no buscaba fama.')},
     {src:'Mensaje de la gala',t:'El director felicitó por escrito a Joaquín la semana pasada, ante todo el equipo.',desc:T(['venganza'],'Quien acaba de ser felicitado no busca vengarse.')}]}],
  exp:'Joaquín dijo que estaba en el depósito, pero la llave nunca salió del tablero: el depósito estuvo cerrado toda la noche. Era el único que mentía. No buscaba fama ni venganza: la presión del dinero lo llevó a robar el violín.',
  tease:'Mañana, domingo: El Gran Caso.'},

/* ============================ SEMANA 2 ============================ */
 /* 7 · LUNES */
 {titulo:'El trofeo del club',
  escena:'Lunes, 21:00. Del Club Atlético Sur desapareció el trofeo del campeonato que se exhibía en la vitrina de la sede. Había cuatro personas en el club. Solo una dice algo falso.',
  sos:[
   {id:'g',n:'Gabriel Torres',r:'Presidente',d:'«Estuve en la oficina del club, con las cuentas. Noelia entrenaba en la cancha.»'},
   {id:'n',n:'Noelia Barrios',r:'Entrenadora',d:'«Yo daba el entrenamiento en la cancha hasta las 21:30.»'},
   {id:'f',n:'Facundo Leiva',r:'Arquero',d:'«Practicaba atajadas en la cancha, con Noelia mirándome.»'},
   {id:'i',n:'Irma Sosa',r:'Cantinera',d:'«Estuve en la cantina, preparando los sándwiches.»'}],
  rondas:[
   {q:'¿Quién fue?',resp:'i',pistas:[
     {src:'Cámara de la cancha',t:'Dos figuras entrenando de 20:00 a 21:30.',desc:T(['n','f'],'Los dos estaban en la cancha durante todo el robo.')},
     {src:'Pedido al proveedor',t:'Irma encargó 40 panes desde su celular a las 20:40.',desc:[],sen:'Pista engañosa: un pedido por celular no dice dónde estaba, y fue a las 20:40, antes del robo (21:00).'},
     {src:'Programa contable',t:'Archivo de cuentas modificado a las 20:55 y a las 21:05 desde la computadora de la oficina.',desc:T(['g'],'Estuvo trabajando en la oficina a la hora del robo.')},
     {src:'Caja de la cantina',t:'Última venta registrada a las 20:15. Nada después.',desc:[]}]},
   {q:'¿Por qué lo hizo?',ops:[{id:'plata',n:'Dinero'},{id:'venganza',n:'Venganza'},{id:'nostalgia',n:'Nostalgia'}],resp:'nostalgia',pistas:[
     {src:'Tasación',t:'El trofeo es de chapa y no tiene valor de reventa.',desc:T(['plata'],'Nadie roba por dinero algo que no vale nada.')},
     {src:'Libro del club',t:'Irma figura como socia honoraria desde 1998; la presidencia la homenajeó en el último aniversario.',desc:T(['venganza'],'Quien acaba de ser homenajeado no busca vengarse.')}]}],
  exp:'Irma dijo que preparaba sándwiches, pero la caja de la cantina no registra ventas desde las 20:15; los otros tres estaban en la cancha o en la oficina. El trofeo no valía nada y a ella la trataban con cariño: lo tomó por nostalgia, porque el equipo que lo ganó hace treinta años era el de su marido.',
  tease:'Mañana: una torta que no llegó a la fiesta.'},

 /* 8 · MARTES */
 {titulo:'La torta de la abuela',
  escena:'Martes, 17:00. Antes de soplar las velitas del cumpleaños de la abuela Rosa, desapareció la torta de la cocina. Había cuatro personas en la casa. Solo una dice algo falso.',
  sos:[
   {id:'m',n:'Mario',r:'Tío',d:'«Estaba en el patio, armando la parrilla. Ariel me ayudaba.»'},
   {id:'l',n:'Lola',r:'Prima',d:'«Yo estaba en el living, inflando globos.»'},
   {id:'a',n:'Ariel',r:'Vecino',d:'«Estuve en el patio con Mario, ayudándolo con el fuego.»'},
   {id:'p',n:'Paula',r:'Hermana',d:'«Recibía invitados en la puerta. Mario y Ariel estaban en el patio.»'}],
  rondas:[
   {q:'¿Quién fue?',resp:'l',pistas:[
     {src:'Foto del patio',t:'Mario y Ariel junto a la parrilla, con humo detrás, a las 16:50.',desc:T(['m','a'],'Los dos aparecen en el patio a la hora de la desaparición.')},
     {src:'Chat de la familia',t:'Lola escribe «ya casi termino con los globos» a las 16:20.',desc:[],sen:'Pista engañosa: es de las 16:20, cuarenta minutos antes. Y la bolsa de globos seguía sin abrir.'},
     {src:'Registro del timbre',t:'La puerta se abrió siete veces entre las 16:30 y las 17:00; en todas está Paula recibiendo.',desc:T(['p'],'Estuvo en la puerta recibiendo invitados todo el tiempo.')},
     {src:'Bolsa de globos',t:'La bolsa de globos del living, sin abrir y con la etiqueta puesta.',desc:[]}]},
   {q:'¿Por qué lo hizo?',ops:[{id:'broma',n:'Una broma'},{id:'venganza',n:'Venganza'},{id:'hambre',n:'Hambre'}],resp:'broma',pistas:[
     {src:'Hallazgo de la torta',t:'Apareció en el placar de un dormitorio, intacta y con las velitas puestas.',desc:T(['hambre'],'Nadie la probó: no fue por hambre.')},
     {src:'Mensaje de Lola',t:'Esa mañana le escribió a la abuela: «Feliz cumple, te adoro».',desc:T(['venganza'],'Quien le escribe así a la abuela no busca vengarse.')}]}],
  exp:'Lola dijo que inflaba globos en el living, pero la bolsa de globos estaba sin abrir; Mario, Ariel y Paula tenían coartada firme. La torta apareció intacta en un placar: no fue por hambre ni por rencor. Escondió la torta para armar una sorpresa.',
  tease:'Mañana: una botella que valía una fortuna.'},

 /* 9 · MIÉRCOLES */
 {titulo:'La botella del 75',
  escena:'Miércoles, 20:00. En una cata de la Bodega Los Álamos desapareció de la cava la botella reserva del año 1975. Había cuatro personas en la bodega. Solo una dice algo falso.',
  sos:[
   {id:'e',n:'Esmeralda Vidal',r:'Sommelier',d:'«Servía la cata en el salón. Marcela estaba conmigo.»'},
   {id:'r',n:'Rodolfo Aguirre',r:'Enólogo',d:'«Estuve en el laboratorio, midiendo la acidez de un tanque.»'},
   {id:'c',n:'Camilo Paz',r:'Ayudante de cava',d:'«Yo estaba en el viñedo, revisando el riego.»'},
   {id:'m',n:'Marcela Duarte',r:'Crítica invitada',d:'«Estuve en la cata, en el salón, tomando notas.»'}],
  rondas:[
   {q:'¿Quién fue?',resp:'c',pistas:[
     {src:'Planilla de cata',t:'Esmeralda y Marcela firman la planilla de la cata de 19:30 a 20:30.',desc:T(['e','m'],'Estaban las dos en el salón durante toda la cata.')},
     {src:'GPS de la camioneta',t:'La camioneta del viñedo estuvo en el campo a las 18:30, con Camilo.',desc:[],sen:'Pista engañosa: fue a las 18:30, hora y media antes del robo (20:00).'},
     {src:'Registro del laboratorio',t:'Medición de acidez del tanque 4 a las 19:55, con la firma digital de Rodolfo.',desc:T(['r'],'Estaba en el laboratorio a la hora del robo.')},
     {src:'Sensor del viñedo',t:'La bomba de riego no se activó esa tarde: el sistema estaba apagado.',desc:[]}]},
   {q:'¿Por qué lo hizo?',ops:[{id:'plata',n:'Dinero'},{id:'venganza',n:'Venganza'},{id:'regalo',n:'Un regalo'}],resp:'regalo',pistas:[
     {src:'Casa de subastas',t:'No recibió consultas por ninguna botella de la bodega.',desc:T(['plata'],'Nadie intentó venderla.')},
     {src:'Contrato de Camilo',t:'Renovado por tres años, con aumento, la semana pasada.',desc:T(['venganza'],'Quien acaba de ser premiado con un aumento no busca vengarse.')}]}],
  exp:'Camilo dijo que revisaba el riego en el viñedo, pero el sistema estaba apagado esa tarde: mintió. Esmeralda, Marcela y Rodolfo tenían coartada firme. No quería vender la botella ni vengarse: la tomó para regalársela a su padre, que cumplía cincuenta años.',
  tease:'Mañana: una cámara con las fotos de la boda.'},

 /* 10 · JUEVES (modo investigación, 4 sospechosos) */
 {titulo:'La cámara del casamiento',nivel:'Nivel jueves',
  escena:'Jueves, 21:30. En pleno casamiento desapareció la cámara del fotógrafo, con las fotos de la ceremonia. Había cuatro personas con acceso al salón. Solo una dice algo falso, y no vas a poder revisar todas las pruebas.',
  sos:[
   {id:'s',n:'Sofía Brandán',r:'Hermana de la novia',d:'«Estuve bailando en la pista. Ignacio brindaba en la mesa principal.»'},
   {id:'i',n:'Ignacio Lamas',r:'Padrino',d:'«Estuve brindando en la mesa principal con los novios.»'},
   {id:'d',n:'Daniela Ruiz',r:'Organizadora',d:'«Coordinaba la torta en la cocina, con el pastelero.»'},
   {id:'r',n:'Ramón Funes',r:'DJ',d:'«Yo estaba en la cabina de sonido, pasando música.»'}],
  rondas:[
   {q:'¿Quién fue?',abrir:4,resp:'r',pistas:[
     {src:'Mesa de sonido',t:'La lista de temas de la fiesta se programó a las 20:50.',desc:[],sen:'Pista engañosa: se programó a las 20:50, antes de que la cabina quedara vacía (21:15 a 21:45).'},
     {src:'Video de la pista',t:'Sofía baila de 21:00 a 21:45, en tres tomas distintas.',desc:T(['s'],'Estaba en la pista durante todo el robo.')},
     {src:'Fotos de la mesa principal',t:'Ignacio brinda con los novios a las 21:25 y a las 21:35.',desc:T(['i'],'Estaba en la mesa principal antes y después del robo.')},
     {src:'Remito del pastelero',t:'Daniela firma la entrega de la torta en la cocina, a las 21:30.',desc:T(['d'],'Estaba en la cocina a la hora exacta del robo.')},
     {src:'Cámara de la cabina de sonido',t:'La cabina está vacía entre las 21:15 y las 21:45.',desc:T(['s','i','d'],'Ramón dijo que estaba en la cabina y estaba vacía: mintió. Como solo hay un mentiroso, los demás dicen la verdad.')},
     {src:'Menú del casamiento',t:'Se sirvieron 120 platos, 6 de ellos sin gluten.',desc:[]}]},
   {q:'¿Por qué lo hizo?',ops:[{id:'plata',n:'Dinero'},{id:'venganza',n:'Venganza'},{id:'secreto',n:'Proteger un secreto'}],resp:'secreto',pistas:[
     {src:'Mercado de fotos',t:'Ninguna agencia ni comprador recibió fotos de este casamiento.',desc:T(['plata'],'Nadie intentó vender las fotos.')},
     {src:'Mensajes con la novia',t:'Ramón y la novia se escriben con cariño; ella lo recomendó a tres amigas.',desc:T(['venganza'],'Con ese trato, no hay rencor.')}]}],
  exp:'Ramón dijo que pasaba música desde la cabina, pero la cámara la muestra vacía entre las 21:15 y las 21:45: mintió. Nadie vendió las fotos y se llevaba bien con los novios. Se llevó la cámara para proteger un secreto: aparecía en las fotos, aunque esa tarde había faltado a su otro trabajo con una excusa.',
  tease:'Mañana: una pulsera que brilla demasiado.'},

 /* 11 · VIERNES (modo investigación, 5 sospechosos) */
 {titulo:'La pulsera de la pasarela',nivel:'Nivel viernes',
  escena:'Viernes, 20:45. Durante un desfile, en el backstage, desapareció una pulsera de brillantes que iba a lucir una modelo. Había cinco personas con acceso. Solo una dice algo falso, y no vas a poder revisar todas las pruebas.',
  sos:[
   {id:'r',n:'Renata Villar',r:'Modelo',d:'«Estaba en la pasarela, desfilando. Matías me retocó antes de salir.»'},
   {id:'m',n:'Matías Gil',r:'Maquillador',d:'«Estuve en el camarín maquillando a las chicas. Olivia estaba en el vestuario.»'},
   {id:'g',n:'Gisela Prado',r:'Diseñadora',d:'«Yo daba una entrevista en la sala de prensa.»'},
   {id:'o',n:'Olivia Mansilla',r:'Estilista',d:'«Planchaba vestidos en el vestuario. Paco custodiaba la entrada.»'},
   {id:'p',n:'Paco Arce',r:'Seguridad',d:'«Estuve en la puerta del backstage, controlando credenciales.»'}],
  rondas:[
   {q:'¿Quién fue?',abrir:5,resp:'g',pistas:[
     {src:'Acreditaciones',t:'Gisela retiró su credencial de prensa a las 19:40.',desc:[],sen:'Pista engañosa: retirar una credencial a las 19:40 no prueba ninguna entrevista a las 20:45.'},
     {src:'Transmisión del desfile',t:'Renata en la pasarela desde las 20:35 hasta las 20:55.',desc:T(['r'],'Estaba a la vista del público durante todo el robo.')},
     {src:'Planilla de maquillaje',t:'Matías firma el maquillaje de ocho modelos entre las 20:15 y las 21:00.',desc:T(['m'],'Estuvo maquillando durante todo el robo.')},
     {src:'Cámara del vestuario',t:'Olivia junto a la tabla de planchar, de 20:20 a 21:00.',desc:T(['o'],'No se movió del vestuario.')},
     {src:'Lector de credenciales',t:'Paco escanea una credencial cada dos minutos en la puerta, entre las 20:30 y las 21:00.',desc:T(['p'],'Estuvo controlando la puerta todo el tiempo.')},
     {src:'Mesa de prensa',t:'Los periodistas confirman que la diseñadora no dio ninguna entrevista esa noche.',desc:T(['r','m','o','p'],'Gisela dijo estar dando una entrevista que nunca existió: mintió. Como solo hay una que miente, los demás dicen la verdad.')},
     {src:'Catálogo del desfile',t:'Se presentaron 32 looks de la colección.',desc:[]}]},
   {q:'¿Por qué lo hizo?',ops:[{id:'plata',n:'Dinero'},{id:'celos',n:'Celos'},{id:'suyo',n:'Recuperar lo suyo'}],resp:'suyo',pistas:[
     {src:'Tasación',t:'La pulsera usa piezas de la marca: es muy difícil de revender.',desc:T(['plata'],'Es casi imposible venderla: no era por dinero.')},
     {src:'Mensajes entre Gisela y Renata',t:'Trabajan juntas hace cinco años y se elogian en cada desfile.',desc:T(['celos'],'Con ese vínculo, no hay celos.')}]}],
  exp:'Gisela dijo que daba una entrevista, pero los periodistas confirman que no dio ninguna: mintió. La pulsera no se podía vender y llevaba años de buena relación con la modelo. La tomó para recuperar un diseño suyo, que la marca había presentado sin darle crédito.',
  tease:'Mañana: una partitura que nadie tocó.'},

 /* 12 · SÁBADO (modo investigación, 5 sospechosos, el más difícil) */
 {titulo:'La partitura del conservatorio',nivel:'Nivel sábado',
  escena:'Sábado, 11:20. En el Conservatorio Municipal desapareció del archivo la partitura original de un concierto inédito, una hora antes del ensayo general. Había cinco personas en el edificio. Solo una dice algo falso, y no vas a poder revisar todas las pruebas.',
  sos:[
   {id:'a',n:'Don Aurelio Costa',r:'Director',d:'«Estuve en mi oficina, firmando papeles. A las 11:00 llamé a Mónica por teléfono.»'},
   {id:'b',n:'Beatriz Lanza',r:'Pianista',d:'«Yo estaba en la sala de ensayo, calentando los dedos. Mónica estaba en el archivo.»'},
   {id:'l',n:'Leo Arana',r:'Percusionista',d:'«Estuve en el sótano, armando la batería. Ezequiel estaba conmigo.»'},
   {id:'m',n:'Mónica Rey',r:'Archivista',d:'«Yo catalogaba en la biblioteca, no en el archivo.»'},
   {id:'z',n:'Ezequiel Pons',r:'Afinador',d:'«Afinaba los pianos en el sótano, con Leo.»'}],
  rondas:[
   {q:'¿Quién fue?',abrir:4,resp:'b',pistas:[
     {src:'Reservas de salas',t:'Beatriz reservó la sala de ensayo a las 10:30.',desc:[],sen:'Pista engañosa: reservar no es estar. Y a las 11:20 la sala estaba vacía.'},
     {src:'Cámara del sótano',t:'Dos figuras, una con una batería y otra con un afinador, de 10:50 a 11:40.',desc:T(['l','z'],'Los dos estaban en el sótano durante todo el robo.')},
     {src:'Firmas digitales de dirección',t:'Tres documentos firmados desde la oficina del director a las 11:15, 11:20 y 11:25.',desc:T(['a'],'Estaba firmando en su oficina a la hora del robo.')},
     {src:'Sistema de catálogo',t:'Carga de fichas desde la terminal de la biblioteca entre las 11:00 y las 11:30, con la clave de Mónica.',desc:[
        {id:'m',p:'Estaba en la biblioteca, cargando fichas.'},
        {id:'a',p:'Mónica estaba en la biblioteca, no en el archivo: la frase de Beatriz era falsa. Como solo hay una que miente, Aurelio dice la verdad.'},
        {id:'l',p:'Mónica estaba en la biblioteca, no en el archivo: la frase de Beatriz era falsa. Como solo hay una que miente, Leo dice la verdad.'},
        {id:'z',p:'Mónica estaba en la biblioteca, no en el archivo: la frase de Beatriz era falsa. Como solo hay una que miente, Ezequiel dice la verdad.'}]},
     {src:'Cámara de la sala de ensayo',t:'El piano está cerrado y la sala vacía a las 11:20.',desc:T(['a','l','m','z'],'Beatriz dijo estar en la sala de ensayo y estaba vacía: mintió. Como solo hay una que miente, los demás dicen la verdad.')},
     {src:'Tarjeta del archivo',t:'La puerta del archivo se abrió una sola vez, a las 11:18.',desc:[]},
     {src:'Plan del ensayo',t:'El ensayo general empieza a las 12:00 en el auditorio.',desc:[]},
     {src:'Lista de asistentes',t:'Hay 38 músicos inscriptos y 36 presentes.',desc:[]}]},
   {q:'¿Por qué lo hizo?',ops:[{id:'plata',n:'Dinero'},{id:'venganza',n:'Venganza'},{id:'autoria',n:'Quedarse con la autoría'}],resp:'autoria',pistas:[
     {src:'Tasación',t:'La partitura es un manuscrito inédito, sin valor de mercado.',desc:T(['plata'],'Nadie puede vender algo que no tiene mercado.')},
     {src:'Mail del director',t:'Don Aurelio le ofreció a Beatriz ser solista principal del estreno.',desc:T(['venganza'],'Quien acaba de recibir un honor así no busca vengarse.')}]}],
  exp:'Beatriz dijo que calentaba en la sala de ensayo y que Mónica estaba en el archivo, pero la sala estaba vacía y Mónica cargaba fichas en la biblioteca: mintió en las dos cosas. La partitura no se podía vender y le habían dado un lugar de honor. La tomó para quedarse con la autoría de una obra inédita.',
  tease:'Mañana, domingo: El Gran Caso.'},

/* ===== 13 · SÁBADO DE LA SEMANA "LA SEÑAL FANTASMA" (Radio Eco Sur). Se usa solo con ?dia=6 ===== */
 {titulo:'El temporizador de la consola',nivel:'Nivel sábado',
  escena:'Sábado, 10:15. Durante el ensayo del programa desapareció de la consola el temporizador que reproduce cintas solo. Había cinco personas en la radio. Solo una dice algo falso, y no vas a poder revisar todas las pruebas.',
  sos:[
   {id:'c',n:'Camila Ortiz',r:'Locutora',d:'«Estuve en cabina, ensayando. Elena estaba en el pasillo.»'},
   {id:'r',n:'Ramiro Blanco',r:'Técnico de sonido',d:'«Yo estaba en la terraza, revisando la antena. Tito me abrió la puerta.»'},
   {id:'e',n:'Elena Vidal',r:'Productora',d:'«Atendí llamadas en el pasillo toda la mañana.»'},
   {id:'t',n:'Tito Gómez',r:'Conserje',d:'«Estuve en el depósito, ordenando. Beto cuidaba la recepción.»'},
   {id:'b',n:'Beto Sosa',r:'Pasante',d:'«Atendí el mostrador de la recepción.»'}],
  rondas:[
   {q:'¿Quién fue?',abrir:4,resp:'r',pistas:[
     {src:'Audio de la cabina',t:'Voz de Camila ensayando de 10:00 a 10:40, sin cortes.',desc:T(['c'],'Está grabada en la cabina durante todo el robo.')},
     {src:'Planilla de mantenimiento',t:'Ramiro firmó la revisión de la antena a las 09:20.',desc:[],sen:'Pista engañosa: la revisión es de las 09:20, casi una hora antes del robo (10:15). No prueba dónde estaba después.'},
     {src:'Central telefónica',t:'Nueve llamadas atendidas desde el interno del pasillo entre las 10:05 y las 10:30.',desc:T(['e'],'Estuvo en el pasillo atendiendo llamadas.')},
     {src:'Cámara de la recepción',t:'Beto detrás del mostrador, atendiendo, de 10:00 a 10:30.',desc:T(['b'],'Estaba a la vista en la recepción.')},
     {src:'Llave del depósito',t:'Tito retiró la llave a las 10:00 y la devolvió a las 11:00. El depósito queda en otro piso.',desc:T(['t'],'Estuvo en otro piso durante todo el robo.')},
     {src:'Cámara de la terraza',t:'La terraza estuvo vacía de 10:00 a 10:30.',desc:T(['c','e','t','b'],'Ramiro dijo estar en la terraza y estaba vacía: mintió. Como solo hay un mentiroso, los demás dicen la verdad.')},
     {src:'Cartelera del estudio',t:'El ensayo general del programa del sábado empieza a las 10:00.',desc:[]}]},
   {q:'¿Por qué lo hizo?',ops:[{id:'plata',n:'Dinero'},{id:'venganza',n:'Venganza'},{id:'miedo',n:'Miedo'}],resp:'miedo',pistas:[
     {src:'Casas de electrónica',t:'Nadie ofreció un temporizador de esa marca en toda la semana.',desc:T(['plata'],'Nadie intentó venderlo: no era por dinero.')},
     {src:'Contrato de Ramiro',t:'Renovado la semana pasada, con aumento.',desc:T(['venganza'],'Quien acaba de recibir un aumento no busca vengarse.')}]}],
  exp:'Ramiro dijo que revisaba la antena en la terraza, pero la cámara la muestra vacía entre las 10:00 y las 10:30: mintió. Su revisión era de las 09:20, antes del robo. No lo vendió ni buscaba vengarse: él había instalado el temporizador y se lo llevó por miedo a que lo culparan. Estaba programado para las 20:30 del viernes, con la cinta B-7.',
  tease:'Mañana, domingo: El Gran Caso.'}
];
window.CD_SAB_SEMANA1=window.CD_CASOS.pop();   // el caso 13 sale del banco rotativo: solo se usa en la semana "La señal fantasma"
/* ===== Cupones semanales (Tienda Nube): 20%, 1 uso por cliente, solo ese producto, vigentes de domingo a domingo.
   El código va ofuscado (XOR + hex) para que no se lea a simple vista en el código fuente. Semana 1 empieza el lunes 2026-11-30. ===== */
window.CD_CUPONES=[
 {p:'La Última Señal',u:'/la-ultima-senal',d:'2026-12-06',h:'2026-12-13',c:'32372d2925445f1d3345285c'},
 {p:'La Donante Anónima',u:'/la-donante-anonima',d:'2026-12-13',h:'2026-12-20',c:'253d2d2927222a02515f2e5b314f'},
 {p:'La Última Firma',u:'/la-ultima-firma',d:'2026-12-20',h:'2026-12-27',c:'273b312528445f1d354a335a'},
 {p:'El Último Backup',u:'/el-ultimo-backup',d:'2026-12-27',h:'2027-01-03',c:'233320233c265d004c3a563f5f'},
 {p:'Rastro Perdido',u:'/rastro-perdido',d:'2027-01-03',h:'2027-01-10',c:'3333303c3b395d004c28512651'},
 {p:'La Última Señal',u:'/la-ultima-senal',d:'2027-01-10',h:'2027-01-17',c:'32372d2925445f1d234b275b'},
 {p:'La Donante Anónima',u:'/la-donante-anonima',d:'2027-01-17',h:'2027-01-24',c:'253d2d2927222a02515f355c2541'},
 {p:'La Última Firma',u:'/la-ultima-firma',d:'2027-01-24',h:'2027-01-31',c:'273b312528445f1d22443a5d'}
];
})();
