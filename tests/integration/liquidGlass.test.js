import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import LiquidGlass from '@/components/LiquidGlass.vue'

describe('LiquidGlass integration', () => {
  it('should render with default props', () => {
    const wrapper = mount(LiquidGlass, {
      slots: {
        default: 'Hello Glass'
      }
    })
    expect(wrapper.html()).toContain('Hello Glass')
  })

  it('should render with custom mode', () => {
    const wrapper = mount(LiquidGlass, {
      props: {
        mode: 'polar'
      },
      slots: {
        default: 'Polar Glass'
      }
    })
    expect(wrapper.html()).toContain('Polar Glass')
  })

  it('should render with overLight prop', () => {
    const wrapper = mount(LiquidGlass, {
      props: {
        overLight: true
      },
      slots: {
        default: 'Over Light Glass'
      }
    })
    expect(wrapper.html()).toContain('Over Light Glass')
  })

  it('should render with onClick handler', () => {
    const wrapper = mount(LiquidGlass, {
      props: {
        onClick: () => {}
      },
      slots: {
        default: 'Clickable Glass'
      }
    })
    expect(wrapper.html()).toContain('Clickable Glass')
  })
})
