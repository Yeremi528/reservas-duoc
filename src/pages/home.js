import React, { useState } from "react";
import { Link } from "react-router-dom";


export default function HotelBookingScreen() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);
  const [errors, setErrors] = useState({});

  // Regex for YYYY-MM-DD
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

  // Helper: ensures value is formatted like YYYY-MM-DD while typing
  function formatToISO(value) {
    // keep only digits
    const digits = value.replace(/[^0-9]/g, "");
    if (digits.length <= 4) return digits;
    if (digits.length <= 6) return `${digits.slice(0,4)}-${digits.slice(4)}`;
    return `${digits.slice(0,4)}-${digits.slice(4,6)}-${digits.slice(6,8)}`.slice(0,10);
  }

  function validateDate(value) {
    if (!dateRegex.test(value)) return false;
    const [y,m,d] = value.split("-").map(Number);
    const dt = new Date(value);
    // Check constructed date matches components and is valid calendar date
    return dt && dt.getFullYear() === y && dt.getMonth() + 1 === m && dt.getDate() === d;
  }

  function handleCheckInChange(e) {
    const raw = e.target.value;
    const formatted = formatToISO(raw);
    setCheckIn(formatted);

    setErrors(prev => ({ ...prev, checkIn: validateDate(formatted) ? null : 'Formato inválido. Use AAAA-MM-DD' }));
  }
  function handleCheckOutChange(e) {
    const raw = e.target.value;
    const formatted = formatToISO(raw);
    setCheckOut(formatted);
    setErrors(prev => ({ ...prev, checkOut: validateDate(formatted) ? null : 'Formato inválido. Use AAAA-MM-DD' }));
  }

  function handleGuestsChange(e) {
    const v = Number(e.target.value || 0);
    setGuests(v);
    setErrors(prev => ({ ...prev, guests: v > 0 ? null : 'Ingresa al menos 1 huésped' }));
  }

  function handleSearch(e) {
    e.preventDefault();
    const inValid = !validateDate(checkIn);
    const outValid = !validateDate(checkOut);
    const gValid = guests <= 0;
    const newErrors = {};
    if (inValid) newErrors.checkIn = 'Formato inválido o fecha inválida';
    if (outValid) newErrors.checkOut = 'Formato inválido o fecha inválida';
    if (gValid) newErrors.guests = 'Ingresa al menos 1 huésped';
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      // Aquí iría la búsqueda / redirección
      alert(`Buscando habitaciones\nCheck-in: ${checkIn}\nCheck-out: ${checkOut}\nHuéspedes: ${guests}`);
    }
  }

  const formInvalid = !validateDate(checkIn) || !validateDate(checkOut) || guests <= 0;

  return (
    
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-6">
      <div className="max-w-6xl w-full bg-white shadow-2xl rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Left card */}
        <div className="p-8 bg-gradient-to-b from-gray-100 to-white flex flex-col items-center justify-center gap-6">
          <div className="w-40 h-40 rounded-lg bg-white flex items-center justify-center shadow-md transform -rotate-2">
            {/* Stylized logo */}
            <svg width="96" height="96" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="6" y="32" width="52" height="22" rx="2" stroke="#111827" strokeWidth="2" fill="#F8FAFC"/>
              <path d="M8 32 L32 8 L56 32" stroke="#111827" strokeWidth="2" fill="#F8FAFC"/>
              <rect x="26" y="36" width="12" height="8" fill="#111827"/>
            </svg>
          </div>

          <div className="text-center">
            <h1 className="text-xl font-semibold text-gray-800">Hotel Pacific Reef</h1>
            <p className="text-sm text-gray-500 mt-2">Bienvenido invitado — disfruta de una estadía inolvidable</p>
          </div>

          <div className="w-full flex flex-col sm:flex-row items-center gap-3 mt-4">
          <Link
            to="/login"
            className="flex-1 bg-gray-800 text-white py-2 rounded shadow hover:scale-105 transform transition text-center"
          >
            Iniciar sesión
          </Link>
          <Link
            to="/register"
            className="flex-1 bg-white border border-gray-300 py-2 rounded shadow hover:scale-105 transform transition"
          >
            ¿No tienes cuenta? Regístrate
          </Link>

          </div>

          <div className="mt-6 text-xs text-gray-400">Diseño moderno · Campos de fecha obligatorios en formato <strong>AAAA-MM-DD</strong></div>
        </div>

        {/* Right form */}
        <div className="p-10 bg-gray-50 flex flex-col justify-center">
          <form onSubmit={handleSearch} className="max-w-md w-full mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded bg-white shadow-md">
                {/* small bed icon */}
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2" y="7" width="20" height="8" rx="1" stroke="#374151" strokeWidth="1.2" fill="#fff"/>
                  <path d="M2 15v3M22 15v3" stroke="#374151" strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
              </div>
              <h2 className="text-lg font-medium text-gray-700">Reserva rápida</h2>
            </div>

            <label className="block text-sm text-gray-600">Fecha check in:</label>
            <input
              value={checkIn}
              onChange={handleCheckInChange}
              placeholder="AAAA-MM-DD"
              className={`mt-1 mb-2 w-full px-3 py-2 rounded border ${errors.checkIn ? 'border-red-400' : 'border-gray-300'} bg-white focus:outline-none focus:ring-2 focus:ring-gray-200`}
              inputMode="numeric"
            />
            {errors.checkIn && <div className="text-xs text-red-500 mb-2">{errors.checkIn}</div>}

            <label className="block text-sm text-gray-600">Fecha check out:</label>
            <input
              value={checkOut}
              onChange={handleCheckOutChange}
              placeholder="AAAA-MM-DD"
              className={`mt-1 mb-2 w-full px-3 py-2 rounded border ${errors.checkOut ? 'border-red-400' : 'border-gray-300'} bg-white focus:outline-none focus:ring-2 focus:ring-gray-200`}
              inputMode="numeric"
            />
            {errors.checkOut && <div className="text-xs text-red-500 mb-2">{errors.checkOut}</div>}

            <label className="block text-sm text-gray-600">Cantidad de huéspedes:</label>
            <input
              type="number"
              min={1}
              value={guests}
              onChange={handleGuestsChange}
              className={`mt-1 mb-4 w-40 px-3 py-2 rounded border ${errors.guests ? 'border-red-400' : 'border-gray-300'} bg-white focus:outline-none`}
            />
            {errors.guests && <div className="text-xs text-red-500 mb-2">{errors.guests}</div>}

            <div className="flex items-center justify-between gap-4">
              <button
                type="submit"
                disabled={formInvalid}
                className={`flex-1 py-2 rounded shadow text-white ${formInvalid ? 'bg-gray-400 cursor-not-allowed' : 'bg-gray-800 hover:scale-105 transform transition'}`}
              >
                Ver habitaciones
              </button>

              <button
                type="button"
                onClick={() => { setCheckIn(""); setCheckOut(""); setGuests(1); setErrors({}); }}
                className="px-4 py-2 rounded border border-gray-300 bg-white"
              >
                Limpiar
              </button>
            </div>

            <div className="mt-6 text-xs text-gray-400 text-center">Usa el formato <strong>AAAA-MM-DD</strong>. Al escribir se auto-formatea.</div>

            <hr className="my-6" />
            <div className="text-center text-gray-500 text-sm">© Pacific Reef · Atención 24/7</div>
          </form>
        </div>
      </div>
    </div>
  );
}
