import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div id="login">
        <h2 id="head">Login</h2>
        <form id="signup-form"></form>

          <label htmlFor="username">Username:</label>
          <input type="text" id="username" name="username" required />
          <br />
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" required />
          <br />
          <label htmlFor="password">Password:</label>
          <input type="password" id="password" name="password" required />
          <br />
          <label htmlFor="confirm password">Confirm Password:</label>
          <input type="password" id="confirm password" name="confirm password" required />
          <br />
          import { useNavigate } from "react-router-dom";

          function Home() {
            const navigate = useNavigate();

            return (
              <button onClick={() => navigate("/dashboard")}>
                Go to Dashboard
              </button>
            );
          }
        </form>


      </div>
    </>
  )
}

export default App
