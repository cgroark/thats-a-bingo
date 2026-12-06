type BoardProps = {
  boardWords: string[];
}
function Board({boardWords}: BoardProps) {
  return (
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
  )
}

export default Board;