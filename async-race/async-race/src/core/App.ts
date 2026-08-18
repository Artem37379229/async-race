import {HeaderController} from "../components/header/header-controller.ts";
import {Router} from "../router/router.ts";

export class App {
    private header: HeaderController;
    private router: Router;

    constructor() {
        this.header = new HeaderController()
        this.router = new Router()
    }

    init (root: HTMLDivElement, headerRoot: HTMLElement) {
        this.router.init(root)
        this.header.init(headerRoot)
    }
}