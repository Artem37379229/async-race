import createElement from "../../../../helpers/helper.ts";
import type {IGetCars} from "../../../../api/types.ts";
import {CarView} from "../car/car-view.ts";

import './pagination.scss';

export class PaginationView {
    private carsWrapper: HTMLDivElement | null = null;
    private titleCountCars: HTMLHeadingElement | null = null;
    private titlePageCount: HTMLHeadingElement | null = null;
    private prevButton: HTMLButtonElement | null = null;
    private nextButton: HTMLButtonElement | null = null;

    private isInitialized = false;
    private pageNumber = 1;

    public render(root: HTMLDivElement, carsData: IGetCars, pageNumber: number): void {
        this.pageNumber = pageNumber;

        if (!this.isInitialized) {
            this.init(root, carsData);
            return;
        }

        this.update(carsData);
    }

    private init(root: HTMLDivElement, carsData: IGetCars): void {
        const garageWrapper = createElement('div', { className: 'garage-wrapper', root });

        this.titleCountCars = createElement('h3', {
            className: 'title',
            textContent: `Garage (${carsData.totalCount})`,
            root: garageWrapper,
        }) as HTMLHeadingElement;

        this.titlePageCount = createElement('h3', {
            className: 'title',
            textContent: `Page ${this.pageNumber}`,
            root: garageWrapper,
        }) as HTMLHeadingElement;

        this.carsWrapper = createElement('div', {
            className: 'cars-wrapper',
            root: garageWrapper,
        }) as HTMLDivElement;

        const pagination = createElement('div', { className: 'pagination', root: garageWrapper });

        this.prevButton = createElement('button', { className: 'prev', textContent: 'Prev', root: pagination }) as HTMLButtonElement;
        this.nextButton = createElement('button', { className: 'next', textContent: 'Next', root: pagination }) as HTMLButtonElement;

        this.isInitialized = true;
        this.update(carsData);
    }

    private update(carsData: IGetCars): void {
        if (!this.carsWrapper || !this.titleCountCars || !this.titlePageCount) {
            return;
        }

        this.carsWrapper.replaceChildren();
        this.titleCountCars.textContent = `Garage (${carsData.totalCount})`;
        this.titlePageCount.textContent = `Page ${this.pageNumber}`;

        carsData.cars.forEach((car) => {
            new CarView().render(this.carsWrapper as HTMLDivElement, car);
        });
    }

    public getButtonsPagination(): { prev: HTMLButtonElement | null; next: HTMLButtonElement | null } {
        return {
            prev: this.prevButton,
            next: this.nextButton,
        };
    }
}