import React, { useState } from "react"

export default function Calculator() {
  const [input, setInput] = useState("")

  const handleClick = (value) => {
    if (value === "C") {
      setInput("")
    } else if (value === "=") {
      try {
        setInput(eval(input).toString())
      } catch {
        setInput("Error")
      }
    } else {
      setInput(input + value)
    }
  }

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "=", "+",
    "C"
  ]

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-2xl shadow-xl w-72">
        <div className="mb-4 p-3 bg-gray-200 rounded-lg text-right text-xl font-mono">
          {input || "0"}
        </div>
        <div className="grid grid-cols-4 gap-3">
          {buttons.map((btn, i) => (
            <button
              key={i}
              onClick={() => handleClick(btn)}
              className="p-4 bg-gray-300 rounded-xl text-lg font-semibold hover:bg-gray-400"
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
