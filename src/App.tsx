import { useState } from 'react'
import Header from './components/Header'
import Entry from './components/Entry'
import Board from './components/Board'
import AllBoards from './components/AllBoards'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import './App.css'

function App() {
  const [words, setWords] = useState<string>('');
  const [count, setCount] = useState<number | ''>('');
  const [boardWords, setBoardWords] = useState<string[]>([]);
  const [allBoards, setAllBoards] = useState<string[][]>([]);

  function buildSingleBoard() {
    const wordList = words.split('\n').map(word => word.trim()).filter(Boolean);

    const randomList: string[] = [];
    while(wordList.length) {
      const randomIndex = Math.floor(Math.random() * wordList.length)
      const word = wordList.splice(randomIndex, 1);

      randomList.push(word[0]);
    }
    console.log('rando', randomList)
    return randomList;
  }

  function buildBoard() {
    const boards: string[][] = [];

    const boardCount = count === '' ? 0 : count;

    let remaining = boardCount;

    while (remaining > 0) {
      boards.push(buildSingleBoard());
      remaining--;
    }

    setAllBoards(boards);
    console.log('all', boards);
  }

  return (
    <>
      <section className="min-h-screen flex flex-col items-center justify-center bg-gray-950">
        <main className="w-full max-w-[1000px] mx-auto">
          <Header title="That's a Bingo!" />
          <Entry
            words={words} setWords={setWords}
            count={count} setCount={setCount}
            buildBoard={buildBoard} />
          <AllBoards allBoards={allBoards}/>
        </main>
      </section>

    </>
  )
}

export default App
