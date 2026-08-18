import type {IRoute} from "./types.ts";
import {Garage} from "../views/garage/garage.ts";
import {Winners} from "../views/winners/winners.ts";

export const routes: IRoute[] = [
    {
        path: '/',
        page: Garage,
    },
    {
        path: '/winners',
        page: Winners,
    }
]