import { Link } from "react-router"
import './inicio.scss'



export default function Inicio(){
    return(
        <div>

            <div className="caixa">
            
        <h1>Leandro Patricio Santos</h1>
        <h2>Infromática B</h2>
        <Link to={'/multiplicar'}>Multiplicar</Link>
        </div>
          
        </div>
    )
}