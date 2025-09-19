import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './pole.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div> 
        <form>
            <div className="lab">Событие</div>
            <div  className="cnt">Тренировка</div>

            <div  className="lab">Дата события</div>
            <div  className="cnt">19-09-2025</div>

            <div  className="lab">Время начала</div>
            <div  className="cnt">20:00</div>

            <div  className="lab">Время окончания</div>
            <div  className="cnt">21:00</div>

            <div  className="lab">Свободных мест</div>
            <div  className="cnt">10</div>

            <div className="btncontainer">
                <button className="btn">Записаться</button>
            </div>
            
        </form>
        
      </div>
    </>
  )
}

export default App
