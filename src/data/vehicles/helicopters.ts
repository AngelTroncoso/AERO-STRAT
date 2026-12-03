import type { VehicleModel } from '../../types/engineering';

export const HELICOPTER_VEHICLES: VehicleModel[] = [
  {
    id: 'ah64e-apache-guardian',
    domain: 'helicopter',
    name: 'Boeing AH-64E Apache Guardian',
    designation: 'Helicóptero de Ataque Pesado // Manned-Unmanned Teaming (MUM-T)',
    origin: 'Estados Unidos (Boeing Mesa)',
    era: '1986 – Presente (Bloque AH-64E v6)',
    role: 'Apoyo aéreo cercano, caza antitanque todo-tiempo y coordinación con drones tácticos',
    summary:
      'Plataforma de ataque biplaza en tándem diseñada para sobrevivir a impactos de 23 mm. Combina radar milimétrico Longbow sobre el mástil, mira electro-óptica M-TADS/PNVS, cañón M230 de 30 mm enlazado al casco del artillero y capacidad MUM-T para controlar drones en vuelo.',
    crew: '2 tripulantes en tándem (Copiloto/Artillero adelante, Piloto atrás)',
    dimensions: {
      length: '17.73 m (con rotores girando)',
      widthOrSpan: '14.63 m (diámetro rotor principal)',
      heightOrDraft: '4.64 m',
      weightOrDisplacement: '10,433 kg (máx. despegue)',
    },
    powerplantSummary: '2x Turboejes GE T700-GE-701D (2,000 shp c/u) + transmisión de alta capacidad',
    keyDoctrine:
      'Desenfilada táctica detrás del terreno: asomar únicamente el radar Longbow sobre árboles o crestas para detectar decenas de blindados sin exponer el fuselaje.',
    viewBox: '0 0 920 460',
    datumAxisY: 256,
    silhouettePaths: [
      'M 135 256 L 210 226 L 270 192 L 385 190 L 455 210 L 605 224 L 745 224 L 788 158 L 818 160 L 792 246 L 600 256 L 472 280 L 245 282 L 156 274 Z',
      'M 95 142 L 735 142 L 735 152 L 95 152 Z',
    ],
    ambientDetails: [
      { d: 'M 75 426 L 265 426 M 75 421 L 75 431 M 265 421 L 265 431', noFill: true, strokeWidth: 1, accent: true },
      { d: 'M 415 112 L 415 268', noFill: true, dashed: true, strokeWidth: 0.8 },
    ],
    components: [
      {
        id: 'ah64-longbow-radar',
        code: 'AH64-SEN-01',
        name: 'Radar Milimétrico AN/APG-78 Longbow (Sobre Mástil)',
        subtitle: 'Domo rotativo banda Ka montado encima del rotor principal para vigilancia en desenfilada',
        category: 'sensors',
        layer: 3,
        explodeOffset: { x: 0, y: -118 },
        labelAnchor: { x: 415, y: 102 },
        massSharePct: 5,
        materials: ['Radomo compuesto baja atenuación', 'Antena banda milimétrica Ka'],
        specs: [
          { label: 'Banda operativa', value: '35 GHz', unit: '(milimétrica Ka)' },
          { label: 'Blanco rastreados', value: '128+', unit: 'simultáneos (16 prioritarios)' },
          { label: 'Escaneo rápido', value: '<30 s', unit: '360° en desenfilada' },
        ],
        engineeringPrinciple:
          'Al situarse por encima del disco del rotor, el radar asoma sobre bosques o colinas mientras el helicóptero permanece oculto. Sus ondas milimétricas atraviesan niebla y polvo clasificando si un eco corresponde a carro, defensa aérea o helicóptero.',
        tacticalRole:
          'Permite disparar misiles Hellfire radar-guiados sin mantener visibilidad directa ni láser continuo.',
        dependencies: ['ah64-main-rotor', 'ah64-mumt-ew', 'ah64-stub-wings'],
        svgPaths: [
          {
            d: 'M 382 104 C 382 88, 448 88, 448 104 C 448 118, 382 118, 382 104 Z',
            fillOpacity: 0.4,
            strokeWidth: 1.7,
            accent: true,
          },
          {
            d: 'M 405 118 L 425 118 L 425 136 L 405 136 Z',
            fillOpacity: 0.3,
            strokeWidth: 1.2,
          },
        ],
      },
      {
        id: 'ah64-main-rotor',
        code: 'AH64-ROT-02',
        name: 'Rotor Principal 4 Palas Compuestas & Plato Cíclico',
        subtitle: 'Palas de fibra de carbono/vidrio con bordes de titanio resistentes a impactos 23 mm',
        category: 'propulsion',
        layer: 3,
        explodeOffset: { x: -45, y: -88 },
        labelAnchor: { x: 268, y: 146 },
        massSharePct: 12,
        materials: ['Largueros fibra carbono/vidrio', 'Borde ataque acero inoxidable/titanio'],
        specs: [
          { label: 'Diámetro rotor', value: '14.63', unit: 'm (4 palas)' },
          { label: 'Resistencia impacto', value: '23 mm', unit: 'proyectil perforante' },
          { label: 'Puntas alares', value: 'En flecha 20°', unit: 'retrasa onda choque' },
        ],
        engineeringPrinciple:
          'El plato cíclico inclina periódicamente el paso de cada pala a lo largo de la vuelta (paso cíclico) para generar empuje direccional y varía todas juntas (paso colectivo) para ascender; las puntas en flecha reducen ruido y resistencia transónica.',
        tacticalRole:
          'Sostiene maniobras acrobáticas de alta agilidad y sobrevive a fuego antiaéreo ligero.',
        dependencies: ['ah64-transmission', 'ah64-longbow-radar'],
        svgPaths: [
          {
            d: 'M 88 140 L 742 140 L 742 150 L 88 150 Z',
            fillOpacity: 0.28,
            strokeWidth: 1.5,
          },
          {
            d: 'M 392 134 L 438 134 L 444 158 L 386 158 Z M 404 158 L 426 158 L 426 184 L 404 184 Z',
            fillOpacity: 0.36,
            strokeWidth: 1.4,
          },
        ],
      },
      {
        id: 'ah64-mtads-nose',
        code: 'AH64-OPT-03',
        name: 'Sensor Electro-Óptico M-TADS/PNVS ("Arrowhead")',
        subtitle: 'Torreta doble en proa: visión nocturna piloto (PNVS) arriba y mira tiro FLIR/láser abajo',
        category: 'sensors',
        layer: 3,
        explodeOffset: { x: -132, y: -12 },
        labelAnchor: { x: 145, y: 256 },
        massSharePct: 5,
        materials: ['Ventanas germanio/sulfuro zinc', 'Sensores térmicos 2.ª gen', 'Designador láser'],
        specs: [
          { label: 'Sensores', value: 'FLIR + TV + Láser', unit: 'doble torreta' },
          { label: 'Seguimiento cabeza', value: 'IHADSS', unit: 'acoplado a casco' },
          { label: 'Alcance designación', value: '>10', unit: 'km' },
        ],
        engineeringPrinciple:
          'El PNVS superior sigue exactamente el giro de la cabeza del piloto proyectando imagen infrarroja en el monóculo IHADSS de su ojo derecho para volar a ras de copa de árboles en oscuridad total, mientras el TADS inferior guía misiles láser.',
        tacticalRole:
          'Permite vuelo nocturno a baja cota y designación de precisión sin emitir radar.',
        dependencies: ['ah64-cockpit-ihadss', 'ah64-m230-cannon'],
        svgPaths: [
          {
            d: 'M 124 242 L 178 238 L 182 274 L 124 268 Z',
            fillOpacity: 0.36,
            strokeWidth: 1.6,
            accent: true,
          },
          {
            d: 'M 134 248 A 6 6 0 1 0 146 248 A 6 6 0 1 0 134 248 M 136 262 A 7 7 0 1 0 150 262 A 7 7 0 1 0 136 262',
            fillOpacity: 0.45,
            strokeWidth: 1.1,
          },
        ],
      },
      {
        id: 'ah64-m230-cannon',
        code: 'AH64-GUN-04',
        name: 'Cañón Automático M230 Chain Gun (30 mm)',
        subtitle: 'Torreta ventral giroestabilizada con 1,200 proyectiles HEDP vinculada al casco',
        category: 'armament',
        layer: 3,
        explodeOffset: { x: -95, y: 98 },
        labelAnchor: { x: 245, y: 298 },
        massSharePct: 5,
        materials: ['Acero cañón cadena motorizada', 'Munición 30×113 mm doble propósito'],
        specs: [
          { label: 'Cadencia', value: '625', unit: 'disparos/min' },
          { label: 'Munición', value: '1,200', unit: 'proyectiles HEDP' },
          { label: 'Giro azimut/elev.', value: '±110° / +11°..-60°', unit: 'servoeléctrico' },
        ],
        engineeringPrinciple:
          'Usa un motor eléctrico externo con cadena para accionar el cerrojo (evitando encasquillamientos por cartuchos defectuosos) y apunta instantáneamente hacia donde mire el artillero mediante sensores magnéticos en su casco.',
        tacticalRole:
          'Destruye infantería, vehículos ligeros y blindajes superiores de hasta ~50 mm RHA.',
        dependencies: ['ah64-mtads-nose', 'ah64-cockpit-ihadss'],
        svgPaths: [
          {
            d: 'M 225 282 L 288 282 L 288 298 L 225 298 Z',
            fillOpacity: 0.34,
            strokeWidth: 1.4,
          },
          {
            d: 'M 164 292 L 235 292 L 235 297 L 164 297 Z',
            fillOpacity: 0.4,
            strokeWidth: 1.5,
            accent: true,
          },
        ],
      },
      {
        id: 'ah64-cockpit-ihadss',
        code: 'AH64-CRW-05',
        name: 'Cabina Tándem Escalonada & Casco IHADSS',
        subtitle: 'Doble puesto separado por escudo acrílico anti-esquirlas con blindaje de boro',
        category: 'avionics_ai',
        layer: 2,
        explodeOffset: { x: -35, y: -76 },
        labelAnchor: { x: 265, y: 222 },
        massSharePct: 7,
        materials: ['Vidrio plano anti-reflejo', 'Placas carburo boro / Kevlar', 'Monóculo IHADSS'],
        specs: [
          { label: 'Disposición', value: 'Tándem', unit: 'piloto +19 cm alto' },
          { label: 'Protección cabina', value: '12.7 / 23 mm', unit: 'bañera blindada' },
          { label: 'Simbología visor', value: 'Ojo derecho', unit: 'velocidad, rumbo, tiro' },
        ],
        engineeringPrinciple:
          'Los vidrios planos evitan destellos solares delatores; entre ambos tripulantes un mamparo blindado transparente impide que un único impacto incapacite a ambos, permitiendo que cualquiera vuele o dispare.',
        tacticalRole:
          'Maximiza supervivencia de la tripulación y conciencia situacional en vuelo rasante.',
        dependencies: ['ah64-mtads-nose', 'ah64-airframe-gear', 'ah64-mumt-ew'],
        svgPaths: [
          {
            d: 'M 192 246 L 236 208 L 368 192 L 384 246 Z',
            fillOpacity: 0.26,
            strokeWidth: 1.6,
          },
          {
            d: 'M 262 206 L 262 246 M 316 198 L 316 246',
            noFill: true,
            strokeWidth: 1.2,
          },
        ],
      },
      {
        id: 'ah64-stub-wings',
        code: 'AH64-WNG-06',
        name: 'Aletas Stub & 4 Pilones (16× Hellfire / JAGM + Hydra)',
        subtitle: 'Semialas portadoras de armamento con descarga parcial aerodinámica en crucero',
        category: 'armament',
        layer: 3,
        explodeOffset: { x: 18, y: 88 },
        labelAnchor: { x: 405, y: 268 },
        massSharePct: 9,
        materials: ['Aleación aluminio 7075', 'Lanzadores M299 digitales MIL-STD-1760'],
        specs: [
          { label: 'Misiles antitanque', value: 'Hasta 16×', unit: 'AGM-114 / JAGM' },
          { label: 'Cohetes 70 mm', value: 'Hasta 76×', unit: 'Hydra / APKWS guiado' },
          { label: 'Puntas aleta', value: 'Pod EW / Stinger', unit: 'autodefensa aérea' },
        ],
        engineeringPrinciple:
          'A velocidades superiores a 110 nudos, el perfil alar de las aletas stub genera hasta ~15% de sustentación adicional descargando parcialmente al rotor principal y reduciendo vibraciones.',
        tacticalRole:
          'Concentra potencia anticarro capaz de neutralizar una compañía blindada en una sola salida.',
        dependencies: ['ah64-longbow-radar', 'ah64-mtads-nose', 'ah64-airframe-gear'],
        svgPaths: [
          {
            d: 'M 365 256 L 456 256 L 444 276 L 352 276 Z',
            fillOpacity: 0.3,
            strokeWidth: 1.5,
          },
          {
            d: 'M 358 278 L 434 278 M 362 286 L 430 286',
            noFill: true,
            strokeWidth: 2,
            accent: true,
          },
        ],
      },
      {
        id: 'ah64-t700-engines',
        code: 'AH64-PRP-07',
        name: 'Doble Turboeje GE T700-GE-701D (2× 2,000 shp)',
        subtitle: 'Góndolas laterales separadas para evitar que un solo proyectil apague ambos motores',
        category: 'propulsion',
        layer: 2,
        explodeOffset: { x: 35, y: -55 },
        labelAnchor: { x: 472, y: 218 },
        massSharePct: 12,
        materials: ['Compresor acero/titanio resistente a arena', 'Control digital FADEC'],
        specs: [
          { label: 'Potencia unitaria', value: '2,000', unit: 'shp (1,490 kW)' },
          { label: 'Separación física', value: 'Doble góndola', unit: 'blindaje intermedio' },
          { label: 'Separador partículas', value: 'Inercial IPS', unit: 'anti-arena desierto' },
        ],
        engineeringPrinciple:
          'Un separador centrífugo en la admisión expulsa arena y polvo hacia afuera antes del compresor axial-centrífugo; la gestión FADEC regula rpm constantes del rotor bajo maniobras bruscas.',
        tacticalRole:
          'Permite volar y regresar a base con un solo motor operativo en condiciones de combate.',
        dependencies: ['ah64-transmission', 'ah64-ir-suppressors'],
        svgPaths: [
          {
            d: 'M 398 206 L 528 206 L 528 234 L 398 234 Z',
            fillOpacity: 0.28,
            strokeWidth: 1.5,
          },
          {
            d: 'M 424 208 L 424 232 M 456 208 L 456 232 M 492 208 L 492 232',
            noFill: true,
            strokeWidth: 1.1,
          },
        ],
      },
      {
        id: 'ah64-transmission',
        code: 'AH64-TRN-08',
        name: 'Transmisión Principal (Reducción 20,900 → 289 rpm)',
        subtitle: 'Caja reductora planetaria de alta capacidad capaz de operar 30 min sin lubricante',
        category: 'propulsion',
        layer: 1,
        explodeOffset: { x: 0, y: -45 },
        labelAnchor: { x: 415, y: 196 },
        massSharePct: 8,
        materials: ['Engranajes acero nitrurado vacío', 'Carcasa aleación magnesio-zirconio'],
        specs: [
          { label: 'Relación reducción', value: '~72:1', unit: 'a 289 rpm rotor' },
          { label: 'Marcha en seco', value: '>30', unit: 'min sin aceite' },
          { label: 'Capacidad par', value: '3,400+', unit: 'shp combinados E' },
        ],
        engineeringPrinciple:
          'Combina la potencia de ambos ejes T700 a través de embragues de rueda libre (para autorrotación si ambos motores fallan) y engranajes tratados con recubrimientos de baja fricción seca.',
        tacticalRole:
          'Evita la caída catastrófica si una esquirla vacía el cárter de aceite en zona hostil.',
        dependencies: ['ah64-main-rotor', 'ah64-t700-engines', 'ah64-tail-rotor'],
        svgPaths: [
          {
            d: 'M 386 184 L 444 184 L 448 214 L 382 214 Z',
            fillOpacity: 0.34,
            strokeWidth: 1.5,
          },
        ],
      },
      {
        id: 'ah64-ir-suppressors',
        code: 'AH64-THM-09',
        name: 'Supresores Térmicos "Black Hole" de Escape',
        subtitle: 'Mezcladores aire-escape que ocultan las partes calientes de la turbina a misiles IR',
        category: 'power_defense',
        layer: 3,
        explodeOffset: { x: 75, y: -62 },
        labelAnchor: { x: 545, y: 214 },
        massSharePct: 4,
        materials: ['Titanio delgado doble pared', 'Eductores de aire frío ambiental'],
        specs: [
          { label: 'Reducción firma IR', value: '>80%', unit: 'banda 3–5 μm' },
          { label: 'Línea visión turbina', value: '0%', unit: 'bloqueo total' },
          { label: 'Flujo mezcla', value: 'Eductor pasivo', unit: 'sin partes móviles' },
        ],
        engineeringPrinciple:
          'El chorro de escape a >600 °C aspira aire ambiente frío a través de ranuras Venturi antes de salir hacia arriba dentro del flujo descendente del rotor, diluyendo la pluma térmica.',
        tacticalRole:
          'Dificulta el enganche de misiles antiaéreos portátiles (MANPADS) guiados por infrarrojos.',
        dependencies: ['ah64-t700-engines', 'ah64-mumt-ew'],
        svgPaths: [
          {
            d: 'M 526 204 L 574 210 L 574 232 L 526 234 Z',
            fillOpacity: 0.34,
            strokeWidth: 1.4,
            accent: true,
          },
        ],
      },
      {
        id: 'ah64-airframe-gear',
        code: 'AH64-STR-10',
        name: 'Fuselaje Blindado, Tanques Autosellantes & Tren Anti-Choque',
        subtitle: 'Célula estructural tolerante a choques (12.8 m/s vertical) y tren convencional robusto',
        category: 'structure',
        layer: 0,
        explodeOffset: { x: 0, y: 18 },
        labelAnchor: { x: 325, y: 268 },
        massSharePct: 24,
        materials: ['Aleación aluminio 7075', 'Celdas nitrilo autosellantes', 'Amortiguadores oleo-gas'],
        specs: [
          { label: 'Impacto aterrizaje', value: '12.8', unit: 'm/s supervivencia' },
          { label: 'Combustible interno', value: '1,421 L', unit: 'resistente 23 mm' },
          { label: 'Faldones laterales', value: 'Aviónica', unit: 'acceso rápido' },
        ],
        engineeringPrinciple:
          'El tren delantero principal y los asientos deformables absorben impactos verticales severos de forma escalonada (stroke), mientras las celdas de combustible sellan perforaciones de hasta 12.7/23 mm.',
        tacticalRole:
          'Asegura supervivencia de la tripulación incluso en aterrizajes forzosos en combate.',
        dependencies: ['ah64-cockpit-ihadss', 'ah64-transmission', 'ah64-tail-rotor'],
        svgPaths: [
          {
            d: 'M 182 246 L 560 236 L 545 280 L 200 280 Z',
            fillOpacity: 0.16,
            strokeWidth: 1.6,
          },
          {
            d: 'M 255 280 L 238 312 M 224 316 A 12 12 0 1 0 248 316 A 12 12 0 1 0 224 316 M 748 252 L 758 278 M 750 284 A 7 7 0 1 0 764 284 A 7 7 0 1 0 750 284',
            fillOpacity: 0.34,
            strokeWidth: 1.5,
          },
        ],
      },
      {
        id: 'ah64-mumt-ew',
        code: 'AH64-COM-11',
        name: 'Suite EW AN/APR-48B & Enlace MUM-T (Control de Drones)',
        subtitle: 'Receptor interferométrico radar/láser, dispensadores flare/chaff y enlace UAV Nivel 4',
        category: 'avionics_ai',
        layer: 2,
        explodeOffset: { x: 65, y: 65 },
        labelAnchor: { x: 562, y: 256 },
        massSharePct: 5,
        materials: ['Antenas banda ancha Ku/C', 'Dispensadores pirotécnicos M130', 'Módulo Link 16'],
        specs: [
          { label: 'Nivel MUM-T', value: 'Nivel 4', unit: 'control carga + vuelo UAV' },
          { label: 'Alerta amenazas', value: 'RF + Láser + IR', unit: '360° integrada' },
          { label: 'Arquitectura bus', value: 'MOSA abierta', unit: 'procesadores v6' },
        ],
        engineeringPrinciple:
          'Mediante enlace direccional de banda ancha, el copiloto recibe video en vivo y controla directamente la trayectoria y sensores de drones avanzados (como MQ-1C Gray Eagle) manteniendo el Apache fuera del rango enemigo.',
        tacticalRole:
          'Extiende la capacidad de reconocimiento y designación más allá de colinas y defensas SAM.',
        dependencies: ['ah64-longbow-radar', 'ah64-cockpit-ihadss', 'ah64-ir-suppressors'],
        artumuRelevance:
          'Refleja la transición de helicópteros tripulados hacia equipos Humano-Autónomo (MUM-T) en red.',
        svgPaths: [
          {
            d: 'M 518 242 L 584 242 L 584 268 L 518 268 Z',
            fillOpacity: 0.32,
            strokeWidth: 1.5,
            accent: true,
          },
        ],
      },
      {
        id: 'ah64-tail-rotor',
        code: 'AH64-CTL-12',
        name: 'Botalón de Cola & Rotor Antipares en "X" (Asimétrico)',
        subtitle: 'Cuatro palas desfasadas 60°/120° para romper firma acústica y estabilizador horizontal',
        category: 'propulsion',
        layer: 2,
        explodeOffset: { x: 135, y: -32 },
        labelAnchor: { x: 782, y: 205 },
        massSharePct: 9,
        materials: ['Viga cajón aleación aluminio', 'Eje transmisión cola seccionado', 'Palas carbono'],
        specs: [
          { label: 'Ángulo tijera', value: '60° / 120°', unit: 'bajo ruido acústico' },
          { label: 'Estabilizador', value: 'Móvil automático', unit: 'según velocidad' },
          { label: 'Blindaje eje', value: 'Tolerante 12.7 mm', unit: 'desacoplamiento suave' },
        ],
        engineeringPrinciple:
          'Al separar las palas en ángulo asimétrico en lugar de 90° simétricos, los pulsos de presión acústica dejan de sumarse periódicamente, reduciendo en ~50% el clásico zumbido del rotor de cola detectable a distancia.',
        tacticalRole:
          'Contrarresta el par del rotor principal, controla la guiñada y retrasa la detección auditiva.',
        dependencies: ['ah64-transmission', 'ah64-airframe-gear'],
        svgPaths: [
          {
            d: 'M 556 232 L 774 226 L 788 156 L 818 158 L 792 248 L 548 256 Z',
            fillOpacity: 0.22,
            strokeWidth: 1.5,
          },
          {
            d: 'M 758 188 L 818 198 M 772 162 L 804 222 M 770 222 L 806 164',
            noFill: true,
            strokeWidth: 1.5,
            accent: true,
          },
        ],
      },
    ],
  },
  {
    id: 'uh60m-black-hawk',
    domain: 'helicopter',
    name: 'Sikorsky UH-60M Black Hawk',
    designation: 'Helicóptero Utilitario Táctico & Asalto Aéreo',
    origin: 'Estados Unidos (Sikorsky Aircraft / Lockheed Martin)',
    era: '1979 – Presente (Bloque UH-60M Digital)',
    role: 'Asalto aéreo de escuadra, evacuación médica (MEDEVAC) y carga externa',
    summary:
      'Caballo de batalla táctico multipropósito. Destaca por su cabeza de rotor elastomérica libre de lubricación, transmisión capaz de funcionar 30 min sin aceite, estabilizador horizontal móvil ("stabilator"), tren anti-choque y aviónica digital de 4 ejes.',
    crew: '2 pilotos + 1–2 jefes de tripulación (+ hasta 11 soldados equipados)',
    dimensions: {
      length: '19.76 m (con rotores)',
      widthOrSpan: '16.36 m (diámetro rotor)',
      heightOrDraft: '5.13 m',
      weightOrDisplacement: '9,979 kg (máx. con carga externa)',
    },
    powerplantSummary: '2x Turboejes GE T700-GE-701D (2,000 shp c/u)',
    keyDoctrine:
      'Movilidad táctica rápida con alta tolerancia a impactos balísticos y aterrizajes duros en zonas sin preparar.',
    viewBox: '0 0 920 460',
    datumAxisY: 256,
    silhouettePaths: [
      'M 148 262 L 195 232 L 245 202 L 490 198 L 560 226 L 748 228 L 792 164 L 822 166 L 792 248 L 565 260 L 495 282 L 185 282 Z',
      'M 76 146 L 758 146 L 758 156 L 76 156 Z',
    ],
    ambientDetails: [
      { d: 'M 75 426 L 265 426 M 75 421 L 75 431 M 265 421 L 265 431', noFill: true, strokeWidth: 1, accent: true },
    ],
    components: [
      {
        id: 'uh60-main-rotor',
        code: 'UH60-ROT-01',
        name: 'Rotor Principal 4 Palas Anchas & Puntas en Flecha',
        subtitle: 'Palas compuestas con núcleo nido de abeja Nomex y larguero presurizado BIM',
        category: 'propulsion',
        layer: 3,
        explodeOffset: { x: -35, y: -92 },
        labelAnchor: { x: 245, y: 148 },
        massSharePct: 12,
        materials: ['Titanio en larguero tubular', 'Fibra carbono/Nomex', 'Erosión níquel-cobalto'],
        specs: [
          { label: 'Diámetro rotor', value: '16.36', unit: 'm' },
          { label: 'Indicador BIM', value: 'Nitrógeno', unit: 'alerta grietas' },
          { label: 'Cuerda pala M', value: 'Ensanchada', unit: '+227 kg empuje' },
        ],
        engineeringPrinciple:
          'El larguero hueco de titanio contiene gas presurizado conectado a un indicador BIM: cualquier fisura por fatiga o impacto libera presión avisando antes de falla catastrófica. Las palas anchas del modelo M aumentan sustentación en altura.',
        tacticalRole:
          'Permite despegar con carga completa en montañas cálidas ("hot & high").',
        dependencies: ['uh60-rotor-head', 'uh60-transmission'],
        svgPaths: [
          {
            d: 'M 76 144 L 758 144 L 758 154 L 76 154 Z',
            fillOpacity: 0.28,
            strokeWidth: 1.5,
          },
          {
            d: 'M 76 144 L 96 138 L 106 154 M 758 144 L 738 138 L 728 154',
            noFill: true,
            strokeWidth: 1.2,
          },
        ],
      },
      {
        id: 'uh60-rotor-head',
        code: 'UH60-HUB-02',
        name: 'Cabeza Rotor Elastomérica & Amortiguadores Bifilares',
        subtitle: 'Cojinetes caucho-acero sin lubricación + péndulos absorbedores de vibración',
        category: 'propulsion',
        layer: 3,
        explodeOffset: { x: 0, y: -125 },
        labelAnchor: { x: 405, y: 148 },
        massSharePct: 6,
        materials: ['Elastómero laminado con acero', 'Titanio forjado central'],
        specs: [
          { label: 'Lubricación buje', value: '0%', unit: 'cojinetes secos' },
          { label: 'Atenuación vibr.', value: 'Bifilar', unit: 'absorbe 4/rev' },
          { label: 'Reducción piezas', value: '-60%', unit: 'vs rotores articulados' },
        ],
        engineeringPrinciple:
          'Sustituye los delicados rodamientos de agujas bañados en aceite por bloques intercalados de elastómero y acero que permiten batimiento, arrastre y cambio de paso por deformación elástica pura.',
        tacticalRole:
          'Reduce drásticamente el mantenimiento en bases adelantadas con polvo y barro.',
        dependencies: ['uh60-main-rotor', 'uh60-transmission'],
        svgPaths: [
          {
            d: 'M 374 134 L 436 134 L 444 162 L 366 162 Z',
            fillOpacity: 0.36,
            strokeWidth: 1.5,
            accent: true,
          },
        ],
      },
      {
        id: 'uh60-glass-cockpit',
        code: 'UH60-AVN-03',
        name: 'Cabina Digital (4× MFD) & Piloto Automático 4 Ejes',
        subtitle: 'Aviónica digital integrada con estabilización en estacionario y aproximación automática',
        category: 'avionics_ai',
        layer: 2,
        explodeOffset: { x: -95, y: -62 },
        labelAnchor: { x: 205, y: 224 },
        massSharePct: 6,
        materials: ['Pantallas AMLCD compatibles NVG', 'Doble computadora misión CAAS'],
        specs: [
          { label: 'Piloto automático', value: '4 ejes', unit: 'estacionario acoplado' },
          { label: 'Compatibilidad', value: 'Gafas NVG', unit: 'iluminación filtrada' },
          { label: 'Control vuelo', value: 'Fly-by-wire', unit: 'parcial / SAS digital' },
        ],
        engineeringPrinciple:
          'El piloto automático acoplado mantiene el helicóptero inmóvil en estacionario sobre un punto GPS incluso con viento cruzado o polvo cegador ("brownout"), liberando a los pilotos en aterrizajes difíciles.',
        tacticalRole:
          'Reduce accidentes nocturnos y carga de trabajo en evacuaciones médicas.',
        dependencies: ['uh60-cabin-frame', 'uh60-stabilator'],
        svgPaths: [
          {
            d: 'M 150 258 L 198 224 L 268 204 L 268 272 L 172 272 Z',
            fillOpacity: 0.28,
            strokeWidth: 1.6,
          },
          {
            d: 'M 186 226 L 238 208 M 192 238 L 236 238 L 236 254 L 192 254 Z',
            noFill: true,
            strokeWidth: 1.1,
          },
        ],
      },
      {
        id: 'uh60-t700-engines',
        code: 'UH60-PRP-04',
        name: 'Doble Turboeje GE T700-GE-701D (4,000 shp)',
        subtitle: 'Motores modulares montados arriba a los costados de la transmisión con arranque APU',
        category: 'propulsion',
        layer: 2,
        explodeOffset: { x: 35, y: -62 },
        labelAnchor: { x: 470, y: 206 },
        massSharePct: 12,
        materials: ['Superaleaciones Inconel', 'Módulos intercambiables sin recalibrar'],
        specs: [
          { label: 'Potencia combinada', value: '4,000', unit: 'shp máx.' },
          { label: 'APU integrado', value: 'Solar T62T', unit: 'arranque autónomo' },
          { label: 'Vuelo monomotor', value: 'Sostenido', unit: 'a peso táctico' },
        ],
        engineeringPrinciple:
          'Su diseño modular permite reemplazar la sección caliente o el compresor en campo con herramientas básicas; el APU integrado suministra aire comprimido y electricidad sin depender de carros de tierra.',
        tacticalRole:
          'Otorga fiabilidad extrema en despliegues expedicionarios aislados.',
        dependencies: ['uh60-transmission', 'uh60-ir-ew'],
        svgPaths: [
          {
            d: 'M 412 192 L 538 196 L 542 224 L 412 224 Z',
            fillOpacity: 0.3,
            strokeWidth: 1.5,
          },
          {
            d: 'M 438 194 L 438 222 M 472 194 L 472 222 M 508 195 L 508 222',
            noFill: true,
            strokeWidth: 1.1,
          },
        ],
      },
      {
        id: 'uh60-transmission',
        code: 'UH60-TRN-05',
        name: 'Transmisión Principal & Reductores de Entrada',
        subtitle: 'Caja central modular capaz de girar 30 min sin presión de aceite tras daño en combate',
        category: 'propulsion',
        layer: 1,
        explodeOffset: { x: 0, y: -42 },
        labelAnchor: { x: 405, y: 192 },
        massSharePct: 8,
        materials: ['Acero carburizado', 'Carcasa magnesio con detección magnética de virutas'],
        specs: [
          { label: 'Marcha en seco', value: '>30', unit: 'minutos' },
          { label: 'Cajas entrada', value: '2 independientes', unit: 'desacople rápido' },
          { label: 'RPM rotor', value: '258', unit: 'rpm nominales' },
        ],
        engineeringPrinciple:
          'Dos cajas de entrada independientes reciben los ejes a 20,900 rpm reduciéndolos al bloque principal; detectores magnéticos vigilan virutas metálicas en el aceite mientras el recubrimiento térmico tolera pérdida total de lubricante.',
        tacticalRole:
          'Permite salir de la zona de desembarco incluso tras impactos directos en el cárter.',
        dependencies: ['uh60-rotor-head', 'uh60-t700-engines', 'uh60-tail-rotor'],
        svgPaths: [
          {
            d: 'M 366 178 L 438 178 L 438 208 L 366 208 Z',
            fillOpacity: 0.34,
            strokeWidth: 1.5,
          },
        ],
      },
      {
        id: 'uh60-troop-cabin',
        code: 'UH60-CAB-06',
        name: 'Cabina de Tropa/MEDEVAC & Puertas Correderas',
        subtitle: 'Compartimento de 11.6 m³ con asientos anti-impacto y 2 ametralladoras laterales M240H',
        category: 'structure',
        layer: 1,
        explodeOffset: { x: -18, y: 42 },
        labelAnchor: { x: 356, y: 242 },
        massSharePct: 16,
        materials: ['Puertas compuestas deslizantes', 'Asientos amortiguados suspendidos del techo'],
        specs: [
          { label: 'Capacidad asalto', value: '11', unit: 'soldados equipados' },
          { label: 'MEDEVAC', value: '4–6 camillas', unit: 'con soporte O₂' },
          { label: 'Artilleros puerta', value: '2× 7.62 mm', unit: 'o GAU-17 Minigun' },
        ],
        engineeringPrinciple:
          'Los asientos cuelgan de guías superiores con tubos de absorción energética que colapsan controladamente durante un impacto vertical, evitando lesiones espinales por compresión contra el piso.',
        tacticalRole:
          'Desembarca una escuadra completa en menos de 10 segundos por ambos flancos.',
        dependencies: ['uh60-cabin-frame', 'uh60-cargo-hook'],
        svgPaths: [
          {
            d: 'M 278 214 L 456 214 L 456 272 L 278 272 Z',
            fillOpacity: 0.22,
            strokeWidth: 1.4,
          },
          {
            d: 'M 294 224 L 352 224 L 352 252 L 294 252 Z M 368 224 L 436 224 L 436 252 L 368 252 Z',
            fillOpacity: 0.34,
            strokeWidth: 1.1,
          },
        ],
      },
      {
        id: 'uh60-fuel-tanks',
        code: 'UH60-FUE-07',
        name: 'Tanques Traseros Autosellantes Resistentes a Choques',
        subtitle: 'Dos celdas de elastómero balístico detrás de la cabina con válvulas de corte automático',
        category: 'power_defense',
        layer: 1,
        explodeOffset: { x: 45, y: 68 },
        labelAnchor: { x: 495, y: 248 },
        massSharePct: 7,
        materials: ['Caucho nitrilo reforzado con Kevlar', 'Mangueras desprendibles anti-derrame'],
        specs: [
          { label: 'Capacidad interna', value: '1,360', unit: 'litros JP-8' },
          { label: 'Resistencia bala', value: '12.7 mm', unit: 'autosellado' },
          { label: 'Prevención fuego', value: 'Válvulas corte', unit: 'en choque' },
        ],
        engineeringPrinciple:
          'Las mangueras de combustible están diseñadas para desprenderse mediante válvulas autosellantes si el fuselaje se deforma en un accidente, evitando incendios posteriores al impacto.',
        tacticalRole:
          'Elimina la principal causa de mortalidad en accidentes de helicópteros de asalto.',
        dependencies: ['uh60-cabin-frame', 'uh60-t700-engines'],
        svgPaths: [
          {
            d: 'M 462 226 L 538 226 L 538 274 L 462 274 Z',
            fillOpacity: 0.3,
            strokeWidth: 1.4,
          },
        ],
      },
      {
        id: 'uh60-cargo-hook',
        code: 'UH60-LOG-08',
        name: 'Gancho Central de Carga Externa (4,080 kg) & Cabrestante',
        subtitle: 'Eslinga ventral capaz de transportar obuses M777 o vehículos ligeros',
        category: 'armament',
        layer: 2,
        explodeOffset: { x: -12, y: 112 },
        labelAnchor: { x: 385, y: 288 },
        massSharePct: 4,
        materials: ['Acero forjado alta tenacidad', 'Apertura pirotécnica/eléctrica emergencia'],
        specs: [
          { label: 'Carga en eslinga', value: '4,082', unit: 'kg máx.' },
          { label: 'Grúa rescate', value: '272 kg', unit: 'cable 76 m lateral' },
          { label: 'Liberación emergencia', value: 'Dual', unit: 'eléctrica + mecánica' },
        ],
        engineeringPrinciple:
          'Anclado directamente bajo el centro de gravedad de la transmisión para no alterar el cabeceo al suspender cargas de 4 toneladas; incluye liberación instantánea si la carga oscila peligrosamente.',
        tacticalRole:
          'Abastece artillería, munición y agua en cumbres inaccesibles por carretera.',
        dependencies: ['uh60-cabin-frame', 'uh60-transmission'],
        svgPaths: [
          {
            d: 'M 362 278 L 414 278 L 414 294 L 362 294 Z M 388 294 L 388 308',
            fillOpacity: 0.32,
            strokeWidth: 1.5,
            accent: true,
          },
        ],
      },
      {
        id: 'uh60-cabin-frame',
        code: 'UH60-STR-09',
        name: 'Célula Estructural & Tren Principal Anti-Colisión',
        subtitle: 'Vigas cajón tolerantes a 20 G + amortiguadores principales de dos etapas',
        category: 'structure',
        layer: 0,
        explodeOffset: { x: 0, y: 0 },
        labelAnchor: { x: 265, y: 280 },
        massSharePct: 16,
        materials: ['Aleación aluminio 7075', 'Amortiguadores oleoneumáticos doble etapa'],
        specs: [
          { label: 'Impacto vertical', value: '11.6', unit: 'm/s supervivencia' },
          { label: 'Piso cabina', value: '425 kg/m²', unit: 'reforzado carga' },
          { label: 'Plegado aéreo', value: 'Transportable', unit: 'en C-130 / C-17' },
        ],
        engineeringPrinciple:
          'Dos etapas de amortiguación: la primera absorbe aterrizajes duros normales y la segunda cede progresivamente mediante aplastamiento de panal metálico ("honeycomb") en impactos extremos.',
        tacticalRole:
          'Permite entrar en zonas calientes sin pista preparada con baja altura de silueta.',
        dependencies: ['uh60-troop-cabin', 'uh60-fuel-tanks', 'uh60-tail-rotor'],
        svgPaths: [
          {
            d: 'M 178 272 L 545 272 L 520 284 L 188 284 Z',
            fillOpacity: 0.2,
            strokeWidth: 1.6,
          },
          {
            d: 'M 250 282 L 228 314 M 214 316 A 12 12 0 1 0 238 316 A 12 12 0 1 0 214 316 M 734 252 L 748 282 M 740 288 A 7 7 0 1 0 754 288 A 7 7 0 1 0 740 288',
            fillOpacity: 0.34,
            strokeWidth: 1.5,
          },
        ],
      },
      {
        id: 'uh60-ir-ew',
        code: 'UH60-DEF-10',
        name: 'Alerta Misiles CMWS, Escape HIRSS & Dispensadores Bengala',
        subtitle: 'Suite de supervivencia contra MANPADS con supresión infrarroja en voladizo',
        category: 'power_defense',
        layer: 3,
        explodeOffset: { x: 75, y: -42 },
        labelAnchor: { x: 558, y: 214 },
        massSharePct: 4,
        materials: ['Sensores UV alerta misil', 'Difusores HIRSS titanio', 'Cartuchos bengala M206'],
        specs: [
          { label: 'Alerta misil', value: 'CMWS', unit: 'sensores UV 360°' },
          { label: 'Dispensadores', value: 'Chaff + Bengala', unit: 'disparo automático' },
          { label: 'Supresor HIRSS', value: 'Activo estacionario', unit: 'mezcla en vuelo lento' },
        ],
        engineeringPrinciple:
          'Sensores ultravioletas detectan el destello del motor cohete de un misil portátil disparado desde tierra y ordenan automáticamente secuencias de bengalas pirofóricas en décimas de segundo.',
        tacticalRole:
          'Protege al helicóptero durante los segundos más vulnerables al aproximarse al aterrizaje.',
        dependencies: ['uh60-t700-engines', 'uh60-glass-cockpit'],
        svgPaths: [
          {
            d: 'M 538 198 L 584 206 L 584 226 L 538 224 Z',
            fillOpacity: 0.34,
            strokeWidth: 1.4,
            accent: true,
          },
        ],
      },
      {
        id: 'uh60-stabilator',
        code: 'UH60-CTL-11',
        name: 'Estabilizador Horizontal Móvil ("Stabilator")',
        subtitle: 'Plano trasero grande acoplado a velocidad aérea, paso colectivo y cabeceo',
        category: 'structure',
        layer: 2,
        explodeOffset: { x: 145, y: 38 },
        labelAnchor: { x: 782, y: 248 },
        massSharePct: 4,
        materials: ['Compuestos grafito-epoxi', 'Actuadores eléctricos duales'],
        specs: [
          { label: 'Rango deflexión', value: '+39° a -8°', unit: 'automático' },
          { label: 'En estacionario', value: '+39° abajo', unit: 'minimiza flujo rotor' },
          { label: 'En crucero', value: 'Nivelado', unit: 'actitud horizontal' },
        ],
        engineeringPrinciple:
          'En vuelo estacionario baja casi 40° para no recibir el chorro descendente del rotor principal (que levantaría la cola); al acelerar por encima de 40 nudos sube automáticamente nivelando el fuselaje para reducir resistencia.',
        tacticalRole:
          'Mantiene excelente visibilidad frontal del terreno a cualquier velocidad.',
        dependencies: ['uh60-glass-cockpit', 'uh60-tail-rotor'],
        svgPaths: [
          {
            d: 'M 754 242 L 828 242 L 828 254 L 754 254 Z',
            fillOpacity: 0.32,
            strokeWidth: 1.4,
          },
        ],
      },
      {
        id: 'uh60-tail-rotor',
        code: 'UH60-CTL-12',
        name: 'Botalón Plegable & Rotor de Cola Inclinado 20°',
        subtitle: 'Rotor antipares inclinado que aporta sustentación trasera adicional (+180 kg)',
        category: 'propulsion',
        layer: 2,
        explodeOffset: { x: 132, y: -42 },
        labelAnchor: { x: 792, y: 196 },
        massSharePct: 7,
        materials: ['Larguero grafito-epoxi', 'Caja cola 90°', 'Eje aluminio segmentado'],
        specs: [
          { label: 'Inclinación plano', value: '20°', unit: 'vertical' },
          { label: 'Sustentación extra', value: '~2.5%', unit: 'descarga cola' },
          { label: 'Plegado embarque', value: 'Manual/hidráulico', unit: 'para C-130 / buques' },
        ],
        engineeringPrinciple:
          'Inclinar 20° el eje del rotor de cola hace que parte de su empuje apunte hacia arriba, compensando el peso de la cola y ampliando el centro de gravedad admisible de la carga en cabina.',
        tacticalRole:
          'Permite volar con cargas traseras desbalanceadas y plegar la cola para transporte aéreo/naval.',
        dependencies: ['uh60-transmission', 'uh60-stabilator', 'uh60-cabin-frame'],
        svgPaths: [
          {
            d: 'M 538 228 L 774 226 L 792 160 L 824 162 L 792 246 L 538 258 Z',
            fillOpacity: 0.22,
            strokeWidth: 1.5,
          },
          {
            d: 'M 776 154 L 824 222 M 764 192 L 826 178',
            noFill: true,
            strokeWidth: 1.5,
            accent: true,
          },
        ],
      },
    ],
  },
];
