

const Header = () => {
    return (
        <header id="inicio" className="cabecalho">
            <div className="marca">
                <img
                    src="https://raw.githubusercontent.com/lucynunes-hub/inicial/main/imagens/logo.png"
                    alt="Patinha da Dog Shop"
                />
                <h1>Dog Shop</h1>
            </div>

            <nav className="menu">
                <a href="#inicio">Início</a>
                <a href="#sobre">Sobre</a>
                <a href="#servicos">Serviços</a>
                <a href="#produtos">Produtos</a>
                <a href="#contato">Contato</a>
            </nav>
        </header>
    );
};

export default Header;
