function ArcadeBanner() {
  return (
    <div className="arcade-banner">
      <div className="film-holes">
        <span>★</span>
        <span>●</span>
        <span>★</span>
        <span>●</span>
        <span>★</span>
      </div>

      <div className="arcade-content">
        <div className="arcade-ball ball-one">B</div>
        <div className="arcade-ball ball-two">25</div>

        <div className="arcade-title">
          <span className="arcade-kicker">LIGHTS • CAMERA • ACTION</span>
          <span className="arcade-main">THAT'S A BINGO!</span>
        </div>

        <div className="arcade-ball ball-three">7</div>
        <div className="arcade-ball ball-four">13</div>
      </div>

      <div className="film-holes bottom-holes">
        <span>●</span>
        <span>★</span>
        <span>●</span>
        <span>★</span>
        <span>●</span>
      </div>
    </div>
  );
}

export default ArcadeBanner;