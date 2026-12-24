const CAPITALES={agu:'Aguascalientes',bcn:'Mexicali',bcs:'La Paz',cam:'San Francisco de Campeche',chp:'Tuxtla Gutiérrez',chh:'Chihuahua',coa:'Saltillo',col:'Colima',dur:'Victoria de Durango',gua:'Guanajuato',gro:'Chilpancingo',hid:'Pachuca',jal:'Guadalajara',cmx:'',mex:'Toluca',mic:'Morelia',mor:'Cuernavaca',nay:'Tepic',nle:'Monterrey',oax:'Oaxaca de Juárez',pue:'Puebla',que:'Querétaro',roo:'Chetumal',slp:'San Luis Potosí',sin:'Culiacán',son:'Hermosillo',tab:'Villahermosa',tam:'Ciudad Victoria',tla:'Tlaxcala',ver:'Xalapa',yuc:'Mérida',zac:'Zacatecas'};
const GRANDES=['bcn','bcs','son','chh','coa','nle','tam','sin','dur','zac','jal','mic','gro','oax','ver','chp','yuc','roo','cam','slp'];
const LECTURAS=[
{t:'Mina, la monarca viajera',p:['Cuando el frío llegó al sur de Canadá, Mina abrió sus alas anaranjadas. Nunca había hecho el viaje, pero algo dentro de ella le decía hacia dónde volar: al sur, siempre al sur.','Voló de día y descansó de noche. Cruzó campos, ríos y ciudades. En cada parada bebía el néctar de las flores, porque necesitaba energía para recorrer más de cuatro mil kilómetros.','Una tarde, una tormenta sacudió los árboles. Mina se escondió bajo una hoja y esperó, temblando. Cuando salió el sol, sacudió las gotas de sus alas y siguió adelante.','En los últimos días de octubre llegó a un bosque de oyameles en Michoacán. ¡Había millones de mariposas! Se apretaban unas con otras en las ramas para darse calor. En el pueblo, la gente preparaba las ofrendas del Día de Muertos.','—Ya llegaron —dijo una abuela mirando al cielo, y sonrió como quien recibe una visita muy querida.'],
q:[['dato','¿Dónde empezó el viaje de Mina?',['En el sur de Canadá','En Michoacán','En una ciudad de Oaxaca','En el mar'],'Vuelve a leer la primera oración.'],
['dato','¿Para qué bebía néctar en cada parada?',['Para tener energía','Para esconderse','Para llevarlo a su nido','Para dormir'],'Busca la palabra «porque» en el segundo párrafo.'],
['inferir','¿Por qué temblaba Mina bajo la hoja?',['Porque la tormenta la asustó y tenía frío','Porque estaba muy contenta','Porque tenía hambre de néctar','Porque vio a la abuela'],'¿Qué estaba pasando en el cielo en ese momento?'],
['orden','¿Qué pasó justo después de la tormenta?',['Mina sacudió sus alas y siguió volando','Mina regresó a Canadá','La abuela sonrió','Mina abrió sus alas por primera vez'],'Lee el final del tercer párrafo.'],
['dato','¿Para qué se apretaban las mariposas en las ramas?',['Para darse calor','Para pelear por comida','Para esconderse de la abuela','Para poder cantar'],'La respuesta está en el cuarto párrafo.'],
['vocab','¿Qué son los oyameles?',['Árboles','Mariposas','Flores de ofrenda','Montañas'],'El texto dice «un bosque de oyameles». ¿De qué está hecho un bosque?'],
['inferir','¿Qué sintió la abuela al ver a las mariposas?',['Alegría y cariño','Miedo','Enojo','Aburrimiento'],'Fíjate en su sonrisa y en las palabras «visita muy querida».'],
['idea','¿De qué trata principalmente la historia?',['Del largo viaje de una monarca hasta Michoacán','De cómo se pone una ofrenda','De las tormentas de Canadá','De una abuela que cuida árboles'],'¿Qué respuesta habla de toda la historia y no solo de una parte?']]},
{t:'El papalote de Tomás',p:['Tomás quería ganar el concurso de papalotes de su escuela. El lunes juntó carrizo, papel de China y un hilo largo. Trabajó muy rápido y no le puso cola al papalote, porque ya quería volarlo.','El martes lo probó en el parque. El papalote subió un poco, dio tres vueltas locas y cayó de cabeza en un charco. Tomás apretó los labios y miró el papel roto.','—¿Qué crees que le faltó? —preguntó su hermana Lucía.','Tomás observó los papalotes de otros niños. Todos tenían una cola larga que se movía con el viento.','El miércoles hizo otro, esta vez con calma. Le amarró una cola de tiras de tela y revisó cada nudo.','El viernes, su papalote voló derechito hasta parecer un punto de color. Tomás no ganó el primer lugar, pero no dejaba de sonreír. Esa noche ya estaba dibujando el siguiente.'],
q:[['dato','¿Qué día probó Tomás su primer papalote?',['El martes','El lunes','El miércoles','El viernes'],'Busca el día en que fue al parque.'],
['inferir','¿Por qué cayó el primer papalote?',['Porque no tenía cola','Porque estaba lloviendo','Porque Lucía lo soltó','Porque el hilo era corto'],'¿Qué tenían los papalotes de los otros niños?'],
['inferir','¿Cómo se sintió Tomás cuando apretó los labios?',['Desilusionado','Divertido','Con sueño','Orgulloso'],'Acababa de ver roto su papalote. ¿Cómo te sentirías tú?'],
['dato','¿De qué hizo la cola del segundo papalote?',['De tiras de tela','De papel de China','De carrizo','De hojas'],'Lee lo que hizo el miércoles.'],
['orden','¿Qué hizo Tomás antes de construir el segundo papalote?',['Observó los papalotes de otros niños','Ganó el concurso','Dibujó el siguiente','Voló su papalote el viernes'],'Fíjate en lo que pasó entre el martes y el miércoles.'],
['vocab','«Hasta parecer un punto de color» quiere decir que el papalote…',['voló muy alto','se rompió','era muy pequeño','tenía puntos pintados'],'¿Cómo se ven las cosas cuando están muy lejos?'],
['inferir','¿Por qué sonreía Tomás aunque no ganó?',['Porque logró que su papalote volara bien','Porque le dieron el primer lugar','Porque se burló de los demás','Porque ya no haría papalotes'],'Compara el papalote del martes con el del viernes.'],
['idea','¿Qué enseñanza deja la historia?',['Podemos aprender de los errores e intentarlo de nuevo','Hay que hacer todo muy rápido','Solo importa ganar','Es mejor no participar'],'Piensa en lo que cambió Tomás la segunda vez.']]},
{t:'El colibrí, pequeño gigante',p:['El colibrí es una de las aves más pequeñas del mundo. Vive solo en el continente americano, y en México hay más de cincuenta especies.','Sus alas se mueven tan rápido que casi no se ven: muchas especies las baten más de cincuenta veces por segundo. Por eso puede quedarse quieto en el aire, como un helicóptero, y también volar hacia atrás.','Volar así gasta muchísima energía. Para recuperarla, el colibrí visita cientos de flores cada día y bebe su néctar con una lengua larga. También come insectos diminutos.','Mientras come, el polen se pega a su cabeza y a su pico. Al llegar a otra flor, deja ahí un poco de ese polen y ayuda a que se formen semillas. A esto se le llama polinizar.','Los mexicas lo llamaban huitzilin y lo relacionaban con los guerreros valientes. Si quieres ayudar a los colibríes, siembra flores con forma de tubo y no uses insecticidas.'],
q:[['dato','¿En qué parte del mundo viven los colibríes?',['Solo en el continente americano','En todos los continentes','Solo en Europa','Solo en el desierto'],'Está en el primer párrafo.'],
['dato','¿Con qué compara el texto al colibrí quieto en el aire?',['Con un helicóptero','Con un avión','Con un papalote','Con una mariposa'],'Busca la palabra «como» en el segundo párrafo.'],
['inferir','¿Qué pasaría si un colibrí no encontrara flores ni insectos?',['Se quedaría sin energía','Volaría más rápido','Crecería más','Haría más semillas'],'¿Para qué visita tantas flores?'],
['vocab','¿Qué significa «polinizar» en este texto?',['Llevar polen de una flor a otra','Beber agua','Volar hacia atrás','Hacer un nido'],'El cuarto párrafo lo explica justo antes de decir la palabra.'],
['orden','¿Qué pasa primero para que el colibrí polinice?',['El polen se pega a su cabeza y pico','Deja polen en otra flor','Se forman las semillas','Nace una planta nueva'],'Imagina al colibrí en la primera flor.'],
['vocab','«Insectos diminutos» son insectos…',['muy pequeños','muy peligrosos','muy coloridos','muy lentos'],'Piensa en el tamaño del pico del colibrí.'],
['proposito','¿Para qué se escribió este texto?',['Para informarnos sobre el colibrí','Para contar un cuento inventado','Para vender flores','Para dar una receta'],'¿El texto da datos reales o cuenta una fantasía?'],
['idea','¿Cuál es la idea principal del texto?',['El colibrí es pequeño, pero tiene capacidades sorprendentes y ayuda a las plantas','Los helicópteros se parecen a las aves','Las flores tienen forma de tubo','Los mexicas eran guerreros'],'Busca la respuesta que resume casi todos los párrafos.']]}];
const INTRUSAS=[['El panadero metió el pan al refrigerador para hornearlo.','refrigerador','¿Dónde se hornea el pan?'],['En la noche más oscura, el sol iluminaba el camino.','sol','¿Qué vemos en el cielo de noche?'],['La tortuga ganó porque corría lentísimo como un rayo.','lentísimo','¿Cómo es un rayo?'],['Sofía abrió su paraguas porque empezó a temblar y no quería mojarse.','temblar','¿Qué nos moja?'],['El pez nadaba feliz entre las nubes del río.','nubes','¿Qué hay dentro de un río?'],['Mi abuelo usa lentes para escuchar mejor las letras del periódico.','escuchar','¿Qué hacemos con las letras?']];
/* Orden de las misiones = orden en que se recomiendan. */
const MISIONES={
 mul:{n:'El mercado de Oaxaca',tema:'Multiplicación',edo:'oax',art:'mango',col:'#ffb84a',sub:'Ayuda en un puesto de fruta y domina las tablas.',reto:'10 preguntas para ganar estrellas'},
 div:{n:'Los campos de Sinaloa',tema:'División',edo:'sin',art:'jitomate',col:'#ffa99a',sub:'Reparte jitomates en cajas sin que nadie salga perdiendo.',reto:'10 preguntas para ganar estrellas'},
 lec:{n:'El bosque de las monarcas',tema:'Comprensión lectora',edo:'mic',art:'monarca',col:'#ffa07c',sub:'Lee historias y encuentra las pistas escondidas.',reto:'Una lectura y 8 preguntas'},
 fra:{n:'La quesería de Chihuahua',tema:'Fracciones',edo:'chh',art:'queso',col:'#ffe07a',sub:'Corta quesos en partes iguales y reparte sin equivocarte.',reto:'10 preguntas para ganar estrellas'},
 pal:{n:'Los dinosaurios de Coahuila',tema:'Palabras y ortografía',edo:'coa',art:'dino',col:'#c9dd7d',sub:'Excava palabras: qué son, cómo suenan y cómo se escriben.',reto:'10 preguntas para ganar estrellas'},
 eco:{n:'El mar de las ballenas',tema:'Ecosistemas',edo:'bcs',art:'ballena',col:'#86d8f0',sub:'Descubre quién come a quién en el mar y el desierto.',reto:'10 preguntas para ganar estrellas'},
 geo:{n:'Los tejidos de Chiapas',tema:'Figuras y medidas',edo:'chp',art:'textil',col:'#ffb3a0',sub:'Mide orillas, cuenta cuadros y lee el reloj.',reto:'10 preguntas para ganar estrellas'},
 may:{n:'La ciudad de los mayas',tema:'Los mayas',edo:'yuc',art:'piramide',col:'#a9dc82',sub:'Cuenta con puntos y barras y explora Chichén Itzá.',reto:'10 preguntas para ganar estrellas'}};
const TODAS={...MISIONES,dia:{n:'Vuelo del día',tema:'Repaso del día',art:'sol',col:'#ffb3cd',sub:'Cinco preguntas de lo que ya viste.'},exa:{n:'Listo para cuarto',tema:'Examen general',art:'medalla',col:'#ffd466',sub:'14 preguntas de siete temas.'}};
const SUELTAS=['dia','exa'];
const HAB={tablas:'tablas de multiplicar',arreglo:'filas y columnas',falta:'número que falta',problema:'problemas con multiplicación',grande:'multiplicar números de dos cifras',diez:'multiplicar decenas',dato:'encontrar datos en el texto',idea:'idea principal',inferir:'deducir con pistas',vocab:'significado de palabras',orden:'orden de los hechos',proposito:'para qué se escribió el texto',
leeF:'leer fracciones',compF:'comparar fracciones',eqF:'fracciones equivalentes',sumaF:'sumar fracciones',restaF:'restar fracciones',conjF:'fracción de una cantidad',
cadena:'cadenas alimenticias',papel:'productores, consumidores y descomponedores',habitat:'seres vivos y su hábitat',cuida:'cuidado del ambiente',
basicaD:'divisiones básicas',repartoD:'repartir en partes iguales',agrupaD:'formar grupos',restoD:'lo que sobra al dividir',inversaD:'relación entre multiplicar y dividir',grandeD:'dividir números de dos cifras',
claseP:'sustantivos, adjetivos y verbos',acentoP:'sílaba fuerte y acentos',ortoP:'letras que se confunden',sinoP:'sinónimos y antónimos',puntoP:'mayúsculas y signos',
perimG:'perímetro',areaG:'área',anguloG:'ángulos',figuraG:'figuras geométricas',relojG:'leer el reloj',
numM:'números mayas',vidaM:'vida de los mayas',lugarM:'lugares mayas',cienciaM:'conocimientos mayas'};
const BANCO={
pal:[
['claseP','¿Cuál palabra es un verbo?',['correr','rápido','zapato','azul'],'Un verbo dice lo que alguien hace.'],
['claseP','En «El dinosaurio enorme dormía», ¿cuál es el adjetivo?',['enorme','dinosaurio','dormía','El'],'El adjetivo dice cómo es algo.'],
['claseP','¿Cuál de estos es un sustantivo propio?',['Coahuila','ciudad','desierto','museo'],'Los nombres propios se escriben con mayúscula.'],
['claseP','En «Lupita encontró un hueso», ¿qué palabra dice la acción?',['encontró','Lupita','hueso','un'],'Pregúntate: ¿qué hizo Lupita?'],
['acentoP','¿Cuál es la sílaba más fuerte de «camión»?',['mión','ca','Las dos suenan igual','Ninguna'],'Dila en voz alta alargando cada sílaba.'],
['acentoP','¿Cuál palabra es esdrújula?',['pájaro','camisa','reloj','árbol'],'Su sílaba fuerte es la antepenúltima, y siempre lleva acento escrito.'],
['acentoP','¿Cuál está bien escrita?',['lápiz','lapiz','lapíz','lápis'],'Suena fuerte al principio: LÁ-piz.'],
['acentoP','¿Cuál palabra es aguda?',['pared','mesa','música','libro'],'En las agudas, la fuerza va en la última sílaba.'],
['ortoP','¿Cuál está bien escrita?',['había','avía','havía','abía'],'Viene de «haber», que lleva h y b.'],
['ortoP','¿Cuál está bien escrita?',['hueso','ueso','huezo','güeso'],'Las palabras que empiezan con el sonido «ue» llevan h.'],
['ortoP','El plural de «pez» es…',['peces','pezes','peses','pez'],'La z cambia por c antes de la e.'],
['ortoP','¿Cuál está bien escrita?',['también','tanbién','tamvién','tanvién'],'Antes de b siempre va m.'],
['sinoP','¿Qué palabra significa casi lo mismo que «veloz»?',['rápido','lento','pesado','alto'],'Los sinónimos tienen un significado parecido.'],
['sinoP','¿Cuál es el antónimo de «antiguo»?',['moderno','viejo','grande','roto'],'Los antónimos significan lo contrario.'],
['sinoP','¿Qué palabra significa casi lo mismo que «hallar»?',['encontrar','perder','romper','esconder'],'«Halló un fósil en la arena.» ¿Qué hizo?'],
['sinoP','¿Cuál es el antónimo de «cerca»?',['lejos','junto','aquí','pronto'],'Busca lo contrario.'],
['puntoP','¿Cuál oración está bien escrita?',['Ana vive en Saltillo.','ana vive en Saltillo.','Ana vive en saltillo.','Ana vive en Saltillo'],'Revisa la primera letra, los nombres propios y el punto final.'],
['puntoP','¿Cuál pregunta está bien escrita?',['¿Dónde está el museo?','Dónde está el museo?','¿Dónde está el museo.','Dónde está el museo.'],'En español la pregunta se abre y se cierra.'],
['puntoP','¿Dónde van las comas? «Compré pan leche huevos y queso.»',['Compré pan, leche, huevos y queso.','Compré, pan leche huevos y queso.','Compré pan leche, huevos, y, queso.','Compré pan leche huevos, y queso.'],'Las comas separan los elementos de una lista. Antes de «y» no hace falta.'],
['puntoP','¿Para qué sirve el punto final?',['Para avisar que el texto terminó','Para hacer una pregunta','Para gritar','Para separar sílabas'],'Piensa en dónde lo pones siempre.']],
eco:[
['cadena','¿Qué necesita una planta para fabricar su alimento?',['Luz del sol, agua y aire','Comer insectos','Dormir de día','Sal del mar'],'Piensa en qué le falta a una planta dentro de un cajón oscuro.'],
['cadena','Una planta es comida por un chapulín y el chapulín por una lagartija. ¿Quién va primero en la cadena?',['La planta','El chapulín','La lagartija','Todos a la vez'],'Las cadenas empiezan con quien fabrica su propio alimento.'],
['cadena','Si desaparecieran las sardinas, ¿qué le pasaría al lobo marino que las come?',['Tendría menos alimento','Tendría más alimento','Se volvería planta','No cambiaría nada'],'¿De dónde saca su energía el lobo marino?'],
['cadena','En una cadena alimenticia, la flecha «planta → conejo» indica que…',['la energía pasa de la planta al conejo','la planta come al conejo','son del mismo tamaño','viven lejos'],'¿Quién se alimenta de quién?'],
['papel','¿Cuál de estos es un productor?',['El cardón','El coyote','El hongo','El águila'],'Busca al que fabrica su propio alimento con luz del sol.'],
['papel','¿Qué hacen los descomponedores, como los hongos?',['Convierten los restos en nutrientes para el suelo','Cazan animales grandes','Producen luz','Hacen nidos'],'Piensa en lo que le pasa a una hoja caída después de mucho tiempo.'],
['papel','Un animal que solo come plantas se llama…',['herbívoro','carnívoro','omnívoro','descomponedor'],'La palabra se parece a «hierba».'],
['papel','El oso negro come frutos, insectos y otros animales. Es…',['omnívoro','herbívoro','productor','descomponedor'],'Come de todo un poco.'],
['habitat','¿A qué vienen las ballenas grises a Baja California Sur en invierno?',['A tener a sus crías en aguas tranquilas','A comer cactus','A dormir en la arena','A cambiar de color'],'Las lagunas son cálidas y seguras para los más pequeños.'],
['habitat','¿Cómo sobrevive un cactus en el desierto?',['Guarda agua en su tallo','Bebe agua del mar','Se mueve a la sombra','Come arena'],'Fíjate en lo grueso que es su tallo.'],
['habitat','¿Cuál es un elemento SIN vida de un ecosistema?',['El agua','El pez','El alga','El cangrejo'],'No nace, no crece y no se reproduce.'],
['habitat','¿Qué es un ecosistema?',['Los seres vivos y el lugar donde viven, relacionados entre sí','Solo los animales de un lugar','Una caja con plantas','Un mapa del mar'],'Incluye lo vivo y también el agua, la luz y el suelo.'],
['cuida','La vaquita marina solo vive en el norte del golfo de California. ¿Qué la pone en mayor peligro?',['Las redes de pesca donde queda atrapada','Las olas','La luz de la luna','Las gaviotas'],'Es un problema causado por personas.'],
['cuida','¿Qué acción ayuda más a las tortugas marinas?',['Recoger la basura de la playa','Llevarse sus huevos','Alumbrar la playa de noche','Tocarlas para saludarlas'],'Muchas confunden el plástico con comida.'],
['cuida','Vas a ver ballenas en lancha. ¿Qué es lo correcto?',['Mantener distancia y no hacer ruido','Perseguirlas para verlas mejor','Darles de comer','Rodear a la cría'],'Imagina que eres la ballena y cuidas a tu cría.']],
may:[
['vidaM','¿Cuál era el alimento más importante de los mayas?',['El maíz','El trigo','El arroz','La papa'],'Con él todavía hacemos tortillas.'],
['vidaM','¿Cómo se llama el terreno donde se siembran juntos maíz, frijol y calabaza?',['Milpa','Cenote','Estela','Códice'],'Todavía se usa esa palabra en el campo mexicano.'],
['vidaM','¿Qué semilla usaban los mayas para hacer una bebida y también como moneda?',['El cacao','El café','La sandía','El girasol'],'De ella sale el chocolate.'],
['vidaM','¿Qué pasa hoy con el pueblo maya?',['Millones de personas mayas viven y hablan sus lenguas','Ya no existe','Vive solo en museos','Se mudó a Europa'],'En Yucatán puedes escuchar maya en la calle.'],
['lugarM','¿Qué es un cenote?',['Un pozo natural con agua dulce','Una pirámide','Un tipo de ropa','Un animal'],'En Yucatán casi no hay ríos en la superficie. ¿De dónde sacaban agua?'],
['lugarM','¿En qué estado está Chichén Itzá?',['Yucatán','Sonora','Jalisco','Puebla'],'Es el estado donde está la estrella de esta misión.'],
['lugarM','La ciudad maya de Palenque está en…',['Chiapas','Nuevo León','Baja California','Colima'],'Es un estado del sur, vecino de Guatemala.'],
['lugarM','¿Qué estados forman parte de la zona maya de México?',['Yucatán, Campeche y Quintana Roo','Sonora, Sinaloa y Durango','Jalisco, Colima y Nayarit','Puebla, Tlaxcala e Hidalgo'],'Son los tres estados de la península del sureste.'],
['cienciaM','¿Qué observaban los mayas para hacer sus calendarios?',['El Sol, la Luna y Venus','Las nubes','Los barcos','Las hormigas'],'Miraban el cielo con mucha paciencia.'],
['cienciaM','¿Qué idea de los números mayas era muy avanzada?',['Tenían un símbolo para el cero','Solo contaban hasta tres','No usaban números','Usaban letras romanas'],'Se dibujaba como un caracol o concha.'],
['cienciaM','¿Cómo escribían los mayas?',['Con dibujos llamados glifos','Con teclado','Con el abecedario español','No escribían'],'Los puedes ver tallados en piedra.'],
['cienciaM','¿Qué eran los códices?',['Libros que se doblaban como acordeón','Juguetes','Comidas','Templos'],'Servían para guardar conocimientos.']]};
const ORDENA=[{t:'Chocolate de la abuela',e:['La abuela tostó el cacao.','Molió el cacao con azúcar y canela.','Lo puso en agua caliente y lo batió con el molinillo.','Sirvió las tazas con mucha espuma.']},{t:'La semilla de Inés',e:['Inés enterró un frijol en una maceta.','Regó la tierra durante varios días.','Salió un brote verde.','La planta creció y dio vainas nuevas.']},
{t:'quién come a quién en el desierto',ay:'Empieza con quien fabrica su alimento con luz del sol.',e:['Planta del desierto','Chapulín que come hojas','Lagartija que come insectos','Aguililla que caza lagartijas']},
{t:'quién come a quién en el mar',ay:'Empieza con quien fabrica su alimento con luz del sol.',e:['Algas diminutas que flotan','Camaroncitos que comen algas','Sardina que come camaroncitos','Lobo marino que caza sardinas']},
{t:'la historia maya',ay:'Empieza con lo más antiguo.',e:['Los mayas construyen sus primeras aldeas.','Se levanta la pirámide de Chichén Itzá.','Llegan los españoles a Yucatán.','Hoy la gente visita Chichén Itzá.']}];
/* Clasifica: nombre, cajón correcto y por qué */
const CAJONES=['Productor','Consumidor','Descomponedor'];
const CLASIFICA=[['Cardón gigante',0,'Fabrica su alimento con la luz del sol.'],['Ballena gris',1,'Come animalitos del fondo del mar.'],['Hongo',2,'Deshace restos de plantas y animales.'],['Alga marina',0,'Usa la luz del sol dentro del agua.'],['Coyote',1,'Busca su alimento: come animales y frutos.'],['Bacterias del suelo',2,'Convierten restos en nutrientes.'],['Colibrí',1,'Bebe néctar y come insectos.'],['Mezquite',0,'Es un árbol: fabrica su propio alimento.']];
const GRUPOS={eco:{p:'¿Qué papel tiene en el ecosistema?',caj:CAJONES,l:CLASIFICA,ay:'¿Fabrica su alimento, come a otros o deshace restos?'},
pal:{p:'¿Qué tipo de palabra es?',caj:['Sustantivo: nombra','Adjetivo: dice cómo es','Verbo: dice qué hace'],l:[['hueso',0,'Nombra una cosa.'],['excavar',2,'Es algo que se hace.'],['gigante',1,'Dice cómo es algo: un animal gigante.'],['museo',0,'Nombra un lugar.'],['caminar',2,'Es una acción.'],['filoso',1,'Dice cómo es algo: un diente filoso.'],['desierto',0,'Nombra un lugar.'],['descubrir',2,'Es una acción.']],ay:'¿Nombra algo, dice cómo es o dice qué hace?'}};
/* Sílaba más fuerte: sílabas y posición */
const TONICAS=[['ca','mi','sa',1],['re','loj',1],['mú','si','ca',0],['di','no','sau','rio',2],['can','ción',1],['lá','piz',0],['te','lé','fo','no',1],['mon','ta','ña',1],['pa','pel',1],['pá','ja','ro',0]];
const ESTAMPAS=[
['mul','juega','mango','Mango','México es uno de los países que más mangos produce.'],
['mul','reto','jarron','Barro negro','San Bartolo Coyotepec, en Oaxaca, es famoso por esta cerámica.'],
['mul','tres','flor','Cempasúchil','Su color y aroma adornan las ofrendas de Día de Muertos.'],
['div','juega','jitomate','Jitomate','Sinaloa es uno de los estados que más jitomate cosechan. Los nahuas lo llamaban xitomatl.'],
['div','reto','camaron','Camarón','En las costas de Sinaloa se pesca y se cría muchísimo camarón.'],
['div','tres','tambora','Tambora','Es el gran tambor que marca el ritmo de la banda sinaloense.'],
['lec','juega','monarca','Mariposa monarca','Viaja miles de kilómetros para pasar el invierno en México.'],
['lec','reto','guitarra','Guitarra de Paracho','En este pueblo de Michoacán muchas familias hacen guitarras.'],
['lec','tres','oyamel','Oyamel','Es el árbol donde se agrupan las monarcas en invierno.'],
['fra','juega','queso','Queso menonita','Se hizo famoso en las comunidades menonitas de Chihuahua.'],
['fra','reto','manzana','Manzana','Chihuahua es el estado que más manzanas cosecha en México.'],
['fra','tres','tren','Tren Chepe','Cruza las Barrancas del Cobre entre túneles y puentes.'],
['pal','juega','dino','Dinosaurio','En Coahuila se han encontrado muchos huesos de dinosaurio.'],
['pal','reto','fosil','Fósil de amonita','Era un animal marino. Prueba que el desierto de Coahuila fue mar.'],
['pal','tres','sarape','Sarape de Saltillo','Se teje con muchos colores que cambian poco a poco.'],
['eco','juega','ballena','Ballena gris','Nada miles de kilómetros para tener a sus crías en México.'],
['eco','reto','cardon','Cardón','Es uno de los cactus más altos del mundo.'],
['eco','tres','tortuga','Tortuga marina','Regresa a poner sus huevos en la zona donde nació.'],
['geo','juega','textil','Tejido de los Altos','Las figuras de los tejidos de Chiapas cuentan historias.'],
['geo','reto','marimba','Marimba','Cada tecla de madera mide distinto, y por eso suena distinto.'],
['geo','tres','cafe','Café','Chiapas es el estado que más café produce en México.'],
['may','juega','piramide','El Castillo','Sus cuatro escaleras y la plataforma suman 365, como los días del año.'],
['may','reto','mazorca','Maíz','Los mayas contaban que las personas fueron hechas de maíz.'],
['may','tres','flamenco','Flamenco','Su color rosa viene de lo que come. Vive en las costas de Yucatán.']];
const COMO={juega:'Termina «Juega»',reto:'Termina el «Reto»',tres:'Consigue 3 estrellas'};
const ROPA=[['sombrero','Sombrero',15],['lentes','Lentes de sol',35],['bufanda','Bufanda',60],['flores','Corona de flores',90],['audifonos','Audífonos',130],['corona','Corona de rey',180]];
