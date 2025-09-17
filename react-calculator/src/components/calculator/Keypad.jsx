import React from "react"

export default function Keypad({ onKeyPress }) {
  const keys = [
    "1","2","3",
    "4","5","6",
    "7","8","9",
    "C","0","Enter"
  ]

  return (
    <div className="grid grid-cols-3 gap-3 w-40">
      {keys.map((key, i) => (
        <button
          key={i}
          onClick={() => onKeyPress(key)}
          className="p-4 bg-gray-300 rounded-xl text-lg font-semibold hover:bg-gray-400"
        >
          {key}
        </button>
      ))}
    </div>
  )
}
