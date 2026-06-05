import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function SignUp () {
  const [email, setEmail] = useState('')
  const [password1, setPassword1] = useState('')
  const [password2, setPassword2] = useState('')

  // Validating user input
  const [isFormValid, setIsFormValid] = useState(false)

  // WARNING MESSAGES
  const [emailMessage, setEmailMessage] = useState('')
  const [password1Message, setPassword1Message] = useState('')
  const [password2Message, setPassword2Message] = useState('')

  // RegEx for email and password
  // eslint-disable-next-line no-useless-escape
  const emailRegEx = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w\w+)+$/
  const passwordNumberRegEx = /[0-9]/
  const passwordSpecialCharRegEx = /[!@#$%^&*()\-_.+]/

  useEffect(() => {
    const emailValid = email.length > 0 && emailRegEx.test(email)
    const password2Valid = password2.length >= 8 && password1 === password2 && passwordNumberRegEx.test(password2) && passwordSpecialCharRegEx.test(password2)

    if (email.length === 0) {
      setEmailMessage('')
    } else if (!emailValid) {
      setEmailMessage('Please enter a valid email.')
    } else {
      setEmailMessage('')
    }

    if (password1.length === 0) {
      setPassword1Message('')
    } else if (password1.length < 8) {
      setPassword1Message('Must be at least 8 characters.')
    } else if (!passwordNumberRegEx.test(password1)) {
      setPassword1Message('Needs at least 1 number.')
    } else if (!passwordSpecialCharRegEx.test(password1)) {
      setPassword1Message('Needs at least 1 special character.')
    } else {
      setPassword1Message('')
    }

    if (password2.length === 0) {
      setPassword2Message('')
    } else if (password2.length < 8) {
      setPassword2Message('Must be at least 8 characters.')
    } else if (!passwordNumberRegEx.test(password2)) {
      setPassword2Message('Needs at least 1 number.')
    } else if (!passwordSpecialCharRegEx.test(password2)) {
      setPassword2Message('Needs at least 1 special character.')
    } else if (password1 !== password2) {
      setPassword2Message('Passwords must match')
    } else {
      setPassword2Message('')
    }

    setIsFormValid(emailValid && password2Valid)
  }, [email, password1, password2])

  function validateSignUp (event) {
    event.preventDefault()
    if (isFormValid) {
      alert('Success')
    } else {
      alert('Form not valid.')
    }
  }

  return (
    <div className="signup view_content">

      <form action="" className="signup_form form" onSubmit={validateSignUp}>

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
            <p className="input_warning_message">{password1Message}</p>
          </div>

          <input
            className="input"
            type="password"
            name="password1"
            id=""
            onChange={input => setPassword1(input.target.value)}
          />
        </div>

        <div className="input_section">

          <div className="input_label_section">
            <label htmlFor="password2">Confirm Password</label>
            <p className="input_warning_message">{password2Message}</p>
          </div>

          <input
            className="input"
            type="password"
            name="password2"
            onChange={input => setPassword2(input.target.value)}
          />
        </div>

        <button type="submit" className="form_submit_btn">Create Account</button>

      </form>

      <p className="question_primary">Already have an account?</p>
      <Link to='/wings' className="link_primary">Log In</Link>
      <p>{email}</p>

    </div>
  )
}
