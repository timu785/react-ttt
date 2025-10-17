import {useState} from "react"
import './App.css';
import { Board } from './components/Board';

function App() {
  const [list, setList]=useState(["", "", "", "", "", "", "", "", ""]);
  const [turn, setTurn]=useState("X");
  const [step,setStep]=useState(1);

  function click(index) {
    const sl=[...list];
    sl[index]=turn;
    setList([...sl]);

    let ss = step;
    ss++;
    setStep(ss);

    if (turn=="X"){
      setTurn("O");
    }else{
      setTurn("X");
    }
  }

  return (
    <main>
      <Board list={list} click={click}/>
    </main>
  );
}

export default App;
