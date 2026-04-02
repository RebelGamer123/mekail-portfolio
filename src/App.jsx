import React from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'

function App() {
  return (
    <div className="App">
      <Navbar />
      <section id="home"><Home /></section>
      <section id="about"><About /></section>
      <section id="contact"><Contact /></section>
      <footer className="footer">
        <p>© 2024 Mekail Hussain | SZABIST BSSE Student</p>
      </footer>
    </div>
  )
}

export default App