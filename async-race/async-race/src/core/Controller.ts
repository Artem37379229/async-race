import type {Store} from "../state/app-state.ts";

export abstract class Controller {
    protected root: HTMLElement | null = null
    protected store?: Store

    protected constructor(store?: Store) {
        this.store = store
    }

    init(root: HTMLElement): void {
        this.root = root
    }

    destroy() {
        // optional cleanup in subclasses
    }
}
