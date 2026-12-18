import { useState } from 'react'
import Header from './components/Header'
import Entry from './components/Entry'
import Board from './components/Board'
import { downloadPDF } from './utils/downloadPDF'
import BoardsDrawer from './utils/BoardsDrawer'
// import ArcadeBanner from './components/ArcadeBanner'
import './App.css'

function App() {
  const [words, setWords] = useState<string>('');
  const [title, setTitle] = useState<string>('');
  const [freeSquare, setFreeSquare] = useState<string>('');
  const [count, setCount] = useState<number | ''>(1);
  const [allBoards, setAllBoards] = useState<string[][]>([]);

  function buildSingleBoard() {
    const wordList = words.split('\n').map(word => word.trim()).filter(Boolean);

    const randomList: string[] = [];
    while(wordList.length  && randomList.length < 25) {
      const randomIndex = Math.floor(Math.random() * wordList.length)
      const word = wordList.splice(randomIndex, 1);

      randomList.push(word[0]);
    }
    return randomList;
  }

  function buildBoard() {
    if (count === '' || count < 1) return;
    const boards: string[][] = [];

    let remaining = Number(count);

    while (remaining > 0) {
      boards.push(buildSingleBoard());
      remaining--;
    }

    setAllBoards(boards);
  }

  return (
    <>
    <div className="font-body">
      <div className="md:bg-primary md:p-2">
        <section className="min-h-screen flex flex-col items-center bg-background rounded-none md:rounded-xl">
          {/* <ArcadeBanner /> */}
          <Header title="It's a Bingo"/>
          <main className="w-full max-w-[1000px] mx-auto p-2">
            {/* <Header title="That's a Bingo!" /> */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-5 items-start">
              <div className="p-5 bg-tertiary rounded-xl mt-7">
                <Entry
                  words={words} setWords={setWords}
                  count={count} setCount={setCount}
                  title={title} setTitle={setTitle}
                  freeSquare={freeSquare} setFreeSquare={setFreeSquare}
                  buildBoard={buildBoard} />
              </div>
              <div className="p-3 bg-secondary rounded-xl mt-7">
                <Board title={title} freeSquare={freeSquare} boardWords={allBoards[0] ?? []}/>
                {allBoards.length > 0 && (
                  <div className="grid grid-cols-2 gap-5 my-5">
                    <button
                      onClick={() => downloadPDF(allBoards, title, freeSquare)}
                      disabled={allBoards.length === 0}
                      className="w-full bg-tertiary hover:bg-tertiary/80 text-white py-2 rounded-md cursor-pointer transition-colors duration-200"
                    >
                      Download {count} {count === 1 ? 'Card' : 'Cards'}
                    </button>
                    <BoardsDrawer allBoards={allBoards} title={title} freeSquare={freeSquare} />
                  </div>
                )}
              </div>

            </div>
        </main>
      </section>
      </div>
    </div>
    </>
  )
}

export default App
