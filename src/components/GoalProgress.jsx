import React from 'react'
import styled from 'styled-components'

const Wrap = styled.div`background:white;padding:12px;border-radius:10px;`
const Bar = styled.div`
  width:100%; height:10px; background:#eef2f7; border-radius:8px; overflow:hidden; margin-top:8px;
`
const Fill = styled.div`
  height:100%; background: linear-gradient(90deg,#10b981,#06b6d4);
  width: ${p => p.pct}%;
`
export default function GoalProgress({ achieved, goal }) {
  const pct = Math.min(100, Math.round((achieved/goal)*100))
  return (
    <Wrap>
      <div style={{fontWeight:700}}>Weekly Distance</div>
      <div style={{fontSize:12, color:'#555'}}>{achieved} / {goal} km</div>
      <Bar><Fill pct={pct} /></Bar>
    </Wrap>
  )
}
