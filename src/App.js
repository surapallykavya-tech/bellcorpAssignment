import { BrowserRouter, Route, Routes } from 'react-router-dom'

import LoginForm from './components/LoginForm'
import Home from './components/Home'
import Register from './components/Register'
import Dashboard from './components/Dashboard'
import DashboardWrapper from './components/DashboardWrapper'
import ProtectedRoute from './components/ProtectedRoute'

import './App.css'

const App = () => (
  <BrowserRouter>
    <Routes>

      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<LoginForm />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route path="/dashboard/:id" element={<DashboardWrapper />} />


    </Routes>
  </BrowserRouter>
)

export default App
