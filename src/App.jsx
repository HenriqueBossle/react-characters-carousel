import { useState, useEffect } from 'react'
import './App.css'
import Card from './components/Card'
import api from './api'


 
function App() {

  const [index, setIndex] = useState(0)
  const [characters, setCharacters] = useState([])
  const [loading, setLoading] = useState(true);
  

    useEffect(() => {
        const requestAPI = async () => {
        try{
            const response = await api.get('/characters/');
            setCharacters(response.data.data)
        } catch(error){
            console.error("Erro em trazer personagens:", error.response.data);
        }finally {
            setLoading(false);
        }
    }
        requestAPI()
    },[])

  function nextHandle(){
    setIndex(index == characters.length - 1 ? 0 : index + 1)
  }

  function previousHandle(){
    setIndex(index == 0 ? characters.length - 1 : index - 1)
  }

  if (characters.length === 0) {
    return <p>Carregando...</p>
  }



  return (
    <>
      <Card data={characters[index]}
      numPage={index + 1}
      numTotal={characters.length}
      nextHandle={nextHandle}
      previousHandle={previousHandle}/>
    </>
  )
}

export default App
