import React, { useEffect, useState, useContext } from "react";
import { UserContext } from "../userContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";



export default function ProfileView() {
  const { ID,name, apellido, logout } = useContext(UserContext);
  const [reservas, setReservas] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  console.log(reservas,"reservas")
  const fetchReservas = async () => {
    try {
      const {data,err} = await axios.get(`http://0.0.0.0:4124/user/reservas?id=${ID}`);
      setReservas(data);
    } catch (err) {
      console.error("Error al cargar las reservas:", err);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    

    fetchReservas();
  }, []);

   const handlePayment = async (habitacion) => {
      try {
        const {data,error} = await axios.post("http://0.0.0.0:4124/crear-pago",{
          IDReserva: habitacion.IDReserva,
          monto: habitacion.Total,
          TipoPago: "tarjeta",
          estado:"confirmada"
        })
        if (!error) {
          alert("Pago realizado con éxito ✅");
          fetchReservas();
        } else {
          console.log(error)
          alert("Error al procesar el pago ❌");
        }
      }catch (error) {
        console.log(error)
      }
    }


  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-300 flex flex-col items-center py-10 gap-6">
        <div className="w-20 h-20 bg-gray-400 rounded-full flex items-center justify-center text-3xl text-white">
          <i className="fa fa-user"></i>
        </div>
        <div className="text-center">
          <h2 className="text-lg font-semibold text-gray-800">{name} {apellido}</h2>
        </div>

        <nav className="flex flex-col gap-3 w-3/4">
          <button
            onClick={() => navigate("/rooms")}
            className="bg-white border border-gray-400 py-2 rounded shadow hover:bg-gray-100"
          >
            Habitaciones
          </button>
          <button
            onClick={() => logout()}
            className="bg-white border border-gray-400 py-2 rounded shadow hover:bg-gray-100"
          >
            Cerrar sesión
          </button>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 bg-gray-50 p-10">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-3">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M4 7h16v13H4z" stroke="#374151" strokeWidth="1.3" fill="#fff" />
              <path
                d="M4 10h16M8 7V4h8v3"
                stroke="#374151"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-semibold text-gray-800">
            Mis Reservas
          </h1>
          <p className="text-gray-500 text-sm">Visualiza tus reservas y su estado actual</p>
        </div>

        {loading ? (
          <div className="text-center text-gray-600">Cargando reservas...</div>
        ) :
         reservas === null ? (
          <div className="text-center text-gray-600">
            No tienes reservas registradas.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reservas.map((r) => (
              <div
                key={r.IDReserva}
                className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <h2 className="text-lg font-semibold text-gray-800 mb-1">
                    Reserva #{r.IDReserva}
                  </h2>
                  <p className="text-sm text-gray-500 mb-2">
                    <span className="font-medium">Habitación:</span> {r.IDHabitacion}
                  </p>
                  <p className="text-sm text-gray-500">
                    <span className="font-medium">Fecha inicio:</span>{" "}
                    {new Date(r.FechaInicio).toLocaleDateString()}
                  </p>
                  <p className="text-sm text-gray-500">
                    <span className="font-medium">Fecha fin:</span>{" "}
                    {new Date(r.FechaFin).toLocaleDateString()}
                  </p>
                  <p className="text-sm text-gray-500 mb-3">
                    <span className="font-medium">Fecha de reserva:</span>{" "}
                    {new Date(r.FechaReserva).toLocaleDateString()}
                  </p>

                  <span
                    className={`inline-block px-3 py-1 text-sm font-semibold rounded-full ${
                      r.Estado === "pendiente"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {r.Estado}
                  </span>
                </div>

                {r.Estado === "pendiente" && (
                  <button
                    onClick={() => handlePayment(r)}
                    className="mt-5 bg-gray-800 text-white py-2 rounded shadow hover:scale-105 transform transition"
                  >
                    Pagar
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="mt-10 text-center text-gray-500 text-sm border-t pt-6">
          © Pacific Reef · Sistema de reservas 2025
        </div>
      </main>
    </div>
  );
}
