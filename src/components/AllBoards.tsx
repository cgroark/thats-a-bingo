import Board from "./Board";

type AllBoardsProps = {
  allBoards: string[][]
}

function AllBoards({allBoards}: AllBoardsProps) {
  return (
    <div>
      {allBoards.length > 0 && (
        <div>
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