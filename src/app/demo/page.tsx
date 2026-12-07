'use client'
import { useEffect, useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'

// Directe demo-link (zzp-auditdashboard.samenontzorgen.nl/demo):
// logt automatisch in op het demo-account van Thuiszorg De Linden,
// zodat een bezoeker vanuit een mail of de website meteen het dashboard ziet.
export default function DemoPage() {
  const router = useRouter()
  const [fout, setFout] = useState(false)

  useEffect(() => {
    signIn('credentials', { email: 'inkoop@delinden.nl', password: 'linden123', redirect: false })
      .then((result) => {
        if (result?.error) setFout(true)
        else router.replace('/dashboard')
      })
      .catch(() => setFout(true))
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAFAFA] text-sm text-gray-600">
      {fout ? (
        <a href="/login" className="underline">De demo kon niet worden geopend. Klik hier om het opnieuw te proberen.</a>
      ) : (
        'Demo van het Veiligheidsdashboard wordt geopend…'
      )}
    </div>
  )
}
