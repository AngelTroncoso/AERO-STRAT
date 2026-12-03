import type { VehicleModel } from '../../types/engineering';

export const MISSILE_VEHICLES: VehicleModel[] = [
  {
    id: 'tomahawk-block-v',
    domain: 'missile',
    name: 'Misil de Crucero Tomahawk Block V (BGM-109)',
    designation: 'Misil Sub-Sónico de Largo Alcance // Lanzamiento Vertical VLS / Submarino',
    origin: 'Estados Unidos (Raytheon Missiles & Defense)',
    era: '1983 – Presente (Bloque V / Va / Vb)',
    role: 'Ataque de precisión a larga distancia (>1,600 km) y antibuque sobre el horizonte (Block Va)',
    summary:
      'Misil de crucero guiado por terreno (TERCOM), correlación óptica (DSMAC), GPS anti-interferencia y enlace satelital bidireccional que permite redirigirlo en pleno vuelo. Despega verticalmente con un booster sólido antes de desplegar alas y encender su turbofán.',
    crew: 'No tripulado (Autónomo + reprogramación satelital en vuelo)',
    dimensions: {
      length: '6.25 m (con booster Mk 106)',
      widthOrSpan: '2.67 m (envergadura alas desplegadas)',
      heightOrDraft: '0.52 m (diámetro cuerpo)',
      weightOrDisplacement: '1,588 kg (con booster)',
    },
    powerplantSummary: 'Booster sólido Mk 106 (12 s) + Turbofán Williams F107-WR-402 (3.1 kN)',
    keyDoctrine:
      'Vuelo rasante a 30–50 metros siguiendo el relieve del terreno a Mach 0.74 para ocultarse bajo el horizonte radar enemigo durante más de 2 horas.',
    viewBox: '0 0 920 460',
    datumAxisY: 234,
    silhouettePaths: [
      'M 72 234 C 95 210, 145 206, 200 206 L 754 206 L 774 176 L 802 176 L 792 208 L 832 214 L 832 254 L 792 260 L 802 292 L 774 292 L 754 262 L 200 262 C 145 262, 95 258, 72 234 Z',
      'M 392 210 L 456 96 L 492 98 L 448 210 Z',
      'M 392 258 L 456 372 L 492 370 L 448 258 Z',
    ],
    ambientDetails: [
      { d: 'M 75 426 L 265 426 M 75 421 L 75 431 M 265 421 L 265 431', noFill: true, strokeWidth: 1, accent: true },
      { d: 'M 170 206 L 170 262 M 265 206 L 265 262 M 380 206 L 380 262 M 540 206 L 540 262 M 665 206 L 665 262', noFill: true, strokeWidth: 0.8 },
    ],
    components: [
      {
        id: 'tom-dsmac-seeker',
        code: 'TOM-SEN-01',
        name: 'Radomo & Sensor Terminal DSMAC / Buscador Marítimo',
        subtitle: 'Cámara digital de correlación de área (DSMAC) + buscador pasivo/activo Block Va',
        category: 'sensors',
        layer: 3,
        explodeOffset: { x: -135, y: -15 },
        labelAnchor: { x: 112, y: 234 },
        massSharePct: 5,
        materials: ['Radomo compuesto dieléctrico', 'Óptica estroboscópica / cámara IIR'],
        specs: [
          { label: 'Precisión CEP', value: '<5', unit: 'metros (DSMAC)' },
          { label: 'Modo Block Va', value: 'MST antibuque', unit: 'blancos móviles mar' },
          { label: 'Corrección terminal', value: 'Correlación', unit: 'escena digitalizada' },
        ],
        engineeringPrinciple:
          'Durante la aproximación final, compara imágenes en tiempo real del terreno debajo del misil contra mapas digitales precargados en memoria (DSMAC), eliminando errores acumulados por el INS o interferencia GPS.',
        tacticalRole:
          'Permite impactar ventanas o buques específicos tras 1,600 km de vuelo sin GPS.',
        dependencies: ['tom-ins-tercom', 'tom-guidance-satcom'],
        svgPaths: [
          {
            d: 'M 70 234 C 90 212, 130 207, 166 207 L 166 261 C 130 261, 90 256, 70 234 Z',
            fillOpacity: 0.28,
            strokeWidth: 1.7,
            accent: true,
          },
          {
            d: 'M 108 220 L 146 220 L 146 248 L 108 248 Z',
            fillOpacity: 0.42,
            strokeWidth: 1.2,
          },
        ],
      },
      {
        id: 'tom-ins-tercom',
        code: 'TOM-NAV-02',
        name: 'Navegación Inercial (INS), Radioaltímetro & TERCOM',
        subtitle: 'Sistema autónomo de seguimiento de contorno del terreno con radioaltímetro FMCW',
        category: 'sensors',
        layer: 2,
        explodeOffset: { x: -85, y: -88 },
        labelAnchor: { x: 192, y: 222 },
        massSharePct: 4,
        materials: ['Giroscopios láser anillo (RLG)', 'Antena radioaltímetro ventral'],
        specs: [
          { label: 'Altitud crucero', value: '30 – 50', unit: 'm sobre terreno' },
          { label: 'Navegación', value: 'INS + TERCOM', unit: '+ GPS anti-jam' },
          { label: 'Autonomía sin GPS', value: '100%', unit: 'correlación relieve' },
        ],
        engineeringPrinciple:
          'El radioaltímetro mide continuamente la elevación del suelo bajo el misil generando un perfil topográfico 1D/2D que el algoritmo TERCOM compara con matrices de elevación almacenadas para recalibrar la deriva del giroscopio.',
        tacticalRole:
          'Vuela pegado al terreno evitando la detección de radares terrestres hasta el último momento.',
        dependencies: ['tom-dsmac-seeker', 'tom-guidance-satcom', 'tom-tail-fins'],
        svgPaths: [
          {
            d: 'M 168 212 L 218 212 L 218 256 L 168 256 Z',
            fillOpacity: 0.32,
            strokeWidth: 1.4,
          },
        ],
      },
      {
        id: 'tom-guidance-satcom',
        code: 'TOM-COM-03',
        name: 'Computadora de Misión & Enlace Satelital UHF Bidireccional',
        subtitle: 'Módulo de reprogramación en vuelo para cambiar de blanco o abortar misión',
        category: 'avionics_ai',
        layer: 2,
        explodeOffset: { x: -45, y: -115 },
        labelAnchor: { x: 242, y: 222 },
        massSharePct: 4,
        materials: ['Procesadores militares endurecidos', 'Antena conformada dorsal SATCOM'],
        specs: [
          { label: 'Enlace vuelo', value: 'Bidireccional', unit: 'UHF SATCOM' },
          { label: 'Puntos espera', value: 'Loitering', unit: 'órbita sobre zona' },
          { label: 'Telemetría impacto', value: 'BDI', unit: 'verificación previa' },
        ],
        engineeringPrinciple:
          'A diferencia de misiles antiguos de trayectoria fija, el enlace satelital permite enviar nuevos puntos de ruta o coordenadas dinámicas mientras vuela en círculo sobre el área objetivo.',
        tacticalRole:
          'Habilita atacar blancos móviles o reasignar el misil si desaparece la amenaza original.',
        dependencies: ['tom-ins-tercom', 'tom-dsmac-seeker'],
        svgPaths: [
          {
            d: 'M 222 212 L 266 212 L 266 256 L 222 256 Z',
            fillOpacity: 0.36,
            strokeWidth: 1.5,
            accent: true,
          },
        ],
      },
      {
        id: 'tom-warhead',
        code: 'TOM-WPN-04',
        name: 'Ojiva Unitaria WDU-36/B (450 kg) / Penetradora JMEWS',
        subtitle: 'Carga explosiva PBX insensible con carcasa de fragmentación o penetración búnker',
        category: 'armament',
        layer: 1,
        explodeOffset: { x: -20, y: 95 },
        labelAnchor: { x: 318, y: 234 },
        massSharePct: 24,
        materials: ['Acero fragmentación / titanio penetrador', 'Explosivo PBXN-107 insensible'],
        specs: [
          { label: 'Masa ojiva', value: '454', unit: 'kg (1,000 lb)' },
          { label: 'Espoleta', value: 'FMU-148/B', unit: 'impacto / retardo' },
          { label: 'Variante Block Vb', value: 'JMEWS', unit: 'multi-efecto búnker' },
        ],
        engineeringPrinciple:
          'El explosivo insensible PBXN evita detonaciones accidentales ante incendios en cubierta naval; en el bloque Vb, una carga precursora conformada abre paso antes de que penetre y detone la carga principal.',
        tacticalRole:
          'Destruye centros de mando fortificados, pistas, radares SAM o buques de superficie.',
        dependencies: ['tom-airframe-vlo', 'tom-dsmac-seeker'],
        svgPaths: [
          {
            d: 'M 270 210 L 374 210 L 374 258 L 270 258 Z',
            fillOpacity: 0.3,
            strokeWidth: 1.5,
          },
          {
            d: 'M 284 222 L 360 222 M 284 246 L 360 246',
            noFill: true,
            strokeWidth: 1.1,
          },
        ],
      },
      {
        id: 'tom-jp10-fuel',
        code: 'TOM-FUE-05',
        name: 'Tanques Integrales de Combustible JP-10',
        subtitle: 'Celdas centrales selladas para queroseno sintético de altísima densidad energética',
        category: 'power_defense',
        layer: 1,
        explodeOffset: { x: 25, y: 92 },
        labelAnchor: { x: 468, y: 234 },
        massSharePct: 22,
        materials: ['Aleación aluminio-litio soldada', 'Combustible exo-tetrahidrodiciclopentadieno JP-10'],
        specs: [
          { label: 'Combustible', value: 'JP-10', unit: '42.1 MJ/kg · 0.94 g/cm³' },
          { label: 'Alcance Block V', value: '>1,600', unit: 'km' },
          { label: 'Punto congelación', value: '-79', unit: '°C' },
        ],
        engineeringPrinciple:
          'El JP-10 es un hidrocarburo policíclico sintético con ~11% más energía por litro que el Jet-A/JP-8 convencional, maximizando el alcance dentro de un diámetro limitado de apenas 52 cm para caber en tubos de torpedo y VLS.',
        tacticalRole:
          'Proporciona alcance estratégico intermedio desde buques y submarinos.',
        dependencies: ['tom-f107-turbofan', 'tom-airframe-vlo'],
        svgPaths: [
          {
            d: 'M 380 210 L 538 210 L 538 258 L 380 258 Z',
            fillOpacity: 0.25,
            strokeWidth: 1.4,
          },
        ],
      },
      {
        id: 'tom-folding-wings',
        code: 'TOM-WNG-06',
        name: 'Alas Plegables de Crucero (Despliegue en 1.5 s)',
        subtitle: 'Superficies barridas hacia atrás dentro de ranuras del fuselaje durante el lanzamiento',
        category: 'structure',
        layer: 3,
        explodeOffset: { x: 0, y: -95 },
        labelAnchor: { x: 448, y: 145 },
        massSharePct: 5,
        materials: ['Aleación aluminio alta resistencia', 'Pivotes acero inoxidable con resorte'],
        specs: [
          { label: 'Envergadura abierta', value: '2.67', unit: 'm' },
          { label: 'Velocidad despliegue', value: '~1.5', unit: 's tras salir VLS' },
          { label: 'Sustentación', value: 'L/D alto', unit: 'crucero Mach 0.74' },
        ],
        engineeringPrinciple:
          'Durante el almacenamiento en el tubo VLS permanecen plegadas paralelamente al cuerpo; segundos después de encender el booster, resortes pirotécnicos las abren 90° bloqueándolas para sustentar el vuelo de crucero.',
        tacticalRole:
          'Permite empaquetar un avión no tripulado de 2.7 m de envergadura dentro de un cilindro de 53 cm.',
        dependencies: ['tom-airframe-vlo', 'tom-booster-mk106'],
        svgPaths: [
          {
            d: 'M 392 210 L 456 96 L 492 98 L 448 210 Z',
            fillOpacity: 0.26,
            strokeWidth: 1.5,
          },
          {
            d: 'M 392 258 L 456 372 L 492 370 L 448 258 Z',
            fillOpacity: 0.26,
            strokeWidth: 1.5,
          },
        ],
      },
      {
        id: 'tom-ventral-intake',
        code: 'TOM-INT-07',
        name: 'Toma de Aire Ventral Retráctil & Difusor',
        subtitle: 'Cazoleta aerodinámica plegada al ras que desciende al separarse el booster sólido',
        category: 'propulsion',
        layer: 2,
        explodeOffset: { x: 45, y: 125 },
        labelAnchor: { x: 562, y: 274 },
        massSharePct: 3,
        materials: ['Compuesto aluminio-titanio', 'Actuador resorte + bloqueo'],
        specs: [
          { label: 'Despliegue', value: 'Post-booster', unit: 't+12 segundos' },
          { label: 'Protección agua', value: 'Estanca', unit: 'lanzamiento submarino' },
          { label: 'Pérdida presión', value: '<3%', unit: 'a Mach 0.74' },
        ],
        engineeringPrinciple:
          'Permanece sellada bajo el casco durante la fase submarina o de empuje cohete para proteger el compresor de agua e impurezas, desplegándose exactamente cuando arranca el turbofán.',
        tacticalRole:
          'Habilita lanzamientos tanto desde silos VLS navales como desde tubos de torpedo sumergidos.',
        dependencies: ['tom-f107-turbofan', 'tom-booster-mk106'],
        svgPaths: [
          {
            d: 'M 522 258 L 598 258 L 588 282 L 534 282 Z',
            fillOpacity: 0.34,
            strokeWidth: 1.4,
            accent: true,
          },
        ],
      },
      {
        id: 'tom-f107-turbofan',
        code: 'TOM-PRP-08',
        name: 'Turbofán Miniatura Williams F107-WR-402',
        subtitle: 'Motor de doble eje de solo 66 kg con generador eléctrico y arranque por cartucho',
        category: 'propulsion',
        layer: 1,
        explodeOffset: { x: 85, y: 12 },
        labelAnchor: { x: 604, y: 234 },
        massSharePct: 9,
        materials: ['Superaleaciones fundidas inversión', 'Ejes acero alta velocidad'],
        specs: [
          { label: 'Empuje máximo', value: '3.1', unit: 'kN (700 lbf)' },
          { label: 'Peso motor', value: '66.2', unit: 'kg' },
          { label: 'Diámetro', value: '30.5', unit: 'cm' },
          { label: 'Arranque', value: 'Cartucho sólido', unit: 'molinete instantáneo' },
        ],
        engineeringPrinciple:
          'Un cartucho pirotécnico acelera la turbina en 2 segundos mientras se inyecta JP-10; su alta eficiencia específica permite mantener Mach 0.74 durante más de 2 horas con consumo mínimo.',
        tacticalRole:
          'Propulsa la totalidad del trayecto de crucero a baja cota.',
        dependencies: ['tom-jp10-fuel', 'tom-ventral-intake', 'tom-booster-mk106'],
        svgPaths: [
          {
            d: 'M 544 212 L 664 214 L 664 254 L 544 256 Z',
            fillOpacity: 0.32,
            strokeWidth: 1.6,
          },
          {
            d: 'M 568 214 L 568 254 M 598 214 L 598 254 M 632 214 L 632 254',
            noFill: true,
            strokeWidth: 1.1,
          },
        ],
      },
      {
        id: 'tom-tail-fins',
        code: 'TOM-CTL-09',
        name: 'Aletas de Control Cruciformes (4×) & Servos',
        subtitle: 'Superficies plegables de cabeceo, guiñada y alabeo accionadas por actuadores eléctricos',
        category: 'structure',
        layer: 3,
        explodeOffset: { x: 112, y: -76 },
        labelAnchor: { x: 778, y: 184 },
        massSharePct: 4,
        materials: ['Aluminio mecanizado', 'Servomotores CC de imán permanente'],
        specs: [
          { label: 'Disposición', value: 'Cruciforme 4×', unit: 'desplegables' },
          { label: 'Respuesta control', value: 'Alta', unit: 'seguimiento relieve' },
          { label: 'Alimentación', value: 'Alternador motor', unit: '+ batería térmica' },
        ],
        engineeringPrinciple:
          'Las cuatro superficies independientes reciben órdenes continuas del piloto automático INS/TERCOM para ejecutar giros cerrados en valles o evadir crestas a 50 metros del suelo.',
        tacticalRole:
          'Proporciona agilidad de seguimiento del terreno y maniobra terminal.',
        dependencies: ['tom-ins-tercom', 'tom-airframe-vlo'],
        svgPaths: [
          {
            d: 'M 738 206 L 768 170 L 796 170 L 784 206 Z M 738 262 L 768 298 L 796 298 L 784 262 Z',
            fillOpacity: 0.3,
            strokeWidth: 1.5,
          },
        ],
      },
      {
        id: 'tom-booster-mk106',
        code: 'TOM-BST-10',
        name: 'Cohete Acelerador Sólido Booster Mk 106 (Desechable)',
        subtitle: 'Etapa de combustible sólido con tobera vectorizada por lengüetas de chorro (JVC)',
        category: 'propulsion',
        layer: 2,
        explodeOffset: { x: 155, y: 14 },
        labelAnchor: { x: 792, y: 234 },
        massSharePct: 11,
        materials: ['Carcasa acero D6AC', 'Propelente compuesto APCP', '4 lengüetas tungsteno'],
        specs: [
          { label: 'Empuje arranque', value: '31.1', unit: 'kN durante 12 s' },
          { label: 'Vectorización', value: 'JVC 4 lengüetas', unit: 'giro post-silo' },
          { label: 'Separación', value: 'Pirotécnica', unit: 'desechado en vuelo' },
        ],
        engineeringPrinciple:
          'Al salir verticalmente de una celda Mk 41 VLS a baja velocidad, las aletas aerodinámicas aún no funcionan; cuatro lengüetas de tungsteno desvían directamente el chorro supersónico del cohete para inclinar el misil hacia el horizonte en 3 segundos.',
        tacticalRole:
          'Acelera el misil hasta velocidad de encendido seguro del turbofán y luego se desprende.',
        dependencies: ['tom-f107-turbofan', 'tom-vls-canister'],
        svgPaths: [
          {
            d: 'M 744 208 L 832 214 L 832 254 L 744 260 Z',
            fillOpacity: 0.34,
            strokeWidth: 1.6,
            accent: true,
          },
          {
            d: 'M 762 214 L 762 254 M 804 214 L 804 254',
            noFill: true,
            strokeWidth: 1.2,
          },
        ],
      },
      {
        id: 'tom-airframe-vlo',
        code: 'TOM-STR-11',
        name: 'Cuerpo Modular Aluminio-Litio & Pintura Baja Observabilidad',
        subtitle: 'Secciones cilíndricas atornilladas con juntas selladas y recubrimiento RAM',
        category: 'structure',
        layer: 0,
        explodeOffset: { x: 0, y: 0 },
        labelAnchor: { x: 515, y: 210 },
        massSharePct: 9,
        materials: ['Aluminio-litio aeroespacial', 'Recubrimiento absorbente radar RAM'],
        specs: [
          { label: 'Diámetro exterior', value: '51.8', unit: 'cm' },
          { label: 'Sección radar', value: 'Reducida VLO', unit: 'juntas enrasadas' },
          { label: 'Vida en silo', value: '>15 años', unit: 'sin mantenimiento' },
        ],
        engineeringPrinciple:
          'El diámetro estrecho, la ausencia de salientes rígidos y la pintura dieléctrica reducen su sección radar equivalente a un ave pequeña, dificultando su enganche por radares de vigilancia aérea.',
        tacticalRole:
          'Integra mecánicamente ojiva, fuel y motor soportando aceleración de lanzamiento 15+ G.',
        dependencies: ['tom-warhead', 'tom-jp10-fuel', 'tom-folding-wings'],
        svgPaths: [
          {
            d: 'M 166 206 L 744 206 L 744 262 L 166 262 Z',
            fillOpacity: 0.14,
            strokeWidth: 1.5,
          },
        ],
      },
      {
        id: 'tom-vls-canister',
        code: 'TOM-LOG-12',
        name: 'Cápsula Contenedora Estanca Mk 14 (Compatible Mk 41 VLS)',
        subtitle: 'Tubo de almacenamiento presurizado con nitrógeno y membrana frangible de salida',
        category: 'power_defense',
        layer: 3,
        explodeOffset: { x: 0, y: 122 },
        labelAnchor: { x: 678, y: 282 },
        massSharePct: 4,
        materials: ['Acero recubierto epoxi', 'Membrana compuesta rompible'],
        specs: [
          { label: 'Compatibilidad', value: 'Mk 41 VLS', unit: '(Arleigh Burke DDG)' },
          { label: 'Atmósfera interna', value: 'Nitrógeno seco', unit: 'preservación 15+ años' },
          { label: 'Enlace datos', value: 'Umbilical', unit: 'carga misión pre-fuego' },
        ],
        engineeringPrinciple:
          'Protege el misil de la corrosión salina durante años en cubierta naval y guía el despegue vertical en los primeros 6 metros mediante rieles internos hasta perforar la tapa frangible.',
        tacticalRole:
          'Convierte cualquier celda vertical del destructor Burke en plataforma de ataque estratégico.',
        dependencies: ['tom-booster-mk106', 'tom-guidance-satcom'],
        svgPaths: [
          {
            d: 'M 648 256 L 728 256 L 728 278 L 648 278 Z',
            fillOpacity: 0.28,
            strokeWidth: 1.4,
          },
        ],
      },
    ],
  },
  {
    id: 'mbda-meteor-bvraam',
    domain: 'missile',
    name: 'MBDA Meteor (BVRAAM Ramjet)',
    designation: 'Misil Aire-Aire Más Allá del Alcance Visual // Propulsión Estatorreactor',
    origin: 'Consorcio Europeo (MBDA: UK, Francia, Alemania, Italia, España, Suecia)',
    era: '2016 – Presente',
    role: 'Superioridad aérea BVR a >200 km con "Zona Sin Escape" (NEZ) triplicada mediante Ramjet',
    summary:
      'A diferencia de los misiles aire-aire convencionales cuyo motor cohete se apaga en 8 segundos y planean perdiendo energía, el Meteor usa un estatorreactor de combustible sólido regulable (TDR) que mantiene empuje supersónico hasta el impacto terminal.',
    crew: 'No tripulado (Guiado activo + enlace bidireccional con caza lanzador)',
    dimensions: {
      length: '3.67 m',
      widthOrSpan: '0.178 m (diámetro cuerpo)',
      heightOrDraft: '4 aletas cruciformes traseras',
      weightOrDisplacement: '190 kg (masa lanzamiento)',
    },
    powerplantSummary: 'Booster sólido integrado + Estatorreactor sólido regulable (TDR boro) >Mach 4',
    keyDoctrine:
      'Asegurar energía cinética terminal >Mach 4 incluso a >100 km de distancia para impedir que cazas ágiles escapen girando en frío.',
    viewBox: '0 0 920 460',
    datumAxisY: 234,
    silhouettePaths: [
      'M 76 234 C 102 212, 148 208, 196 208 L 788 208 L 812 220 L 812 248 L 788 260 L 196 260 C 148 260, 102 256, 76 234 Z',
      'M 412 208 L 444 192 L 664 192 L 664 208 Z M 412 260 L 444 276 L 664 276 L 664 260 Z',
      'M 718 208 L 764 156 L 796 156 L 784 208 Z M 718 260 L 764 312 L 796 312 L 784 260 Z',
    ],
    ambientDetails: [
      { d: 'M 75 426 L 265 426 M 75 421 L 75 431 M 265 421 L 265 431', noFill: true, strokeWidth: 1, accent: true },
    ],
    components: [
      {
        id: 'met-radome',
        code: 'MET-STR-01',
        name: 'Radomo Cerámico Alta Temperatura (Nitruro de Silicio)',
        subtitle: 'Ojiva dieléctrica capaz de soportar >900 °C por fricción aerodinámica a Mach 4+',
        category: 'structure',
        layer: 3,
        explodeOffset: { x: -135, y: -18 },
        labelAnchor: { x: 112, y: 234 },
        massSharePct: 4,
        materials: ['Nitruro de silicio Si₃N₄', 'Cerámica transparente a banda X'],
        specs: [
          { label: 'Resistencia térmica', value: '>900', unit: '°C sostenidos' },
          { label: 'Velocidad máxima', value: '>Mach 4', unit: '(~4,900 km/h)' },
          { label: 'Distorsión RF', value: '<0.5°', unit: 'error radomo calibrado' },
        ],
        engineeringPrinciple:
          'A Mach 4+, la compresión del aire en la punta genera temperaturas extremas que fundirían polímeros convencionales y alterarían el índice dieléctrico; la cerámica de nitruro de silicio conserva estabilidad estructural y transparencia radar.',
        tacticalRole:
          'Protege el buscador radar permitiendo guiado preciso en vuelo hipersónico sostenido.',
        dependencies: ['met-seeker-x', 'met-titanium-body'],
        svgPaths: [
          {
            d: 'M 74 234 C 96 212, 134 208, 174 208 L 174 260 C 134 260, 96 256, 74 234 Z',
            fillOpacity: 0.28,
            strokeWidth: 1.7,
            accent: true,
          },
        ],
      },
      {
        id: 'met-seeker-x',
        code: 'MET-SEN-02',
        name: 'Buscador Radar Activo Banda X (AD4A)',
        subtitle: 'Antena mecánica/electrónica de onda continua y pulsos contra ECM avanzadas',
        category: 'sensors',
        layer: 2,
        explodeOffset: { x: -88, y: -76 },
        labelAnchor: { x: 186, y: 234 },
        massSharePct: 6,
        materials: ['Arseniuro de galio GaAs', 'Cardán alta velocidad angular'],
        specs: [
          { label: 'Banda radar', value: 'Banda X', unit: 'alta resolución' },
          { label: 'Resistencia ECM', value: 'HOJ', unit: 'Home-On-Jam' },
          { label: 'Adquisición autónoma', value: 'Terminal', unit: 'Fire-and-Forget' },
        ],
        engineeringPrinciple:
          'Combina modos Doppler de alta frecuencia de repetición para filtrar ecos del suelo (look-down/shoot-down) y modo Home-On-Jam para guiarse directamente hacia la fuente si el enemigo intenta cegarlo con interferencia.',
        tacticalRole:
          'Engancha cazas furtivos y misiles crucero en la fase terminal sin ayuda del avión lanzador.',
        dependencies: ['met-radome', 'met-imu-cpu', 'met-datalink'],
        svgPaths: [
          {
            d: 'M 174 212 L 222 212 L 222 256 L 174 256 Z',
            fillOpacity: 0.4,
            strokeWidth: 1.5,
            accent: true,
          },
          {
            d: 'M 184 220 L 210 220 M 184 234 L 210 234 M 184 248 L 210 248',
            noFill: true,
            strokeWidth: 1.1,
          },
        ],
      },
      {
        id: 'met-imu-cpu',
        code: 'MET-AVN-03',
        name: 'Unidad Inercial (IMU) & Procesador de Energía Óptima',
        subtitle: 'Computadora que regula la válvula del estatorreactor para maximizar alcance y NEZ',
        category: 'avionics_ai',
        layer: 2,
        explodeOffset: { x: -45, y: -115 },
        labelAnchor: { x: 256, y: 222 },
        massSharePct: 5,
        materials: ['MEMS / Fibra óptica IMU', 'Electrónica de potencia militar'],
        specs: [
          { label: 'Gestión empuje', value: 'Trayectoria', unit: 'regulación en vivo' },
          { label: 'Navegación media', value: 'Proporcional', unit: 'aumentada' },
          { label: 'Batería térmica', value: 'Litio-azufre', unit: 'larga duración' },
        ],
        engineeringPrinciple:
          'Calcula en tiempo real si conviene estrangular el flujo de gas en crucero estratosférico para ahorrar combustible y luego abrir la válvula al 100% en los últimos 30 segundos para interceptar un caza en fuga.',
        tacticalRole:
          'Triplica la Zona Sin Escape (No-Escape Zone) frente a misiles de cohete puro.',
        dependencies: ['met-seeker-x', 'met-tdr-valve', 'met-tail-fins'],
        svgPaths: [
          {
            d: 'M 226 212 L 284 212 L 284 256 L 226 256 Z',
            fillOpacity: 0.34,
            strokeWidth: 1.4,
          },
        ],
      },
      {
        id: 'met-proximity-fuze',
        code: 'MET-FUZ-04',
        name: 'Espoleta de Proximidad RF + Láser Dual',
        subtitle: 'Sensores ópticos/RF perimetrales que calculan distancia óptima de detonación',
        category: 'sensors',
        layer: 3,
        explodeOffset: { x: -20, y: 88 },
        labelAnchor: { x: 312, y: 248 },
        massSharePct: 3,
        materials: ['Diodos láser alta potencia', 'Ventanas zafiro enrasadas'],
        specs: [
          { label: 'Activación', value: 'Impacto + Prox.', unit: 'dual RF / Láser' },
          { label: 'Inmunidad', value: 'Anti-chaff', unit: 'perfil óptico sólido' },
          { label: 'Retardo óptimo', value: 'Microsegundos', unit: 'centrado en fuselaje' },
        ],
        engineeringPrinciple:
          'Mide el perfil físico de la aeronave enemiga al cruzarse a más de 1,400 m/s relativos para detonar justo cuando la nube de fragmentos anulares coincide con la cabina o depósitos del blanco.',
        tacticalRole:
          'Garantiza letalidad incluso ante maniobras evasivas extremas de 9 G.',
        dependencies: ['met-warhead', 'met-imu-cpu'],
        svgPaths: [
          {
            d: 'M 288 212 L 326 212 L 326 256 L 288 256 Z',
            fillOpacity: 0.34,
            strokeWidth: 1.4,
          },
        ],
      },
      {
        id: 'met-warhead',
        code: 'MET-WPN-05',
        name: 'Ojiva de Fragmentación Anular Blast-Frag',
        subtitle: 'Carga explosiva rodeada de miles de esquirlas calibradas de tungsteno/acero',
        category: 'armament',
        layer: 1,
        explodeOffset: { x: 10, y: 108 },
        labelAnchor: { x: 370, y: 234 },
        massSharePct: 12,
        materials: ['Anillos fragmentación controlada', 'Explosivo PBXN insensible'],
        specs: [
          { label: 'Tipo ojiva', value: 'Blast-Frag', unit: 'fragmentación dirigida' },
          { label: 'Radio letal', value: 'Alto', unit: 'alta velocidad esquirlas' },
          { label: 'Seguridad', value: 'MURAT', unit: 'insensible a impacto' },
        ],
        engineeringPrinciple:
          'Al detonar desde el eje central, expande un anillo denso de fragmentos metálicos de alta masa específica perpendicularmente a la trayectoria, maximizando probabilidad de seccionar largueros alares.',
        tacticalRole:
          'Asegura destrucción estructural de cazas, bombarderos y drones estratégicos.',
        dependencies: ['met-proximity-fuze', 'met-titanium-body'],
        svgPaths: [
          {
            d: 'M 330 210 L 408 210 L 408 258 L 330 258 Z',
            fillOpacity: 0.32,
            strokeWidth: 1.5,
          },
          {
            d: 'M 344 218 L 394 218 M 344 250 L 394 250',
            noFill: true,
            strokeWidth: 1.1,
          },
        ],
      },
      {
        id: 'met-ramjet-intakes',
        code: 'MET-INT-06',
        name: 'Tomas de Aire Gemelas Supersónicas & Cubiertas Frangibles',
        subtitle: 'Conductos asimétricos inferiores que comprimen el aire sin partes móviles',
        category: 'propulsion',
        layer: 3,
        explodeOffset: { x: 25, y: -96 },
        labelAnchor: { x: 495, y: 188 },
        massSharePct: 8,
        materials: ['Titanio mecanizado', 'Tapas frangibles compuestas'],
        specs: [
          { label: 'Compresión', value: 'Onda choque', unit: 'sin compresor rotativo' },
          { label: 'Cubiertas entrada', value: 'Eyeción t+2s', unit: 'post-booster' },
          { label: 'Ángulo ataque', value: 'Asimétricas', unit: 'eficiencia altos G' },
        ],
        engineeringPrinciple:
          'A velocidades supersónicas, la geometría de cuña genera ondas de choque oblicuas que desaceleran y comprimen el aire entrante de Mach 3–4 a flujo subsónico presurizado sin necesitar álabes metálicos giratorios.',
        tacticalRole:
          'Alimenta continuamente oxígeno atmosférico al estatorreactor evitando cargar oxidante pesado.',
        dependencies: ['met-tdr-valve', 'met-combustor', 'met-booster-grain'],
        svgPaths: [
          {
            d: 'M 412 208 L 444 190 L 664 190 L 664 208 Z M 412 260 L 444 278 L 664 278 L 664 260 Z',
            fillOpacity: 0.34,
            strokeWidth: 1.5,
            accent: true,
          },
        ],
      },
      {
        id: 'met-tdr-valve',
        code: 'MET-GAS-07',
        name: 'Generador Gas Rico en Boro & Válvula Reguladora (TDR)',
        subtitle: 'Grano sólido deficiente en oxígeno cuyo caudal de gas se modula mediante válvula',
        category: 'propulsion',
        layer: 1,
        explodeOffset: { x: 40, y: 88 },
        labelAnchor: { x: 486, y: 234 },
        massSharePct: 18,
        materials: ['Propelente sólido con partículas de boro', 'Válvula caliente tungsteno-molibdeno'],
        specs: [
          { label: 'Energía boro', value: '58.9 MJ/kg', unit: 'alta densidad térmica' },
          { label: 'Relación regulación', value: '>10:1', unit: 'estrangulable en vuelo' },
          { label: 'Impulso específico', value: '~1,000+ s', unit: '(4× cohete sólido)' },
        ],
        engineeringPrinciple:
          'Un bloque de combustible sólido rico en boro arde parcialmente generando un gas caliente combustible. Una válvula servoaccionada regula cuánto gas pasa a la cámara de mezcla según las órdenes de la CPU.',
        tacticalRole:
          'Permite ahorrar combustible en crucero y acelerar violentamente en la fase terminal.',
        dependencies: ['met-imu-cpu', 'met-ramjet-intakes', 'met-combustor'],
        svgPaths: [
          {
            d: 'M 414 212 L 562 212 L 562 256 L 414 256 Z',
            fillOpacity: 0.28,
            strokeWidth: 1.5,
          },
          {
            d: 'M 548 216 L 562 216 L 562 252 L 548 252 Z',
            fillOpacity: 0.45,
            strokeWidth: 1.3,
          },
        ],
      },
      {
        id: 'met-booster-grain',
        code: 'MET-BST-08',
        name: 'Motor Booster Sólido Integrado (Aceleración Inicial)',
        subtitle: 'Carga propulsora alojada dentro de la cámara de combustión del propio estatorreactor',
        category: 'propulsion',
        layer: 1,
        explodeOffset: { x: 68, y: 42 },
        labelAnchor: { x: 605, y: 234 },
        massSharePct: 14,
        materials: ['Propelente compuesto sin humo', 'Tobera booster eyectable'],
        specs: [
          { label: 'Fase booster', value: '0 – 2.5 s', unit: 'hasta Mach 2.5+' },
          { label: 'Ventaja diseño', value: 'Sin etapa suelta', unit: 'cámara reutilizada' },
          { label: 'Compatibilidad', value: 'Bodegas F-35', unit: 'Eurofighter / Rafale' },
        ],
        engineeringPrinciple:
          'Un estatorreactor no produce empuje en reposo: requiere alcanzar ~Mach 2 para comprimir aire. El grano sólido llena inicialmente la cámara posterior acelerando el misil y, al agotarse, deja exactamente el volumen hueco para la combustión Ramjet.',
        tacticalRole:
          'Evita desechar una etapa pesada manteniendo el misil compacto para bodegas furtivas.',
        dependencies: ['met-ramjet-intakes', 'met-combustor'],
        svgPaths: [
          {
            d: 'M 566 212 L 664 212 L 664 256 L 566 256 Z',
            fillOpacity: 0.3,
            strokeWidth: 1.5,
          },
        ],
      },
      {
        id: 'met-combustor',
        code: 'MET-EXH-09',
        name: 'Cámara de Postcombustión Ramjet & Tobera Supersónica',
        subtitle: 'Zona de mezcla turbulenta donde las partículas de boro arden con el aire comprimido',
        category: 'propulsion',
        layer: 2,
        explodeOffset: { x: 112, y: 12 },
        labelAnchor: { x: 716, y: 234 },
        massSharePct: 9,
        materials: ['Aislamiento cerámico de zirconio', 'Tobera convergente-divergente'],
        specs: [
          { label: 'Temp. combustión', value: '>2,400', unit: 'K' },
          { label: 'Régimen salida', value: 'Supersónico', unit: 'Mach 4+ sostenido' },
          { label: 'Duración vuelo', value: 'Prolongada', unit: 'empuje hasta impacto' },
        ],
        engineeringPrinciple:
          'El aire supersónico comprimido procedente de las tomas laterales se mezcla con el gas rico en boro en una combustión completa altamente exotérmica, expandiéndose por la tobera convergente-divergente trasera.',
        tacticalRole:
          'Mantiene velocidad hipersónica terminal contra blancos maniobrando a >100 km.',
        dependencies: ['met-tdr-valve', 'met-booster-grain', 'met-ramjet-intakes'],
        svgPaths: [
          {
            d: 'M 664 212 L 774 212 L 808 220 L 808 248 L 774 256 L 664 256 Z',
            fillOpacity: 0.34,
            strokeWidth: 1.6,
            accent: true,
          },
        ],
      },
      {
        id: 'met-tail-fins',
        code: 'MET-CTL-10',
        name: '4× Aletas Traseras Electromecánicas (Alta Agilidad)',
        subtitle: 'Superficies cruciformes de titanio para giros de más de 30 G en aire enrarecido',
        category: 'structure',
        layer: 3,
        explodeOffset: { x: 112, y: -76 },
        labelAnchor: { x: 766, y: 178 },
        massSharePct: 5,
        materials: ['Titanio forjado', 'Actuadores electromecánicos sin escobillas'],
        specs: [
          { label: 'Sobrecarga maniobra', value: '>30', unit: 'G' },
          { label: 'Plegado bodega', value: 'Recortadas', unit: 'compatibles F-35' },
          { label: 'Control acoplado', value: 'Bank-to-turn', unit: 'tomas orientadas' },
        ],
        engineeringPrinciple:
          'Usa maniobra coordinada "bank-to-turn" para mantener siempre las tomas de aire ventrales alimentadas dentro del flujo incidente incluso durante giros extremos a gran altitud.',
        tacticalRole:
          'Intercepta cazas ágiles ejecutando maniobras defensivas de último segundo.',
        dependencies: ['met-imu-cpu', 'met-titanium-body'],
        svgPaths: [
          {
            d: 'M 716 208 L 762 154 L 796 154 L 784 208 Z M 716 260 L 762 314 L 796 314 L 784 260 Z',
            fillOpacity: 0.3,
            strokeWidth: 1.5,
          },
        ],
      },
      {
        id: 'met-datalink',
        code: 'MET-COM-11',
        name: 'Enlace de Datos Bidireccional (Weapon Datalink)',
        subtitle: 'Transceptor trasero que recibe actualizaciones de blanco y envía estado del misil al caza',
        category: 'avionics_ai',
        layer: 3,
        explodeOffset: { x: 145, y: 65 },
        labelAnchor: { x: 768, y: 268 },
        massSharePct: 3,
        materials: ['Antena conformada en cola', 'Módulo encriptado baja intercepción'],
        specs: [
          { label: 'Dirección enlace', value: 'Bidireccional', unit: 'avión <-> misil' },
          { label: 'Terceros', value: 'AWACS / F-35', unit: 'guía cooperativa' },
          { label: 'Telemetría retorno', value: 'Combustible + enganche', unit: 'confirmación piloto' },
        ],
        engineeringPrinciple:
          'A diferencia de enlaces unidireccionales antiguos, el Meteor confirma al piloto cuándo encendió su propio radar activo AD4A, cuánta energía restante posee y si ha bloqueado el blanco.',
        tacticalRole:
          'Permite al caza lanzador girar 180° y alejarse mientras un compañero o AWACS actualiza el misil.',
        dependencies: ['met-seeker-x', 'met-imu-cpu'],
        svgPaths: [
          {
            d: 'M 738 242 L 774 242 L 774 256 L 738 256 Z',
            fillOpacity: 0.42,
            strokeWidth: 1.3,
            accent: true,
          },
        ],
      },
      {
        id: 'met-titanium-body',
        code: 'MET-STR-12',
        name: 'Fuselaje Monocasco de Titanio & Acero Inoxidable',
        subtitle: 'Estructura cilíndrica resistente al calentamiento cinético y eyección neumática',
        category: 'structure',
        layer: 0,
        explodeOffset: { x: 0, y: 0 },
        labelAnchor: { x: 382, y: 204 },
        massSharePct: 13,
        materials: ['Aleación titanio Ti-6Al-4V', 'Acero inoxidable PH en sección caliente'],
        specs: [
          { label: 'Longitud total', value: '3.67', unit: 'm' },
          { label: 'Masa lanzamiento', value: '190', unit: 'kg' },
          { label: 'Carga eyección', value: 'Bodega interna', unit: 'o pilón supersónico' },
        ],
        engineeringPrinciple:
          'Reemplaza el aluminio de misiles convencionales por titanio y acero PH en secciones medias y traseras para soportar simultáneamente presiones internas de combustión Ramjet y calentamiento aerodinámico a Mach 4+.',
        tacticalRole:
          'Aporta rigidez estructural durante lanzamientos a altos factores de carga.',
        dependencies: ['met-radome', 'met-warhead', 'met-tail-fins'],
        svgPaths: [
          {
            d: 'M 174 208 L 774 208 L 774 260 L 174 260 Z',
            fillOpacity: 0.14,
            strokeWidth: 1.5,
          },
        ],
      },
    ],
  },
];
