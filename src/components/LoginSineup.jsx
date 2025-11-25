import React, { useState } from 'react'
import './LoginSineup.css'
import emailImage from '../Asssts/email.png';
import passwordImage from '../Asssts/password.png';
import personImage from '../Asssts/person.png';

const LoginSineup = () => {

  const [action, setAction] = useState('Sign Up');

  const signUp = () => {
    setAction('Sign Up');
  }
  const login = () => {
    setAction('Login');
  }
  return (
    <div className='container'>
      <div className="header">
        <h3 className="heading">{action}</h3>
        <p className="underline"></p>
      </div>
      <div className="inputs">
        {action === 'Login' ? <></> : <div className="input">
          <img src={emailImage} alt="" />
          <input type="text" placeholder='Name' />
        </div>}

        <div className="input">
          <img src={passwordImage} alt="" />
          <input type="text" placeholder='email' />
        </div>
        <div className="input">
          <img src={personImage} alt="" />
          <input type="text" placeholder='person' />
        </div>
        {action === 'Login'?<><h3 className="forgotPass">Forgot password <span>Click me</span></h3></>:<></>}
      </div>
      
      <div className="submit-btns">
        <button className={action === 'Login'?'submit gray':'submit'} onClick={signUp}>Sign Up</button>
        <button className={action === 'Sign Up'?'submit gray':'submit'} onClick={login}>Login</button>
      </div>

    </div>
  )
}

export default LoginSineup
