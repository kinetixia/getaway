export function parkedVehicles({ slots, models, pick, seed, doors, reserved, density, bikeChance, clearance, }: {
    slots: any;
    models: any;
    pick: any;
    seed?: number;
    doors?: any[];
    reserved?: any[];
    density?: (x: any, z: any) => 0.55 | 0.76;
    bikeChance?: number;
    clearance?: number;
}): any[];
