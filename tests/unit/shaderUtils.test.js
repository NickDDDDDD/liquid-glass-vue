import { describe, it, expect } from 'vitest'
import { fragmentShaders } from '@/utils/shaderUtils'

describe('shaderUtils', () => {
  it('should export fragmentShaders with liquidGlass', () => {
    expect(fragmentShaders.liquidGlass).toBeDefined()
    expect(typeof fragmentShaders.liquidGlass).toBe('function')
  })

  it('liquidGlass shader should return Vec2 for center input', () => {
    const result = fragmentShaders.liquidGlass({ x: 0.5, y: 0.5 })
    expect(result).toHaveProperty('x')
    expect(result).toHaveProperty('y')
    expect(typeof result.x).toBe('number')
    expect(typeof result.y).toBe('number')
  })

  it('liquidGlass shader should return Vec2 for corner input', () => {
    const result = fragmentShaders.liquidGlass({ x: 0, y: 0 })
    expect(result).toHaveProperty('x')
    expect(result).toHaveProperty('y')
  })

  it('liquidGlass shader should return Vec2 for edge input', () => {
    const result = fragmentShaders.liquidGlass({ x: 1, y: 1 })
    expect(result).toHaveProperty('x')
    expect(result).toHaveProperty('y')
  })
})
