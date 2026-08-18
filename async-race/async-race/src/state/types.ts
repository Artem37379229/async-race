import type {ICar} from "../api/types.ts";

export interface IState {
    cars: ICar[]
    currentPage: number
    limit: number
}