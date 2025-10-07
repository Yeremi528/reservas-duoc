import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
export default function RegisterScreen() {
  const [form, setForm] = useState({
    nombre: "",
    apellido: "",
    email: "",
    password: "",
    telefono: "",
    typeC: "cliente",
    
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate()
  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const {data,error} = await axios.post("http://0.0.0.0:4124/create", {
        nombre: form.nombre,
        apellido: form.apellido,
        email: form.email,
        password: form.password,
        telefono: form.telefono,
        typeC: form.typeC,
      });
      if (error) {
        
        throw new Error(error.message || "Error al registrar usuario");
      }
      
      navigate("/login")
      
      // podrías redirigir a /login
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <svg width="56" height="56" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="6" y="32" width="52" height="22" rx="2" stroke="#111827" strokeWidth="2" fill="#F8FAFC"/>
              <path d="M8 32 L32 8 L56 32" stroke="#111827" strokeWidth="2" fill="#F8FAFC"/>
              <rect x="26" y="36" width="12" height="8" fill="#111827"/>
            </svg>
          </div>
          <h1 className="text-2xl font-semibold text-gray-800">Hotel Pacific Reef</h1>
          <p className="text-gray-500 mt-2 text-sm">Crea tu cuenta para continuar</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-600">Nombre</label>
              <input
                type="text"
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                required
                className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-200"
                placeholder="Juan"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600">Apellido</label>
              <input
                type="text"
                name="apellido"
                value={form.apellido}
                onChange={handleChange}
                required
                className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-200"
                placeholder="Pérez"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-600">Correo electrónico</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-200"
              placeholder="tucorreo@ejemplo.com"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600">Contraseña</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-200"
              placeholder="••••••••"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600">Teléfono</label>
            <input
              type="tel"
              name="telefono"
              value={form.telefono}
              onChange={handleChange}
              required
              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-200"
              placeholder="+56 9 1234 5678"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600">Tipo de cliente</label>
            <select
              name="tipoCliente"
              value={form.tipoCliente}
              onChange={handleChange}
              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-200"
            >
              <option value="cliente">Cliente</option>
              <option value="admin">Administrador</option>
            </select>
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 rounded-md text-white font-medium shadow transition transform ${
              loading
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gray-800 hover:scale-105'
            }`}
          >
            {loading ? 'Registrando...' : 'Registrarse'}
          </button>
        </form>

        <div className="text-center mt-6 text-sm text-gray-600">
          ¿Ya tienes cuenta?{' '}
          <a href="/login" className="text-gray-800 font-semibold hover:underline">
            Inicia sesión aquí
          </a>
        </div>

        <div className="mt-8 text-center text-xs text-gray-400 border-t pt-4">
          © Pacific Reef · Sistema de reservas 2025
        </div>
      </div>
    </div>
  );
}
