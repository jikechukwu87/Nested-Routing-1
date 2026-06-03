import Analytics from './pages/Analytics'
import Dashboard from './pages/Dashboard'
import Home from './pages/Home'
import Profile from './pages/Profile'
import Settings from './pages/Settings'
import { Routes, Route } from 'react-router-dom'
import './App.css'

function App() {
 
  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />

        <Route path='/dashboard' element={<Dashboard />} >
          
        <Route path='analytics' element={<Analytics />} />
        <Route path='profile' element={<Profile />} />
          <Route path='settings' element={<Settings />} />
          </Route>
    </Routes>
      
    </>
  )
}

export default App
