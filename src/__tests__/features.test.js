import { describe, it, expect } from 'vitest'
import { addRecentItem, MAX_RECENT } from '../features.js'

const make = (id) => ({ id, name: 'Item ' + id, price: 5, vendorId: 'v1' })

describe('addRecentItem', () => {
  it('puts the newest item first', () => {
    const result = addRecentItem([make('a')], make('b'))
    expect(result.map((i) => i.id)).toEqual(['b', 'a'])
  })

  it('does not keep duplicates: viewing an item again moves it to the front', () => {
    const result = addRecentItem([make('a'), make('b'), make('c')], make('c'))
    expect(result.map((i) => i.id)).toEqual(['c', 'a', 'b'])
  })

  it('keeps at most 5 items (edge case)', () => {
    let list = []
    for (const id of ['1', '2', '3', '4', '5', '6', '7']) list = addRecentItem(list, make(id))
    expect(list).toHaveLength(MAX_RECENT)
    expect(list.map((i) => i.id)).toEqual(['7', '6', '5', '4', '3'])
  })

  it('does not change the list that was passed in (edge case)', () => {
    const original = [make('a')]
    addRecentItem(original, make('b'))
    expect(original.map((i) => i.id)).toEqual(['a'])
  })

  it('works on an empty list and stores only the four fields', () => {
    const result = addRecentItem([], { ...make('a'), description: 'x', available: true })
    expect(Object.keys(result[0]).sort()).toEqual(['id', 'name', 'price', 'vendorId'])
  })
})