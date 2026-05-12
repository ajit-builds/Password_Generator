import { useState } from "react"

import PasswordBox from "./components/PasswordBox"
import Slider from "./components/Slider"
import CheckBox from "./components/CheckBox"
import Button from "./components/Button"

function App() {

  const [password, setPassword] = useState("")
  const [length, setLength] = useState(12)
  const [numbers, setNumbers] = useState(false)
  const [symbols, setSymbols] = useState(false)

  function generatePassword() {

    let chars =
      "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"

    if (numbers) {
      chars += "0123456789"
    }

    if (symbols) {
      chars += "!@#$%^&*"
    }

    let newPassword = ""

    for (let i = 0; i < length; i++) {

      let randomIndex = Math.floor(
        Math.random() * chars.length
      )

      newPassword += chars[randomIndex]
    }

    setPassword(newPassword)
  }

  return (
    <div className="container">

      <div className="card">

        <h1>Password Generator</h1>

        <PasswordBox password={password} />

        <Slider
          length={length}
          setLength={setLength}
        />

        <CheckBox
          numbers={numbers}
          setNumbers={setNumbers}
          symbols={symbols}
          setSymbols={setSymbols}
        />

        <Button generatePassword={generatePassword} />

      </div>

    </div>
  )
}

export default App