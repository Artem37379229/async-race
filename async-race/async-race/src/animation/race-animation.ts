interface ICarState {
    frameId: number | null;
    lastTime: number | null;
    position: number;
}

export class RaceAnimation {
    private carsState = new Map<HTMLElement, ICarState>();

    private animateCar(time: number, car: HTMLElement, velocity: number) {
        const state = this.carsState.get(car);
        if (!state) return;

        if (state.lastTime === null) {
            state.lastTime = time;
        }

        const deltaTime = time - state.lastTime;
        state.lastTime = time;

        const track = document.querySelector('.car-track');
        const trackWidth = track ? track.clientWidth : window.innerWidth;
        const carWidth = car.clientWidth;
        const maxDistance = trackWidth - carWidth;

        state.position += (velocity * 2 / 1000) * deltaTime;

        if (state.position >= maxDistance) {
            state.position = maxDistance;
        }

        car.style.transform = `translateX(${state.position}px)`;

        if (state.position < maxDistance) {
            state.frameId = requestAnimationFrame((nextTime) => {
                this.animateCar(nextTime, car, velocity);
            });
        } else {
            this.carsState.delete(car);
            console.log('Машина финишировала!');
        }
    }

    public startAnimate(car: HTMLElement, velocity: number) {
        if (this.carsState.has(car)) return;
        car.style.transform = `translateX(0px)`;

        setTimeout(() => {
            const state: ICarState = {
                frameId: null,
                lastTime: null,
                position: 0
            };

            this.carsState.set(car, state);

            state.frameId = requestAnimationFrame((time) => {
                this.animateCar(time, car, velocity);
            })
        },200)
    }

    public stopAnimate(car: HTMLElement) {
        const state = this.carsState.get(car);

        if (state) {
            if (state.frameId !== null) {
                cancelAnimationFrame(state.frameId);
            }
            this.carsState.delete(car);
        }

        car.style.transform = 'translateX(0px)';
        console.log('Машина возвращена на старт:', car);
    }
}