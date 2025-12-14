import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Adotar() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const pet = state?.pet;

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");

  if (!pet) {
    return <p>Pet não encontrado 🐾</p>;
  }

  function handleSubmit(e) {
    e.preventDefault();

    const pets = JSON.parse(localStorage.getItem("pets")) || [];

    const petsAtualizados = pets.map(p =>
      p.id === pet.id ? { ...p, adotado: true } : p
    );

    localStorage.setItem("pets", JSON.stringify(petsAtualizados));

    alert("Pedido de adoção enviado com sucesso ❤️");

    navigate("/");
  }

  return (
    <div className="adotar-container">
      <h2 className="titulo-pet">Adotar {pet.titulo}</h2>

      <img
        src={pet.imagem}
        alt={pet.titulo}
        style={{ width: "100%", borderRadius: "12px" }}
      />

      <form className="form-adocao" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Seu nome"
          value={nome}
          onChange={e => setNome(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Seu e-mail"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Telefone"
          value={telefone}
          onChange={e => setTelefone(e.target.value)}
          required
        />

        <button type="submit">Confirmar Adoção</button>
      </form>
    </div>
  );
}
