type BoardProps = {
  boardWords: string[];
}
function Board({boardWords}: BoardProps) {
  return (
    <>
      <div className="grid grid-cols-5 gap-px border-2 border-background bg-background">
        {Array.from({ length: 25 }).map((_, index) => (
          <div
            key={index}
            className="aspect-square min-h-0 min-w-0 flex items-center justify-center overflow-hidden bg-white p-2 text-center text-sm font-bold leading-tight break-words border-1 border-background"
          >
            {boardWords ? boardWords[index] : ''}
          </div>
        ))}
      </div>
    </>
  )
}

export default Board;