import {Controller} from "../../core/Controller.ts";
import {WinnersView} from "./winners-view.ts";

export class WinnersController extends Controller {
    private view: WinnersView

    constructor(view?: WinnersView) {
        super()
        this.view = view ?? new WinnersView()
    }

    init(root: HTMLDivElement) {
        super.init(root)
        this.view.render(root)
    }

    public destroy(): void {
        try {
            if (typeof (this.view as any).destroy === 'function') {
                (this.view as any).destroy()
            } else if (typeof (this.view as any).clear === 'function') {
                (this.view as any).clear()
            }
        } catch (e) {}
    }
}
