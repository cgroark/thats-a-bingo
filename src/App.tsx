import { useState } from 'react'
import Header from './components/Header'
import Entry from './components/Entry'
import Board from './components/Board'
import { downloadPDF } from './utils/downloadPDF'
import BoardsDrawer from './utils/BoardsDrawer'
import AllBoards from './components/AllBoards'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import './App.css'

function App() {
  const [words, setWords] = useState<string>('');
  const [count, setCount] = useState<number>(1);
  const [boardWords, setBoardWords] = useState<string[]>([]);
  const [allBoards, setAllBoards] = useState<string[][]>([]);

  function buildSingleBoard() {
    const wordList = words.split('\n').map(word => word.trim()).filter(Boolean);

    const randomList: string[] = [];
    while(wordList.length  && randomList.length < 25) {
      const randomIndex = Math.floor(Math.random() * wordList.length)
      const word = wordList.splice(randomIndex, 1);

      randomList.push(word[0]);
    }
    console.log('rando', randomList)
    return randomList;
  }

  function buildBoard() {
    const boards: string[][] = [];

    const boardCount = count;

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
      <section className="min-h-screen flex flex-col items-center pt-10 bg-background">
        <main className="w-full max-w-[1000px] mx-auto">
          <Header title="That's a Bingo!" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-5">
            <div>
              <Entry
                words={words} setWords={setWords}
                count={count} setCount={setCount}
                buildBoard={buildBoard} />
              {/* <AllBoards allBoards={allBoards}/> */}
            </div>
            <div className="mt-7">
              <Board boardWords={allBoards[0] ?? []}/>
              {allBoards.length > 0 && (
                <div className="grid grid-cols-2 gap-5 my-5">
                  <button
                    onClick={() => downloadPDF(allBoards)}
                    disabled={allBoards.length === 0}
                    className="w-full bg-secondary hover:bg-secondary/80 disabled:opacity-50 text-white font-bold py-2 rounded-lg"
                  >
                    Download {count} {count === 1 ? 'Card' : 'Cards'}
                  </button>
                  {/* <button
                    onClick={() => downloadPDF(allBoards)}
                    disabled={allBoards.length === 0}
                    className="w-full bg-secondary hover:bg-secondary/80 disabled:opacity-50 text-white font-bold py-2 rounded-lg"
                  >
                    View All
                  </button> */}
                  <BoardsDrawer allBoards={allBoards} />
                </div>
              )}
            </div>

          </div>
        </main>
      </section>

    </>
  )
}

export default App
