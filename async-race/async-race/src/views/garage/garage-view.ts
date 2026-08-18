import type {FormController} from "./components/forms/form-create/form-controller.ts";
import type {FormUpdateController} from "./components/forms/form-update/form-update-controller.ts";
import {View} from "../../core/View.ts";
import createElement from "../../helpers/helper.ts";

export class GarageView extends View {
    private readonly formController: FormController;
    private readonly formUpdateController: FormUpdateController;

    constructor(formController: FormController, formUpdateController: FormUpdateController) {
        super();
        this.formController = formController;
        this.formUpdateController = formUpdateController;
    }

    render(root: HTMLDivElement): void {
        super.render(root);
        this.clear();

        const container = createElement('div', { className: 'garage-container', root }) as HTMLDivElement;

        this.formController.init(container);
        this.formUpdateController.init(container);
    }
}