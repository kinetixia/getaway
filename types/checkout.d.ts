export function checkoutCue(q: any, target: any, time: any, start?: number, index?: number): {
    pose: string;
    yaw: number;
    nod: number;
};
export function lookAtCounter(head: any, state: any, cue: any, dt: any): void;
export namespace checkoutPoses {
    namespace scan {
        let RightUpperArm: number[];
        let RightLowerArm: number[];
        let LeftUpperArm: number[];
        let LeftLowerArm: number[];
        let UpperTorso: number[];
        let Head: number[];
    }
    namespace explain {
        let RightUpperArm_1: number[];
        export { RightUpperArm_1 as RightUpperArm };
        let RightLowerArm_1: number[];
        export { RightLowerArm_1 as RightLowerArm };
        let LeftUpperArm_1: number[];
        export { LeftUpperArm_1 as LeftUpperArm };
        let LeftLowerArm_1: number[];
        export { LeftLowerArm_1 as LeftLowerArm };
        let UpperTorso_1: number[];
        export { UpperTorso_1 as UpperTorso };
        let Head_1: number[];
        export { Head_1 as Head };
    }
    namespace wait {
        let RightUpperArm_2: number[];
        export { RightUpperArm_2 as RightUpperArm };
        let RightLowerArm_2: number[];
        export { RightLowerArm_2 as RightLowerArm };
        let LeftLowerArm_2: number[];
        export { LeftLowerArm_2 as LeftLowerArm };
        let Head_2: number[];
        export { Head_2 as Head };
    }
    namespace annoyed {
        let LeftUpperArm_2: number[];
        export { LeftUpperArm_2 as LeftUpperArm };
        let LeftLowerArm_3: number[];
        export { LeftLowerArm_3 as LeftLowerArm };
        let Head_3: number[];
        export { Head_3 as Head };
        let UpperTorso_2: number[];
        export { UpperTorso_2 as UpperTorso };
    }
    namespace recoil {
        let LeftUpperArm_3: number[];
        export { LeftUpperArm_3 as LeftUpperArm };
        let RightUpperArm_3: number[];
        export { RightUpperArm_3 as RightUpperArm };
        let LeftLowerArm_4: number[];
        export { LeftLowerArm_4 as LeftLowerArm };
        let RightLowerArm_3: number[];
        export { RightLowerArm_3 as RightLowerArm };
        let UpperTorso_3: number[];
        export { UpperTorso_3 as UpperTorso };
    }
    namespace surrender {
        let LeftUpperArm_4: number[];
        export { LeftUpperArm_4 as LeftUpperArm };
        let RightUpperArm_4: number[];
        export { RightUpperArm_4 as RightUpperArm };
        let LeftLowerArm_5: number[];
        export { LeftLowerArm_5 as LeftLowerArm };
        let RightLowerArm_4: number[];
        export { RightLowerArm_4 as RightLowerArm };
    }
}
