import { useState } from "react";

export default function Criar() {

  const [pet, setPet] = useState({
    nome: "",
    raca: "",
    idade: "",
    porte: "",
    sexo: "",
    descricao: ""
  });

  const [preview, setPreview] = useState("");

  function handleChange(e) {
    setPet({
      ...pet,
      [e.target.name]: e.target.value
    });
  }

  function handleFoto(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setPreview(reader.result);
    };

    reader.readAsDataURL(file);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!pet.nome || !pet.raca || !preview) {
      alert("Preencha nome, raça e foto do pet");
      return;
    }

    const novoPet = {
      id: Date.now(),
      titulo: pet.nome,
      raca: pet.raca,
      idade: pet.idade,
      porte: pet.porte,
      sexo: pet.sexo,
      imagem: preview,
      descricao: pet.descricao,
      adotado: false
    };

    const petsSalvos = JSON.parse(localStorage.getItem("pets")) || [];
    petsSalvos.push(novoPet);
    localStorage.setItem("pets", JSON.stringify(petsSalvos));

    alert("Pet cadastrado com sucesso 🐾");

    setPet({
      nome: "",
      raca: "",
      idade: "",
      porte: "",
      sexo: "",
      descricao: ""
    });
    setPreview("");
  }

  return (
    <div className="adotar-container">
      <h2 className="titulo-pet">Cadastrar Pet para Adoção</h2>

      <form className="form-adocao" onSubmit={handleSubmit}>

        <input
          type="text"
          name="nome"
          placeholder="Nome do pet"
          value={pet.nome}
          onChange={handleChange}
        />

        <input
          type="text"
          name="raca"
          placeholder="Raça"
          value={pet.raca}
          onChange={handleChange}
        />

        <input
          type="text"
          name="idade"
          placeholder="Idade (ex: 2 anos)"
          value={pet.idade}
          onChange={handleChange}
        />

        <input
          type="text"
          name="porte"
          placeholder="Porte (Pequeno, Médio, Grande)"
          value={pet.porte}
          onChange={handleChange}
        />

        <input
          type="text"
          name="sexo"
          placeholder="Sexo"
          value={pet.sexo}
          onChange={handleChange}
        />

        <input
          type="file"
          accept="image/*"
          onChange={handleFoto}
        />

        {preview && (
          <img
            src={preview}
            alt="Preview do pet"
            style={{ width: "100%", borderRadius: "8px" }}
          />
        )}

        <textarea
          name="descricao"
          placeholder="Fale um pouco sobre o pet"
          value={pet.descricao}
          onChange={handleChange}
        />

        <button type="submit">Cadastrar Pet</button>
      </form>
    </div>
  );
}
