import { useState } from 'react'
import { EmployeeCard } from '../components/EmployeeCard'
import "../styles/Personal.css"

interface Empleado {
    id: string;
    nombre: string;
    posicion: string;
    nacionalidad: string;
    edad: number | null;
    dorsal: number | null;
    foto: string;
}

interface JugadorAPI {
    id: string;
    name: string;
    imageUrl?: string;
    position?: string;
    shirtNumber?: number | null;
    dateOfBirth?: string | null;
    nationality?: string[];
}

const POSICIONES: Record<string, string> = {
  Goalkeeper: 'Portero',
  Defender: 'Defensa',
  Midfield: 'Centrocampista',
  Midfielder: 'Centrocampista',
  Attack: 'Delantero',
  Attacker: 'Delantero',
  Forward: 'Delantero'
}

function calcularEdad(fechaNacimiento?: string | null): number | null {
  if (!fechaNacimiento) return null
  const nacimiento = new Date(fechaNacimiento)
  const hoy = new Date()
  let edad = hoy.getFullYear() - nacimiento.getFullYear()
  const mes = hoy.getMonth() - nacimiento.getMonth()
  if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
    edad--
  }
  return edad
}

export function Personal() {
  const [empleados, setEmpleados] = useState<Empleado[]>([])
  const [cargando, setCargando] = useState(false)
  const [busqueda, setBusqueda] = useState('')

  async function cargarDatos() {
    setCargando(true)
    try {
      const respuesta = await fetch('https://transfermarkt-api.fly.dev/clubs/13/players')
      const datos = await respuesta.json()

      const jugadores: JugadorAPI[] = datos.players

      const listaEmpleados: Empleado[] = jugadores.map((jugador) => {
        const empleado: Empleado = {
          id: jugador.id,
          nombre: jugador.name,
          posicion: POSICIONES[jugador.position ?? ''] ?? jugador.position ?? 'Sin posición',
          nacionalidad: jugador.nationality?.[0] ?? 'Desconocida',
          edad: calcularEdad(jugador.dateOfBirth),
          dorsal: jugador.shirtNumber ?? null,
          foto: jugador.imageUrl ?? ''
        };
        return empleado;
      })

      setEmpleados(listaEmpleados)
    } catch (error) {
      console.error(error)
    } finally {
      setCargando(false)
    }
  }

  // Filtrado en tiempo real por nombre
  const empleadosFiltrados = empleados.filter(empleado =>
    empleado.nombre.toLowerCase().includes(busqueda.toLowerCase())
  )

  return (
    <div>
      <h2>Plantilla del Atlético de Madrid</h2>

      <div className="personal-controles">
        <button onClick={cargarDatos} className="personal-boton">
          Cargar Plantilla
        </button>

        <input
          type="text"
          placeholder="Buscar por nombre..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="personal-buscador"
        />
      </div>

      {/* Renderizado condicional del mensaje de carga */}
      {cargando && <h3>Cargando datos del servidor...</h3>}

      {/* Recorrer colección con .map() */}
      <div className="personal-lista">
        {!cargando && empleadosFiltrados.map((empleado) => (
          <EmployeeCard
            key={empleado.id}
            nombre={empleado.nombre}
            posicion={empleado.posicion}
            nacionalidad={empleado.nacionalidad}
            edad={empleado.edad}
            dorsal={empleado.dorsal}
            foto={empleado.foto}
          />
        ))}
      </div>
    </div>
  )
}