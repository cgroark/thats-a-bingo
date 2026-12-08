import Board from "./Board";

type AllBoardsProps = {
  allBoards: string[][];
  freeSquare?: string;
}

function AllBoards({allBoards, freeSquare}: AllBoardsProps) {
  return (
    <div>
      {allBoards.length > 0 && (
        <div className="grid grid-cols-1 gap-5 my-5">
          {allBoards.map((board, index) => (
            <div key={index}>
              <Board boardWords={board} size="small" freeSquare={freeSquare}/>
            </div>
          ))}
        </div>
      )}
    </div>

  )
}

export default AllBoards;