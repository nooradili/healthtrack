// src/components/ActivityCard.jsx
import React from 'react'
import styled from 'styled-components'

const Card = styled.div`
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
  text-align: center;
  transition: all 0.2s ease-in-out;

  &:hover {
    transform: translateY(-4px);
  }
`

const Title = styled.h3`
  margin: 0;
  font-size: 1.1rem;
  color: #333;
`

const Value = styled.p`
  font-size: 1.4rem;
  color: #007bff;
  margin: 8px 0 0;
`

function ActivityCard({ title, value }) {
  return (
    <Card>
      <Title>{title}</Title>
      <Value>{value}</Value>
    </Card>
  )
}

export default ActivityCard
