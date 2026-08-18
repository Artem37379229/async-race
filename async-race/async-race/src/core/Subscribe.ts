export class Subscribe<MessageType> {
    private subscribers: Set<(msg: MessageType) => void> = new Set()

    constructor() {}

    public subscribe(callback: (msg: MessageType) => void) {
        this.subscribers.add(callback)

        return () => {
            this.subscribers.delete(callback)
        }
    }

    public publish (msg: MessageType): void {
        this.subscribers.forEach(subscriber => {
            subscriber(msg)
        })
    }
}