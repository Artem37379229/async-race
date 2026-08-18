interface IHeaderLinks {
    path: string;
    name: string;
}

const headerLinks: IHeaderLinks[] = [
    {
        path: '/',
        name: 'garage'
    },
    {
        path: 'winners',
        name: 'winners',
    }
]

export {headerLinks}