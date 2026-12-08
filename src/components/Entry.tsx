type EntryProps = {
  words: string;
  count: number | '';
  title: string;
  freeSquare: string;
  setCount: (value: number | '') => void;
  setWords: (value: string) => void;
  setTitle: (value: string) => void;
  setFreeSquare: (value: string) => void;
  buildBoard: () => void;
}

function Entry({words, count, title, freeSquare, setWords,setCount, setTitle, setFreeSquare, buildBoard}: EntryProps) {
  return (
   <div className="flex flex-col gap-2 w-full">
    <label htmlFor="title" className="text-white text-l md:text-xl">Card title</label>
    <input
      type="text"
      className="bg-white mb-5 rounded-md p-2"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      />
    <label htmlFor="count" className="text-white text-l md:text-xl ">How many cards?</label>
    <input
      type="number"
      className="bg-white mb-5 rounded-md p-1"
      value={count}
      onChange={(e) => setCount(e.target.value === '' ? '' : Number(e.target.value))}
      />
    <label htmlFor="title" className="text-white text-l md:text-xl">Set a Free Square</label>
    <input
      type="text"
      className="bg-white mb-5 rounded-md p-2"
      value={freeSquare}
      onChange={(e) => setFreeSquare(e.target.value)}
      />
    <label htmlFor="words" className="text-white text-l md:text-xl">
      Drop in your words (one per line)
    </label>
    <textarea
      name="words"
      id="words"
      className="bg-white w-full min-h-80 rounded-md p-3 mb-5 "
      value={words}
      onChange={(e) => setWords(e.target.value)}
    />
    <button
      onClick={buildBoard}
      className="bg-primary hover:bg-primary/80 text-white rounded-md p-2 cursor-pointer transition-colors duration-200"      >
        Create your cards
    </button>
  </div>
  )
}

export default Entry;