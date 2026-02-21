import { useState, useEffect, useRef } from 'react'
import Timer from './components/Timer'
import Controls from './components/Controls'
import './PomodoroTimer.css'

function PomodoroTimer() {
  const WORK_TIME = 25 * 60 // 25分
  const BREAK_TIME = 5 * 60 // 5分

  const [timeLeft, setTimeLeft] = useState(WORK_TIME)
  const [isRunning, setIsRunning] = useState(false)
  const [isWork, setIsWork] = useState(true)
  const [completedSessions, setCompletedSessions] = useState(0)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      // タイマー終了時の処理
      playSound()
      if (isWork) {
        setCompletedSessions((prev) => prev + 1)
        alert('お疲れ様でした！休憩時間です。')
        setIsWork(false)
        setTimeLeft(BREAK_TIME)
      } else {
        alert('休憩終了！次のセッションを始めましょう。')
        setIsWork(true)
        setTimeLeft(WORK_TIME)
      }
      setIsRunning(false)
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isRunning, timeLeft, isWork, WORK_TIME, BREAK_TIME])

  const playSound = () => {
    // ブラウザの通知音（簡易版）
    const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSiK0u/WhDQIGGS76+ekUhALT6Xh8LZkHAU7kt7zzHwuBiZ9zPLetlAfCVWu5O6rWhEKR6Df8r5sIAUnidHu14k3BhZiuOvnpFQQC06k4O+1YhsGPJLd8st9LAUmfsv8361RHws=')
    audio.play().catch(() => {
      // エラーは無視（自動再生がブロックされる場合がある）
    })
  }

  const handleStart = () => {
    setIsRunning(true)
  }

  const handlePause = () => {
    setIsRunning(false)
  }

  const handleReset = () => {
    setIsRunning(false)
    setIsWork(true)
    setTimeLeft(WORK_TIME)
  }

  const handleSkip = () => {
    setIsRunning(false)
    if (isWork) {
      setIsWork(false)
      setTimeLeft(BREAK_TIME)
    } else {
      setIsWork(true)
      setTimeLeft(WORK_TIME)
    }
  }

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  return (
    <div className="pomodoro-container">
      <header className="pomodoro-header">
        <h1>🍅 ポモドーロタイマー</h1>
        <p className="description">
          25分の作業と5分の休憩を繰り返して、集中力を維持しましょう
        </p>
      </header>

      <div className="session-counter">
        完了セッション: <span className="count">{completedSessions}</span>
      </div>

      <Timer minutes={minutes} seconds={seconds} isWork={isWork} />

      <Controls
        isRunning={isRunning}
        onStart={handleStart}
        onPause={handlePause}
        onReset={handleReset}
        onSkip={handleSkip}
      />

      <footer className="pomodoro-footer">
        <p>ポモドーロ・テクニック：Francesco Cirillo氏が考案した時間管理術</p>
      </footer>
    </div>
  )
}

export default PomodoroTimer
