"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { AiAnalysisStory } from "./ai-analysis-story"

type StoryData = {
    mood: string;
    paragraphs: string[];
    priority: string;
}

const eodVariations: StoryData[] = [
    {
        mood: "What a weekend! 🚀",
        paragraphs: [
            "We closed out Sunday with $18,400 in total sales. The afternoon was a bit sleepy, but the morning rush between 9 AM and 11 AM carried the day. Our Classic Latte was the undeniable top seller, accounting for almost 25% of our morning volume.",
            "On the inventory front, we ran out of oat milk completely around 2 PM. The pricing simulator shows we missed out on an estimated $120 in phantom revenue because of it! 🥛 The predictive restock model is suggesting we bump our weekly oat milk order by 15 units to prevent this next weekend. However, we did perfectly manage our pastries—zero food waste today!",
            "Customer loyalty was strong: we saw 45 familiar faces come back today, and we successfully signed up 8 new customers to the Bronze tier! Even better, we processed exactly zero refunds today, which means order accuracy was flawless."
        ],
        priority: "We need an emergency Oat Milk run before we open, and be sure to shout out Aisha—her average order completion time was 20% faster than the team average today! 🏃‍♂️"
    },
    {
        mood: "Monday in the books 📚",
        paragraphs: [
            "We completely crushed it today, hitting $14,200 in revenue and beating our Monday baseline by 12%. The 1 PM lunch rush was unexpectedly massive, driving almost $4,000 in just two hours.",
            "Inventory is looking mostly healthy. Coffee Beans and Caramel Syrup are categorized as 'Fast Moving' right now. However, paper cups dipped below our minimum safety threshold. We also have an overstock warning on Vanilla Syrup—might be time to run a Vanilla Latte promo to clear it out! 📦",
            "We had a slight hiccup with customer satisfaction this morning. We processed 4 'Wrong Order' refunds totaling $28 during the peak rush. It seems the new POS flow might be tripping up the newer staff."
        ],
        priority: "Have a quick 5-minute huddle with the morning crew to double-check ticket modifications, and don't forget to order those paper cups!"
    },
    {
        mood: "Solid Tuesday ☕",
        paragraphs: [
            "We had an incredibly steady flow all day, finishing at $13,100. There were no crazy spikes, which made it a very manageable shift for the floor staff.",
            "Let's talk inventory. The Classic Latte is still our MVP, but the Matcha powder hasn't moved in 5 days. It's officially flagged as 'Slow Moving' and we're at risk of it expiring next month. 🍵",
            "Customer engagement was the highlight today. We acquired 14 new Bronze members, and our 'Repeat Customer' rate hit 68% for the day. People are loving the vibe in here."
        ],
        priority: "Try running a 'Double Points on Matcha' promotion specifically targeting our new Bronze members. It'll clear out the slow-moving inventory and get them to visit again! 🎉"
    },
    {
        mood: "Wild Wednesday 🎢",
        paragraphs: [
            "The morning was super quiet, but out of nowhere, a massive 2 PM rush brought in 40% of our daily cash, pushing us to $15,800!",
            "Because of that completely unpredictable spike, our inventory took a hit. We're critically low on milk and pastry mix. 🥐 On the bright side, the 'What-If' pricing simulator suggests we could actually raise the price of our Avocado Toast by $0.50 without hurting demand, which would boost our daily margin by $45.",
            "Staff performance was phenomenal during the rush. Despite the huge line, wait times never exceeded 5 minutes. We also upgraded 3 customers from Bronze to Silver tier today! 🥈"
        ],
        priority: "Get milk ASAP before we open, and maybe test that $0.50 price bump on the Avocado Toast. 📈"
    },
    {
        mood: "Awesome vibes ✨",
        paragraphs: [
            "We finished Thursday at $12,700. While slightly below our target, our profit margin was higher than usual because we sold a ton of high-margin seasonal iced drinks.",
            "Inventory check: We have plenty of stock across the board, but Caramel Syrup is totally full, so skip ordering that for now. 🍂 We did notice a slight dip in pastry sales, so we might have some day-old muffins to discount tomorrow.",
            "We had 14 new people sign up for rewards today! 🎁 However, just watch out for staffing costs—we had 4 people on the floor during the quiet mid-morning, which ate into our hourly profit."
        ],
        priority: "Adjust the schedule to cut one person from the 10 AM - 12 PM block, and put out a 'Day-Old Pastry' basket at the register for a quick upsell!"
    },
    {
        mood: "Friday flew by 🌪️",
        paragraphs: [
            "We hit $17,200 today, crushing our weekly sales goal early! The energy was incredible and the espresso machine barely had a chance to rest.",
            "The only inventory hiccup is that our premium Coffee Beans flew off the shelves—we're down to our last 2 bags. We might actually run out by Sunday afternoon at this velocity. ☕",
            "Customers were super happy today! We maintained a perfect 5-star internal satisfaction score with zero refunds all afternoon. Plus, our Platinum members came in force today, spending 30% more than their average ticket size! ✅"
        ],
        priority: "Take a look at the weekend coffee bean order tonight and double it so we don't run dry!"
    },
    {
        mood: "Crazy Saturday 🤩",
        paragraphs: [
            "We pulled in a massive $21,300 today! It's officially our Best Day of the Week, averaging 48% above the daily mean.",
            "The line got a bit long between 9 AM and 11 AM, with wait times creeping up to 6 minutes. ⏳ Because of the sheer volume, we completely sold out of Almond Croissants by 10 AM—we definitely could have sold 20 more if we had them! 🥐",
            "Customer loyalty is paying off—nearly half of today's revenue came from existing members using their saved points."
        ],
        priority: "Try adding an extra barista to the 9 AM shift and increase the Almond Croissant order by 50%!"
    }
];

const midDayVariations: StoryData[] = [
    {
        mood: "Slow Start 👋",
        paragraphs: [
            "Sunday morning is off to a slightly slow start, but things are picking up. We've done about $4,500 so far, mostly from the breakfast rush.",
            "We've got plenty of stock right now, though I'm keeping a close eye on the oat milk—it's moving faster than expected. 🥛",
            "The team is doing great, and we've already signed up 3 new loyalty members today! I'll give you the full, deep-dive scoop tonight! 🌙"
        ],
        priority: ""
    },
    {
        mood: "Happy Monday ☀️",
        paragraphs: [
            "The morning rush was awesome. We've already hit $6,200 and Classic Lattes are flying out the door! ☕",
            "I'm monitoring the milk fridge since it's emptying fast, and our paper cups are getting dangerously low. We might need a mid-day run if the lunch rush is as busy as this morning.",
            "We had one or two 'Wrong Order' refunds, but the team quickly course-corrected. Check back at 4 PM for the full end-of-day story!"
        ],
        priority: ""
    },
    {
        mood: "Steady Tuesday 👋",
        paragraphs: [
            "Tuesday is cruising along smoothly. We're sitting at $5,100 right now. It's a very steady, manageable pace.",
            "Pastries are selling much faster than usual today! 🥐 We might sell out of muffins before 2 PM. On the flip side, that Matcha powder is still barely moving.",
            "I'll keep watching the numbers, tracking our loyalty sign-ups, and give you a complete breakdown later today."
        ],
        priority: ""
    },
    {
        mood: "Mid-week Pulse 📅",
        paragraphs: [
            "It's been pretty quiet so far this Wednesday. We're at $4,800, but the team is doing a fantastic job up-selling pastries with every coffee! 📈",
            "I'm watching our stock to make sure we're ready for the afternoon crowd. Everything looks stable for now.",
            "Customer satisfaction is high today, zero refunds so far! Full, detailed update coming soon at the end of your shift!"
        ],
        priority: ""
    },
    {
        mood: "Breezy Thursday 🌟",
        paragraphs: [
            "Thursday morning was an absolute breeze. We've done $5,500 in sales, and the team is super fast today—averaging just 4 minutes an order! ⚡",
            "Everything is fully stocked. Caramel syrup is still totally full, so we won't need to reorder that anytime soon.",
            "We've had a lot of repeat customers stop in today. I'll get you all the granular details and insights tonight!"
        ],
        priority: ""
    },
    {
        mood: "TGIF 🎉",
        paragraphs: [
            "The morning rush was intense, but we're already at $8,000! The team handled the pressure like absolute pros.",
            "We're using up a ton of backup paper cups though, and coffee beans are moving at 'Fast' velocity. 🥤 We'll need to check stock levels carefully this afternoon.",
            "The vibe is great and customers are happy. I'll synthesize all today's data and send you the complete wrap-up at 4 PM."
        ],
        priority: ""
    },
    {
        mood: "Packed Saturday 🤯",
        paragraphs: [
            "The place is packed, and we've already cleared $10,000! The espresso machine is getting a serious workout today! ☕",
            "We are burning through Almond Croissants—I think we're going to sell out within the hour. Wait times got a little high around 10 AM, but the team recovered nicely.",
            "I'll send you the full, massive breakdown of our peak day tonight once things calm down!"
        ],
        priority: ""
    }
];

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

    let storyData: StoryData;
    let title = "";

    if (viewingYesterday || isEndOfDay) {
        title = viewingYesterday ? "Yesterday's AI Analysis" : "End of Day AI Analysis"
        const targetDay = viewingYesterday ? (day === 0 ? 6 : day - 1) : day
        storyData = eodVariations[targetDay]
    } else {
        title = "Live Business Health"
        storyData = midDayVariations[day]
    }

    return (
        <div className="mb-8 flex flex-col gap-4 items-center">
            <AiAnalysisStory 
                title={title}
                subtitle="Synthesizing sales, inventory & customers"
                mood={storyData.mood}
                paragraphs={storyData.paragraphs}
                priority={storyData.priority}
            />

            {!isEndOfDay && (
                <div className="pt-2 flex flex-col sm:flex-row gap-3 items-center">
                    <Button 
                        variant="ghost" 
                        size="sm"
                        className="text-slate-500 hover:text-slate-800 h-9 px-4 text-xs font-medium transition-all rounded-full border border-transparent hover:border-slate-200"
                        onClick={() => setViewingYesterday(!viewingYesterday)}
                    >
                        {viewingYesterday ? "← Back to Live Business Health" : "Read Yesterday's Full Story →"}
                    </Button>
                    <Button 
                        variant="outline" 
                        size="sm"
                        className="text-blue-600 border-blue-200 bg-blue-50/50 hover:bg-blue-100 h-9 px-4 text-xs font-medium transition-all rounded-full"
                        onClick={() => alert("Loading full business details...")}
                    >
                        Show more to see full business details
                    </Button>
                </div>
            )}
            {isEndOfDay && (
                <div className="pt-2">
                    <Button 
                        variant="outline" 
                        size="sm"
                        className="text-blue-600 border-blue-200 bg-blue-50/50 hover:bg-blue-100 h-9 px-4 text-xs font-medium transition-all rounded-full"
                        onClick={() => alert("Loading full business details...")}
                    >
                        Show more to see full business details
                    </Button>
                </div>
            )}
        </div>
    )
}
