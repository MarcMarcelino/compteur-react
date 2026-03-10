import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0);
  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

const handleReset = () => {
  setCount(0);
};
  return (
    <div className= "flex flex-col items-center justify-center h-screen bg-gray-100" > 
      <h1 className="text-2xl font-bold mb-8">Mon Compteur</h1>
      <p className="text-4xl font-bold mb-10">{count}</p>
      <div className="flex gap-4">
        <button
          onClick={handleIncrement}
          className="bg-green-500 text-white text-2xl px-6 py-3 rounded-xl"
        >
          +
        </button>
        <button
          onClick={handleDecrement}
          className="bg-red-500 text-white text-2xl px-6 py-3 rounded-xl"
        >
          -
        </button>
        <button
          onClick={handleReset}
          className="bg-gray-500 text-white text-2xl px-6 py-3 rounded-xl"
        >
          Reset
        </button> 
      </div>
    </div>
  
  );
}

export default App
