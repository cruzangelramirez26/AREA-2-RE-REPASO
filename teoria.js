// teoria.js — Contenido de la sección Teoría
// Para agregar o expandir teoría, edita solo este archivo.
// Cada sección está marcada con un comentario <!-- 2.X NOMBRE -->

document.addEventListener('DOMContentLoaded', function() {
  const el = document.getElementById('page-teoria');
  if (el) {
    el.innerHTML = `

    <!-- 2.1 ARQUITECTÓNICO -->
    <div class="section">
      <div class="section-hdr">
        <div class="sh-icon" style="background:var(--indigoBg);color:var(--indigo)">🏛️</div>
        <div>
          <div class="sh-title">2.1 — Diseño arquitectónico de software</div>
          <div class="sh-sub">Bass/Clements/Kazman · Cervantes et al. · Kruchten · ATAM</div>
        </div>
      </div>

      <p class="prose">La arquitectura de software define <strong>la estructura del sistema</strong>: qué componentes existen, cómo se comunican y qué decisiones de diseño son difíciles de revertir. El EGEL evalúa dos cosas: (1) saber qué estilo arquitectónico aplica a un escenario y (2) relacionar atributos de calidad con las tácticas que los implementan.</p>

      <div class="sub-label">Estilos arquitectónicos — todos los que evalúa el EGEL</div>
      <div class="kv-block">
        <div class="kv"><div class="kv-k">Capas (N-Tier)</div><div class="kv-v">Organiza el sistema en capas horizontales donde cada capa solo se comunica con la adyacente inferior. Ejemplo clásico: Presentación → Lógica de negocio → Acceso a datos → Base de datos. <strong>Ventaja</strong>: separación de responsabilidades, fácil de probar cada capa. <strong>Desventaja</strong>: latencia por atravesar todas las capas en cada petición.</div></div>
        <div class="kv"><div class="kv-k">MVC</div><div class="kv-v"><strong>Model</strong>: datos y lógica de negocio. <strong>View</strong>: presentación al usuario. <strong>Controller</strong>: intermediario que procesa la entrada y coordina Model y View. El Model no conoce a la View — eso permite múltiples vistas del mismo modelo (web, móvil, API). Variantes: MVP (Model-View-Presenter), MVVM (Model-View-ViewModel).</div></div>
        <div class="kv"><div class="kv-k">Microservicios</div><div class="kv-v">El sistema se divide en servicios pequeños, independientes y desplegables. Cada servicio tiene su propia BD y lógica. Se comunican por API (REST, gRPC) o mensajería (Kafka, RabbitMQ). <strong>Ventaja</strong>: escalabilidad y despliegue independientes. <strong>Desventaja</strong>: complejidad operacional, latencia de red, consistencia eventual.</div></div>
        <div class="kv"><div class="kv-k">SOA</div><div class="kv-v">Servicios reutilizables con contratos formales (WSDL/SOAP o REST). Se comunican a través de un ESB (Enterprise Service Bus). Más centralizado que microservicios. Típico en sistemas empresariales grandes con múltiples aplicaciones que comparten servicios.</div></div>
        <div class="kv"><div class="kv-k">Pipe and Filter</div><div class="kv-v">Datos fluyen a través de una cadena de filtros independientes, cada uno procesa y pasa al siguiente. Cada filtro no conoce a los otros. Ejemplo: compiladores (léxico→sintáctico→semántico→código), pipelines de procesamiento de datos. <strong>Ventaja</strong>: fácil de agregar, quitar o reordenar filtros.</div></div>
        <div class="kv"><div class="kv-k">Event-Driven</div><div class="kv-v">Productores emiten eventos sin conocer a los consumidores. Los consumidores se suscriben a eventos de interés. Completamente desacoplados. <strong>Ventaja</strong>: escalabilidad, bajo acoplamiento. <strong>Desventaja</strong>: difícil de depurar, consistencia eventual. Ejemplo: sistemas de notificaciones, IoT, bolsa de valores.</div></div>
        <div class="kv"><div class="kv-k">Broker</div><div class="kv-v">Un <em>broker</em> central actúa como intermediario entre clientes y servidores. Los clientes no conocen la ubicación ni la identidad de los servidores — solo hablan con el broker. El broker enruta las peticiones. <strong>Ejemplo</strong>: CORBA, message brokers (RabbitMQ actúa como broker). <strong>Ventaja</strong>: transparencia de ubicación, balanceo de carga.</div></div>
        <div class="kv"><div class="kv-k">Maestro-Esclavo</div><div class="kv-v">El <em>maestro</em> divide el trabajo en subtareas, las distribuye a los <em>esclavos</em> para ejecución paralela, y consolida los resultados. Los esclavos son funcionalmente idénticos. <strong>Usos</strong>: computación paralela, replicación de bases de datos (un maestro acepta escrituras, los esclavos sirven lecturas), procesamiento en tiempo real.</div></div>
        <div class="kv"><div class="kv-k">Peer-to-Peer (P2P)</div><div class="kv-v">Todos los nodos son equivalentes — cada uno actúa como cliente Y servidor simultáneamente. Sin servidor central. <strong>Ventaja</strong>: sin punto único de fallo, alta resiliencia. <strong>Desventaja</strong>: seguridad compleja, difícil de gestionar. <strong>Ejemplos</strong>: BitTorrent, blockchain, Skype original.</div></div>
        <div class="kv"><div class="kv-k">Blackboard</div><div class="kv-v">Un repositorio de datos compartido (el <em>pizarrón</em>) al que múltiples subsistemas especializados (<em>knowledge sources</em>) leen y escriben. Un <em>controlador</em> decide qué knowledge source actúa. <strong>Usos</strong>: problemas no deterministas, reconocimiento de voz, IA, diagnóstico médico. <strong>Ventaja</strong>: los knowledge sources son independientes entre sí.</div></div>
      </div>

      <div class="tip tip-amber">
        <span class="tip-icon">⭐</span>
        <div class="tip-text"><strong>Cómo distinguirlos en el EGEL:</strong> "Intermediario que enruta sin que los clientes conozcan al servidor" = Broker. "Un coordinador divide trabajo y esclavos ejecutan en paralelo" = Maestro-Esclavo. "Cada nodo es cliente y servidor" = P2P. "Repositorio compartido donde subsistemas especializados colaboran en un problema complejo" = Blackboard. "Datos fluyen de etapa en etapa" = Pipe and Filter. "Productores/consumidores desacoplados con eventos" = Event-Driven.</div>
      </div>

      <div class="sub-label">Atributos de calidad y tácticas arquitectónicas</div>
      <p class="prose">Un <strong>atributo de calidad</strong> es lo que el sistema debe ser (disponible, rápido, seguro). Una <strong>táctica arquitectónica</strong> es el mecanismo de diseño concreto que lo logra. El EGEL presenta un RNF y pregunta qué táctica lo implementa, o presenta una táctica y pregunta qué atributo persigue.</p>
      <table class="comp-table">
        <tr><th>Atributo</th><th>Tácticas principales</th></tr>
        <tr><td>Disponibilidad</td><td>Redundancia activa/pasiva, heartbeat (detección de fallos), rollback, failover automático, degradación elegante</td></tr>
        <tr><td>Rendimiento</td><td>Caché, concurrencia/paralelismo, índices de BD, CDN, lazy loading, connection pooling</td></tr>
        <tr><td>Seguridad</td><td>Autenticación, autorización (RBAC/ABAC), cifrado en tránsito y reposo, auditoría, mínimo privilegio</td></tr>
        <tr><td>Mantenibilidad</td><td>Alta cohesión, bajo acoplamiento, encapsulamiento, interfaces bien definidas, separación de responsabilidades</td></tr>
        <tr><td>Escalabilidad</td><td>Escalado horizontal (más nodos), escalado vertical (más recursos), particionamiento, balanceo de carga</td></tr>
        <tr><td>Modificabilidad</td><td>Encapsulamiento, uso de interfaces (no implementaciones), inyección de dependencias, configuración externalizada</td></tr>
      </table>

      <div class="sub-label">Modelo 4+1 de Kruchten (nivel Sobresaliente)</div>
      <div class="kv-block">
        <div class="kv"><div class="kv-k">Vista lógica</div><div class="kv-v">Las abstracciones clave del dominio: clases, interfaces, relaciones. Satisface los requerimientos funcionales. Diagrama UML: clases, objetos.</div></div>
        <div class="kv"><div class="kv-k">Vista de proceso</div><div class="kv-v">Concurrencia, hilos de ejecución, sincronización. Satisface atributos de disponibilidad y rendimiento. Diagrama UML: actividades, secuencia.</div></div>
        <div class="kv"><div class="kv-k">Vista de desarrollo</div><div class="kv-v">Organización del software en módulos, paquetes, librerías. Satisface la gestión del desarrollo. Diagrama UML: componentes, paquetes.</div></div>
        <div class="kv"><div class="kv-k">Vista física</div><div class="kv-v">Distribución del software en hardware: servidores, nodos, redes. Satisface requerimientos de escalabilidad y disponibilidad. Diagrama UML: despliegue.</div></div>
        <div class="kv"><div class="kv-k">Escenarios (+1)</div><div class="kv-v">Casos de uso que integran y validan las otras 4 vistas. Son los "casos de prueba" de la arquitectura. No es una vista nueva — es el hilo conductor de las demás.</div></div>
      </div>

      <div class="sub-label">ATAM — Architecture Tradeoff Analysis Method</div>
      <p class="prose">ATAM es el método estándar para evaluar arquitecturas de software. No diseña la arquitectura — la evalúa identificando qué tan bien satisface los atributos de calidad y qué compromisos implica.</p>
      <div class="kv-block">
        <div class="kv"><div class="kv-k">Propósito</div><div class="kv-v">Identificar <strong>puntos de sensibilidad</strong> (decisiones que afectan fuertemente un atributo), <strong>tradeoffs</strong> (decisiones que benefician un atributo pero perjudican otro) y <strong>riesgos</strong> arquitectónicos antes de construir.</div></div>
        <div class="kv"><div class="kv-k">Árbol de utilidad</div><div class="kv-v">Descompone los atributos de calidad en escenarios concretos y priorizados. Estructura: Calidad del sistema → Atributo (rendimiento) → Escenario concreto ("responder en &lt;2s bajo 500 usuarios") → (Importancia, Dificultad).</div></div>
        <div class="kv"><div class="kv-k">Participantes</div><div class="kv-v">Equipo de evaluación (arquitectos externos), tomadores de decisión (sponsor, gerentes), interesados (desarrolladores, clientes). Típicamente 2–3 días de trabajo.</div></div>
        <div class="kv"><div class="kv-k">Tradeoff típico</div><div class="kv-v">Ejemplo: agregar caché mejora rendimiento (atributo positivo) pero dificulta la consistencia de datos (atributo negativo). ATAM lo hace explícito para que los tomadores de decisión elijan con información completa.</div></div>
      </div>

      <div class="tip tip-red">
        <span class="tip-icon">⚠️</span>
        <div class="tip-text"><strong>Lo que más confunde con ATAM:</strong> ATAM no produce una arquitectura nueva — evalúa una existente. No es una metodología de diseño. El árbol de utilidad descompone atributos de calidad en escenarios concretos, no en requerimientos funcionales. Los tradeoffs son el output más valioso: hacen visibles las tensiones entre atributos que de otra forma quedan implícitas.</div>
      </div>

      <div class="ref">📚 Bass/Clements/Kazman — Software Architecture in Practice 3ª · Cervantes, Velasco-Elizondo & Castro — Arquitectura de Software · Kruchten — The "4+1" View Model (IEEE Software 1995)</div>
    </div>

    <div class="divider"></div>

    <!-- 2.2 MÓDULOS -->
    <div class="section">
      <div class="section-hdr">
        <div class="sh-icon" style="background:var(--purpleBg);color:var(--purple)">🧩</div>
        <div>
          <div class="sh-title">2.2 — Diseño de módulos, componentes y datos</div>
          <div class="sh-sub">GoF · Martin (SOLID) · Elmasri & Navathe · Cervantes</div>
        </div>
      </div>

      <p class="prose">Esta es la subárea con más reactivos del área 2 (16). El EGEL evalúa si puedes <strong>identificar qué patrón aplica a un escenario</strong>, si sabes qué principio SOLID viola un fragmento de código, y si entiendes las diferencias entre fragmentación y replicación en bases de datos distribuidas.</p>

      <div class="sub-label">Principios SOLID</div>
      <div class="kv-block">
        <div class="kv"><div class="kv-k">S — Single Responsibility</div><div class="kv-v">Una clase debe tener <strong>una sola razón para cambiar</strong>. Si una clase maneja tanto la lógica de negocio como la persistencia en BD, tiene dos responsabilidades → viola SRP. Señal de violación: la clase cambia cuando cambia la lógica de negocio Y también cuando cambia el esquema de la BD.</div></div>
        <div class="kv"><div class="kv-k">O — Open/Closed</div><div class="kv-v"><strong>Abierto a extensión, cerrado a modificación</strong>. Se añaden comportamientos nuevos sin modificar el código existente — mediante herencia, composición o interfaces. Si cada vez que agregas un tipo de descuento modificas el mismo método con un nuevo if → viola OCP. Solución: Strategy o polimorfismo.</div></div>
        <div class="kv"><div class="kv-k">L — Liskov Substitution</div><div class="kv-v">Toda subclase debe poder <strong>reemplazar a su clase padre sin romper el programa</strong>. Si el código cliente necesita detectar el tipo concreto (instanceof) para funcionar correctamente → viola LSP. Ejemplo clásico violado: Cuadrado extiende Rectángulo pero setAncho()/setAlto() no se comportan igual.</div></div>
        <div class="kv"><div class="kv-k">I — Interface Segregation</div><div class="kv-v"><strong>Interfaces pequeñas y específicas</strong> mejor que una interfaz genérica grande. Si una clase implementa una interfaz pero algunos métodos no aplican (los deja vacíos o lanzan UnsupportedOperationException) → viola ISP. Solución: dividir la interfaz grande en varias específicas.</div></div>
        <div class="kv"><div class="kv-k">D — Dependency Inversion</div><div class="kv-v"><strong>Depender de abstracciones, no de implementaciones</strong>. Los módulos de alto nivel no deben depender de los de bajo nivel — ambos deben depender de abstracciones (interfaces). Si ServicioPagos instancia directamente new PaypalGateway() → viola DIP. Solución: inyectar la dependencia como interfaz PasarelaDePago.</div></div>
      </div>

      <div class="sub-label">Patrones de diseño GoF — los 23 patrones completos</div>
      <p class="prose">Los patrones GoF se dividen en tres grupos según su propósito. El EGEL presenta un problema de diseño y pregunta qué patrón lo resuelve, o describe un patrón y pregunta su nombre o clasificación.</p>

      <div class="sub-label" style="margin-top:10px">Creacionales — cómo crear objetos</div>
      <div class="card-grid">
        <div class="tcard"><div class="tc-name">Factory Method</div><div class="tc-body">Define una interfaz para crear objetos, pero las <strong>subclases deciden qué clase concreta instanciar</strong>. El cliente trabaja con la interfaz sin conocer la clase concreta.</div><span class="tc-tag" style="background:var(--indigoBg);color:var(--indigo)">Creacional</span></div>
        <div class="tcard"><div class="tc-name">Abstract Factory</div><div class="tc-body">Crea <strong>familias de objetos relacionados</strong> sin especificar sus clases concretas. Ejemplo: fábrica de widgets UI que produce botones + checkboxes + textfields del mismo tema (claro u oscuro).</div><span class="tc-tag" style="background:var(--indigoBg);color:var(--indigo)">Creacional</span></div>
        <div class="tcard"><div class="tc-name">Singleton</div><div class="tc-body">Garantiza que una clase tenga <strong>una única instancia</strong> con un punto de acceso global. Ejemplo: logger, pool de conexiones. Cuidado: dificulta las pruebas unitarias.</div><span class="tc-tag" style="background:var(--indigoBg);color:var(--indigo)">Creacional</span></div>
        <div class="tcard"><div class="tc-name">Builder</div><div class="tc-body">Construye objetos complejos <strong>paso a paso</strong>, separando la construcción de la representación. Permite construir diferentes representaciones usando el mismo proceso. Ejemplo: construir un documento HTML o PDF con el mismo builder.</div><span class="tc-tag" style="background:var(--indigoBg);color:var(--indigo)">Creacional</span></div>
        <div class="tcard"><div class="tc-name">Prototype</div><div class="tc-body">Crea nuevos objetos <strong>clonando un objeto prototipo existente</strong>. Útil cuando la creación desde cero es costosa. El objeto decide cómo clonarse a sí mismo.</div><span class="tc-tag" style="background:var(--indigoBg);color:var(--indigo)">Creacional</span></div>
      </div>

      <div class="sub-label" style="margin-top:10px">Estructurales — cómo componer objetos</div>
      <div class="card-grid">
        <div class="tcard"><div class="tc-name">Adapter</div><div class="tc-body">Convierte la <strong>interfaz de una clase incompatible</strong> en la que el cliente espera. Es el "traductor". Ejemplo: adaptar una librería de terceros a la interfaz que usa tu sistema.</div><span class="tc-tag" style="background:var(--purpleBg);color:var(--purple)">Estructural</span></div>
        <div class="tcard"><div class="tc-name">Bridge</div><div class="tc-body"><strong>Desacopla una abstracción de su implementación</strong> para que ambas puedan variar independientemente. Ejemplo: la abstracción "RemoteControl" y la implementación "TV" varían por separado.</div><span class="tc-tag" style="background:var(--purpleBg);color:var(--purple)">Estructural</span></div>
        <div class="tcard"><div class="tc-name">Composite</div><div class="tc-body">Organiza objetos en estructura de <strong>árbol para tratar objetos individuales y compuestos de forma uniforme</strong>. Ejemplo: sistema de archivos (archivo y carpeta son ambos "componente").</div><span class="tc-tag" style="background:var(--purpleBg);color:var(--purple)">Estructural</span></div>
        <div class="tcard"><div class="tc-name">Decorator</div><div class="tc-body">Agrega <strong>responsabilidades a un objeto dinámicamente</strong> sin modificar su clase. Alternativa a la subclasificación para extender funcionalidad. Ejemplo: InputStream + BufferedInputStream + CipherInputStream.</div><span class="tc-tag" style="background:var(--purpleBg);color:var(--purple)">Estructural</span></div>
        <div class="tcard"><div class="tc-name">Facade</div><div class="tc-body">Proporciona una <strong>interfaz simplificada</strong> a un subsistema complejo. El cliente interactúa solo con la fachada. No encapsula el subsistema — solo simplifica su acceso.</div><span class="tc-tag" style="background:var(--purpleBg);color:var(--purple)">Estructural</span></div>
        <div class="tcard"><div class="tc-name">Flyweight</div><div class="tc-body">Usa <strong>compartición para soportar eficientemente gran cantidad de objetos</strong> de grano fino. Separa estado intrínseco (compartido) del extrínseco (pasado como parámetro). Ejemplo: caracteres de fuente tipográfica, partículas en videojuegos.</div><span class="tc-tag" style="background:var(--purpleBg);color:var(--purple)">Estructural</span></div>
        <div class="tcard"><div class="tc-name">Proxy</div><div class="tc-body">Proporciona un <strong>sustituto que controla el acceso</strong> a otro objeto. Tipos: Virtual (creación lazy), Protection (control de acceso), Remote (objeto en otro proceso), Cache (almacena resultados).</div><span class="tc-tag" style="background:var(--purpleBg);color:var(--purple)">Estructural</span></div>
      </div>

      <div class="sub-label" style="margin-top:10px">Comportamiento — cómo se comunican objetos</div>
      <div class="card-grid">
        <div class="tcard"><div class="tc-name">Chain of Responsibility</div><div class="tc-body">Pasa la petición a través de una <strong>cadena de manejadores</strong> hasta que uno la procese. El emisor no sabe cuál manejador lo atenderá. Ejemplo: middleware de autenticación en un servidor web.</div><span class="tc-tag" style="background:var(--tealBg);color:var(--teal)">Comportamiento</span></div>
        <div class="tcard"><div class="tc-name">Command</div><div class="tc-body"><strong>Encapsula una petición como objeto</strong>, permitiendo parametrizar clientes, hacer cola de peticiones, deshacer operaciones (undo/redo). Separa quien emite la petición de quien la ejecuta.</div><span class="tc-tag" style="background:var(--tealBg);color:var(--teal)">Comportamiento</span></div>
        <div class="tcard"><div class="tc-name">Interpreter</div><div class="tc-body">Define una <strong>gramática para un lenguaje</strong> y proporciona un intérprete para evaluar sentencias de ese lenguaje. Ejemplo: expresiones regulares, SQL simplificado, calculadora de expresiones matemáticas.</div><span class="tc-tag" style="background:var(--tealBg);color:var(--teal)">Comportamiento</span></div>
        <div class="tcard"><div class="tc-name">Iterator</div><div class="tc-body">Proporciona una forma de <strong>acceder secuencialmente a elementos de una colección</strong> sin exponer su representación interna. Desacopla el algoritmo de recorrido de la estructura.</div><span class="tc-tag" style="background:var(--tealBg);color:var(--teal)">Comportamiento</span></div>
        <div class="tcard"><div class="tc-name">Mediator</div><div class="tc-body">Define un objeto que <strong>encapsula la comunicación entre un conjunto de objetos</strong> para evitar que se referencien directamente. Reduce el acoplamiento muchos-a-muchos. Ejemplo: torre de control de aeropuerto, sala de chat.</div><span class="tc-tag" style="background:var(--tealBg);color:var(--teal)">Comportamiento</span></div>
        <div class="tcard"><div class="tc-name">Memento</div><div class="tc-body">Captura y <strong>externaliza el estado interno de un objeto</strong> para poder restaurarlo después, sin violar la encapsulación. El patrón detrás de Ctrl+Z. El objeto guarda su propio snapshot.</div><span class="tc-tag" style="background:var(--tealBg);color:var(--teal)">Comportamiento</span></div>
        <div class="tcard"><div class="tc-name">Observer</div><div class="tc-body">Define dependencia <strong>uno-a-muchos</strong>: cuando un objeto cambia de estado, todos sus dependientes son notificados automáticamente. El sujeto no conoce quiénes son sus observadores — solo sabe que existen. Base de los sistemas de eventos.</div><span class="tc-tag" style="background:var(--tealBg);color:var(--teal)">Comportamiento</span></div>
        <div class="tcard"><div class="tc-name">State</div><div class="tc-body">Permite que un objeto <strong>cambie su comportamiento cuando cambia su estado interno</strong>, apareciendo como si cambiara su clase. Elimina los grandes bloques if/switch sobre el estado.</div><span class="tc-tag" style="background:var(--tealBg);color:var(--teal)">Comportamiento</span></div>
        <div class="tcard"><div class="tc-name">Strategy</div><div class="tc-body">Define una <strong>familia de algoritmos intercambiables</strong>. El cliente puede cambiar el algoritmo en runtime sin modificar el código que lo usa. Ejemplo: distintos algoritmos de ordenamiento, distintos cálculos de descuento.</div><span class="tc-tag" style="background:var(--tealBg);color:var(--teal)">Comportamiento</span></div>
        <div class="tcard"><div class="tc-name">Template Method</div><div class="tc-body">Define el <strong>esqueleto de un algoritmo en una clase base</strong>, dejando que las subclases implementen pasos específicos sin cambiar la estructura general. La clase base controla el flujo.</div><span class="tc-tag" style="background:var(--tealBg);color:var(--teal)">Comportamiento</span></div>
        <div class="tcard"><div class="tc-name">Visitor</div><div class="tc-body">Permite <strong>agregar operaciones a objetos sin modificar sus clases</strong>, separando el algoritmo de la estructura de objetos. El visitor "visita" cada elemento y aplica la operación. Útil cuando la estructura es estable pero las operaciones cambian.</div><span class="tc-tag" style="background:var(--tealBg);color:var(--teal)">Comportamiento</span></div>
      </div>

      <div class="tip tip-indigo">
        <span class="tip-icon">💡</span>
        <div class="tip-text"><strong>Distinciones que confunden más en el EGEL:</strong> Decorator vs. Proxy: Decorator agrega funcionalidad; Proxy controla el acceso. Strategy vs. Template Method: Strategy delega el algoritmo completo; Template Method solo delega pasos del algoritmo (el esqueleto está fijo). Facade vs. Adapter: Facade simplifica muchas interfaces; Adapter convierte una interfaz incompatible. Command vs. Strategy: Command encapsula una petición (qué hacer); Strategy encapsula un algoritmo (cómo hacerlo).</div>
      </div>

      <div class="sub-label">Cohesión y acoplamiento</div>
      <div class="kv-block">
        <div class="kv"><div class="kv-k">Cohesión</div><div class="kv-v"><strong>Alta cohesión</strong> = el módulo hace una sola cosa bien definida. Todos sus elementos trabajan juntos hacia un objetivo común. Alta cohesión → fácil de entender, mantener y reusar. Cohesión funcional es el nivel más alto (todos los elementos contribuyen a una sola función).</div></div>
        <div class="kv"><div class="kv-k">Acoplamiento</div><div class="kv-v"><strong>Bajo acoplamiento</strong> = los módulos tienen pocas dependencias entre sí. Cambiar uno no obliga a cambiar otros. El acoplamiento por datos (pasar parámetros simples) es el más bajo. El acoplamiento por contenido (un módulo modifica el estado interno de otro) es el más alto y el peor.</div></div>
      </div>

      <div class="sub-label">Bases de datos no relacionales y datos distribuidos (Sobresaliente)</div>
      <table class="comp-table">
        <tr><th>Tipo NoSQL</th><th>Motor</th><th>Cuándo usar</th></tr>
        <tr><td>Documentos</td><td>MongoDB, CouchDB</td><td>Datos JSON con estructura variable. Catálogos de productos, perfiles de usuario, contenido CMS.</td></tr>
        <tr><td>Clave-Valor</td><td>Redis, DynamoDB</td><td>Acceso O(1) por clave. Caché, sesiones, contadores en tiempo real.</td></tr>
        <tr><td>Columnar</td><td>Cassandra, HBase</td><td>Escrituras masivas, series de tiempo, datos IoT, logs. Escala horizontal muy bien.</td></tr>
        <tr><td>Grafos</td><td>Neo4j, Amazon Neptune</td><td>Relaciones complejas entre entidades. Redes sociales, recomendaciones, detección de fraude.</td></tr>
      </table>
      <div class="kv-block">
        <div class="kv"><div class="kv-k">Fragmentación horizontal</div><div class="kv-v"><strong>Sharding</strong>: divide las filas de una tabla entre múltiples nodos según un criterio (rango de fecha, hash del ID, región geográfica). Cada nodo tiene el mismo esquema pero diferentes filas. Mejora el rendimiento de escritura y lectura distribuyendo la carga.</div></div>
        <div class="kv"><div class="kv-k">Fragmentación vertical</div><div class="kv-v">Divide las columnas de una tabla entre nodos. Las columnas de acceso frecuente van a un nodo rápido; las de acceso infrecuente (archivado) a uno más lento. Cada nodo tiene todas las filas pero solo algunas columnas. Útil para tablas con muchas columnas de acceso diferenciado.</div></div>
        <div class="kv"><div class="kv-k">Replicación maestro-esclavo</div><div class="kv-v">El <strong>maestro</strong> acepta escrituras y las replica a los <strong>esclavos</strong>. Los esclavos sirven lecturas. Ventaja: escala lecturas horizontalmente. Desventaja: si el maestro cae, hay que promover un esclavo (posible pérdida de datos recientes).</div></div>
        <div class="kv"><div class="kv-k">Replicación multi-maestro</div><div class="kv-v">Cualquier nodo acepta escrituras y las replica a los demás. Mayor disponibilidad y sin punto único de fallo para escrituras. Desventaja: conflictos de escritura concurrente que deben resolverse.</div></div>
      </div>

      <div class="tip tip-amber">
        <span class="tip-icon">⭐</span>
        <div class="tip-text"><strong>Fragmentación: la confusión más común.</strong> Horizontal = divide FILAS (como cortar una hoja de papel en franjas horizontales = filas). Vertical = divide COLUMNAS (como cortar la hoja verticalmente = columnas). La analogía visual es exacta.</div>
      </div>

      <div class="ref">📚 Gamma et al. — Design Patterns (GoF) · Martin — Clean Code, Agile Principles · Bass/Clements/Kazman · Elmasri & Navathe — Fundamentals of Database Systems</div>
    </div>

    <div class="divider"></div>

    <!-- 2.3 INTERFACES -->
    <div class="section">
      <div class="section-hdr">
        <div class="sh-icon" style="background:var(--tealBg);color:var(--teal)">🖥️</div>
        <div>
          <div class="sh-title">2.3 — Diseño de interfaces</div>
          <div class="sh-sub">Nielsen · ISO 9241 · Pressman · Garrett</div>
        </div>
      </div>

      <p class="prose">El EGEL evalúa las <strong>10 heurísticas de Nielsen</strong> (identificar cuál se viola en un escenario), saber qué tipo de prototipo aplica, y entender qué elementos debe contener un wireframe para un caso de uso específico.</p>

      <div class="sub-label">10 Heurísticas de Nielsen — todas, con descripción y ejemplo de violación</div>
      <div class="kv-block">
        <div class="kv"><div class="kv-k">1. Visibilidad del estado</div><div class="kv-v">El sistema debe mantener informado al usuario sobre lo que está pasando, con retroalimentación apropiada en tiempo razonable. <em>Violación</em>: subir un archivo sin mostrar barra de progreso → el usuario no sabe si colgó.</div></div>
        <div class="kv"><div class="kv-k">2. Match con el mundo real</div><div class="kv-v">El sistema debe hablar el lenguaje del usuario: palabras, frases y conceptos familiares. Información en orden natural y lógico. <em>Violación</em>: mensaje de error "Error 0x0000041A" en lugar de "No se pudo conectar a internet".</div></div>
        <div class="kv"><div class="kv-k">3. Control y libertad</div><div class="kv-v">Los usuarios a menudo eligen funciones por error — deben tener una "salida de emergencia" clara. Soportar deshacer y rehacer. <em>Violación</em>: borrar un archivo sin opción de deshacer.</div></div>
        <div class="kv"><div class="kv-k">4. Consistencia y estándares</div><div class="kv-v">Los usuarios no deberían preguntarse si diferentes palabras, situaciones o acciones significan lo mismo. Seguir las convenciones de la plataforma. <em>Violación</em>: "Cancelar" y "Salir" con efectos diferentes según la pantalla.</div></div>
        <div class="kv"><div class="kv-k">5. Prevención de errores</div><div class="kv-v">Mejor que un buen mensaje de error es un diseño que evite que el error ocurra. <em>Violación</em>: permitir ingresar texto en un campo de fecha en lugar de usar un date picker.</div></div>
        <div class="kv"><div class="kv-k">6. Reconocer antes que recordar</div><div class="kv-v">Minimizar la carga de memoria del usuario mostrando opciones, acciones y objetos visibles. <em>Violación</em>: el usuario debe recordar un código de producto para buscarlo, en lugar de ver una lista desplegable.</div></div>
        <div class="kv"><div class="kv-k">7. Flexibilidad y eficiencia</div><div class="kv-v">Los atajos permiten a los usuarios expertos acelerar sus tareas. El sistema puede adaptarse a usuarios frecuentes. <em>Violación</em>: no tener atajos de teclado ni macros en una aplicación de uso intensivo.</div></div>
        <div class="kv"><div class="kv-k">8. Diseño estético y minimalista</div><div class="kv-v">Los diálogos no deben contener información irrelevante o raramente necesaria. Cada unidad de información compite con las demás. <em>Violación</em>: formulario con 25 campos cuando solo 5 son realmente necesarios.</div></div>
        <div class="kv"><div class="kv-k">9. Ayuda para reconocer y recuperarse de errores</div><div class="kv-v">Los mensajes de error deben expresarse en lenguaje claro, indicar el problema y sugerir una solución constructivamente. <em>Violación</em>: "Error de validación" sin indicar qué campo falló ni cómo corregirlo.</div></div>
        <div class="kv"><div class="kv-k">10. Ayuda y documentación</div><div class="kv-v">Aunque preferible que el sistema se use sin documentación, puede ser necesaria. La ayuda debe estar focalizada en la tarea del usuario y listada por pasos concretos. <em>Violación</em>: documentación de 200 páginas sin búsqueda ni índice.</div></div>
      </div>

      <div class="sub-label">Tipos de prototipo y pruebas de usabilidad</div>
      <div class="kv-block">
        <div class="kv"><div class="kv-k">Prototipo baja fidelidad</div><div class="kv-v">Boceto en papel, post-its, wireframe básico en herramienta. Rápido y barato. <strong>Para explorar ideas</strong> y validar el flujo de navegación antes de comprometerse. El usuario puede sugerir cambios sin sentir que se desperdicia trabajo.</div></div>
        <div class="kv"><div class="kv-k">Prototipo alta fidelidad</div><div class="kv-v">Mockup interactivo con diseño visual cercano al final. Costoso. <strong>Para validar con usuarios reales</strong> antes del desarrollo. Permite pruebas de usabilidad más realistas.</div></div>
        <div class="kv"><div class="kv-k">Evaluación heurística</div><div class="kv-v">Expertos en usabilidad (3-5) evalúan la interfaz contra las 10 heurísticas de Nielsen de forma independiente. Luego consolidan resultados. Rápida y barata. No requiere usuarios reales.</div></div>
        <div class="kv"><div class="kv-k">Prueba con usuarios (Think Aloud)</div><div class="kv-v">Usuarios reales realizan tareas mientras verbalizan su pensamiento. El evaluador observa y registra sin intervenir. Detecta problemas de usabilidad reales que los expertos no anticipan.</div></div>
        <div class="kv"><div class="kv-k">Walkthrough cognitivo</div><div class="kv-v">El evaluador simula la perspectiva de un usuario novato paso a paso en cada tarea. Pregunta: ¿el usuario sabe qué hacer aquí? ¿puede reconocer la acción correcta? ¿recibe retroalimentación adecuada?</div></div>
      </div>

      <div class="tip tip-amber">
        <span class="tip-icon">⭐</span>
        <div class="tip-text"><strong>Trampas del EGEL con wireframes:</strong> Un wireframe de baja fidelidad para un formulario de registro debe incluir: campos (nombre, email, contraseña), botón de acción, enlace "ya tengo cuenta", y mensajes de error esperados. No incluye: colores, fuentes, íconos reales. Si el examen pregunta "¿qué elementos debe contener el wireframe para este caso de uso?", pensar en: flujo del usuario, elementos de entrada, acciones disponibles y retroalimentación de estado.</div>
      </div>

      <div class="ref">📚 Nielsen — 10 Usability Heuristics (1994) · Garrett — The Elements of User Experience · ISO 9241-210 (Diseño centrado en el usuario)</div>
    </div>


  `;
  }
});
