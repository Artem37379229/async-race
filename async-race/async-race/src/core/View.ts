export abstract class View {
    protected root: HTMLElement | null = null

    constructor() {}

    render(root: HTMLElement): void {
        this.root = root
    }

    clear(): void {
        if (this.root) this.root.replaceChildren()
    }
}
