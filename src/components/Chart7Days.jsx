import React from 'react'
import { Line } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from 'chart.js'
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend)

export default function Chart7Days({ dataPoints }) {
  const labels = dataPoints.map(d => d.label)
  const data = { labels, datasets:[{ label:'Calories', data: dataPoints.map(d=>d.value), fill:true, tension:0.3 }] }
  return <div style={{background:'white', padding:12, borderRadius:10}}><Line data={data} /></div>
}
