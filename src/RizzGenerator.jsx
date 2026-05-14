import { useState } from 'react'
import CategorySelector from './CategorySelector'
import RizzCard from './RizzCard'
import GenerateButton from './GenerateButton'

import flirtyData from './data/flirty.json'
import wholesomeData from './data/wholesome.json'
import cinemaData from './data/cinema.json'
import examSeasonData from './data/exam_season.json'
import foodData from './data/food.json'
import festivalData from './data/festival.json'
import savageData from './data/savage.json'
import techRizzData from './data/tech_rizz.json'

const tagLines = (lines, category) => lines.map(line => ({ ...line, category }))

const CATEGORY_MAP = {
  'all': [
    ...tagLines(flirtyData.lines, 'flirty'),
    ...tagLines(wholesomeData.lines, 'wholesome'),
    ...tagLines(cinemaData.lines, 'cinema'),
    ...tagLines(examSeasonData.lines, 'exam season'),
    ...tagLines(foodData.lines, 'food'),
    ...tagLines(festivalData.lines, 'festival'),
    ...tagLines(savageData.lines, 'savage'),
    ...tagLines(techRizzData.lines, 'tech rizz')
  ],
  'flirty': tagLines(flirtyData.lines, 'flirty'),
  'wholesome': tagLines(wholesomeData.lines, 'wholesome'),
  'cinema': tagLines(cinemaData.lines, 'cinema'),
  'exam season': tagLines(examSeasonData.lines, 'exam season'),
  'food': tagLines(foodData.lines, 'food'),
  'festival': tagLines(festivalData.lines, 'festival'),
  'savage': tagLines(savageData.lines, 'savage'),
  'tech rizz': tagLines(techRizzData.lines, 'tech rizz')
}

const CATEGORY_LABELS = Object.keys(CATEGORY_MAP)

export default function RizzGenerator() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [currentRizz, setCurrentRizz] = useState(null)
  const [counter, setCounter] = useState(0)
  const [isGenerating, setIsGenerating] = useState(false)

  const generateRizz = () => {
    setIsGenerating(true)
    const pool = CATEGORY_MAP[activeCategory]
    const randomRizz = pool[Math.floor(Math.random() * pool.length)]
    
    const delay = Math.floor(Math.random() * 300) + 300
    
    setTimeout(() => {
      setCurrentRizz(randomRizz)
      setCounter(prev => prev + 1)
      setIsGenerating(false)
    }, delay)
  }

  return (
    <div className="space-y-6">
      {/* Categories */}
      <CategorySelector 
        categories={CATEGORY_LABELS} 
        active={activeCategory} 
        onSelect={setActiveCategory} 
      />
      
      {/* Card */}
      <RizzCard 
        rizz={currentRizz} 
        isGenerating={isGenerating}
        category={currentRizz?.category || activeCategory}
      />

      {/* Action Row */}
      <GenerateButton onClick={generateRizz} isGenerating={isGenerating} />

      {/* Counter */}
      {counter > 0 && (
        <p className="text-center text-[11px] text-dark/20 font-mono">
          {counter} {counter === 1 ? 'line' : 'lines'} generated
        </p>
      )}
    </div>
  )
}
