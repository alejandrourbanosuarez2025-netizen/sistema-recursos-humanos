import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EditarEmpleado() {
  const navigate = useNavigate();
  const { id } = useParams();
  const urlBase = "http://localhost:8081/api/empleados";

  // Estado inicial
  const [empleado, setEmpleado] = useState({
    nombre: "",
    departamento: "",
    sueldo: "",
  });

  // Desestructuración
  const { nombre, departamento, sueldo } = empleado;

  // Cargar datos del empleado al montar el componente
  useEffect(() => {
    cargarEmpleado();
  }, []);

  const cargarEmpleado = async () => {
    try {
      const resultado = await axios.get(`${urlBase}/${id}`);
      setEmpleado(resultado.data);
    } catch (error) {
      console.error("Error al cargar empleado:", error);
    }
  };

  // Manejar cambios en los inputs
  const onInputChange = (e) => {
    setEmpleado({
      ...empleado,
      [e.target.name]: e.target.value,
    });
  };

  // Manejar envío del formulario
  const onSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(`${urlBase}/${id}`, empleado);
      console.log("Empleado actualizado:", empleado);
      navigate("/");
    } catch (error) {
      console.error("Error al actualizar empleado:", error);
    }
  };

  return (
    <div className="container">
      <div className="container text-center" style={{ margin: "30px" }}>
        <h2>Editar Empleado</h2>
      </div>

      <form onSubmit={onSubmit}>
        {/* Nombre */}
        <div className="mb-3">
          <label htmlFor="nombre" className="form-label">Nombre</label>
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
          <label htmlFor="departamento" className="form-label">Departamento</label>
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
          <label htmlFor="sueldo" className="form-label">Sueldo</label>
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
            Guardar
          </button>
          <a href="/" className="btn btn-danger btn-sm">
            Regresar
          </a>
        </div>
      </form>
    </div>
  );
}
