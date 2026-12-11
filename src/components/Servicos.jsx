
const Servicos = () => {
    return (
        <section id="servicos" className="secao secao-cinza">
            <div className="titulo-secao">
                <p className="subtitulo">Cuidado e carinho</p>
                <h2>Nossos serviços</h2>
            </div>

            <div className="lista-cards">
                <div className="card-servico">
                    <span>🛁</span>
                    <h3>Banho</h3>
                    <p>Banho cuidadoso para deixar o cachorro limpo e cheiroso.</p>
                </div>

                <div className="card-servico">
                    <span>✂️</span>
                    <h3>Tosa</h3>
                    <p>Tosa feita com atenção ao conforto e ao bem-estar do pet.</p>
                </div>

                <div className="card-servico">
                    <span>🐾</span>
                    <h3>Cuidados básicos</h3>
                    <p>Cuidados simples com a higiene e a saúde do cachorro.</p>
                </div>
            </div>
        </section>
    );
};

export default Servicos;
