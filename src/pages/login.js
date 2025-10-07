import React, { useState, useContext } from "react";
import axios from "axios"
import { UserContext } from "../userContext";
import { useNavigate } from "react-router-dom";

export default function LoginScreen() {
  const navigate = useNavigate();

  const {login} = useContext(UserContext);


  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const {data, error} = await axios.post(
       "http://0.0.0.0:4124/login",
        { email, password }
      );

      if (error) {
        console.log(error);
        throw new Error(error.message || "Error al iniciar sesión");
      }

      console.log(data,"data")
      console.log(data.ID)
      login(data.ID, data.nombre, data.email);
      navigate("/rooms")


      // Aquí podrías guardar token o redirigir
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <svg width="56" height="56" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="6" y="32" width="52" height="22" rx="2" stroke="#111827" strokeWidth="2" fill="#F8FAFC"/>
              <path d="M8 32 L32 8 L56 32" stroke="#111827" strokeWidth="2" fill="#F8FAFC"/>
              <rect x="26" y="36" width="12" height="8" fill="#111827"/>
            </svg>
          </div>
          <h1 className="text-2xl font-semibold text-gray-800">Hotel Pacific Reef</h1>
          <p className="text-gray-500 mt-2 text-sm">Accede a tu cuenta para continuar</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm text-gray-600">Correo electrónico</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-200"
              placeholder="tucorreo@ejemplo.com"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-200"
              placeholder="••••••••"
            />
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
            {loading ? 'Iniciando...' : 'Iniciar sesión'}
          </button>
        </form>

        <div className="text-center mt-6 text-sm text-gray-600">
          ¿No tienes cuenta?{' '}
          <a href="/register" className="text-gray-800 font-semibold hover:underline">
            Regístrate aquí
          </a>
        </div>

        <div className="mt-8 text-center text-xs text-gray-400 border-t pt-4">
          © Pacific Reef · Sistema de reservas 2025
        </div>
      </div>
    </div>
  );
}