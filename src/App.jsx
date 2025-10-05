import { BrowserRouter, Routes, Route } from "react-router-dom";
import ListadoEmpleados from "./empleados/ListadoEmpleados";
import Navegacion from "./plantilla/Navegacion";
import AgregarEmpleados from "./empleados/AgregarEmpleados";
import EditarEmpleado from "./empleados/EditarEmpleado";

function App() {
  return (
    <BrowserRouter>
      <Navegacion />
      <Routes>
        <Route path="/" element={<ListadoEmpleados />} />
        <Route path="/agregar" element={<AgregarEmpleados />} />
        <Route path="/editar/:id" element={<EditarEmpleado />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
