import {App} from "./core/App.ts";
import './reset.scss'

const header = document.querySelector("header");
const root = document.getElementById('app')
const app = new App()


if (root instanceof HTMLDivElement && header instanceof HTMLElement) {
    app.init(root, header)
}
