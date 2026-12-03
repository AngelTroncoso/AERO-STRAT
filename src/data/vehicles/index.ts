import type { SubsystemCategory, VehicleDomain, VehicleModel } from '../../types/engineering';
import { AIRCRAFT_VEHICLES } from './aircraft';
import { HELICOPTER_VEHICLES } from './helicopters';
import { TANK_VEHICLES } from './tanks';
import { SHIP_VEHICLES } from './ships';
import { MISSILE_VEHICLES } from './missiles';

export const VEHICLES: VehicleModel[] = [
  ...AIRCRAFT_VEHICLES,
  ...HELICOPTER_VEHICLES,
  ...TANK_VEHICLES,
  ...SHIP_VEHICLES,
  ...MISSILE_VEHICLES,
];

export const DOMAIN_LABELS: Record<VehicleDomain, { label: string; badge: string; description: string }> = {
  aircraft: {
    label: 'Aviones',
    badge: 'AEROESPACIAL',
    description: 'Plataformas estratosféricas y cazas furtivos de 5.ª generación',
  },
  helicopter: {
    label: 'Helicópteros',
    badge: 'ALA ROTATORIA',
    description: 'Helicópteros de ataque pesado y asalto aéreo táctico',
  },
  tank: {
    label: 'Tanques',
    badge: 'BLINDADOS',
    description: 'Carros de combate principales (MBT) y sistemas de protección activa',
  },
  ship: {
    label: 'Barcos',
    badge: 'NAVAL',
    description: 'Escoltas antimisil Aegis y superportaaviones de propulsión nuclear',
  },
  missile: {
    label: 'Misiles',
    badge: 'GUIADO & PROPULSIÓN',
    description: 'Misiles de crucero subsónicos y misiles aire-aire supersónicos Ramjet',
  },
};

export const CATEGORY_META: Record<
  SubsystemCategory,
  { label: string; color: string; softBg: string; borderColor: string }
> = {
  structure: {
    label: 'Estructura / Blindaje',
    color: '#94a3b8',
    softBg: 'rgba(148, 163, 184, 0.14)',
    borderColor: 'rgba(148, 163, 184, 0.45)',
  },
  propulsion: {
    label: 'Propulsión & Movilidad',
    color: '#f59e0b',
    softBg: 'rgba(245, 158, 11, 0.14)',
    borderColor: 'rgba(245, 158, 11, 0.5)',
  },
  sensors: {
    label: 'Sensores & Radar',
    color: '#38bdf8',
    softBg: 'rgba(56, 189, 248, 0.14)',
    borderColor: 'rgba(56, 189, 248, 0.5)',
  },
  avionics_ai: {
    label: 'Aviónica, C4I & IA',
    color: '#a78bfa',
    softBg: 'rgba(167, 139, 250, 0.15)',
    borderColor: 'rgba(167, 139, 250, 0.55)',
  },
  armament: {
    label: 'Armamento & Carga Útil',
    color: '#f43f5e',
    softBg: 'rgba(244, 63, 94, 0.14)',
    borderColor: 'rgba(244, 63, 94, 0.5)',
  },
  power_defense: {
    label: 'Energía & Supervivencia',
    color: '#10b981',
    softBg: 'rgba(16, 185, 129, 0.14)',
    borderColor: 'rgba(16, 185, 129, 0.5)',
  },
};

export function getVehicleById(id: string): VehicleModel {
  return VEHICLES.find((v) => v.id === id) ?? VEHICLES[0];
}
