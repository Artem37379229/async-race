import type {ICar, IGetCars} from "./types.ts";

export class GarageApi {
    private readonly baseUrl = 'http://localhost:3000/garage';

    async getCars(page?: number, limit?: number, signal?: AbortSignal): Promise<IGetCars> {
        const url = new URL(this.baseUrl)

        if (page) {
            url.searchParams.append('_page', page.toString())
        }

        if (limit) {
            url.searchParams.append('_limit', limit.toString())
        }

        const response = await fetch(url, {signal})
        this.checkResponse(response)

        const totalCount = Number(response.headers.get('X-Total-Count'))
        const data: ICar[] = await response.json()

        return {
            cars: data,
            totalCount
        }
    }

    private checkResponse (response: Response) {
        if (!response.ok) {
            throw new Error(response.statusText)
        }
    }

    async getCar(id: number | string): Promise<ICar> {
        const url = `${this.baseUrl}/${String(id)}`

        const response = await fetch(url)
        this.checkResponse(response)
        return response.json()
    }

    async createCar(name: string, color: string): Promise<ICar> {
        const response = await fetch(this.baseUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name,
                color
            })
        })
        this.checkResponse(response)
        return response.json()
    }

    async deleteCar(id: number | string): Promise<void> {
        const url = `${this.baseUrl}/${String(id)}`
        const response = await fetch(url, {
            method: 'DELETE',
        })
        this.checkResponse(response)
    }

    async updateCar(id: number | string, name: string, color: string): Promise<ICar> {
        const url = `${this.baseUrl}/${String(id)}`
        const response = await fetch(url, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name,
                color
            })
        })
        this.checkResponse(response)
        return response.json()
    }
}