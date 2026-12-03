import type { VehicleModel } from '../../types/engineering';

export const SHIP_VEHICLES: VehicleModel[] = [
  {
    id: 'arleigh-burke-flight-iii',
    domain: 'ship',
    name: 'Destructor Clase Arleigh Burke (Flight III)',
    designation: 'Destructor de Misiles Guiados (DDG) // Defensa Aérea y Antimisil',
    origin: 'Estados Unidos (Huntington Ingalls / Bath Iron Works)',
    era: '1991 – Presente (Flight III 2023+)',
    role: 'Escolta de flota, defensa aérea de área y defensa contra misiles balísticos (IAMD)',
    summary:
      'Buque escolta equipado con Aegis Baseline 10 y el radar digital GaN AN/SPY-6(V)1 AMDR. Su casco de acero AH-36, 96 celdas verticales Mk 41 VLS, sonar de bulbo SQS-53C, defensa cercana CIWS y planta de 12 MW lo convierten en un nodo IAMD completo.',
    crew: '~329 marinos y oficiales',
    dimensions: {
      length: '155.3 m',
      widthOrSpan: '20.0 m (manga)',
      heightOrDraft: '9.4 m (calado)',
      weightOrDisplacement: '9,700 toneladas (plena carga)',
    },
    powerplantSummary: '4x Turbinas de gas GE LM2500 (105,000 shp COGAG) + 3x Generadores Rolls-Royce 4 MW',
    keyDoctrine:
      'Defensa integrada aérea y antimisil (IAMD): detectar, rastrear e interceptar simultáneamente misiles balísticos exoatmosféricos y misiles rozadores de olas.',
    viewBox: '0 0 920 460',
    datumAxisY: 302,
    silhouettePaths: [
      'M 68 256 L 165 268 L 814 268 L 832 282 L 802 324 L 136 324 L 84 316 Z',
      'M 255 268 L 284 196 L 372 192 L 408 118 L 434 118 L 456 196 L 560 198 L 585 268 L 664 268 L 664 226 L 746 226 L 758 268 Z',
    ],
    ambientDetails: [
      { d: 'M 42 302 L 875 302', noFill: true, dashed: true, strokeWidth: 1, accent: true },
      { d: 'M 75 426 L 265 426 M 75 421 L 75 431 M 265 421 L 265 431', noFill: true, strokeWidth: 1, accent: true },
      { d: 'M 190 282 L 190 322 M 310 282 L 310 322 M 465 282 L 465 322 M 615 282 L 615 322 M 730 282 L 730 322', noFill: true, strokeWidth: 0.7 },
    ],
    components: [
      {
        id: 'ddg-sonar-bow',
        code: 'DDG-SON-01',
        name: 'Domo de Sonar AN/SQS-53C & Bulbo Hidrodinámico',
        subtitle: 'Cúpula compuesta acústica bajo la proa para detección activa/pasiva antisubmarina',
        category: 'sensors',
        layer: 2,
        explodeOffset: { x: -115, y: 78 },
        labelAnchor: { x: 102, y: 326 },
        massSharePct: 4,
        materials: ['Domo caucho-acero acústicamente transparente', 'Transductores cerámicos PZT'],
        specs: [
          { label: 'Banda frecuencia', value: 'Baja / Media', unit: '3.5 kHz típico' },
          { label: 'Modo rebote fondo', value: 'Convergencia', unit: 'gran alcance' },
          { label: 'Protección cavitación', value: 'Presurizado', unit: 'perfil hidrodinámico' },
        ],
        engineeringPrinciple:
          'El bulbo reduce la resistencia por ola de proa mientras alberga un cilindro con cientos de transductores piezoeléctricos presurizados para evitar cavitación al emitir pulsos acústicos de alta potencia a gran alcance.',
        tacticalRole:
          'Localiza submarinos diésel y nucleares antes de que alcancen rango de torpedo.',
        dependencies: ['ddg-hull-armor', 'ddg-bridge-cic', 'ddg-ciws-torpedoes'],
        svgPaths: [
          {
            d: 'M 76 314 C 76 304, 120 306, 138 318 L 138 334 C 118 338, 76 334, 76 314 Z',
            fillOpacity: 0.34,
            strokeWidth: 1.5,
            accent: true,
          },
          {
            d: 'M 90 315 L 122 315 M 90 323 L 122 323',
            noFill: true,
            strokeWidth: 1,
          },
        ],
      },
      {
        id: 'ddg-mk45-gun',
        code: 'DDG-GUN-02',
        name: 'Cañón Naval Automático Mk 45 Mod 4 (127 mm / 62 cal)',
        subtitle: 'Torre facetada stealth con cargador automático bajo cubierta de 20 disparos listos',
        category: 'armament',
        layer: 3,
        explodeOffset: { x: -125, y: -38 },
        labelAnchor: { x: 150, y: 254 },
        massSharePct: 4,
        materials: ['Cúpula compuesta facetada RAM', 'Acero cañón autofretted refrigerado'],
        specs: [
          { label: 'Calibre', value: '127 mm', unit: '(5"/62)' },
          { label: 'Cadencia tiro', value: '16–20', unit: 'disparos/min' },
          { label: 'Alcance guiado', value: '>37', unit: 'km (ER / HVP)' },
        ],
        engineeringPrinciple:
          'La cúpula de paredes inclinadas desvía ecos radar laterales mientras el tambor inferior alimenta proyectiles convencionales y guiados GPS sin personal en la torre.',
        tacticalRole:
          'Fuego naval de apoyo, guerra antisuperficie y defensa contra lanchas rápidas o drones.',
        dependencies: ['ddg-bridge-cic', 'ddg-hull-armor'],
        svgPaths: [
          {
            d: 'M 128 250 L 168 250 L 178 268 L 124 268 Z',
            fillOpacity: 0.3,
            strokeWidth: 1.5,
          },
          {
            d: 'M 76 254 L 132 254 L 132 260 L 76 260 Z',
            fillOpacity: 0.36,
            strokeWidth: 1.5,
            accent: true,
          },
        ],
      },
      {
        id: 'ddg-vls-fwd',
        code: 'DDG-ARM-03',
        name: 'Lanzador Vertical Proa Mk 41 VLS (32 Celdas)',
        subtitle: '4 módulos de 8 celdas acorazadas con sistema de eyección de gases caliente',
        category: 'armament',
        layer: 1,
        explodeOffset: { x: -85, y: -96 },
        labelAnchor: { x: 222, y: 284 },
        massSharePct: 5,
        materials: ['Acero blindado plenum térmico', 'Escotillas individuales selladas'],
        specs: [
          { label: 'Celdas proa', value: '32', unit: '(4 módulos × 8)' },
          { label: 'Misiles', value: 'SM-2/3/6, ESSM', unit: 'Tomahawk, VL-ASROC' },
          { label: 'Quad-pack ESSM', value: '4×', unit: 'misiles por celda' },
        ],
        engineeringPrinciple:
          'Cada módulo canaliza los gases del motor cohete a más de 2,000 °C por un conducto central recubierto de ablación cerámica hacia la cubierta, logrando lanzamiento omnidireccional de 360° sin girar rampas mecánicas.',
        tacticalRole:
          'Permite respuesta instantánea ante ataques de saturación combinando defensa cercana y largo alcance.',
        dependencies: ['ddg-bridge-cic', 'ddg-spy6-amdr', 'ddg-vls-aft'],
        svgPaths: [
          {
            d: 'M 190 268 L 250 268 L 250 306 L 190 306 Z',
            fillOpacity: 0.32,
            strokeWidth: 1.6,
            accent: true,
          },
          {
            d: 'M 196 274 L 244 274 M 205 268 L 205 306 M 220 268 L 220 306 M 235 268 L 235 306',
            noFill: true,
            strokeWidth: 1,
          },
        ],
      },
      {
        id: 'ddg-spy6-amdr',
        code: 'DDG-SEN-04',
        name: 'Radar Digital AESA AN/SPY-6(V)1 AMDR (4 Caras GaN)',
        subtitle: 'Antenas octogonales planas de nitruro de galio (37 módulos RMA por cara)',
        category: 'sensors',
        layer: 3,
        explodeOffset: { x: -25, y: -115 },
        labelAnchor: { x: 325, y: 226 },
        massSharePct: 7,
        materials: ['Nitruro de Galio (GaN)', 'Refrigeración líquida cerrada'],
        specs: [
          { label: 'Sensibilidad vs SPY-1D', value: '+30×', unit: 'dB ganancia/alcance' },
          { label: 'Submódulos RMA', value: '37 × 4 caras', unit: 'digital total' },
          { label: 'Misión simultánea', value: 'BMD + AAW', unit: 'múltiples haces' },
        ],
        engineeringPrinciple:
          'El nitruro de galio soporta mayores tensiones y densidades térmicas que el GaAs, mientras la digitalización en cada submatriz (RMA) permite formar simultáneamente decenas de haces para rastrear satélites/ojivas balísticas y misiles rozando el mar.',
        tacticalRole:
          'Núcleo sensorial de la defensa antimisil del grupo naval con capacidad cooperativa CEC.',
        dependencies: ['ddg-bridge-cic', 'ddg-power-12mw', 'ddg-mast-sewip'],
        svgPaths: [
          {
            d: 'M 258 214 L 382 200 L 398 266 L 254 268 Z',
            fillOpacity: 0.24,
            strokeWidth: 1.5,
          },
          {
            d: 'M 282 224 L 316 220 L 322 250 L 286 254 Z',
            fillOpacity: 0.48,
            strokeWidth: 1.7,
            accent: true,
          },
          {
            d: 'M 336 218 L 372 214 L 376 244 L 340 248 Z',
            fillOpacity: 0.48,
            strokeWidth: 1.7,
            accent: true,
          },
        ],
      },
      {
        id: 'ddg-mast-sewip',
        code: 'DDG-EW-05',
        name: 'Mástil Integrado, Radar SPQ-9B & EW SLQ-32(V)7 SEWIP',
        subtitle: 'Mástil inclinado con radar horizonte banda X, TACAN y esponsones de ataque electrónico',
        category: 'sensors',
        layer: 3,
        explodeOffset: { x: 10, y: -142 },
        labelAnchor: { x: 405, y: 158 },
        massSharePct: 4,
        materials: ['Mástil acero/compuesto inclinado', 'Matrices activas AESA EW SEWIP Blk III'],
        specs: [
          { label: 'Radar horizonte', value: 'AN/SPQ-9B', unit: 'banda X alta tasa' },
          { label: 'Guerra electrónica', value: 'SEWIP Blk III', unit: 'ataque electrónico AESA' },
          { label: 'Iluminadores guía', value: '3× SPG-62', unit: 'onda continua' },
        ],
        engineeringPrinciple:
          'Los esponsones laterales SEWIP Block III utilizan paneles activos para detectar emisiones buscadoras de misiles antibuque entrantes y generar interferencia electrónica direccional coherente (soft-kill) antes de gastar misiles.',
        tacticalRole:
          'Vigila el horizonte marino a baja cota y ciega radares de misiles enemigos.',
        dependencies: ['ddg-spy6-amdr', 'ddg-bridge-cic'],
        svgPaths: [
          {
            d: 'M 378 198 L 404 114 L 424 114 L 444 198 Z',
            fillOpacity: 0.28,
            strokeWidth: 1.5,
          },
          {
            d: 'M 382 142 L 434 142 M 394 128 L 418 128',
            noFill: true,
            strokeWidth: 1.4,
          },
          {
            d: 'M 342 184 L 378 184 L 378 202 L 342 202 Z M 436 184 L 468 184 L 468 202 L 436 202 Z',
            fillOpacity: 0.4,
            strokeWidth: 1.4,
            accent: true,
          },
        ],
      },
      {
        id: 'ddg-bridge-cic',
        code: 'DDG-CMD-06',
        name: 'Puente de Mando & Centro de Combate (CIC Aegis BL-10)',
        subtitle: 'Núcleo de fusión táctica protegido dentro de la ciudadela blindada',
        category: 'avionics_ai',
        layer: 2,
        explodeOffset: { x: -18, y: -74 },
        labelAnchor: { x: 325, y: 266 },
        massSharePct: 4,
        materials: ['Racks COTS aislados a choque sísmico', 'Red fibra óptica redundante'],
        specs: [
          { label: 'Software núcleo', value: 'Aegis BL-10', unit: 'arquitectura abierta' },
          { label: 'Doctrina fuego', value: 'Auto-Special', unit: 'reacción sub-segundo' },
          { label: 'Redes tácticas', value: 'Link 16 / CEC', unit: 'control cooperativo' },
        ],
        engineeringPrinciple:
          'Correlaciona cientos de trazas SPY-6, SQS-53C, SEWIP y helicópteros MH-60R, resolviendo asignación de armas VLS en fracciones de segundo bajo reglas de enfrentamiento programables.',
        tacticalRole:
          'Coordina la defensa aérea y antimisil de toda la fuerza de tareas naval.',
        dependencies: ['ddg-spy6-amdr', 'ddg-vls-fwd', 'ddg-vls-aft', 'ddg-mk45-gun'],
        svgPaths: [
          {
            d: 'M 270 198 L 330 198 L 330 212 L 270 212 Z',
            fillOpacity: 0.38,
            strokeWidth: 1.3,
          },
          {
            d: 'M 285 256 L 385 256 L 385 282 L 285 282 Z',
            fillOpacity: 0.36,
            strokeWidth: 1.7,
            accent: true,
          },
        ],
      },
      {
        id: 'ddg-power-12mw',
        code: 'DDG-PWR-07',
        name: 'Planta Eléctrica 12 MW (4,160 V) & Enfriamiento',
        subtitle: 'Tres turbogeneradores Rolls-Royce de 4 MW + enfriadoras de alta capacidad Flight III',
        category: 'power_defense',
        layer: 1,
        explodeOffset: { x: -20, y: 84 },
        labelAnchor: { x: 432, y: 298 },
        massSharePct: 9,
        materials: ['Distribución media tensión 4,160 V', 'Intercambiadores agua mar titanio'],
        specs: [
          { label: 'Potencia eléctrica', value: '12', unit: 'MW totales' },
          { label: 'Tensión bus', value: '4,160', unit: 'V AC' },
          { label: 'Capacidad frigorífica', value: '2×', unit: 'vs Flight IIA' },
        ],
        engineeringPrinciple:
          'Elevar el bus eléctrico a 4,160 V reduce la corriente necesaria y minimiza las pérdidas por efecto Joule (I²R) al alimentar los amplificadores de nitruro de galio del radar SPY-6 y sus bombas de agua fría.',
        tacticalRole:
          'Garantiza energía limpia ininterrumpida incluso bajo máxima demanda de radar y guerra electrónica.',
        dependencies: ['ddg-spy6-amdr', 'ddg-cogag-turbines'],
        svgPaths: [
          {
            d: 'M 392 276 L 474 276 L 474 316 L 392 316 Z',
            fillOpacity: 0.3,
            strokeWidth: 1.5,
          },
          {
            d: 'M 406 284 L 460 284 M 406 296 L 460 296 M 406 308 L 460 308',
            noFill: true,
            strokeWidth: 1.1,
          },
        ],
      },
      {
        id: 'ddg-ciws-torpedoes',
        code: 'DDG-CIW-08',
        name: 'Defensa Cercana Phalanx/SeaRAM & Torpedos Mk 32',
        subtitle: 'Capa terminal autónoma 20 mm / RAM + lanzadores triples de torpedos antisubmarinos Mk 54',
        category: 'armament',
        layer: 3,
        explodeOffset: { x: 45, y: -96 },
        labelAnchor: { x: 470, y: 224 },
        massSharePct: 3,
        materials: ['Radar Ku seguimiento cerrado', 'Cañón M61A1 20 mm / Tubos fibra vidrio Mk 32'],
        specs: [
          { label: 'Cadencia Phalanx', value: '4,500', unit: 'disparos/min' },
          { label: 'Torpedos ASW', value: '6× Mk 54', unit: '(2 lanzadores triples)' },
          { label: 'Operación terminal', value: 'Autónoma', unit: 'búsqueda + seguimiento' },
        ],
        engineeringPrinciple:
          'El sistema Phalanx/SeaRAM combina su propio radar de seguimiento e IR en un único montaje autónomo que mide tanto el misil atacante como sus propios proyectiles de tungsteno en vuelo para corregir la puntería en lazo cerrado.',
        tacticalRole:
          'Última línea de defensa ante misiles supersónicos que atraviesen el paraguas SM-2/ESSM.',
        dependencies: ['ddg-bridge-cic', 'ddg-sonar-bow'],
        svgPaths: [
          {
            d: 'M 452 204 L 484 204 L 488 228 L 448 228 Z',
            fillOpacity: 0.36,
            strokeWidth: 1.4,
            accent: true,
          },
          {
            d: 'M 462 192 C 462 184, 474 184, 474 192 L 474 204 L 462 204 Z M 436 210 L 456 210',
            fillOpacity: 0.36,
            strokeWidth: 1.3,
          },
          {
            d: 'M 455 246 L 494 246 L 494 262 L 455 262 Z',
            fillOpacity: 0.32,
            strokeWidth: 1.2,
          },
        ],
      },
      {
        id: 'ddg-cogag-turbines',
        code: 'DDG-PRP-09',
        name: 'Propulsión COGAG (4× GE LM2500) & Chimeneas Stealth',
        subtitle: 'Dos salas de máquinas separadas con difusores infrarrojos integrados en chimeneas inclinadas',
        category: 'propulsion',
        layer: 1,
        explodeOffset: { x: 58, y: 78 },
        labelAnchor: { x: 536, y: 294 },
        massSharePct: 12,
        materials: ['Superaleaciones aeroderivadas', 'Reductores dobles helicoidales', 'Eductores IR'],
        specs: [
          { label: 'Potencia eje', value: '105,000', unit: 'shp (78 MW)' },
          { label: 'Velocidad máx.', value: '>30', unit: 'nudos (56+ km/h)' },
          { label: 'Autonomía 20 kt', value: '8,100', unit: 'km (4,400 nm)' },
        ],
        engineeringPrinciple:
          'La arquitectura COGAG acopla de 1 a 4 turbinas mediante embragues síncronos en dos salas separadas; los gases calientes pasan por eductores de aire frío en las chimeneas inclinadas para suprimir la firma infrarroja.',
        tacticalRole:
          'Permite escoltar portaaviones nucleares a >30 nudos manteniendo propulsión tras daños en una sala.',
        dependencies: ['ddg-hull-armor', 'ddg-power-12mw', 'ddg-shafts-props'],
        svgPaths: [
          {
            d: 'M 492 202 L 522 202 L 534 266 L 498 266 Z M 538 206 L 566 206 L 578 266 L 542 266 Z',
            fillOpacity: 0.26,
            strokeWidth: 1.5,
          },
          {
            d: 'M 484 276 L 584 276 L 584 316 L 484 316 Z',
            fillOpacity: 0.3,
            strokeWidth: 1.6,
          },
          {
            d: 'M 510 278 L 510 314 M 538 278 L 538 314 M 564 278 L 564 314',
            noFill: true,
            strokeWidth: 1.1,
          },
        ],
      },
      {
        id: 'ddg-vls-aft',
        code: 'DDG-ARM-10',
        name: 'Lanzador Vertical Popa Mk 41 VLS (64 Celdas)',
        subtitle: 'Batería principal trasera de 8 módulos integrada entre chimeneas y hangar',
        category: 'armament',
        layer: 1,
        explodeOffset: { x: 82, y: -96 },
        labelAnchor: { x: 626, y: 284 },
        massSharePct: 8,
        materials: ['Acero blindado modular', 'Compuertas hidráulicas individuales'],
        specs: [
          { label: 'Celdas popa', value: '64', unit: '(8 módulos × 8)' },
          { label: 'Total buque', value: '96', unit: 'celdas VLS' },
          { label: 'Capacidad strike', value: 'Tomahawk', unit: 'Block V ataque' },
        ],
        engineeringPrinciple:
          'Al distribuir los lanzadores en dos bloques independientes proa/popa con buses de disparo redundantes, un impacto en una zona no neutraliza la capacidad total de lanzamiento de misiles del buque.',
        tacticalRole:
          'Alberga el grueso de misiles interceptores SM-3/SM-6 y misiles de crucero estratégicos.',
        dependencies: ['ddg-bridge-cic', 'ddg-vls-fwd', 'ddg-hull-armor'],
        svgPaths: [
          {
            d: 'M 594 268 L 658 268 L 658 306 L 594 306 Z',
            fillOpacity: 0.32,
            strokeWidth: 1.6,
            accent: true,
          },
          {
            d: 'M 608 268 L 608 306 M 622 268 L 622 306 M 636 268 L 636 306 M 650 268 L 650 306',
            noFill: true,
            strokeWidth: 1,
          },
        ],
      },
      {
        id: 'ddg-hull-armor',
        code: 'DDG-HUL-11',
        name: 'Casco Íntegro de Acero AH-36 & Ciudadela QBN',
        subtitle: 'Estructura totalmente de acero con compartimentación estanca de 14 zonas y Kevlar',
        category: 'structure',
        layer: 0,
        explodeOffset: { x: 0, y: 0 },
        labelAnchor: { x: 356, y: 304 },
        massSharePct: 33,
        materials: ['Acero naval AH-36', 'Paneles Kevlar anti-fragmentación (130+ t)'],
        specs: [
          { label: 'Eslora / Manga', value: '155.3 × 20.0', unit: 'm' },
          { label: 'Zonas estancas', value: '14+', unit: 'mamparos NBC' },
          { label: 'Sobrepresión QBN', value: 'Ciudadela', unit: 'filtración química' },
        ],
        engineeringPrinciple:
          'Sustituye las superestructuras ligeras de aluminio por acero resistente a altas temperaturas de incendio y protege centros neurálgicos con blindaje compuesto contra esquirlas y ondas expansivas.',
        tacticalRole:
          'Asegura supervivencia y flotabilidad del destructor en mares gruesos o tras impactos.',
        dependencies: ['ddg-cogag-turbines', 'ddg-power-12mw', 'ddg-sonar-bow'],
        svgPaths: [
          {
            d: 'M 68 256 L 165 268 L 814 268 L 832 282 L 802 324 L 136 324 L 84 316 Z',
            fillOpacity: 0.16,
            strokeWidth: 1.6,
          },
          {
            d: 'M 140 288 L 795 288',
            noFill: true,
            strokeWidth: 0.85,
          },
        ],
      },
      {
        id: 'ddg-hangar-flightdeck',
        code: 'DDG-AIR-12',
        name: 'Doble Hangar MH-60R & Cubierta con Sistema RAST',
        subtitle: 'Taller climatizado para 2 helicópteros ASW y raíles de recuperación en mar gruesa',
        category: 'sensors',
        layer: 2,
        explodeOffset: { x: 112, y: -48 },
        labelAnchor: { x: 722, y: 248 },
        massSharePct: 6,
        materials: ['Puertas estancas corredizas', 'Acero cubierta antideslizante + guía RAST'],
        specs: [
          { label: 'Aeronaves', value: '2× MH-60R', unit: 'Seahawk' },
          { label: 'Sistema amarre', value: 'RAST', unit: 'recuperación estado mar 5+' },
          { label: 'Sensores helo', value: 'Sonoboyas + radar', unit: 'extensión horizonte' },
        ],
        engineeringPrinciple:
          'El sistema RAST engancha un cable desde el helicóptero en estacionario tensándolo con cabrestantes hidráulicos para centrarlo sobre la cubierta móvil e introducirlo dentro del hangar sin riesgo de deslizamiento.',
        tacticalRole:
          'Amplía el alcance antisubmarino y de detección más allá del horizonte radar del buque.',
        dependencies: ['ddg-bridge-cic', 'ddg-hull-armor'],
        svgPaths: [
          {
            d: 'M 662 226 L 746 226 L 758 268 L 662 268 Z',
            fillOpacity: 0.24,
            strokeWidth: 1.5,
          },
          {
            d: 'M 758 262 L 822 262 L 822 268 L 758 268 Z M 768 265 L 814 265',
            fillOpacity: 0.34,
            strokeWidth: 1.3,
          },
        ],
      },
      {
        id: 'ddg-shafts-props',
        code: 'DDG-STR-13',
        name: 'Ejes, Hélices de Paso Controlable & Timones Dobles',
        subtitle: 'Doble línea de ejes con hélices de 5 palas sesgadas anti-cavitación y sistema Prairie-Masker',
        category: 'propulsion',
        layer: 2,
        explodeOffset: { x: 138, y: 65 },
        labelAnchor: { x: 765, y: 326 },
        massSharePct: 5,
        materials: ['Bronce níquel-aluminio NIBRAL', 'Ejes huecos acero forjado'],
        specs: [
          { label: 'Hélices', value: '2× 5 palas', unit: 'paso reversible CRP' },
          { label: 'Silenciamiento', value: 'Prairie-Masker', unit: 'cortina microburbujas' },
          { label: 'Diámetro hélice', value: '5.2', unit: 'metros cada una' },
        ],
        engineeringPrinciple:
          'El sistema Prairie-Masker inyecta microburbujas de aire por los bordes de las palas y casco para amortiguar el colapso de burbujas de cavitación y reducir la firma acústica captada por sonares submarinos.',
        tacticalRole:
          'Otorga frenado rápido mediante inversión de paso y sigilo acústico antisubmarino.',
        dependencies: ['ddg-cogag-turbines', 'ddg-hull-armor'],
        svgPaths: [
          {
            d: 'M 584 306 L 762 324 M 725 322 L 732 332 M 754 316 L 764 338 L 774 338 L 768 316',
            noFill: true,
            strokeWidth: 1.7,
          },
          {
            d: 'M 758 326 A 9 9 0 1 0 776 326 A 9 9 0 1 0 758 326 M 784 314 L 800 314 L 800 338 L 786 338 Z',
            fillOpacity: 0.36,
            strokeWidth: 1.4,
            accent: true,
          },
        ],
      },
    ],
  },
  {
    id: 'ford-cvn78',
    domain: 'ship',
    name: 'Portaaviones Nuclear Clase Gerald R. Ford (CVN-78)',
    designation: 'Superportaaviones de Propulsión Nuclear // Generación Eléctrica Masiva',
    origin: 'Estados Unidos (Newport News Shipbuilding)',
    era: '2017 – Presente',
    role: 'Proyección estratégica de poder aéreo embarcado y comando de flota global',
    summary:
      'El buque de guerra más grande del mundo (~100,000 toneladas). Integra cubierta oblicua de 18,200 m², 4 catapultas electromagnéticas EMALS, frenado hidro-eléctrico AAG, 11 elevadores magnéticos de armas, isla desplazada a popa y dos reactores nucleares A1B.',
    crew: '~4,539 (dotación buque + ala aérea embarcada)',
    dimensions: {
      length: '337 m',
      widthOrSpan: '78 m (manga cubierta vuelo)',
      heightOrDraft: '12 m (calado)',
      weightOrDisplacement: '~100,000 toneladas (plena carga)',
    },
    powerplantSummary: '2x Reactores Nucleares Bechtel A1B (~700 MWt c/u) + 4 ejes de propulsión',
    keyDoctrine:
      'Aumentar en 33% las salidas de combate diario (sortie generation rate) mediante propulsión eléctrica lineal y flujos logísticos pit-stop automatizados.',
    viewBox: '0 0 920 460',
    datumAxisY: 298,
    silhouettePaths: [
      'M 56 244 L 856 244 L 832 258 L 802 330 L 122 330 L 76 258 Z',
      'M 594 244 L 622 142 L 696 142 L 712 244 Z',
    ],
    ambientDetails: [
      { d: 'M 40 298 L 880 298', noFill: true, dashed: true, strokeWidth: 1, accent: true },
      { d: 'M 75 426 L 265 426 M 75 421 L 75 431 M 265 421 L 265 431', noFill: true, strokeWidth: 1, accent: true },
      { d: 'M 105 248 L 820 248', noFill: true, dashed: true, strokeWidth: 0.7 },
    ],
    components: [
      {
        id: 'cvn-flightdeck',
        code: 'CVN-DCK-01',
        name: 'Cubierta Oblicua (18,200 m²) & Deflectores JBD',
        subtitle: 'Cubierta blindada angulada 9° con escudos deflectores de chorro refrigerados por agua',
        category: 'structure',
        layer: 2,
        explodeOffset: { x: 0, y: -52 },
        labelAnchor: { x: 455, y: 246 },
        massSharePct: 16,
        materials: ['Acero HSLA-100', 'Recubrimiento térmico antideslizante', 'Paneles JBD refrigerados'],
        specs: [
          { label: 'Superficie cubierta', value: '18,200', unit: 'm² (4.5 acres)' },
          { label: 'Salidas diarias', value: '160–270', unit: 'sorties/día pico' },
          { label: 'Ala aérea embarcada', value: '75+', unit: 'F-35C, F/A-18, E-2D' },
        ],
        engineeringPrinciple:
          'Separar en ángulo la pista de aterrizaje respecto a las catapultas permite lanzar y recuperar aviones simultáneamente, mientras los deflectores abatibles JBD disipan mediante agua circulante chorros de postcombustión a 1,100 °C.',
        tacticalRole:
          'Opera como aeródromo móvil soberano con disponibilidad operacional global.',
        dependencies: ['cvn-emals', 'cvn-aag', 'cvn-deck-elevators'],
        svgPaths: [
          {
            d: 'M 56 242 L 856 242 L 844 256 L 68 256 Z',
            fillOpacity: 0.28,
            strokeWidth: 1.6,
          },
          {
            d: 'M 190 236 L 204 242 M 316 236 L 330 242 M 66 250 L 840 250',
            noFill: true,
            strokeWidth: 1.1,
          },
        ],
      },
      {
        id: 'cvn-emals',
        code: 'CVN-LNC-02',
        name: '4× Catapultas Electromagnéticas EMALS & Volantes',
        subtitle: 'Motores lineales de inducción alimentados por 4 alternadores cinéticos de disco',
        category: 'propulsion',
        layer: 3,
        explodeOffset: { x: -115, y: -92 },
        labelAnchor: { x: 205, y: 238 },
        massSharePct: 6,
        materials: ['Bobinas estator cobre/compuesto', 'Volantes de inercia acero alta velocidad'],
        specs: [
          { label: 'Energía lanzamiento', value: '121', unit: 'MJ en 2–3 s' },
          { label: 'Control empuje', value: 'Lazo cerrado', unit: 'aceleración suave' },
          { label: 'Rango aeronaves', value: 'Drones ligeros', unit: 'a F-35C / E-2D' },
        ],
        engineeringPrinciple:
          'Cuatro discos giratorios acumulan energía cinética entre lanzamientos y la descargan en pulsos hacia un motor lineal síncrono que impulsa la lanzadera con control retroalimentado continuo, reduciendo fatiga estructural en los aviones.',
        tacticalRole:
          'Reemplaza las tuberías de vapor a alta presión y amplía el abanico de masas lanzables.',
        dependencies: ['cvn-a1b-reactors', 'cvn-flightdeck'],
        svgPaths: [
          {
            d: 'M 86 234 L 326 234 L 326 243 L 86 243 Z',
            fillOpacity: 0.42,
            strokeWidth: 1.6,
            accent: true,
          },
          {
            d: 'M 110 238 L 308 238 M 252 256 L 318 256 L 318 272 L 252 272 Z',
            noFill: true,
            strokeWidth: 1.2,
          },
        ],
      },
      {
        id: 'cvn-aag',
        code: 'CVN-REC-03',
        name: 'Sistema de Frenado Avanzado AAG (3 Cables)',
        subtitle: 'Turbinas hidráulicas y motores eléctricos síncronos de absorción cinética digital',
        category: 'power_defense',
        layer: 3,
        explodeOffset: { x: 112, y: -88 },
        labelAnchor: { x: 762, y: 238 },
        massSharePct: 4,
        materials: ['Cable acero alta tenacidad', 'Turbinas de agua + absorbedor eléctrico'],
        specs: [
          { label: 'Distancia parada', value: '~95', unit: 'm desde enganche' },
          { label: 'Energía disipada', value: '75+', unit: 'MJ en 2.5 s' },
          { label: 'Mantenimiento', value: '-50%', unit: 'autodiagnóstico digital' },
        ],
        engineeringPrinciple:
          'Al atrapar el gancho de cola del avión a 240 km/h, un tambor gira turbinas de agua acopladas a motores eléctricos que regulan exactamente la fuerza de retención según la masa del aparato en tiempo real.',
        tacticalRole:
          'Recupera drones ligeros y cazas pesados minimizando desgaste de fuselajes y cables.',
        dependencies: ['cvn-flightdeck', 'cvn-a1b-reactors'],
        svgPaths: [
          {
            d: 'M 716 234 L 832 234 L 832 243 L 716 243 Z',
            fillOpacity: 0.42,
            strokeWidth: 1.6,
            accent: true,
          },
          {
            d: 'M 738 235 L 738 242 M 764 235 L 764 242 M 790 235 L 790 242',
            noFill: true,
            strokeWidth: 1.3,
          },
        ],
      },
      {
        id: 'cvn-island-dbr',
        code: 'CVN-SEN-04',
        name: 'Isla Compacta, PriFly & Radar Dual-Band (DBR)',
        subtitle: 'Torre desplazada 42 m a popa integrando antenas SPY-3 (Banda X) + VSR (Banda S)',
        category: 'sensors',
        layer: 3,
        explodeOffset: { x: 64, y: -120 },
        labelAnchor: { x: 648, y: 185 },
        massSharePct: 6,
        materials: ['Superestructura acero y compuestos', '6 paneles planos AESA (3 X + 3 S)'],
        specs: [
          { label: 'Bandas radar DBR', value: 'S + X', unit: 'gestor único RF' },
          { label: 'Posición isla', value: 'Desplazada popa', unit: '+espacio rearme' },
          { label: 'Control vuelo', value: 'PriFly panorámico', unit: 'gestión cubierta' },
        ],
        engineeringPrinciple:
          'Fusiona la banda S (largo alcance inmune a lluvia) con la banda X (alta precisión para guiar misiles ESSM y control de tráfico bajo horizonte), liberando cubierta delantera al mover la isla hacia popa.',
        tacticalRole:
          'Dirige todas las operaciones aéreas del portaaviones y autodefensa de zona.',
        dependencies: ['cvn-self-defense', 'cvn-a1b-reactors'],
        svgPaths: [
          {
            d: 'M 594 242 L 620 140 L 696 140 L 712 242 Z',
            fillOpacity: 0.26,
            strokeWidth: 1.6,
          },
          {
            d: 'M 628 164 L 656 164 L 656 190 L 628 190 Z M 664 164 L 688 164 L 688 190 L 664 190 Z',
            fillOpacity: 0.46,
            strokeWidth: 1.5,
            accent: true,
          },
          {
            d: 'M 632 146 L 688 146 L 688 156 L 632 156 Z M 652 108 L 652 140 M 638 122 L 666 122',
            noFill: true,
            strokeWidth: 1.3,
          },
        ],
      },
      {
        id: 'cvn-self-defense',
        code: 'CVN-DEF-05',
        name: 'Esponsones de Autodefensa (ESSM, RAM & Phalanx)',
        subtitle: 'Lanzadores Mk 29 ESSM, montajes RIM-116 RAM y cañones Phalanx en bandas babor/estribor',
        category: 'armament',
        layer: 3,
        explodeOffset: { x: -75, y: -110 },
        labelAnchor: { x: 256, y: 266 },
        massSharePct: 3,
        materials: ['Soportes exteriores acorazados', 'Bus de control de fuego SSDS Mk 2'],
        specs: [
          { label: 'Defensa área corta', value: '2× 8 ESSM', unit: 'lanzadores Mk 29' },
          { label: 'Defensa punto IR/RF', value: '2× RAM + 3× Phalanx', unit: '21 celdas/montaje' },
          { label: 'Sistema combate', value: 'SSDS Mk 2', unit: 'reacción automática' },
        ],
        engineeringPrinciple:
          'El sistema de combate SSDS enlaza el radar DBR con lanzadores ESSM, RAM y Phalanx en anillos concéntricos para destruir misiles antibuque que logren penetrar el anillo exterior de destructores Burke.',
        tacticalRole:
          'Último escudo cinético del superportaaviones frente a ataques de saturación.',
        dependencies: ['cvn-island-dbr', 'cvn-hull-torpedo'],
        svgPaths: [
          {
            d: 'M 232 256 L 274 256 L 274 274 L 232 274 Z M 716 256 L 758 256 L 758 274 L 716 274 Z',
            fillOpacity: 0.36,
            strokeWidth: 1.4,
            accent: true,
          },
        ],
      },
      {
        id: 'cvn-deck-elevators',
        code: 'CVN-LOG-06',
        name: '3× Ascensores Laterales de Aeronaves (Borde Cubierta)',
        subtitle: 'Plataformas hidráulico-eléctricas exteriores de 75 t para 2 cazas simultáneos',
        category: 'structure',
        layer: 3,
        explodeOffset: { x: 142, y: -25 },
        labelAnchor: { x: 540, y: 260 },
        massSharePct: 4,
        materials: ['Vigas cajón acero HSLA', 'Cables de elevación redundantes'],
        specs: [
          { label: 'Cantidad', value: '3', unit: 'ascensores (vs 4 Nimitz)' },
          { label: 'Capacidad carga', value: '75+', unit: 'toneladas c/u' },
          { label: 'Aeronaves/viaje', value: '2 cazas', unit: 'F-35C / Super Hornet' },
        ],
        engineeringPrinciple:
          'Al reducir a tres ascensores más grandes y reubicar su posición, se ganó espacio limpio en cubierta de vuelo para áreas de estacionamiento y rearme ("pit-stops") sin cruzar rutas activas.',
        tacticalRole:
          'Conecta rápidamente el hangar interior con la cubierta de operaciones.',
        dependencies: ['cvn-flightdeck', 'cvn-hangar'],
        svgPaths: [
          {
            d: 'M 518 250 L 564 250 L 564 272 L 518 272 Z M 764 250 L 802 250 L 802 272 L 764 272 Z',
            fillOpacity: 0.34,
            strokeWidth: 1.4,
          },
        ],
      },
      {
        id: 'cvn-hangar',
        code: 'CVN-HNG-07',
        name: 'Hangar Principal (208 m) & Bahías de Mantenimiento',
        subtitle: 'Nave interior dividida por cortinas cortafuegos acorazadas y grúas puente de motores',
        category: 'structure',
        layer: 1,
        explodeOffset: { x: 75, y: 38 },
        labelAnchor: { x: 640, y: 274 },
        massSharePct: 12,
        materials: ['Mamparos cortafuegos acorazados', 'Espuma AFFF inundación rápida'],
        specs: [
          { label: 'Longitud', value: '208', unit: 'm' },
          { label: 'Altura libre', value: '7.6', unit: 'm' },
          { label: 'Grúas techo', value: 'Cambio motores', unit: 'F135 / F414 en mar' },
        ],
        engineeringPrinciple:
          'Cortinas corredizas blindadas dividen el hangar en secciones estancas contra fuego de JP-5 mientras talleres adyacentes prueban turbinas y aviónica manteniendo >85% de disponibilidad del ala aérea.',
        tacticalRole:
          'Soporta meses continuos de operaciones aéreas lejos de astilleros.',
        dependencies: ['cvn-deck-elevators', 'cvn-jp5-logistics', 'cvn-hull-torpedo'],
        svgPaths: [
          {
            d: 'M 332 256 L 748 256 L 748 286 L 332 286 Z',
            fillOpacity: 0.22,
            strokeWidth: 1.5,
          },
          {
            d: 'M 475 256 L 475 286 M 612 256 L 612 286',
            noFill: true,
            dashed: true,
            strokeWidth: 1.2,
          },
        ],
      },
      {
        id: 'cvn-awe-magazines',
        code: 'CVN-ARM-08',
        name: '11× Elevadores de Armas (AWE) & Pañoles Profundos',
        subtitle: 'Motores lineales sin cables que suben 10,900 kg de bombas a 45 m/min directo a cubierta',
        category: 'armament',
        layer: 1,
        explodeOffset: { x: -102, y: 78 },
        labelAnchor: { x: 288, y: 298 },
        massSharePct: 7,
        materials: ['Imanes permanentes Halbach', 'Escotillas blindadas contra detonación'],
        specs: [
          { label: 'Capacidad carga', value: '10,886', unit: 'kg/elevador' },
          { label: 'Velocidad ascenso', value: '45.7', unit: 'm/min' },
          { label: 'Flujo táctico', value: 'Directo', unit: 'pañol -> zona pit-stop' },
        ],
        engineeringPrinciple:
          'Los motores lineales magnéticos eliminan cables de acero y poleas hidráulicas permitiendo abrir rutas verticales directas desde los pañoles bajo flotación hasta las estaciones de rearme rápido en cubierta.',
        tacticalRole:
          'Multiplica la cadencia de armado entre misiones aéreas sucesivas.',
        dependencies: ['cvn-a1b-reactors', 'cvn-flightdeck'],
        svgPaths: [
          {
            d: 'M 238 274 L 324 274 L 324 322 L 238 322 Z',
            fillOpacity: 0.3,
            strokeWidth: 1.5,
            accent: true,
          },
          {
            d: 'M 262 256 L 262 322 M 298 256 L 298 322 M 238 300 L 324 300',
            noFill: true,
            strokeWidth: 1.1,
          },
        ],
      },
      {
        id: 'cvn-a1b-reactors',
        code: 'CVN-NUC-09',
        name: '2× Reactores Nucleares Bechtel A1B (50 Años)',
        subtitle: 'Plantas PWR de alta densidad con triple potencia eléctrica vs reactores A4W Nimitz',
        category: 'propulsion',
        layer: 1,
        explodeOffset: { x: 0, y: 110 },
        labelAnchor: { x: 465, y: 306 },
        massSharePct: 14,
        materials: ['Vasija acero aleado', 'Uranio enriquecido larga vida', 'Blindaje plomo-polietileno'],
        specs: [
          { label: 'Potencia térmica c/u', value: '~700', unit: 'MWt (×2 unidades)' },
          { label: 'Capacidad eléctrica', value: '300%', unit: 'vs clase Nimitz (>100 MW)' },
          { label: 'Vida núcleo', value: '50', unit: 'años sin recarga' },
        ],
        engineeringPrinciple:
          'El agua primaria presurizada transfiere calor nuclear hacia generadores de vapor de alta eficiencia que alimentan turbinas de propulsión y alternadores eléctricos masivos para EMALS, AAG, DBR y futuras armas láser.',
        tacticalRole:
          'Autonomía global prácticamente ilimitada durante medio siglo.',
        dependencies: ['cvn-emals', 'cvn-aag', 'cvn-propulsion-shafts'],
        svgPaths: [
          {
            d: 'M 384 288 L 452 288 L 452 326 L 384 326 Z M 474 288 L 542 288 L 542 326 L 474 326 Z',
            fillOpacity: 0.36,
            strokeWidth: 1.7,
            accent: true,
          },
          {
            d: 'M 404 296 L 432 296 M 404 308 L 432 308 M 494 296 L 522 296 M 494 308 L 522 308',
            noFill: true,
            strokeWidth: 1.2,
          },
        ],
      },
      {
        id: 'cvn-propulsion-shafts',
        code: 'CVN-SHF-10',
        name: 'Turbinas de Vapor, Reductores & 4× Hélices 5 Palas',
        subtitle: 'Cuatro líneas de ejes independientes con hélices de bronce de 6.4 metros (>280,000 shp)',
        category: 'propulsion',
        layer: 2,
        explodeOffset: { x: 118, y: 82 },
        labelAnchor: { x: 668, y: 318 },
        massSharePct: 7,
        materials: ['Turbinas vapor multietapa', 'Hélices NIBRAL 30 toneladas c/u'],
        specs: [
          { label: 'Potencia total', value: '>280,000', unit: 'shp (4 ejes)' },
          { label: 'Velocidad máxima', value: '>30', unit: 'nudos (56+ km/h)' },
          { label: 'Diámetro hélices', value: '6.4', unit: 'metros × 4' },
        ],
        engineeringPrinciple:
          'Cuatro grupos independientes de turbinas de alta y baja presión engranan reductores de doble hélice para transformar miles de revoluciones en gran par sobre cuatro hélices masivas capaces de generar viento relativo en cubierta.',
        tacticalRole:
          'Produce viento aparente en cubierta necesario para despegues y recuperaciones seguras.',
        dependencies: ['cvn-a1b-reactors', 'cvn-hull-torpedo'],
        svgPaths: [
          {
            d: 'M 548 292 L 640 292 L 640 326 L 548 326 Z',
            fillOpacity: 0.3,
            strokeWidth: 1.5,
          },
          {
            d: 'M 640 312 L 774 326 M 640 320 L 748 332',
            noFill: true,
            strokeWidth: 1.8,
          },
          {
            d: 'M 768 326 A 10 10 0 1 0 788 326 A 10 10 0 1 0 768 326 M 792 310 L 810 310 L 806 338 L 792 338 Z',
            fillOpacity: 0.36,
            strokeWidth: 1.4,
            accent: true,
          },
        ],
      },
      {
        id: 'cvn-jp5-logistics',
        code: 'CVN-FUE-11',
        name: 'Tanques Blindados JP-5 & Gestión Automatizada de Daños',
        subtitle: 'Reserva de ~11 millones de litros de combustible aéreo con supresión automática AFFF',
        category: 'power_defense',
        layer: 1,
        explodeOffset: { x: -45, y: 102 },
        labelAnchor: { x: 355, y: 306 },
        massSharePct: 5,
        materials: ['Mamparos doble chapa', 'Bombas de trasiego inerte con nitrógeno'],
        specs: [
          { label: 'Capacidad JP-5', value: '~11.3M', unit: 'litros aviación' },
          { label: 'Punto inflamación', value: '>60 °C', unit: 'alta seguridad naval' },
          { label: 'Automatización', value: 'Sensores humo', unit: 'válvulas remotas' },
        ],
        engineeringPrinciple:
          'El JP-5 posee un punto de inflamación muy superior al queroseno civil JP-8/Jet-A, evitando vapores explosivos en hangares cerrados mientras válvulas motorizadas aíslan secciones dañadas sin exponer personal.',
        tacticalRole:
          'Sostiene semanas de operaciones aéreas continuas entre reabastecimientos en el mar.',
        dependencies: ['cvn-hangar', 'cvn-hull-torpedo'],
        svgPaths: [
          {
            d: 'M 332 290 L 378 290 L 378 324 L 332 324 Z',
            fillOpacity: 0.3,
            strokeWidth: 1.4,
          },
          {
            d: 'M 338 298 L 372 298 M 338 308 L 372 308 M 338 318 L 372 318',
            noFill: true,
            strokeWidth: 1,
          },
        ],
      },
      {
        id: 'cvn-hull-torpedo',
        code: 'CVN-HUL-12',
        name: 'Casco Celular HSLA-100 & Cinturón Antitorpedo',
        subtitle: 'Doble casco compartimentado con mamparos deformables líquidos/vacíos absorbentes',
        category: 'structure',
        layer: 0,
        explodeOffset: { x: 0, y: 0 },
        labelAnchor: { x: 175, y: 298 },
        massSharePct: 18,
        materials: ['Acero HSLA-80 / HSLA-100', 'Mamparos Kevlar / blindaje compuesto'],
        specs: [
          { label: 'Eslora total', value: '337', unit: 'm' },
          { label: 'Calado', value: '12', unit: 'm' },
          { label: 'Cinturón lateral', value: 'Multicapa', unit: 'cámaras vacío-líquido' },
        ],
        engineeringPrinciple:
          'Las cámaras laterales alternan compartimentos llenos de agua/combustible y espacios vacíos frente a un mamparo acorazado de contención: la onda de choque de un torpedo pierde densidad energética deformando las capas externas antes del núcleo vital.',
        tacticalRole:
          'Permite encajar detonaciones submarinas manteniendo estanqueidad de reactores y pañoles.',
        dependencies: ['cvn-a1b-reactors', 'cvn-flightdeck', 'cvn-propulsion-shafts'],
        svgPaths: [
          {
            d: 'M 68 256 L 844 256 L 802 332 L 124 332 Z',
            fillOpacity: 0.14,
            strokeWidth: 1.6,
          },
          {
            d: 'M 110 290 L 824 290 M 142 322 L 804 322',
            noFill: true,
            strokeWidth: 0.9,
          },
        ],
      },
    ],
  },
];
