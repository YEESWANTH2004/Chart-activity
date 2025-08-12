import TimeChart from '@/components/TimeChart';
import TimeForm from '@/components/TimeForm'
import {useState } from 'react'

const Home = () => {

  const [data , setData] = useState<{activity:string; hours:number}[]>([]);
  const handleAdd = (activity: string, hours: number) => {

    
    setData((prev) => [...prev, { activity, hours }]);

    
  
  }
  return (
  <div className="max-w-md mx-auto p-6 mt-10 bg-gray-200 rounded shadow-xl shadow-gray-500 space-y-6 border-2 border-gray-500">
      <h1 className="text-2xl font-bold"> 🕓 Time Tracker</h1>
      <TimeForm  onAdd={handleAdd} />
      <TimeChart data={data} />
    </div>
  )
}

export default Home
