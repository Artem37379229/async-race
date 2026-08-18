import type {IState} from "./types.ts";
import {Subscribe} from "../core/Subscribe.ts";

export class Store extends Subscribe<IState>{
    private state: IState

    constructor(initialState: IState) {
        super();
        this.state = initialState
    }
    public getState(): IState {
        return this.state
    }

    public setState(newState: Partial<IState>): void {
        this.state = {
            ...this.state,
            ...newState
        }
        this.publish(this.state)
    }

    public setCars(cars: IState['cars']): void {
        this.setState({cars})
    }
    public setCurrentPage(page: number): void {
        this.setState({currentPage: page})
    }
    public setLimit(limit: number): void {
        this.setState({limit})
    }
}

export const store = new Store({
    cars: [],
    currentPage: 1,
    limit: 10
})