import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AgregarEmpleados() {
  const navigate = useNavigate();

  // Estado inicial
  const [empleado, setEmpleado] = useState({
    nombre: "",
    departamento: "",
    sueldo: "",
  });

  // Desestructuración
  const { nombre, departamento, sueldo } = empleado;

  // Manejar cambios en los inputs
  const onInputChange = (e) => {
    setEmpleado({
      ...empleado,
      [e.target.name]: e.target.value, // actualiza según el "name" del input
    });
  };

  // Manejar envío del formulario
  const onSubmit = async (e) => {
    e.preventDefault(); // evita recargar la página
    const urlBase = "http://localhost:8081/api/empleados";

    try {
      await axios.post(urlBase, empleado);
      console.log("Empleado agregado:", empleado);

      // Redirige al listado de empleados después de guardar
      navigate("/");
    } catch (error) {
      console.error("Error al agregar empleado:", error);
    }
  };

  return (
    <div className="container">
      <div className="container text-center" style={{ margin: "30px" }}>
        <h2>Agregar Empleado</h2>
      </div>

      <form onSubmit={onSubmit}>
        {/* Nombre */}
        <div className="mb-3">
          <label htmlFor="nombre" className="form-label">
            Nombre
          </label>
          <input
            type="text"
            className="form-control"
            id="nombre"
            name="nombre"
            value={nombre}
            onChange={onInputChange}
            required
          />
        </div>

        {/* Departamento */}
        <div className="mb-3">
          <label htmlFor="departamento" className="form-label">
            Departamento
          </label>
          <input
            type="text"
            className="form-control"
            id="departamento"
            name="departamento"
            value={departamento}
            onChange={onInputChange}
          />
        </div>

        {/* Sueldo */}
        <div className="mb-3">
          <label htmlFor="sueldo" className="form-label">
            Sueldo
          </label>
          <input
            type="number"
            className="form-control"
            id="sueldo"
            name="sueldo"
            value={sueldo}
            onChange={onInputChange}
          />
        </div>

        {/* Botones */}
        <div className="text-center">
          <button type="submit" className="btn btn-warning btn-sm m-3">
            Agregar
          </button>
          <a href="/" className="btn btn-danger btn-sm">
            Regresar
          </a>
        </div>
      </form>
    </div>
  );
}
