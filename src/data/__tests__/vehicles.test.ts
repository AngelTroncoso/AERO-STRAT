import { describe, expect, it } from 'vitest';
import { VEHICLES } from '../vehicles';
import { QUIZ_QUESTIONS } from '../quiz';

describe('Military vehicle engineering dataset integrity', () => {
  it('covers aircraft, helicopters, tanks, ships, and missiles with multiple detailed platforms', () => {
    const domains = new Set(VEHICLES.map((v) => v.domain));
    expect(domains.has('aircraft')).toBe(true);
    expect(domains.has('helicopter')).toBe(true);
    expect(domains.has('tank')).toBe(true);
    expect(domains.has('ship')).toBe(true);
    expect(domains.has('missile')).toBe(true);
    expect(VEHICLES.length).toBe(10);
  });

  it('has unique vehicle IDs, valid component dependency references, and balanced mass shares', () => {
    const vehicleIds = new Set<string>();
    for (const vehicle of VEHICLES) {
      expect(vehicleIds.has(vehicle.id)).toBe(false);
      vehicleIds.add(vehicle.id);
      expect(vehicle.components.length).toBeGreaterThanOrEqual(12);

      const compIds = new Set<string>();
      let massSum = 0;
      for (const comp of vehicle.components) {
        expect(compIds.has(comp.id)).toBe(false);
        compIds.add(comp.id);
        expect(comp.svgPaths.length).toBeGreaterThan(0);
        expect(comp.specs.length).toBeGreaterThanOrEqual(3);
        expect(comp.materials.length).toBeGreaterThanOrEqual(2);
        expect(comp.engineeringPrinciple).not.toMatch(/\$[^$]+\$/);
        massSum += comp.massSharePct;
      }

      // Every dependency must point to a real component on the same vehicle
      for (const comp of vehicle.components) {
        for (const depId of comp.dependencies) {
          expect(compIds.has(depId)).toBe(true);
          expect(depId).not.toBe(comp.id);
        }
      }

      expect(massSum).toBeGreaterThanOrEqual(90);
      expect(massSum).toBeLessThanOrEqual(110);
    }
  });

  it('has valid quiz questions referencing real vehicle IDs when specified', () => {
    const validIds = new Set(VEHICLES.map((v) => v.id));
    expect(QUIZ_QUESTIONS.length).toBeGreaterThanOrEqual(12);
    for (const q of QUIZ_QUESTIONS) {
      expect(q.options.length).toBe(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.options.length);
      if (q.vehicleId) {
        expect(validIds.has(q.vehicleId)).toBe(true);
      }
    }
  });
});
