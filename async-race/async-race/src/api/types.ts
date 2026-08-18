interface ICar {
    name: string;
    color: string;
    id: number;
}

interface IGetCars {
    cars: ICar[];
    totalCount: number;
}

interface IStartedCar {
    distance: number;
    velocity: number;
}

type TStatus = 'started' | 'stopped';

export type { ICar, IGetCars, TStatus, IStartedCar };