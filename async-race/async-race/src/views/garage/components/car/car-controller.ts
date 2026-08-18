import type {FormUpdateController} from "../forms/form-update/form-update-controller.ts";
import {store} from "../../../../state/app-state.ts";
import {Controller} from "../../../../core/Controller.ts";
import type {EngineApi} from "../../../../api/engine.ts";
import {GarageService} from "../../garage-service.ts";
import type {RaceAnimation} from "../../../../animation/race-animation.ts";

export class CarController extends Controller {
    private garageService: GarageService;
    private formUpdateController: FormUpdateController;
    private engineApi: EngineApi;
    private raceAnimation: RaceAnimation

    constructor(garageService: GarageService, formUpdateController: FormUpdateController, engineApi: EngineApi, raceAnimation: RaceAnimation) {
        super();
        this.garageService = garageService;
        this.formUpdateController = formUpdateController;
        this.engineApi = engineApi;
        this.raceAnimation = raceAnimation;
    }

    init(root: HTMLDivElement) {
        super.init(root);
        this.root?.addEventListener('click', this.handleClick);
    }

    destroy(): void {
        this.root?.removeEventListener('click', this.handleClick);
    }

    private readonly handleClick = async (e: MouseEvent) => {
        const target = e.target;

        if (!(target instanceof HTMLElement)) {
            return;
        }

        const removeButton = target.closest('[data-remove]');
        if (removeButton instanceof HTMLElement) {
            await this.onRemove(removeButton);
            return;
        }

        const selectButton = target.closest('[data-select]');
        if (selectButton) {
            await this.onSelect(selectButton);
            return;
        }

        const startButton = target.closest('[data-start]');
        if (startButton) {
            await this.onStart(startButton)
            return;
        }

        const stopButton = target.closest('[data-stop]');
        if (stopButton) {
            this.onStop(stopButton)
            return;
        }
    };

    private async onRemove(button: HTMLElement) {
        const carId = button.getAttribute('data-remove');
        if (!carId) {
            return;
        }

        const carToRemove = document.querySelector(`[data-car-id="${carId}"]`);

        if (carToRemove instanceof HTMLElement) {
            this.raceAnimation.stopAnimate(carToRemove);
        }

        await this.garageService.deleteCar(carId);
    }

    private async onSelect(button: Element) {
        const carId = button.getAttribute('data-select');
        if (!carId) {
            return;
        }

        this.formUpdateController.setCarId(carId);

        const car = store.getState().cars?.find((item) => String(item.id) === carId);
        if (!car) {
            return;
        }

        this.formUpdateController.updateView(car.name, car.color);
    }

    private async onStart(startButton: Element) {
        const carId = startButton.getAttribute('data-start');
        if (!carId) {
            return;
        }
        const car = document.querySelector(`[data-car-id="${carId}"]`);

        if (!(car instanceof HTMLElement)) {
            return;
        }

        const {velocity} = await this.engineApi.startedCar(carId, 'started')

        this.raceAnimation.startAnimate(car, velocity)
    }

    private onStop(startButton: Element) {
        const carId = startButton.getAttribute('data-stop');
        if (!carId) {
            return;
        }
        const car = document.querySelector(`[data-car-id="${carId}"]`);

        if (!(car instanceof HTMLElement)) {
            return;
        }
        this.raceAnimation.stopAnimate(car)
    }
}