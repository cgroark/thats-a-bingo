type EntryProps = {
  words: string;
  count: number | '';
  setCount: (value: number | '') => void;
  setWords: (value: string) => void;
  buildBoard: () => void;
}

function Entry({words, count, setWords,setCount, buildBoard}: EntryProps) {
  return (
   <div className="flex flex-col gap-2 w-full">
    <label htmlFor="count" className="text-white">How many cards?</label>
    <input
      type="number"
      className="bg-white"
      value={count}
        onChange={(e) => setCount(e.target.value === '' ? '' : Number(e.target.value))}
      />
    <label htmlFor="words" className="text-white">
      Drop in your words (one per line)
    </label>
    <textarea
      name="words"
      id="words"
      className="bg-white w-full min-h-40 rounded-md p-3"
      value={words}
      onChange={(e) => setWords(e.target.value)}
    />
    <button
      onClick={buildBoard}
      className="bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-md p-3"
      >
        Build the Board
    </button>
  </div>
  )
}

export default Entry;