import { useState } from 'react'
import './App.css'
import alunos from './data/alunos.json'
import Aluno from './components/Aluno/Aluno'

function App() {

  const [filtro, setFiltro] = useState("todos")

  const alunosFiltrados =
    filtro === "cc"
      ? alunos.filter((aluno) => aluno.curso === "Ciência da Computação")
      : alunos

  return (
    <>
      <h1>Lista de Alunos</h1>

      <button onClick={() => setFiltro("todos")}>
        Mostrar Todos os Alunos
      </button>

      <button onClick={() => setFiltro("cc")}>
        Mostrar Apenas os da Ciência da Computação
      </button>

      <h2>Total: {alunosFiltrados.length}</h2>

      {alunosFiltrados.map((aluno, index) => (
        <Aluno
          key={index}
          nome={aluno.nome}
          idade={aluno.idade}
          curso={aluno.curso}
        />
      ))}
    </>
  )
}

export default App





















































{/*import './App.css'
import AlunoCard from './components/AlunoCard/AlunoCard'

function App() {
  return (
    <>
      <AlunoCard 
      nome= "Renato" 
      idade= {36} 
      curso= "Especialização em Engenharia DevOps"
      />

      <AlunoCard 
      nome= "José Mateus" 
      idade= {40} 
      curso= "Especialização em Gestão Escolar"
      />

      <AlunoCard 
      nome= "Pedro Roque" 
      idade= {17} 
      curso= "Técnico em Desenvolvimento de Sistemas"/>
     </>

  )
}

export default App */}