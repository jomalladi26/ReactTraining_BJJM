import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Home } from './Home'
import { FilmDetails } from './FilmDetails'
import { PickSeats } from './PickSeats'

import { Checkout } from './Checkout'
import { Tickets } from './Tickets'
import { NotFound } from './NotFound'
import { Cart } from './Cart'
import { Login } from './Login'
import { Route, Routes, useParams } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)
  return (
    <>
    <header className="App-header">
      <nav className="App-nav">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/films/:filmId" element={<FilmDetails />} />
          <Route path="/pick-seats/:showingId" element={<PickSeats />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/tickets" element={<Tickets />} />
{/*           <Route path = "/cart" element = {
            auth ? <Cart/> : <Login />
          } /> */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </nav>
    </header>
     {/*<ShowingTimes id={showingId} />*/}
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
function useSelector(arg0: (S: any) => any) {
  throw new Error('Function not implemented.')
}

