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
    <label htmlFor="count" className="text-white text-xl ">How many cards?</label>
    <input
      type="number"
      className="bg-white mb-5"
      value={count}
      onChange={(e) => setCount(e.target.value === '' ? '' : Number(e.target.value))}
      />
    <label htmlFor="words" className="text-white text-xl">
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