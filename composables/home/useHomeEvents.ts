
import type { HomeEvent } from '~/types/home'

export function useHomeEvents() {
  const { data, pending, error } = useAsyncData(
    'home-events',
    () => queryCollection('events')
      .where('status', '=', 'published')
      .order('date', 'DESC')
      .all()
  )

  const events = computed(() =>
    (data.value ?? []) as unknown as HomeEvent[]
  )

  const latestEvents = computed(() =>
    events.value.slice(0, 2)
  )

  return {
    events,
    latestEvents,
    pending,
    error
  }
}
