import { useState, useEffect } from "react";

export default function Avaliacoes() {

    const [nome, setNome] = useState("");
    const [texto, setTexto] = useState("");

    // Inicializa os comentários a partir do LocalStorage
    const [comentarios, setComentarios] = useState(() => {
        const comentariosSalvos = localStorage.getItem("comentarios");
        return comentariosSalvos ? JSON.parse(comentariosSalvos) : [];
    });

    // Salva no LocalStorage sempre que a lista mudar
    useEffect(() => {
        localStorage.setItem("comentarios", JSON.stringify(comentarios));
    }, [comentarios]);

    const handleSubmit = () => {
        if (!nome.trim() || !texto.trim()) {
            alert("Preencha nome e comentário!");
            return;
        }

        const novoComentario = {
            nome,
            texto,
            data: new Date().toLocaleString("pt-BR")
        };

        setComentarios([...comentarios, novoComentario]);

        // Limpa campos
        setNome("");
        setTexto("");
    };

    return (
        <div className="avaliacao">
            <h3>Deixe sua avaliação aqui</h3>

            <input
                type="text"
                placeholder="Digite seu nome..."
                value={nome}
                onChange={(e) => setNome(e.target.value)}
            />

            <textarea
                placeholder="Escreva sua avaliação..."
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
            />

            <button onClick={handleSubmit}>Enviar</button>

            <hr />

            <h3>Comentários:</h3>

            <div className="lista-comentarios">
                {comentarios.length === 0 && <p>Seja o primeiro a comentar!</p>}

                {comentarios.map((cmt, index) => (
                    <div key={index} className="comentario">
                        <strong>{cmt.nome}</strong> — <small>{cmt.data}</small>
                        <p>{cmt.texto}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
