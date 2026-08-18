import {FormController} from "./components/forms/form-create/form-controller.ts";
import {GarageController} from "./garage-controller.ts";
import {FormCreate} from "./components/forms/form-create/form-create.ts";
import {GarageView} from "./garage-view.ts";
import {GarageApi} from "../../api/garage.ts";
import {PaginationController} from "./components/pagination/pagination-controller.ts";
import {PaginationView} from "./components/pagination/pagination-view.ts";
import {CarController} from "./components/car/car-controller.ts";
import {FormUpdate} from "./components/forms/form-update/form-update.ts";
import {FormUpdateController} from "./components/forms/form-update/form-update-controller.ts";
import type {Store} from "../../state/app-state.ts";
import {EngineApi} from "../../api/engine.ts";
import {GarageService} from "./garage-service.ts";
import {RaceAnimation} from "../../animation/race-animation.ts";

export class Garage {
    private readonly formController: FormController;
    private readonly formView: FormCreate;

    private readonly garageController: GarageController;
    private readonly garageView: GarageView;

    private readonly garageApi: GarageApi;
    private readonly garageService: GarageService;

    private readonly paginationController: PaginationController;
    private readonly paginationView: PaginationView;

    private readonly carController: CarController;

    private readonly formUpdate: FormUpdate;
    private readonly formUpdateController: FormUpdateController;

    private readonly engineApi: EngineApi;
    private readonly raceAnimation: RaceAnimation;

    private readonly root: HTMLDivElement;

    constructor(root: HTMLDivElement, _store?: Store) {
        this.root = root;

        this.garageApi = new GarageApi();
        this.garageService = new GarageService(this.garageApi);
        this.engineApi = new EngineApi();
        this.raceAnimation = new RaceAnimation();


        this.paginationView = new PaginationView();
        this.paginationController = new PaginationController(this.paginationView, this.garageApi);

        this.formView = new FormCreate();
        this.formController = new FormController(this.formView, this.garageService);

        this.formUpdate = new FormUpdate();
        this.formUpdateController = new FormUpdateController(this.formUpdate, this.garageService);

        this.garageView = new GarageView(this.formController, this.formUpdateController);
        this.garageController = new GarageController(this.garageView);

        this.carController = new CarController(this.garageService, this.formUpdateController, this.engineApi, this.raceAnimation);

// Populate store with cars immediately (non-blocking). Errors are ignored here to avoid breaking construction.
        this.garageService.refreshCars().catch(() => {
        });
    }

    public initAll() {
        this.garageController.init(this.root);
        this.paginationController.init(this.root);
        this.carController.init(this.root);
    }
}
