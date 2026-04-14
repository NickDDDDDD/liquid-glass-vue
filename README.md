# Liquid Glass Vue

Apple's Liquid Glass effect for Vue 3.

A Vue 3 component library that recreates Apple's liquid glass visual effect using SVG filters and CSS backdrop-filter.

## Features

- 4 refraction modes: standard, polar, prominent, shader
- Elastic mouse-following deformation
- Directional scaling based on mouse position
- Chromatic aberration edge effects
- Configurable blur, saturation, and displacement
- Over-light mode for bright backgrounds
- Hover and click effects
- Firefox browser detection and graceful degradation
- Full TypeScript support
- Vue 3 Composition API

## Installation

```bash
npm install liquid-glass-vue
# or
yarn add liquid-glass-vue
# or
pnpm add liquid-glass-vue
```

## Basic Usage

```vue
<script setup lang="ts">
import { LiquidGlass } from 'liquid-glass-vue'
</script>

<template>
  <LiquidGlass>
    <span>Hello Glass</span>
  </LiquidGlass>
</template>
```

## Button Example

```vue
<script setup lang="ts">
import { LiquidGlass } from 'liquid-glass-vue'

const handleClick = () => {
  console.log('Clicked!')
}
</script>

<template>
  <LiquidGlass
    :on-click="handleClick"
    corner-radius="24"
    padding="12px 24px"
  >
    <span>Click Me</span>
  </LiquidGlass>
</template>
```

## Mouse Container Example

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { LiquidGlass } from 'liquid-glass-vue'

const containerRef = ref<HTMLElement | null>(null)
</script>

<template>
  <div ref="containerRef" style="width: 100%; height: 100vh;">
    <LiquidGlass :mouse-container="containerRef">
      <span>Tracked Glass</span>
    </LiquidGlass>
  </div>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `displacementScale` | `number` | `70` | Displacement map intensity |
| `blurAmount` | `number` | `0.0625` | Backdrop blur amount |
| `saturation` | `number` | `140` | Backdrop saturation percentage |
| `aberrationIntensity` | `number` | `2` | Chromatic aberration intensity |
| `elasticity` | `number` | `0.15` | Elastic deformation strength |
| `cornerRadius` | `number` | `999` | Border radius in pixels |
| `className` | `string` | `''` | Additional CSS class |
| `padding` | `string` | `'24px 32px'` | Inner padding |
| `style` | `CSSProperties` | `{}` | Additional inline styles |
| `overLight` | `boolean` | `false` | Enable light background mode |
| `mode` | `'standard' \| 'polar' \| 'prominent' \| 'shader'` | `'standard'` | Refraction mode |
| `onClick` | `() => void` | `undefined` | Click handler (enables hover effects) |
| `mouseContainer` | `Ref<HTMLElement \| null>` | `null` | Container for mouse tracking |
| `globalMousePos` | `{ x: number; y: number }` | `undefined` | External mouse position |
| `mouseOffset` | `{ x: number; y: number }` | `undefined` | External mouse offset |

## Composables

The library also exports composables for custom implementations:

```typescript
import {
  useUniqueId,
  useGlassSize,
  useMouseTracking,
  useElasticTransform
} from 'liquid-glass-vue'
```

## Utilities

```typescript
import {
  getDisplacementMap,
  generateShaderDisplacementMap,
  ShaderDisplacementGenerator,
  fragmentShaders
} from 'liquid-glass-vue'
```

## License

MIT
