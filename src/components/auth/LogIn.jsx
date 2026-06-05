import React, { useState, useEffect } from 'react'

export default function LogIn () {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [emailMessage, setEmailMessage] = useState('')

  // RegEx for email and password
  // eslint-disable-next-line no-useless-escape
  const emailRegEx = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w\w+)+$/

  useEffect(() => {
    const emailValid = email.length > 0 && emailRegEx.test(email)

    if (email.length === 0) {
      setEmailMessage('')
    } else if (!emailValid) {
      setEmailMessage('Please enter a valid email.')
    } else {
      setEmailMessage('')
    }
  }, [email])

  const isFormValid = email.length > 0 && emailRegEx.test(email) && password.length > 0

  function validateLogIn (event) {
    event.preventDefault()
    if (isFormValid) {
      alert('Invalid credentials.')
    } else {
      alert('Form not valid.')
    }
  }

  return (
    <div className="login view_content">

      <form action="" className="login_form form" onSubmit={validateLogIn}>
        <div className="input_section">
          <div className="input_label_section">
            <label htmlFor="email">Email</label>
            <p className="input_warning_message">{emailMessage}</p>
          </div>

          <input
            className="input"
            type="email"
            name="email"
            id=""
            onChange={input => setEmail(input.target.value)}
          />
        </div>

        <div className="input_section">
          <div className="input_label_section">
            <label htmlFor="password1">Password</label>
          </div>

          <input
            className="input"
            type="password"
            name="password"
            id=""
            onChange={input => setPassword(input.target.value)}
          />
        </div>

        <button type="submit" className="form_submit_btn">Log In</button>

      </form>

      {/* <p className="question_primary">Don't have an account?</p>
      <Link to='/wings/signup' className="link_primary">Sign Up</Link> */}

    </div>
  )
}
