import type { VehicleModel } from '../../types/engineering';

export const TANK_VEHICLES: VehicleModel[] = [
  {
    id: 'm1a2-sepv3-abrams',
    domain: 'tank',
    name: 'M1A2 SEP v3 Abrams',
    designation: 'Carro de Combate Principal (MBT) Pesado',
    origin: 'Estados Unidos (General Dynamics Land Systems)',
    era: '1980 – Presente (Bloque SEP v3 / M1A2C)',
    role: 'Combate blindado de choque, ruptura y supervivencia contra amenazas cinéticas y ATGM',
    summary:
      'Plataforma acorazada de 66.8 toneladas propulsada por turbina de gas multicombustible AGT1500. Integra blindaje compuesto NERA/DU, santabárbara aislada con paneles blow-off, estación remota CROWS-LP, faldones balísticos y defensa activa Trophy.',
    crew: '4 tripulantes (Comandante, Artillero, Cargador, Conductor)',
    dimensions: {
      length: '9.77 m (con cañón)',
      widthOrSpan: '3.66 m',
      heightOrDraft: '2.44 m',
      weightOrDisplacement: '66,800 kg (orden combate)',
    },
    powerplantSummary: '1x Turbina de gas Honeywell AGT1500 (1,500 hp / 1,119 kW) + APU bajo blindaje',
    keyDoctrine:
      'Alta movilidad táctica combinada con letalidad de primer impacto en marcha y máxima supervivencia de la tripulación mediante aislamiento de munición.',
    viewBox: '0 0 920 460',
    datumAxisY: 256,
    silhouettePaths: [
      'M 148 278 L 214 244 L 705 242 L 736 278 L 716 344 L 154 344 Z',
      'M 252 242 L 322 184 L 616 184 L 632 238 Z',
      'M 38 199 L 288 199 L 288 214 L 38 214 Z',
    ],
    ambientDetails: [
      { d: 'M 75 426 L 265 426 M 75 421 L 75 431 M 265 421 L 265 431', noFill: true, strokeWidth: 1, accent: true },
      { d: 'M 140 348 L 745 348', noFill: true, dashed: true, strokeWidth: 0.9 },
      { d: 'M 250 244 L 680 244', noFill: true, strokeWidth: 0.7 },
    ],
    components: [
      {
        id: 'm1-cannon-m256',
        code: 'M1-WPN-01',
        name: 'Cañón Liso M256 (120 mm L/44), Evacuador & Sensor MRS',
        subtitle: 'Tubo cromado autofretted con manguito térmico segmentado y colimador en boca',
        category: 'armament',
        layer: 3,
        explodeOffset: { x: -135, y: -25 },
        labelAnchor: { x: 112, y: 206 },
        massSharePct: 5,
        materials: ['Acero níquel-cromo-molibdeno', 'Manguito térmico aluminio'],
        specs: [
          { label: 'Calibre / Longitud', value: '120 mm', unit: 'L/44 (5.28 m)' },
          { label: 'Presión cámara', value: '~710', unit: 'MPa máx.' },
          { label: 'Velocidad M829A4', value: '1,680', unit: 'm/s' },
        ],
        engineeringPrinciple:
          'El ánima lisa permite disparar dardos subcalibrados APFSDS estabilizados por aletas sin desgaste por estrías. El evacuador de gases succiona humos por diferencia de presión tras el disparo y el espejo MRS en la boca corrige automáticamente la flexión térmica del tubo.',
        tacticalRole:
          'Perfora blindajes pesados modernos a >3,500 m disparando en movimiento.',
        dependencies: ['m1-mantlet-recoil', 'm1-fire-control', 'm1-ammo-bustle'],
        svgPaths: [
          {
            d: 'M 38 201 L 274 201 L 274 212 L 38 212 Z',
            fillOpacity: 0.3,
            strokeWidth: 1.6,
            accent: true,
          },
          {
            d: 'M 142 195 L 184 195 L 184 218 L 142 218 Z',
            fillOpacity: 0.4,
            strokeWidth: 1.3,
          },
          {
            d: 'M 40 194 L 46 194 L 46 201 L 40 201 Z M 95 201 L 95 212 M 218 201 L 218 212',
            noFill: true,
            strokeWidth: 1.1,
          },
        ],
      },
      {
        id: 'm1-mantlet-recoil',
        code: 'M1-REC-02',
        name: 'Escudo del Cañón, Freno Hidroneumático & Cuna',
        subtitle: 'Conjunto basculante estabilizado en 2 ejes para absorber retroceso de 60 toneladas-fuerza',
        category: 'armament',
        layer: 2,
        explodeOffset: { x: -78, y: -38 },
        labelAnchor: { x: 274, y: 208 },
        massSharePct: 4,
        materials: ['Acero fundido balístico', 'Cilindros nitro-hidráulicos concéntricos'],
        specs: [
          { label: 'Recorrido retroceso', value: '~340', unit: 'mm' },
          { label: 'Elevación cañón', value: '+20° / -10°', unit: 'estabilizada' },
          { label: 'Cadencia práctica', value: '8–10', unit: 'disparos/min' },
        ],
        engineeringPrinciple:
          'Dos amortiguadores hidráulicos frenan progresivamente la masa reculante en 34 cm mientras un recuperador de nitrógeno comprimido devuelve el cañón a batería listo para recargar.',
        tacticalRole:
          'Mantiene el eje óptico-balístico estable incluso circulando a 45 km/h campo a través.',
        dependencies: ['m1-cannon-m256', 'm1-turret-armor'],
        svgPaths: [
          {
            d: 'M 254 192 L 304 192 L 304 226 L 254 226 Z',
            fillOpacity: 0.32,
            strokeWidth: 1.5,
          },
          {
            d: 'M 262 198 L 296 198 M 262 219 L 296 219',
            noFill: true,
            strokeWidth: 1.3,
          },
        ],
      },
      {
        id: 'm1-fire-control',
        code: 'M1-OPT-03',
        name: 'Visor Primario Artillero (GPS) & Telémetro Láser',
        subtitle: 'Cámara FLIR 3.ª generación + estabilización independiente de espejo frontal',
        category: 'sensors',
        layer: 3,
        explodeOffset: { x: -55, y: -115 },
        labelAnchor: { x: 352, y: 175 },
        massSharePct: 2,
        materials: ['Óptica de germanio', 'Láser seguro ocular', 'Blindaje puerta protectora'],
        specs: [
          { label: 'Telémetro láser', value: '200 – 8,000', unit: 'm (±5 m)' },
          { label: 'Banda térmica', value: 'FLIR 3.ª Gen', unit: 'LWIR + MWIR' },
          { label: 'Cálculo balístico', value: 'Digital', unit: 'viento, cant, T°' },
        ],
        engineeringPrinciple:
          'La computadora de tiro digital integra mediciones de viento lateral, inclinación del casco (cant), presión barométrica y desgaste del ánima para posicionar automáticamente el cañón con el ángulo de adelanto correcto.',
        tacticalRole:
          'Permite alta probabilidad de impacto al primer disparo de día, noche o humo denso.',
        dependencies: ['m1-turret-armor', 'm1-cannon-m256', 'm1-citv'],
        svgPaths: [
          {
            d: 'M 332 166 L 374 166 L 374 185 L 332 185 Z',
            fillOpacity: 0.38,
            strokeWidth: 1.6,
            accent: true,
          },
          {
            d: 'M 336 171 L 352 171 L 352 180 L 336 180 Z',
            fillOpacity: 0.5,
            strokeWidth: 1,
          },
        ],
      },
      {
        id: 'm1-citv',
        code: 'M1-SEN-04',
        name: 'Visor Independiente del Comandante (CITV)',
        subtitle: 'Cúpula térmica giratoria 360° para adquisición Hunter-Killer continua',
        category: 'sensors',
        layer: 3,
        explodeOffset: { x: -12, y: -138 },
        labelAnchor: { x: 405, y: 165 },
        massSharePct: 2,
        materials: ['Carcasa blindada giroscópica', 'Sensor térmico refrigerado'],
        specs: [
          { label: 'Rotación', value: '360°', unit: 'independiente' },
          { label: 'Modo combate', value: 'Hunter-Killer', unit: 'transferencia auto' },
          { label: 'Elevación campo', value: '+38° / -12°', unit: 'observación urbana' },
        ],
        engineeringPrinciple:
          'Mientras el artillero dispara sobre el blanco A, el comandante escanea otro sector con el CITV; pulsando un botón transfiere automáticamente la torreta hacia el blanco B en menos de 2 segundos.',
        tacticalRole:
          'Multiplica la velocidad de respuesta frente a múltiples amenazas blindadas.',
        dependencies: ['m1-fire-control', 'm1-turret-armor'],
        svgPaths: [
          {
            d: 'M 390 156 L 422 156 L 426 184 L 386 184 Z',
            fillOpacity: 0.36,
            strokeWidth: 1.5,
            accent: true,
          },
          {
            d: 'M 395 162 L 412 162 L 412 174 L 395 174 Z',
            noFill: true,
            strokeWidth: 1,
          },
        ],
      },
      {
        id: 'm1-crows-rws',
        code: 'M1-RWS-05',
        name: 'Estación Remota CROWS-LP (M2HB 12.7 mm)',
        subtitle: 'Torreta estabilizada de perfil bajo operada desde el interior bajo blindaje',
        category: 'armament',
        layer: 3,
        explodeOffset: { x: 25, y: -132 },
        labelAnchor: { x: 468, y: 158 },
        massSharePct: 2,
        materials: ['Aluminio aeroespacial', 'Ametralladora M2 .50 cal', 'Cámaras día/IR'],
        specs: [
          { label: 'Armamento', value: '12.7 × 99 mm', unit: '(o lanzagranadas 40 mm)' },
          { label: 'Perfil reducido', value: 'Low-Profile', unit: 'mejora visibilidad' },
          { label: 'Estabilización', value: '2 ejes', unit: 'seguimiento digital' },
        ],
        engineeringPrinciple:
          'Combina servos eléctricos de bajo perfil con cámara térmica integrada y telémetro láser propio, permitiendo batir infantería, vehículos ligeros y drones sin exponer al comandante fuera de la escotilla.',
        tacticalRole:
          'Defensa cercana en combate urbano y protección contra drones ligeros.',
        dependencies: ['m1-turret-armor', 'm1-citv'],
        svgPaths: [
          {
            d: 'M 442 158 L 494 158 L 498 184 L 440 184 Z',
            fillOpacity: 0.3,
            strokeWidth: 1.4,
          },
          {
            d: 'M 405 152 L 456 152 L 456 157 L 405 157 Z M 458 144 L 488 144 L 488 158 L 458 158 Z',
            fillOpacity: 0.36,
            strokeWidth: 1.3,
          },
        ],
      },
      {
        id: 'm1-turret-armor',
        code: 'M1-TUR-06',
        name: 'Torreta Angular con Blindaje Compuesto NERA/DU',
        subtitle: 'Módulos frontales multicapa de cerámica, acero y uranio empobrecido encapsulado',
        category: 'structure',
        layer: 2,
        explodeOffset: { x: -12, y: -72 },
        labelAnchor: { x: 395, y: 214 },
        massSharePct: 19,
        materials: ['Acero balístico RHA', 'Uranio empobrecido (DU)', 'Revestimiento Kevlar'],
        specs: [
          { label: 'Giro completo 360°', value: '<9', unit: 'segundos' },
          { label: 'Protección frontal', value: '>850', unit: 'mm RHAe est.' },
          { label: 'Revestimiento interior', value: 'Kevlar spall', unit: 'anti-esquirlas' },
        ],
        engineeringPrinciple:
          'El espesor balístico aparente crece con 1 / cos(θ): inclinar las planchas frontales obliga al penetrador a atravesar mayor trayectoria de blindaje y genera momentos flectores que quiebran el dardo.',
        tacticalRole:
          'Protege a los 3 tripulantes de la torre frente a impactos frontales directos de 120/125 mm.',
        dependencies: ['m1-hull-glacis', 'm1-ammo-bustle', 'm1-mantlet-recoil'],
        svgPaths: [
          {
            d: 'M 262 238 L 322 184 L 502 184 L 502 238 Z',
            fillOpacity: 0.22,
            strokeWidth: 1.6,
          },
          {
            d: 'M 282 232 L 328 192 L 352 192 L 320 232 Z',
            fillOpacity: 0.34,
            strokeWidth: 1.1,
          },
        ],
      },
      {
        id: 'm1-ammo-bustle',
        code: 'M1-SAF-07',
        name: 'Santabárbara Trasera con Paneles Blow-Off',
        subtitle: 'Almacén aislado tras mampara corrediza blindada con alivio superior de sobrepresión',
        category: 'power_defense',
        layer: 2,
        explodeOffset: { x: 68, y: -96 },
        labelAnchor: { x: 556, y: 210 },
        massSharePct: 6,
        materials: ['Mampara blindada corrediza', 'Paneles calibrados aluminio superior'],
        specs: [
          { label: 'Capacidad total', value: '42', unit: 'proyectiles 120 mm' },
          { label: 'Apertura puerta', value: '<0.8', unit: 's (pedal cargador)' },
          { label: 'Vía de escape gases', value: 'Vertical', unit: 'fuera de cabina' },
        ],
        engineeringPrinciple:
          'Si un proyectil enemigo perfora el depósito trasero e incendia las cargas propulsoras, los paneles superiores ceden instantáneamente canalizando la energía de la deflagración hacia el cielo sin invadir la cabina de tripulación.',
        tacticalRole:
          'Previene explosiones catastróficas internas multiplicando la tasa de supervivencia humana.',
        dependencies: ['m1-turret-armor', 'm1-cannon-m256'],
        svgPaths: [
          {
            d: 'M 502 184 L 614 184 L 622 236 L 502 236 Z',
            fillOpacity: 0.26,
            strokeWidth: 1.5,
          },
          {
            d: 'M 512 184 L 604 184',
            noFill: true,
            dashed: true,
            strokeWidth: 2,
            accent: true,
          },
          {
            d: 'M 516 196 L 598 196 M 516 208 L 598 208 M 516 220 L 598 220',
            noFill: true,
            strokeWidth: 1,
          },
        ],
      },
      {
        id: 'm1-trophy-aps',
        code: 'M1-APS-08',
        name: 'Sistema de Protección Activa (APS Trophy)',
        subtitle: '4 antenas radar EL/M-2133 y lanzadores laterales de interceptores MEFP',
        category: 'power_defense',
        layer: 3,
        explodeOffset: { x: 112, y: -58 },
        labelAnchor: { x: 632, y: 214 },
        massSharePct: 3,
        materials: ['Paneles radar AESA banda corta', 'Cargas MEFP fragmentación dirigida'],
        specs: [
          { label: 'Cobertura', value: '360°', unit: 'hemisferio completo' },
          { label: 'Tiempo reacción', value: '<300', unit: 'ms' },
          { label: 'Amenazas detenidas', value: 'RPG / ATGM', unit: 'carga hueca' },
        ],
        engineeringPrinciple:
          'Cuatro radares planos detectan misiles entrantes en milisegundos, calculan el punto exacto de impacto y disparan proyectiles MEFP que detonan la ojiva enemiga a distancia segura del blindaje.',
        tacticalRole:
          'Defiende contra emboscadas de misiles antitanque y lanzacohetes portátiles.',
        dependencies: ['m1-turret-armor', 'm1-apu-power'],
        svgPaths: [
          {
            d: 'M 616 194 L 652 194 L 652 232 L 616 232 Z',
            fillOpacity: 0.36,
            strokeWidth: 1.6,
            accent: true,
          },
          {
            d: 'M 622 200 L 646 200 L 646 218 L 622 218 Z',
            noFill: true,
            strokeWidth: 1.1,
          },
        ],
      },
      {
        id: 'm1-hull-glacis',
        code: 'M1-HUL-09',
        name: 'Barcaza, Glacis Inclinado & Plancha Ventral Anti-IED',
        subtitle: 'Casco acorazado con módulo frontal pesado y puesto de conducción reclinado',
        category: 'structure',
        layer: 0,
        explodeOffset: { x: 0, y: 0 },
        labelAnchor: { x: 255, y: 266 },
        massSharePct: 24,
        materials: ['Acero RHA laminado', 'Compuesto NERA frontal', 'Plancha anti-minas SEP v3'],
        specs: [
          { label: 'Inclinación glacis', value: '82°', unit: 'respecto vertical' },
          { label: 'Puesto conductor', value: '3 periscopios', unit: '+ cámara térmica' },
          { label: 'Tanques fuel', value: '1,909 L', unit: 'compartimentados' },
        ],
        engineeringPrinciple:
          'Combina un glacis superior extremadamente inclinado que provoca rebotes con bloques frontales compuestos y una placa ventral engrosada que dispersa la onda expansiva de minas enterradas.',
        tacticalRole:
          'Constituye la espina dorsal resistente del vehículo de 66.8 toneladas.',
        dependencies: ['m1-side-skirts', 'm1-suspension-tracks', 'm1-agt1500'],
        svgPaths: [
          {
            d: 'M 148 278 L 216 244 L 694 244 L 732 276 L 714 304 L 160 304 Z',
            fillOpacity: 0.16,
            strokeWidth: 1.6,
          },
          {
            d: 'M 164 274 L 222 248 L 265 248 L 235 288 L 164 288 Z',
            fillOpacity: 0.3,
            strokeWidth: 1.2,
          },
        ],
      },
      {
        id: 'm1-side-skirts',
        code: 'M1-SKT-10',
        name: 'Faldones Balísticos Articulados & Cajas ARAT',
        subtitle: '7 paneles blindados laterales abatibles para proteger rodadura y laterales de barcaza',
        category: 'structure',
        layer: 3,
        explodeOffset: { x: -45, y: 65 },
        labelAnchor: { x: 410, y: 294 },
        massSharePct: 5,
        materials: ['Blindaje compuesto laminado', 'Cajas modulares explosivas ARAT'],
        specs: [
          { label: 'Segmentos por lado', value: '7', unit: 'paneles abatibles' },
          { label: 'Paneles frontales', value: 'Reforzados', unit: 'mayor espesor' },
          { label: 'Mantenimiento', value: 'Bisagra', unit: 'acceso rápido ruedas' },
        ],
        engineeringPrinciple:
          'Actúan como blindaje espaciado frente a cohetes RPG de carga hueca, provocando la detonación prematura del cono de cobre antes de que el chorro alcance las ruedas o el casco principal.',
        tacticalRole:
          'Protege los flancos vulnerables y contiene el polvo levantado por las orugas.',
        dependencies: ['m1-hull-glacis', 'm1-suspension-tracks'],
        svgPaths: [
          {
            d: 'M 168 278 L 712 278 L 712 314 L 168 314 Z',
            fillOpacity: 0.22,
            strokeWidth: 1.4,
          },
          {
            d: 'M 244 278 L 244 314 M 322 278 L 322 314 M 400 278 L 400 314 M 478 278 L 478 314 M 556 278 L 556 314 M 634 278 L 634 314',
            noFill: true,
            strokeWidth: 1.1,
          },
        ],
      },
      {
        id: 'm1-agt1500',
        code: 'M1-PRP-11',
        name: 'Turbina de Gas Honeywell AGT1500 & Transmisión X-1100',
        subtitle: 'Ciclo Brayton recuperativo de 1,500 hp acoplado a transmisión hidromecánica',
        category: 'propulsion',
        layer: 1,
        explodeOffset: { x: 118, y: 14 },
        labelAnchor: { x: 608, y: 268 },
        massSharePct: 12,
        materials: ['Superaleaciones Inconel', 'Recuperador térmico acero inoxidable'],
        specs: [
          { label: 'Potencia', value: '1,500', unit: 'hp (1,119 kW)' },
          { label: 'Par motor', value: '3,754', unit: 'Nm' },
          { label: 'Combustibles', value: 'JP-8 / Diésel', unit: 'multicombustible' },
          { label: 'Cambio completo', value: '<60', unit: 'minutos' },
        ],
        engineeringPrinciple:
          'Emplea un intercambiador recuperativo que precalienta el aire comprimido con los gases de escape, entregando altísimo par de arranque sin vibraciones de pistones y con arranque instantáneo a -40 °C.',
        tacticalRole:
          'Acelera 66.8 t de 0 a 32 km/h en ~7 segundos y permite extracción rápida de la línea de fuego.',
        dependencies: ['m1-hull-glacis', 'm1-suspension-tracks'],
        svgPaths: [
          {
            d: 'M 526 250 L 688 250 L 688 292 L 526 292 Z',
            fillOpacity: 0.3,
            strokeWidth: 1.6,
          },
          {
            d: 'M 552 254 L 552 288 M 586 254 L 586 288 M 622 254 L 622 288 M 656 254 L 656 288 M 540 244 L 682 244',
            noFill: true,
            strokeWidth: 1.2,
          },
        ],
      },
      {
        id: 'm1-apu-power',
        code: 'M1-PWR-12',
        name: 'Unidad Auxiliar Bajo Blindaje (UAAPU) & Alternador',
        subtitle: 'Generador compacto SEP v3 para vigilancia silenciosa sin encender la turbina',
        category: 'power_defense',
        layer: 2,
        explodeOffset: { x: 138, y: -15 },
        labelAnchor: { x: 706, y: 268 },
        massSharePct: 3,
        materials: ['Carcasa blindada esponson', 'Baterías AGM alta descarga', 'Alternador 400+ A'],
        specs: [
          { label: 'Ubicación SEP v3', value: 'Bajo blindaje', unit: 'lateral trasero' },
          { label: 'Red eléctrica', value: '28 V DC', unit: 'alta capacidad' },
          { label: 'Ahorro fuel ralentí', value: '>75%', unit: 'vs turbina AGT1500' },
        ],
        engineeringPrinciple:
          'Alimenta visores FLIR, comunicaciones digitales, APS Trophy y refrigeración manteniendo apagada la turbina de 1,500 hp, reduciendo radicalmente el consumo logístico y la firma térmica de escape.',
        tacticalRole:
          'Fundamental para sostener posiciones de vigilancia prolongada antes de iniciar un asalto.',
        dependencies: ['m1-agt1500', 'm1-trophy-aps', 'm1-fire-control'],
        svgPaths: [
          {
            d: 'M 690 254 L 728 258 L 728 288 L 690 288 Z',
            fillOpacity: 0.32,
            strokeWidth: 1.4,
          },
          {
            d: 'M 698 262 L 720 262 M 698 270 L 720 270',
            noFill: true,
            strokeWidth: 1,
          },
        ],
      },
      {
        id: 'm1-suspension-tracks',
        code: 'M1-MOB-13',
        name: 'Rodadura (7 Ruedas), Rueda Tractora & Orugas T158',
        subtitle: 'Barras de torsión de alto recorrido, tensora delantera, piñón trasero y zapatas caucho',
        category: 'propulsion',
        layer: 1,
        explodeOffset: { x: 0, y: 98 },
        labelAnchor: { x: 432, y: 332 },
        massSharePct: 11,
        materials: ['Acero de barras de torsión', 'Ruedas aluminio forjado', 'Zapatas caucho T158'],
        specs: [
          { label: 'Presión sobre suelo', value: '106', unit: 'kPa (~15.4 psi)' },
          { label: 'Velocidad máx.', value: '67', unit: 'km/h (limitada)' },
          { label: 'Ruedas por flanco', value: '7 dobles', unit: '+ 1 tensora + 1 tractora' },
        ],
        engineeringPrinciple:
          'Distribuye 66.8 t sobre una superficie extensa para evitar hundimiento en terreno blando. Los amortiguadores rotativos en las estaciones 1, 2 y 7 absorben saltos de alta velocidad preservando la estabilidad de tiro.',
        tacticalRole:
          'Permite cruzar trincheras de 2.7 m y escalones verticales de 1.07 m a gran velocidad.',
        dependencies: ['m1-hull-glacis', 'm1-agt1500', 'm1-side-skirts'],
        svgPaths: [
          {
            d: 'M 154 304 L 714 304 C 734 304, 738 338, 714 346 L 164 346 C 142 346, 138 304, 154 304 Z',
            fillOpacity: 0.22,
            strokeWidth: 1.6,
          },
          {
            d: 'M 155 316 A 11 11 0 1 0 177 316 A 11 11 0 1 0 155 316 M 192 328 A 14 14 0 1 0 220 328 A 14 14 0 1 0 192 328 M 266 328 A 14 14 0 1 0 294 328 A 14 14 0 1 0 266 328 M 340 328 A 14 14 0 1 0 368 328 A 14 14 0 1 0 340 328 M 414 328 A 14 14 0 1 0 442 328 A 14 14 0 1 0 414 328 M 488 328 A 14 14 0 1 0 516 328 A 14 14 0 1 0 488 328 M 562 328 A 14 14 0 1 0 590 328 A 14 14 0 1 0 562 328 M 636 328 A 14 14 0 1 0 664 328 A 14 14 0 1 0 636 328 M 694 316 A 13 13 0 1 0 720 316 A 13 13 0 1 0 694 316',
            fillOpacity: 0.3,
            strokeWidth: 1.3,
          },
        ],
      },
    ],
  },
  {
    id: 'leopard-2a7v',
    domain: 'tank',
    name: 'Krauss-Maffei Wegmann Leopard 2A7V',
    designation: 'Carro de Combate Principal (MBT) Europeo',
    origin: 'Alemania (KMW / Rheinmetall)',
    era: '1979 – Presente (Estándar 2A7V)',
    role: 'Combate de alta intensidad con cañón largo L/55A1 y alta autonomía diésel',
    summary:
      'Referente europeo de ingeniería blindada. Combina el cañón de alta presión Rh-120 L/55A1 de 6.6 metros con cuña balística hueca "Arrowhead", torreta 100% eléctrica, motor diésel biturbo V12 MTU MB 873 y gestión térmica optimizada.',
    crew: '4 tripulantes (Comandante, Artillero, Cargador, Conductor)',
    dimensions: {
      length: '10.97 m (con cañón L/55A1)',
      widthOrSpan: '3.76 m',
      heightOrDraft: '3.03 m',
      weightOrDisplacement: '66,500 kg',
    },
    powerplantSummary: '1x Diésel V12 Biturbo MTU MB 873 Ka-501 (1,500 hp) + APU Steyr 17 kW',
    keyDoctrine:
      'Superioridad cinética a distancias extremas (hasta 5,000 m) con logística diésel eficiente y accionamiento eléctrico libre de fluido hidráulico.',
    viewBox: '0 0 920 460',
    datumAxisY: 256,
    silhouettePaths: [
      'M 148 276 L 208 244 L 705 242 L 736 278 L 718 344 L 158 344 Z',
      'M 206 226 L 284 184 L 602 184 L 614 238 L 260 238 Z',
      'M 22 199 L 274 199 L 274 212 L 22 212 Z',
    ],
    ambientDetails: [
      { d: 'M 75 426 L 265 426 M 75 421 L 75 431 M 265 421 L 265 431', noFill: true, strokeWidth: 1, accent: true },
      { d: 'M 140 348 L 745 348', noFill: true, dashed: true, strokeWidth: 0.9 },
    ],
    components: [
      {
        id: 'leo-l55a1-gun',
        code: 'L2-WPN-01',
        name: 'Cañón Rheinmetall Rh-120 L/55A1 (6.6 m) & Bobina DM11',
        subtitle: 'Tubo alargado de alta presión cromado interiormente con programación inductiva airburst',
        category: 'armament',
        layer: 3,
        explodeOffset: { x: -145, y: -28 },
        labelAnchor: { x: 105, y: 205 },
        massSharePct: 6,
        materials: ['Acero electroescoria ESR cromado', 'Camisa térmica fibra carbono/aluminio'],
        specs: [
          { label: 'Longitud tubo', value: '6.60', unit: 'm (55 calibres)' },
          { label: 'Presión diseño A1', value: '>750', unit: 'MPa' },
          { label: 'Velocidad DM73', value: '1,750+', unit: 'm/s' },
        ],
        engineeringPrinciple:
          'Al extender el ánima de 44 a 55 calibres, los gases de la pólvora expanden durante más tiempo aumentando la energía cinética en boca (E = ½·m·v²) en torno al 15–20%. Una bobina inductiva programa la espoleta de proyectiles DM11 para detonar en el aire.',
        tacticalRole:
          'Bate blindajes pesados a mayor alcance y destruye posiciones cubiertas o drones con explosión aérea.',
        dependencies: ['leo-wedge-modules', 'leo-emes15'],
        svgPaths: [
          {
            d: 'M 22 199 L 272 199 L 272 211 L 22 211 Z',
            fillOpacity: 0.3,
            strokeWidth: 1.6,
            accent: true,
          },
          {
            d: 'M 122 194 L 164 194 L 164 216 L 122 216 Z',
            fillOpacity: 0.4,
            strokeWidth: 1.3,
          },
          {
            d: 'M 24 193 L 32 193 L 32 199 L 24 199 Z M 78 199 L 78 211 M 204 199 L 204 211',
            noFill: true,
            strokeWidth: 1.1,
          },
        ],
      },
      {
        id: 'leo-wedge-modules',
        code: 'L2-ARM-02',
        name: 'Módulos de Cuña Balística Hueca ("Arrowhead")',
        subtitle: 'Punta espaciada NERA montada delante del escudo frontal de la torreta',
        category: 'structure',
        layer: 3,
        explodeOffset: { x: -72, y: -62 },
        labelAnchor: { x: 256, y: 214 },
        massSharePct: 7,
        materials: ['Placas espaciadas de acero/elastómero', 'Cerámica modular'],
        specs: [
          { label: 'Geometría', value: 'Cuña hueca', unit: 'doble pendiente' },
          { label: 'Efecto físico', value: 'Cizalladura', unit: 'fractura de dardo' },
          { label: 'Mantenimiento', value: 'Alistamiento', unit: 'reemplazo modular' },
        ],
        engineeringPrinciple:
          'La cavidad de aire interna detrás de las placas oblicuas genera ondas de choque asimétricas que inducen flexión en penetradores largos APFSDS y dispersan el chorro metálico de cargas huecas antes del núcleo blindado.',
        tacticalRole:
          'Incrementa drásticamente la resistencia frontal de la torre con menor masa que un bloque macizo.',
        dependencies: ['leo-turret-electric', 'leo-l55a1-gun'],
        svgPaths: [
          {
            d: 'M 206 226 L 284 184 L 306 238 L 252 238 Z',
            fillOpacity: 0.36,
            strokeWidth: 1.6,
            accent: true,
          },
          {
            d: 'M 225 224 L 278 194',
            noFill: true,
            dashed: true,
            strokeWidth: 1,
          },
        ],
      },
      {
        id: 'leo-emes15',
        code: 'L2-OPT-03',
        name: 'Visor Principal EMES 15 & Termografía ATTICA',
        subtitle: 'Módulo óptico encastrado en el frente de torre con doble compuerta blindada',
        category: 'sensors',
        layer: 3,
        explodeOffset: { x: -35, y: -116 },
        labelAnchor: { x: 320, y: 192 },
        massSharePct: 2,
        materials: ['Detectores HgCdTe banda 8–12 μm', 'Telémetro láser Nd:YAG'],
        specs: [
          { label: 'Alcance detección', value: '>5,000', unit: 'm día/noche' },
          { label: 'Resolución térmica', value: 'ATTICA 3.ª Gen', unit: 'alta definición' },
          { label: 'Rastreador blanco', value: 'Auto-tracker', unit: 'seguimiento digital' },
        ],
        engineeringPrinciple:
          'Su espejo primario estabilizado en dos ejes desacopla la línea de puntería de los baches de la barcaza mientras los sensores infrarrojos ATTICA ven a través de cortinas de humo táctico.',
        tacticalRole:
          'Garantiza puntería letal a larga distancia en condiciones climáticas adversas.',
        dependencies: ['leo-turret-electric', 'leo-l55a1-gun', 'leo-peri-r17'],
        svgPaths: [
          {
            d: 'M 296 184 L 338 184 L 338 212 L 296 212 Z',
            fillOpacity: 0.4,
            strokeWidth: 1.5,
            accent: true,
          },
          {
            d: 'M 304 190 L 328 190 L 328 206 L 304 206 Z',
            noFill: true,
            strokeWidth: 1,
          },
        ],
      },
      {
        id: 'leo-peri-r17',
        code: 'L2-SEN-04',
        name: 'Periscopio Panorámico del Comandante PERI R17A3',
        subtitle: 'Torreta óptica giroestabilizada de 360° acoplada al sistema digital IFIS',
        category: 'sensors',
        layer: 3,
        explodeOffset: { x: 0, y: -140 },
        labelAnchor: { x: 375, y: 165 },
        massSharePct: 2,
        materials: ['Ópticas multi-espectrales', 'Giroscopios fibra óptica'],
        specs: [
          { label: 'Cobertura', value: '360°', unit: 'panorámica continua' },
          { label: 'Integración mando', value: 'IFIS', unit: 'gestión táctica' },
          { label: 'Modo combate', value: 'Hunter-Killer', unit: 'relevo inmediato' },
        ],
        engineeringPrinciple:
          'Elevado sobre el techo de torre para observar sobre crestas manteniendo el casco oculto (hull-down), proyectando imágenes térmicas y datos tácticos de red directamente en la estación del jefe de carro.',
        tacticalRole:
          'Permite detectar emboscadas antes de exponer la barcaza o el cañón.',
        dependencies: ['leo-emes15', 'leo-turret-electric'],
        svgPaths: [
          {
            d: 'M 358 154 L 394 154 L 398 184 L 354 184 Z',
            fillOpacity: 0.36,
            strokeWidth: 1.5,
            accent: true,
          },
          {
            d: 'M 364 162 L 382 162 L 382 174 L 364 174 Z',
            noFill: true,
            strokeWidth: 1,
          },
        ],
      },
      {
        id: 'leo-turret-electric',
        code: 'L2-TUR-05',
        name: 'Torreta Soldada 100% Eléctrica & Santabárbara',
        subtitle: 'Sistema eléctrico libre de aceite hidráulico inflamable + protección QBN y clima 10 kW',
        category: 'structure',
        layer: 2,
        explodeOffset: { x: 18, y: -84 },
        labelAnchor: { x: 455, y: 210 },
        massSharePct: 16,
        materials: ['Acero balístico + tungsteno/cerámica', 'Servomotores eléctricos sin escobillas'],
        specs: [
          { label: 'Accionamiento', value: '100% Eléctrico', unit: 'cero fluido hidráulico' },
          { label: 'Munición lista', value: '15', unit: 'proyectiles en torre' },
          { label: 'Climatización', value: '10 kW', unit: 'confort tripulación' },
        ],
        engineeringPrinciple:
          'Eliminar el circuito hidráulico de alta presión dentro de la cámara de combate suprime el riesgo de incendio por pulverización de aceite si una esquirla perfora la coraza, además de permitir operación silenciosa con baterías.',
        tacticalRole:
          'Brinda alta cadencia, respuesta instantánea de giro y ambiente presurizado QBN.',
        dependencies: ['leo-wedge-modules', 'leo-hull-addon', 'leo-smoke-dischargers'],
        svgPaths: [
          {
            d: 'M 284 184 L 598 184 L 614 238 L 306 238 Z',
            fillOpacity: 0.2,
            strokeWidth: 1.6,
          },
          {
            d: 'M 505 184 L 505 238 M 518 192 L 592 192 L 602 232 L 518 232 Z',
            noFill: true,
            strokeWidth: 1,
          },
        ],
      },
      {
        id: 'leo-smoke-dischargers',
        code: 'L2-DEF-06',
        name: 'Baterías Lanzafumígenos 76 mm (16 Tubos) & Alerta Láser',
        subtitle: 'Morteros de cortina multiespectral (visual + infrarroja) montados en flancos de torre',
        category: 'power_defense',
        layer: 3,
        explodeOffset: { x: 85, y: -96 },
        labelAnchor: { x: 525, y: 204 },
        massSharePct: 2,
        materials: ['Tubos aluminio reforzado', 'Granadas de fósforo rojo / latón IR'],
        specs: [
          { label: 'Tubos totales', value: '16', unit: '(8 por flanco torre)' },
          { label: 'Despliegue nube', value: '<1.5', unit: 'segundos' },
          { label: 'Espectro bloqueo', value: 'Visual + IR', unit: 'bloquea láser ATGM' },
        ],
        engineeringPrinciple:
          'Al detectar iluminación láser de un misil guiado, los tubos disparan granadas que crean una cortina opaca tanto en luz visible como en infrarrojo térmico en menos de 2 segundos para romper el guiado enemigo.',
        tacticalRole:
          'Permite maniobras de retroceso a cubierto ante emboscadas antitanque.',
        dependencies: ['leo-turret-electric', 'leo-peri-r17'],
        svgPaths: [
          {
            d: 'M 488 202 L 538 194 L 542 216 L 492 224 Z',
            fillOpacity: 0.34,
            strokeWidth: 1.4,
            accent: true,
          },
          {
            d: 'M 495 206 L 532 199 M 497 212 L 534 205 M 499 218 L 536 211',
            noFill: true,
            strokeWidth: 1.1,
          },
        ],
      },
      {
        id: 'leo-hull-addon',
        code: 'L2-HUL-07',
        name: 'Chasis Soldado & Paquete Frontal Modular 2A7V',
        subtitle: 'Bloque compuesto desmontable en nariz frontal + placa ventral anti-minas STANAG 4',
        category: 'structure',
        layer: 0,
        explodeOffset: { x: 0, y: 0 },
        labelAnchor: { x: 245, y: 266 },
        massSharePct: 24,
        materials: ['Acero de ultra dureza', 'Módulos tungsteno/cerámica intercambiables'],
        specs: [
          { label: 'Protección frontal', value: 'Módulo 2A7V', unit: 'reemplazable en campo' },
          { label: 'Resistencia minas', value: 'STANAG 4569', unit: 'nivel 4a/4b' },
          { label: 'Cámara conductor', value: 'SPECTUS', unit: 'fusión térmica + nocturna' },
        ],
        engineeringPrinciple:
          'Su arquitectura modular permite atornillar nuevos paquetes de blindaje frontal y ventral a medida que evolucionan las amenazas cinéticas sin cortar ni reconstruir el chasis portante.',
        tacticalRole:
          'Resiste impactos frontales y explosiones de minas pesadas conservando movilidad.',
        dependencies: ['leo-skirts', 'leo-tracks-torsion', 'leo-mtu-diesel'],
        svgPaths: [
          {
            d: 'M 148 276 L 210 244 L 696 244 L 732 278 L 714 304 L 160 304 Z',
            fillOpacity: 0.16,
            strokeWidth: 1.6,
          },
          {
            d: 'M 150 275 L 214 244 L 260 244 L 222 292 L 156 292 Z',
            fillOpacity: 0.32,
            strokeWidth: 1.4,
          },
        ],
      },
      {
        id: 'leo-skirts',
        code: 'L2-SKT-08',
        name: 'Faldones Pesados Compuestos & Guardabarros',
        subtitle: 'Planchas frontales de gran espesor en primer tercio + paneles laterales segmentados',
        category: 'structure',
        layer: 3,
        explodeOffset: { x: -45, y: 65 },
        labelAnchor: { x: 405, y: 294 },
        massSharePct: 6,
        materials: ['Acero + elastómero balístico', 'Goma reforzada trasera'],
        specs: [
          { label: 'Sección delantera', value: 'Alta densidad', unit: 'protege compartimento' },
          { label: 'Paneles laterales', value: '8', unit: 'módulos por lado' },
          { label: 'Faldón guardabarros', value: 'Articulado', unit: 'acero flexible' },
        ],
        engineeringPrinciple:
          'Los tres segmentos delanteros de gran espesor blindan el arco frontal de 30° donde descansan el conductor y las reservas de munición en barcaza contra proyectiles HEAT y autocañones.',
        tacticalRole:
          'Blinda los costados críticos de la suspensión sin exceder el gálibo ferroviario.',
        dependencies: ['leo-hull-addon', 'leo-tracks-torsion'],
        svgPaths: [
          {
            d: 'M 164 276 L 298 276 L 298 314 L 164 314 Z',
            fillOpacity: 0.34,
            strokeWidth: 1.5,
          },
          {
            d: 'M 298 282 L 712 282 L 712 312 L 298 312 Z',
            fillOpacity: 0.2,
            strokeWidth: 1.3,
          },
          {
            d: 'M 366 282 L 366 312 M 434 282 L 434 312 M 502 282 L 502 312 M 570 282 L 570 312 M 638 282 L 638 312',
            noFill: true,
            strokeWidth: 1,
          },
        ],
      },
      {
        id: 'leo-mtu-diesel',
        code: 'L2-PRP-09',
        name: 'Motor Diésel V12 Biturbo MTU MB 873 Ka-501',
        subtitle: 'Bloque policarburante de 47.6 litros acoplado a transmisión automática Renk HSWL 354',
        category: 'propulsion',
        layer: 1,
        explodeOffset: { x: 108, y: 22 },
        labelAnchor: { x: 604, y: 272 },
        massSharePct: 14,
        materials: ['Bloque aleación ligera', 'Pistones forjados', 'Doble turbocompresor'],
        specs: [
          { label: 'Cilindrada', value: '47.6', unit: 'litros V12 90°' },
          { label: 'Potencia', value: '1,500', unit: 'hp @ 2,600 rpm' },
          { label: 'Autonomía carretera', value: '~450', unit: 'km (1,160 L)' },
          { label: 'Cambio Powerpack', value: '<35', unit: 'minutos en campaña' },
        ],
        engineeringPrinciple:
          'Alcanza ~42% de rendimiento térmico, consumiendo menos de la mitad de combustible en esperas tácticas frente a una turbina de gas y permitiendo cambiar todo el bloque motor-transmisión en media hora.',
        tacticalRole:
          'Extiende la autonomía logística de las brigadas acorazadas en marchas largas.',
        dependencies: ['leo-hull-addon', 'leo-cooling-deck', 'leo-tracks-torsion'],
        svgPaths: [
          {
            d: 'M 522 252 L 682 252 L 682 296 L 522 296 Z',
            fillOpacity: 0.3,
            strokeWidth: 1.6,
          },
          {
            d: 'M 542 260 L 664 260 M 542 272 L 664 272 M 542 284 L 664 284 M 574 252 L 574 296 M 628 252 L 628 296',
            noFill: true,
            strokeWidth: 1.1,
          },
        ],
      },
      {
        id: 'leo-cooling-deck',
        code: 'L2-THM-10',
        name: 'Cubierta de Radiadores & Difusores Térmicos IR',
        subtitle: 'Doble ventilador axial trasero con mezcla de aire frío sobre escapes traseros',
        category: 'power_defense',
        layer: 2,
        explodeOffset: { x: 104, y: -56 },
        labelAnchor: { x: 632, y: 238 },
        massSharePct: 5,
        materials: ['Rejillas blindadas deflectoras', 'Ventiladores hidráulicos de paso variable'],
        specs: [
          { label: 'Capacidad vadeo', value: '4.0 m', unit: 'admisión sumergible' },
          { label: 'Mezcla escape', value: 'Aire frío', unit: 'baja huella IR' },
          { label: 'Protección balística', value: 'Lamas oblicuas', unit: 'anti-esquirlas' },
        ],
        engineeringPrinciple:
          'Los ventiladores de refrigeración mezclan aire ambiental con los gases calientes de escape del V12 antes de expulsarlos por rejillas traseras bajas, reduciendo el contraste infrarrojo frente a sensores enemigos.',
        tacticalRole:
          'Permite operar en climas desérticos extremos (+50 °C) sin sobrecalentar el grupo motopropulsor.',
        dependencies: ['leo-mtu-diesel', 'leo-apu-steyr'],
        svgPaths: [
          {
            d: 'M 544 234 L 696 234 L 704 252 L 544 252 Z',
            fillOpacity: 0.28,
            strokeWidth: 1.4,
          },
          {
            d: 'M 570 243 A 9 9 0 1 0 588 243 A 9 9 0 1 0 570 243 M 646 243 A 9 9 0 1 0 664 243 A 9 9 0 1 0 646 243',
            noFill: true,
            strokeWidth: 1.2,
          },
        ],
      },
      {
        id: 'leo-apu-steyr',
        code: 'L2-PWR-11',
        name: 'APU Steyr 17 kW & Supercondensadores "Silent Watch"',
        subtitle: 'Generador auxiliar diésel encapsulado integrado en el compartimento trasero derecho',
        category: 'power_defense',
        layer: 2,
        explodeOffset: { x: 142, y: -12 },
        labelAnchor: { x: 708, y: 268 },
        massSharePct: 4,
        materials: ['Motor auxiliar Steyr M12', 'Banco de supercondensadores de picos'],
        specs: [
          { label: 'Potencia continua', value: '17', unit: 'kW' },
          { label: 'Modo Silent Watch', value: 'Motor V12', unit: 'apagado' },
          { label: 'Picos giro torre', value: 'Cubiertos', unit: 'sin caída tensión' },
        ],
        engineeringPrinciple:
          'Combina un pequeño diésel silenciado de 17 kW con supercondensadores que absorben picos instantáneos de corriente cuando la torreta eléctrica gira rápidamente durante una emboscada silenciosa.',
        tacticalRole:
          'Sostiene sistemas de combate, climatización y comunicaciones horas enteras con mínima huella acústica.',
        dependencies: ['leo-mtu-diesel', 'leo-turret-electric', 'leo-cooling-deck'],
        svgPaths: [
          {
            d: 'M 686 254 L 728 258 L 728 290 L 686 290 Z',
            fillOpacity: 0.32,
            strokeWidth: 1.4,
          },
          {
            d: 'M 696 264 L 718 264 M 696 274 L 718 274',
            noFill: true,
            strokeWidth: 1,
          },
        ],
      },
      {
        id: 'leo-tracks-torsion',
        code: 'L2-MOB-12',
        name: 'Suspensión Reforzada (7 Ejes) & Orugas Diehl 570F',
        subtitle: 'Barras de torsión recalibradas 2A7V, topes hidráulicos y piñón motriz trasero',
        category: 'propulsion',
        layer: 1,
        explodeOffset: { x: 0, y: 98 },
        labelAnchor: { x: 432, y: 332 },
        massSharePct: 12,
        materials: ['Acero resorte alto límite elástico', 'Eslabones forjados con pernos goma'],
        specs: [
          { label: 'Velocidad máxima', value: '65–70', unit: 'km/h' },
          { label: 'Pendiente máxima', value: '60%', unit: 'gradiente' },
          { label: 'Zanja superable', value: '3.0', unit: 'm' },
        ],
        engineeringPrinciple:
          'La calibración de las barras de torsión y los topes hidráulicos avanzados absorben las 66.5 toneladas del paquete 2A7V reduciendo el cabeceo al frenar bruscamente para estabilizar el disparo.',
        tacticalRole:
          'Conserva agilidad todoterreno pese al aumento de blindaje de la versión V.',
        dependencies: ['leo-hull-addon', 'leo-mtu-diesel', 'leo-skirts'],
        svgPaths: [
          {
            d: 'M 156 304 L 716 304 C 734 304, 738 338, 716 346 L 166 346 C 144 346, 140 304, 156 304 Z',
            fillOpacity: 0.22,
            strokeWidth: 1.6,
          },
          {
            d: 'M 158 316 A 11 11 0 1 0 180 316 A 11 11 0 1 0 158 316 M 196 328 A 14 14 0 1 0 224 328 A 14 14 0 1 0 196 328 M 270 328 A 14 14 0 1 0 298 328 A 14 14 0 1 0 270 328 M 344 328 A 14 14 0 1 0 372 328 A 14 14 0 1 0 344 328 M 418 328 A 14 14 0 1 0 446 328 A 14 14 0 1 0 418 328 M 492 328 A 14 14 0 1 0 520 328 A 14 14 0 1 0 492 328 M 566 328 A 14 14 0 1 0 594 328 A 14 14 0 1 0 566 328 M 640 328 A 14 14 0 1 0 668 328 A 14 14 0 1 0 640 328 M 694 316 A 13 13 0 1 0 720 316 A 13 13 0 1 0 694 316',
            fillOpacity: 0.3,
            strokeWidth: 1.3,
          },
        ],
      },
    ],
  },
];
