import React from 'react'
import styled from 'styled-components'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const HeaderBar = styled.header`
  position: sticky;
  top: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 32px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  border-bottom: 1px solid rgba(226, 232, 240, 0.6);
`

const Brand = styled(Link)`
  font-weight: 800;
  font-size: 1.35rem;
  color: #0f172a;
  text-decoration: none;
  letter-spacing: -0.5px;
  transition: color 0.2s ease;

  &:hover {
    color: #0ea5a4;
  }
`

const Nav = styled.nav`
  display: flex;
  gap: 1.2rem;
  align-items: center;

  a {
    color: #334155;
    text-decoration: none;
    font-weight: 500;
    font-size: 0.98rem;
    transition: color 0.25s;

    &:hover {
      color: #0ea5a4;
    }
  }

  @media (max-width: 640px) {
    gap: 0.8rem;

    a {
      font-size: 0.9rem;
    }
  }
`

const Button = styled.button`
  padding: 8px 16px;
  border-radius: 8px;
  border: none;
  background: linear-gradient(135deg, #0ea5a4, #14b8a6);
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 3px 8px rgba(14, 165, 164, 0.25);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 14px rgba(14, 165, 164, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`

export default function Header() {
  const { user, logout } = useAuth()
  const nav = useNavigate()

  return (
    <HeaderBar>
      <Brand to="/">💚 HealthTrack</Brand>
      <Nav>
        {user ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/log-activity">Log Activity</Link>
            <Link to="/log-meal">Log Meal</Link>
            <Button
              onClick={() => {
                logout()
                nav('/login')
              }}
            >
              Logout
            </Button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </Nav>
    </HeaderBar>
  )
}
