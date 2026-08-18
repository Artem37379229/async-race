import type {PaginationView} from "./pagination-view.ts";
import type {GarageApi} from "../../../../api/garage.ts";
import {store} from "../../../../state/app-state.ts";
import {Controller} from "../../../../core/Controller.ts";

export class PaginationController extends Controller {
    private readonly paginationView: PaginationView;
    private readonly garageApi: GarageApi;

    private totalCountPages = 1;
    private abortController: AbortController | null = null;
    private unsubscribe: (() => void) | null = null;

    constructor(paginationView: PaginationView, garageApi: GarageApi) {
        super();
        this.paginationView = paginationView;
        this.garageApi = garageApi;
    }

    public init(root: HTMLDivElement): void {
        super.init(root);

        this.unsubscribe = store.subscribe(async (state) => {
            await this.updateView(state.currentPage, state.limit);
        });

        const {currentPage, limit} = store.getState();
        void this.updateView(currentPage, limit);
        this.bindEvents();
    }

    private async updateView(page: number, limit: number): Promise<void> {
        if (this.abortController) {
            this.abortController.abort();
        }

        this.abortController = new AbortController();

        try {
            const cars = await this.garageApi.getCars(page, limit, this.abortController.signal);
            this.totalCountPages = Math.ceil(cars.totalCount / limit) || 1;

            if (!(this.root instanceof HTMLDivElement)) {
                return;
            }

            this.paginationView.render(this.root, cars, page);
            this.bindEvents();
        } catch (error) {
            if (error instanceof Error && error.name === 'AbortError') {
                return;
            }
            console.error(error);
        }
    }

    private bindEvents(): void {
        const {prev, next} = this.paginationView.getButtonsPagination();

        if (!prev || !next) {
            return;
        }

        prev.onclick = () => this.onPrevClick();
        next.onclick = () => this.onNextClick();
    }

    private onPrevClick(): void {
        const {currentPage} = store.getState();
        if (currentPage <= 1) {
            return;
        }

        store.setCurrentPage(currentPage - 1);
    }

    private onNextClick(): void {
        const {currentPage} = store.getState();
        if (currentPage >= this.totalCountPages) {
            return;
        }

        store.setCurrentPage(currentPage + 1);
    }

    destroy(): void {
        if (this.unsubscribe) {
            this.unsubscribe();
        }

        if (this.abortController) {
            this.abortController.abort();
        }
    }
}