import React, { useState } from 'react'
import { Input } from './ui/input'
import { Button } from './ui/button'


interface Props {
  onAdd: (activity: string, hours: number) => void;
}

const TimeForm = ({onAdd}:Props) => {

  const [activity , setActivity] = useState("");
  const [hours, setHours] = useState("");

  const handleSubmit = () => {

    if(!activity.trim || !hours) {
      alert("Please fill in both fields.");
    }

    onAdd(activity, Number(hours));

    setActivity("");
    setHours("");
  }

  return (
    <div className='space-y-4'>

    

      <Input
      placeholder='Activity (Eg: Coding, Reading)'
      value={activity}
      onChange={(e) => setActivity(e.target.value)}
      className='w-full border-2 border-gray-500 rounded p-2'
      />

      <Input
      type='number'
      placeholder='Hours?'
      value={hours}
      onChange={(e) => setHours(e.target.value)}
      className='w-full border-2 border-gray-500 rounded p-2'
      />

      <Button className='w-full'
      onClick={handleSubmit}
      >Add Activity</Button>

    </div>
  )
}

export default TimeForm
