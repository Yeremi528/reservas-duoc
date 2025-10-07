import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../userContext";

export default function RoomsView() {
  const { name, apellido, logout } = useContext(UserContext);
  const navigate = useNavigate();

  const logoutAndRedirect = () => {
    logout();
    navigate("/login");
  }

  const habitaciones = [
    {
      id: 1,
      numero: 101,
      nombre: "Habitación 1: Individual Estándar",
      descripcion:
        "Habitación individual con cama de 90 cm, ideal para una persona. Incluye un pequeño escritorio, armario y ventana con vistas al patio interior.",
      caracteristicas:
        "Cama individual, escritorio, armario, vistas al patio.",
        img:"https://hotelcapri.es/wp-content/uploads/2023/10/HabitacionIndividual-scaled.jpg",
        precio: "40.000 CLP"
        
    },
    {
      id: 2,
      numero:102,
      nombre: "Habitación 2: Doble con Baño Privado",
      descripcion:
        "Habitación doble espaciosa con una cama de 150 cm. Cuenta con un baño privado, armario grande y ventana con vistas a la calle principal.",
      caracteristicas:
        "Cama doble, baño privado, armario grande, vistas a la calle.",
    img: "https://radissonblusantiago.cl/wp-content/uploads/2024/08/IMG-HabitacionStandard-Blu.webp",
    precio: "70.000 CLP"
    },
    {
      id: 3,
      numero:103,
      img:"https://image-tc.galaxy.tf/wijpeg-bknjyaf53qjxctvnzf4ms5fk9/deluxe-twin-2_standard.jpg?crop=67%2C0%2C1067%2C800",
      nombre: "Habitación 3: Familiar con Balcón",
      descripcion:
        "Habitación con dos camas individuales de 90 cm. Dispone de un balcón privado y amplio armario. Es perfecta para familias de 4 personas.",
      caracteristicas:
        "Cama doble, dos camas individuales, balcón, armario grande.",
        precio: "90.000 CLP"
    },
  ];

  // 🔹 Función para navegar a la pantalla de detalle
  const handleElegir = (habitacion) => {
    navigate("/room", { state: { habitacionSeleccionada: habitacion } });
  };

  return (
    <div className="min-h-screen bg-gray-200 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-300 flex flex-col items-center py-10 gap-6">
        <div className="w-20 h-20 bg-gray-400 rounded-full flex items-center justify-center text-3xl text-white">
          <i className="fa fa-user"></i>
        </div>
        <div className="text-center">
          <h2 className="text-lg font-semibold text-gray-800">
            {name} {apellido}
          </h2>
        </div>

        <nav className="flex flex-col gap-3 w-3/4">
        <button
            onClick={() => navigate("/profile")}
            className="bg-black border text-white border-gray-400 py-2 rounded shadow hover:bg-gray-800"
          >
            Cuenta
          </button>

          <button
            onClick={() => logoutAndRedirect()}
            className="bg-white border border-gray-400 py-2 rounded shadow hover:bg-gray-100"
          >
            Cerrar sesión
          </button>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 bg-gray-100 p-10">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-3">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="2"
                y="7"
                width="20"
                height="8"
                rx="1"
                stroke="#374151"
                strokeWidth="1.2"
                fill="#fff"
              />
              <path
                d="M2 15v3M22 15v3"
                stroke="#374151"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-semibold text-gray-800">
            Habitaciones disponibles
          </h1>
        </div>

        <div className="space-y-6">
          {habitaciones.map((hab) => (
            <div
              key={hab.id}
              className="bg-white rounded-lg shadow p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                
                <img
                width={120}
                src={`${hab.img}`}/>
                <div>
                  <h2 className="font-semibold text-gray-800">{hab.nombre}</h2>
                  <p className="text-sm text-gray-600 mt-1">
                    <strong>Descripción:</strong> {hab.descripcion}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    <strong>Características:</strong> {hab.caracteristicas}
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleElegir(hab)}
                className="px-5 py-2 bg-gray-800 text-white rounded shadow hover:scale-105 transform transition"
              >
                Elegir
              </button>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center text-gray-500 text-sm border-t pt-6">
          © Sistema de reservas 2025
        </div>
      </main>
    </div>
  );
}
