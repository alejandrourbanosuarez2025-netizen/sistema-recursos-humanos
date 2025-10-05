import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function ListadoEmpleados() {
  const urlBase = "http://localhost:8081/api/empleados";
  const [empleados, setEmpleados] = useState([]);

  useEffect(() => {
    cargarEmpleados();
  }, []);

  const cargarEmpleados = async () => {
    try {
      const resultado = await axios.get(urlBase);
      setEmpleados(resultado.data);
    } catch (error) {
      console.log("Error al cargar los empleados:", error);
    }
  };

  const eliminarEmpleado = async (id) => {
    try {
      await axios.delete(`${urlBase}/${id}`);
      setEmpleados(empleados.filter((emp) => emp.idEmpleado !== id));
    } catch (error) {
      console.error("Error al eliminar empleado:", error);
    }
  };

  return (
    <div className="container" style={{ margin: "60px" }}>
      <div className="text-center">
        <h3>Sistema De RRHHH</h3>
      </div>

      <table className="table table-striped table-hover align-middle">
        <thead>
          <tr>
            <th scope="col">Id</th>
            <th scope="col">Empleado</th>
            <th scope="col">Departamento</th>
            <th scope="col">Sueldo</th>
            <th scope="col">Acciones</th>
          </tr>
        </thead>

        <tbody>
          {empleados.length > 0 ? (
            empleados.map((empleado) => (
              <tr key={empleado.idEmpleado}>
                <th scope="row">{empleado.idEmpleado}</th>
                <td>{empleado.nombre}</td>
                <td>{empleado.departamento}</td>
                <td>{empleado.sueldo}</td>
                <td className="text-center">
                  <Link
                    to={`/editar/${empleado.idEmpleado}`}
                    className="btn btn-warning btn-sm me-3"
                  >
                    Editar
                  </Link>
                  <button
                    onClick={() => eliminarEmpleado(empleado.idEmpleado)}
                    className="btn btn-danger btn-sm"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">
                No hay empleados disponibles.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

