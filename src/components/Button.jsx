function Button({ generatePassword }) {

  return (
    <button
      className="generate-btn"

      onClick={generatePassword}
    >
      Generate Password
    </button>
  )
}

export default Button