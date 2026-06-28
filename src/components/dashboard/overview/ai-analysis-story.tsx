import React from 'react'
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Flame, Flag } from "lucide-react"
import { Inter, Newsreader } from "next/font/google"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"

const inter = Inter({ subsets: ["latin"], weight: ["400", "500"] })
const newsreader = Newsreader({ subsets: ["latin"], weight: ["400", "500"] })

export interface AiAnalysisStoryProps {
  title: string
  subtitle: string
  mood: string
  paragraphs: string[]
  priority: string
}

export function AiAnalysisStory({
  title,
  subtitle,
  mood,
  paragraphs,
  priority
}: AiAnalysisStoryProps) {
  // Emphasis helper to highlight currency values
  const renderWithEmphasis = (text: string) => {
    const currencyRegex = /(\$[0-9,]+(?:\.[0-9]{2})?)/g
    const parts = text.split(currencyRegex)

    return parts.map((part, index) => {
      if (part.match(currencyRegex)) {
        return (
          <span key={index} className="text-emerald-600 font-medium">
            {part}
          </span>
        )
      }
      return <React.Fragment key={index}>{part}</React.Fragment>
    })
  }

  const renderSentenceWithSentiment = (sentence: string, index: number) => {
    const s = sentence.toLowerCase()
    let sentimentClass = ""
    
    // Check for negative/loss sentiments
    if (s.match(/\b(ran out|missed out|hiccup|slow moving|dangerously low|warning|slipping away|over budget|loss|dip|critically low|empty|zero|decrease|down|negative|dropped|lower|below|bad)\b/)) {
      sentimentClass = "text-red-700 bg-red-50"
    } 
    // Check for positive/profit sentiments
    else if (s.match(/\b(crushed it|crushed|phenomenal|massive|perfect|perfectly|flawless|awesome|crushing|great|high margin|fantastic|pros|packed|best day|increase|profit|positive|growth|up|surpassed|beat|higher|above|excellent|good|record)\b/)) {
      sentimentClass = "text-emerald-700 bg-emerald-50"
    }
    
    if (sentimentClass) {
      return (
        <span key={index} className={`rounded-[4px] px-1 py-0.5 -mx-1 transition-colors ${sentimentClass}`}>
          {renderWithEmphasis(sentence)}
        </span>
      )
    }
    return <React.Fragment key={index}>{renderWithEmphasis(sentence)}</React.Fragment>
  }

  const renderParagraph = (paragraph: string) => {
    // split by . ! ? followed by space or end of string, keeping punctuation attached
    const sentences = paragraph.match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/g) || [paragraph]
    return sentences.map((sentence, i) => renderSentenceWithSentiment(sentence, i))
  }

  return (
    <Card className={`max-w-[680px] w-full border-slate-200 shadow-sm ${inter.className}`}>
      <Accordion type="single" collapsible defaultValue="analysis">
        <AccordionItem value="analysis" className="border-none">
          
          <AccordionTrigger className="px-7 md:px-8 py-5 hover:no-underline hover:bg-slate-50/50 transition-colors rounded-t-xl group">
            <div className="flex flex-wrap items-center justify-between w-full pr-4">
              <div className="flex items-center gap-3.5 text-left">
                <div className="flex items-center justify-center w-10 h-10 rounded bg-indigo-50 text-indigo-500 shrink-0 group-hover:bg-indigo-100 transition-colors" aria-hidden="true">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <h2 className="text-[18px] font-medium text-slate-900 leading-tight">
                    {title}
                  </h2>
                  <p className="text-[14px] font-normal text-slate-500 mt-0.5">
                    {subtitle}
                  </p>
                </div>
              </div>
              <Badge variant="secondary" className="hidden sm:flex bg-amber-50 text-amber-700 border border-amber-200/50 items-center gap-1.5 font-medium px-2.5 py-1 shrink-0 group-hover:bg-amber-100 transition-colors">
                <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                {mood}
              </Badge>
            </div>
          </AccordionTrigger>

          <AccordionContent className="px-7 md:px-8 pb-7 md:pb-8 pt-2 border-t border-slate-100">
            <div className="sr-only">
              AI generated brief: {title}. {subtitle}
            </div>

            {/* Story body */}
            <div className={`space-y-5 text-slate-900 ${newsreader.className}`}>
              {paragraphs.map((paragraph, index) => (
                <p 
                  key={index} 
                  className={`leading-[1.8] font-normal ${
                    index === 0 ? 'text-[17px]' : 'text-[16px]'
                  }`}
                >
                  {renderParagraph(paragraph)}
                </p>
              ))}
            </div>

            {/* Priority aside */}
            {priority && (
              <div className="mt-8 border-l-[3px] border-amber-400 pl-4 py-0.5 rounded-none">
                <div className={`flex items-center gap-1.5 text-[13px] font-medium text-slate-500 mb-2 ${inter.className}`}>
                  <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                  Top priority for tomorrow
                </div>
                <p className={`text-[16px] text-slate-900 leading-[1.8] font-normal ${newsreader.className}`}>
                  {renderParagraph(priority)}
                </p>
              </div>
            )}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </Card>
  )
}
