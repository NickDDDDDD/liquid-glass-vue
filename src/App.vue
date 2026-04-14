<script setup>
import { ref, computed } from 'vue'
import LiquidGlass from './components/LiquidGlass.vue'

// Tab switcher
const activeTab = ref('userInfo')

// User Info Card Controls
const userInfoMode = ref('standard')
const displacementScale = ref(100)
const blurAmount = ref(0.5)
const saturation = ref(140)
const aberrationIntensity = ref(2)
const elasticity = ref(0)
const cornerRadius = ref(32)
const userInfoOverLight = ref(false)

// Log Out Button Controls
const logoutMode = ref('standard')
const logoutDisplacementScale = ref(64)
const logoutBlurAmount = ref(0.1)
const logoutSaturation = ref(130)
const logoutAberrationIntensity = ref(2)
const logoutElasticity = ref(0.35)
const logoutCornerRadius = ref(100)
const logoutOverLight = ref(false)

// Scroll tracking for overLight auto-switch
const scrollTop = ref(0)
const containerRef = ref(null)

const handleScroll = (event) => {
  requestAnimationFrame(() => {
    scrollTop.value = event.target?.scrollTop ?? 0
  })
}

const scrollingOverBrightSection = computed(() => scrollTop.value > 230 && scrollTop.value < 800)

const userInfoOverLightComputed = computed(() => scrollingOverBrightSection.value || userInfoOverLight.value)
const logoutOverLightComputed = computed(() => scrollingOverBrightSection.value || logoutOverLight.value)

const handleLogout = () => {
  console.log('Logged out')
}

const refractionModes = ['standard', 'polar', 'prominent', 'shader']
</script>

<template>
  <div class="app-root">
    <!-- Left Panel - Glass Effect Demo -->
    <div class="left-panel" ref="containerRef" @scroll="handleScroll">
      <div class="scroll-content">
        <img src="https://picsum.photos/2000/2000" class="bg-image bg-image-1" />
        <div class="bright-section">
          <h2 class="bright-heading">Some Heading</h2>
          <p class="bright-text">
            Bacon ipsum dolor amet hamburger Bacon ipsum dolor amet hamburger<br />
            Bacon ipsum dolor amet hamburger Bacon ipsum dolor amet hamburger<br />
            Bacon ipsum dolor amet hamburger Bacon ipsum dolor amet hamburger<br />
            Bacon ipsum dolor amet hamburger Bacon ipsum dolor amet hamburger<br />
            Bacon ipsum dolor amet hamburger Bacon ipsum dolor amet hamburger
          </p>
        </div>
        <img src="https://picsum.photos/1200/1200" class="bg-image bg-image-2" />
        <img src="https://picsum.photos/1400/1300" class="bg-image bg-image-3" />
        <img src="https://picsum.photos/1100/1200" class="bg-image bg-image-4" />
      </div>

      <!-- User Info Card -->
      <LiquidGlass
        v-if="activeTab === 'userInfo'"
        :mode="userInfoMode"
        :displacement-scale="displacementScale"
        :blur-amount="blurAmount"
        :saturation="saturation"
        :aberration-intensity="aberrationIntensity"
        :elasticity="elasticity"
        :corner-radius="cornerRadius"
        :mouse-container="containerRef"
        :over-light="userInfoOverLightComputed"
        :style="{ position: 'fixed', top: '25%', left: '40%' }"
      >
        <div class="user-card">
          <h3 class="user-card-title">User Info</h3>
          <div class="user-card-body">
            <div class="user-card-row">
              <div class="avatar">JD</div>
              <div>
                <p class="user-name">John Doe</p>
                <p class="user-role">Software Engineer</p>
              </div>
            </div>
            <div class="user-card-details">
              <div class="detail-row">
                <span class="detail-label">Email:</span>
                <span class="detail-value">john.doe@example.com</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Location:</span>
                <span class="detail-value">San Francisco, CA</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Joined:</span>
                <span class="detail-value">March 2023</span>
              </div>
            </div>
          </div>
        </div>
      </LiquidGlass>

      <!-- Log Out Button -->
      <LiquidGlass
        v-if="activeTab === 'logOut'"
        :mode="logoutMode"
        :displacement-scale="logoutDisplacementScale"
        :blur-amount="logoutBlurAmount"
        :saturation="logoutSaturation"
        :aberration-intensity="logoutAberrationIntensity"
        :elasticity="logoutElasticity"
        :corner-radius="logoutCornerRadius"
        :mouse-container="containerRef"
        :over-light="logoutOverLightComputed"
        :on-click="handleLogout"
        :style="{ position: 'fixed', top: '20%', left: '40%' }"
      >
        <div class="logout-btn">
          <span>Log Out</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
        </div>
      </LiquidGlass>
    </div>

    <!-- Right Panel - Control Panel -->
    <div class="right-panel">
      <div class="panel-header">
        <div class="panel-title-row">
          <h2 class="panel-title">Glassy Boi but Vue</h2>
        </div>
        <p class="panel-desc">Liquid Glass container effect for Vue 3. With settings and effects and stuff.</p>
        <p class="panel-warning">This doesn't fully work in Safari and Firefox. You will not see edge refraction on non-chromium browsers.</p>
      </div>

      <!-- Tab Switcher -->
      <div class="tab-bar">
        <button
          :class="['tab-btn', { 'tab-btn-active': activeTab === 'userInfo' }]"
          @click="activeTab = 'userInfo'"
        >
          User Info Card
        </button>
        <button
          :class="['tab-btn', { 'tab-btn-active': activeTab === 'logOut' }]"
          @click="activeTab = 'logOut'"
        >
          Log Out Button
        </button>
      </div>

      <!-- User Info Card Controls -->
      <div v-if="activeTab === 'userInfo'" class="controls">
        <div class="control-group">
          <span class="control-label">Refraction Mode</span>
          <div class="radio-group">
            <label v-for="m in refractionModes" :key="m" class="radio-item">
              <input type="radio" :value="m" v-model="userInfoMode" class="radio-input" />
              <span>{{ m === 'shader' ? 'Shader (Experimental)' : m.charAt(0).toUpperCase() + m.slice(1) }}</span>
            </label>
          </div>
          <p class="control-hint">Controls the refraction calculation method</p>
        </div>

        <div class="control-group">
          <span class="control-label">Displacement Scale</span>
          <span class="control-value control-value-blue">{{ displacementScale }}</span>
          <input type="range" v-model.number="displacementScale" min="0" max="200" step="1" class="range-input" />
          <p class="control-hint">Controls the intensity of edge distortion</p>
        </div>

        <div class="control-group">
          <span class="control-label">Blur Amount</span>
          <span class="control-value control-value-green">{{ blurAmount.toFixed(1) }}</span>
          <input type="range" v-model.number="blurAmount" min="0" max="1" step="0.01" class="range-input" />
          <p class="control-hint">Controls backdrop blur intensity</p>
        </div>

        <div class="control-group">
          <span class="control-label">Saturation</span>
          <span class="control-value control-value-purple">{{ saturation }}%</span>
          <input type="range" v-model.number="saturation" min="100" max="300" step="10" class="range-input" />
          <p class="control-hint">Controls color saturation of the backdrop</p>
        </div>

        <div class="control-group">
          <span class="control-label">Chromatic Aberration</span>
          <span class="control-value control-value-cyan">{{ aberrationIntensity }}</span>
          <input type="range" v-model.number="aberrationIntensity" min="0" max="20" step="1" class="range-input" />
          <p class="control-hint">Controls RGB channel separation intensity</p>
        </div>

        <div class="control-group">
          <span class="control-label">Elasticity</span>
          <span class="control-value control-value-orange">{{ elasticity.toFixed(2) }}</span>
          <input type="range" v-model.number="elasticity" min="0" max="1" step="0.05" class="range-input" />
          <p class="control-hint">Controls how much the glass reaches toward the cursor</p>
        </div>

        <div class="control-group">
          <span class="control-label">Corner Radius</span>
          <span class="control-value control-value-pink">{{ cornerRadius === 999 ? 'Full' : `${cornerRadius}px` }}</span>
          <input type="range" v-model.number="cornerRadius" min="0" max="100" step="1" class="range-input" />
          <p class="control-hint">Controls the roundness of the glass corners</p>
        </div>

        <div class="control-group">
          <span class="control-label">Over Light</span>
          <label class="checkbox-item">
            <input type="checkbox" v-model="userInfoOverLight" class="checkbox-input" />
            <span>Tint liquid glass dark (use for bright backgrounds)</span>
          </label>
          <p class="control-hint">Makes the glass darker for better visibility on light backgrounds</p>
        </div>
      </div>

      <!-- Log Out Button Controls -->
      <div v-if="activeTab === 'logOut'" class="controls">
        <div class="control-group">
          <span class="control-label">Refraction Mode</span>
          <div class="radio-group">
            <label v-for="m in refractionModes" :key="m" class="radio-item">
              <input type="radio" :value="m" v-model="logoutMode" class="radio-input" />
              <span>{{ m.charAt(0).toUpperCase() + m.slice(1) }}</span>
            </label>
          </div>
          <p class="control-hint">Controls the refraction calculation method</p>
        </div>

        <div class="control-group">
          <span class="control-label">Displacement Scale</span>
          <span class="control-value control-value-blue">{{ logoutDisplacementScale }}</span>
          <input type="range" v-model.number="logoutDisplacementScale" min="0" max="200" step="1" class="range-input" />
          <p class="control-hint">Controls the intensity of edge distortion</p>
        </div>

        <div class="control-group">
          <span class="control-label">Blur Amount</span>
          <span class="control-value control-value-green">{{ logoutBlurAmount.toFixed(1) }}</span>
          <input type="range" v-model.number="logoutBlurAmount" min="0" max="1" step="0.01" class="range-input" />
          <p class="control-hint">Controls backdrop blur intensity</p>
        </div>

        <div class="control-group">
          <span class="control-label">Saturation</span>
          <span class="control-value control-value-purple">{{ logoutSaturation }}%</span>
          <input type="range" v-model.number="logoutSaturation" min="100" max="300" step="10" class="range-input" />
          <p class="control-hint">Controls color saturation of the backdrop</p>
        </div>

        <div class="control-group">
          <span class="control-label">Chromatic Aberration</span>
          <span class="control-value control-value-cyan">{{ logoutAberrationIntensity }}</span>
          <input type="range" v-model.number="logoutAberrationIntensity" min="0" max="20" step="1" class="range-input" />
          <p class="control-hint">Controls RGB channel separation intensity</p>
        </div>

        <div class="control-group">
          <span class="control-label">Elasticity</span>
          <span class="control-value control-value-orange">{{ logoutElasticity.toFixed(2) }}</span>
          <input type="range" v-model.number="logoutElasticity" min="0" max="1" step="0.05" class="range-input" />
          <p class="control-hint">Controls how much the glass reaches toward the cursor</p>
        </div>

        <div class="control-group">
          <span class="control-label">Corner Radius</span>
          <span class="control-value control-value-pink">{{ logoutCornerRadius === 999 ? 'Full' : `${logoutCornerRadius}px` }}</span>
          <input type="range" v-model.number="logoutCornerRadius" min="0" max="100" step="1" class="range-input" />
          <p class="control-hint">Controls the roundness of the glass corners</p>
        </div>

        <div class="control-group">
          <span class="control-label">Over Light</span>
          <label class="checkbox-item">
            <input type="checkbox" v-model="logoutOverLight" class="checkbox-input" />
            <span>Tint liquid glass dark (use for bright backgrounds)</span>
          </label>
          <p class="control-hint">Makes the glass darker for better visibility on light backgrounds</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.app-root {
  width: 100%;
  height: 100%;
  display: flex;
  overflow: hidden;
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
}

/* Left Panel */
.left-panel {
  flex: 1;
  position: relative;
  overflow: auto;
  min-height: 100%;
}

.scroll-content {
  width: 100%;
  min-height: 200vh;
  position: absolute;
  top: 0;
  left: 0;
  padding-bottom: 30rem;
}

/* Background images */
.bg-image {
  width: 100%;
  object-fit: cover;
  display: block;
}
.bg-image-1 {
  height: 30rem;
}
.bg-image-2 {
  height: 30rem;
}
.bg-image-3 {
  height: 30rem;
}
.bg-image-4 {
  height: 30rem;
  margin-bottom: 30rem;
}

/* Bright section */
.bright-section {
  background: #f5f5f4;
  padding: 1rem 0;
  min-height: 30rem;
}
.bright-heading {
  font-size: 1.5rem;
  font-weight: 600;
  margin: 1.25rem 0;
  text-align: center;
  color: #1a1a1a;
}
.bright-text {
  padding: 0 2.5rem;
  color: #444;
  line-height: 1.6;
}

/* User Info Card */
.user-card {
  width: 18rem;
}
.user-card-title {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 1rem;
}
.user-card-body {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
.user-card-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
.avatar {
  width: 3rem;
  height: 3rem;
  background: rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(4px);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
}
.user-name {
  font-weight: 500;
  margin: 0;
}
.user-role {
  font-size: 0.875rem;
  color: white;
  margin: 0;
}
.user-card-details {
  padding-top: 0.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.detail-row {
  display: flex;
  justify-content: space-between;
}
.detail-label {
  font-size: 0.875rem;
  color: white;
}
.detail-value {
  font-size: 0.875rem;
}

/* Log Out Button */
.logout-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.125rem;
  font-weight: 500;
}

/* Right Panel */
.right-panel {
  width: 340px;
  background: rgba(17, 24, 39, 0.8);
  backdrop-filter: blur(12px);
  border-left: 1px solid rgba(255, 255, 255, 0.1);
  overflow-y: auto;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  color: white;
}

.panel-header {
  margin-bottom: 2rem;
}
.panel-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}
.panel-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0;
}
.panel-desc {
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.875rem;
  margin: 0 0 0.5rem;
}
.panel-warning {
  font-weight: 600;
  color: #fde047;
  font-size: 0.75rem;
  line-height: 1.4;
  margin: 0;
}

/* Tab Bar */
.tab-bar {
  display: flex;
  margin-bottom: 1.5rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 0.5rem;
  padding: 0.25rem;
}
.tab-btn {
  flex: 1;
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
  font-weight: 500;
  border-radius: 0.375rem;
  border: none;
  cursor: pointer;
  transition: all 0.2s;
  background: transparent;
  color: rgba(255, 255, 255, 0.7);
}
.tab-btn:hover {
  color: white;
  background: rgba(255, 255, 255, 0.1);
}
.tab-btn-active {
  background: #3b82f6 !important;
  color: white !important;
  box-shadow: 0 4px 14px rgba(59, 130, 246, 0.4);
}

/* Controls */
.controls {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  flex: 1;
}
.control-group {
  display: flex;
  flex-direction: column;
}
.control-label {
  display: block;
  font-size: 0.875rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 0.75rem;
}
.control-value {
  font-size: 1.25rem;
  font-family: ui-monospace, Consolas, monospace;
  margin-bottom: 0.5rem;
}
.control-value-blue { color: #93c5fd; }
.control-value-green { color: #86efac; }
.control-value-purple { color: #d8b4fe; }
.control-value-cyan { color: #67e8f9; }
.control-value-orange { color: #fdba74; }
.control-value-pink { color: #f9a8d4; }

.control-hint {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.5);
  margin: 0.5rem 0 0;
}

/* Range input */
.range-input {
  width: 100%;
  -webkit-appearance: none;
  appearance: none;
  background: #00000033;
  border-radius: 999px;
  cursor: pointer;
  height: 24px;
}

.range-input::-webkit-slider-track {
  background: linear-gradient(90deg, rgba(59, 130, 246, 0.3), rgba(168, 85, 247, 0.3));
  height: 6px;
  border-radius: 3px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.range-input::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  background: linear-gradient(135deg, #60a5fa, #a78bfa);
  height: 24px;
  width: 24px;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.8);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4), 0 0 0 0 rgba(96, 165, 250, 0.4);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
}

.range-input::-webkit-slider-thumb:hover {
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  transform: scale(1.15);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.5), 0 0 0 8px rgba(96, 165, 250, 0.2);
  border-color: white;
}

.range-input::-webkit-slider-thumb:active {
  transform: scale(1.05);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.6), 0 0 0 12px rgba(96, 165, 250, 0.3);
}

.range-input::-moz-range-track {
  background: linear-gradient(90deg, rgba(59, 130, 246, 0.3), rgba(168, 85, 247, 0.3));
  height: 6px;
  border-radius: 3px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.range-input::-moz-range-thumb {
  background: linear-gradient(135deg, #60a5fa, #a78bfa);
  height: 24px;
  width: 24px;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.8);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.range-input::-moz-range-thumb:hover {
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  transform: scale(1.15);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.5);
  border-color: white;
}

.range-input:focus {
  outline: none;
}

.range-input:focus::-webkit-slider-thumb {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4), 0 0 0 4px rgba(96, 165, 250, 0.3);
}

/* Radio group */
.radio-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.radio-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.9);
  cursor: pointer;
}
.radio-input {
  width: 1rem;
  height: 1rem;
  accent-color: #3b82f6;
}

/* Checkbox */
.checkbox-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.9);
  cursor: pointer;
}
.checkbox-input {
  width: 1.25rem;
  height: 1.25rem;
  accent-color: #3b82f6;
}
</style>
