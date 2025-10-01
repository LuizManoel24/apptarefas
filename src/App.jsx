import TarefasSimples from "./pages/TarefasSimples";
import TarefasComStatus from "./pages/TarefasComStatus";
import ListaSupermercado from "./pages/ListaSupermercado";
import {BrowserRouter as Router, Routes,Route,Link, Links} from "react-router-dom"

export default function App(){

  return (
    <Router>
    <div className="container pt-3">
          <nav className="text-center">
            <Link to="/" className="btn btn-outline-primary btn-sm me-3" >Tarefas Simples</Link>
            <Link to="/status" className="btn btn-outline-primary btn-sm" >Tarefas com status</Link>
             <Link to="/Mercado" className="btn btn-outline-primary btn-sm" >lista de compras</Link>
          </nav>
        <Routes>
         <Route path="/" element={<TarefasSimples />}/>
         <Route path="/status" element={<TarefasComStatus />} />
          <Route path="/Mercado" element={<ListaSupermercado/>} />
        </Routes>
       



      </div>   
        </Router>
  )
  
}