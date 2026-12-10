
import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import { Petalfall } from "petalfall/react";

import Login from './pages/login'
import Projects from './pages/project'
import Tasks from './pages/tasks'
import Team from './pages/team'
import Settings from './pages/settings'
import Dashboard from './pages/dashboard'
import Clients from './pages/clients'
import Calender from './pages/calender'
import Register from './pages/register'

import './App.css'

import Admin from './pages/admin/adminlayout'
import UserDetails from './pages/admin/userdetails'
import AdminDashboard from './pages/admin/dashboard'
import AdminSettings from './pages/admin/settings'

function App() {
  const [count, setCount] = useState(0)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handlesubmit = (event) => {
    event.preventDefault();
    console.log(email, password)
  }

  function print() {
    console.log("Printing statements")
    console.log(email, password)
  }

  return (
    <>
      <BrowserRouter>

        {/* Sakura Flower Animation - All Pages */}

        <Petalfall
          preset="sakura"
          count={100}
          speed={2}
          layer="behind"
        />

        {/* All Routes */}

        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/project" element={<Projects />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/team" element={<Team />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/Clients" element={<Clients />} />
          <Route path="/calender" element={<Calender />} />
          <Route path="/register" element={<Register />} />

          <Route path="/adminlayout" element={<Admin />}>
            <Route path="admindashboard" element={<AdminDashboard />} />
            <Route path="adminsettings" element={<AdminSettings />} />
            <Route path="userdetails" element={<UserDetails />} />
          </Route>
        </Routes>

      </BrowserRouter>
    </>
  )
}

export default App
