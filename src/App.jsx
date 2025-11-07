import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import LogActivity from './pages/LogActivity'
import LogMeal from './pages/LogMeal'
import Header from './components/Header'
import { useAuth } from './contexts/AuthContext'

function Protected({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" />
}

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
        <Route path="/log-activity" element={<Protected><LogActivity /></Protected>} />
        <Route path="/log-meal" element={<Protected><LogMeal /></Protected>} />
      </Routes>
    </>
  )
}
