import './App.css';
import Card from './Card';
import {useState} from 'react';
import SinInput from './sinInput';

function App() {
    const [free, setFree] = useState(30)
    const getRandomAngle = () => {
      return Math.floor(Math.random() * free) + 1;
    };

    const [score, setScore] = useState(0);
    const [best, setBest] = useState(0);
    const [time, setTime] = useState(0);
    const [angle, setAngle] = useState(getRandomAngle());
    const [correctValue, setCorrectValue] = useState(null);
    const [showCorrect, setShowCorrect] = useState(false);

    const handleAdd = () => {
        setScore((prev) => {
            const newScore = prev + 1;
            setBest((b) => Math.max(b, newScore));
            return newScore;
        });
        setAngle(getRandomAngle());
    };

    const handleReset = () => {
      setCorrectValue(Math.sin(angle * Math.PI / 180).toFixed(4));
      setShowCorrect(true);

      setTimeout(() => setShowCorrect(false), 1500);

      setScore(0);
      setTime(0);
      setAngle(getRandomAngle());
    };

    const handleTime = () => {
      setTime((prev) => prev + 0.016);
    };

    return (
      <div>
        <div className="container">
            <Card label="Streak:" value={score} id="wynik" />
            <Card label="Max Streak" value={best} id="najlepszy" />
            <Card label="Time" value={time.toFixed(2)} id="czas" />
        </div>
        {showCorrect && (
          <p style={{
            position: 'absolute',
            color: 'red',
            left: '50%',
            top: '20%',
            transform: 'translate(-50%, -20%)',
            fontSize: '48px'
          }}>
            {correctValue}
          </p>
        )}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh', fontSize: '48px', gap: "100px" }}> 
            <p>sin({angle}°)</p> <p>=</p> <SinInput value={angle} onCorrect={handleAdd} onWrong={handleReset} onTime={handleTime} />
        </div>
        <div>
          Set the bound:<input type="slider" max="90" min="2" value="30" onChange={(e) => {setFree(e.target.value)}} style={{position: "absolute", left: "90%", top: "95%"}}></input>
        </div>
      </div>
    );
}

export default App;
