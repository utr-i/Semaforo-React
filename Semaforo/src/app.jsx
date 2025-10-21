import { useState } from 'react';
import './App.css';

function App() {
  // Estado inicial: rojo encendido
  const [color, setColor] = useState('red');

  // Funcion para cambiar el color
  const cambiarColor = (nuevoColor) => {
    if (nuevoColor !== color) {
      setColor(nuevoColor);
    }
  };

  return (
    <div className="contenedor">
      <h1>Semaforo React</h1>

      {/* Contenedor del semaforo */}
      <div className="semaforo">
        <div className={`luz ${color === 'red' ? 'activo red' : ''}`}></div>
        <div className={`luz ${color === 'yellow' ? 'activo yellow' : ''}`}></div>
        <div className={`luz ${color === 'green' ? 'activo green' : ''}`}></div>
      </div>

      {/* Botones */}
      <div className="botones">
        {/* Rojo */}
        <button onClick={() => cambiarColor('red')} disabled={color === 'red'}>
          Rojo
        </button>
        {/* Amarillo */}
        <button onClick={() => cambiarColor('yellow')} disabled={color === 'yellow'}>
          Amarillo
        </button>
        {/* Verde */}
        <button onClick={() => cambiarColor('green')} disabled={color === 'green'}>
          Verde
        </button>
      </div>
    </div>
  );
}

export default App;
