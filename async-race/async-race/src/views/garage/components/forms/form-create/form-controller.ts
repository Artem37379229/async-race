import {FormCreate} from "./form-create.ts";
import {Controller} from "../../../../../core/Controller.ts";
import {GarageService} from "../../../garage-service.ts";

export class FormController extends Controller {
    private readonly formCreate: FormCreate;
    private readonly garageService: GarageService;
    private readonly handleSubmit = this.onSubmit.bind(this);

    constructor(formCreate: FormCreate, garageService: GarageService) {
        super();
        this.formCreate = formCreate;
        this.garageService = garageService;
    }

    public init(root: HTMLDivElement): void {
        super.init(root);
        this.formCreate.render(root);
        this.bindEvents();
    }

    public destroy(): void {
        const { form } = this.formCreate.elements;
        form.removeEventListener('submit', this.handleSubmit);
    }

    private bindEvents(): void {
        const { form } = this.formCreate.elements;
        form.addEventListener('submit', this.handleSubmit);
    }

    private async onSubmit(e: SubmitEvent): Promise<void> {
        e.preventDefault();

        const { inputText, inputColor } = this.formCreate.elements;

        const inputTextValue = inputText.value.trim();
        const inputColorValue = inputColor.value.trim();

        if (!inputTextValue || !inputColorValue) {
            return;
        }

        try {
            await this.garageService.createCar(inputTextValue, inputColorValue);

            inputText.value = '';
            inputColor.value = '#000000';
        } catch (error) {
            console.error(error);
        }
    }
}