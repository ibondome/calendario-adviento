/*
  PERSONALIZA AQUÍ LAS 24 SORPRESAS.
  Edita title y text. image y link son opcionales: deja "" si no los usas.
  Puedes pegar un enlace público directo a una foto en image.
*/
const surprises = [
  {
    title: "¡Para Ayala!",
    text: `Ya sé que tú eres la creativa de la relación, pero para no quedarme tan atrás en ese sentido, con el apoyo de las ideas de mi súper algoritmo de TikTok, te he creado este calendario con el objetivo de sacarte una sonrisa todos los días hasta Navidad.

Quería empezar haciendo un recap de nuestra relación, empezando desde otro día 1: el 1 de marzo. Un día muy especial para los dos, cuando dimos (o di 😜) el primer paso para que nuestra relación empezara poco a poco.

Desde entonces te has convertido en una persona súper especial para mí. Haces que mis días sean mejores y, cuando estoy contigo, no me sale otra cosa que sonreír. Eso es algo que te agradezco muchísimo.

Así que espero ser capaz de hacerte sonreír durante estos 24 días y que te guste mucho.

Un beso y hasta mañana 🙃`,
    image: "../imagenes/foto-dia-01.jpeg",
    imageCaption: "Ya se que la foto es de antes aún, pero me gusta mucho, sales muy muy bien❤️",
    imagePosition: "right",
    signature: "Ibon",
    link: "",
    linkText: ""
  },
 {
    title: "Un recuerdo muy chulo 📸",
    text: `Revisando la galería he encontrado un montón de fotos que me traen muy muy buenos recuerdos contigo, pero hoy quería recordar esta.

Me recuerda a uno de esos días que nos quedábamos hasta super tarde hablando. Hacías y haces que cuando estoy contigo me olvide de otras cosas y esté super a gusto; esos días se me pasaba el tiempo volando, y aunque está mejor hacer lo mismo pero en casa, también echo de menos estar hasta las tantas en un banco tranquilos. Gracias por hacerme pasar estos ratos tan guays, te quiero mucho. ❤️`,
    image: "../imagenes/foto-dia-02.jpeg",
    imageCaption: "11/5 Cuando estabas aún de mudanza  ♥",
    imagePosition: "left",
    link: "",
    linkText: ""
  },
  { 
    title: "3 cosas antes de que acabe el año ✨",
    text: `Como ya estamos en diciembre y este año has hecho que se me pase super rápido. Ya que es día 3, he pensado en 3 cosas que quiero hacer contigo antes de que termine este año tan guay gracias a ti:

1. Ir a ver las luces de Navidad contigo.
2. Ver una peli juntos.
3. Dormir juntos y ya que tengo e-book leer juntos un rato.

Para que no sea yo el único que piensa, voy a hacerte trabajar un poco y quiero que me mandes las 3 cosas que tu querrías hacer, y seguro que antes de que acabe el año cumplimos con las 6, porque contigo cualquier plan es mi favorito. ❤️`,
    image: "../imagenes/foto-dia-03.jpeg",
    imageCaption: "Otro de esos días en los que sea el plan que sea el tiempo contigo se me pasa volando❤️",
    imagePosition: "right",
    signature: "Ibon",
    link: "",
    linkText: ""
  },
 {
    title: "Nuestro Top 5 de fotos 🏆📸",
    text: `Hoy se me ha ocurrido hacer un top de mis fotos favoritas de cada tipo, todas son recuerdos muy chulos y seguro que tenemos muchos más:`,
    image: "",
    gallery: [
      { src: "../imagenes/foto-dia-04-1.jpeg", caption: "1. La que más me gusta❤️", description: "Es difícil elegir una favorita, pero bueno esta es una de las que más me gusta, por algo la tengo en mi cuarto😊" },
      { src: "../imagenes/foto-dia-04-2.jpeg", caption: "2. La que más gracia me hace ",description: "Que duro que no me dejas ser cariñoso😜" },
      { src: "../imagenes/foto-dia-04-3.jpeg", caption: "3. Una que no sé porque pero me gusta mucho", description: "Es bastante random la foto pero no sé porque me hace sonreír cuando la veo, está muy guay" },
      { src: "../imagenes/foto-dia-04-4.jpeg", caption: "4. En la que mejor sales ", description: "De la primera vez que fuimos al sunset, un día muy guay y la foto también, para sorpresa de nadie, sales muy guapa." },
      { src: "../imagenes/foto-dia-04-5.jpeg", caption: "5. El mejor plan✨",description: "La verdad que el plan que elegiste estuvo muy guay, no me puedo quejar y encima sacamos recuerdos tan chulos como este, te quieroooooo❤️" }
    ],
    link: "",
    linkText: ""
  },
  {
    title: "A Benidorm ✈️",
    text: `Cuando leas esto seguramente ya estaremos de viaje a Benidorm o casi, así que tenía que aprovechar para poner esta foto (que podría haber entrado perfectamente en el ranking de ayer).

Estoy muy contento de que vengas al final y sé que van a ser unos días muy guays. El viaje del año pasado fue un poco cuando empezamos a pasar más tiempo juntos y nos vino súper bien, así que este seguro que es igual de bueno o incluso mejor. ❤️`,
    image: "../imagenes/foto-dia-05.jpeg",
    imageCaption: "Road to Benidorm ❤️",
    imagePosition: "left",
    link: "",
    linkText: ""
  },
{
    title: "Vale por un masaje ✨",
    text: `Ya es nuestro segundo día en Benidorm y seguro que me estás teniendo que aguantar mucho (ya sé que muchas veces soy hasta peor que los niños 😜). Además, justo hoy hacemos 7 meses juntos, 7 meses que me has estado aguantando😜, 7 meses que han sido super especiales para mi y estoy seguro de que los próximos lo seguirán siendo.

Así que por tener que aguantarme tanto tiempo, para compensar y que no se te haga tan duro, aquí tienes este vale, puedes canjearlo cuando quieras. ¡Gracias por aguantarme! 🙃❤️`,
    image: "../imagenes/foto-dia-06.jpg",
    imageCaption: "Canjeable en cualquier momento ♥",
    imagePosition: "right",
    link: "",
    linkText: ""
  },
  {
    title: "Recordatorio❗",
    text: `Ya penúltimo día de Benidorm, seguro que está siendo muy guay contigo, y para tener recuerdos del viaje nos tenemos que sacar alguna foto chula como la del año pasado.

Así que es un recordatorio para que no se te olvide, que con mi memoria a mi fijo que si. Te quierooo ❤️`,
    image: "../imagenes/foto-dia-07.jpeg",
    imageCaption: "Un recuerdo muy chulo❤️",
    imagePosition: "left",
    link: "",
    linkText: ""
  },
  { title: "Dream Team", text: `Ya se acaba Benidorm, otro torneo en el que vamos juntos como monitores, haciendo equipo, por eso tenía que recordarte el buen equipo que hacemos 😜.
  
  Tu eres la favorita de los niños, pero bueno, me tendré que conformar con seguir siendo tu favorito✌️, ya sabes que tu eres la mía😘`, image: "../imagenes/foto-dia-08.jpeg", imageCaption: "La foto es de hace un montón, pero aún así me gusta mucho",
    imagePosition: "left",link: "", linkText: "" },
  { title: "Vuelta a la rutina", text: `Ya sé que lo que queda de mes es duro, pero bueno, ya sabes que siempre voy a estar para animarte, cuando quieras, darte un abrazo, hablar contigo.
    
    Espero ser capaz de animarte y hacer que este mes se pase lo más rápido posible, que en nada ya es navidad (Aunque en navidad se acaba el mega calendario🥲), y ya verás como vienen muchas cosas chulas, te quiero mucho y ya sabes que estoy para lo que necesites y para hacer que tus días sean algo mejores😊.`, image: "../imagenes/foto-dia-09.jpeg", imageCaption: "Uno de tantos momentos super buenos contigo❤️",
    imagePosition: "left", link: "", linkText: "" },
  {     title: "A dormirr👉👈",
    text: `Ya sabes que me encanta dormir contigo, me hace estar muy tranquilo y contento. Me encanta poder abrazarte, darte besos, darte la mano, en resumen me gusta todo, levantarme y verte al lado mío, verte tranquila, contenta. 
    
    Así que si aceptas me comprometo a que duermas bien y todo lo que quieras y a que lo hagas contenta. Te quieroo❤️`,
    image: "../imagenes/foto-dia-10.jpg",
    imageCaption: "Invitación de 10 😜",
    imagePosition: "right",
    link: "",
    linkText: ""},
  { title: "Por fin Viernes",    text: `Hoy ya es viernes, seguramente mi día favorito de la semana porque es de los que más tiempo paso contigo, seguro que hoy es otro de esos días que me gustan tanto y espero hacer que a ti también.
  
  Gracias por hacerme pasar estos días tan buenos y ya sabes que siempre estoy para animarte y para hacer que estés contenta, cuando quieras😘`,
    image: "../imagenes/foto-dia-11.jpeg",
    imageCaption: "Una foto que me hace mucha gracia y que por cierto sales muy bien",
    imagePosition: "right",
    link: "",
    linkText: "" },
  { title: "Otro día más juntos", text: `No sé si habrás ido a Santurtzi o no, sino seguramente estemos como en la foto, pero bueno estoy seguro que de cualquiera de las dos formas sacaremos un rato hoy para estar juntos y pasarnoslo super bien, como siempre
  
  Te quiero mucho mucho, ya lo sabes pero te recuerdo que me encanta pasar tiempo contigo❤️`,
    image: "../imagenes/foto-dia-12.jpeg",
    imageCaption: "Si lees esto me debes un abrazo🙃",
    imagePosition: "right",
    link: "",
    linkText: "" },
  {
    title: "Top 5 cosas que me encantan de ti ✨",
    text: `Para hoy algo diferente: ya hice un top de fotos, así que hoy toca un top 5 de cosas que más me gustan de ti (aunque tienes muchísimas más que me encantan):

1. Verte sonreír: Cada vez que te veo contenta y sonreír me haces estarlo a mí. Me encanta verte tranquila, así que haré todo lo que pueda para que estés así siempre (espero que mientras lees esto estés sonriendo 👉👈).

2. Hacer planes contigo: Da igual el plan que sea, siempre consigues que me lo pase genial y que el tiempo se me pase volando. A ver si consigues que nos lo pasemos igual de bien pero que pase un poquito más lento 😜.

3. Tu sentido del humor: No sé cómo lo haces, pero siempre consigues que me ría contigo con cualquier broma que se te ocurre, como cuando te voy a dar un beso y me soplas. Me haces estar muy a gusto.

4. Cuando eres cariñosa: Ya que he puesto uno de mis love languages, tenía que poner el otro. Me encanta ser cariñoso contigo y que tú lo seas; darte besos o abrazarte me hace sentir súper tranquilo.

5. Cuando me miras: Es algo simple, pero me gusta mucho que me mires cuando estamos tranquilos tumbados (y ya si sonríes, mucho mejor). Me hace sentir muy conectado a ti.

En resumen, me encanta cómo eres y estar contigo, no cambies nunca 👉👈. Te quiero muchísimo. ❤️`,
    image: "",
    gallery: [
      { 
        src: "../imagenes/foto-dia-13.jpeg", 
        caption: "Ves como estás más guapa sonriendo ♥", 
        description: "" 
      }
    ],
    link: "",
    linkText: ""
  },


  { title: "Ya no queda nada para navidad🥳", text: "Esta ya es la última semana entera antes de navidad, ya no queda nada, hoy quería recordarte un día super importante en nuestra relación que es el 20 de junio (seguramente no te venga a la cabeza el porqué) pero fue el día en el que te mandé el primer audio😜. Así que hoy para hacerlo algo diferente aquí tienes un audio con un mensaje para animarte el día",  audio: "../imagenes/audio-dia-14.mp3",
    link: "",
    linkText: "" },
  {
    title: "Planes guays 💫",
    text: `Hoy, para animarte un poco (que ya sé que te toca madrugar), quería recordar otro día en el que madrugamos y que salió redondo. Espero que hoy se te pase igual de rápido ❤️.

Fue el 7 de agosto, un día increíble. No podía empezar de mejor forma que despertándome contigo; encima tuvimos pastas árabes para desayunar, cogimos un bus y empezamos la mañana como toca (por lo menos para mí), obviamente con tortilla.

Luego fuimos a ponernos morenos y a pasar un rato de esos que tanto me gustan: estar tranquilos juntos. Comimos rico y después vimos cómo Coro se tomaba su poke mientras nos contaba sus dramas argentinos, fue muy divertido.

Más tarde estuvimos de paseo y, sin que te dieras cuenta 😛, te compré dos regalazos (bueno, de uno por lo menos no te enteraste). Después de que nos timaran, fuimos a conocer a María con los patos y acabaste feliz con tu tarta.

Para terminar, por si pasar el día contigo no había sido ya perfecto, dormimos juntos otra vez. En resumen, uno de mis días favoritos a tu lado y ojalá hagamos muchos más planes así. Te quierooo 🫶`,
    image: "",
    gallery: [
      { 
        src: "../imagenes/foto-dia-15.jpeg", 
        caption: "Habrá que volver a por más 👉👈", 
        description: "" 
      }
    ],
    link: "",
    linkText: ""
  },

  { title: "Más momentos guays contigo", text: `Hoy en vez de recordarte un día en especifico quería recordarte muchas noches que pasamos juntos hasta tarde hablando en los bancos de al lado de los apartamentos, ya sé que en el día 2 hablé un poco de esto pero han sido tantos momentos especiales contigo ahí que tenía que recordarte lo importante y buenos que fueron para mi.
  
  Son probablemente de los sitios en los que más tiempo hemos pasado juntos, a parte de frío hemos pasado muchos ratos muy divertidos, el tiempo contigo se me pasaba volando, tanto que de repente miraba el reloj y ya era la 1.
  
  Íbamos a cenar y luego te acompañaba y nos quedabamos ahí sentados hablando o simplemente tranquilos, que ya sabes que me mucho estar así contigo. Además en esos bancos, han pasado cosas importantes para nosotros, como ese ⁶🤷‍♂️⁷ de mayo en el que empezamos a estar juntos o aquel día en el que casi nos pilla tu madre.
  
  En resumen, aunque haya pocos planes tan simples como ese hacías que esos momentos fueran mis favoritos y ójala repetirlos muchas veces más (Aunque si puede ser no con tanto frío), después de 15 días espero que ya te haya quedado claro, pero por si acaso te quiero mucho mucho mucho❤️`,
    image: "",
    gallery: [
      { 
        src: "../imagenes/foto-dia-02.jpeg", 
        caption: "Gracias por tantos momentos guays🫶", 
        description: "" 
      }
    ],
    link: "",
    linkText: ""
  },
  {
    title: "Valenciaaa",
    text: `Parece que ha pasado un montón, pero hace 5 meses estábamos en Valencia. La verdad es que antes de que llegara el día tenía muchas ganas de ir contigo; aunque tuviera que aguantar a muchos niños insoportables, estar contigo me hacía tener ganas.

Aunque tuvimos (o tuve) algún momento mejor olvidar —aunque el del papo me hace mucha gracia todavía (no me mates 👉👈)— fue un viaje súper guay: pasamos un montón de tiempo juntos, dormimos juntos y te llevaste una obra de arte que ni Picasso hubiera hecho 😜.

Mi momento favorito era cuando acababa de empezar la ronda e íbamos juntos a estar tranquilos un rato. Si algún día volvemos habrá que repetirlo; aparte de los bancos de los apartamentos, podría considerarse nuestro spot.

Además, no me podía olvidar del súper concierto que me diste y aprovechar para decirte que me encanta escucharte ❤️. En resumen, un viaje increíble y seguro que tenemos muchos más. Te quierooo y animoooooooooooo 🫶`,
    image: "",
    gallery: [
      { 
        src: "../imagenes/foto-dia-17.jpeg", 
        caption: "Me encanta esta foto❤️", 
        description: "",
        position: "right center"
      }
    ],
    link: "",
    linkText: ""
  },

  { title: "Sleeep", text: `Como ya lo sabes me encanta dormir contigo, últimamente tenemos la suerte de poder hacerlo mucho pero ójala poder levantarme contigo todos los días.
  Hoy a parte de invitarte a dormir, que ya sabes que me encantaría, quería recordarte esos días de verano que nos levantabamos juntos a las 11 estabamos tranquilos, veíamos pelis juntos (Admito que conseguiste que me gustara Camp Rock).

Ójala volver por un par de días a esos momentos, me encantaba despertarme, abrazarte, desayunar contigo, sin nadie más. Solo los dos, tranquilos y eso me hacía estar muy muy contento. 

Estoy seguro de que tendremos muchísimos días más así y ójala mañana sea uno de ellos, ya sé que tienes un día duro (Mucho animoooo😘), pero espero que recordar esos días tan guays que pasabamos juntos saque una sonrisa y te haga empezar el día más contenta, Te quierooo y mucho animo hoy🫶`, 
     image: "../imagenes/foto-dia-18.jpg",
    imageCaption: "Ya que hoy necesitas que te animen, me he vestido para ello😜",
    imagePosition: "right",
    link: "",
    linkText: ""},
  {
    title: "Top 5 planes del año 🏆✨",
    text: `Si hay suerte estarás leyendo esto conmigo antes o después de haber dormido juntos (Puedes aprovechar para darme un beso👉👈) y como ya va quedando poco para que se acabe el año quería hacer un top 5 de mejores planes o días que he pasado contigo (Difícil y fijo que no estás de acuerdo pero lo intento).`,
    image: "",
    gallery: [
      { 
        src: "../imagenes/foto-dia-19-1.jpeg", 
        caption: "1. El 7 de agosto", 
        description: "Como ya te dije hace un par de días el viaje a Donosti fue uno de mis días favoritos contigo (Me gustan todos mucho así que no me critiques mucho por el orden), despertarnos e irnos a dormir juntos, hacer un viaje super guay, conocer a tus amigas, fue un día super guay que la verdad que la única forma de mejorarlo hubiera sido que el día tuviera más horas para estar contigo",
        position: "center center"
      },
      { 
        src: "../imagenes/foto-dia-19-2.jpeg", 
        caption: "2. El 2 de mayo", 
        description: "Aunque sé que me hice un poco el duro para ir fue un día super guay, pasamos todo el día juntos (Ya de paso gané el torneo), pero lo mejor del día fue cuando volvimos y cenamos juntos, pasamos un rato juntos aunque estabamos cansados y además me escribiste una carta super super chula. En resumen un día díficl de mejorar y ójala tener muchos más así",
        position: "center center"
      },
      { 
        src: "../imagenes/foto-dia-19-3.jpeg", 
        caption: "3. El 26 de septiembre", 
        description: "Para que veas que eliges muy bien he puesto el día que elegiste tú el plan. Otro día que nos despertamos juntos😊, y a la tarde fuimos a ver el atardecer a un sitio muy chulo, pero mi parte favorita fue estar contigo tranquilos, casi en medio de la nada, hablando y sobre todo ganandote al dobble😜",
        position: "center center"
      },
       { 
        src: "../imagenes/foto-dia-19-4-1.jpeg", 
        caption: "Me hacía gracia compararlas", 
        position: "center center"
      },
      { 
        src: "../imagenes/foto-dia-19-4.jpeg", 
        caption: "4. 3 de septiembre", 
        description: "Como no tenía que poner el viaje a Bilbao, ya que además fui yo el que elegió la ruta, fue un viaje muy chulo, pasamos tiempo juntos, tuvimos tiempo para hablar de un montón de cosas, comimos rico, vimos sitios chulos y además acabamos el día durmiendo juntos. Me encanta hacer estos planes contigo así que ya haremos muchos muchos más.",
        position: "center center"
      },
       
      { 
        src: "../imagenes/foto-dia-19-5.jpeg", 
        caption: "5.18 de julio ", 
        description: "Valencia en general fue un viaje muy guay, pero si tuviera con un día sería este (Creo que he acertado la fecha pero no estoy 100% seguro), como todos los días en Valencia tuvimos tiempo para dar una vuelta juntos mientras jugaban y estar tranquilos un rato, que como ya te dije esos momentos contigo eran mi parte favorita del viaje. Mi momento favorito fue a la noche cuando dormimos juntos, ya que nos abrimos mucho y nos dijimos muchas cosas bonitas, y ya de paso aprovecho para recordarte que estoy muy enamorado de ti y que me encantas. Esos momentos juntos diciendonos cosas bonitas (Aunque me llames cursi) me encantan🫶",
        position: "center center"
      }
    ],
    link: "",
    linkText: ""
  },

  { title: "Domingooo", text: `Hoy ya es domingo, no queda nada para navidad, así que quiería recordarte los planes que hemos hecho muchos domingos, a parte de quedarnos a tomar algo, que has conseguido que sea un plan que me gusta mucho, hemos hecho muchas cosas más.
  
  Había que empezar por recordar el 9 de febrero, que fue uno de los primeros planes que hicimos solos, fuimos a ver las luces, a sacarnos fotos chulas y a pasar un rato muy guay juntos, un plan que me encantaría repetir este año (Así que reservate el 14 de febrero, que ya de paso es San Valentín)
  
  Y el otro domingo que te quería recordar como no tenía que ser el 1 de marzo, el día que poco a poco fue empezando nuestra relación, fuimos después de dar clase un rato a la Florida, estuvimos un rato hablando tranquilos y te acabé dando un beso (Y desde entonces no puedo parar😜), luego fuimos a cenar y estuvimos hasta las 6 de la mañana hablando en el coche. En resumen, un día muy especial para mí, igual de especial que te has vuelto para mi🫶`,
    image: "",
    gallery: [
      { 
        src: "../imagenes/foto-dia-20.jpeg", 
        caption: "Mira que chulo, tengo ganas de volver y de hacer muchísimos planes guays contigo🫶", 
        description: "" 
      }
    ],
    link: "",
    linkText: ""
  },
  { title: "Animooo",  text: `Ya sé que hoy es lunes y te toca irte a Santander así que probablemente estés leyendo esto muy pronto, así que mucho animoooo. Hoy para alegrarte un poco quería recordarte una semana que pasamos juntos que yo creo que nos vino muy bien, me lo pasé genial y encima fue tu cumple. La semana de la casa rural
  
  Fue una semana super guay, pasamos mucho tiempo juntos, me hiciste ser un friki con la nintendo (Que por cierto en el 2027 me tengo que pasar el juego, proposito) nos reímos mucho y además pudimos dormir juntos todos los días. Ójala fuera así siempre.
  
  Además yo creo que nos vino muy bien, por ejemplo fue cuando empezamos a ser cariñosos delante de gente, que es algo que me gusta mucho, también pudimos hablar de muchas cosas. Y además, recibiste unos regalos super chulos (No sé de quién😜).
  
  En resumen, fue una semana super guay y me encantaría tener muchas más así, nos sirvió para mejorar en muchas cosas y para conocernos más. Te quiero mucho mucho y animooooooooooooooooooooooooooooooooooooooooooo y buen viajee🫶. `,
    image: "",
    gallery: [
      { 
        src: "../imagenes/foto-dia-21.jpeg", 
        caption: "Sales super mona en esta foto, me encantas🫶", 
        description: "" 
      }
    ],
    link: "",
    linkText: ""
  },
  {
    title: "Recap del año 🫶",
    text: `Ya que solo quedan dos días para Navidad, tenía que aprovechar para hacer un resumen de nuestro año juntos, desde enero hemos tenido muchos momentos guays y voy a intentar resumirlos en esta página, gracias por tantos momentos y seguro que en 2027 tenemos muchos más 🫶. Espero sacarte una sonrisa y que te guste el recap❤️`,
    image: "",
    gallery: [
      {
        src: "../imagenes/foto-dia-22-01.jpeg",
        caption: "✨ Enero",
        description: "Enero fue un mes muy importante para nuestra relación, fuimos pasando más tiempo juntos, haciendo más planes solos y poco a poco empecé a pensar que quería estar contigo. Me encantaba (Y lo sigue haciendo) hacer planes contigo y empecé a conocerte más y a darme cuenta de lo especial que eres.\n\n
          Este mes empezamos a hacer planes guays, para empezar el año fuimos a ver las luces y el belén juntos antes de ir a ver el de Reyes, además el día 28 (Día histórico) fue el primer sushi que fuimos juntos y aún más importante, el primer día que te convencí para ir a Olarizu, así que gracias por aceptar hacer planes que igual no te gustan tanto por mi😘",
        position: "center center"
      },
      {
        src: "../imagenes/foto-dia-22-02.jpeg",
        caption: "✨ Febrero",
        description: "Febrero estuvo muy guay también, seguimos pasando mucho tiempo juntos, nos veíamos 4 veces por semana, ibamos juntos a los escolares y ahí ya si que me di cuenta de que me gustabas, poco a poco empezamos a ser más cariñosos y a seguir conociéndonos más.
        /n/n si tuviera que quedarme con un plan sería el día que fuimos a ver el festival de luces juntos, estuvo muy guay y no se me ocurre nadie mejor con quién ir a verlo que contigo, así que gracias por ese día tan guay",
        position: "center center"
      },
      {
        src: "../imagenes/foto-dia-22-03.jpeg",
        caption: "✨ Marzo",
        description: "Marzo fue cuando empezó todo de verdad, aunque los meses anteriores ya me iba dando cuenta de que me encantabas este fue el mes que realmente empezó todo.
          /n/n Obviamente el primer día que tenía que poner era el 1 de marzo, cuando dimos (o di 😜) el primer paso y a partir de ahí nuestra relación ha ido creciendo mucho mucho (Y lo seguirá haciendo), además hicimos otros planes guays como ir a Deusto y conseguir que te lo pasaras bien jugando🙂. ",
        position: "center center"
      },
      {
        src: "../imagenes/foto-dia-22-04.jpeg",
        caption: "✨ Abril",
        description: "Abril fue otro mes con planes y momentos muy guays. Fuimos a Eibar juntos y nos lo pasamos super bien e hicimos un gran equipo juntos, también fue la primera de las muchas veces que te he dicho que te quiero mucho (Y aprovecho para recordartelo, te quiero muchísimo Ayala😘)/n/n
          Además, no se me podía olvidar que fue la primera vez que vimos el atardecer juntos (En este mes te llegué a convencer para ir a Olarizu dos días😜), un plan que me gusta mucho, y mucho más si es contigo❤️",
        position: "center center"
      },
      {
        src: "../imagenes/foto-dia-22-05.jpeg",
        caption: "✨ Mayo",
        description: "Mayo fue el mes en el que empezamos a estar juntos oficialmente (De una forma un poco cutre por mi culpa). Tuvimos muchos días guays, noches hasta super tarde hablando en tus apartamentos y un montón de momentos super guays.
          
          /n/n Pero si tuviera que quedarme con mi día favorito, sería el 6, un día super guay y unos de mis favoritos contigo, me escribiste una carta super chula que todavía me gusta mucho leer (Gracias🫶). También hubo muchos días más que fueron importantes, por ejemplo, me enseñaste  a hacer pulseras (Que como viste en tu cumple ya soy un experto) 
          
        /n/n PD: Seguramente me mates por poner esta foto antes que otras chulas, pero si pusiera todo fotos aesthetic parecería que el calendario lo has hecho tu, le tengo que dar mi toque",
        position: "center center"
      },
      {
        src: "../imagenes/foto-dia-22-06.jpeg",
        caption: "✨ ",
        description: "Junio fue el comienzo de un verano super super guay, pasamos muchísimo tiempo juntos, hicimos muchos planes chulos, te mandé mi primer audio,...
          
          /n/n Pero otro día que estuvo muy guay y que además es muy importante es el 25, el día que hicimos nuestra primera tortilla juntos✌️, pero bueno a parte de la tortilla pasamos una día super guay juntos (Aunque tuvimos que aguantar a Lara y a mi hermana).",
        position: "center center"
      },
  {
    title: "Recap del año 🫶",
    text: `Ya que solo quedan dos días para Navidad, tenía que aprovechar para hacer un resumen de nuestro año juntos. Desde enero hemos tenido muchos momentos guays y voy a intentar resumirlos en esta página. Gracias por tantos momentos; seguro que en 2027 tenemos muchos más 🫶. Espero sacarte una sonrisa y que te guste el recap ❤️`,
    image: "",
    gallery: [
      {
        src: "../imagenes/foto-dia-22-01.jpeg",
        caption: "✨ Enero",
        description: "Enero fue un mes muy importante para nuestra relación: fuimos pasando más tiempo juntos, haciendo más planes solos y poco a poco empecé a pensar que quería estar contigo. Me encantaba (y lo sigue haciendo) hacer planes contigo, y empecé a conocerte más y a darme cuenta de lo especial que eres.\n\nEste mes empezamos a hacer planes guays. Para empezar el año fuimos a ver las luces y el belén juntos antes de ir a ver el de Reyes; además, el día 28 (día histórico) fue el primer sushi al que fuimos juntos y, aún más importante, el primer día que te convencí para ir a Olarizu. Así que gracias por aceptar hacer planes que igual no te gustan tanto por mí 😘.",
        position: "center center"
      },
      {
        src: "../imagenes/foto-dia-22-02.jpeg",
        caption: "✨ Febrero",
        description: "Febrero estuvo muy guay también: seguimos pasando mucho tiempo juntos, nos veíamos 4 veces por semana, íbamos juntos a los escolares y ahí ya sí que me di cuenta de que me gustabas. Poco a poco empezamos a ser más cariñosos y a seguir conociéndonos más.\n\nSi tuviera que quedarme con un plan, sería el día que fuimos a ver el festival de luces juntos. Estuvo muy guay y no se me ocurre nadie mejor con quien ir a verlo que contigo, así que gracias por ese día tan guay.",
        position: "center center"
      },
      {
        src: "../imagenes/foto-dia-22-03.jpeg",
        caption: "✨ Marzo",
        description: "Marzo fue cuando empezó todo de verdad. Aunque los meses anteriores ya me iba dando cuenta de que me encantabas, este fue el mes en el que realmente empezó todo.\n\nObviamente, el primer día que tenía que poner era el 1 de marzo, cuando dimos (o di 😜) el primer paso, y a partir de ahí nuestra relación ha ido creciendo mucho mucho (y lo seguirá haciendo). Además, hicimos otros planes guays como ir a Deusto y conseguir que te lo pasaras bien jugando 🙂.",
        position: "center center"
      },
      {
        src: "../imagenes/foto-dia-22-04.jpeg",
        caption: "✨ Abril",
        description: "Abril fue otro mes con planes y momentos muy guays. Fuimos a Eibar juntos, nos lo pasamos súper bien e hicimos un gran equipo. También fue la primera de las muchas veces que te he dicho que te quiero mucho (y aprovecho para recordártelo: te quiero muchísimo, Ayala 😘).\n\nAdemás, no se me podía olvidar que fue la primera vez que vimos el atardecer juntos (en este mes te llegué a convencer para ir a Olarizu dos días 😜), un plan que me gusta mucho, y mucho más si es contigo ❤️.",
        position: "center center"
      },
      {
        src: "../imagenes/foto-dia-22-05.jpeg",
        caption: "✨ Mayo",
        description: "Mayo fue el mes en el que empezamos a estar juntos oficialmente (de una forma un poco cutre por mi culpa). Tuvimos muchos días guays, noches hasta súper tarde hablando en tus apartamentos y un montón de momentos increíbles.\n\nPero si tuviera que quedarme con mi día favorito, sería el 6: un día súper guay y uno de mis favoritos contigo. Me escribiste una carta chulísima que todavía me gusta mucho leer (gracias 🫶). También hubo muchos días más que fueron importantes; por ejemplo, me enseñaste a hacer pulseras (que, como viste en tu cumple, ya soy un experto).\n\nPD: Seguramente me mates por poner esta foto antes que otras chulas, pero si pusiera todo fotos aesthetic parecería que el calendario lo has hecho tú; le tengo que dar mi toque.",
        position: "center center"
      },
      {
        src: "../imagenes/foto-dia-22-06.jpeg",
        caption: "✨ Junio",
        description: "Junio fue el comienzo de un verano súper guay: pasamos muchísimo tiempo juntos, hicimos muchos planes chulos, te mandé mi primer audio...\n\nPero otro día que estuvo muy guay y que además es muy importante es el 25, el día que hicimos nuestra primera tortilla juntos ✌️. Aparte de la tortilla, pasamos un día genial (aunque tuvimos que aguantar a Lara y a mi hermana).",
        position: "center center"
      },
      {
        src: "../imagenes/foto-dia-22-07.jpeg",
        caption: "✨ Julio",
        description: "En julio quizás no nos vimos tantos días, pero entre ellos pasamos una semana súper guay juntos haciendo equipo.\n\nAunque este mes, como me fui a Polonia, no estuvimos tanto juntos, fue un mes muy guay. En Valencia pudimos hacer muchas cosas: nuestra primera mascarilla (que por cierto ya va tocando hacer otra), pintamos tazas juntos y tuvimos tiempo para conocernos mucho mejor. Un viaje que ojalá repetir, te quieroo 😘.",
        position: "center center"
      },
      {
        src: "../imagenes/foto-dia-22-08.jpeg",
        caption: "✨ Agosto",
        description: "Seguramente mi mes favorito de este año. Empezó con el Open, que fue una semana un poco intensa, pero aun así pudimos pasar bastante tiempo juntos y estuvo muy guay.\n\nA partir de esa semana seguimos haciendo planes chulos, dormimos juntos un montón de días, nos pusimos mascarillas, fuimos a la casa rural y por fin te pude dar mis regalos. Y no podía olvidarme del viaje a Donosti, que ha sido uno de mis días favoritos del año 😘.",
        position: "center center"
      },
      {
        src: "../imagenes/foto-dia-22-09.jpeg",
        caption: "✨ Septiembre",
        description: "Septiembre fue ya la vuelta a la rutina (por lo menos para mí), pero aun así pudimos seguir haciendo muchísimos planes chulos juntos.\n\nEl viaje a Bilbao me gustó mucho: ir a visitar la ciudad juntos, comer rico y pasar un día entero juntos, difícil de mejorar. Además, el 26 elegiste tú el plan y lo elegiste súper bien; me encantó ir a ver el atardecer contigo y pasar un rato tranquilos hablando y riéndonos 🫶.",
        position: "center center"
      },
      {
        src: "../imagenes/foto-dia-22-10.jpeg",
        caption: "✨ Octubre",
        description: "Octubre fue un mes bastante tranquilo. No hicimos ningún plan especial, pero aun así fue un mes que me gustó mucho y eso es en gran parte gracias a ti.\n\nPasamos los viernes juntos, los sábados por la mañana e hicimos algún plan diferente como ir a ver La bola negra. Pero para mí lo más importante es que, aunque fueran planes normales, solo por ser contigo se convirtieron en planes súper especiales que me gustaron mucho, así que graciasss.",
        position: "center center"
      },
      {
        src: "../imagenes/foto-dia-22-11.jpeg",
        caption: "✨ Noviembre",
        description: "Noviembre fue un mes muy especial, y no solo por ser mi cumple. Igual que en octubre, dormimos mucho juntos y viniste a comer dos veces con mi familia (ya sabes que siempre estás invitada y nos encanta que vengas 🫶).\n\nObviamente, si tengo que destacar un día es el de mi cumple. El día anterior cenamos Fuxiang, súper rico (que por cierto, tengo ganas de volver), y estuvimos un rato tranquilos en casa jugando al súper juego que me regalé a mí mismo. Pero claro, tengo que destacar el regalazo que me hiciste: aparte del termo, que me gusta mucho y lo uso un montón, el álbum me encantó, así que gracias por currártelo tanto otra vez, eres la mejor. Y luego el domingo fuimos a comer y pasamos prácticamente el día entero juntos; no se me ocurre mejor forma de pasar mi cumple ❤️.",
        position: "center center"
      },
      {
        src: "../imagenes/foto-dia-22-12.jpeg",
        caption: "✨ Diciembre",
        description: "El último mes de un año súper guay contigo. Ya sé que todavía no ha acabado y puede que tenga que actualizarlo con los planes que hagamos en lo que queda, pero hasta el momento está siendo un mes increíble.\n\nObviamente tengo que destacar el viaje a Benidorm, que me encantó: pasamos un montón de tiempo juntos, dormimos juntos y, aunque tuvimos que aguantar a todos los niños, esos momentos contigo hicieron que el viaje fuera difícil de mejorar. Otra cosa que destacaría han sido todos los sábados por la mañana que hemos pasado juntos; me encanta despertarme a tu lado y pasar un rato tranquilos, diría que es mi momento favorito de la semana.",
        position: "center center"
      }
    ],
    link: "",
    linkText: ""
  },

  { title: "Un deseo para nosotros", text: "Escribe aquí un deseo bonito para el futuro de los dos.", image: "", link: "", linkText: "Abrir mi sorpresa ↗" },
  { title: "Feliz Navidad, mi amor", text: "La última sorpresa… y quizá la más importante: tenerte en mi vida. Gracias por cada risa, cada abrazo y cada momento. Ojalá esta sea una de muchísimas Navidades juntos. Te quiero muchísimo. ❤️", image: "", link: "", linkText: "Abrir mi sorpresa ↗" }
];
