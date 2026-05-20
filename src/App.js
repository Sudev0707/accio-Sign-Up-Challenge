import React, { useState } from 'react';
import './App.css';

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [isValid, setIsValid] = useState(false);

  const validateEmail = (value) => {
    const isValidEmail = value.length > 3 && value.includes('@') && value.includes('.');
    if (!isValidEmail) {
      setEmailError('Make sure email is more than 3 characters and has @ and a .');
      return false;
    } else {
      setEmailError('');
      return true;
    }
  };

  const validatePassword = (value) => {
    const isValidPassword = value.length > 8;
    if (!isValidPassword) {
      setPasswordError('Make sure password is more than 8 characters.');
      return false;
    } else {
      setPasswordError('');
      return true;
    }
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    const isEmailValid = validateEmail(value);
    const isPasswordValid = password.length > 8;
    setIsValid(isEmailValid && isPasswordValid);
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    const isPasswordValid = validatePassword(value);
    const isEmailValid = email.length > 3 && email.includes('@') && email.includes('.');
    setIsValid(isEmailValid && isPasswordValid);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const isEmailValid = email.length > 3 && email.includes('@') && email.includes('.');
    const isPasswordValid = password.length > 8;
    
    if (!isEmailValid || !isPasswordValid) {
      return;
    }
    
    const userConfirmed = window.confirm('Do you want to submit the form?');
    
    if (userConfirmed) {
      alert('Successful signup!');
    } else {
      setEmail('');
      setPassword('');
      setEmailError('');
      setPasswordError('');
      setIsValid(false);
    }
  };

  return (
    <div className="App">
      <div className="form-container">
  
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Example@email.com"
              value={email}
              onChange={handleEmailChange}
              className={emailError ? 'error-input' : ''}
            />
            {emailError && <p className="error-message">{emailError}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Your Password"
              value={password}
              onChange={handlePasswordChange}
              className={passwordError ? 'error-input' : ''}
            />
            {passwordError && <p className="error-message">{passwordError}</p>}
          </div>

          {isValid && (
            <p className="success-message">All good to go</p>
          )}

          <button type="submit" className="submit-btn">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;