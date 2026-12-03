export type VehicleDomain = 'aircraft' | 'helicopter' | 'tank' | 'ship' | 'missile';

export type SubsystemCategory =
  | 'propulsion'
  | 'sensors'
  | 'armament'
  | 'structure'
  | 'avionics_ai'
  | 'power_defense';

export interface SvgVectorShape {
  d: string;
  fillOpacity?: number;
  strokeWidth?: number;
  accent?: boolean;
  dashed?: boolean;
  noFill?: boolean;
  label?: string;
}

export interface ComponentSpec {
  label: string;
  value: string;
  unit?: string;
}

export interface VehicleComponent {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  category: SubsystemCategory;
  /** Depth layer from 0 (core frame) to 3 (outer skin/turret/sensors) for exploded offsets */
  layer: number;
  /** Displacement vector in SVG coordinate units at 100% explosion */
  explodeOffset: { x: number; y: number };
  /** Anchor point in local vehicle blueprint coordinates */
  labelAnchor: { x: number; y: number };
  /** Approximate share of total vehicle mass or subsystem complexity (%) */
  massSharePct: number;
  materials: string[];
  specs: ComponentSpec[];
  engineeringPrinciple: string;
  tacticalRole: string;
  dependencies: string[];
  artumuRelevance?: string;
  svgPaths: SvgVectorShape[];
}

export interface VehicleDimensions {
  length: string;
  widthOrSpan: string;
  heightOrDraft: string;
  weightOrDisplacement: string;
}

export interface VehicleModel {
  id: string;
  domain: VehicleDomain;
  name: string;
  designation: string;
  origin: string;
  era: string;
  role: string;
  summary: string;
  crew: string;
  dimensions: VehicleDimensions;
  powerplantSummary: string;
  keyDoctrine: string;
  viewBox: string;
  /** Outer reference silhouette outline drawn faintly in X-Ray / exploded modes */
  silhouettePaths: string[];
  /** Non-interactive background technical reference lines (waterline, deck markings, ribs) */
  ambientDetails?: SvgVectorShape[];
  /** Structural grid/datum lines inside blueprint */
  datumAxisY: number;
  components: VehicleComponent[];
  artumuConnection?: string;
}

export interface QuizQuestion {
  id: string;
  domain: VehicleDomain | 'artumu';
  vehicleId?: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
