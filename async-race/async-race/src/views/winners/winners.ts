import {WinnersController} from "./winners-controller.ts";
import type { Store } from "../../state/app-state.ts";

export class Winners {
    private controller: WinnersController
    private root: HTMLDivElement

    constructor(root: HTMLDivElement, store?: Store) {
        this.root = root
        this.controller = new WinnersController()
    }

    initAll() {
        this.controller.init(this.root)
    }

    public destroy(): void {
        try { if (typeof this.controller.destroy === 'function') this.controller.destroy() } catch (e) {}
    }
}
