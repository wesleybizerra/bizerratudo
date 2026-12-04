import React, { useState, useEffect, useRef } from 'react'
import { Play, Pause, RotateCcw, Volume2, VolumeX, Check } from 'lucide-react'

export const Timer = () => {
  const [time, setTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [duration, setDuration] = useState(0)
  const [alarmPlaying, setAlarmPlaying] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const intervalRef = useRef<number | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = window.setInterval(() => {
        setTime(prev => {
          if (prev <= 1) {
            clearInterval(intervalRef.current!)
            setIsRunning(false)
            triggerAlarm()
            return 0
          }
          return prev - 1
        })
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

  const triggerAlarm = () => {
    if (soundEnabled) {
      // Criar som de alarme usando Web Audio API
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()

      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)
      oscillator.type = 'sine'
      oscillator.frequency.value = 800
      gainNode.gain.value = 0.3

      oscillator.start()
      setTimeout(() => {
        oscillator.stop()
        audioContext.close()
      }, 1000)
    }
  }

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleStart = () => {
    if (duration === 0 && time === 0) return
    setIsRunning(true)
  }

  const handlePause = () => {
    setIsRunning(false)
  }

  const handleReset = () => {
    setIsRunning(false)
    setTime(duration)
  }

  const handleSetTime = (e: React.ChangeEvent<HTMLInputElement>) => {
    const [hrs, mins, secs] = e.target.value.split(':').map(Number)
    const totalSeconds = (hrs || 0) * 3600 + (mins || 0) * 60 + (secs || 0)
    setDuration(totalSeconds)
    setTime(totalSeconds)
  }

  return (
    <div className="max-w-xl mx-auto space-y-8">
      <div className="card p-8 text-center">
        <h2 className="text-2xl font-bold mb-6">Temporizador</h2>

        <div className="mb-8">
          <input
            type="time"
            value={formatTime(time).substring(0, 5)}
            onChange={handleSetTime}
            className="w-full text-center text-3xl font-mono bg-transparent border-none focus:ring-0 outline-none"
            step="1"
          />
        </div>

        <div className="text-6xl font-mono font-bold mb-8 gradient-text">
          {formatTime(time)}
        </div>

        <div className="flex justify-center gap-4">
          <button
            onClick={handleStart}
            className="btn-primary w-20 h-20 rounded-full flex items-center justify-center"
            disabled={time === 0 && duration === 0}
          >
            {isRunning ? <Pause size={28} /> : <Play size={28} />}
          </button>
          <button
            onClick={handleReset}
            className="btn-outline w-20 h-20 rounded-full flex items-center justify-center"
          >
            <RotateCcw size={28} />
          </button>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={soundEnabled}
              onChange={(e) => setSoundEnabled(e.target.checked)}
              className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            />
            <span className="text-sm text-gray-600 dark:text-gray-400">Som de alarme</span>
          </label>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="text-lg font-semibold mb-4">Como usar</h3>
        <ul className="space-y-2 text-gray-600 dark:text-gray-400 text-left">
          <li>• Insira o tempo desejado no campo acima</li>
          <li>• Clique em "Iniciar" para começar a contagem</li>
          <li>• Use "Pausar" para interromper temporariamente</li>
          <li>• "Resetar" volta ao tempo original</li>
          <li>• Alarme toca quando o tempo chegar a zero</li>
        </ul>
        <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">
          Funciona em segundo plano mesmo se você mudar de aba (o som pode não tocar em algumas abas inativas).
        </p>
      </div>
    </div>
  )
}
export default Timer
