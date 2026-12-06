import Board from "./Board";

type AllBoardsProps = {
  allBoards: string[][]
}

function AllBoards({allBoards}: AllBoardsProps) {
  return (
    <div>
      {allBoards.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-5">
          {allBoards.map((board, index) => (
            <div key={index}>
              <Board boardWords={board} />
            </div>
          ))}
        </div>
      )}
    </div>

  )
}

export default AllBoards;