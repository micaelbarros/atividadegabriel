import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

function App() {
  const [tarefas, setTarefas] = useState([]);
  const [input, setInput] = useState("");

  function adicionarTarefa() {
    if (input.trim() !== "") {
      setTarefas([...tarefas, input]);
      setInput("");
    }
  }

  function removerTarefa(indexRemover) {
    const novaLista = tarefas.filter((_, index) => index !== indexRemover);
    setTarefas(novaLista);
  }

  return (
    <div className="app-bg d-flex align-items-center justify-content-center">
      <div className="card shadow-lg p-4 todo-card">
        <h2 className="text-center mb-4">Lista de Tarefas</h2>

        <div className="input-group mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Digite uma tarefa"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button className="btn btn-success" onClick={adicionarTarefa}>
            Adicionar
          </button>
        </div>

        <ul className="list-group">
          {tarefas.map((tarefa, index) => (
            <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
              {tarefa}
              <button className="btn btn-danger btn-sm" onClick={() => removerTarefa(index)}>
                Remover
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;