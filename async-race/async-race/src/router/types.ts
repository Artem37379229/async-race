import type { Store } from "../state/app-state.ts";

interface IPage {
    initAll?: () => void
}

interface IRoute {
    path: TRoutes;
    page: new (root: HTMLDivElement, store?: Store) => IPage
}

type TRoutes = '/' | '/winners' | '/garage'

export type  {IRoute, TRoutes}