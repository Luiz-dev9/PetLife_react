import { useNavigate } from "react-router-dom";

export default function Card({
  id,
  titulo,
  raca,
  imagem,
  sexo,
  porte,
  idade,
  descricao,
  adotado
}) {
  const navigate = useNavigate();

  function handleAdotar() {
    if (adotado) return;

    navigate("/adotar", {
      state: {
        pet: {
          id,
          titulo,
          raca,
          imagem,
          sexo,
          porte,
          idade,
          descricao
        }
      }
    });
  }

  return (
    <div className={`card ${adotado ? "card-adotado" : ""}`}>

      {adotado && <span className="badge-adotado">Adotado</span>}

      <img src={imagem} alt={titulo} />

      <h3>{titulo}</h3>

      <p>{descricao}</p>

      <div className="info-pet">
        <span><strong>Raça:</strong> {raca}</span>
        {idade && <span><strong>Idade:</strong> {idade}</span>}
        {porte && <span><strong>Porte:</strong> {porte}</span>}
        {sexo && <span><strong>Sexo:</strong> {sexo}</span>}
      </div>

      <button
        onClick={handleAdotar}
        disabled={adotado}
        className="btn-adotar"
      >
        {adotado ? "Já adotado" : "Adotar"}
      </button>
    </div>
  );
}
