import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { ShowingTimes } from './ShowingTimes'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <header className="App-header">
      <nav className="App-nav">
        <ul>Home</ul>
        <ul>About Us</ul>
        <ul>FAQ</ul>
      </nav>
      <h1>Welcome to React Vite Lab</h1>
    </header>
    <ShowingTimes />
      {/* <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p> */}
      <footer>Copyright Reserved to AlixPartners {new Date().getFullYear().toString()}</footer>
    </>
  )
}

export default App
