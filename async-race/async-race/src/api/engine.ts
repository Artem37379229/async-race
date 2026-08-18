import type {IStartedCar, TStatus} from "./types.ts";

export class EngineApi {
    private readonly baseUrl = 'http://localhost:3000/engine';

    async startedCar (id: string, status: TStatus): Promise<IStartedCar> {
        const url = new URL(this.baseUrl)

        if (!this.baseUrl) return

        url.searchParams.append('id', String(id))
        url.searchParams.append('status', status)

        const response = await fetch(url, {
            method: 'PATCH'
        })

        return response.json()
    }
}