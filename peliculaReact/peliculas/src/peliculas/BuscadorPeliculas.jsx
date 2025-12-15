import { useEffect, useState } from "react";

function BuscadorPeliculas({ texto, year }) {
  const [pelis, setPelis] = useState([]);
  const [pagina, setPagina] = useState(1);

  useEffect(() => {
    

    let url = `https://www.omdbapi.com/?s=${texto}&page=${pagina}&apikey=37048b0d`;
    if (year) url += `&y=${year}`;

    fetch(url)
      .then(res => res.json())
      .then(data => {
        if (data.Response === "True") {
          setPelis(prev => [...prev, ...data.Search]);
        }
      });
  }, [texto, year, pagina]);

  useEffect(() => {
    setPelis([]);
    setPagina(1);
  }, [texto, year]);

  //hacer que aparezcan peliculas al hacer scroll
  useEffect(() => {
    window.onscroll = () => {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 200) {
        setPagina(p => p + 1);
      }
    };
  }, []);
  //devolvemos las caratulas de las peliculas, en caso de no ir alguna, ponemos una por defecto
  return (
    <div id="contenedor">
      {pelis.map(peli => (
        <div key={peli.imdbID}>
          <img
            src={peli.Poster}
            onError={(e) => e.target.src = "/img/error.png"}
          />
          <p>{peli.Title}</p>
        </div>
      ))}
    </div>
  );
}

export default BuscadorPeliculas;

