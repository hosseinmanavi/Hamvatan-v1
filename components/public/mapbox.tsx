
'use client'

import { useEffect, useRef } from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'

export default function MyMap() {
  const mapContainer = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN

    if (!token || !mapContainer.current) {
      console.error('Mapbox token is missing')
      return
    }

    mapboxgl.accessToken = token

    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [51.389, 35.6892],
      zoom: 5,
    })

    map.addControl(
      new mapboxgl.NavigationControl(),
      'top-left'
    )

    return () => {
      map.remove()
    }
  }, [])

  return (
    <div
      ref={mapContainer}
      className="w-full h-[450px] rounded-2xl"
    />
  )
}
