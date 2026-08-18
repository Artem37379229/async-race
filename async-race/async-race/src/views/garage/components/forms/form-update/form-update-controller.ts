import type {FormUpdate} from "./form-update.ts";
import {Controller} from "../../../../../core/Controller.ts";
import {GarageService} from "../../../garage-service.ts";

export class FormUpdateController extends Controller {
    private readonly formUpdate: FormUpdate;
    private readonly garageService: GarageService;
    private readonly handleSubmit = this.onSubmit.bind(this);
    private carId: null | string = null;

    constructor(formUpdate: FormUpdate, garageService: GarageService) {
        super();
        this.formUpdate = formUpdate;
        this.garageService = garageService;
    }

    public init(root: HTMLDivElement): void {
        super.init(root);
        this.formUpdate.render(root);
        this.bindEvents();
    }

    public destroy(): void {
        const { form } = this.formUpdate.elements;
        form.removeEventListener('submit', this.handleSubmit);
    }

    private bindEvents(): void {
        const { form } = this.formUpdate.elements;
        form.addEventListener('submit', this.handleSubmit);
    }

    private async onSubmit(e: SubmitEvent): Promise<void> {
        e.preventDefault();

        const { inputText, inputColor } = this.formUpdate.elements;

        const inputTextValue = inputText.value.trim();
        const inputColorValue = inputColor.value.trim();

        if (!inputTextValue || !inputColorValue || this.carId === null) {
            return;
        }

        try {
            await this.garageService.updateCar(this.carId, inputTextValue, inputColorValue);

            inputText.value = '';
            inputColor.value = '#000000';
            this.carId = null;
        } catch (error) {
            console.error(error);
        }
    }

    public setCarId(carId: string): void {
        this.carId = carId;
    }

    public updateView(inputTextValue: string, inputColorValue: string): void {
        const { inputText, inputColor } = this.formUpdate.elements;
        inputText.value = inputTextValue;
        inputColor.value = inputColorValue;
    }
}