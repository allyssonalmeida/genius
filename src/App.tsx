import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [isRunning, setIsRunning] = useState(false);
  const [activeNote, setActiveNote] = useState<number | null>(null)
  const [count, setCount] = useState(0)
  const [gameList, setGameList] = useState<number[]>([])

  const start = () => {
    setTimeout(() => {
      setIsRunning(true);
      step()
    }, 500)
  };

  useEffect(() => {
      const playList = async () => {
    for (const i of gameList) {
      setActiveNote(i)
      await playNote(i)
      setActiveNote(null)
    }
    }

    playList()
  }, [gameList])

  useEffect(() => {
    console.log('count: ', count)
  }, [count])

  const notes = [
    261.63,
    293.66,
    329.63,
    392.00
  ]
  


  const step = async () => {
    setCount(0)
    const n = Math.floor(Math.random() * 4)
    setGameList((prev) => [...prev, n])

    console.log('gameList', gameList)

  };

  function playNote(note: number, duration = 0.5) {
    return new Promise<void>((resolve) => {

      const newDuration = gameList.length > 10 ? 0.25 : duration
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      osc.type = "sine"; // onda senoidal
      osc.frequency.value = notes[note]; // Hz

      osc.connect(ctx.destination);

      osc.onended = (ev) => {
        console.log('ev:', ev);
        resolve();
      };

      osc.start();
      osc.stop(ctx.currentTime + newDuration);
    });
  }

  const addNote = async (n: number) => {
      console.clear()
      console.log('n: ', n)
      console.log('gameList: ', gameList)
      console.log(`${gameList[count]} === ${n}: `, gameList[count] === n)
      if (gameList[count] === n) {
        await playNote(n)
        setCount((prev) => prev + 1)
        if (gameList.length === count + 1) {
          console.log('new step')
          step()
        }
      } else {
        console.log('perdeu mané')
        setGameList([])
        setCount(0)
        setIsRunning(false)
      }
  }


  return (
    <>
      <main className="grid">
        <button
          className={`button ${activeNote === 0 ? "bg-blue-700": "bg-blue-500"}`}
          onClick={() => addNote(0)}
        />
        <button
          className={`button  ${activeNote === 1 ? "bg-lime-700": "bg-lime-500"}`}
          onClick={() => addNote(1)}
        />
        <button
          className={`button ${activeNote === 2 ? "bg-yellow-700": "bg-yellow-500"}`}
          onClick={() => addNote(2)}
        />
        <button
          className={`button ${activeNote === 3 ? "bg-rose-700": "bg-rose-500"}`}
          onClick={() => addNote(3)}
        />
      </main>

      {!isRunning && (
        <div className="absolute top-0 left-0 w-full min-h-screen bg-black/60 flex items-center justify-center">
          <button
            className="p-4 bg-red-500 hover:bg-red-700 cursor-pointer text-white w-60 rounded-lg font-bold text-2xl"
            onClick={start}
          >
            Preen Enter to Start
          </button>
        </div>
      )}
    </>
  );
}

export default App;
