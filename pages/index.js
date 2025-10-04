import { useState } from 'react'
import Intro from '@/components/Intro'

export default function Home() {
  const [rows, setRows] = useState([])
  const [result, setResult] = useState("")

  const addRow = () => {
    setRows([...rows, { name: "", code: "", status: "في الخدمة", location: "لا شيء" }])
  }

  const updateRow = (index, field, value) => {
    const newRows = [...rows]
    newRows[index][field] = value
    setRows(newRows)
    generateResult(newRows)
  }

  const generateResult = (data) => {
    let res = "📌 استلام العمليات 📌\n\n"
    res += data.map(r => `${r.name} ${r.code} (${r.status}) - (${r.location})`).join("\n")
    setResult(res)
  }

  return (
    <div className="container mx-auto p-4">
      <Intro />
      <div className="bg-gray-800 p-4 rounded-lg shadow-md">
        <h2 className="text-lg font-bold mb-2">النتيجة النهائية</h2>
        <textarea value={result} readOnly className="w-full p-2 bg-gray-900 rounded mb-2 h-32" />
        <button
          onClick={() => navigator.clipboard.writeText(result)}
          className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded text-white"
        >
          نسخ النتيجة
        </button>
      </div>

      <div className="mt-4 bg-gray-800 p-4 rounded-lg">
        <h2 className="font-bold mb-2">القائمة (ضبط/الاسم/الكود/الحالة/الموقع):</h2>
        {rows.map((row, i) => (
          <div key={i} className="flex flex-col md:flex-row gap-2 mb-2">
            <input
              type="text"
              placeholder="الاسم"
              value={row.name}
              onChange={e => updateRow(i, "name", e.target.value)}
              className="flex-1 p-2 rounded bg-gray-900"
            />
            <input
              type="text"
              placeholder="الكود"
              value={row.code}
              onChange={e => updateRow(i, "code", e.target.value)}
              className="flex-1 p-2 rounded bg-gray-900"
            />
            <select
              value={row.status}
              onChange={e => updateRow(i, "status", e.target.value)}
              className="flex-1 p-2 rounded bg-gray-900"
            >
              <option>في الخدمة</option>
              <option>مشغول</option>
              <option>خارج الخدمة</option>
            </select>
            <select
              value={row.location}
              onChange={e => updateRow(i, "location", e.target.value)}
              className="flex-1 p-2 rounded bg-gray-900"
            >
              <option>لا شيء</option>
              <option>الشمال</option>
              <option>الجنوب</option>
            </select>
          </div>
        ))}
        <button
          onClick={addRow}
          className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded text-white"
        >
          إضافة سطر جديد
        </button>
      </div>
    </div>
  )
}