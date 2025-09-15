import React from 'react'
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from '../src/User/Pages/Home'
import Recycle from '../src/User/Pages/Recycle'
import Contact from '../src/User/Pages/Contact'
import Schedule from '../src/User/Pages/Schedule'
import ViewRequests from '../src/User/Pages/ViewRequests'
import Store from '../src/User/Pages/Store'
import AdminHome from './Admin/Pages/AdminHome'
import AdminAgents from './Admin/Pages/AdminAgents'
import AdminApprovals from './Admin/Pages/AdminApprovals'
import AdminRequests from './Admin/Pages/AdminRequests'
import Pagenotfound from './Components/Pagenotfound'
import { useEffect, useState } from 'react'
import Preloader from './Components/Preloader'
import Pickups from './CollectionAgent/Pages/Pickups'
import AgentHome from './CollectionAgent/Pages/AgentHome'
import Dashboard from './CollectionAgent/Pages/Dashboard'
import Auth from './Pages/Auth'
import PaymentSuccess from './User/Pages/PaymentSuccess'
import PaymentFailure from './User/Pages/PaymentFailure'
import Settings from './User/Pages/Settings'
import { ThemeProvider } from "./Components/ThemeContext";
import AdminSettings from './Admin/Pages/AdminSettings'
import AgentSettings from './CollectionAgent/Pages/AgentSettings'
import AgentHistory from './CollectionAgent/Pages/AgentHistory'
import Notifications from './User/Pages/Notifications'
import AgentNotification from './CollectionAgent/Pages/AgentNotification'
import Feedback from './User/Pages/Feedback'


function App() {
  const [isLoading, setisLoading] = useState(false)

  useEffect(() => {
    setTimeout(() => {
      setisLoading(true)
    }, 6000)
  }, [])


  return (
    <ThemeProvider>
      <div className="App">
        <>

          <Routes>
            <Route path='/' element={isLoading ? <Home /> : <Preloader />} />
            <Route path='/recycle' element={<Recycle />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/schedule' element={<Schedule />} />
            <Route path='/request' element={<ViewRequests />} />
            <Route path='/auth' element={<Auth />} />
            <Route path='/store' element={<Store />} />
            <Route path='/settings' element={<Settings />} />
            <Route path='/payment-success' element={<PaymentSuccess />} />
            <Route path='/payment-failure' element={<PaymentFailure />} />
            <Route path='/notifications' element={<Notifications />} />
            <Route path='/feedback' element={<Feedback />} />

            <Route path='/admin-home' element={<AdminHome />} />
            <Route path='/admin-agents' element={<AdminAgents />} />
            <Route path='/admin-approval' element={<AdminApprovals />} />
            <Route path='/admin-requests' element={<AdminRequests />} />
            <Route path='/admin-settings' element={<AdminSettings />} />

            <Route path='/agent-home' element={<AgentHome />} />
            <Route path='/agent-dashboard' element={<Dashboard />} />
            <Route path='/agent-pickup' element={<Pickups />} />
            <Route path='/agent-settings' element={<AgentSettings />} />
            <Route path='/agent-history' element={<AgentHistory />} />
            <Route path='/agent-notification' element={<AgentNotification />} />
            <Route path='/*' element={<Pagenotfound />} />
          </Routes>
        </>
      </div>
    </ThemeProvider>
  )
}

export default App
