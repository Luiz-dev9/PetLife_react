import { useState } from "react";
import Card from "../components/Cards";

export default function Home() {

  const [animais] = useState(() => {
    return JSON.parse(localStorage.getItem("pets")) || [];
  });

  return (
    <div className="lista-cards">

      {animais.length === 0 && (
        <p>Nenhum pet disponível para adoção no momento 🐾</p>
      )}

      {animais.map(animal => (
       <Card
  key={animal.id}
  id={animal.id}
  titulo={animal.titulo}
  raca={animal.raca}
  imagem={animal.imagem}
  sexo={animal.sexo}
  porte={animal.porte}
  idade={animal.idade}
  descricao={animal.descricao}
  adotado={animal.adotado}
/>

      ))}
    </div>
  );
}
