
import type { HomePage } from '~/types/home'

export function useHomePage() {
  const { data, pending, error } = useAsyncData(
    'home',
    () => queryCollection('pages')
      .where('stem', '=', 'pages/home')
      .first()
  )

  const page = computed<HomePage>(() => {
    const raw = data.value as any
    return raw?.meta ?? raw ?? {}
  })

  return {
    page,
    pending,
    error
  }
}
