import createElement from "../../../../../helpers/helper.ts";
import type {IFormElements} from "../types.ts";

import '../form.scss'


export class FormUpdate {

    private form: HTMLFormElement | null = null;
    private inputText: HTMLInputElement | null = null;
    private inputColor: HTMLInputElement | null = null;

    render(root: HTMLDivElement) {
        this.form = createElement('form', {className: 'form-update', root}) as HTMLFormElement

        this.inputText = createElement('input', {
            className: 'update-input',
            placeholder: 'Car name',
            root: this.form
        }) as HTMLInputElement


        createElement('label', {className: 'label', textContent: 'Color', root: this.form})

        this.inputColor = createElement('input', {
            className: 'update-input_color',
            type: 'color',
            root: this.form
        }) as HTMLInputElement

        createElement('button', {className: 'update-button', textContent: 'Update', type: 'submit', root: this.form})
    }

    public get elements(): IFormElements {
        if (!this.form || !this.inputText || !this.inputColor) {
            throw new Error('FormUpdate elements are not initialized')
        }

        return {
            form: this.form,
            inputText: this.inputText,
            inputColor: this.inputColor,
        }
    }
}