import { useState } from 'react'
import './App.css'
import alunos from './data/alunos.json'
import Aluno from './components/Aluno/Aluno'

function App() {

  const [filtro, setFiltro] = useState("todos") /* useState controla qual tipo de lista será exibida na tela */ 

  const alunosFiltrados =
    filtro === "cc"
      ? alunos.filter((aluno) => aluno.curso === "Ciência da Computação") /* tipo um if else, se o filtro for "cc" filtra apenas os alunos de Ciência da Computação, caso contrário mostra todos os alunos */ 
      : alunos

  return (
    <>
      <h1>Lista de Alunos</h1>

      <button onClick={() => setFiltro("todos")}> {/* quando o usuario clica no botão o setFiltro altera o estado e atualiza a interface automaticamente */}
        Mostrar Todos os Alunos
      </button>
      <button onClick={() => setFiltro("cc")}>
        Mostrar Apenas os da Ciência da Computação
      </button>

      <h2>Total: {alunosFiltrados.length}</h2> {/* a propriedade length exibe o total de alunos após a aplicação do filtro */}

      {alunosFiltrados.map((aluno, index) => ( /*método map para percorrer o array de alunos filtrados e aparecer na tela automaticamente (renderizar) um componente Aluno para cada item da lista */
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