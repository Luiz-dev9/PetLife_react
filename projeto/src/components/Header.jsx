import { useState } from "react"; 
import { useNavigate } from "react-router-dom"; 

export default function Header() {
    const navigate = useNavigate(); 
    // Estado para controlar a abertura/fechamento do menu
    const [isMenuOpen, setIsMenuOpen] = useState(false); 

    // Função para navegar e fechar o menu
    const handleNavigation = (path) => {
        navigate(path);
        setIsMenuOpen(false); // Fecha o menu após a navegação
    };

    // Função para alternar o estado do menu (abrir/fechar)
    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header>
            <h1>PetLife</h1>
            
            {/* Botão Hambúrguer - Visível apenas em mobile */}
            <button className="hamburger-button" onClick={toggleMenu} aria-expanded={isMenuOpen}>
                <span className="bar"></span>
                <span className="bar"></span>
                <span className="bar"></span>
            </button>

            {/* A nav terá uma classe que a esconde em mobile por padrão
                e a mostra quando isMenuOpen é true */}
            <nav className={`menu-mobile ${isMenuOpen ? 'open' : ''}`}>
                <button onClick={() => handleNavigation("/")}>Home</button>
                <button onClick={() => handleNavigation("/adotar")}>Adotar</button>
                <button onClick={() => handleNavigation("/avaliacoes")}>Avaliações</button>
                <button onClick={() => handleNavigation("/contato")}>Contato</button>
                <button onClick={() => handleNavigation("/adiciona")}>adiciona</button>
            </nav>
        </header>
    );
}