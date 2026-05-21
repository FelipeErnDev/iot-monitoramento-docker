import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [sensores, setSensores] = useState([]);
  const [nome, setNome] = useState("");
  const [localizacao, setLocalizacao] = useState("");
  const [temperatura, setTemperatura] = useState("");

  async function carregarSensores() {
    const response = await axios.get("http://localhost:3000/sensores");
    setSensores(response.data);
  }

  async function cadastrarSensor(e) {
    e.preventDefault();

    await axios.post("http://localhost:3000/sensores", {
      nome,
      localizacao,
      temperatura,
    });

    setNome("");
    setLocalizacao("");
    setTemperatura("");

    carregarSensores();
  }

  useEffect(() => {
    carregarSensores();
  }, []);

  return (
    <div
      style={{
        padding: 20,
        fontFamily: "Arial",
        maxWidth: 600,
        margin: "0 auto",
      }}
    >
      <h1>Sistema de Monitoramento de Sensores IoT</h1>

      <form
        onSubmit={cadastrarSensor}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 10,
          marginBottom: 20,
        }}
      >
        <input
          placeholder="Nome do Sensor"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

        <input
          placeholder="Localização"
          value={localizacao}
          onChange={(e) => setLocalizacao(e.target.value)}
          required
        />

        <input
          placeholder="Temperatura"
          value={temperatura}
          onChange={(e) => setTemperatura(e.target.value)}
          required
        />

        <button type="submit">Cadastrar Sensor</button>
      </form>

      <hr />

      <h2>Sensores Monitorados</h2>

      {sensores.length === 0 ? (
        <p>Nenhum sensor cadastrado.</p>
      ) : (
        sensores.map((sensor) => (
          <div
            key={sensor.id}
            style={{
              border: "1px solid #ccc",
              padding: 10,
              marginTop: 10,
              borderRadius: 5,
            }}
          >
            <p>
              <strong>Sensor:</strong> {sensor.nome}
            </p>

            <p>
              <strong>Localização:</strong> {sensor.localizacao}
            </p>

            <p>
              <strong>Temperatura:</strong> {sensor.temperatura}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default App;
