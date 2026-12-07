type BoardProps = {
  boardWords: string[];
  size?: 'normal' | 'small'
}
function Board({boardWords, size}: BoardProps) {
const fontSize = size === 'small'
  ? 'text-xs'
  : 'text-xs md:text-sm';
return (
    <>
      <div className="grid grid-cols-5 gap-px border-2 border-background bg-background">
        {Array.from({ length: 25 }).map((_, index) => (
          <div
            key={index}
            className={`min-h-24 min-w-0 flex items-center justify-center overflow-hidden bg-white p-1 text-center text-sm font-bold leading-tight break-words border-1 border-background [overflow-wrap:anywhere] ${fontSize}`}
          >
            {boardWords ? boardWords[index] : ''}
          </div>
        ))}
      </div>
    </>
  )
}

export default Board;