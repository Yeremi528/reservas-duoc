import { createContext, useState } from 'react';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [ID, setID] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [token, setToken] = useState(null);  // Agrega esto si lo necesitas para auth

  const login = (userID, userName, userEmail) => {  // Renombré params para claridad
    setID(userID);
    setName(userName);
    setEmail(userEmail);
    // Si tienes token, agrégalo: setToken(someToken);
  };

  const logout = () => {
    setID(0);
    setName("");
    setEmail("");
    setToken(null);  // Limpia todo
  };

  // Ahora expone TODOS los valores y setters si quieres setear individualmente
  return (
    <UserContext.Provider value={{ 
      ID, name, email, token,  // Estados para leer
      setID, setName, setEmail, setToken,  // Setters para modificar individualmente
      login, logout  // Funciones de conveniencia
    }}>
      {children}
    </UserContext.Provider>
  );
};