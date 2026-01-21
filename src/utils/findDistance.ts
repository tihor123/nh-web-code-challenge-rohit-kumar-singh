import { Clinicians, Labs } from "../constants";
import type { Routes } from "../types";

export function findDistance(address: string, labDropRequired: boolean = false): Routes[] {
    let homeDistance = Infinity;
    let labDistance = Infinity;
    let shortestDistIndex = 0;
    let clinicArr: Routes[] = [];
    for (let i = 0; i < Clinicians.length; i++) {
        let currDistance = Math.floor(Math.random() * 100) + 1;
        if (homeDistance > currDistance) {
            homeDistance = currDistance;
            shortestDistIndex = i;
        }
        clinicArr.push({ ...Clinicians[i], distance: currDistance });
    }
    let labArr: Routes[] = []
    if (labDropRequired) {
        for (let i = 0; i < Labs.length; i++) {
            let currDistance = Math.floor(Math.random() * 100) + 1;
            if (labDistance > currDistance) {
                labDistance = currDistance;
            }
            labArr.push({ ...Clinicians[i], distance: currDistance });
        }
        clinicArr.forEach((item: Routes) => item.distance += labDistance)
    }
    // const res: Travel = {
    //     id: Clinicians[shortestDistIndex].id,
    //     name: Clinicians[shortestDistIndex].name,
    //     distance: labDropRequired ? homeDistance + labDistance : homeDistance
    // }
    // return res;
    return clinicArr.sort((a, b) => a.distance - b.distance).slice(0, 3);
}

export function findDistance_v2(lat1: number, lon1: number, labVisitRequired: boolean = false) {
    const res = clinicianToPatientDist(lat1, lon1);
    if (labVisitRequired) {
        for (let i = 0; i < res.length; i++) {
            let distance = Infinity;
            for (let lab of Labs) {
                let currDistance = haversine(lat1, lon1, lab.latitude, lab.longitude)
                    + haversine(lab.latitude, lab.longitude, res[i].latitude, res[i].longitude);
                distance = Math.min(distance, currDistance);
            }
            res[i].distance += distance
        }
    } else {
        res.forEach((item) => item.distance += item.distance);
    }
    return res.sort((a, b) => a.distance - b.distance);
}

function clinicianToPatientDist(lat1: number, lon1: number): Routes[] {
    let res: Routes[] = [];
    for (let clinician of Clinicians) {
        const distance = haversine(lat1, lon1, clinician.latitude, clinician.longitude)
        res.push({ ...clinician, distance: distance })
    }
    return res.sort((a, b) => a.distance - b.distance).slice(0, 3);
}

function haversine(lat1: number, lon1: number, lat2: number, lon2: number) {
    const R = 3958.8;
    const toRad = (deg: number) => (deg * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(lat1)) *
        Math.cos(toRad(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return c;
}