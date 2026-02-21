import './Timer.css'

function Timer({ minutes, seconds, isWork }) {
  return (
    <div className="timer-container">
      <div className={`timer-display ${isWork ? 'work' : 'break'}`}>
        <div className="time-text">
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </div>
        <div className="timer-label">
          {isWork ? '作業時間' : '休憩時間'}
        </div>
      </div>
    </div>
  )
}

export default Timer
