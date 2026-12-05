import { useState } from 'react'
import Header from './components/Header'
import Entry from './components/Entry'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import './App.css'

function App() {
  const [words, setWords] = useState<string>('');
  const [boardWords, setBoardWords] = useState<string[]>([]);

 function buildBoard() {
  const wordList = words.split('\n').map(word => word.trim()).filter(Boolean)

  console.log('word', wordList);

  let randomList =[];

  while(wordList.length) {
    const randomIndex = Math.floor(Math.random() * wordList.length)

    let word = wordList.splice(randomIndex, 1);
    randomList.push(word[0]);
  }
  console.log('rando', randomList)
  setBoardWords(randomList)

 }

  return (
    <>
      <section className="min-h-screen flex flex-col items-center justify-center bg-gray-950">
        <main className="w-full max-w-[1000px] mx-auto">
          <Header title="That's a Bingo!" />
            <Entry words={words} setWords={setWords} buildBoard={buildBoard} />
          <div>
            {boardWords.length > 0 && (
              <div className="grid grid-cols-5 gap-2">
                {boardWords.map((word, index) => (
                  <div
                    key={index}
                    className="aspect-square flex items-center justify-center bg-white rounded-lg p-2 text-center font-bold"
                  >
                    {word}
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </section>

    </>
  )
}

export default App
