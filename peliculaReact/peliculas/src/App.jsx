import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
//import './App.css'
import Cabecera from './peliculas/Cabecera'
import './peliculas/styles.css'
import BuscadorPeliculas from './peliculas/BuscadorPeliculas'
import { useEffect} from "react";
function App() {
  const [inputTexto, setInputTexto] = useState("");
  const [texto, setTexto] = useState("");
  const [year, setYear] = useState("");

  //buscamos cada vez que hay 3 o mas caracteres
  useEffect(() => {
    if (inputTexto.length >= 3) {
      setTexto(inputTexto);
    }
  }, [inputTexto]);

  const buscar = () => {
    setTexto(inputTexto);
  };

  return (
    <>
      <Cabecera
        setTexto={setInputTexto}
        setYear={setYear}
        buscar={buscar}
      />

      <BuscadorPeliculas texto={texto} year={year} />
    </>
  );
}

export default App
