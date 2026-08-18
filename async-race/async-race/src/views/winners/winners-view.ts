import {View} from "../../core/View.ts";
import createElement from "../../helpers/helper.ts";

export class WinnersView extends View {
    render(root: HTMLDivElement) {
        super.render(root)
        this.clear()

        const container = createElement('div', {className: 'winners-container', root})
        createElement('h2', {textContent: 'Winners', className: 'winners-title', root: container})
        // TODO: implement winners list rendering
    }
}
