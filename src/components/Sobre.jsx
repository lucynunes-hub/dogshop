
const Sobre = () => {
    return (
        <section id="sobre" className="secao apresentacao">
            <div>
                <p className="subtitulo">Bem-vindo à Dog Shop</p>
                <h2>Tudo para o seu melhor amigo</h2>

                <p>
                    A Dog Shop é um pet shop especializado em produtos e serviços para
                    cachorros. Aqui, cada pet recebe atenção, cuidado e muito carinho.
                </p>

                <a className="botao" href="#produtos">
                    Conheça nossos produtos
                </a>
            </div>

            <img
                src="https://raw.githubusercontent.com/lucynunes-hub/inicial/main/imagens/logo.png"
                alt="Patinha da Dog Shop"
            />
        </section>
    );
};

export default Sobre;
