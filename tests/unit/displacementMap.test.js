import { describe, it, expect } from 'vitest'
import { getDisplacementMap, displacementMap, polarDisplacementMap, prominentDisplacementMap } from '@/utils/displacementMap'

describe('displacementMap', () => {
  it('should export displacement map data', () => {
    expect(displacementMap).toBeTruthy()
    expect(displacementMap).toContain('data:image/jpeg;base64,')
  })

  it('should export polar displacement map data', () => {
    expect(polarDisplacementMap).toBeTruthy()
    expect(polarDisplacementMap).toContain('data:image/jpeg;base64,')
  })

  it('should export prominent displacement map data', () => {
    expect(prominentDisplacementMap).toBeTruthy()
    expect(prominentDisplacementMap).toContain('data:image/png;base64,')
  })

  it('getDisplacementMap should return correct map for standard mode', () => {
    expect(getDisplacementMap('standard')).toBe(displacementMap)
  })

  it('getDisplacementMap should return correct map for polar mode', () => {
    expect(getDisplacementMap('polar')).toBe(polarDisplacementMap)
  })

  it('getDisplacementMap should return correct map for prominent mode', () => {
    expect(getDisplacementMap('prominent')).toBe(prominentDisplacementMap)
  })

  it('getDisplacementMap should return shader map url for shader mode', () => {
    const shaderUrl = 'data:image/png;base64,test'
    expect(getDisplacementMap('shader', shaderUrl)).toBe(shaderUrl)
  })

  it('getDisplacementMap should fallback to standard for shader mode without url', () => {
    expect(getDisplacementMap('shader')).toBe(displacementMap)
  })

  it('getDisplacementMap should throw for invalid mode', () => {
    expect(() => getDisplacementMap('invalid')).toThrow('Invalid mode')
  })
})
