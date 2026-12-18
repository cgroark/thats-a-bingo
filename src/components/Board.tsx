
import { useEffect, useRef, useState } from 'react';

type BoardProps = {
  boardWords: string[];
  size?: 'normal' | 'small';
  title?: string;
  freeSquare?: string;
};

function Board({
  boardWords,
  size = 'normal',
  title,
  freeSquare,
}: BoardProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [fontSizes, setFontSizes] = useState<number[]>(
    Array(25).fill(size === 'small' ? 12 : 16)
  );

  const cellContents = Array.from({ length: 25 }, (_, index) =>
    index === 12 && freeSquare
      ? freeSquare
      : boardWords[index] ?? ''
  );

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const updateFontSizes = () => {
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      if (!context) return;

      // Actual available text width inside each cell
      const cellWidth = (grid.clientWidth - 4) / 5;
      const availableWidth = cellWidth - 12;

      const maxFont = size === 'small' ? 12 : 16;
      const minFont = size === 'small' ? 7 : 9;

      const family = getComputedStyle(grid).fontFamily;

      const newFontSizes = cellContents.map((text) => {
        if (!text.trim()) return maxFont;

        // Measure the longest word, not the whole phrase
        const longestWord = text
          .trim()
          .split(/\s+/)
          .reduce((longest, word) =>
            word.length > longest.length ? word : longest, ''
          );

        // Find the largest font size that fits
        let font = maxFont;

        while (font > minFont) {
          context.font = `700 ${font}px ${family}`;

          if (context.measureText(longestWord).width <= availableWidth) {
            break;
          }

          font--;
        }

        return font;
      });

      setFontSizes(newFontSizes);
    };

    updateFontSizes();

    const observer = new ResizeObserver(updateFontSizes);
    observer.observe(grid);

    return () => observer.disconnect();
  }, [boardWords, freeSquare, size]);

  const fontSize = size === 'small'
    ? 'text-xs'
    : 'text-xs md:text-sm';

  return (
    <>
      {boardWords.length > 0 && title && (
        <h2 className="text-center text-white text-xl mb-3 mt-1 break-words">
          {title}
        </h2>
      )}

      <div
        ref={gridRef}
        className="grid grid-cols-5 gap-px border-2 border-background bg-background"
      >
        {cellContents.map((cellContent, index) => (
          <div
            key={index}
            className={`min-h-24 min-w-0 flex items-center justify-center overflow-hidden bg-white p-1 text-center font-bold leading-tight whitespace-normal break-words border border-background ${fontSize}`}
            style={{
              fontSize: `${fontSizes[index]}px`,
            }}
          >
            {cellContent}
          </div>
        ))}
      </div>
    </>
  );
}

export default Board;
