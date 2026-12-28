export function shelfFront(project: any, width: any, depth: any, kind: any): {
    a: any;
    b: any;
    nx: number;
    nz: number;
    kind: any;
};
/** @param {{location?: () => ({place: object, shelves: object[]} | null | undefined), canAct?: () => boolean, duration?: number, restock?: number, catalog?: Record<string,[string,number]>, accepts?: (place:any)=>boolean, accessible?: (shelf:any,player:any)=>boolean, reach?:number, drift?: number}} [options] */
export function shoplifting(town: any, player: any, { location, canAct, duration, restock, reach, drift, catalog, accepts, accessible, }?: {
    location?: () => any;
    canAct?: () => boolean;
    duration?: number;
    restock?: number;
    reach?: number;
    drift?: number;
    catalog?: {
        drink: (string | number)[];
        bread: (string | number)[];
        milk: (string | number)[];
        care: (string | number)[];
        food: (string | number)[];
    };
    accepts?: (place: any) => boolean;
    accessible?: () => boolean;
}): {
    offer: () => {
        place: any;
        shelf: any;
        what: string;
        value: any;
    };
    start(): boolean;
    readonly active: boolean;
    readonly progress: number;
    update(): void;
    cancel(): void;
};
