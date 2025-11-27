export const GameHeader = ({ score, moves }) => {
  return (
    <div className="game-header">
      <h1> Memory Card game</h1>
      <div className="stats">
        <div className="stat-item">
          <span className="state-label">
            Score:<span className="state-value"> {score}</span>
          </span>
        </div>
        <div className="stat-item">
          <span className="state-label">
            Moves:<span className="state-value"> {moves}</span>
          </span>
        </div>
      </div>
    </div>
  );
};
