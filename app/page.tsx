"use client"

import { useState } from "react"
import { ChevronLeft } from "lucide-react"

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
    <div className="min-h-screen bg-[#F5F5F3] flex flex-col max-w-md mx-auto">
      {/* Top Bar */}
      <header className="flex items-center justify-between px-5 pt-4 pb-2">
        <span className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A]">WEIGHTIN</span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMineVisible(!mineVisible)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium tracking-wide transition-all ${
              mineVisible
                ? "bg-[#4A6FA5] text-white shadow-sm"
                : "bg-white border border-[#E8E8E8] text-[#8A8A8A] hover:border-[#4A6FA5]/50"
            }`}
          >
            <span className="text-sm">👤</span>
            <span>MINE</span>
          </button>
          <button
            onClick={() => setSquadVisible(!squadVisible)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium tracking-wide transition-all ${
              squadVisible
                ? "bg-[#4A6FA5] text-white shadow-sm"
                : "bg-white border border-[#E8E8E8] text-[#8A8A8A] hover:border-[#4A6FA5]/50"
            }`}
          >
            <span className="text-sm">👥</span>
            <span>SQUAD</span>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="px-5 pt-6 pb-4">
        <p className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A] mb-2">CURRENT WEIGHT</p>
        <div className="flex items-baseline gap-2">
          <span className="text-[72px] font-bold leading-none text-[#141414]">171.2</span>
          <span className="text-[16px] font-medium text-[#8A8A8A]">LBS</span>
        </div>
        <p className="text-[14px] text-[#4A6FA5] mt-1 flex items-center gap-1">
          <span>↓</span> 0.8 from yesterday
        </p>
        <div className="mt-4">
          <p className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A] mb-1">TREND</p>
          <p className="text-[16px] text-[#141414]">169.8 avg</p>
        </div>
      </section>

      {/* Time Toggle Tabs */}
      <div className="px-5 mb-4">
        <div className="flex bg-white rounded-full p-1 border border-[#E8E8E8]">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 text-[11px] font-semibold tracking-[0.1em] rounded-full transition-colors ${
                activeTab === tab
                  ? "bg-[#4A6FA5] text-white"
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
          <TodayView progress={progress} mineVisible={mineVisible} />
        )}
        {activeTab === "WEEK" && (
          <WeekView data={weekData} mineVisible={mineVisible} squadVisible={squadVisible} />
        )}
        {activeTab === "MONTH" && (
          <MonthView data={monthData} />
        )}
        {activeTab === "YEAR" && (
          <YearView data={yearData} />
        )}

        {/* Oracle Message */}
        <div className="bg-white border border-[#E8E8E8] rounded-xl p-4 mt-4">
          <p className="text-[13px] text-[#141414] leading-relaxed italic">
            {getOracleMessage(activeTab, progress)}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="flex gap-3 mt-4">
          <div className="flex-1 bg-white border border-[#E8E8E8] rounded-xl p-4">
            <p className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A] mb-1">GOAL</p>
            <p className="text-[24px] font-bold text-[#141414]">155.0</p>
            <p className="text-[13px] text-[#8A8A8A]">{weightToGo} to go</p>
          </div>
          <div className="flex-1 bg-white border border-[#E8E8E8] rounded-xl p-4">
            <p className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A] mb-1">ORACLE ETA</p>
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
function TodayView({ progress, mineVisible }: { progress: number; mineVisible: boolean }) {
  const stepsProgress = 6240 / 8000
  const caloriesProgress = 340 / 450

  return (
    <div>
      <div className="flex gap-3">
        <div className="flex-1 bg-white border border-[#E8E8E8] rounded-xl p-4">
          <p className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A] mb-2">STEPS</p>
          <div className="flex items-baseline gap-1">
            <span className="text-[28px] font-bold text-[#141414]">6,240</span>
            <span className="text-[14px] text-[#8A8A8A]">/ 8,000</span>
          </div>
          <div className="mt-3 h-2 bg-[#E8E8E8] rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#4A6FA5] rounded-full transition-all"
              style={{ width: `${stepsProgress * 100}%` }}
            />
          </div>
        </div>
        <div className="flex-1 bg-white border border-[#E8E8E8] rounded-xl p-4">
          <p className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A] mb-2">CALORIES</p>
          <div className="flex items-baseline gap-1">
            <span className="text-[28px] font-bold text-[#141414]">340</span>
            <span className="text-[14px] text-[#8A8A8A]">/ 450</span>
          </div>
          <div className="mt-3 h-2 bg-[#E8E8E8] rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#4A6FA5] rounded-full transition-all"
              style={{ width: `${caloriesProgress * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Mine/Focus Ring indicator */}
      <div className="flex justify-center mt-6">
        {mineVisible ? (
          <div className="w-16 h-16 rounded-full bg-[#4A6FA5]/10 flex items-center justify-center">
            <span className="text-3xl">👤</span>
          </div>
        ) : (
          <div className="w-16 h-16 rounded-full border-2 border-[#4A6FA5]" />
        )}
      </div>
    </div>
  )
}

// Week View Component
function WeekView({ data, mineVisible, squadVisible }: { data: number[]; mineVisible: boolean; squadVisible: boolean }) {
  const days = ["M", "T", "W", "T", "F", "S", "S"]
  // Squad data (partner's weight trend - slightly different pattern)
  const squadData = [173.8, 173.2, 173.5, 172.9, 173.1, 172.6, 172.3]
  
  const allData = [...data, ...squadData]
  const minVal = Math.min(...allData) - 1
  const maxVal = Math.max(...allData) + 1
  const goalLine = 169

  const normalize = (val: number) => ((val - minVal) / (maxVal - minVal)) * 140

  return (
    <div className="bg-white border border-[#E8E8E8] rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <p className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A]">THE TRAIL</p>
      </div>
      
      <div className="relative h-40">
        {/* Goal line */}
        <div 
          className="absolute left-0 right-0 border-t border-dashed border-[#C8D8EE]"
          style={{ top: `${140 - normalize(goalLine)}px` }}
        />
        
        {/* Chart */}
        <svg className="w-full h-40" viewBox="0 0 320 160" preserveAspectRatio="none">
          {/* Squad trend line - shown only when squadVisible */}
          {squadVisible && (
            <path
              d={squadData.map((val, i) => {
                const x = (i / (squadData.length - 1)) * 300 + 10
                const y = 150 - normalize(val)
                return `${i === 0 ? "M" : "L"} ${x} ${y}`
              }).join(" ")}
              fill="none"
              stroke="#4A6FA5"
              strokeWidth="2"
              strokeOpacity="0.4"
              strokeDasharray="6 4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          
          {/* Mine trend line - shown only when mineVisible */}
          {mineVisible && (
            <>
              <path
                d={data.map((val, i) => {
                  const x = (i / (data.length - 1)) * 300 + 10
                  const y = 150 - normalize(val)
                  return `${i === 0 ? "M" : "L"} ${x} ${y}`
                }).join(" ")}
                fill="none"
                stroke="#4A6FA5"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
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
                    r="4"
                    fill="#CCCCCC"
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
      <div className="flex justify-between mt-4 pt-4 border-t border-[#E8E8E8]">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A]">7-DAY AVG</p>
          <p className="text-[18px] font-bold text-[#141414]">171.6 lbs</p>
        </div>
        <div className="text-right">
          <p className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A]">ACTIVITY DELTA</p>
          <p className="text-[18px] font-bold text-[#4A6FA5]">+12%</p>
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
    <div className="bg-white border border-[#E8E8E8] rounded-xl p-4">
      <div className="relative h-40">
        {/* Goal line */}
        <div 
          className="absolute left-0 right-0 border-t border-dashed border-[#C8D8EE]"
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
            stroke="#4A6FA5"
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
      <div className="flex justify-between mt-4 pt-4 border-t border-[#E8E8E8]">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A]">30-DAY AVG</p>
          <p className="text-[18px] font-bold text-[#141414]">172.4 lbs</p>
        </div>
        <div className="text-right">
          <p className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A]">CHANGE</p>
          <p className="text-[18px] font-bold text-[#4A6FA5]">-2.8 lbs</p>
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
    <div className="bg-white border border-[#E8E8E8] rounded-xl p-4">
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
            stroke="#4A6FA5"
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
                fill="#4A6FA5"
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
      <div className="mt-4 pt-4 border-t border-[#E8E8E8]">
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
  const tones: { key: RoastTone; label: string; icon: string }[] = [
    { key: "SUPPORTIVE", label: "SUPPORTIVE", icon: "🤝" },
    { key: "BLUNT", label: "BLUNT", icon: "🎯" },
    { key: "GORDON", label: "GORDON", icon: "👨‍🍳" },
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
    <div className="min-h-screen bg-[#F5F5F3] flex flex-col max-w-md mx-auto">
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
          This helps the Oracle calculate your ETA and keeps your Ghost moving.
        </p>

        {/* Input Fields */}
        <div className="space-y-6">
          <div className="border-b border-[#E8E8E8] pb-4">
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

          <div className="border-b border-[#E8E8E8] pb-4">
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
            <div className="flex bg-white rounded-lg border border-[#E8E8E8] p-1 w-fit">
              {(["KG", "LBS"] as const).map((u) => (
                <button
                  key={u}
                  onClick={() => setUnit(u)}
                  className={`px-6 py-2 text-[13px] font-semibold rounded-md transition-colors ${
                    unit === u
                      ? "bg-[#4A6FA5] text-white"
                      : "text-[#8A8A8A]"
                  }`}
                >
                  {u}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Oracle Preview Card */}
        <div className="bg-white border border-[#E8E8E8] rounded-xl p-4 mt-8">
          <p className="text-[11px] font-semibold tracking-[0.15em] text-[#8A8A8A] mb-2">YOUR ORACLE PREVIEW</p>
          <p className="text-[14px] text-[#141414] leading-relaxed">
            {preview
              ? `At your starting weight, your estimated journey is ${preview.diff} lbs over ${preview.weeks} weeks.`
              : "At your starting weight, your estimated journey is — lbs over — weeks."}
          </p>
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#E8E8E8]">
            <span className="text-[13px] text-[#8A8A8A]">Show your Ghost to your squad?</span>
            <button
              onClick={() => setShowGhostToSquad(!showGhostToSquad)}
              className={`w-12 h-6 rounded-full transition-colors ${
                showGhostToSquad ? "bg-[#4A6FA5]" : "bg-[#E8E8E8]"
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
                    ? "border-[#4A6FA5] bg-[#EEF3FA]"
                    : "border-[#E8E8E8] bg-white"
                }`}
              >
                <span className="text-2xl block mb-1">{tone.icon}</span>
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
