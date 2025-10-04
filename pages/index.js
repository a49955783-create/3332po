import { useState } from 'react'
import Intro from '@/components/Intro'

export default function Home() {
  const [result, setResult] = useState('سيتم توليد النتيجة هنا...')

  return (
    <div className="container mx-auto p-6">
      <Intro />
      <div className="bg-gray-800 p-4 rounded">
        <div className="flex justify-between mb-2">
          <h2 className="font-bold">النتيجة النهائية</h2>
          <button
            onClick={() => navigator.clipboard.writeText(result)}
            className="bg-purple-600 hover:bg-purple-700 px-3 py-1 rounded"
          >
            نسخ النتيجة
          </button>
        </div>
        <textarea
          value={result}
          readOnly
          className="w-full h-32 p-2 bg-gray-900 rounded"
        />
      </div>
    </div>
  )
}
