import {useState, useEffect} from 'react';

function RockPaperScissors(props) {
    const choices = ['✌️','✊','✋']
    const [myChoice, setMyChoice] = useState(null)
    const [comChoice, setComChoice] = useState(null)
    const [result, setResult] = useState("")

    const handlerChoice = (e) =>{
         console.log("선택된 항목 ", e.target.innerText);

         if (e.target.innerText == "✌️") setMyChoice(0);
         else if (e.target.innerText == "✊") setMyChoice(1);
         else if (e.target.innerText == "✋") setMyChoice(2);

         const comRandom = Math.floor(Math.random() * 3)
         setComChoice (comRandom);
    };

    useEffect( () => {
        if (myChoice === comChoice) setResult("무승부");
        else if (
            (myChoice === 0 && comChoice === 2) ||
            (myChoice === 1 && comChoice === 0) ||
            (myChoice === 2 && comChoice === 1)
        ) setResult ("승리");
        else setResult("패배");
    } ,[myChoice, comChoice])

    return (
        <div>
            <h2>가위바위보 게임</h2>
            <p>나 : {choices[myChoice]} </p>
            <p>컴퓨터 : {choices[comChoice]} </p>
            <p>결과 : {result} </p>
            {choices.map( (item) => {
                return <button onClick={handlerChoice}> {item} </button>
            })}
        </div>
    );
}

export default RockPaperScissors;