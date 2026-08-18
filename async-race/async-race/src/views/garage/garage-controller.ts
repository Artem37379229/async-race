import type {GarageView} from "./garage-view.ts";
import {Controller} from "../../core/Controller.ts";

export class GarageController extends Controller {
    private readonly garageView: GarageView;

    constructor(garageView: GarageView) {
        super();
        this.garageView = garageView;
    }

    init(root: HTMLDivElement): void {
        super.init(root);
        this.garageView.render(root);
    }

    destroy(): void {
        this.garageView.clear();
    }
}