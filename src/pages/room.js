import React, { useState,useContext } from "react";
import { UserContext } from "../userContext"; // Usa tu ruta real del contexto
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
export default function RoomDetail() {
  const navigate = useNavigate();
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const today = new Date().toISOString().split('T')[0]; // Formato YYYY-MM-DD para min

    const handleStartChange = (e) => {
        setStartDate(e.target.value);
        // Opcional: Limpiar endDate si es anterior a startDate
        if (endDate && e.target.value > endDate) {
        setEndDate('');
        }
    };

    const handleEndChange = (e) => {
        setEndDate(e.target.value);
    };
    const location = useLocation();
    const habitacion = location.state?.habitacionSeleccionada  
    const { ID,name, apellido, logout } = useContext(UserContext);

  const handleReserva = async () => {
    try {
      const {data,error} = await axios.post("http://0.0.0.0:4124/crear-reserva", {
        IDCliente: Number(ID), // Asegúrate de que 'id' esté definido en tu contexto
        IDHabitacion: habitacion.numero,
        fechaInicio: startDate,
        fechaFin: endDate },
        );

        navigate("/profile")

      if (!error) {
  
      } else {
        console.log(error)
        alert("Error al realizar la reserva ❌");
      }
    } catch (error) {
      console.error(error);
      alert("Error de conexión con el servidor");
    }
  };

 
  return (
    <div className="min-h-screen bg-gray-200 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-300 flex flex-col items-center py-10 gap-6">
        <div className="w-20 h-20 bg-gray-400 rounded-full flex items-center justify-center text-3xl text-white">
          <i className="fa fa-user"></i>
        </div>
        <div className="text-center">
          <h2 className="text-lg font-semibold text-gray-800">{name} {apellido}</h2>
        </div>

        <nav className="flex flex-col gap-3 w-3/4">
          <button className="bg-gray-800 text-white py-2 rounded shadow hover:scale-105 transform transition">
            Cuenta
          </button>
          <button
            onClick={logout}
            className="bg-white border border-gray-400 py-2 rounded shadow hover:bg-gray-100"
          >
            Cerrar sesión
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-gray-100 p-10">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-3">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="2" y="7" width="20" height="8" rx="1" stroke="#374151" strokeWidth="1.2" fill="#fff"/>
              <path d="M2 15v3M22 15v3" stroke="#374151" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
          </div>
          <h1 className="text-2xl font-semibold text-gray-800">Detalle habitación</h1>
        </div>

        <section className="bg-white shadow-md rounded-lg p-8 max-w-2xl mx-auto">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Habitación seleccionada</h2>

          <div className="text-gray-700 space-y-3">
            <p>
              <strong>{habitacion.nombre}</strong>
            </p>
            <p>
              Costo: ${habitacion.precio || "XXXX"}
            </p>
            <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                Fecha de Inicio:
                </label>
                <input
                type="date"
                value={startDate}
                onChange={handleStartChange}
                min={today}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                required
                />
                
                <label className="block text-sm font-medium text-gray-700">
                Fecha de Salida:
                </label>
                <input
                type="date"
                value={endDate}
                onChange={handleEndChange}
                min={startDate || today} // Min es startDate o today si no hay start
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                required
                />
            </div>

          </div>

          <div className="mt-8 text-center">
            <button
              onClick={handleReserva}
              className="bg-gray-800 text-white px-6 py-2 rounded shadow hover:scale-105 transform transition"
            >
              Realizar reserva
            </button>
          </div>
        </section>

        <div className="mt-10 text-center text-gray-500 text-sm border-t pt-6">
          © Pacific Reef · Sistema de reservas 2025
        </div>
      </main>
    </div>
  );
}
