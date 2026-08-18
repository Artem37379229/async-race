import createElement from "../../../../../helpers/helper.ts";
import type {IFormElements} from "../types.ts";

import '../form.scss'

export class FormCreate {

    private form: HTMLFormElement | null = null;
    private inputText: HTMLInputElement | null = null;
    private inputColor: HTMLInputElement | null = null;

    render(root: HTMLDivElement) {

        this.form = createElement('form', {className: 'form-create', root}) as HTMLFormElement

        this.inputText = createElement('input', {
            className: 'create-input',
            placeholder: 'Car name',
            root: this.form
        }) as HTMLInputElement

        // label
        createElement('label', {className: 'label', textContent: 'Color', root: this.form})

        this.inputColor = createElement('input', {
            className: 'create-input_color',
            type: 'color',
            root: this.form
        }) as HTMLInputElement

        createElement('button', {className: 'create-button', textContent: 'Create', root: this.form})
    }

    public get elements(): IFormElements {
        if (!this.form || !this.inputText || !this.inputColor) {
            throw new Error('FormCreate elements are not initialized')
        }

        return {
            form: this.form,
            inputText: this.inputText,
            inputColor: this.inputColor,
        }
    }
}