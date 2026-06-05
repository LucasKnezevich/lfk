import React from 'react'
import {
  BrowserRouter as Router,
  Routes,
  Route
} from 'react-router-dom'

// ROUTES
import Footer from './components/header_footer/Footer'
import Header from './components/header_footer/Header'
import Home from './views/Home'
import Wings from './views/Wings'
import SignUp from './components/auth/SignUp'
import Projects from './views/Projects'

function App () {
  return (
    <Router>
      <div className="layout-container">
        <div className="header-content-wrapper">
          <Header />
          <Routes>
            <Route path='/' element={ <Home /> }/>
            <Route path='/wings' element={ <Wings /> }/>
            <Route path='/wings/signup' element={ <SignUp /> } />
            <Route path='/projects' element={ <Projects /> } />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  )
}

export default App
