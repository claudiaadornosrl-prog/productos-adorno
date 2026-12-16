// ═══════════════════════════════════════════════════════════════════════
//  Productos Adorno · manual.js — Manual de uso (overlay 📖, autoinyectable)
//  🚨 REGLA: cada vez que se agrega o cambia una función del módulo,
//  actualizar la sección correspondiente acá (y bump del ?v= en index.html).
// ═══════════════════════════════════════════════════════════════════════

function _mEsc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function _manualSecciones() {
  return [
    { icon: '🧭', titulo: 'La barra de arriba', desc: 'Es igual en todos los módulos: mismo lugar para cada cosa y el color de la moneda del módulo (el mismo del Hub).',
      pasos: ['A la izquierda, la moneda y el nombre del módulo. En la computadora, tocando el nombre (Productos ▾) se abre la lista para pasar a otro módulo; al final de esa lista está «Volver al Hub».', 'Al lado van los apartados (Artículos, Juegos, Sin categoría, Altas): son íconos; al pasar el mouse aparece el nombre, y el apartado en el que estás queda marcado en blanco con su nombre.', 'En el celular: los apartados están adentro del botón ☰; a la vista queda 🏠 Hub (volver al Hub).', 'Para cerrar la sesión: volvé al Hub y tocá 👤 (arriba) → Salir; se cierra en todos los módulos. En los módulos no hay botón de Salir.', '¿Dudas? Preguntale a Clodi (el botón de abajo a la derecha): sabe todo lo que dice este manual.', '🙈 Si no querés ver a Clodi, tocá el ojo tachado arriba de su panel. Para volver a verla, tocá la pestañita del borde derecho. Queda guardado en ese equipo.', '🎙 Hablarle a Clodi: mantené apretado el micrófono (con el dedo, con el clic del mouse o con la barra espaciadora) mientras hablás, y soltalo para mandar la pregunta. Ya no se corta solo a mitad de la frase. En el iPhone el micrófono abre el teclado: se dicta con el 🎤 del teclado y se manda con retorno. Si lo que pedís se hace en otro módulo, Clodi muestra el botón «Ir a … →»; si le decís «llevame a…», te lleva sola.', '🟥 Si algo falla, arriba sale un cartel rojo que NO se va solo: leelo y cerralo con la ✕. Explica el problema en palabras simples; «Ver detalle técnico» es para pasárselo a administración o a JP si sigue pasando.'] },
    { icon: '🗂', titulo: 'Las tres pestañas: Artículos, Precios y Pedidos', desc: 'El módulo tiene tres pestañas. Lo que antes eran las pestañas Juegos, Sin categoría y Altas ahora está adentro de Artículos.',
      pasos: ['➕ Nuevo (arriba a la derecha, en Artículos): «Un artículo» abre el formulario para cargar un artículo nuevo; «Pendientes para el Dragonfish» muestra los borradores cargados y el CSV para importar (hasta el 1-ene). Lo ve quien tiene permiso de altas.', '📋 Varios artículos, el alta rápida (➕ Nuevo → Varios artículos): una planilla para crear muchos de una vez. Solo son obligatorios el código, la descripción y el proveedor (el código o el nombre); lo demás se puede dejar vacío y completarlo después. Se escribe un artículo por renglón, o se copian las filas de Excel y se pegan con Ctrl+V en la casilla donde empiezan; las columnas van en este orden: Código, Descripción, Desc. adicional, Proveedor, Desc. %, Unidad, Nivel 1, Nivel 2, Nivel 3, Origen, Material, Bolsa, Etiqueta, Tabla de Stock, Fila de la tabla, Compra, Costo y Venta (Tabla y Fila aparecen solo para quien arma las tablas de Stock, Oficina; si no, se saltean). Si la primera fila pegada son los títulos, se saltea sola. Desc. % vacío toma el descuento del proveedor (se ve en gris en la casilla); Unidad vacía queda UN (también PAR, SET…); Etiqueta vacía queda tradicional (sin, tradicional o RFID), y hasta el 1-ene la etiqueta elegida queda guardada en el pendiente y se aplica sola cuando el artículo llega al catálogo. Tabla de Stock se elige de la lista (o se pega su nombre) y la Fila es una lista con las filas de esa tabla; si se escribe un nombre que no está, el Estado avisa «fila nueva» y al crear se arma esa fila con ese nombre (una sola vez, aunque varios renglones la usen; sus otros datos se completan después en Stock). Al completar artículos tildados también se pueden cambiar el descuento, la unidad, la etiqueta y la tabla; si se cambia el proveedor y no se toca el descuento, pasa a ser el del proveedor nuevo. Nivel 1, Nivel 2, Origen, Material y Bolsa se eligen de una lista (el Nivel 2 muestra solo los de ese Nivel 1); el Nivel 3 es una lista con los que ya existen, y también deja escribir uno nuevo. Lo que está en rojo hay que corregirlo (pasando el mouse dice por qué); el Estado dice «listo» y, si le faltan datos, «para completar». «➕ Crear los N listos» crea los que están bien. Hasta el 1-ene quedan como pendientes para el Dragonfish (➕ Nuevo → Pendientes, con el 📥 que baja el CSV en el formato de su importador de altas) y los precios se cargan en Precios; desde el corte crea los artículos en los tres locales con su compra, costo y venta.', '🤖 Clodi te lo deja preparado (ella completa, vos revisás y grabás). Un aumento de un proveedor: decile «FGR aumentó 5 % la lista de compra» y te pregunta lo que falte (si es a la compra o también a la venta, a cuánto se redondea, desde cuándo rige); después abre Precios con el proveedor, el % y el redondeo puestos y la tabla armada, y te dice cuántos artículos cambian con un ejemplo. No graba nada: revisás la tabla, corregís o destildás lo que no va y grabás vos con «✅ Grabar» (hasta el 1-ene, «📥 Excel» para el Dragonfish). La etiqueta de un artículo: decile «poné el 1074 sin etiqueta» o «pasá estos códigos a RFID»; te muestra cuáles cambian y lo confirmás con «Enviar». Buscar: «mostrame los que no llevan etiqueta», «los discontinuados de FGR», «lo que está sin stock». La ficha: «abrime la ficha del 1074». Clodi no discontinúa, no borra ni cambia precios sola.', '📷 Varias fotos (➕ Nuevo → «📷 Varias fotos»): para subir muchas fotos juntas. Se arrastran todas a la ventana (o se eligen) y el sistema mira el nombre de cada archivo para saber de qué artículo es: el nombre tiene que ser el código, o empezar con el código seguido de un espacio, guion, guion bajo o punto (1074.jpg, 1074_frente.jpg, 04-BL 2.png). Antes de subir muestra una tabla con cada foto, el artículo al que va y su estado: «lista», «ese código no existe» (se escribe el código a mano en su casilla), «ya tiene foto» (hay que tildarla para reemplazar la que tiene) o «repetida» (se guarda una sola foto por artículo: queda tildada la primera). «📷 Subir N» sube las tildadas: cada foto se endereza y se achica sola, y el cambio queda en la Bitácora. Hasta 300 fotos por vez. El artículo tiene que existir: primero se crea y después se le sube la foto. Funciona desde el corte del 1-ene (hasta entonces las fotos se cargan en el Dragonfish y la ventana solo muestra a qué artículo iría cada una). Hace falta el permiso de editar artículos.', '🏷 Etiqueta: cada artículo dice qué etiqueta lleva, y hay tres opciones: «Sin etiqueta» (no se etiqueta, por ejemplo lo de acrílico), «Tradicional» (la de siempre, con QR) y «RFID». Sirve para que al imprimir etiquetas el sistema sepa qué hacer con cada artículo: no imprimir, imprimir la común o imprimir la RFID. Todo artículo nace «Tradicional». Se cambia de tres maneras: en la ficha del artículo (parte «Ficha técnica», la casilla Etiqueta: se elige y se guarda sola); tildando varios en la lista y eligiendo en «🏷 Etiqueta…» de la barra de tildados (los pasa a todos juntos); o en «✏️ Completar», en la columna Etiqueta de la planilla (se puede pegar desde Excel escribiendo SIN, TRADICIONAL o RFID). No hace falta esperar al 1-ene: la etiqueta se guarda ya, porque es un dato nuestro que el Dragonfish no tiene. En Artículos, los filtros «🚫 Sin etiqueta» y «📡 Etiqueta RFID» muestran los de cada tipo, y en la lista esos artículos llevan su marca. Cada cambio queda en la Bitácora. En el alta de artículos nuevos la etiqueta se elige recién desde el corte del 1-ene (antes el artículo todavía no existe en el sistema: se marca cuando aparece en la lista). Hace falta el permiso de editar artículos.', '✏️ Completar de a varios: en la lista de artículos (las dos vistas de tabla) cada renglón tiene una casilla; la del título tilda todos los que se ven. Al tildar aparece arriba «N tildados · ✏️ Completar N», que abre la misma planilla con esos artículos y sus datos de hoy, para completar la descripción adicional, el proveedor, los niveles, el origen, el material y la bolsa. El código no se cambia. Cada renglón dice si está «completo» o cuántos datos le faltan; se guardan solo los renglones que se tocan. Hasta el 1-ene los cambios quedan como pendientes para el Dragonfish (modificaciones) y salen en el mismo CSV; un artículo que ya tiene un pendiente sin exportar no admite otro hasta que se exporte o se edite ese. Para encontrar los que faltan completar sirve el filtro «🏷 Sin categoría».', 'Sin categoría: es el filtro «🏷 Sin categoría» de Artículos, para ver qué falta categorizar. Con ese filtro la lista sale del artículo más nuevo al más viejo (por su fecha de alta) y aparece la columna «Alta», así se encuentra rápido lo que se cargó hace poco con el alta rápida y todavía hay que completar. Tildalos y usá «✏️ Completar».', 'Juegos: los filtros «🧩 Juegos» y «🔹 Piezas» muestran los artículos; «🧩 Juegos por confirmar» abre la lista de juegos con los que llegaron de Compras y esperan que se confirmen sus piezas. Desde ahí, «← Artículos» vuelve a la lista. Un juego también se arma al cargar o editar el artículo: en el formulario, la parte «4 🧩 Juego» tiene la llave «Se compra como juego y se vende desglosado»; prendela y cargá el código de cada pieza y cuántas salen de cada juego (➕ pieza agrega otra). Al guardar el artículo queda guardada y confirmada la receta. Si el artículo ya era un juego, aparecen sus piezas. Apagar la llave no borra una receta que ya existía: eso se hace con 🗑 en la lista de juegos.', 'Pedidos de modificación: el artículo que tiene un pedido sin resolver se ve en amarillo en la lista, con una etiqueta que dice qué pidieron (pasando el mouse, el detalle y el local); tocándola se abre la pestaña Pedidos. El filtro «💬 Con pedido» muestra solo esos. Cuando el pedido se marca hecho o se descarta, el amarillo se va.'] },
    { icon: '📋', titulo: 'Las columnas de la lista de artículos', desc: 'La tabla de Artículos muestra el rubro en tres columnas y el stock de los tres puntos de venta en una sola.',
      pasos: ['En el celular la cabecera va achicada para dejarle la pantalla a los artículos. En Artículos queda un solo renglón: el buscador y el botón «Filtros», que abre una hoja desde abajo con el estado (activos, todos, discontinuados), el proveedor, la lista de precios, la forma de ver la lista y todos los filtros (Sin stock, Juegos, Sin categoría…); el numerito amarillo del botón dice cuántos filtros hay prendidos, «Limpiar» los saca todos y «Ver los artículos» cierra la hoja. El ➕ para crear artículos es el botón redondo que flota abajo a la derecha, arriba de Clodi. En Precios, cuando se arma la tabla el formulario se pliega solo: «✏️ Cambiar lo elegido» lo vuelve a mostrar para cambiar el proveedor, la modificación o la regla. La tablita de «Pegar» entra en el ancho del celular; las tablas de Reglas, Bitácora y la planilla de «Varios artículos» se deslizan de costado con el dedo. La ficha y el alta de un artículo se ven en una sola columna. En la computadora todo sigue igual.', 'Desc. adicional: la descripción adicional del artículo, al lado de la descripción. En la vista con foto ocupa hasta dos renglones; en la tabla compacta, uno. Pasando el mouse se lee entera.', 'Nivel 1, Nivel 2 y Nivel 3: el grupo, la categoría y la clasificación del artículo, cada uno en su columna. Se ordena tocando el título y se filtra con su embudito.', 'Stock: una sola columna con tres números, en este orden: A (Alcorta), U (Unicenter) y O (Oficina). Pasando el mouse por arriba se ve el nombre de cada local, cuánto tiene y el total. Tocando el título se ordena por el total de los tres, y el embudito filtra Con stock, Sin stock o Stock negativo según ese total.', 'Para ver todos los artículos de un proveedor, elegilo en la lista «Proveedor: todos» de arriba, al lado del buscador: busca en todo el catálogo. El embudito de la columna Proveedor (y el de cualquier columna) filtra solo sobre lo que la lista ya trajo, que son 300 artículos por vez; por eso con el embudito pueden faltar algunos.', 'En el menú del embudito, la lista muestra hasta 300 valores, pero el buscador de ese menú busca en todos: escribí parte del valor y aparecen los que coinciden, aunque no estuvieran entre los primeros 300.'] },
    { icon: '📊', titulo: 'Tablas tipo Excel', desc: 'Todas las tablas del módulo (la lista de artículos, la ficha, juegos, altas) funcionan igual que en Excel.',
      pasos: [
        'Títulos fijos: al bajar por una tabla larga, la fila de títulos queda siempre arriba.',
        'Renglones alternados: las filas se pintan una sí y una no para leerlas más fácil; la que está bajo el mouse se resalta.',
        'Ordenar: tocar el título de una columna ordena de menor a mayor; otra vez, de mayor a menor; una tercera vez, vuelve al orden original. Las fechas se ordenan como fechas y los importes como números.',
        'Filtrar: el embudito al lado de cada título abre un menú para buscar dentro de esa columna, elegir qué valores mostrar (como los filtros de Excel) o poner un «desde/hasta» en fechas e importes. Arriba de la tabla aparece «Mostrando X de Y» con el botón «Quitar filtros».',
        'Ocultar columnas: en el mismo menú, «Ocultar columna». Para volver a verlas: «Mostrar» en la barrita de arriba de la tabla, o «Columnas» en el menú de cualquier título. Se recuerdan en esa computadora.',
        'Agrandar o achicar columnas: arrastrar el borde derecho del título. Doble clic en ese borde (o «Anchos automáticos» en el menú) vuelve al ancho normal. Los anchos también se recuerdan en esa computadora.',
        'Los filtros y el orden duran mientras la página esté abierta; al recargarla, la tabla vuelve a mostrarse completa.',
      ] },
    { icon: '🔐', titulo: 'Qué puede hacer cada uno (permisos del Hub)', desc: 'Lo que ve y puede hacer cada persona en Productos lo decide JP en el Hub (ícono de persona → Permisos), función por función y según el perfil.',
      pasos: ['Si una función está apagada para tu perfil, no aparece: la pestaña (Juegos, Sin categoría, Altas, Precios, Pedidos), el ➕ o el 📥 de Altas, el ✏️ o el ⛔ Discontinuar de la ficha, el ✏️ de los precios, el ➕ y 🗑 de las equivalencias o el "🚫 No lo trabajamos".', 'El precio de costo (listas COSTO, COMPRA y costo en dólares, margen, historia, reglas de precio y el sugerido) y "Cómo lo factura cada proveedor" solo los ve quien tiene esas funciones: para el resto, la ficha y el buscador muestran solo el precio de venta.', 'Si está en "pide permiso", al tocarla se abre "Pedir autorización": alguien que la tenga habilitada pone SU usuario personal y su clave (y el código del celular si lo tiene), y la operación se graba a su nombre. Las cuentas de los locales y de la oficina no autorizan. Para mirar un apartado alcanza con autorizar una vez hasta recargar.', '"No lo trabajamos" va por local: cada uno decide por SUS locales (los que tiene en el Hub); por otro local hace falta "Pedir o decidir en nombre de otro local" (la oficina lo tiene).', 'Si dice "Tu perfil no tiene habilitado…", pedíselo a administración (Hub → Permisos). La base controla lo mismo: sin el permiso no se graba ni se ve el costo.', '👁 Si arriba dice «Viendo como … · solo lectura», es JP mirando Productos con los permisos de esa persona (desde el Hub): se ve lo mismo que ve ella (por ejemplo, sin costo si no lo tiene), pero no se graba nada. Al tocar un botón avisa si esa persona puede hacerlo o si no lo tiene; si a ella le pide permiso, se abre la misma ventana «Pedir autorización» que le aparece, pero no se autoriza nada. «Salir» vuelve al Hub.'] },
    { icon: '📷', titulo: 'Quién lo hizo (📷 Registra quién)', desc: 'Si JP marcó una función con "📷 Registra quién" en el Hub, al usarla se pide quién la está haciendo (por la cara, o tocando tu nombre en la lista); con usuario personal se anota solo.',
      pasos: ['En Productos pueden pedirlo: cargar, editar, borrar o volver a borrador un alta; exportar las altas al Dragonfish; agregar o borrar una equivalencia de proveedor; marcar que un local no trabaja un producto (o que vuelve a trabajarlo); armar, editar, confirmar o borrar la receta de un juego; editar la ficha de un artículo, darlo de baja o reactivarlo, o resolver un pedido de corrección; y cambiar precios, desde la ficha o en bloque (queda a nombre de quien se anotó, también en 🕘 Cambios).', 'Con una cuenta compartida aparecen en pastillas los nombres de la gente: tocá el tuyo ("Ver todos los locales" si venís de otro).', 'Si cerrás esa ventana, la operación no se hace y lo que escribiste queda ahí.', '📷 En las compus que tienen el fichador por cámara, cuando hace falta la cámara (ver quién lo hace, autorizar o el lector de códigos) el sistema le pide al fichador que la suelte un momento y después le avisa que siga. Mientras tanto no se puede fichar en esa compu, así que conviene terminar y cerrar la ventana.', 'Lo anotado lo ve JP en Hub → Permisos → Registro: quién, cuándo, con qué cuenta y qué hizo. La foto nunca se guarda.'] },
    {
      icon: '🏷', titulo: 'Para qué sirve',
      desc: 'Una sola ficha por artículo con todo lo que el sistema sabe de él.',
      pasos: [
        'Los datos de identidad (descripción, proveedor, categoría, origen, material, precios) vienen del Dragonfish, base de Oficina, y se actualizan todas las mañanas. Hasta el 31-dic se cambian en el Dragonfish; desde el 1-ene-2027 (se apaga el Dragonfish) se cambian acá: ver «🏛 Editar el artículo».',
        'Lo que agrega el sistema se edita acá: cómo lo factura cada proveedor, si se compra como juego y se vende desglosado, y en qué local no se trabaja.',
        'Para entrar se usa el mismo usuario que en el Hub. Código del celular (doble factor): si sos admin o directora y lo activaste en el Hub (panel de sesión, "Código del celular al entrar"), en cada computadora te pide, después de la clave, el código de 6 números de la app de autenticación del celular (Google o Microsoft Authenticator), y después una vez cada 30 días. En el celular registrado con "Entrar con la cara en este equipo" no hace falta ni clave ni código: te pide la cara (o la huella) al abrir. Si cambiás o perdés el celular, avisale a JP para darlo de baja.',
        'La versión del módulo se ve en la pestaña del navegador (por ejemplo «Productos · Claudia Adorno · v54»). Si Productos está instalado como app, se ve en la barra de la ventana, y dice « · PRUEBA» si está en modo prueba.',
      ],
    },
    {
      icon: '🔍', titulo: 'Buscar un artículo',
      desc: 'Pestaña 🔍 Artículos.',
      pasos: [
        'Escribí el SKU, parte de la descripción o el proveedor (varias palabras: tienen que estar todas). Espera a que termines de escribir; Enter busca ya.',
        'El filtro de la derecha muestra solo activos, discontinuados, juegos, piezas, los que tienen equivalencia o los que no tienen categoría.',
        'Tocá la fila para abrir la ficha. El stock va en una columna por local: Stock Alcorta, Stock Unicenter y Stock Oficina. Cada una se ordena por cantidad tocando el título, y con su embudito se filtra por estado: Con stock (1 o más), Sin stock o Stock negativo (por ejemplo, «Stock Alcorta = Con stock» deja lo que hay en Alcorta). Si no querés ver un local, en su embudito tocá «Ocultar columna» (la compu se acuerda; «Mostrar» en la barrita de arriba de la tabla la vuelve a poner).',
        'Desde otro lado se puede abrir directo una ficha con la dirección …/productos-adorno/?sku=CODIGO.',
      ],
    },
    {
      icon: '📦', titulo: 'La ficha',
      desc: 'Todo junto en una ventana: a la izquierda, en azul, la foto, el código, el precio y los botones; a la derecha, en tarjetas, el stock, los precios, la ficha técnica, juegos, proveedores y movimientos.',
      pasos: [
        'Panel azul (izquierda): foto, proveedor, código y descripción; si está activo o discontinuado (y si es un juego o una pieza de un juego); el precio de venta de los tres locales y, si ves el costo, el margen sobre costo con su barrita y el sugerido por regla. Abajo, los botones: ✏️ Editar (o ✏️ Corregir, mientras se carga en el Dragonfish), 💲 Precio, 📷 Foto y ⛔ Dar de baja; cada uno aparece solo si tu perfil lo tiene. En la compu el panel queda quieto y se desplazan las tarjetas; en el celular va arriba de todo. ✕ (o Escape) cierra la ficha.',
        '📦 Dónde hay: una tarjeta por local con el stock en grande, y arriba el total. Verde = está bien; rojo = por debajo del mínimo de reposición cargado en el Dragonfish (dice cuántos faltan); gris = sin stock, o el local no lo trabaja.',
        '🚫 No lo trabajamos (en la tarjeta del local): el local deja de recibir sugerencias de traslado de ese artículo (lo mismo que en Stock → 🔄). ↩ lo vuelve atrás. Lo puede marcar el admin o la encargada de ese local.',
        '💲 De la compra a la venta (si ves el costo): la escalera lista COMPRA del proveedor → descuento pactado → lista COSTO → cuántas veces el costo → venta. Abajo, el costo en dólares (si es importado), el sugerido por regla y la historia de listas. El margen se calcula sobre la venta sin IVA. Quien no ve el costo ve solo la venta.',
        '📋 Ficha técnica: rubro (grupo › categoría › clasificación), origen, material, unidad, bolsa (🛍 lleva bolsa o no; si tiene una temporada del Dragonfish, también), descuento del proveedor, alta y última modificación.',
        '🚚 Movimientos: una línea de tiempo con los remitos en los que entró, los cambios de lista del proveedor (si ves el costo) y, arriba en naranja, los pedidos a proveedores todavía sin entregar.',
      ],
    },
    {
      icon: '🧩', titulo: 'Juegos que se desglosan',
      desc: 'El proveedor lo factura como un juego bajo un solo SKU y lo vendemos por separado (ej. SREDO → SREDO + SREDOCH).',
      pasos: [
        'La receta dice qué OTRAS piezas salen de cada juego (el juego sigue entrando con su SKU). Se edita desde la ficha (✏️ Editar receta / ➕ Se vende desglosado) o en la pestaña 🧩 Juegos.',
        'Las recetas en amarillo se dedujeron de los desgloses que los locales ya hacían en el Dragonfish: revisalas y tocá ✔ Confirmar. Solo las confirmadas se suman al TXT que genera Compras.',
        '📋 Desgloses por remito: para los TXT de FGR a los locales, qué piezas le toca sumar a cada local y si ya lo cargó en su Dragonfish (⏳ sin cargar · ⚠ difiere · ✅ cargado).',
      ],
    },
    {
      icon: '📊', titulo: 'Tablas de Stock (toallas, ropa de cama, pantallas…)',
      desc: 'Las tablas que las vendedoras miran en Stock → Listas (Toallas, Ropa de cama, Alf. baño, Alfombras, Pantallas) se arman desde Productos: a cada artículo se le dice en qué tabla y en qué fila va. Una fila es un modelo con todos sus colores (ej. «Premium Roma · King»). Lo hace quien tiene el permiso «Armar las tablas de Stock» (Oficina).',
      pasos: [
        'En la ficha, la tarjeta 📊 Tabla de Stock dice en qué tabla y fila está. «➕ Agregar a una tabla» lo pone en una; el lápiz cambia la fila y la ✕ lo saca (la fila queda para los demás colores).',
        'En el alta (➕ Artículo nuevo) está la parte 📊 Tabla de Stock: elegís la tabla y la fila. Si el modelo es nuevo, «➕ fila nueva» y cargás su nombre y sus columnas (medidas, material, hilos, gramaje…; en Pantallas también el número de exhibición). Con «Guardar y cargar otro» el siguiente color queda en la misma fila.',
        'En Artículos, el filtro 📊 Sin tabla muestra lo que tiene stock, es del mismo rubro que algo que ya está en una tabla y todavía no tiene fila. Trae tildados los que tienen una fila sugerida (donde está la mayoría de lo mismo del mismo proveedor): revisá la fila y tocá «Poner los tildados en su fila», o ✔ de a uno.',
        'Lo que ya estaba en las tablas al 15-dic quedó asignado según la descripción; desde ahora la tabla no depende de cómo esté escrita la descripción.',
        'Cada local acomoda su propia tabla en Stock (orden, número de exhibición y qué filas muestra); eso lo hace la encargada y no cambia la tabla de los otros locales.',
      ],
    },
    {
      icon: '🔗', titulo: 'Cómo lo factura cada proveedor',
      desc: 'Las mismas equivalencias de Compras, vistas desde el artículo.',
      pasos: [
        '➕ Agregar: elegí el proveedor, poné su código (o su descripción, si factura sin código) y cuántas unidades nuestras trae 1 del proveedor (PX2 → 2). Desde ahí las facturas y remitos de ese proveedor entran con nuestro SKU.',
        '🗑 borra la equivalencia. Las que son parte de un set fraccionado se editan desde Compras → 🔗 Equivalencias.',
      ],
    },
    {
      icon: '🏷', titulo: 'Sin categoría',
      desc: 'Artículos activos a los que les falta grupo o categoría en el Dragonfish.',
      pasos: [
        'Se venden igual, pero en el reporte de ventas caen en "SIN GRUPO". La lista los agrupa por proveedor.',
        'Para completar uno: abrí su ficha y tocá ✏️ Corregir (en el panel azul) o el ✏️ de «📋 Ficha técnica». Se arma un renglón de modificación en ➕ Altas con los datos que ya tiene; completás categoría, origen y material y listo.',
      ],
    },
    {
      icon: '➕', titulo: 'Altas y correcciones para el Dragonfish',
      desc: 'En Artículos → ➕ Nuevo. Reemplaza el CSV armado a mano: acá los datos obligatorios no se pueden saltear.',
      pasos: [
        '➕ Nuevo artículo: código (hasta 15), descripción, proveedor, y la tipificación: Nivel 1 (ambiente), Nivel 2 (qué es), Nivel 3 (variante, opcional), origen y material. Los desplegables salen del catálogo vivo; un valor que no existe no se acepta salvo que marques "Permitir valores nuevos" (y solo si va a tener 5 artículos o más).',
        'Si el código ya existe en el Dragonfish el renglón sale como modificación (el importador actualiza el artículo); si no, como alta. "Traer sus datos" precarga lo que ya tiene.',
        '💾 Guardar y cargar otro deja proveedor, categoría, origen y material puestos para el siguiente de la misma tanda.',
        'El formulario va en partes, cada una en su panel celeste y con su número: 1 Identidad, 2 Tipificación y, si va con precios, 3 Precios. Los obligatorios tienen un * rojo. Las opciones de sí o no son llaves: azul = prendida.',
        '🛍 Lleva bolsa: la llave viene prendida, en azul (es la Temporada BOLSA del Dragonfish). Apagala si el artículo se entrega sin bolsa: así a su precio por regla no se le suma la bolsa (ver «Reglas de precio»).',
        '📥 Descargar CSV: baja el archivo con el formato exacto del importador (separado por ; y con la codificación que lee el Dragonfish) y marca los renglones como exportados (lote). Importarlo en el Dragonfish de Oficina (ADMIN), no en una réplica.',
        'Lotes ya exportados: ✅ cuando el sync de la mañana ya muestra esos datos en el catálogo, ⏳ mientras no. ↩ vuelve un renglón a borrador si el CSV no se llegó a importar; 📥 lote #N vuelve a bajar el archivo.',
        'La imagen se escribe con la ruta unificada C:\FOTOS_PRODUCTOS\CODIGO.JPG; la foto tiene que estar en esa carpeta (OneDrive FOTOS_PRODUCTOS).',
        '🧪 Un código que empieza con ZZPRUEBA no va al CSV: se graba directo en el artículo, con sus precios, como va a ser desde el 1-ene (ver «🏛 Editar el artículo»).',
      ],
    },
    {
      icon: '📝', titulo: 'Pedidos de corrección de los locales',
      desc: 'Pestaña 📝 Pedidos (solo Oficina). Los artículos y los precios los cambia solo Oficina; los locales piden la corrección desde Stock, con 📝 en la tarjeta del artículo.',
      pasos: [
        'Cada pedido dice cuándo, de qué local, quién, el artículo, qué hay que corregir (descripción, precio, proveedor, categoría, material, origen, foto, código de barras u otra cosa) y cómo tendría que ser. El número en la pestaña son los pendientes; a Oficina le llega además un aviso al celular o a la compu.',
        'Tocá el artículo para abrir su ficha. Corregilo donde corresponda (hasta el 31-dic en el Dragonfish o con ➕ Altas; desde el 1-ene en la misma ficha) y tocá ✅ Hecho; si no hay que cambiar nada, Descartar. En los dos casos podés escribir una respuesta.',
        'A quien lo pidió le llega el aviso con la respuesta (si lo pidió la cuenta compartida del local, a las compus del local y a la encargada), y lo ve en Stock → ⋮ → 📝 Pedidos de corrección.',
        'En la ficha de un artículo aparecen también sus pedidos pendientes, con los mismos botones.',
        'Pendientes / Resueltos: los resueltos muestran qué se contestó, quién y cuándo.',
      ],
    },
    {
      icon: '🏛', titulo: 'Editar el artículo (desde el 1-ene-2027)',
      desc: 'Cuando se apaga el Dragonfish, Productos pasa a ser el dueño de los artículos y los precios: se cargan y se corrigen acá, y lo ven enseguida Stock, el POS y Compras en los tres locales. Lo hace solo Oficina.',
      pasos: [
        'En la ficha, ✏️ Editar (en el panel azul) o el ✏️ de «📋 Ficha técnica»: el mismo formulario de altas (descripción, proveedor, Nivel 1/2/3, origen, material…); 💾 Guardar lo graba directo. El precio de venta es uno solo para los tres locales.',
        '➕ Artículo nuevo (Artículos → ➕ Nuevo → Un artículo): el mismo formulario, con «💲 Precios» al final: la venta (una sola para los tres locales), y el costo y la compra si los ves. 💾 Guardar crea el artículo en los tres locales con stock 0 y con esos precios, todo junto: si un precio está mal escrito no se graba nada. Si dejás la venta vacía, pregunta si lo creás igual y se la ponés después desde la ficha. Los precios aparecen solo para un código nuevo: el de uno que ya existe se cambia con 💲 ✏️ de la ficha o en la pestaña 💲 Precios. Para poner precios hace falta además el permiso de cambiar precios. Si ves el costo, también está «Costo en dólares» (solo lo importado) y, abajo, el precio sugerido según las reglas de precio: elegís a qué redondear para arriba y «usar» lo pone en la venta.',
        '⛔ Discontinuar (en el panel azul de la ficha): el artículo queda discontinuado en los tres locales. Discontinuado quiere decir que no vuelve a entrar ni se pide más; lo que quede en los locales se sigue vendiendo. No se borra nada, y ↩ Reactivar lo vuelve a activar. Hasta el 1-ene un artículo se discontinúa en el Dragonfish; el botón aparece desde el corte (antes, solo en los códigos de prueba).', '🚫 No comercializable: es un estado más fuerte que discontinuado y lo pone solo el sistema (desde el 1-ene). Un artículo discontinuado que lleva 6 meses sin stock en ningún local, contados desde el día en que quedó en cero, pasa a no comercializable: los locales ya no lo pueden facturar ni tomar en cambio o devolución. Ese día les llega un aviso a las encargadas y a la oficina. Si vuelve a entrar stock por cualquier movimiento (una compra, un ajuste, una transferencia), el sistema le saca solo el discontinuado y el no comercializable, y vuelve a avisar. Se ve en la ficha y en la lista con la etiqueta «🚫 no comercializable», y cuando hay alguno aparece el filtro «🚫 No comercializables». Queda anotado en 🕘 Cambios como hecho por «Sistema».',
        '📷 Foto: en el panel azul de la ficha, «📷 Subir foto» (o «📷 Cambiar foto»). Elegís una foto de la compu, o con el celular la sacás en el momento. Se achica sola y la ven enseguida Stock y Productos; la anterior queda en 🕘 Cambios. La sube solo Oficina: desde los locales se pide con 📝 (tipo «Foto»). Hasta el 31-dic las fotos se siguen cargando como siempre (carpeta FOTOS_PRODUCTOS y el Dragonfish): acá solo se prueba con los códigos ZZPRUEBA.',
        '💲 Precio (en el panel azul) o el ✏️ de «💲 De la compra a la venta»: la venta (una sola para los tres locales), y el costo, la compra y el costo en dólares si los ves. Si la venta cambia más de 50 %, pregunta antes de grabar. En la ficha se ve además el sugerido por regla, con la cuenta y la diferencia contra el precio de hoy; «usar el sugerido» lo pone en la venta.',
        '🕘 Cambios (abajo de todo en la ficha): cada cambio con el antes, el después, quién y cuándo. El costo y la compra solo los ve quien tiene permiso de ver el costo.',
        'Hasta el 31-dic los artículos se siguen cargando en el Dragonfish: lo único que se graba directo son los códigos de prueba que empiezan con ZZPRUEBA (salen con la marca 🧪 prueba).',
      ],
    },
    {
      icon: '💲', titulo: 'Precios en bloque (modificaciones de precio)',
      desc: 'Pestaña 💲 Precios (solo Oficina): modificaciones de precio por proveedor (subas o bajas), pegar precios desde Excel, las reglas y la bitácora. El precio de venta es uno solo para los tres locales; el POS toma el nuevo solo. Lo que la encargada cambia a mano en una factura del POS es solo para esa venta: no toca el precio del artículo. Las explicaciones aparecen pasando el mouse por arriba de los títulos subrayados con puntitos (en el celular, tocándolos).',
      pasos: [
        '% Modificación va en un solo renglón de píldoras, (pasando el mouse por arriba de cada una se lee qué hace; el título de Proveedor y el de Modif. se ven mientras están vacías): Proveedor · Modif. (con el signo % es un porcentaje: 10% = suben 10 %, -5% = bajan 5 %; el número solo es un importe fijo en pesos que se le suma a cada precio: 1000 = suben $ 1.000, -500 = bajan $ 500) · a qué listas se aplica · Regla · Redondeo con su flechita · discont. (la llave para sumar los discontinuados) · «Armar la tabla». En una pantalla angosta se reparte en dos o tres renglones. Las listas se prenden libres: «Compra → costo» (el % va a la compra y el costo se calcula), «Venta» (la venta cambia el mismo %), las dos, o ninguna (la venta se recalcula por la regla con el costo de hoy). Por ejemplo, para cambiar solo el precio de venta, prendé solo «Venta».',
        'La lista de proveedores va en orden alfabético, con Familia Garcia Regueira siempre primero (también en la ventana de 📐 Reglas).',
        'Sin %: si el proveedor pasó los importes nuevos (y no un %), dejá vacía la píldora «Modif.» y tocá «Armar la tabla». Sale la tabla con todos los artículos y los precios nuevos en blanco, y arriba dice cuántos quedan «para cargar a mano». Con «Compra → costo» tildado, cargá en «Cpra. nuevo» lo que pasó el proveedor: el costo se calcula solo (compra menos el descuento) y la venta sale de la regla con ese costo nuevo. La venta de los que todavía no tienen la compra cargada queda en blanco («falta cargar la compra nueva»). Con «Venta» tildado, se carga a mano también la venta. Los que quedan en blanco no se tocan: no se graban ni cambian en el Excel. En la bitácora queda «Sin %, cargado a mano»; una modificación por importe fijo queda como «+ $ 1.000 a compra…».',
        'El costo nunca lleva un % propio: es siempre la compra (precio contado) menos el descuento del proveedor que tiene la ficha. Con «Compra → costo», el % va a la compra y el costo nuevo se calcula solo (columna Dto. = ese descuento). Si hoy el costo de un artículo no da esa cuenta (datos viejos del Dragonfish), su costo de hoy sale con ⚠ y el nuevo sale bien calculado.',
        'Regla y Redondeo (el precio de venta): la Regla arranca siempre en «La de cada artículo»: a cada uno se le aplica la suya (la más específica que le corresponde: proveedor, Nivel 3, 2, 1, o la general Costo × 3). Así, en un listado de Espalma las toallas salen con Espalma y el resto con Costo × 3. Después en la lista van las reglas por su código corto, ordenadas por uso (Costo × 3, Espalma, Bijou, Importados): si elegís una, vale para todos los artículos de la tabla. Al final, «Sin regla» (la venta no se toca). Se usa si «Venta» no está prendido; con «Venta» prendido queda apagada. Cada proveedor se acuerda de lo último que se usó: al elegirlo, la regla, el redondeo y su dirección se ponen solos como en su última modificación (grabada o bajada a Excel), y abajo dice de qué fecha. La venta nueva sale de la regla calculada con el costo nuevo (por ejemplo costo × 3, con IVA incluido). Redondeo: a $ 100, $ 500, $ 1.000, $ 5.000 o $ 10.000 (si queda en «Redondeo», sin elegir, se usa el de cada regla), y al lado la flechita: para arriba (de entrada) o, tocándola, para abajo (la flecha apunta para abajo y se pone naranja). «Armar la tabla» trae todos los artículos del proveedor. Si cambiás el %, la regla, el redondeo o a qué se aplica, la tabla se recalcula sola, salvo lo que corregiste a mano.',
        'La tabla, en el orden de la cuenta: una casilla por artículo (destildado = no se le aplica: no se graba ni va al Excel; la del título tilda o destilda todos los que se ven), la foto (la misma de la ficha, entera aunque sea apaisada o vertical: tocándola se abre la ficha; con su embudito se filtra Con foto / Sin foto, o se oculta la columna), código, descripción (arranca oculta en cada tabla nueva: se muestra con «Mostrar» en la barrita de arriba de la tabla, o pasando el mouse por el código se lee), Bolsa; compra (Cpra. hoy / nuevo / %), costo (Dto. / Cto. hoy / nuevo / %) y venta (V. hoy / nuevo / %); al final, la regla y el estado. Las columnas «%» son la diferencia contra el precio de hoy, en letra chica: en rojo si sube, en verde si baja (0 % sin color); si cambia más de 50 %, va en negrita con fondo amarillo. La diferencia del costo solo se ve: sale de la compra. Todo precio nuevo se corrige a mano, y la diferencia (con el redondeo incluido) también: poné otro % y ese artículo se recalcula. Si cambiás la compra de un artículo, se recalculan su costo y su venta; si cambiás el costo, su venta. Vacío = ese precio no se toca.',
        '🔎 Buscar y filtrar en la tabla (cuando el proveedor cambió solo algunos artículos): arriba de la tabla hay un buscador y una lista para Nivel 1, Nivel 2, Nivel 3, Origen y Material. El buscador mira el código, la descripción y la descripción adicional, sin importar los acentos; con varias palabras, tienen que estar todas. También se pega ahí la lista de códigos que pasó el proveedor, copiada de una columna de Excel o separada por comas: la tabla muestra solo esos y avisa «No están en la tabla» con los que no encontró. Cada lista muestra cuántos artículos quedan, y todo se combina (por ejemplo COCINA + VIDRIO + Con stock). «✕ Limpiar» saca el buscador y los filtros.',
        '☑ Cambiarle el precio solo a 10 o 15 artículos: buscalos o pegá sus códigos, tocá «Destildar los que no se ven» (deja afuera todo lo demás) y cargá los precios. Si los buscás de a uno: destildá todos con la casilla del título, buscá cada artículo y escribile el precio nuevo (o el %): se tilda solo. «☑ Tildados» muestra juntos los que elegiste, para revisarlos antes de grabar. Si te arrepentís de uno, destildalo: borrar el precio no lo destilda. Al cargar la compra completa de un juego (🧩) se tildan todas sus piezas.',
        '📦 Con stock / 📭 Sin stock: las tres píldoras de arriba de la tabla (Todos, Con stock, Sin stock, cada una con cuántos son) muestran solo esos artículos. La columna «Stock» tiene la suma de los tres locales, en verde si hay y en rojo si está en 0; pasando el mouse por el número se ve cuánto hay en cada local. Con stock = hay en algún local; sin stock = en cero o negativo en los tres. Ojo: el buscador y los filtros solo esconden. Los artículos tildados que no se ven se graban igual y van al Excel; el resumen de arriba avisa cuántos son, y al grabar o bajar el Excel vuelve a avisar. Para cambiarle el precio solo a lo que tiene stock: elegí «Con stock» y tocá «Destildar los que no se ven».',
        '🛍 Bolsa, la columna chica al lado del código: la llave prendida (azul) = el artículo lleva bolsa, y a su venta por regla se le suma el importe de la bolsa. Prendela o apagala ahí mismo: queda grabado en la ficha del artículo, para la próxima (y en 🕘 Cambios de la ficha, con quién lo hizo), y la venta de esa fila se recalcula con o sin la bolsa. Con su embudito se filtran los que llevan bolsa o los que no. Los artículos sin ficha la tienen apagada y gris.',
        '🧩 Juegos (artículos con desglose): la compra de un juego se maneja por el juego completo y se reparte entre sus piezas por un porcentaje. En la tabla de % Modificación, el juego lleva al lado del código una marca «🧩 40 %» y cada pieza «🔹 35 %»: es la parte de la compra del juego completo que le toca. Tocando la marca se abre el reparto: la compra del juego completo de hoy, una casilla para cargar la compra nueva del juego (vacía = la de hoy con la modificación de arriba) y el % de cada pieza; la pieza principal (el código del juego) se lleva lo que sobra hasta 100 %. Mientras no haya un reparto guardado, los % salen de los precios de hoy. «💾 Guardar y aplicar» guarda los % en el juego (quedan para la próxima y se anotan en 🕘 Cambios) y recalcula la compra, el costo y la venta de cada pieza. El reparto se aplica siempre, también con una modificación en %. Si una pieza no está en la tabla (otro proveedor o discontinuada), la ventana lo avisa y el reparto no se aplica hasta que esté. Si después se cambia la receta del juego, hay que volver a cargar los %.',
        'Estado, la última columna, dice qué va a pasar con cada artículo: «cambia» (se graba), «sin cambio», «para cargar» (armada sin %, todavía no le cargaste el precio nuevo), «no se aplica» (destildado), 🔒 Dragonfish (hasta el 1-ene, solo va al Excel) o un error en rojo (código que no existe, precio que no se entiende); en lo pegado, «repetido, vale el último». Después de grabar dice ✅ grabado, o ⏳ con la hora en que rige la venta. Con su embudito se filtra, por ejemplo, para ver solo lo que cambia o solo los errores.',
        'Pasando el mouse por arriba del precio de venta nuevo se ve la cuenta de la regla («Costo × 3: costo $ 3.159 × 3 = $ 9.477 → para arriba a $ 1.000: $ 10.000»), y por arriba del costo nuevo, la de la compra menos el descuento. La columna «Regla» empieza oculta (se muestra desde el embudito de cualquier título → Columnas, o «Mostrar» en la barrita de arriba de la tabla, y la compu se acuerda): tiene la regla de cada artículo en una lista (por su código, ordenadas por uso), marcada «(la suya)» la que le corresponde, y abajo la cuenta. Cambiándola ahí se recalcula la venta de ese artículo y queda marcada «cambiada».',
        '📋 Pegar: una tablita con las columnas fijas Código, Compra, Costo y Venta (quien no ve el costo, solo Código y Venta). Se escribe un artículo por renglón, o se copian esas columnas de Excel, en ese orden, y se pegan con Ctrl+V en la primera casilla; si la primera fila pegada son los títulos, se saltea sola. Se pueden dejar columnas vacías: se cambia solo lo que se carga. Entiende $ 12.500, 12500 y 1.234,50. Si cargás la compra y no el costo, el costo se calcula (compra menos el descuento del proveedor). «Ver cómo queda» arma la tabla solo con esos artículos: los códigos que no existen o los precios que no se entienden salen en rojo; si un código está repetido, vale el último. «Vaciar» limpia la tablita. Sirve para darle precio a los artículos nuevos que todavía no tienen ninguno.',
        'El resumen va en el mismo bloque del formulario, en el renglón del título (a la derecha de las pestañas % Modificación · 📋 Pegar · 📐 Reglas · 🕘 Bitácora), y en la compu ese bloque queda fijo arriba al bajar por la tabla: cuántos se van a grabar, cuántos destildados, cuántos tienen error y cuántos cambian más de 50 % (en rojo, para revisarlos). «Rige desde»: el día y la hora desde la que vale el precio de venta nuevo (vacío = ya). Costo y compra se graban en el momento; la venta cambia sola a esa hora, así los locales tienen tiempo de cambiar las etiquetas.',
        '✅ Grabar pide confirmación y anota quién lo hizo. A las empleadas de Alcorta y Unicenter les llega una notificación al grabarlo («Precios nuevos desde el lun 1/12 a las 9:00») y otra cuando empieza a regir; tocándola ven en Stock la lista de los artículos con el precio de hoy, el nuevo y el stock de su local. Cada artículo queda ✅ grabado (o ⏳ con la hora en que rige la venta) y el cambio aparece en 🕘 Cambios de su ficha.',
        '📥 Excel baja un archivo con el formato del importador de precios del Dragonfish: una fila por artículo con CODIGO, L. Precio (PRECIO), PRECIO, L. Precio (COSTO), COSTO, L. Precio (COMPRA), COMPRA y VIGENCIA. Van solo los artículos tildados que cambian algún precio; el precio que no cambia sale con el valor de hoy, así la fila queda completa. La vigencia es el día de «Rige desde» (o el de hoy si está vacío). Se abre en Excel, se copia y se pega en el importador del Dragonfish. También se puede retocar y volver a pegar en 📋 Pegar.',
        '🔒 Hasta el 1-ene los precios se siguen cambiando en el Dragonfish: la tabla se arma igual (sirve para calcular la modificación y bajarla a Excel), pero esos artículos salen con 🔒 Dragonfish y no se graban. Solo se graban los códigos de prueba ZZPRUEBA (y su aviso le llega solo a quien lo cargó, no a los locales).',
      ],
    },
    {
      icon: '🕘', titulo: 'Bitácora de modificaciones de precio',
      desc: 'En 💲 Precios → 🕘 Bitácora quedan todas las modificaciones de precio (subas y bajas), la más nueva arriba: cuándo se cargó, quién, el proveedor, qué se hizo, cuántos artículos, desde cuándo rige la venta y en qué está.',
      pasos: [
        'Estados: ⏳ programado (la venta todavía no rige), ✅ vigente, ✖ cancelado y 📥 para el Dragonfish (hasta el 1-ene, cada vez que se baja a Excel una tabla con artículos para el Dragonfish queda anotada así; no se graba ni se avisa a los locales). 🧪 prueba = solo códigos ZZPRUEBA.',
        'El ojo muestra los artículos de esa modificación con el precio de antes, el nuevo y la diferencia de cada lista (columna «%»: en rojo si subió, en verde si bajó), y los que no se pudieron grabar.',
        '📥 (al lado del ojo) baja esa modificación a Excel: arriba quién la cargó, el proveedor, qué se hizo y desde cuándo rige; abajo cada artículo con las mismas columnas que la tabla de Precios: Código, Descripción, Stock y Bolsa (los de hoy), Cpra. antes / nuevo / %, Dto. (el descuento del proveedor: cuánto menos que la compra es el costo), Cto. antes / nuevo / %, V. antes / nuevo / % y Estado. Las cuentas van como nota de Excel (el triangulito rojo de la esquina; se leen pasando el mouse): en Cto. nuevo, «Compra $ 28.834 − 5 % de descuento del proveedor = costo $ 27.392,30»; en V. nuevo, la cuenta de la regla: «Regla Costo × 3: costo $ 27.392,30 × 3 + bolsa $ 500 = $ 82.676,90 → redondeado para arriba a $ 1.000 = venta $ 83.000». Desde el 15-dic-2026, al grabar o bajar a Excel queda guardada con cada artículo la regla, el multiplicador, la bolsa, el redondeo y si la venta se cambió a mano, y la nota sale de eso (si se cambió a mano, lo dice). En las modificaciones anteriores eso no se guardaba: la cuenta se rearma con la regla que le toca hoy, si lleva bolsa hoy y el importe de la bolsa de ese día. Si no da la venta que quedó grabada (porque se cambió a mano, o la regla era otra ese día), la nota lo dice; y si no hay regla para rearmarla, muestra solo costo × cuánto se multiplicó. Quien no ve el costo, solo tiene la venta. Con filtros en los títulos. El código va como texto, así no pierde los ceros de adelante.',
        '✖ Cancelar (solo los programados): la venta no cambia. Costo y compra ya quedaron grabados al cargarlo y eso no se vuelve atrás. Si a los locales ya les había llegado el aviso, les llega otro diciendo que se canceló.',
      ],
    },
    {
      icon: '📐', titulo: 'Reglas de precio',
      desc: 'En 💲 Precios → 📐 Reglas está la tabla de reglas: cómo se calcula el precio de venta sugerido. Las ve quien ve el costo; las cambia Oficina (permiso de cambiar precios). Una regla no cambia ningún precio sola: solo sugiere, o se aplica eligiéndola en la píldora «Regla» de «% Modificación».',
      pasos: [
        'Cada regla tiene un código corto (Costo × 3, Espalma, Bijou, Importados), que es lo que se ve en las listas, en la tabla de precios y en las cuentas, y abajo una descripción larga. La tabla de reglas está ordenada por uso: la columna «Uso» dice a cuántos artículos activos les corresponde cada una, pero en «Armar la tabla» cada artículo toma la suya, salvo que se elija una para todos. La explicación de cómo se calcula el sugerido está como nota: pasá el mouse (o tocá) el título «📐 Reglas de precio».',
        'La base es el costo: la compra menos los descuentos por pago contado. La regla general es costo × 3, que ya incluye el IVA, redondeado para arriba a $ 1.000.',
        'Casos especiales: Espalma, sets de toalla y toallón × 3,33 (están en promo 50 % en la segunda: Espalma dio un 10 % más de descuento y en vez de bajar el precio se subió el margen); Bijou Claudia Adorno × 2. Si a un artículo le corresponden varias reglas, vale la más específica: proveedor, después Nivel 3, Nivel 2 y Nivel 1; la general, para todo lo demás.',
        'Importados: la base es el costo en dólares (lista COSTO_USD) por un multiplicador según el tramo (menos de US$ 500: × 2,25; desde US$ 500: × 2; desde US$ 1.000: × 1,75) y por el dólar oficial BNA del día. El resultado ya es precio final con IVA.',
        '💵 El dólar oficial BNA lo trae solo el sistema de lunes a viernes (10:20, 13:20 y 16:20); arriba de la tabla se ve el último y su fecha. Si no llegó o hay que corregirlo, el ✏️ al lado lo carga a mano para ese día.',
        '🛍 Bolsa: para compensar el gasto en bolsas, a los artículos que llevan bolsa (casilla «🛍 Lleva bolsa» de la ficha, que es la Temporada BOLSA del Dragonfish: hoy casi todos) se les suma un importe al precio de venta que calcula la regla, antes de redondear. Por ejemplo, con la bolsa en $ 500: costo $ 3.000 × 3 + bolsa $ 500 = $ 9.500 → para arriba a $ 1.000: $ 10.000 (sin bolsa daría $ 9.000). Es un solo importe para todos; arranca en $ 0 (sin recargo) y lo cambia Oficina con el ✏️ al lado de «🛍 Bolsa», arriba de la tabla (queda anotado quién y cuándo; pasando el mouse se ve el último cambio). No cambia ningún precio solo: se aplica al armar la tabla en % Modificación con una regla. Si un artículo lleva bolsa o no, también se cambia desde la columna «Bolsa» de esa tabla: queda grabado en su ficha.',
        '➕ Nueva regla o ✏️ cambiar: código (corto, hasta 20 letras, no se puede repetir) y descripción; para qué (proveedor, Nivel 1, 2 y 3; vacío = todos); base (costo, o costo en dólares × dólar BNA); multiplicador (o varios tramos con ➕ tramo); a qué redondear para arriba; y notas. Apagar la llave «activa» la deja guardada pero sin usar. No puede haber dos reglas activas para lo mismo. 🗑 la borra.',
        'El sugerido aparece en el alta de un artículo nuevo (con el costo cargado), en la ficha («Sugerido por regla») y en la tabla de % Modificación cuando la venta sale de una regla. Si lleva bolsa, la cuenta lo dice («+ bolsa $ 500»).',
      ],
    },
  ];
}

function abrirManual() {
  if (document.getElementById('manual-overlay')) return;
  const items = _manualSecciones();
  const ov = document.createElement('div');
  ov.id = 'manual-overlay';
  ov.innerHTML = `
    <div class="m-box">
      <div class="m-head">
        <span style="font-size:22px;">📖</span>
        <div style="flex:1;">
          <div style="font-weight:700;font-size:16px;">Manual · Productos</div>
          <div style="font-size:12px;opacity:.85;">Guía rápida de cada herramienta del módulo</div>
        </div>
        <button class="m-close" onclick="cerrarManual()">✕</button>
      </div>
      ${items.map((s, i) => `
        <div class="m-sec">
          <div class="m-tit">${s.icon} ${i + 1}. ${_mEsc(s.titulo)}</div>
          <div class="m-desc">${_mEsc(s.desc)}</div>
          <ul class="m-pasos">${s.pasos.map(p => `<li>${_mEsc(p)}</li>`).join('')}</ul>
        </div>`).join('')}
      <div class="m-foot">💡 Este manual se actualiza junto con el sistema. ¿Falta algo o no funciona? Avisale a JP.</div>
    </div>`;
  document.body.appendChild(ov);
  _manualLupa(ov);
  document.body.style.overflow = 'hidden';
}

function cerrarManual() {
  const ov = document.getElementById('manual-overlay');
  if (ov) ov.remove();
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrarManual(); });

(function _manualInit() {
  const css = document.createElement('style');
  css.textContent = `
    #manual-overlay{position:fixed;inset:0;background:rgba(15,23,42,.55);z-index:9999;display:flex;align-items:flex-start;justify-content:center;padding:20px 12px;overflow-y:auto;-webkit-overflow-scrolling:touch;}
    #manual-overlay .m-box{background:#f8fafc;border-radius:14px;max-width:760px;width:100%;padding-bottom:6px;box-shadow:0 20px 60px rgba(0,0,0,.3);}
    #manual-overlay .m-head{position:sticky;top:0;background:#0f766e;color:#fff;padding:14px 18px;border-radius:14px 14px 0 0;display:flex;align-items:center;gap:10px;z-index:1;}
    #manual-overlay .m-close{background:rgba(255,255,255,.18);border:none;color:#fff;font-size:16px;border-radius:8px;padding:6px 11px;cursor:pointer;}
    #manual-overlay .m-sec{background:#fff;border:1px solid #e2e8f0;border-left:4px solid #0f766e;border-radius:10px;margin:14px 14px 0;padding:14px 18px;}
    #manual-overlay .m-tit{font-weight:700;font-size:15px;margin-bottom:4px;color:#115e59;}
    #manual-overlay .m-desc{font-size:13px;color:#475569;margin-bottom:8px;}
    #manual-overlay .m-pasos{margin:0 0 2px 18px;padding:0;font-size:13px;line-height:1.65;color:#334155;}
    #manual-overlay .m-pasos li{margin-bottom:4px;}
    #manual-overlay .m-foot{margin:16px 14px 12px;background:#fef3c7;border-left:4px solid #d97706;border-radius:8px;padding:11px 14px;font-size:12.5px;color:#92400e;}`;
  document.head.appendChild(css);

  const nav = document.querySelector('nav.tabs');
  if (nav) {
    const b = document.createElement('button');
    b.title = 'Manual';
    b.innerHTML = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg><span class="lb">Manual</span>';
    b.onclick = () => abrirManual();
    nav.appendChild(b);
  }
})();

// ── 🔍 Lupa del manual (29-sep, pedido Contreras): busca por palabra, sin tildes ni mayúsculas.
//    Deja solo las secciones que la contienen, dentro de ellas los pasos que la contienen,
//    y resalta la palabra. Mismo bloque en todos los módulos (el de RRHH usa _mLupaFiltrar).
function _mLupaNorm(s){ return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
function _mLupaMarcar(el, q){
  const nodos = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) nodos.push(w.currentNode);
  nodos.forEach(n => {
    const t = n.nodeValue; let norm = '', mapa = [];
    for (let i = 0; i < t.length; i++){ const c = _mLupaNorm(t[i]); for (let k = 0; k < c.length; k++){ norm += c[k]; mapa.push(i); } }
    let desde = 0, pos, frag = null, ult = 0;
    while (q && (pos = norm.indexOf(q, desde)) >= 0){
      frag = frag || document.createDocumentFragment();
      const a = mapa[pos], b = mapa[pos + q.length - 1] + 1;
      if (a > ult) frag.appendChild(document.createTextNode(t.slice(ult, a)));
      const m = document.createElement('mark'); m.textContent = t.slice(a, b);
      m.style.cssText = 'background:#fde047;color:inherit;padding:0 1px;border-radius:3px'; frag.appendChild(m);
      ult = b; desde = pos + q.length;
    }
    if (frag){ if (ult < t.length) frag.appendChild(document.createTextNode(t.slice(ult))); n.parentNode.replaceChild(frag, n); }
  });
}
function _mLupaFiltrar(cont, selSec, texto, info){
  if (!cont) return;
  const q = _mLupaNorm(String(texto || '').trim());
  let vistas = 0;
  cont.querySelectorAll(selSec).forEach(sec => {
    if (sec.dataset.mOrig == null) sec.dataset.mOrig = sec.innerHTML; else sec.innerHTML = sec.dataset.mOrig;
    if (!q){ sec.style.display = ''; return; }
    const lis = [...sec.querySelectorAll('li')];
    const enLis = lis.filter(li => _mLupaNorm(li.textContent).includes(q));
    const hay = _mLupaNorm(sec.textContent).includes(q);
    sec.style.display = hay ? '' : 'none';
    if (!hay) return;
    vistas++;
    if (enLis.length) lis.forEach(li => { if (!enLis.includes(li)) li.style.display = 'none'; });
    _mLupaMarcar(sec, q);
  });
  if (info) info.textContent = !q ? '' : vistas ? `${vistas} ${vistas === 1 ? 'sección' : 'secciones'} con «${String(texto).trim()}»` : `No encontré «${String(texto).trim()}» en el manual.`;
  const primera = q && cont.querySelector('mark');
  if (primera) primera.scrollIntoView({block: 'center', behavior: 'smooth'});
}
function _manualLupa(ov){
  const head = ov && ov.querySelector('.m-head'); if (!head) return;
  head.style.flexWrap = 'wrap';
  const box = document.createElement('div');
  box.style.cssText = 'flex-basis:100%;display:flex;gap:8px;align-items:center;margin-top:8px';
  box.innerHTML = '<input type="search" placeholder="🔍 Buscar en el manual (por ej.: equivalencias, remito, echeq)…" '
    + 'style="flex:1;min-width:0;padding:8px 11px;border-radius:9px;border:none;font-size:14px;color:#0f172a;font-family:inherit">'
    + '<span class="m-lupa-info" style="font-size:12px;opacity:.9;white-space:nowrap"></span>';
  head.appendChild(box);
  const inp = box.querySelector('input'), info = box.querySelector('.m-lupa-info');
  let t = null;
  inp.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => _mLupaFiltrar(ov, '.m-sec', inp.value, info), 250); });
  inp.addEventListener('keydown', e => { if (e.key === 'Escape' && inp.value){ e.stopPropagation(); inp.value = ''; _mLupaFiltrar(ov, '.m-sec', '', info); } });
  setTimeout(() => inp.focus(), 50);
}
