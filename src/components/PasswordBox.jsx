function PasswordBox({ password }) {

  return (
    <div className="password-box">

      <input
        type="text"
        value={password}
        placeholder="Password"
        readOnly
      />

    

    </div>
  )
}

export default PasswordBox