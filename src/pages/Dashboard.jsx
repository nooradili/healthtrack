import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { fetchActivityLog, fetchMealLog, fetchGoals } from '../api/mockServer'
import ActivityCard from '../components/ActivityCard'
import GoalProgress from '../components/GoalProgress'
import Chart7Days from '../components/Chart7Days'

// ========================= Styled Components =========================
const Page = styled.div`
  width: 100vw;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #e0f0ff 0%, #f6f9ff 100%);
  padding: 2rem;
  box-sizing: border-box;
`

const DashboardWrapper = styled.div`
  width: 100%;
  max-width: 1000px;
  background: #ffffffcc;
  backdrop-filter: blur(10px);
  padding: 2.5rem;
  border-radius: 1rem;
  box-shadow: 0 8px 24px rgba(0,0,0,0.1);
  border: 1px solid rgba(255,255,255,0.3);
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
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
  font-weight: 700;
  color: #222;
  text-align: center;
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1.5rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

const Section = styled.section`
  background: #ffffffdd;
  backdrop-filter: blur(5px);
  padding: 1.8rem;
  border-radius: 1rem;
  box-shadow: 0 6px 20px rgba(0,0,0,0.08);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 28px rgba(0,0,0,0.12);
  }
`

const SectionTitle = styled.h2`
  font-size: 1.4rem;
  font-weight: 600;
  color: #222;
  margin-bottom: 1rem;
`

const ActivityGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1rem;
`

const Sidebar = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`

const MealsCard = styled.div`
  background: #ffffffdd;
  backdrop-filter: blur(5px);
  padding: 1.5rem;
  border-radius: 1rem;
  box-shadow: 0 6px 20px rgba(0,0,0,0.08);
`

const MealsTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: #222;
`

const MealItem = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 0.8rem 0;
  border-top: 1px solid #eee;

  &:first-child {
    border-top: none;
  }
`

const MealName = styled.div`
  font-weight: 500;
  color: #333;
`

const MealCalories = styled.div`
  color: #555;
  font-size: 0.9rem;
`

// ========================= Dashboard Component =========================
export default function Dashboard() {
  const [activities, setActivities] = useState([])
  const [mealLog, setMealLog] = useState([])
  const [goals, setGoals] = useState({ achievedKm: 0, weeklyDistanceKm: 10 })
  const [chartData, setChartData] = useState([])

  useEffect(() => {
    async function load() {
      const a = await fetchActivityLog()
      setActivities(a.data)
      const m = await fetchMealLog()
      setMealLog(m.data)
      const g = await fetchGoals()
      setGoals(g.data)
      const last7 = [6, 5, 4, 3, 2, 1, 0].map((d,i) => ({
        label: `Day ${i+1}`,
        value: Math.floor(Math.random()*400)+100
      }))
      setChartData(last7)
    }
    load()
  }, [])

  return (
    <Page>
      <DashboardWrapper>
        <Title>📊 Dashboard</Title>
        <Grid>
          <div>
            <Section>
              <SectionTitle>📈 Weekly Summary</SectionTitle>
              <Chart7Days dataPoints={chartData} />
            </Section>

            <Section>
              <SectionTitle>🏃 Recent Activities</SectionTitle>
              <ActivityGrid>
                {activities.length > 0 ? (
                  activities.map(a => <ActivityCard key={a.id} item={a} />)
                ) : (
                  <div style={{ textAlign: 'center', color:'#555', padding:'1rem' }}>
                    No activities logged yet.
                  </div>
                )}
              </ActivityGrid>
            </Section>
          </div>

          <Sidebar>
            <GoalProgress achieved={goals.achievedKm} goal={goals.weeklyDistanceKm} />
            <MealsCard>
              <MealsTitle>🍽️ Meals Today</MealsTitle>
              {mealLog.length > 0 ? (
                mealLog.map(m => (
                  <MealItem key={m.id}>
                    <MealName>{m.meal}</MealName>
                    <MealCalories>{m.calories} kcal</MealCalories>
                  </MealItem>
                ))
              ) : (
                <div style={{ color:'#555', fontSize:'0.9rem' }}>No meals logged yet.</div>
              )}
            </MealsCard>
          </Sidebar>
        </Grid>
      </DashboardWrapper>
    </Page>
  )
}
