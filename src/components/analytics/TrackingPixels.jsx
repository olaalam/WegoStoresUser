import { useEffect } from 'react'
import { useGet } from '@/hooks/useGet'
import { ENDPOINTS } from '@/lib/endpoints'
import { initializeTrackingPixels } from '@/lib/trackingPixels'

export function TrackingPixels() {
  const { data, isError } = useGet({
    queryKey: ['tracking-pixels'],
    url: ENDPOINTS.storefront.trackingPixels,
  })

  useEffect(() => {
    initializeTrackingPixels(data)
  }, [data])

  useEffect(() => {
    if (isError) {
      console.error('Unable to load marketing tracking configuration.')
    }
  }, [isError])

  return null
}
