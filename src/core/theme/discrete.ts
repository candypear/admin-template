import { createDiscreteApi } from 'naive-ui'
import { computed } from 'vue'
import { useThemeStore } from './index'

type DiscreteInstance = ReturnType<typeof createDiscreteApi>

let cachedDiscrete: DiscreteInstance | null = null

export function getDiscreteApi(): DiscreteInstance {
  if (cachedDiscrete) return cachedDiscrete
  const themeStore = useThemeStore()
  const configProviderProps = computed(() => ({
    theme: themeStore.naiveTheme,
    themeOverrides: themeStore.naiveThemeOverrides,
  }))
  cachedDiscrete = createDiscreteApi(['message', 'dialog', 'notification', 'loadingBar'], {
    configProviderProps,
  })
  return cachedDiscrete
}

export const discrete = {
  get message() {
    return getDiscreteApi().message
  },
  get dialog() {
    return getDiscreteApi().dialog
  },
  get notification() {
    return getDiscreteApi().notification
  },
  get loadingBar() {
    return getDiscreteApi().loadingBar
  },
}
