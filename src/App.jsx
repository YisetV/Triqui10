import { useState } from "react";

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);

  const handleClick = (index) => {
    if (board[index] || calculateWinner(board)) return;

    const newBoard = [...board];
    newBoard[index] = isXTurn ? "X" : "O";
    setBoard(newBoard);
    setIsXTurn(!isXTurn);
  };

  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let [a, b, c] of lines) {
      if (
        squares[a] &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ) {
        return squares[a];
      }
    }
    return null;
  };

  const winner = calculateWinner(board);
  const isDraw = !winner && board.every((square) => square !== null);

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXTurn(true);
  };

  return (
    <div style={styles.container}>
      <h1>Triqui 🎮</h1>
      <h2>
        {winner
          ? `Ganador: ${winner}`
          : isDraw
          ? "Empate 😮"
          : `Turno: ${isXTurn ? "X" : "O"}`}
      </h2>

      <div style={styles.board}>
        {board.map((value, index) => (
          <button
            key={index}
            style={styles.square}
            onClick={() => handleClick(index)}
          >
            {value}
          </button>
        ))}
      </div>

      <button style={styles.reset} onClick={resetGame}>
        Reiniciar 🔄
      </button>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "40px",
    fontFamily: "Arial",
  },
  board: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 100px)",
    gap: "5px",
    justifyContent: "center",
    margin: "20px 0",
  },
  square: {
    width: "100px",
    height: "100px",
    fontSize: "2rem",
    fontWeight: "bold",
    cursor: "pointer",
  },
  reset: {
    padding: "10px 20px",
    fontSize: "1rem",
    cursor: "pointer",
  },
};

export default App;