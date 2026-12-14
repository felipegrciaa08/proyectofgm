import { useState } from 'react'
import "../styles/EmployeeCard.css"

interface EmployeeProps {
  nombre: string;
  posicion: string;
  nacionalidad: string;
  edad: number | null;
  dorsal: number | null;
  foto: string;
}

export function EmployeeCard({ nombre, posicion, nacionalidad, edad, dorsal, foto }: EmployeeProps) {
  const [falloFoto, setFalloFoto] = useState(false)

  // Iniciales para cuando no hay foto o no carga
  const iniciales = nombre
    .split(' ')
    .map((palabra) => palabra[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <div className="employee-card">
      {foto && !falloFoto
        ? <img
            src={foto}
            alt={nombre}
            className="employee-foto"
            referrerPolicy="no-referrer"
            onError={() => setFalloFoto(true)}
          />
        : <div className="employee-foto employee-foto--vacia">{iniciales}</div>}
      <h3 className="employee-nombre">{nombre}</h3>
      <p className="employee-dato">⚽ {posicion}</p>
      <p className="employee-dato">🌍 {nacionalidad}</p>
      {edad !== null && <p className="employee-dato">🎂 {edad} años</p>}
      {dorsal !== null && <p className="employee-dato">👕 Dorsal {dorsal}</p>}
    </div>
  )
}