import createElement from "../../../../helpers/helper.ts";
import type {ICar} from "../../../../api/types.ts";

import './car.scss';

export class CarView {
    render(root: HTMLDivElement, carData: ICar): void {
        const { id, name, color } = carData;
        const car = createElement('div', { className: 'car', root });

        const carOptions = createElement('div', { className: 'car-options', root: car });
        this.createButton(carOptions, 'Select', 'car-options_select', 'data-select', id);
        this.createButton(carOptions, 'Remove', 'car-options_remove', 'data-remove', id);

        createElement('h3', { className: 'car-options_title', textContent: name, root: car });

        const carControl = createElement('div', { className: 'car-control', root: car });
        this.createButton(carControl, 'Start', 'car-control_start', 'data-start', id);
        this.createButton(carControl, 'Stop', 'car-control_stop', 'data-stop', id);

        const trackSection = createElement('div', { className: 'car-track-section', root: car });
        const track = createElement('div', { className: 'car-track', root: trackSection });

        const carElement = createElement('div', { className: 'car-element', root: track });
        carElement.style.backgroundColor = color;
        carElement.setAttribute('data-car-id', String(id));

        const finishFlag = createElement('div', { className: 'car-finish-flag', root: trackSection });
        createElement('div', { className: 'car-finish-flag_checkered', root: finishFlag });
    }

    private createButton(
        root: HTMLElement,
        text: string,
        className: string,
        dataAttribute: string,
        carId: number,
    ): HTMLButtonElement {
        const button = createElement('button', {
            className: `buttons ${className}`,
            textContent: text,
            root,
        });

        button.setAttribute(dataAttribute, String(carId));
        return button;
    }
}