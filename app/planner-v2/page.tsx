'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import BirthModal from '@/components/BirthModal'

export default function Home() {
  const router = useRouter()
  const [birthDate, setBirthDate] = useState({ year: '', month: '', day: '' })

  const handleSubmit = () => {
    const params = new URLSearchParams({
      year: birthDate.year,
      month: birthDate.month,
      day: birthDate.day
    })
    router.push(`/map?${params.toString()}`)
  }

  return (
    <main className="min-h-screen relative overflow-hidden">
      <BirthModal 
        birthDate={birthDate}
        setBirthDate={setBirthDate}
        onSubmit={handleSubmit}
      />
    </main>
  )
}