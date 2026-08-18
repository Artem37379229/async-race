import type {TRoutes} from "./types.ts";
import {routes} from "./routes.ts";
import {store} from "../state/app-state.ts";

export class Router {
    private root: HTMLDivElement | null = null
    private path: TRoutes | null = null

    public init(root: HTMLDivElement): void {
        this.root = root

        window.addEventListener('popstate', () => this.handleLocation())
        document.addEventListener('click', (e: MouseEvent) => this.handleLinks(e))

        this.handleLocation()
    }

    private handleLocation(): void {
        this.path = window.location.pathname as TRoutes
        const route = routes.find((p) => p.path === this.path)

        if (route && this.root) {
            this.root.replaceChildren()
            const Page = route.page
            const pageInstance = new Page(this.root, store)

            if (typeof pageInstance.initAll === 'function') {
                pageInstance.initAll()
            }
        }
    }

    private handleLinks(event: MouseEvent): void {
        const target = event.target

        if (!(target instanceof Element)) return

        const anchor = target.closest('a') as HTMLAnchorElement | null
        if (!anchor) return

        event.preventDefault()

        const href = anchor.getAttribute('href')
        if (!href) return

        const newPath = href.startsWith('#') ? href.slice(1) : href
        if (newPath === window.location.pathname) return

        window.history.pushState({}, '', newPath)
        this.handleLocation()
    }
}