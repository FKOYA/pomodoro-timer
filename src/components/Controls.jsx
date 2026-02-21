import './Controls.css'

function Controls({ isRunning, onStart, onPause, onReset, onSkip }) {
  return (
    <div className="controls-container">
      <div className="controls-buttons">
        {!isRunning ? (
          <button className="btn btn-start" onClick={onStart}>
            スタート
          </button>
        ) : (
          <button className="btn btn-pause" onClick={onPause}>
            一時停止
          </button>
        )}
        <button className="btn btn-reset" onClick={onReset}>
          リセット
        </button>
        <button className="btn btn-skip" onClick={onSkip}>
          スキップ
        </button>
      </div>
    </div>
  )
}

export default Controls
