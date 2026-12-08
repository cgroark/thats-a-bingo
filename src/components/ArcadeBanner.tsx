function ArcadeBanner() {
  const balls = [
    { text: 'B', className: 'ball-one' },
    { text: '25', className: 'ball-two' },
    { text: '7', className: 'ball-three' },
    { text: '13', className: 'ball-four' },
    { text: '★', className: 'ball-five' },
    { text: '42', className: 'ball-six' },
    { text: '🎬', className: 'ball-seven' },
    { text: '9', className: 'ball-eight' },
    { text: '★', className: 'ball-nine' },
  ];

  return (
    <div className="arcade-banner">
      <div className="arcade-content">
        {balls.map((ball) => (
          <div
            key={ball.className}
            className={`arcade-ball ${ball.className}`}
          >
            {ball.text}
          </div>
        ))}

        <div className="arcade-title">
          <h1 className="arcade-main font-display">That's a bingo!</h1>
        </div>
      </div>
    </div>
  );
}

export default ArcadeBanner;