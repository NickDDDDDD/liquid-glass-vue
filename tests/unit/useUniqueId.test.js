import { describe, it, expect } from 'vitest'
import { useUniqueId } from '@/composables/useUniqueId'

describe('useUniqueId', () => {
  it('should generate unique IDs with default prefix', () => {
    const id1 = useUniqueId()
    const id2 = useUniqueId()
    expect(id1.value).not.toBe(id2.value)
    expect(id1.value).toContain('glass-')
    expect(id2.value).toContain('glass-')
  })

  it('should generate unique IDs with custom prefix', () => {
    const id = useUniqueId('custom')
    expect(id.value).toContain('custom-')
  })
})
