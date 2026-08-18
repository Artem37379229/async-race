import {describe, expect, it} from 'vitest'
import {sum} from "./math";

describe('sum', () => {
    it('check sum', () => {
        const res = sum(2, 3)
        expect(res).toBe(5)
    })
})