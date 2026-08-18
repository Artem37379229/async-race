import createElement from "../../helpers/helper.ts";
import {headerLinks} from "../../constants.ts";
import {View} from "../../core/View.ts";

import './header.scss'

export class HeaderView extends View {
    public render(root: HTMLElement) {
        super.render(root)

        const headerContent = createElement('div', {className: 'header__content', root})
        const nav = createElement('nav', {className: 'header__menu', root: headerContent})
        const ul = createElement('ul', {className: 'header__list', root: nav})

        headerLinks.forEach(({path, name}) => {
            const li = createElement('li', {className: 'header__item', root: ul})
            createElement('a', {className: 'header__link', textContent: name, href: `#${path}`, root: li})
        })
    }
}