import React, { useState } from 'react'
import styled from 'styled-components'

// ✨ الصفحة الكاملة بخلفية متدرجة ناعمة
const Page = styled.div`
  width: 100vw;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #e0f0ff 0%, #f6f9ff 100%);
  padding: 2rem;
  box-sizing: border-box;
  overflow-x: hidden;
`

// ✨ البطاقة الرئيسية
const FormWrapper = styled.div`
  width: 100%;
  max-width: 800px;
  background: #ffffffcc;
  backdrop-filter: blur(10px);
  padding: 2.5rem;
  border-radius: 1rem;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
  animation: fadeIn 0.6s ease;

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(15px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @media (max-width: 768px) {
    padding: 1.5rem;
  }
`

const Title = styled.h1`
  font-size: 2rem;
  color: #222;
  margin-bottom: 0.25rem;
  font-weight: 700;
`

const Subtitle = styled.p`
  color: #555;
  margin-bottom: 2rem;
  font-size: 0.95rem;
`

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`

const Label = styled.label`
  font-weight: 600;
  color: #333;
  font-size: 0.95rem;
`

const InputRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

const Input = styled.input`
  padding: 0.85rem 1rem;
  border: 2px solid #ddd;
  border-radius: 0.5rem;
  font-size: 1rem;
  transition: all 0.3s;
  background: #fff;

  &:focus {
    outline: none;
    border-color: #007bff;
    box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
  }

  &::placeholder {
    color: #888;
  }
`

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`

const SubmitBtn = styled.button`
  flex: 1;
  padding: 0.9rem 1.5rem;
  border: none;
  border-radius: 0.5rem;
  background: linear-gradient(135deg, #007bff, #0056b3);
  color: white;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 123, 255, 0.3);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 18px rgba(0, 123, 255, 0.4);
  }

  &:active {
    transform: translateY(0);
  }
`

const ResetBtn = styled.button`
  flex: 1;
  padding: 0.9rem 1.5rem;
  border: 2px solid #ccc;
  border-radius: 0.5rem;
  background: transparent;
  color: #333;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: #007bff;
    color: #007bff;
    background: rgba(0, 123, 255, 0.05);
  }
`

const SuccessMessage = styled.div`
  padding: 1rem;
  background-color: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
  border-radius: 0.5rem;
  margin-bottom: 1rem;
  font-weight: 500;
`

const ActivityTypeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`

const ActivityButton = styled.button`
  padding: 1rem;
  border: 2px solid ${p => p.selected ? '#007bff' : '#ddd'};
  border-radius: 0.5rem;
  background: ${p => p.selected ? 'rgba(0, 123, 255, 0.1)' : '#fff'};
  color: #222;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.9rem;

  &:hover {
    border-color: #007bff;
    background: rgba(0, 123, 255, 0.05);
  }
`

const ActivityIcon = styled.div`
  font-size: 1.4rem;
`

export default function LogActivity() {
  const [type, setType] = useState('running')
  const [distance, setDistance] = useState('')
  const [cal, setCal] = useState('')
  const [success, setSuccess] = useState(false)

  const activityTypes = [
    { value: 'running', label: 'Running', icon: '🏃' },
    { value: 'walking', label: 'Walking', icon: '🚶' },
    { value: 'cycling', label: 'Cycling', icon: '🚴' },
    { value: 'swimming', label: 'Swimming', icon: '🏊' },
    { value: 'gym', label: 'Gym', icon: '🏋️' },
    { value: 'yoga', label: 'Yoga', icon: '🧘' },
  ]

  const submit = (e) => {
    e.preventDefault()
    if (!distance || !cal) {
      alert('Please fill in all fields')
      return
    }
    setSuccess(true)
    setDistance('')
    setCal('')
    setTimeout(() => setSuccess(false), 3000)
  }

  const reset = () => {
    setType('running')
    setDistance('')
    setCal('')
    setSuccess(false)
  }

  return (
    <Page>
      <FormWrapper>
        <Title>🏃 Log Activity</Title>
        <Subtitle>Record your exercise and track your progress</Subtitle>

        {success && (
          <SuccessMessage>
            ✓ Activity logged successfully! Keep up the great work!
          </SuccessMessage>
        )}

        <Form onSubmit={submit}>
          <FormGroup>
            <Label>Activity Type</Label>
            <ActivityTypeGrid>
              {activityTypes.map(activity => (
                <ActivityButton
                  key={activity.value}
                  type="button"
                  selected={type === activity.value}
                  onClick={() => setType(activity.value)}
                >
                  <ActivityIcon>{activity.icon}</ActivityIcon>
                  {activity.label}
                </ActivityButton>
              ))}
            </ActivityTypeGrid>
          </FormGroup>

          <InputRow>
            <FormGroup>
              <Label htmlFor="distance">Distance (km)</Label>
              <Input
                id="distance"
                type="number"
                step="0.1"
                min="0"
                placeholder="e.g., 5.5"
                value={distance}
                onChange={e => setDistance(e.target.value)}
                required
              />
            </FormGroup>

            <FormGroup>
              <Label htmlFor="calories">Calories Burned (kcal)</Label>
              <Input
                id="calories"
                type="number"
                step="1"
                min="0"
                placeholder="e.g., 300"
                value={cal}
                onChange={e => setCal(e.target.value)}
                required
              />
            </FormGroup>
          </InputRow>

          <ButtonGroup>
            <SubmitBtn type="submit">Save Activity</SubmitBtn>
            <ResetBtn type="button" onClick={reset}>Clear</ResetBtn>
          </ButtonGroup>
        </Form>
      </FormWrapper>
    </Page>
  )
}
