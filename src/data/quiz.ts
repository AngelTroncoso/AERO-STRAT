import type { QuizQuestion } from '../types/engineering';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-artumu-flight',
    domain: 'artumu',
    vehicleId: 'u2s-dragon-lady',
    question:
      'Durante el vuelo histórico del 15 de diciembre de 2020 a bordo del U-2S "Dragon Lady", ¿qué función específica delegó el piloto humano en el algoritmo ARTUμ?',
    options: [
      'El control aerodinámico completo de los alerones, timón y aterrizaje automático.',
      'La operación autónoma del radar ASARS-2 para buscar lanzadores enemigos mientras equilibraba la exposición a amenazas.',
      'El lanzamiento físico de misiles aire-aire sin confirmación humana.',
      'La gestión exclusiva de la presión de cabina y el traje estratosférico.',
    ],
    correctIndex: 1,
    explanation:
      'ARTUμ actuó como copiloto/operador de sensores (específicamente del radar ASARS-2) para localizar simulados lanzadores móviles de misiles, mientras el piloto humano ("Vudu") volaba el avión y vigilaba amenazas aire-aire.',
  },
  {
    id: 'q-artumu-muzero',
    domain: 'artumu',
    question:
      '¿Por qué ARTUμ se construyó sobre el algoritmo MuZero de DeepMind en lugar de un sistema clásico basado únicamente en reglas o incluso AlphaZero?',
    options: [
      'Porque MuZero no necesita que se le programen explícitamente todas las reglas del entorno externo; aprende un modelo latente propio de dinámica, política y valor.',
      'Porque MuZero consume menos de 1 kilobyte de memoria y no usa redes neuronales.',
      'Porque MuZero solo puede jugar al ajedrez pero resulta más rápido de compilar en Python.',
      'Porque AlphaZero requiere conexión satelital continua a internet durante el vuelo.',
    ],
    correctIndex: 0,
    explanation:
      'A diferencia de AlphaZero (que necesita conocer las reglas exactas del tablero/simulador para hacer MCTS), MuZero aprende redes de Representación (h), Dinámica (g) y Predicción (f) en espacio latente, ideal para entornos tácticos complejos con incertidumbre.',
  },
  {
    id: 'q-artumu-k8s',
    domain: 'artumu',
    vehicleId: 'u2s-dragon-lady',
    question:
      '¿Qué tecnología de orquestación empleó el U-2 Federal Laboratory para ejecutar modelos de IA en el hardware de vuelo sin comprometer los sistemas críticos certificados?',
    options: [
      'Un servidor web PHP conectado directamente al bus hidráulico.',
      'Contenedores orquestados con Kubernetes con aislamiento lógico frente a los sistemas críticos de vuelo.',
      'Reemplazo total del firmware del motor F118 por JavaScript.',
      'Máquinas virtuales ejecutadas desde una estación terrestre a 800 km vía Bluetooth.',
    ],
    correctIndex: 1,
    explanation:
      'En pruebas previas y durante la campaña de ARTUμ, la USAF demostró la ejecución nativa de contenedores Kubernetes en ordenadores embarcados para desplegar software táctico desacoplado de los buses críticos de aeronavegabilidad.',
  },
  {
    id: 'q-f22-sduct',
    domain: 'aircraft',
    vehicleId: 'f22a-raptor',
    question:
      '¿Cuál es el propósito principal de las tomas de aire serpentinas (S-Duct) en el F-22A Raptor?',
    options: [
      'Aumentar el ruido del motor para intimidar al enemigo.',
      'Ocultar completamente la cara frontal giratoria del compresor frente a ondas radar incidentes.',
      'Permitir que el caza despegue verticalmente como un helicóptero.',
      'Almacenar los misiles AIM-9X dentro del flujo de admisión.',
    ],
    correctIndex: 1,
    explanation:
      'Las palas metálicas giratorias de un compresor producen un retorno radar enorme. La geometría en "S" recubierta de material RAM absorbe múltiples rebotes e impide la visión directa del motor.',
  },
  {
    id: 'q-abrams-blowoff',
    domain: 'tank',
    vehicleId: 'm1a2-sepv3-abrams',
    question:
      '¿Cómo protegen los paneles "blow-off" de la santabárbara trasera del M1A2 Abrams a su tripulación si un proyectil perfora el depósito de munición?',
    options: [
      'Inyectan agua marina dentro de los cañones enemigos mediante radiofrecuencia.',
      'Se desprenden hacia arriba por la sobrepresión canalizando las llamas fuera de la torreta, mientras la puerta blindada corrediza aísla la cabina.',
      'Eyecctan automáticamente a los cuatro tripulantes en paracaídas.',
      'Redirigen la explosión hacia las orugas para acelerar el tanque.',
    ],
    correctIndex: 1,
    explanation:
      'La munición de 120 mm está separada tras una mampara blindada. Si deflagra, los paneles calibrados superiores ceden liberando la energía hacia la atmósfera en lugar de invadir el compartimento de combate.',
  },
  {
    id: 'q-leopard-vs-abrams',
    domain: 'tank',
    vehicleId: 'leopard-2a7v',
    question:
      'En comparación con la turbina de gas AGT1500 del Abrams, ¿qué ventaja operativa clave aporta el motor diésel biturbo MTU MB 873 del Leopard 2A7V?',
    options: [
      'Mayor eficiencia termodinámica al ralentí, menor consumo de combustible y menor pluma térmica de escape.',
      'Puede funcionar en el vacío espacial sin oxígeno atmosférico.',
      'Elimina por completo la necesidad de transmisión y orugas.',
      'Genera el triple de potencia máxima (4,500 hp).',
    ],
    correctIndex: 0,
    explanation:
      'Ambos entregan 1,500 hp, pero el diésel V12 consume sustancialmente menos combustible a carga parcial y ralentí y emite gases menos calientes, facilitando la logística y reduciendo la firma IR.',
  },
  {
    id: 'q-burke-spy6',
    domain: 'ship',
    vehicleId: 'arleigh-burke-flight-iii',
    question:
      '¿Por qué el destructor Arleigh Burke Flight III necesitó ampliar su planta eléctrica a 12 MW y duplicar la capacidad de refrigeración?',
    options: [
      'Para iluminar la cubierta de vuelo con lámparas halógenas gigantes.',
      'Para alimentar y enfriar las 4 caras digitales de nitruro de galio (GaN) del radar AN/SPY-6(V)1 AMDR.',
      'Porque eliminó sus cuatro turbinas de gas principales LM2500.',
      'Para alimentar catapultas electromagnéticas EMALS de portaaviones.',
    ],
    correctIndex: 1,
    explanation:
      'El salto a semiconductores GaN en el SPY-6 multiplica la densidad de potencia transmitida y sensibilidad (+30× frente al SPY-1D), exigiendo una red de media tensión de 4,160 V y refrigeración líquida duplicada.',
  },
  {
    id: 'q-ford-emals',
    domain: 'ship',
    vehicleId: 'ford-cvn78',
    question:
      '¿Qué ventaja física ofrece el sistema de catapultas electromagnéticas EMALS del portaaviones CVN-78 frente a las catapultas de vapor de la clase Nimitz?',
    options: [
      'Aplica aceleración modulada en lazo cerrado con menor pico de estrés estructural y se adapta tanto a drones ligeros como a cazas pesados.',
      'No requiere electricidad y funciona únicamente con gravedad.',
      'Despega los aviones verticalmente sin recorrer la cubierta.',
      'Reduce la velocidad de despegue a 10 nudos mediante imanes en las alas.',
    ],
    correctIndex: 0,
    explanation:
      'El motor lineal de inducción ajusta el empuje instante a instante a lo largo de la carrera, evitando golpes de aceleración bruscos del vapor y alargando la vida útil de las células embarcadas.',
  },
  {
    id: 'q-diag-burke-power',
    domain: 'ship',
    vehicleId: 'arleigh-burke-flight-iii',
    question:
      '[Reto de Diagnóstico] Durante pruebas de mar en un Arleigh Burke Flight III, el radar AN/SPY-6(V)1 reduce su potencia por alarma térmica y caída de tensión en bus. ¿Qué subsistema de soporte debes inspeccionar primero?',
    options: [
      'La planta eléctrica de 12 MW (4,160 V) y el circuito duplicado de enfriamiento líquido.',
      'Los tubos lanzatorpedos Mk 32 de babor y el sistema RAST del hangar.',
      'El domo acústico de proa AN/SQS-53C.',
      'Las escotillas de lanzamiento vertical del bloque popa Mk 41 VLS.',
    ],
    correctIndex: 0,
    explanation:
      'El Flight III introdujo tres generadores de 4 MW en red de 4,160 V y duplicó su capacidad de refrigeración específicamente para sostener la densidad energética del radar GaN AN/SPY-6(V)1.',
  },
  {
    id: 'q-diag-u2-artumu',
    domain: 'artumu',
    vehicleId: 'u2s-dragon-lady',
    question:
      '[Reto de Diagnóstico] En una salida simulada bajo fuerte jamming electrónico (CetuMu), el modelo ARTUμ deja de emitir con el radar SAR y cambia a PASSIVE_ESM. ¿Qué término de su función de valor explica esta decisión?',
    options: [
      'La búsqueda MCTS detectó que la exposición RF elevaba el riesgo de enganche SAM frente a la baja probabilidad de detección bajo interferencia.',
      'Se quedó sin memoria RAM en el tren biciclo central.',
      'El piloto apagó los reactores F118 en vuelo estratosférico.',
      'AlphaZero bloqueó el enlace satelital Senior Span por falta de reglas de ajedrez.',
    ],
    correctIndex: 0,
    explanation:
      'ARTUμ pondera el "lado bueno" (valor esperado de detección) contra el "lado oscuro" (riesgo de pérdida del U-2S). Cuando el jamming degrada la ganancia SAR y las amenazas SAM están cerca, MCTS favorece PASSIVE_ESM o EMCON.',
  },
  {
    id: 'q-heli-apache-longbow',
    domain: 'helicopter',
    vehicleId: 'ah64e-apache-guardian',
    question:
      '¿Qué ventaja táctica aporta situar el radar milimétrico AN/APG-78 Longbow por encima del rotor principal del AH-64E Apache?',
    options: [
      'Permite asomar únicamente el radomo sobre árboles o crestas (desenfilada) para escanear blindados sin exponer el fuselaje.',
      'Sirve como paracaídas auxiliar si se detienen los turboejes T700.',
      'Elimina la necesidad del rotor antipares de cola en X.',
      'Aumenta la velocidad máxima del helicóptero a Mach 1.5.',
    ],
    correctIndex: 0,
    explanation:
      'Al ubicarse por encima del disco rotor, el Longbow escanea todo el sector enemigo en banda milimétrica Ka manteniendo ocultos los motores y la cabina detrás del terreno.',
  },
  {
    id: 'q-heli-uh60-dry',
    domain: 'helicopter',
    vehicleId: 'uh60m-black-hawk',
    question:
      '¿Qué característica clave de supervivencia incorpora la transmisión principal y cabeza de rotor del UH-60M Black Hawk?',
    options: [
      'Cabeza elastomérica libre de lubricación y transmisión capaz de seguir girando más de 30 minutos sin presión de aceite tras daño en combate.',
      'Un reactor nuclear PWR bajo el piso de la cabina de tropa.',
      'Asientos eyectables hacia arriba a través de las palas en giro.',
      'Un solo rotor coaxial sin estabilizador trasero.',
    ],
    correctIndex: 0,
    explanation:
      'Los cojinetes elastoméricos eliminan la lubricación líquida en el buje del rotor y el recubrimiento de la caja reductora principal soporta >30 minutos de marcha en seco para evacuar una zona hostil.',
  },
  {
    id: 'q-missile-tomahawk',
    domain: 'missile',
    vehicleId: 'tomahawk-block-v',
    question:
      '¿Cómo logra el misil de crucero Tomahawk Block V volar a 30–50 m del suelo durante 1,600 km y mantener precisión métrica incluso si hay interferencia GPS?',
    options: [
      'Combinando navegación inercial (INS) corregida por perfil topográfico radar (TERCOM) y correlación óptica terminal (DSMAC).',
      'Mediante un cable de fibra óptica desenrollado desde el destructor Arleigh Burke.',
      'Siguiendo únicamente la estrella polar con un sextante mecánico.',
      'Usando el booster sólido Mk 106 encendido durante las 2 horas completas de vuelo.',
    ],
    correctIndex: 0,
    explanation:
      'El booster Mk 106 solo impulsa el despegue 12 segundos; después el turbofán F107 navega con INS + radioaltímetro TERCOM y cámara DSMAC, además de enlace satelital bidireccional UHF.',
  },
  {
    id: 'q-missile-meteor-ramjet',
    domain: 'missile',
    vehicleId: 'mbda-meteor-bvraam',
    question:
      '¿Por qué el misil aire-aire MBDA Meteor triplica la "Zona Sin Escape" (NEZ) frente a misiles de motor cohete sólido convencional?',
    options: [
      'Porque su estatorreactor regulable (TDR) quema combustible rico en boro con oxígeno del aire regulando el caudal hasta el impacto a >Mach 4.',
      'Porque vuela más lento que un avión comercial para no gastar energía.',
      'Porque no lleva buscador radar y se guía solo por sonido.',
      'Porque despliega alas de planeo sub-sónicas de 31 metros como el U-2S.',
    ],
    correctIndex: 0,
    explanation:
      'Mientras un cohete tradicional agota su propelente en pocos segundos y pierde velocidad al girar, el Ramjet TDR del Meteor modula el empuje durante todo el trayecto manteniendo energía cinética terminal supersónica.',
  },
];
