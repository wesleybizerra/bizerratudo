import React, { useState, useEffect, useRef } from 'react'
import { Play, Pause, Square, RotateCcw, Volume2 } from 'lucide-react'

export const Cronometer = () => {
  const [time, setTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [lap, setLap] = useState([])
  const [lapTime, setLapTime] = useState(0)
  const [lapIndex, setLapIndex] = useState(0)
  const [runningLap, setRunningLap] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const intervalRef = useRef<number | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = window.setInterval(() => {
        setTime(prev => prev + 1)
      }, 1000)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isRunning])

  useEffect(() => {
    if (soundEnabled) {
      // Simple beep sound
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()

      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)
      oscillator.type = 'sine'
      oscillator.frequency.value = 1000
      gainNode.gain.value = 0.3

      oscillator.start()
      setTimeout(() => {
        oscillator.stop()
        audioContext.close()
      }, 500)
    }
  }, [soundEnabled])

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const startTimer = () => {
    if (time === 0 && lap.length === 0) return
    setIsRunning(true)
  }

  const pauseTimer = () => {
    setIsRunning(false)
  }

  const resetTimer = () => {
    setIsRunning(false)
    setTime(0)
    setLap([])
    setLapTime(0)
    setLapIndex(0)
    setRunningLap(false)
  }

  const addLap = () => {
    if (!isRunning) return
    const newLap = {
      index: lapIndex + 1,
      time: lapTime,
      formatted: formatTime(lapTime)
    }
    setLap([...lap, newLap])
    setLapIndex(lapIndex + 1)
  }

  const startLap = () => {
    if (!isRunning) return
    setRunningLap(true)
    setLapTime(time)
  }

  const stopLap = () => {
    setRunningLap(false)
  }

  const clearLap = () => {
    setLap([])
    setLapTime(0)
    setLapIndex(0)
    setRunningLap(false)
  }

  const toggleSound = () => {
    setSoundEnabled(!soundEnabled)
  }

  return (
    <div className="max-w-xl mx-auto space-y-8">
      <div className="card p-8">
        <h2 className="text-2xl font-bold mb-4">Cronômetro</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Cronômetro preciso para medir intervalos de tempo com precisão.
        </p>

        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <div className="text-4xl font-bold"> {formatTime(time)} </div>
            <div className="text-sm text-gray-500">
              {isRunning ? 'Contando...' : 'Pronto'}
            </div>
          </div>

          <div className="flex justify-between">
            <button
              onClick={startTimer}
              className="btn-primary w-12 h-12 rounded-full flex items-center justify-center"
              disabled={time === 0 && lap.length === 0}
            >
              {isRunning ? <Pause size={28} /> : <Play size={28} />}
            </button>
            <button
              onClick={pauseTimer}
              className="btn-outline w-12 h-12 rounded-full flex items-center justify-center"
              disabled={!isRunning}
            >
              <Pause size={28} />
            </button>
            <button
              onClick={resetTimer}
              className="btn-outline w-12 h-12 rounded-full flex items-center justify-center"
              disabled={time === 0 && lap.length === 0}
            >
              <Square size={28} />
            </button>
          </div>
        </div>

        <div className="flex justify-between">
          <button
            onClick={addLap}
            className="btn-primary w-12 h-12 rounded-full flex items-center justify-center"
            disabled={!isRunning || lap.length === 0}
          >
            <RotateCcw size={28} />
          </button>
          <div>
            <div className="mb-2">
              <span className="text-sm font-medium">Lap {lapIndex + 1}</span>
              {lap.length > 0 && <span> ({lap[lapIndex].formatted})</span>}
            </div>
            <button
              onClick={startLap}
              className="btn-outline w-12 h-12 rounded-full flex items-center justify-center"
              disabled={!isRunning || !runningLap}
            >
              <Volume2 size={20} />
            </button>
          </div>
        </div>

        <div className="mt-6">
          <div className="mb-2">
            <span className="text-sm font-medium">Som de alarme:</span>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={soundEnabled}
                onChange={(e) => setSoundEnabled(e.target.checked)}
                className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
              />
              <span className="text-sm text-gray-600 dark:text-gray-400"> Ativo</span>
            </label>
          </div>

          {lap.length > 0 && (
            <div className="mt-4">
              <h3 className="text-lg font-semibold mb-2">Laps</h3>
              <ul className="space-y-1">
                {lap.map((lap, index) => (
                  <li key={index} className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                    <span>Lap {index + 1}:</span>
                    <span>{lap.formatted}</span>
                  </li>
                ))}
              </ul>
              {lap.length > 0 && (
                <div className="mt-2 flex justify-between">
                  <button
                    onClick={startLap}
                    className="btn-outline w-12 h-12 rounded-full flex items-center justify-center"
                    disabled={!isRunning || !runningLap}
                  >
                    <Volume2 size={20} />
                  </button>
                  <button
                    onClick={stopLap}
                    className="btn-outline w-12 h-12 rounded-full flex items-center justify-center"
                  >
                    <Square size={20} />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
export default Cronometer
