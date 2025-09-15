import { useState } from "react"
import { Link } from "react-router"
import './multiplicar.scss'

export default function multiplicar(){
    const [res, setRes]= useState(0)
    const [num1, setNum1]= useState()
    const [num2, setNum2]= useState()

    function multiplicar(){
        let tt = Number(num1) * Number(num2)
        setRes(tt)
    }
    return(
        <div>
            <div className="multi">
                <h1>O total é {res} </h1>
                <label>Número 1</label>
                <input value={num1} onChange={(e) => setNum1(e.target.value)} />
                
                <label>Número 2</label>
                <input value={num2} onChange={(e) => setNum2(e.target.value)} />

                <button onClick={multiplicar}>click</button>
                <Link to={'/'}>Inicio</Link>

            </div>

        </div>
    )
}