type BoardProps = {
  boardWords: string[];
  size?: 'normal' | 'small';
  title?: string;
  freeSquare?: string;
}
function Board({boardWords, size, title, freeSquare}: BoardProps) {
const fontSize = size === 'small'
  ? 'text-xs'
  : 'text-xs md:text-sm';
return (
    <>
      {boardWords.length > 0 && title && (
        <h2 className="text-center text-white text-xl mb-3 mt-1 break-words">{title}</h2>
      )}

      <div className="grid grid-cols-5 gap-px border-2 border-background bg-background">
        {Array.from({ length: 25 }).map((_, index) => (
          <div
            key={index}
            className={`min-h-24 min-w-0 flex items-center justify-center overflow-hidden bg-white p-1 text-center text-sm font-bold leading-tight border-1 border-background [overflow-wrap:anywhere] ${fontSize}`}
          >
            {boardWords ?
              index === 12 && freeSquare ? freeSquare
              :  boardWords[index] ?? ''
              : ''}
          </div>
        ))}
      </div>
    </>
  )
}

export default Board;