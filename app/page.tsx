"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, User, Users, Heart, Target, Flame } from "lucide-react"

// Oracle message logic
const getOracleMessage = (timeframe: string, progress: number): string => {
  if (timeframe === "TODAY") {
    return progress > 0.8
      ? "Almost there. One more walk and I'll shut up."
      : "The Ghost is looking a bit stationary today."
  }
  if (timeframe === "WEEK") {
    return "The weekly trend is solid. I've moved your Goal Date up by 2 days. Don't ruin it on Friday."
  }
  if (timeframe === "MONTH") {
    return "You've been 5% more active this month than last, but the scale is static. The math says you're gaining muscle — don't panic."
  }
  if (timeframe === "YEAR") {
    return "16.2 lbs since Day 1. The Ghost has been busy. So have you."
  }
  return ""
}

// Mock data
const weekData = [172.5, 171.8, 172.1, 171.5, 171.9, 171.4, 171.2]
const monthData = Array.from({ length: 30 }, (_, i) => 175 - i * 0.13 + Math.random() * 0.8)
const yearData = Array.from({ length: 12 }, (_, i) => 187 - i * 1.35 + Math.random() * 2)

type TimeTab = "TODAY" | "WEEK" | "MONTH" | "YEAR"
type RoastTone = "SUPPORTIVE" | "BLUNT" | "GORDON"
type MainView = "progress" | "setup"

export default function WeightIn() {
  const [activeTab, setActiveTab] = useState<TimeTab>("WEEK")
  const [mineVisible, setMineVisible] = useState(true)
  const [squadVisible, setSquadVisible] = useState(false)
  const [mainView, setMainView] = useState<MainView>("progress")
  const [todayLogged, setTodayLogged] = useState(true)
  const [roastTone, setRoastTone] = useState<RoastTone>("BLUNT")
  const [startingWeight, setStartingWeight] = useState("")
  const [goalWeight, setGoalWeight] = useState("")
  const [unit, setUnit] = useState<"KG" | "LBS">("LBS")
  const [showGhostToSquad, setShowGhostToSquad] = useState(true)

  const tabs: TimeTab[] = ["TODAY", "WEEK", "MONTH", "YEAR"]
  const progress = 0.62

  const currentWeight = 171.2
  const goalWeightNum = 155.0
  const weightToGo = (currentWeight - goalWeightNum).toFixed(1)

  if (mainView === "setup") {
    return <GoalSetup 
      onBack={() => setMainView("progress")}
      roastTone={roastTone}
      setRoastTone={setRoastTone}
      startingWeight={startingWeight}
      setStartingWeight={setStartingWeight}
      goalWeight={goalWeight}
      setGoalWeight={setGoalWeight}
      unit={unit}
      setUnit={setUnit}
      showGhostToSquad={showGhostToSquad}
      setShowGhostToSquad={setShowGhostToSquad}
    />
  }

  return (
    <div className="min-h-screen bg-[#F5F7F5] flex flex-col max-w-md mx-auto">
      {/* Top Bar */}
      <header className="flex items-center justify-between px-5 pt-4 pb-2">
        <span className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A]">WEIGHTIN</span>
        <button 
          onClick={() => setTodayLogged(!todayLogged)}
          className="flex items-center gap-1.5"
        >
          <span className={`w-2 h-2 rounded-full ${todayLogged ? "bg-[#6DBF67]" : "bg-[#F0A500]"}`} />
          <span className={`text-[11px] font-semibold tracking-wide ${todayLogged ? "text-[#6DBF67]" : "text-[#F0A500]"}`}>
            {todayLogged ? "LOGGED" : "LOG NOW"}
          </span>
        </button>
      </header>

      {/* Hero Section */}
      <section className="px-5 pt-6 pb-4">
        <p className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A] mb-2">CURRENT WEIGHT</p>
        <div className="flex items-baseline gap-2">
          <span className="text-[72px] font-bold leading-none text-[#141414]">171.2</span>
          <span className="text-[16px] font-medium text-[#8A8A8A]">LBS</span>
        </div>
        <p className="text-[14px] text-[#6DBF67] mt-1 flex items-center gap-1">
          <span>↓</span> 0.8 from yesterday
        </p>
        <div className="mt-4">
          <p className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A] mb-1">TREND</p>
          <p className="text-[16px] text-[#141414]">169.8 avg</p>
        </div>
      </section>

      {/* Time Toggle Tabs */}
      <div className="px-5 mb-4">
        <div className="flex bg-white rounded-full p-1 border border-[#E4EDE4]">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 text-[11px] font-semibold tracking-[0.1em] rounded-full transition-colors ${
                activeTab === tab
                  ? "bg-[#6DBF67] text-white"
                  : "text-[#8A8A8A] hover:text-[#141414]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex-1 px-5 pb-4">
        {activeTab === "TODAY" && (
          <TodayView progress={progress} mineVisible={mineVisible} squadVisible={squadVisible} setMineVisible={setMineVisible} setSquadVisible={setSquadVisible} />
        )}
        {activeTab === "WEEK" && (
          <WeekView data={weekData} mineVisible={mineVisible} squadVisible={squadVisible} setMineVisible={setMineVisible} setSquadVisible={setSquadVisible} />
        )}
        {activeTab === "MONTH" && (
          <MonthView data={monthData} />
        )}
        {activeTab === "YEAR" && (
          <YearView data={yearData} />
        )}

        {/* Oracle Message */}
        <div className="bg-white border border-[#E4EDE4] rounded-xl p-4 mt-4">
          <p className="text-[13px] text-[#141414] leading-relaxed italic">
            {getOracleMessage(activeTab, progress)}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="flex gap-3 mt-4">
          <div className="flex-1 bg-white border border-[#E4EDE4] rounded-xl p-4">
            <p className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A] mb-1">MY GOAL</p>
            <p className="text-[24px] font-bold text-[#141414]">155.0</p>
            <p className="text-[13px] text-[#8A8A8A]">{weightToGo} to go</p>
          </div>
          <div className="flex-1 bg-white border border-[#E4EDE4] rounded-xl p-4">
            <p className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A] mb-1">MY FORECAST</p>
            <p className="text-[24px] font-bold text-[#141414]">Aug 14</p>
            <p className="text-[13px] text-[#8A8A8A]">at current pace</p>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="px-5 pb-6 mt-auto">
        <button 
          onClick={() => setMainView("setup")}
          className="w-full bg-[#141414] text-white text-[15px] font-semibold tracking-wide py-4 flex items-center justify-center gap-2"
        >
          LOG TODAY&apos;S WEIGHT
          <span className="text-lg">→</span>
        </button>
      </div>
    </div>
  )
}

// Today View Component
function TodayView({ progress, mineVisible, squadVisible, setMineVisible, setSquadVisible }: { 
  progress: number
  mineVisible: boolean
  squadVisible: boolean
  setMineVisible: (val: boolean) => void
  setSquadVisible: (val: boolean) => void
}) {
  const stepsProgress = 6240 / 8000
  const caloriesProgress = 340 / 450

  return (
    <div>
      {/* Chart Toggle Buttons */}
      <div className="flex justify-end gap-3 mb-3">
        <button 
          onClick={() => setMineVisible(!mineVisible)}
          className={`flex items-center gap-1.5 text-[11px] font-medium transition-colors ${
            mineVisible ? "text-[#6DBF67]" : "text-[#8A8A8A]"
          }`}
        >
          <User className="w-4 h-4" />
          <span>Mine</span>
        </button>
        <button 
          onClick={() => setSquadVisible(!squadVisible)}
          className={`flex items-center gap-1.5 text-[11px] font-medium transition-colors ${
            squadVisible ? "text-[#6DBF67]" : "text-[#8A8A8A]"
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Squad</span>
        </button>
      </div>

      <div className="flex gap-3">
        <div className="flex-1 bg-white border border-[#E4EDE4] rounded-xl p-4">
          <p className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A] mb-2">STEPS</p>
          <div className="flex items-baseline gap-1">
            <span className="text-[28px] font-bold text-[#141414]">6,240</span>
            <span className="text-[14px] text-[#8A8A8A]">/ 8,000</span>
          </div>
          <div className="mt-3 h-2 bg-[#E4EDE4] rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#6DBF67] rounded-full transition-all"
              style={{ width: `${stepsProgress * 100}%` }}
            />
          </div>
        </div>
        <div className="flex-1 bg-white border border-[#E4EDE4] rounded-xl p-4">
          <p className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A] mb-2">CALORIES</p>
          <div className="flex items-baseline gap-1">
            <span className="text-[28px] font-bold text-[#141414]">340</span>
            <span className="text-[14px] text-[#8A8A8A]">/ 450</span>
          </div>
          <div className="mt-3 h-2 bg-[#E4EDE4] rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#6DBF67] rounded-full transition-all"
              style={{ width: `${caloriesProgress * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

// Week View Component
function WeekView({ data, mineVisible, squadVisible, setMineVisible, setSquadVisible }: { 
  data: number[]
  mineVisible: boolean
  squadVisible: boolean
  setMineVisible: (val: boolean) => void
  setSquadVisible: (val: boolean) => void
}) {
  const [mounted, setMounted] = useState(false)
  const [selectedPoint, setSelectedPoint] = useState<{ day: string; weight: number; x: number; y: number } | null>(null)
  
  useEffect(() => {
    setMounted(true)
  }, [])

  const days = ["M", "T", "W", "T", "F", "S", "S"]
  const fullDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
  // Squad data (partner's weight trend - slightly different pattern)
  const squadData = [173.8, 173.2, 173.5, 172.9, 173.1, 172.6, 172.3]
  
  const allData = [...data, ...squadData]
  const minVal = Math.min(...allData) - 1
  const maxVal = Math.max(...allData) + 1
  const goalLine = 169

  const normalize = (val: number) => ((val - minVal) / (maxVal - minVal)) * 140

  // Generate smooth bezier curve path
  const generateSmoothPath = (points: number[]) => {
    if (points.length < 2) return ""
    
    const coords = points.map((val, i) => ({
      x: (i / (points.length - 1)) * 300 + 10,
      y: 150 - normalize(val)
    }))
    
    let path = `M ${coords[0].x} ${coords[0].y}`
    
    for (let i = 0; i < coords.length - 1; i++) {
      const current = coords[i]
      const next = coords[i + 1]
      const prev = coords[i - 1] || current
      const afterNext = coords[i + 2] || next
      
      const cp1x = current.x + (next.x - prev.x) / 6
      const cp1y = current.y + (next.y - prev.y) / 6
      const cp2x = next.x - (afterNext.x - current.x) / 6
      const cp2y = next.y - (afterNext.y - current.y) / 6
      
      path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${next.x} ${next.y}`
    }
    
    return path
  }

  // Generate gradient fill path
  const generateFillPath = (points: number[]) => {
    const linePath = generateSmoothPath(points)
    const lastX = (points.length - 1) / (points.length - 1) * 300 + 10
    return `${linePath} L ${lastX} 150 L 10 150 Z`
  }

  const handlePointClick = (dayIndex: number, weight: number, x: number, y: number) => {
    setSelectedPoint({ day: fullDays[dayIndex], weight, x, y })
  }

  return (
    <div className="bg-white border border-[#E4EDE4] rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <p className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A]">THE TRAIL</p>
        <div className="flex gap-3">
          <button 
            onClick={() => setMineVisible(!mineVisible)}
            className={`flex items-center gap-1.5 text-[11px] font-medium transition-colors ${
              mineVisible ? "text-[#6DBF67]" : "text-[#8A8A8A]"
            }`}
          >
            <User className="w-4 h-4" />
            <span>Mine</span>
          </button>
          <button 
            onClick={() => setSquadVisible(!squadVisible)}
            className={`flex items-center gap-1.5 text-[11px] font-medium transition-colors ${
              squadVisible ? "text-[#6DBF67]" : "text-[#8A8A8A]"
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Squad</span>
          </button>
        </div>
      </div>
      
      <div className="relative h-40" onClick={() => setSelectedPoint(null)}>
        {/* Goal line */}
        <div 
          className="absolute left-0 right-0 border-t border-dashed border-[#C8E6C8]"
          style={{ top: `${140 - normalize(goalLine)}px` }}
        />
        
        {/* Tooltip */}
        {selectedPoint && (
          <div 
            className="absolute z-10 px-3 py-2 rounded-lg bg-white/80 backdrop-blur-md border border-[#E4EDE4] shadow-lg transition-all"
            style={{ 
              left: `${Math.min(Math.max(selectedPoint.x / 320 * 100, 15), 85)}%`,
              top: `${Math.max(selectedPoint.y / 160 * 100 - 25, 5)}%`,
              transform: 'translateX(-50%)'
            }}
          >
            <p className="text-[10px] text-[#8A8A8A]">{selectedPoint.day}</p>
            <p className="text-[14px] font-bold text-[#141414]">{selectedPoint.weight.toFixed(1)} lbs</p>
          </div>
        )}
        
        {/* Chart */}
        <svg 
          className={`w-full h-40 transition-opacity duration-500 ${mounted ? 'opacity-100' : 'opacity-0'}`} 
          viewBox="0 0 320 160" 
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#6DBF67" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#6DBF67" stopOpacity="0" />
            </linearGradient>
          </defs>
          
          {/* Squad trend line - shown only when squadVisible */}
          {squadVisible && (
            <path
              d={generateSmoothPath(squadData)}
              fill="none"
              stroke="#6DBF67"
              strokeWidth="2"
              strokeOpacity="0.4"
              strokeDasharray="6 4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`transition-all duration-700 ${mounted ? 'opacity-100' : 'opacity-0'}`}
              style={{ 
                strokeDashoffset: mounted ? 0 : 1000,
                transition: 'stroke-dashoffset 1s ease-out, opacity 0.5s ease-out'
              }}
            />
          )}
          
          {/* Mine gradient fill - shown only when mineVisible */}
          {mineVisible && (
            <path
              d={generateFillPath(data)}
              fill="url(#chartGradient)"
              className={`transition-opacity duration-700 ${mounted ? 'opacity-100' : 'opacity-0'}`}
            />
          )}
          
          {/* Mine trend line - shown only when mineVisible */}
          {mineVisible && (
            <>
              <path
                d={generateSmoothPath(data)}
                fill="none"
                stroke="#6DBF67"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`transition-all duration-700 ${mounted ? 'opacity-100' : 'opacity-0'}`}
              />
              
              {/* Data points for mine */}
              {data.map((val, i) => {
                const x = (i / (data.length - 1)) * 300 + 10
                const y = 150 - normalize(val)
                return (
                  <circle
                    key={i}
                    cx={x}
                    cy={y}
                    r="6"
                    fill="transparent"
                    className="cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation()
                      handlePointClick(i, val, x, y)
                    }}
                  />
                )
              })}
              {data.map((val, i) => {
                const x = (i / (data.length - 1)) * 300 + 10
                const y = 150 - normalize(val)
                return (
                  <circle
                    key={`visible-${i}`}
                    cx={x}
                    cy={y}
                    r="4"
                    fill="#FFFFFF"
                    stroke="#6DBF67"
                    strokeWidth="2"
                    className={`transition-all duration-500 ${mounted ? 'opacity-100' : 'opacity-0'}`}
                    style={{ transitionDelay: `${i * 100}ms` }}
                  />
                )
              })}
            </>
          )}
        </svg>
      </div>
      
      {/* X-axis labels */}
      <div className="flex justify-between mt-2 px-2">
        {days.map((day, i) => (
          <span key={i} className="text-[11px] text-[#8A8A8A]">{day}</span>
        ))}
      </div>

      {/* Week Stats */}
      <div className="flex justify-between mt-4 pt-4 border-t border-[#E4EDE4]">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A]">7-DAY AVG</p>
          <p className="text-[18px] font-bold text-[#141414]">171.6 lbs</p>
        </div>
        <div className="text-right">
          <p className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A]">ACTIVITY DELTA</p>
          <p className="text-[18px] font-bold text-[#6DBF67]">+12%</p>
        </div>
      </div>
    </div>
  )
}

// Month View Component
function MonthView({ data }: { data: number[] }) {
  const minVal = Math.min(...data) - 1
  const maxVal = Math.max(...data) + 1
  const goalLine = 165

  const normalize = (val: number) => ((val - minVal) / (maxVal - minVal)) * 140

  return (
    <div className="bg-white border border-[#E4EDE4] rounded-xl p-4">
      <div className="relative h-40">
        {/* Goal line */}
        <div 
          className="absolute left-0 right-0 border-t border-dashed border-[#C8E6C8]"
          style={{ top: `${140 - normalize(goalLine)}px` }}
        />
        
        {/* Chart */}
        <svg className="w-full h-40" viewBox="0 0 320 160" preserveAspectRatio="none">
          <path
            d={data.map((val, i) => {
              const x = (i / (data.length - 1)) * 300 + 10
              const y = 150 - normalize(val)
              return `${i === 0 ? "M" : "L"} ${x} ${y}`
            }).join(" ")}
            fill="none"
            stroke="#6DBF67"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      
      {/* X-axis labels */}
      <div className="flex justify-between mt-2 px-2">
        <span className="text-[11px] text-[#8A8A8A]">Week 1</span>
        <span className="text-[11px] text-[#8A8A8A]">Week 2</span>
        <span className="text-[11px] text-[#8A8A8A]">Week 3</span>
        <span className="text-[11px] text-[#8A8A8A]">Week 4</span>
      </div>

      {/* Month Stats */}
      <div className="flex justify-between mt-4 pt-4 border-t border-[#E4EDE4]">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A]">30-DAY AVG</p>
          <p className="text-[18px] font-bold text-[#141414]">172.4 lbs</p>
        </div>
        <div className="text-right">
          <p className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A]">CHANGE</p>
          <p className="text-[18px] font-bold text-[#6DBF67]">-2.8 lbs</p>
        </div>
      </div>
    </div>
  )
}

// Year View Component
function YearView({ data }: { data: number[] }) {
  const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"]
  const minVal = Math.min(...data) - 2
  const maxVal = Math.max(...data) + 2

  const normalize = (val: number) => ((val - minVal) / (maxVal - minVal)) * 140

  return (
    <div className="bg-white border border-[#E4EDE4] rounded-xl p-4">
      <div className="relative h-40">
        {/* Chart */}
        <svg className="w-full h-40" viewBox="0 0 320 160" preserveAspectRatio="none">
          <path
            d={data.map((val, i) => {
              const x = (i / (data.length - 1)) * 300 + 10
              const y = 150 - normalize(val)
              return `${i === 0 ? "M" : "L"} ${x} ${y}`
            }).join(" ")}
            fill="none"
            stroke="#6DBF67"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          
          {/* Seasonal markers */}
          {[2, 5, 8, 11].map((i) => {
            const x = (i / (data.length - 1)) * 300 + 10
            const y = 150 - normalize(data[i])
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="6"
                fill="#6DBF67"
                opacity="0.3"
              />
            )
          })}
        </svg>
      </div>
      
      {/* X-axis labels */}
      <div className="flex justify-between mt-2">
        {months.map((month, i) => (
          <span key={i} className="text-[10px] text-[#8A8A8A]">{month}</span>
        ))}
      </div>

      {/* Ghost Traveled Card */}
      <div className="mt-4 pt-4 border-t border-[#E4EDE4]">
        <p className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A] mb-1">GHOST TRAVELED</p>
        <p className="text-[32px] font-bold text-[#141414]">16.2 <span className="text-[16px] font-medium text-[#8A8A8A]">lbs since Day 1</span></p>
      </div>
    </div>
  )
}

// Goal Setup Component
function GoalSetup({
  onBack,
  roastTone,
  setRoastTone,
  startingWeight,
  setStartingWeight,
  goalWeight,
  setGoalWeight,
  unit,
  setUnit,
  showGhostToSquad,
  setShowGhostToSquad,
}: {
  onBack: () => void
  roastTone: RoastTone
  setRoastTone: (tone: RoastTone) => void
  startingWeight: string
  setStartingWeight: (val: string) => void
  goalWeight: string
  setGoalWeight: (val: string) => void
  unit: "KG" | "LBS"
  setUnit: (unit: "KG" | "LBS") => void
  showGhostToSquad: boolean
  setShowGhostToSquad: (val: boolean) => void
}) {
  const tones: { key: RoastTone; label: string; icon: React.ReactNode }[] = [
    { key: "SUPPORTIVE", label: "SUPPORTIVE", icon: <Heart className="w-6 h-6" /> },
    { key: "BLUNT", label: "BLUNT", icon: <Target className="w-6 h-6" /> },
    { key: "GORDON", label: "GORDON", icon: <Flame className="w-6 h-6" /> },
  ]

  const calculatePreview = () => {
    if (!startingWeight || !goalWeight) return null
    const start = parseFloat(startingWeight)
    const goal = parseFloat(goalWeight)
    if (isNaN(start) || isNaN(goal)) return null
    const diff = Math.abs(start - goal)
    const weeks = Math.ceil(diff / 1.5) // ~1.5 lbs per week
    return { diff: diff.toFixed(1), weeks }
  }

  const preview = calculatePreview()

  return (
    <div className="min-h-screen bg-[#F5F7F5] flex flex-col max-w-md mx-auto">
      {/* Top Bar */}
      <header className="flex items-center justify-between px-5 pt-4 pb-2">
        <button onClick={onBack} className="p-1">
          <ChevronLeft className="w-6 h-6 text-[#141414]" />
        </button>
        <span className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A]">WEIGHTIN</span>
        <div className="w-6" />
      </header>

      <div className="flex-1 px-5 pt-6">
        <p className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A] mb-2">SET YOUR GOAL</p>
        <p className="text-[16px] text-[#8A8A8A] leading-relaxed mb-8">
          This helps calculate your goal date and keeps your progress on track.
        </p>

        {/* Input Fields */}
        <div className="space-y-6">
          <div className="border-b border-[#E4EDE4] pb-4">
            <label className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A] block mb-2">
              STARTING WEIGHT
            </label>
            <input
              type="number"
              value={startingWeight}
              onChange={(e) => setStartingWeight(e.target.value)}
              placeholder="—"
              className="text-[32px] font-bold text-[#141414] bg-transparent w-full outline-none placeholder:text-[#CCCCCC]"
            />
          </div>

          <div className="border-b border-[#E4EDE4] pb-4">
            <label className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A] block mb-2">
              GOAL WEIGHT
            </label>
            <input
              type="number"
              value={goalWeight}
              onChange={(e) => setGoalWeight(e.target.value)}
              placeholder="—"
              className="text-[32px] font-bold text-[#141414] bg-transparent w-full outline-none placeholder:text-[#CCCCCC]"
            />
          </div>

          {/* Unit Toggle */}
          <div>
            <label className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A] block mb-3">
              UNIT
            </label>
            <div className="flex bg-white rounded-lg border border-[#E4EDE4] p-1 w-fit">
              {(["KG", "LBS"] as const).map((u) => (
                <button
                  key={u}
                  onClick={() => setUnit(u)}
                  className={`px-6 py-2 text-[13px] font-semibold rounded-md transition-colors ${
                    unit === u
                      ? "bg-[#6DBF67] text-white"
                      : "text-[#8A8A8A]"
                  }`}
                >
                  {u}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Goal Preview Card */}
        <div className="bg-white border border-[#E4EDE4] rounded-xl p-4 mt-8">
          <p className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A] mb-2">YOUR GOAL PREVIEW</p>
          <p className="text-[14px] text-[#141414] leading-relaxed">
            {preview
              ? `At your starting weight, your estimated journey is ${preview.diff} lbs over ${preview.weeks} weeks.`
              : "At your starting weight, your estimated journey is — lbs over — weeks."}
          </p>
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#E4EDE4]">
            <span className="text-[13px] text-[#8A8A8A]">Visible to Squad</span>
            <button
              onClick={() => setShowGhostToSquad(!showGhostToSquad)}
              className={`w-12 h-6 rounded-full transition-colors ${
                showGhostToSquad ? "bg-[#6DBF67]" : "bg-[#E4EDE4]"
              }`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                  showGhostToSquad ? "translate-x-6" : "translate-x-0.5"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Roast Tone Selector */}
        <div className="mt-8">
          <p className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A] mb-3">WEEKLY REPORT TONE</p>
          <div className="flex gap-3">
            {tones.map((tone) => (
              <button
                key={tone.key}
                onClick={() => setRoastTone(tone.key)}
                className={`flex-1 py-4 rounded-xl border text-center transition-colors ${
                  roastTone === tone.key
                    ? "border-[#6DBF67] bg-[#F0FAF0]"
                    : "border-[#E4EDE4] bg-white"
                }`}
              >
                <span className={`flex justify-center mb-1 ${roastTone === tone.key ? "text-[#6DBF67]" : "text-[#8A8A8A]"}`}>
                  {tone.icon}
                </span>
                <span className="text-[10px] font-semibold tracking-[0.1em] text-[#141414]">{tone.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="px-5 pb-6 mt-8">
        <button 
          onClick={onBack}
          className="w-full bg-[#141414] text-white text-[15px] font-semibold tracking-wide py-4 flex items-center justify-center gap-2"
        >
          LET&apos;S GO
          <span className="text-lg">→</span>
        </button>
      </div>
    </div>
  )
}
