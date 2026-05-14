function Slider({ length, setLength }) {

  return (
    <div className="slider-box">

      <label>
        Password Length : {length}
      </label>

      <input
        type="range"
        min="4"
        max="30"
        value={length}

        onChange={(e) =>
          setLength(e.target.value)
          
        }
      />

    </div>
  )
}

export default Slider