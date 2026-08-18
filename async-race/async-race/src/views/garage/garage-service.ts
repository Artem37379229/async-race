import {GarageApi} from "../../api/garage.ts";
import {store} from "../../state/app-state.ts";

export class GarageService {
    constructor(private readonly garageApi: GarageApi) {}

    async refreshCars(): Promise<void> {
        const { currentPage, limit } = store.getState();
        const carsData = await this.garageApi.getCars(currentPage, limit);

        store.setCars(carsData.cars);
    }

    async createCar(name: string, color: string): Promise<void> {
        await this.garageApi.createCar(name, color);
        await this.refreshCars();
    }

    async deleteCar(carId: string | number): Promise<void> {
        await this.garageApi.deleteCar(carId);
        await this.refreshCars();
    }

    async updateCar(carId: string | number, name: string, color: string): Promise<void> {
        await this.garageApi.updateCar(carId, name, color);
        await this.refreshCars();
    }
}
