import { useState } from 'react'
import './App.css'
import fat from './assets/Peter_Griffin.png'
import fit from './assets/fit.webp'
import underweight from './assets/underweight.jpg'


function App() {
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [bmi, setBmi] = useState('')

  function calculateBMI() {
    const heightInMeters = height / 100
    const weightInKg = weight
    const bmi = weightInKg / (heightInMeters * heightInMeters)
     setBmi(bmi.toFixed(2))
  }

  return (
    <div className="flex flex-center items-center justify-center text-center h-screen ">
     
     <div className="flex flex-col justify-center items-center gap-6 border p-10">
      <h1 className="text-4xl font-bold">BMI Calculator</h1>
      <span className="text-2xl font-semibold mt-10">Height: <input type="number" className="border p-1" placeholder='ENTER HEIGHT IN cm' onChange={(e) => setHeight(e.target.value)}/></span>
        <span className="text-2xl font-semibold">Weight: <input type="number" className="border p-1" placeholder='ENTER WEIGHT IN kg' onChange={(e) => setWeight(e.target.value)}/></span>
        <input type='submit' className='border p-2 bg-blue-100 rounded-lg w-30 mt-10' value='Calculate BMI' onClick={(e) => {
          e.preventDefault()
          calculateBMI()
        }}/>
    <h2 className="text-2xl font-semibold mt-10">Your BMI: {bmi}</h2>

  {bmi && (
  bmi < 18.5 ? (
    <h2 className="text-2xl font-semibold text-blue-500">
      You are underweight
      <img src={underweight} alt="Underweight" className="w-32 h-52 mt-5 mx-auto" />
    </h2>
  ) : bmi > 25 ? (
    <h2 className="text-2xl font-semibold text-red-500">
      You are overweight
      <img src={fat} alt="Peter Griffin" className="w-32 h-52 mt-5 mx-auto" />
    </h2>
  ) : (
    <h2 className="text-2xl font-semibold text-green-500">
      You are healthy
      <img src={fit} alt="Fit" className="w-32 h-52 mt-5 mx-auto" />
    </h2>
  )
)}
     </div>

    </div>
   
  )
}

export default App
