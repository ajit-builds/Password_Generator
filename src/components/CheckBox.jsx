function CheckBox({
  numbers,
  setNumbers,
  symbols,
  setSymbols
}) {

  return (
    <div className="checkbox-box">

      <div>

        <input
          type="checkbox"
          checked={numbers}

          onChange={() =>
            setNumbers(!numbers)
          }
        />

        <label>
          Include Numbers
        </label>

      </div>

      <div>

        <input
          type="checkbox"
          checked={symbols}

          onChange={() =>
            setSymbols(!symbols)
          }
        />

        <label>
          Include Symbols
        </label>

      </div>

    </div>
  )
}

export default CheckBox