import {Controller} from "../../core/Controller.ts";
import {HeaderView} from "./header-view.ts";

export class HeaderController extends Controller {
    private view: HeaderView

    constructor(view?: HeaderView) {
        super()
        this.view = view ?? new HeaderView()
    }

    init(root: HTMLElement) {
        super.init(root)
        this.view.render(root)
    }
}
