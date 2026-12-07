import { useState } from 'react'
import logo from './assets/images/logo.svg'
import menuIcon from './assets/images/icon-hamburger-menu.svg'
import { Routes, Route, Link, useNavigate } from 'react-router'
import './App.css';
import HomePage from './pages/home'
import AboutPage from './pages/about'
import RecipesPage from './pages/recipes'
import Footer from './components/footer'
import NavBar from './components/navbar';

function App() {
  return (
    <div className="h-dvh flex flex-col bg-neutral-100">
      <header className="container">
        <NavBar />
      </header>
      <main className="min-h-0 flex-1 overflow-y-auto">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/recipes" element={<RecipesPage />} />
        </Routes>
      </main>
      <footer>
        <Footer></Footer>
      </footer>
    </div>
  )
}

export default App;