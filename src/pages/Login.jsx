import React, { useState } from 'react'
import styled from 'styled-components'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const Page = styled.div`
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #dbeafe 0%, #eef2ff 50%, #ffffff 100%);
  padding: 1rem;
  overflow: hidden;
`

const Card = styled.div`
  width: 100%;
  max-width: 420px;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  padding: 2.5rem 2rem;
  border-radius: 1rem;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.4);
  animation: fadeIn 0.6s ease;

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @media (max-width: 768px) {
    padding: 2rem 1.5rem;
    border-radius: 0.75rem;
  }
`

const Title = styled.h1`
  font-size: 2rem;
  color: #1a1a1a;
  margin-bottom: 0.25rem;
  text-align: center;
  font-weight: 700;
`

const Subtitle = styled.p`
  color: #555;
  text-align: center;
  margin-bottom: 2rem;
  font-size: 0.95rem;
`

const DemoHint = styled.div`
  padding: 0.75rem 1rem;
  background-color: #e6f4ff;
  color: #084298;
  border: 1px solid #b6daff;
  border-radius: 0.5rem;
  font-size: 0.85rem;
  margin-bottom: 1rem;
  line-height: 1.5;
`

const ErrorMessage = styled.div`
  padding: 0.75rem 1rem;
  background-color: #fde2e1;
  color: #8a1f17;
  border: 1px solid #f5c6cb;
  border-radius: 0.5rem;
  font-size: 0.9rem;
  margin-bottom: 1rem;
`

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
`

const Label = styled.label`
  font-weight: 600;
  color: #333;
  font-size: 0.9rem;
`

const Input = styled.input`
  width: 100%;
  padding: 0.8rem 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 0.5rem;
  font-size: 1rem;
  background: white;
  color: #222;
  transition: all 0.3s;

  &:focus {
    border-color: #007bff;
    box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
    outline: none;
  }

  &::placeholder {
    color: #888;
  }
`

const SubmitBtn = styled.button`
  width: 100%;
  padding: 0.9rem 1.25rem;
  border: none;
  border-radius: 0.5rem;
  background: linear-gradient(135deg, #007bff, #0056b3);
  color: white;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 123, 255, 0.3);

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(0, 123, 255, 0.4);
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`

const LinkSection = styled.div`
  text-align: center;
  margin-top: 1.5rem;
  color: #555;
  font-size: 0.9rem;

  a {
    color: #007bff;
    font-weight: 600;
    text-decoration: none;
    transition: color 0.3s;

    &:hover {
      color: #0056b3;
      text-decoration: underline;
    }
  }
`

export default function Login() {
  const [email, setEmail] = useState('noor@example.com')
  const [password, setPassword] = useState('password')
  const [error, setError] = useState('')
  const { login, loading } = useAuth()
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await login(email, password)
      nav('/dashboard')
    } catch (err) {
      setError('Login failed. Please check your credentials and try again.')
    }
  }

  return (
    <Page>
      <Card>
        <Title>💚 HealthTrack</Title>
        <Subtitle>Welcome back! Log in to continue your journey</Subtitle>

        <DemoHint>
          Demo credentials are pre-filled. Just click <strong>Login</strong> to continue.
        </DemoHint>

        {error && <ErrorMessage>{error}</ErrorMessage>}

        <Form onSubmit={submit}>
          <div>
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <SubmitBtn type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </SubmitBtn>
        </Form>

        <LinkSection>
          Don’t have an account? <Link to="/register">Register here</Link>
        </LinkSection>
      </Card>
    </Page>
  )
}
