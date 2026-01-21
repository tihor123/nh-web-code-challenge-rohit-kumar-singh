export type Address = {
    id: number;
    name: string;
    address: string;
    latitude: number;
    longitude: number;
}

export type Travel = {
    distance: number;
}

export type Routes = Address & Travel;