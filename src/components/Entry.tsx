type EntryProps = {
  words: string;
  setWords: (value: string) => void;
  buildBoard: () => void;
}

function Entry({words, setWords, buildBoard}: EntryProps) {
  return (
   <div className="flex flex-col gap-2 w-full">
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