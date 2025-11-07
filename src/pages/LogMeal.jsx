import React, { useState } from 'react'
import styled from 'styled-components'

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

const FormWrapper = styled.div`
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(15px);
  padding: 3rem 2.5rem;
  border-radius: 1.25rem;
  box-shadow: 0 20px 50px rgba(59, 130, 246, 0.25);
  width: 100%;
  max-width: 550px;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 25px 60px rgba(59, 130, 246, 0.3);
  }

  @media (max-width: 768px) {
    padding: 2rem 1.5rem;
  }
`

const Title = styled.h1`
  font-size: 2.2rem;
  font-weight: 700;
  color: #1e3a8a;
  margin-bottom: 0.5rem;
  text-align: center;
`

const Subtitle = styled.p`
  color: #4b5563;
  margin-bottom: 2rem;
  font-size: 1rem;
  text-align: center;
`

const InfoBox = styled.div`
  padding: 1rem 1.25rem;
  background: #e0f2fe;
  border-left: 4px solid #3b82f6;
  color: #1e3a8a;
  border-radius: 0.5rem;
  margin-bottom: 1.5rem;
  line-height: 1.5;
  font-size: 0.95rem;
`

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`

const Label = styled.label`
  font-weight: 600;
  color: #111827;
  font-size: 0.95rem;
`

const Input = styled.input`
  padding: 0.85rem 1rem;
  border: 2px solid #d1d5db;
  border-radius: 0.75rem;
  background: #f9fafb;
  font-size: 1rem;
  color: #111;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    background: #ffffff;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
  }

  &::placeholder {
    color: #9ca3af;
  }
`

const MealTypeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 1rem;
`

const MealTypeButton = styled.button`
  padding: 1rem;
  border: 2px solid ${({ selected }) => (selected ? '#3b82f6' : '#e5e7eb')};
  border-radius: 0.75rem;
  background: ${({ selected }) => (selected ? '#dbeafe' : '#fff')};
  color: #111;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
  box-shadow: ${({ selected }) => (selected ? '0 4px 12px rgba(59,130,246,0.2)' : 'none')};

  &:hover {
    border-color: #3b82f6;
    background: #f0f7ff;
  }
`

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 0.75rem;

  @media (max-width: 600px) {
    flex-direction: column;
  }
`

const SubmitBtn = styled.button`
  flex: 1;
  padding: 0.85rem 1.5rem;
  border: none;
  border-radius: 0.75rem;
  background: linear-gradient(135deg, #3b82f6, #2563eb);
  color: white;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 18px rgba(37, 99, 235, 0.4);
  }
`

const ResetBtn = styled.button`
  flex: 1;
  padding: 0.85rem 1.5rem;
  border: 2px solid #d1d5db;
  border-radius: 0.75rem;
  background: white;
  color: #1e3a8a;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: #eef4ff;
    border-color: #3b82f6;
  }
`

const SuccessMessage = styled.div`
  padding: 1rem;
  background-color: #d1fae5;
  color: #065f46;
  border: 1px solid #a7f3d0;
  border-radius: 0.5rem;
  margin-bottom: 1rem;
  font-weight: 500;
  text-align: center;
`

export default function LogMeal() {
  const [mealType, setMealType] = useState('breakfast')
  const [meal, setMeal] = useState('')
  const [cal, setCal] = useState('')
  const [success, setSuccess] = useState(false)

  const mealTypes = [
    { value: 'breakfast', label: 'Breakfast', icon: '🌅' },
    { value: 'lunch', label: 'Lunch', icon: '🍽️' },
    { value: 'dinner', label: 'Dinner', icon: '🍴' },
    { value: 'snack', label: 'Snack', icon: '🍎' },
  ]

  const submit = (e) => {
    e.preventDefault()
    if (!meal.trim() || !cal) {
      alert('Please fill in all fields')
      return
    }
    setSuccess(true)
    setMeal('')
    setCal('')
    setTimeout(() => setSuccess(false), 3000)
  }

  const reset = () => {
    setMealType('breakfast')
    setMeal('')
    setCal('')
    setSuccess(false)
  }

  return (
    <Page>
      <FormWrapper>
        <Title>🍽️ Log Meal</Title>
        <Subtitle>Track your daily nutrition and calorie intake</Subtitle>

        <InfoBox>
          💡 Keeping track of your meals helps maintain a balanced diet and achieve your goals.
        </InfoBox>

        {success && <SuccessMessage>✓ Meal logged successfully!</SuccessMessage>}

        <Form onSubmit={submit}>
          <FormGroup>
            <Label>Meal Type</Label>
            <MealTypeGrid>
              {mealTypes.map((type) => (
                <MealTypeButton
                  key={type.value}
                  type="button"
                  selected={mealType === type.value}
                  onClick={() => setMealType(type.value)}
                >
                  {type.icon} {type.label}
                </MealTypeButton>
              ))}
            </MealTypeGrid>
          </FormGroup>

          <FormGroup>
            <Label htmlFor="meal">Meal Name</Label>
            <Input
              id="meal"
              type="text"
              placeholder="e.g., Grilled Chicken with Rice"
              value={meal}
              onChange={(e) => setMeal(e.target.value)}
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="calories">Calories (kcal)</Label>
            <Input
              id="calories"
              type="number"
              placeholder="e.g., 450"
              value={cal}
              onChange={(e) => setCal(e.target.value)}
            />
          </FormGroup>

          <ButtonGroup>
            <SubmitBtn type="submit">Save Meal</SubmitBtn>
            <ResetBtn type="button" onClick={reset}>Clear</ResetBtn>
          </ButtonGroup>
        </Form>
      </FormWrapper>
    </Page>
  )
}
