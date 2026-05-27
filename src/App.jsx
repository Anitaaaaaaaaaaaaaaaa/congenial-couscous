import { useEffect, useState } from "react";
import "./App.css";

function App() {
  // useState

  // 1. Contador
  const [contador, setContador] = useState(0);

  // 2. Curtidas
  const [curtidas, setCurtidas] = useState(0);

  // 3. Mostrar/Ocultar
  const [mostrarMensagem, setMostrarMensagem] = useState(false);

  // 4. Troca de cor
  const [temaEscuro, setTemaEscuro] = useState(false);

  // 5. Campo de nome
  const [nome, setNome] = useState("");

  // useEffect

  // 1. Atualizar título da página
  useEffect(() => {
    document.title = `Contador: ${contador}`;
  }, [contador]);

  // 2. Mensagem no console
  useEffect(() => {
    console.log("Estado do nome mudou");
  }, [nome]);

  // 3. Simular carregamento
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setCarregando(false);
    }, 3000);
  }, []);

  return (
    <div
      className="container"
      style={{
        backgroundColor: temaEscuro ? "#222" : "#f4f4f4",
        color: temaEscuro ? "#fff" : "#000",
      }}
    >
      <h1>Atividades React - useState e useEffect</h1>

      {/* 1. Contador */}
      <section>
        <h2>1. Contador</h2>

        <button onClick={() => setContador(contador + 1)}>+</button>

        <button
          onClick={() => {
            if (contador > 0) {
              setContador(contador - 1);
            }
          }}
        >
          -
        </button>

        <p>Número: {contador}</p>
      </section>

      {/* 2. Like Instagram */}
      <section>
        <h2>2. Like do Instagram</h2>

        <p>❤️ Curtidas: {curtidas}</p>

        <button onClick={() => setCurtidas(curtidas + 1)}>
          Curtir
        </button>

        <button
          onClick={() => {
            if (curtidas > 0) {
              setCurtidas(curtidas - 1);
            }
          }}
        >
          Descurtir
        </button>
      </section>

      {/* 3. Mostrar/Ocultar */}
      <section>
        <h2>3. Mostrar/Ocultar Texto</h2>

        <button
          onClick={() =>
            setMostrarMensagem(!mostrarMensagem)
          }
        >
          {mostrarMensagem
            ? "Ocultar mensagem"
            : "Mostrar mensagem"}
        </button>

        {mostrarMensagem && (
          <p>Olá! Essa mensagem apareceu.</p>
        )}
      </section>

      {/* 4. Troca de Cor */}
      <section>
        <h2>4. Troca de Cor</h2>

        <button onClick={() => setTemaEscuro(!temaEscuro)}>
          Trocar tema
        </button>
      </section>

      {/* 5. Campo de Nome */}
      <section>
        <h2>5. Campo de Nome</h2>

        <input
          type="text"
          placeholder="Digite seu nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <p>Seja bem-vindo {nome}</p>
      </section>

      {/* useEffect */}
      <section>
        <h2>useEffect - Carregamento</h2>

        {carregando ? (
          <p>Carregando...</p>
        ) : (
          <p>Bem-vindo!</p>
        )}
      </section>
    </div>
  );
}

export default App;