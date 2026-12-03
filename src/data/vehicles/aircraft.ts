import type { VehicleModel } from '../../types/engineering';

export const AIRCRAFT_VEHICLES: VehicleModel[] = [
  {
    id: 'u2s-dragon-lady',
    domain: 'aircraft',
    name: 'Lockheed U-2S "Dragon Lady"',
    designation: 'Reconocimiento Estratégico a Gran Altitud // Anfitrión ARTUμ',
    origin: 'Estados Unidos (Lockheed Skunk Works)',
    era: '1955 – Presente (Bloque U-2S modernizado)',
    role: 'Inteligencia, Vigilancia y Reconocimiento (ISR) estratosférico (>70,000 ft)',
    summary:
      'Aeronave estratosférica monomotor de alas de altísimo alargamiento (31.4 m) diseñada para planear al límite atmosférico ("Coffin Corner"). El 15 de diciembre de 2020 operó por primera vez en vuelo con el algoritmo ARTUμ en contenedores Kubernetes controlando el radar ASARS-2.',
    crew: '1 piloto humano ("Vudu" en prueba ARTUμ) + Agente IA ARTUμ en bahía de misión',
    dimensions: {
      length: '19.18 m',
      widthOrSpan: '31.39 m (envergadura)',
      heightOrDraft: '4.88 m',
      weightOrDisplacement: '18,140 kg (peso máx. despegue)',
    },
    powerplantSummary: '1x Turbofán General Electric F118-GE-101 (84.5 kN sin postcombustión)',
    keyDoctrine:
      'Operar por encima del techo de interceptores y defensas SAM convencionales manteniendo cobertura SAR, EO/IR y SIGINT continua durante 10–12 horas.',
    viewBox: '0 0 920 460',
    datumAxisY: 234,
    silhouettePaths: [
      'M 64 233 C 88 214, 145 210, 200 212 C 218 184, 272 184, 294 210 L 340 208 C 375 186, 515 186, 545 212 L 718 214 L 774 128 L 816 128 L 790 214 L 838 225 L 838 242 L 784 252 L 718 256 L 260 258 C 165 258, 92 248, 64 233 Z',
      'M 366 220 L 580 56 L 614 62 L 480 226 Z',
      'M 374 246 L 635 412 L 590 416 L 478 252 Z',
    ],
    ambientDetails: [
      { d: 'M 170 224 L 708 224 M 170 244 L 708 244', noFill: true, strokeWidth: 0.7 },
      { d: 'M 210 214 L 210 254 M 290 214 L 290 254 M 410 214 L 410 254 M 540 214 L 540 254 M 660 214 L 660 254', noFill: true, strokeWidth: 0.7 },
      { d: 'M 75 426 L 265 426 M 75 421 L 75 431 M 265 421 L 265 431', noFill: true, strokeWidth: 1, accent: true },
    ],
    artumuConnection:
      'El 15 de diciembre de 2020 (Beale AFB), un U-2S del 9th Reconnaissance Wing ejecutó el primer vuelo militar con IA operativa a bordo: ARTUμ controló el radar ASARS-2 mientras el piloto humano conservó el control de vuelo.',
    components: [
      {
        id: 'u2-nose-asars',
        code: 'U2-SEN-01',
        name: 'Radar SAR ASARS-2A (Cono de Proa)',
        subtitle: 'Antena ranurada estabilizada en 2 ejes dentro de radomo intercambiable',
        category: 'sensors',
        layer: 3,
        explodeOffset: { x: -128, y: -12 },
        labelAnchor: { x: 112, y: 233 },
        massSharePct: 8,
        materials: ['Radomo cuarzo-cianato dieléctrico', 'Antena planar aluminio-plata'],
        specs: [
          { label: 'Banda operativa', value: 'Banda X', unit: '(8-12 GHz)' },
          { label: 'Modos principales', value: 'SAR + GMTI', unit: 'Spot / Swath' },
          { label: 'Alcance oblicuo', value: '>160', unit: 'km' },
          { label: 'Resolución espacial', value: '<0.3', unit: 'm' },
        ],
        engineeringPrinciple:
          'Sintetiza una antena virtual de cientos de metros mediante la trayectoria del avión y ecos coherentes de fase Doppler, penetrando nubes densas para generar mapas de alta resolución y rastrear vehículos móviles (GMTI).',
        tacticalRole:
          'Detecta lanzadores móviles de misiles (TEL) desde espacio aéreo permisivo. Fue el sensor gobernado directamente por ARTUμ en vuelo.',
        dependencies: ['u2-artumu-core', 'u2-dorsal-satcom', 'u2-fuselage'],
        artumuRelevance:
          'En la misión del 15/12/2020, ARTUμ recibió autoridad autónoma sobre el barrido y modo del radar ASARS-2 para cazar lanzadores enemigos sin saturar al piloto.',
        svgPaths: [
          {
            d: 'M 62 233 C 76 215, 118 211, 168 213 L 168 254 C 118 256, 76 249, 62 233 Z',
            fillOpacity: 0.25,
            strokeWidth: 1.7,
            accent: true,
          },
          {
            d: 'M 102 221 L 138 219 L 138 247 L 102 245 Z',
            fillOpacity: 0.4,
            strokeWidth: 1.2,
          },
          {
            d: 'M 110 226 L 130 226 M 110 233 L 130 233 M 110 240 L 130 240 M 148 214 L 148 253',
            noFill: true,
            strokeWidth: 1,
          },
        ],
      },
      {
        id: 'u2-cockpit',
        code: 'U2-CRW-02',
        name: 'Cabina Presurizada & Cúpula Estratosférica',
        subtitle: 'Cúpula abatible térmica con pantallas MFD y coordinación Humano-Máquina',
        category: 'structure',
        layer: 2,
        explodeOffset: { x: -65, y: -96 },
        labelAnchor: { x: 235, y: 196 },
        massSharePct: 5,
        materials: ['Policarbonato estirado doble capa', 'Marco aleación magnesio', 'Traje S1034'],
        specs: [
          { label: 'Altitud cabina', value: '29,000', unit: 'ft presurizados' },
          { label: 'Pre-respiración O₂', value: '60', unit: 'min previos' },
          { label: 'Pantallas', value: '3× MFD', unit: 'estado ARTUμ' },
        ],
        engineeringPrinciple:
          'Sostiene un diferencial de presión seguro a 21 km de altitud manteniendo aire seco contra congelación de vidrios. Su aviónica digital muestra en tiempo real qué modos de sensor ejecuta la IA ARTUμ.',
        tacticalRole:
          'Permite al piloto ("Vudu") gobernar la aeronave y vigilar amenazas aire-aire mientras delega el sensor SAR.',
        dependencies: ['u2-ejection-seat', 'u2-artumu-core', 'u2-fuselage'],
        artumuRelevance:
          'Materializa el paradigma Human-Machine Teaming: autoridad de vuelo humana + supervisión visual del copiloto IA.',
        svgPaths: [
          {
            d: 'M 186 213 C 204 182, 268 180, 294 212 Z',
            fillOpacity: 0.25,
            strokeWidth: 1.6,
          },
          {
            d: 'M 205 212 L 222 189 M 248 186 L 254 212 M 192 214 L 278 214',
            noFill: true,
            strokeWidth: 1,
          },
        ],
      },
      {
        id: 'u2-ejection-seat',
        code: 'U2-SAF-03',
        name: 'Asiento Eyectable Lockheed 0-0 & Soporte Vital O₂',
        subtitle: 'Sistema pirotécnico adaptado al traje de presión total S1034 y oxígeno líquido',
        category: 'power_defense',
        layer: 2,
        explodeOffset: { x: -32, y: -135 },
        labelAnchor: { x: 238, y: 225 },
        massSharePct: 4,
        materials: ['Titanio forjado', 'Botellas LOX criogénico', 'Paracaídas estabilizador'],
        specs: [
          { label: 'Envolvente eyección', value: '0 – 70,000+', unit: 'ft altitud' },
          { label: 'Oxígeno líquido', value: '10+ L', unit: 'autonomía >12 h' },
          { label: 'Apertura paracaídas', value: 'Barométrica', unit: 'descenso <15k ft' },
        ],
        engineeringPrinciple:
          'En una eyección estratosférica a -56 °C y vacío casi total, un paracaídas estabilizador frena la caída libre sin desplegar la campana principal hasta descender por debajo de 15,000 pies para evitar hipoxia y congelación.',
        tacticalRole:
          'Garantiza supervivencia del piloto ante despresurización o impacto a máxima altitud.',
        dependencies: ['u2-cockpit', 'u2-fuselage'],
        svgPaths: [
          {
            d: 'M 222 204 L 246 204 L 254 238 L 220 238 Z',
            fillOpacity: 0.34,
            strokeWidth: 1.4,
          },
          {
            d: 'M 226 206 L 238 206 L 242 232 L 226 232 Z',
            noFill: true,
            strokeWidth: 1,
          },
        ],
      },
      {
        id: 'u2-artumu-core',
        code: 'U2-AI-04',
        name: 'Clúster Kubernetes & Módulo IA ARTUμ',
        subtitle: 'Contenedores de inferencia MuZero con aislamiento lógico DO-178',
        category: 'avionics_ai',
        layer: 2,
        explodeOffset: { x: 8, y: -115 },
        labelAnchor: { x: 325, y: 228 },
        massSharePct: 5,
        materials: ['Chasis rugerizado VPX 3U', 'GPUs embebidas', 'Bus óptico MIL-STD'],
        specs: [
          { label: 'Orquestación', value: 'Kubernetes', unit: 'nodos embarcados' },
          { label: 'Algoritmo núcleo', value: 'MuZero + MCTS', unit: 'PUCT' },
          { label: 'Entrenamiento', value: '>500,000', unit: 'simulaciones' },
          { label: 'Aislamiento vuelo', value: 'Air-gap lógico', unit: 'sin mando superficies' },
        ],
        engineeringPrinciple:
          'Ejecuta microservicios contenedores sobre hardware militar legado. Las redes neuronales de MuZero (Representación, Dinámica y Predicción) planifican decisiones del radar en espacio latente totalmente aisladas de los buses primarios de vuelo.',
        tacticalRole:
          'Opera el radar autónomamente para localizar lanzadores SAM simulados equilibrando detección frente a supervivencia.',
        dependencies: ['u2-nose-asars', 'u2-cockpit', 'u2-dorsal-satcom'],
        artumuRelevance:
          'Núcleo computacional del experimento U-2 Federal Laboratory (diciembre 2020).',
        svgPaths: [
          {
            d: 'M 296 215 L 362 215 L 362 243 L 296 243 Z',
            fillOpacity: 0.36,
            strokeWidth: 1.8,
            accent: true,
          },
          {
            d: 'M 304 222 L 354 222 M 304 229 L 354 229 M 304 236 L 340 236 M 315 215 L 315 243 M 338 215 L 338 243',
            noFill: true,
            strokeWidth: 1.1,
            accent: true,
          },
        ],
      },
      {
        id: 'u2-dorsal-satcom',
        code: 'U2-COM-05',
        name: 'Cúpula Dorsal SATCOM "Senior Span"',
        subtitle: 'Carenado espinal con antena parabólica estabilizada banda Ku/Ka BLOS',
        category: 'avionics_ai',
        layer: 3,
        explodeOffset: { x: 45, y: -130 },
        labelAnchor: { x: 445, y: 196 },
        massSharePct: 6,
        materials: ['Radomo Kevlar-cuarzo baja pérdida', 'Cardán servocontrolado 2 ejes'],
        specs: [
          { label: 'Frecuencias', value: 'Banda Ku / Ka', unit: 'BLOS' },
          { label: 'Tasa enlace', value: '274+', unit: 'Mbps' },
          { label: 'Longitud carenado', value: '5.4', unit: 'm dorsal' },
        ],
        engineeringPrinciple:
          'Aloja un reflector parabólico direccionado mecánicamente que compensa el alabeo y cabeceo del avión para sostener enlace continuo hacia satélites geoestacionarios y estaciones terrestres DCGS.',
        tacticalRole:
          'Transmite en tiempo real mapas SAR, inteligencia electrónica y telemetría de sensores.',
        dependencies: ['u2-artumu-core', 'u2-qbay'],
        svgPaths: [
          {
            d: 'M 332 210 C 362 184, 512 184, 550 211 Z',
            fillOpacity: 0.24,
            strokeWidth: 1.6,
          },
          {
            d: 'M 418 197 A 22 9 0 1 0 462 197 A 22 9 0 1 0 418 197 M 440 188 L 440 208',
            noFill: true,
            strokeWidth: 1.1,
          },
        ],
      },
      {
        id: 'u2-qbay',
        code: 'U2-PAY-06',
        name: 'Bahía Q Ventral (Cámara Multiespectral SYERS-2C)',
        subtitle: 'Compartimento presurizado con ventanas de zafiro para sensores EO/IR de 7 bandas',
        category: 'sensors',
        layer: 1,
        explodeOffset: { x: -35, y: 105 },
        labelAnchor: { x: 340, y: 256 },
        massSharePct: 10,
        materials: ['Ventanas zafiro/germanio', 'Aislamiento térmico MLI', 'Montura giroestabilizada'],
        specs: [
          { label: 'Capacidad Q-Bay', value: '2,268', unit: 'kg máx.' },
          { label: 'Bandas espectrales', value: '7 bandas', unit: 'VNIR / SWIR / MWIR' },
          { label: 'Control térmico', value: 'Presurizado', unit: 'a 29k ft eq.' },
        ],
        engineeringPrinciple:
          'Telescopios de gran distancia focal compensan automáticamente vibraciones de fuselaje y refracción atmosférica capturando espectros visibles e infrarrojos que revelan camuflaje y calor residual de motores.',
        tacticalRole:
          'Valida visualmente blancos localizados previamente por el radar ASARS-2 o SIGINT.',
        dependencies: ['u2-fuselage', 'u2-artumu-core', 'u2-dorsal-satcom'],
        svgPaths: [
          {
            d: 'M 278 244 L 404 244 L 404 268 L 292 268 Z',
            fillOpacity: 0.28,
            strokeWidth: 1.5,
          },
          {
            d: 'M 314 256 A 8 8 0 1 0 330 256 A 8 8 0 1 0 314 256 M 356 256 A 8 8 0 1 0 372 256 A 8 8 0 1 0 356 256',
            fillOpacity: 0.35,
            strokeWidth: 1.2,
          },
        ],
      },
      {
        id: 'u2-superpods',
        code: 'U2-EW-07',
        name: 'Contenedores Subalares "Superpods" (SIGINT / ELINT)',
        subtitle: 'Góndolas alares gemelas para receptores pasivos de emisiones y alerta radar',
        category: 'sensors',
        layer: 3,
        explodeOffset: { x: 25, y: 95 },
        labelAnchor: { x: 505, y: 332 },
        massSharePct: 6,
        materials: ['Compuestos epoxi-fibra vidrio', 'Arreglos interferométricos banda ancha'],
        specs: [
          { label: 'Longitud pod', value: '8.7', unit: 'm cada uno' },
          { label: 'Capacidad carga', value: '~680', unit: 'kg/pod' },
          { label: 'Función clave', value: 'ESM / ELINT', unit: 'geolocalización pasiva' },
        ],
        engineeringPrinciple:
          'Miden la diferencia de tiempo y fase de llegada (TDOA/FDOA) de pulsos radar enemigos entre ambas alas separadas varios metros, triangulando emisores hostiles en absoluto silencio electromagnético.',
        tacticalRole:
          'Alimenta con pistas pasivas de radares SAM la matriz de observación de sistemas como ARTUμ.',
        dependencies: ['u2-wings', 'u2-artumu-core'],
        svgPaths: [
          {
            d: 'M 442 132 C 455 124, 520 124, 536 132 C 520 140, 455 140, 442 132 Z',
            fillOpacity: 0.3,
            strokeWidth: 1.4,
          },
          {
            d: 'M 455 334 C 470 325, 545 325, 565 334 C 545 343, 470 343, 455 334 Z',
            fillOpacity: 0.3,
            strokeWidth: 1.4,
          },
        ],
      },
      {
        id: 'u2-wings',
        code: 'U2-WNG-08',
        name: 'Alas de Gran Alargamiento (31.4 m) & Flaps/Spoilers',
        subtitle: 'Superficie alar húmeda tipo planeador con atenuación automática de ráfagas',
        category: 'structure',
        layer: 1,
        explodeOffset: { x: 0, y: -78 },
        labelAnchor: { x: 515, y: 120 },
        massSharePct: 21,
        materials: ['Largueros aluminio-litio 2090', 'Revestimiento fresado químicamente', 'Carbono'],
        specs: [
          { label: 'Envergadura', value: '31.39', unit: 'm' },
          { label: 'Relación aspecto', value: '10.6', unit: ':1' },
          { label: 'Combustible alar', value: '~11,100', unit: 'L totales' },
          { label: 'Techo estratosférico', value: '>21,300', unit: 'm (70k+ ft)' },
        ],
        engineeringPrinciple:
          'Minimiza la resistencia inducida por vórtices de punta alar en aire con solo 7% de densidad superficial. Los alerones y flaps se deflectan coordinadamente ("gust load alleviation") para reducir esfuerzos de flexión en turbulencia.',
        tacticalRole:
          'Permite volar durante media jornada a altitudes inalcanzables para la mayoría de interceptores.',
        dependencies: ['u2-fuselage', 'u2-superpods', 'u2-bicycle-gear'],
        svgPaths: [
          {
            d: 'M 365 218 L 578 52 L 614 58 L 484 222 Z',
            fillOpacity: 0.2,
            strokeWidth: 1.5,
          },
          {
            d: 'M 374 246 L 638 416 L 594 420 L 478 250 Z',
            fillOpacity: 0.2,
            strokeWidth: 1.5,
          },
          {
            d: 'M 412 184 L 560 72 M 450 202 L 588 74 M 425 276 L 585 385 M 462 262 L 608 395',
            noFill: true,
            strokeWidth: 0.85,
          },
          {
            d: 'M 552 84 L 594 64 L 605 70 L 560 92 M 574 378 L 620 406 L 604 412 L 562 385',
            noFill: true,
            strokeWidth: 1,
          },
        ],
      },
      {
        id: 'u2-fuselage',
        code: 'U2-STR-09',
        name: 'Fuselaje Monocasco Ultraligero & Tanques Centrales',
        subtitle: 'Estructura tubular sometida a tracción con refuerzos de titanio en mamparos',
        category: 'structure',
        layer: 0,
        explodeOffset: { x: 0, y: 0 },
        labelAnchor: { x: 430, y: 234 },
        massSharePct: 12,
        materials: ['Aluminio-litio aeroespacial', 'Titanio Ti-6Al-4V en herrajes alares'],
        specs: [
          { label: 'Longitud fuselaje', value: '19.18', unit: 'm' },
          { label: 'Factor carga diseño', value: '+2.5 / -1.0', unit: 'G (ultraligero)' },
          { label: 'Combustible JPTS', value: 'Bajo punto', unit: 'congelación (-60°C)' },
        ],
        engineeringPrinciple:
          'Diseñado con margen estructural ajustado como un planeador motorizado para ahorrar cada kilogramo posible: emplea combustible especial JPTS de baja volatilidad y aditivos anticongelantes para 70,000 ft.',
        tacticalRole:
          'Integra en un perfil aerodinámico mínimo los sensores, el módulo ARTUμ y el turbofán.',
        dependencies: ['u2-wings', 'u2-f118-engine', 'u2-empennage'],
        svgPaths: [
          {
            d: 'M 168 213 L 718 214 L 718 254 L 168 254 Z',
            fillOpacity: 0.14,
            strokeWidth: 1.5,
          },
          {
            d: 'M 190 222 L 690 222 M 190 245 L 690 245',
            noFill: true,
            strokeWidth: 0.85,
          },
        ],
      },
      {
        id: 'u2-f118-engine',
        code: 'U2-PRP-10',
        name: 'Turbofán GE F118-GE-101 & Tomas Laterales',
        subtitle: 'Derivado sin postcombustión del F110 con compresor optimizado para aire tenue',
        category: 'propulsion',
        layer: 1,
        explodeOffset: { x: 105, y: 42 },
        labelAnchor: { x: 585, y: 234 },
        massSharePct: 13,
        materials: ['Superaleaciones monocristalinas Inconel', 'Titanio en fan y compresor'],
        specs: [
          { label: 'Empuje estático', value: '84.5', unit: 'kN' },
          { label: 'Derivación (bypass)', value: '0.76', unit: ':1' },
          { label: 'Generación eléctrica', value: 'Doble bus', unit: 'alta potencia ISR' },
        ],
        engineeringPrinciple:
          'Preserva flujo másico estable en aire estratosférico enrarecido evitando pérdida de compresor (surge/flameout) y genera abundante energía eléctrica para refrigerar e iluminar radares ASARS-2 y nodos de IA.',
        tacticalRole:
          'Combina menor peso que el viejo J75 con 16% más autonomía operativa.',
        dependencies: ['u2-fuselage', 'u2-artumu-core'],
        svgPaths: [
          {
            d: 'M 408 220 L 456 218 L 456 248 L 408 246 Z',
            fillOpacity: 0.24,
            strokeWidth: 1.3,
          },
          {
            d: 'M 456 218 L 692 220 L 714 246 L 456 248 Z',
            fillOpacity: 0.3,
            strokeWidth: 1.6,
          },
          {
            d: 'M 482 220 L 482 246 M 508 220 L 508 246 M 542 220 L 542 246 M 586 221 L 586 245 M 635 221 L 635 245 M 672 222 L 672 244',
            noFill: true,
            strokeWidth: 1.1,
          },
        ],
      },
      {
        id: 'u2-bicycle-gear',
        code: 'U2-LND-11',
        name: 'Tren Biciclo Central & Patines "Pogo" Desechables',
        subtitle: 'Bogie principal doble en línea, rueda de cola y soportes alares que caen al despegar',
        category: 'propulsion',
        layer: 1,
        explodeOffset: { x: -18, y: 125 },
        labelAnchor: { x: 265, y: 288 },
        massSharePct: 3,
        materials: ['Acero maraging 300M', 'Neumáticos de alta presión', 'Patines de aluminio'],
        specs: [
          { label: 'Configuración', value: 'Biciclo en tándem', unit: 'ahorro peso' },
          { label: 'Patines Pogo', value: 'Desprendibles', unit: 'al despegar' },
          { label: 'Aterrizaje', value: 'Coche persecución', unit: 'guía por radio' },
        ],
        engineeringPrinciple:
          'Al eliminar un tren triciclo pesado bajo las alas delgadas, ahorra cientos de kilogramos estructurales; al aterrizar, el ala cae suavemente sobre punteras reforzadas de titanio.',
        tacticalRole:
          'Permite llevar mayor volumen de combustible y carga útil en lugar de pozos de tren en las alas.',
        dependencies: ['u2-fuselage', 'u2-wings'],
        svgPaths: [
          {
            d: 'M 254 254 L 254 282 M 266 254 L 266 282',
            noFill: true,
            strokeWidth: 1.8,
          },
          {
            d: 'M 238 286 A 10 10 0 1 0 258 286 A 10 10 0 1 0 238 286 M 262 286 A 10 10 0 1 0 282 286 A 10 10 0 1 0 262 286',
            fillOpacity: 0.35,
            strokeWidth: 1.5,
          },
          {
            d: 'M 712 254 L 722 272 M 716 276 A 6 6 0 1 0 728 276 A 6 6 0 1 0 716 276',
            fillOpacity: 0.35,
            strokeWidth: 1.3,
          },
          {
            d: 'M 565 118 L 565 148 M 558 148 L 572 148 M 560 364 L 560 392 M 553 392 L 567 392',
            noFill: true,
            dashed: true,
            strokeWidth: 1.2,
          },
        ],
      },
      {
        id: 'u2-empennage',
        code: 'U2-CTL-12',
        name: 'Empenaje Vertical, Timón & Estabilizador Horizontal',
        subtitle: 'Deriva alta de perfil laminar y aerofrenos laterales en fuselaje trasero',
        category: 'structure',
        layer: 2,
        explodeOffset: { x: 145, y: -55 },
        labelAnchor: { x: 778, y: 175 },
        massSharePct: 7,
        materials: ['Paneles nido de abeja Kevlar-aluminio', 'Actuadores hidráulicos duales'],
        specs: [
          { label: 'Área deriva', value: '5.8', unit: 'm²' },
          { label: 'Margen Coffin Corner', value: '~10', unit: 'kt IAS a 70k ft' },
          { label: 'Aerofrenos', value: 'Doble compuerta', unit: 'lateral trasera' },
        ],
        engineeringPrinciple:
          'Mantiene autoridad direccional a velocidades indicadas bajas (~110 kt IAS) compensando el enorme momento de inercia de las alas de 31 metros, mientras los aerofrenos permiten descender desde la estratosfera sin superar Mach límite.',
        tacticalRole:
          'Estabiliza la plataforma para mantener coherencia de fase en pasadas radar SAR.',
        dependencies: ['u2-fuselage', 'u2-cockpit'],
        svgPaths: [
          {
            d: 'M 716 214 L 774 126 L 816 126 L 788 214 Z',
            fillOpacity: 0.24,
            strokeWidth: 1.6,
          },
          {
            d: 'M 776 130 L 796 210 M 734 222 L 838 225 L 838 242 L 734 246 Z',
            noFill: true,
            strokeWidth: 1.2,
          },
          {
            d: 'M 744 224 L 838 226 L 838 242 L 744 244 Z',
            fillOpacity: 0.22,
            strokeWidth: 1.4,
          },
        ],
      },
    ],
  },
  {
    id: 'f22a-raptor',
    domain: 'aircraft',
    name: 'Lockheed Martin F-22A Raptor',
    designation: 'Caza de Superioridad Aérea de 5.ª Generación',
    origin: 'Estados Unidos (Lockheed Martin / Boeing)',
    era: '2005 – Presente',
    role: 'Dominio aéreo total mediante sigilo VLO, supercrucero y fusión de sensores',
    summary:
      'Caza bimotor diseñado integralmente para baja observabilidad (VLO), vuelo supersónico sostenido sin postcombustión a Mach 1.82, vectorización de empuje 2D, bodegas internas de armamento y fusión de sensores centralizada.',
    crew: '1 piloto',
    dimensions: {
      length: '18.92 m',
      widthOrSpan: '13.56 m',
      heightOrDraft: '5.08 m',
      weightOrDisplacement: '38,000 kg (peso máx. despegue)',
    },
    powerplantSummary: '2x Turbofanes Pratt & Whitney F119-PW-100 (156 kN c/u con postcombustión)',
    keyDoctrine:
      'First-Look, First-Shot, First-Kill: detectar y derribar amenazas BVR antes de que sus radares logren distinguir al Raptor del ruido térmico.',
    viewBox: '0 0 920 460',
    datumAxisY: 236,
    silhouettePaths: [
      'M 64 242 L 178 214 L 222 184 C 258 176, 305 186, 336 212 L 480 210 L 620 120 L 682 122 L 664 214 L 774 218 L 774 256 L 664 260 L 688 336 L 615 336 L 478 264 L 182 260 Z',
      'M 366 214 L 542 92 L 605 102 L 515 216 Z',
      'M 368 258 L 548 378 L 608 366 L 518 256 Z',
    ],
    ambientDetails: [
      { d: 'M 178 216 L 196 226 L 214 216 L 232 226 L 250 216', noFill: true, strokeWidth: 0.75 },
      { d: 'M 420 236 L 675 236', noFill: true, dashed: true, strokeWidth: 0.7 },
      { d: 'M 75 426 L 265 426 M 75 421 L 75 431 M 265 421 L 265 431', noFill: true, strokeWidth: 1, accent: true },
    ],
    components: [
      {
        id: 'f22-radome-apg77',
        code: 'F22-SEN-01',
        name: 'Radomo Cincelado & Radar AESA AN/APG-77(V)1',
        subtitle: 'Matriz activa de ~1,956 módulos T/R GaAs inclinada hacia arriba para minimizar RCS',
        category: 'sensors',
        layer: 3,
        explodeOffset: { x: -130, y: -10 },
        labelAnchor: { x: 122, y: 239 },
        massSharePct: 5,
        materials: ['Radomo pasabanda selectivo', 'Arseniuro de Galio (GaAs)', 'Disipación líquida'],
        specs: [
          { label: 'Módulos T/R', value: '~1,956', unit: 'elementos activos' },
          { label: 'Conmutación de haz', value: '<1', unit: 'μs' },
          { label: 'Modo LPI', value: 'Salto banda', unit: 'baja intercepción' },
        ],
        engineeringPrinciple:
          'Al inclinar el plato plano AESA y cubrirlo con un radomo selectivo en frecuencia, las ondas radar enemigas fuera de banda se reflejan hacia arriba en lugar de regresar al emisor, mientras los módulos GaAs generan haces ágiles que imitan ruido térmico.',
        tacticalRole:
          'Detecta objetivos a >200 km sin alertar a los receptores RWR adversarios y realiza ataques electrónicos focalizados.',
        dependencies: ['f22-cip', 'f22-alr94-ew'],
        artumuRelevance:
          'Demuestra cómo los arreglos AESA ágiles permiten conmutación instantánea de haces gestionable por políticas de IA.',
        svgPaths: [
          {
            d: 'M 62 242 L 178 214 L 178 260 L 62 244 Z',
            fillOpacity: 0.25,
            strokeWidth: 1.7,
            accent: true,
          },
          {
            d: 'M 142 220 L 166 220 L 166 254 L 142 254 Z',
            fillOpacity: 0.42,
            strokeWidth: 1.3,
          },
          {
            d: 'M 147 226 L 161 226 M 147 233 L 161 233 M 147 240 L 161 240 M 147 247 L 161 247',
            noFill: true,
            strokeWidth: 1,
          },
        ],
      },
      {
        id: 'f22-alr94-ew',
        code: 'F22-EW-02',
        name: 'Sistema Pasivo ESM/RWR AN/ALR-94',
        subtitle: '+30 antenas conformadas en bordes de ataque para triangulación pasiva de emisores',
        category: 'sensors',
        layer: 3,
        explodeOffset: { x: -95, y: 78 },
        labelAnchor: { x: 185, y: 262 },
        massSharePct: 3,
        materials: ['Antenas espirales impresas en bordes', 'Receptores superheterodinos digitales'],
        specs: [
          { label: 'Cobertura azimut', value: '360°', unit: 'esférica pasiva' },
          { label: 'Sensores conformados', value: '30+', unit: 'aperturas en célula' },
          { label: 'Alcance escucha', value: '>460', unit: 'km (emisores radar)' },
        ],
        engineeringPrinciple:
          'Escucha emisiones radar hostiles a distancias muy superiores al alcance efectivo del radar propio, señalando al APG-77 una ventana estrecha ("cueing") para confirmar el blanco con un único barrido LPI.',
        tacticalRole:
          'Permite combatir manteniendo silencio radar casi absoluto hasta la fase terminal.',
        dependencies: ['f22-cip', 'f22-radome-apg77'],
        svgPaths: [
          {
            d: 'M 164 252 L 222 252 L 222 262 L 164 262 Z',
            fillOpacity: 0.34,
            strokeWidth: 1.4,
            accent: true,
          },
          {
            d: 'M 480 124 L 548 88 L 555 96 L 488 132 M 482 344 L 552 380 L 558 372 L 490 338',
            fillOpacity: 0.35,
            strokeWidth: 1.2,
          },
        ],
      },
      {
        id: 'f22-cockpit-aces',
        code: 'F22-CRW-03',
        name: 'Cúpula Dorada ITO, HUD & Asiento ACES II',
        subtitle: 'Cabina monolítica sin arco frontal tratada con óxido de indio-estaño anti-radar',
        category: 'avionics_ai',
        layer: 2,
        explodeOffset: { x: -55, y: -108 },
        labelAnchor: { x: 245, y: 194 },
        massSharePct: 5,
        materials: ['Policarbonato monolítico', 'Recubrimiento ITO/oro', '6× AMLCD color'],
        specs: [
          { label: 'Reducción RCS cúpula', value: 'Capa conductiva', unit: 'reflejo controlado' },
          { label: 'Asiento eyectable', value: 'ACES II', unit: '0 – 600+ kt' },
          { label: 'Pantallas', value: '6 LCD + HUD', unit: 'fusión total' },
        ],
        engineeringPrinciple:
          'El revestimiento metálico microscópico de oro/ITO vuelve a la cúpula opaca a las ondas radar de banda X para evitar rebotes en el casco y mamparos metálicos del piloto, manteniendo transparencia óptica visible.',
        tacticalRole:
          'Presenta imagen táctica unificada con simbología de amenazas fusionadas.',
        dependencies: ['f22-cip', 'f22-airframe-wings'],
        svgPaths: [
          {
            d: 'M 182 214 C 208 174, 294 174, 336 212 Z',
            fillOpacity: 0.28,
            strokeWidth: 1.6,
          },
          {
            d: 'M 225 190 L 248 190 L 254 214 L 224 214 Z',
            fillOpacity: 0.35,
            strokeWidth: 1.2,
          },
          {
            d: 'M 198 205 L 214 196 L 214 212',
            noFill: true,
            strokeWidth: 1.2,
          },
        ],
      },
      {
        id: 'f22-cip',
        code: 'F22-AVN-04',
        name: 'Procesadores Integrados CIP (Fusión de Sensores)',
        subtitle: 'Supercomputadora modular refrigerada por líquido con backplane óptico',
        category: 'avionics_ai',
        layer: 2,
        explodeOffset: { x: -12, y: -115 },
        labelAnchor: { x: 325, y: 224 },
        massSharePct: 4,
        materials: ['Módulos SEM-E refrigerados', 'Fibra óptica alta velocidad'],
        specs: [
          { label: 'Código fuente', value: '~1.7M líneas', unit: 'Ada / C++' },
          { label: 'Capacidad proceso', value: '10.5+ GIPS', unit: 'arquitectura tolerante' },
          { label: 'Fusión sensores', value: 'APG-77 + ALR-94', unit: 'pista única' },
        ],
        engineeringPrinciple:
          'Correlaciona en un núcleo único los ecos AESA, detecciones pasivas ALR-94, alertas misilísticas AAR-56 y enlace intra-vuelo IFDL para presentar una sola entidad verificada por cada aeronave enemiga.',
        tacticalRole:
          'Reduce radicalmente la carga cognitiva del piloto en combates supersónicos contra múltiples blancos.',
        dependencies: ['f22-radome-apg77', 'f22-alr94-ew', 'f22-cockpit-aces'],
        svgPaths: [
          {
            d: 'M 278 218 L 342 218 L 342 240 L 278 240 Z',
            fillOpacity: 0.36,
            strokeWidth: 1.7,
            accent: true,
          },
          {
            d: 'M 288 224 L 332 224 M 288 232 L 332 232 M 300 218 L 300 240 M 320 218 L 320 240',
            noFill: true,
            strokeWidth: 1,
          },
        ],
      },
      {
        id: 'f22-m61a2-vulcan',
        code: 'F22-GUN-05',
        name: 'Cañón Rotativo M61A2 Vulcan (20 mm) & Compuerta Oculta',
        subtitle: 'Gatling de 6 tubos aligerado con puerta rápida en raíz alar derecha',
        category: 'armament',
        layer: 3,
        explodeOffset: { x: 18, y: -135 },
        labelAnchor: { x: 378, y: 204 },
        massSharePct: 3,
        materials: ['Tubos de acero aligerados', 'Compuerta diente de sierra RAM'],
        specs: [
          { label: 'Cadencia disparo', value: '6,000', unit: 'disparos/min' },
          { label: 'Munición interna', value: '480', unit: 'proyectiles 20×102 mm' },
          { label: 'Peso M61A2', value: '91.6', unit: 'kg (-20% vs A1)' },
        ],
        engineeringPrinciple:
          'Permanece oculto tras una compuerta sellada en el encastre alar para preservar el sigilo radar; al apretar el gatillo, un actuador abre la tapa en décimas de segundo para disparar ráfagas de 100 disparos por segundo.',
        tacticalRole:
          'Arma de última instancia en combate cercano (dogfight) o cuando las bodegas de misiles están agotadas.',
        dependencies: ['f22-cip', 'f22-airframe-wings'],
        svgPaths: [
          {
            d: 'M 352 204 L 408 204 L 408 218 L 352 218 Z',
            fillOpacity: 0.32,
            strokeWidth: 1.4,
            accent: true,
          },
          {
            d: 'M 332 209 L 360 209 M 336 213 L 360 213',
            noFill: true,
            strokeWidth: 1.5,
          },
        ],
      },
      {
        id: 'f22-sduct-intakes',
        code: 'F22-INT-06',
        name: 'Tomas Caret & Conductos Serpentinos S-Duct',
        subtitle: 'Admisión en diamante que oculta al 100% los álabes del compresor al radar',
        category: 'structure',
        layer: 1,
        explodeOffset: { x: -45, y: 98 },
        labelAnchor: { x: 335, y: 252 },
        massSharePct: 9,
        materials: ['Compuestos carbono-bismaleimida', 'Revestimiento interno RAM'],
        specs: [
          { label: 'Geometría entrada', value: 'Caret fija', unit: 'sin rampas móviles' },
          { label: 'Ocultamiento fan', value: '100%', unit: 'línea visión nula' },
          { label: 'Separador capa límite', value: 'Diverter ranurado', unit: 'pasivo' },
        ],
        engineeringPrinciple:
          'Las palas giratorias de un reactor generan un retorno Doppler masivo. Al curvar el conducto en forma de "S" recubierta de material absorbente, las ondas radar incidentes sufren múltiples reflexiones disipándose antes de alcanzar el motor.',
        tacticalRole:
          'Mantiene firma frontal ultrabaja desde velocidades subsónicas hasta Mach 2.25.',
        dependencies: ['f22-f119-engines', 'f22-airframe-wings'],
        svgPaths: [
          {
            d: 'M 282 238 C 345 238, 405 224, 495 224 L 495 250 C 405 250, 345 258, 282 256 Z',
            fillOpacity: 0.24,
            strokeWidth: 1.5,
          },
          {
            d: 'M 282 238 L 296 228 L 296 258 L 282 256',
            noFill: true,
            strokeWidth: 1.4,
          },
        ],
      },
      {
        id: 'f22-fuel-cells',
        code: 'F22-FUE-07',
        name: 'Tanques Internos Estructurales & Receptáculo UARRSI',
        subtitle: 'Celdas de combustible autosellantes y puerto dorsal de reabastecimiento furtivo',
        category: 'power_defense',
        layer: 1,
        explodeOffset: { x: 25, y: -96 },
        labelAnchor: { x: 455, y: 215 },
        massSharePct: 16,
        materials: ['Aluminio-litio sellado', 'Compuertas dorsales enrasadas RAM'],
        specs: [
          { label: 'Combustible interno', value: '8,200', unit: 'kg (JP-8)' },
          { label: 'Inertización', value: 'Sistema OBIGGS', unit: 'nitrógeno antiexplosión' },
          { label: 'Reabastecimiento', value: 'Receptáculo boom', unit: 'con tapa furtiva' },
        ],
        engineeringPrinciple:
          'Un generador de gas inerte a bordo (OBIGGS) reemplaza el aire del espacio vacío de los tanques por nitrógeno conforme se consume combustible, previniendo explosiones por chispas o impactos.',
        tacticalRole:
          'Proporciona gran radio de combate sin usar tanques subalares externos que arruinarían el sigilo.',
        dependencies: ['f22-airframe-wings', 'f22-f119-engines'],
        svgPaths: [
          {
            d: 'M 365 212 L 492 212 L 492 232 L 365 232 Z',
            fillOpacity: 0.25,
            strokeWidth: 1.4,
          },
          {
            d: 'M 432 208 L 462 208 L 468 214 L 426 214 Z',
            fillOpacity: 0.4,
            strokeWidth: 1.2,
          },
        ],
      },
      {
        id: 'f22-side-bays',
        code: 'F22-WPN-08',
        name: 'Bodegas Laterales (2× AIM-9X Sidewinder)',
        subtitle: 'Compartimentos en mejillas laterales con brazo eyector inclinable',
        category: 'armament',
        layer: 2,
        explodeOffset: { x: -18, y: 118 },
        labelAnchor: { x: 358, y: 266 },
        massSharePct: 4,
        materials: ['Puertas carbono-titanio', 'Rail lanzador LAU-141/A articulado'],
        specs: [
          { label: 'Capacidad lateral', value: '2× AIM-9M/X', unit: 'uno por costado' },
          { label: 'Exposición cabeza IR', value: 'Rail articulado', unit: 'enganche previo' },
          { label: 'Apertura puerta', value: '<0.8', unit: 'segundos' },
        ],
        engineeringPrinciple:
          'El raíl pivota hacia afuera unos centímetros para que el buscador infrarrojo del AIM-9X adquiera el calor del blanco antes de soltar el misil y volver a cerrar la compuerta.',
        tacticalRole:
          'Brinda letalidad de corto alcance fuera de eje (HOBS) sin penalizar aerodinámica ni firma radar.',
        dependencies: ['f22-cip', 'f22-main-bay'],
        svgPaths: [
          {
            d: 'M 328 258 L 408 258 L 408 272 L 328 272 Z',
            fillOpacity: 0.3,
            strokeWidth: 1.4,
          },
          {
            d: 'M 338 265 L 398 265',
            noFill: true,
            strokeWidth: 2,
            accent: true,
          },
        ],
      },
      {
        id: 'f22-main-bay',
        code: 'F22-WPN-09',
        name: 'Bodega Ventral Principal (6× AIM-120 / JDAM)',
        subtitle: 'Doble compartimento ventral con eyectores neumáticos de alta velocidad LAU-142',
        category: 'armament',
        layer: 1,
        explodeOffset: { x: 32, y: 128 },
        labelAnchor: { x: 472, y: 274 },
        massSharePct: 7,
        materials: ['Mamparos titanio', 'Eyectores neumáticos LAU-142/A AVEL'],
        specs: [
          { label: 'Aire-Aire BVR', value: '6× AIM-120C/D', unit: 'AMRAAM' },
          { label: 'Aire-Tierra', value: '2× GBU-32 + 2× AMRAAM', unit: 'u 8× SDB' },
          { label: 'Velocidad eyección', value: 'Supersónica', unit: 'segura >Mach 1.5' },
        ],
        engineeringPrinciple:
          'Pistones neumáticos de nitrógeno expulsan el misil fuera de la capa límite supersónica en menos de 150 ms antes de ignición del motor cohete, evitando que el flujo turbulento de la bodega devuelva el misil contra el fuselaje.',
        tacticalRole:
          'Permite lanzar misiles BVR a velocidad supercrucero manteniendo sigilo hasta la apertura instantánea.',
        dependencies: ['f22-airframe-wings', 'f22-cip'],
        svgPaths: [
          {
            d: 'M 414 256 L 548 256 L 548 282 L 414 282 Z',
            fillOpacity: 0.28,
            strokeWidth: 1.6,
          },
          {
            d: 'M 426 264 L 534 264 M 426 274 L 534 274',
            noFill: true,
            strokeWidth: 2.2,
            accent: true,
          },
        ],
      },
      {
        id: 'f22-airframe-wings',
        code: 'F22-STL-10',
        name: 'Célula Titanio/BMI, Alas Trapezoidales & RAM',
        subtitle: 'Alineación paralela de bordes en diamante y paneles en diente de sierra',
        category: 'structure',
        layer: 0,
        explodeOffset: { x: 0, y: 0 },
        labelAnchor: { x: 485, y: 145 },
        massSharePct: 19,
        materials: ['Titanio Ti-6Al-4V (39%)', 'Compuestos BMI (24%)', 'Polímeros RAM'],
        specs: [
          { label: 'Envergadura', value: '13.56', unit: 'm' },
          { label: 'Límite de G', value: '+9.0 / -3.0', unit: 'G' },
          { label: 'Bordes paralelos', value: '42° / -42°', unit: 'alineados RCS' },
        ],
        engineeringPrinciple:
          'Cada borde de ala, compuerta y estabilizador comparte exactamente ángulos paralelos de barrido (42°/-42°), concentrando las reflexiones radar en unos pocos picos estrechos que evitan el receptor enemigo mientras el RAM absorbe ondas superficiales.',
        tacticalRole:
          'Combina agilidad extrema de combate cercano con firma radar equivalente a una esfera metálica milimétrica.',
        dependencies: ['f22-main-bay', 'f22-sduct-intakes', 'f22-canted-tails'],
        svgPaths: [
          {
            d: 'M 178 214 L 500 212 L 664 218 L 664 258 L 414 264 L 178 258 Z',
            fillOpacity: 0.14,
            strokeWidth: 1.5,
          },
          {
            d: 'M 362 214 L 542 90 L 605 100 L 520 214 Z',
            fillOpacity: 0.2,
            strokeWidth: 1.5,
          },
          {
            d: 'M 366 258 L 548 380 L 610 368 L 520 258 Z',
            fillOpacity: 0.2,
            strokeWidth: 1.5,
          },
          {
            d: 'M 526 106 L 592 108 M 532 362 L 596 358 M 404 186 L 545 104 M 406 286 L 550 364',
            noFill: true,
            strokeWidth: 0.9,
          },
        ],
      },
      {
        id: 'f22-f119-engines',
        code: 'F22-PRP-11',
        name: 'Doble Turbofán P&W F119-PW-100 (Supercrucero)',
        subtitle: 'Motores gemelos de baja derivación con álabes huecos de titanio unidos por difusión',
        category: 'propulsion',
        layer: 1,
        explodeOffset: { x: 96, y: 24 },
        labelAnchor: { x: 585, y: 236 },
        massSharePct: 14,
        materials: ['Álabes monocristalinos de níquel', 'Titanio Alloy C resistente al fuego'],
        specs: [
          { label: 'Empuje con A/B', value: '2× 156', unit: 'kN' },
          { label: 'Supercrucero', value: 'Mach 1.82', unit: 'sin postquemador' },
          { label: 'Empuje/Peso', value: '>10:1', unit: 'a nivel motor' },
        ],
        engineeringPrinciple:
          'Con relación de derivación ultrabaja (0.3:1) y temperaturas de turbina superiores a 1,650 °C mediante refrigeración interna de álabes, logra empuje específico para crucero supersónico continuo sin postcombustión.',
        tacticalRole:
          'Aporta energía cinética superior a los misiles propios y reduce la firma infrarroja en tránsito supersónico.',
        dependencies: ['f22-sduct-intakes', 'f22-tvc-nozzles', 'f22-fuel-cells'],
        svgPaths: [
          {
            d: 'M 496 218 L 682 218 L 682 235 L 496 235 Z',
            fillOpacity: 0.3,
            strokeWidth: 1.5,
          },
          {
            d: 'M 496 239 L 682 239 L 682 256 L 496 256 Z',
            fillOpacity: 0.3,
            strokeWidth: 1.5,
          },
          {
            d: 'M 526 219 L 526 255 M 562 219 L 562 255 M 604 219 L 604 255 M 646 219 L 646 255',
            noFill: true,
            strokeWidth: 1.1,
          },
        ],
      },
      {
        id: 'f22-tvc-nozzles',
        code: 'F22-TVC-12',
        name: 'Toberas Vectoriales 2D (±20°) & Escudo Térmico',
        subtitle: 'Paletas rectangulares planas recubiertas de matriz cerámica para ocultar el chorro IR',
        category: 'propulsion',
        layer: 3,
        explodeOffset: { x: 148, y: 12 },
        labelAnchor: { x: 735, y: 237 },
        massSharePct: 5,
        materials: ['Compuestos matriz cerámica CMC', 'Titanio refrigerado por aire bypass'],
        specs: [
          { label: 'Deflexión cabeceo', value: '±20°', unit: 'alta velocidad' },
          { label: 'Geometría escape', value: 'Cuña plana 2D', unit: 'mezcla rápida IR' },
          { label: 'Protección trasera', value: 'Blindaje', unit: 'álabes ocultos' },
        ],
        engineeringPrinciple:
          'Su ranura plana dispersa el chorro caliente mezclándolo rápidamente con el aire frío externo para atenuar la señal infrarroja, mientras las rampas móviles desvían el empuje verticalmente en ángulos de ataque extremos (>60°).',
        tacticalRole:
          'Otorga maniobrabilidad post-pérdida y orientación rápida del morro en combate cercano.',
        dependencies: ['f22-f119-engines', 'f22-canted-tails'],
        svgPaths: [
          {
            d: 'M 682 218 L 774 222 L 774 235 L 682 235 Z',
            fillOpacity: 0.35,
            strokeWidth: 1.6,
            accent: true,
          },
          {
            d: 'M 682 239 L 774 239 L 774 252 L 682 256 Z',
            fillOpacity: 0.35,
            strokeWidth: 1.6,
            accent: true,
          },
          {
            d: 'M 712 222 L 762 225 M 712 249 L 762 246',
            noFill: true,
            strokeWidth: 1,
          },
        ],
      },
      {
        id: 'f22-canted-tails',
        code: 'F22-CTL-13',
        name: 'Doble Deriva Inclinada 28° & Estabilizadores',
        subtitle: 'Empenaje bideriva compuesto con bordes en diente de sierra y estabilizadores totales',
        category: 'structure',
        layer: 2,
        explodeOffset: { x: 128, y: -76 },
        labelAnchor: { x: 645, y: 154 },
        massSharePct: 6,
        materials: ['Compuestos carbono-epoxi', 'Antenas UHF/VHF embebidas en piel'],
        specs: [
          { label: 'Inclinación derivas', value: '28°', unit: 'hacia afuera' },
          { label: 'Estabilizadores', value: 'Totalmente', unit: 'móviles (horizontales)' },
          { label: 'Control vuelo', value: 'Fly-by-wire', unit: 'triplex digital' },
        ],
        engineeringPrinciple:
          'Inclinar las derivas 28° evita formar ángulos rectos de 90° con el plano horizontal del fuselaje —los cuales actuarían como reflectores esquineros para el radar lateral— al tiempo que resguardan la firma térmica lateral de las toberas.',
        tacticalRole:
          'Asegura control de vuelo estable desde Mach 0.2 hasta Mach 2.25 bajo mando digital.',
        dependencies: ['f22-airframe-wings', 'f22-tvc-nozzles'],
        svgPaths: [
          {
            d: 'M 588 214 L 634 114 L 688 118 L 664 214 Z',
            fillOpacity: 0.24,
            strokeWidth: 1.5,
          },
          {
            d: 'M 642 124 L 666 208',
            noFill: true,
            strokeWidth: 1,
          },
          {
            d: 'M 608 258 L 675 338 L 718 332 L 678 258 Z',
            fillOpacity: 0.22,
            strokeWidth: 1.4,
          },
        ],
      },
    ],
  },
];
