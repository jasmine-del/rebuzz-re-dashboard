"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Sparkles, BrainCircuit, History } from "lucide-react"
import { Button } from "@/components/ui/button"

export function AiOverview() {
    const [currentTime, setCurrentTime] = useState<Date | null>(null)
    const [viewingYesterday, setViewingYesterday] = useState(false)

    useEffect(() => {
        setCurrentTime(new Date())
    }, [])

    if (!currentTime) return null

    const hour = currentTime.getHours()
    const day = currentTime.getDay()
    const isEndOfDay = hour >= 16 // 4 PM or later

    // Generate the summary text based on the time of day and vary it by day of week
    let summaryText: string[] = []
    let greeting = ""

    const eodVariations = [
        // Sunday (0)
        [
            "What a weekend! 🚀 We closed out Sunday with $18,400 in total sales. The afternoon was a bit sleepy, but the morning rush between 9 AM and 11 AM carried the day. Our Classic Latte was the undeniable top seller, accounting for almost 25% of our morning volume.",
            "On the inventory front, we ran out of oat milk completely around 2 PM. The pricing simulator shows we missed out on an estimated $120 in phantom revenue because of it! 🥛 The predictive restock model is suggesting we bump our weekly oat milk order by 15 units to prevent this next weekend. However, we did perfectly manage our pastries—zero food waste today!",
            "Customer loyalty was strong: we saw 45 familiar faces come back today, and we successfully signed up 8 new customers to the Bronze tier! Even better, we processed exactly zero refunds today, which means order accuracy was flawless.",
            "Top priority for tomorrow: We need an emergency Oat Milk run before we open, and be sure to shout out Aisha—her average order completion time was 20% faster than the team average today! 🏃‍♂️"
        ],
        // Monday (1)
        [
            "Monday is officially in the books! 📚 We completely crushed it today, hitting $14,200 in revenue and beating our Monday baseline by 12%. The 1 PM lunch rush was unexpectedly massive, driving almost $4,000 in just two hours.",
            "Inventory is looking mostly healthy. Coffee Beans and Caramel Syrup are categorized as 'Fast Moving' right now. However, paper cups dipped below our minimum safety threshold. We also have an overstock warning on Vanilla Syrup—might be time to run a Vanilla Latte promo to clear it out! 📦",
            "We had a slight hiccup with customer satisfaction this morning. We processed 4 'Wrong Order' refunds totaling $28 during the peak rush. It seems the new POS flow might be tripping up the newer staff.",
            "For tomorrow: Have a quick 5-minute huddle with the morning crew to double-check ticket modifications, and don't forget to order those paper cups!"
        ],
        // Tuesday (2)
        [
            "Solid Tuesday! ☕ We had an incredibly steady flow all day, finishing at $13,100. There were no crazy spikes, which made it a very manageable shift for the floor staff.",
            "Let's talk inventory. The Classic Latte is still our MVP, but the Matcha powder hasn't moved in 5 days. It's officially flagged as 'Slow Moving' and we're at risk of it expiring next month. 🍵",
            "Customer engagement was the highlight today. We acquired 14 new Bronze members, and our 'Repeat Customer' rate hit 68% for the day. People are loving the vibe in here.",
            "Action item for tomorrow: Try running a 'Double Points on Matcha' promotion specifically targeting our new Bronze members. It'll clear out the slow-moving inventory and get them to visit again! 🎉"
        ],
        // Wednesday (3)
        [
            "Wild Wednesday today! 🎢 The morning was super quiet, but out of nowhere, a massive 2 PM rush brought in 40% of our daily cash, pushing us to $15,800!",
            "Because of that completely unpredictable spike, our inventory took a hit. We're critically low on milk and pastry mix. 🥐 On the bright side, the 'What-If' pricing simulator suggests we could actually raise the price of our Avocado Toast by $0.50 without hurting demand, which would boost our daily margin by $45.",
            "Staff performance was phenomenal during the rush. Despite the huge line, wait times never exceeded 5 minutes. We also upgraded 3 customers from Bronze to Silver tier today! 🥈",
            "Top priority for tomorrow: Get milk ASAP before we open, and maybe test that $0.50 price bump on the Avocado Toast. 📈"
        ],
        // Thursday (4)
        [
            "Awesome Thursday vibes! ✨ We finished the day at $12,700. While slightly below our target, our profit margin was higher than usual because we sold a ton of high-margin seasonal iced drinks.",
            "Inventory check: We have plenty of stock across the board, but Caramel Syrup is totally full, so skip ordering that for now. 🍂 We did notice a slight dip in pastry sales, so we might have some day-old muffins to discount tomorrow.",
            "We had 14 new people sign up for rewards today! 🎁 However, just watch out for staffing costs—we had 4 people on the floor during the quiet mid-morning, which ate into our hourly profit.",
            "For tomorrow: Adjust the schedule to cut one person from the 10 AM - 12 PM block, and put out a 'Day-Old Pastry' basket at the register for a quick upsell!"
        ],
        // Friday (5)
        [
            "Friday flew by! 🌪️ We hit $17,200 today, crushing our weekly sales goal early! The energy was incredible and the espresso machine barely had a chance to rest.",
            "The only inventory hiccup is that our premium Coffee Beans flew off the shelves—we're down to our last 2 bags. We might actually run out by Sunday afternoon at this velocity. ☕",
            "Customers were super happy today! We maintained a perfect 5-star internal satisfaction score with zero refunds all afternoon. Plus, our Platinum members came in force today, spending 30% more than their average ticket size! ✅",
            "Before you head home: Take a look at the weekend coffee bean order tonight and double it so we don't run dry!"
        ],
        // Saturday (6)
        [
            "Crazy busy Saturday! 🤩 We pulled in a massive $21,300 today! It's officially our Best Day of the Week, averaging 48% above the daily mean.",
            "The line got a bit long between 9 AM and 11 AM, with wait times creeping up to 6 minutes. ⏳ Because of the sheer volume, we completely sold out of Almond Croissants by 10 AM—we definitely could have sold 20 more if we had them! 🥐",
            "Customer loyalty is paying off—nearly half of today's revenue came from existing members using their saved points.",
            "Let's make an adjustment for next weekend: Try adding an extra barista to the 9 AM shift and increase the Almond Croissant order by 50%!"
        ]
    ]

    const midDayVariations = [
        [
            "Hey! 👋 Sunday morning is off to a slightly slow start, but things are picking up. We've done about $4,500 so far, mostly from the breakfast rush.",
            "We've got plenty of stock right now, though I'm keeping a close eye on the oat milk—it's moving faster than expected. 🥛",
            "The team is doing great, and we've already signed up 3 new loyalty members today! I'll give you the full, deep-dive scoop tonight! 🌙"
        ],
        [
            "Happy Monday! ☀️ The morning rush was awesome. We've already hit $6,200 and Classic Lattes are flying out the door! ☕",
            "I'm monitoring the milk fridge since it's emptying fast, and our paper cups are getting dangerously low. We might need a mid-day run if the lunch rush is as busy as this morning.",
            "We had one or two 'Wrong Order' refunds, but the team quickly course-corrected. Check back at 4 PM for the full end-of-day story!"
        ],
        [
            "Hey there! 👋 Tuesday is cruising along smoothly. We're sitting at $5,100 right now. It's a very steady, manageable pace.",
            "Pastries are selling much faster than usual today! 🥐 We might sell out of muffins before 2 PM. On the flip side, that Matcha powder is still barely moving.",
            "I'll keep watching the numbers, tracking our loyalty sign-ups, and give you a complete breakdown later today."
        ],
        [
            "Mid-week check-in! 📅 It's been pretty quiet so far this Wednesday. We're at $4,800, but the team is doing a fantastic job up-selling pastries with every coffee! 📈",
            "I'm watching our stock to make sure we're ready for the afternoon crowd. Everything looks stable for now.",
            "Customer satisfaction is high today, zero refunds so far! Full, detailed update coming soon at the end of your shift!"
        ],
        [
            "Hey! 🌟 Thursday morning was an absolute breeze. We've done $5,500 in sales, and the team is super fast today—averaging just 4 minutes an order! ⚡",
            "Everything is fully stocked. Caramel syrup is still totally full, so we won't need to reorder that anytime soon.",
            "We've had a lot of repeat customers stop in today. I'll get you all the granular details and insights tonight!"
        ],
        [
            "TGIF! 🎉 The morning rush was intense, but we're already at $8,000! The team handled the pressure like absolute pros.",
            "We're using up a ton of backup paper cups though, and coffee beans are moving at 'Fast' velocity. 🥤 We'll need to check stock levels carefully this afternoon.",
            "The vibe is great and customers are happy. I'll synthesize all today's data and send you the complete wrap-up at 4 PM."
        ],
        [
            "Wow, what a Saturday morning! 🤯 The place is packed, and we've already cleared $10,000! The espresso machine is getting a serious workout today! ☕",
            "We are burning through Almond Croissants—I think we're going to sell out within the hour. Wait times got a little high around 10 AM, but the team recovered nicely.",
            "I'll send you the full, massive breakdown of our peak day tonight once things calm down!"
        ]
    ]

    if (viewingYesterday || isEndOfDay) {
        greeting = viewingYesterday ? "Yesterday's AI Analysis" : "End of Day AI Analysis"
        const targetDay = viewingYesterday ? (day === 0 ? 6 : day - 1) : day
        summaryText = eodVariations[targetDay]
    } else {
        greeting = "Real-time AI Analysis"
        summaryText = midDayVariations[day]
    }

    return (
        <div className="relative group">
            {/* Animated gradient border effect */}
            <div className="absolute -inset-[1px] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500 blur-sm"></div>
            
            <Card className="relative border-white/40 bg-white/70 backdrop-blur-xl shadow-xl shadow-indigo-100/40 mb-8 overflow-hidden rounded-2xl">
                <div className="absolute top-0 right-0 p-4 opacity-[0.03] pointer-events-none transform group-hover:scale-110 transition-transform duration-700">
                    <BrainCircuit className="w-48 h-48 text-indigo-900" />
                </div>
                
                {/* Decorative top highlight */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400"></div>

                <CardContent className="p-6 sm:p-8">
                    <div className="flex flex-col sm:flex-row items-start gap-5 sm:gap-6">
                        <div className="relative">
                            <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shrink-0 shadow-lg shadow-indigo-200">
                                <Sparkles className="w-7 h-7 text-white" />
                            </div>
                            {!isEndOfDay && !viewingYesterday && (
                                <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-pink-500 border-2 border-white"></span>
                                </span>
                            )}
                        </div>

                        <div className="flex-1 space-y-4 relative z-10">
                            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                                <h3 className="text-sm font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 to-purple-700 uppercase tracking-widest flex items-center gap-1.5">
                                    {viewingYesterday ? <History className="w-4 h-4 text-indigo-500" /> : <BrainCircuit className="w-4 h-4 text-indigo-500" />}
                                    {greeting}
                                </h3>
                                <span className="text-[10px] sm:text-xs text-indigo-700 font-semibold px-2.5 py-1 rounded-full bg-indigo-100/80 border border-indigo-200/50 shadow-sm">
                                    Synthesizing Sales, Inventory & Customers
                                </span>
                            </div>
                            
                            <div className="text-slate-700 text-sm sm:text-base leading-relaxed max-w-4xl tracking-normal space-y-3">
                                {summaryText.map((paragraph, idx) => (
                                    <p key={idx}>{paragraph}</p>
                                ))}
                            </div>
                            
                            {!isEndOfDay && (
                                <div className="pt-2">
                                    <Button 
                                        variant="outline" 
                                        size="sm"
                                        className="text-indigo-600 border-indigo-200 hover:text-indigo-800 hover:bg-indigo-50/80 h-9 px-4 text-xs font-bold transition-all shadow-sm rounded-full"
                                        onClick={() => setViewingYesterday(!viewingYesterday)}
                                    >
                                        {viewingYesterday ? "← Back to Real-Time Pulse" : "Read Yesterday's Full Story →"}
                                    </Button>
                                </div>
                            )}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
