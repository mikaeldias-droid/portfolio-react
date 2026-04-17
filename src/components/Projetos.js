function Projetos() {

  const projetos = [
    { nome: "Projeto 1", descricao: "Meu primeiro projeto" },
    { nome: "Projeto 2", descricao: "Outro projeto simples" }
  ];

  return (
    <div>
      <h2>Meus Projetos</h2>

      {projetos.map((p, i) => (
        <div key={i}>
          <h3>{p.nome}</h3>
          <p>{p.descricao}</p>
        </div>
      ))}

    </div>
  );
}

export default Projetos;