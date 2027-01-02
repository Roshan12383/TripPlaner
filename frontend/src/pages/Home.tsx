import PageLayout from "@/components/PageLayout"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { APP_NAME, glass } from "@/lib/helper"
import type { RootState } from "@/redux/store"
import { ArrowRight, Check, Coins, History, Icon, Plane, Sparkle, Sparkles } from "lucide-react"
import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import India from "@svg-maps/india"
import { useState } from "react"
import { number } from "motion/react"
import {motion} from "motion/react"
import { FaCoins } from "react-icons/fa"

interface MapState{
  id:string;
  name:string;
  path:string
}

// interface city{
//   name:string,
//   x:number,
//   y:number
// }


const cities=[
  {name:"Manali",x:191,y:133},
  {name:"Delhi",x:186,y:210},
  {name:"Goa",x:122,y:512},
  {name:"Kerala",x:166,y:600},
  {name:"Sikkim",x:425,y:235}
]

const route="M191 133 Q150 170 186 210 Q80 360 122 512 Q120 580 166 600"

const features=[
  {
    title:"Plan a trip",
    text:"Generate personalized AI travel itineraries based on your budget, dates and interests.",
    icon:Plane,
    path:"/plan-trip"
  },
   {
    title: "Previous trips",
    text: "Explore, revisit and share your saved travel plans in one place.",
    icon: History,
    path: "/trips",
  },
  {
    title: "Buy Trip Coins",
    text: "Recharge your Trip Coins and unlock more personalized AI travel plans.",
    icon: Coins,
    path: "/home#coins",
  },
]


interface CoinPack{
  coins: number,
  price: number,
  note:string;
  popular?: boolean
}

const coinPack:CoinPack[]=[
  {coins:100, price:49, note:"Good for a trip or two"},
  {coins:500, price: 199, note: "Most picked", popular: true},
  {coins:1000, price: 349, note: "Cheapest per coin"}
]

const Home=()=>{
    const {user}=useSelector((state:RootState)=>state.auth)
    const firstName=user?.name?.split(" ")[0]
    const tripCoins=user?.tripCoins
    const navigate=useNavigate();
    const[hovered,setHovered]=useState("");
    // console.log(India);

    return(
       <PageLayout>
          <section className="pb-12 sm:pb-16 lg:pt-6">
              <div className="grid items-center gap-12 lg:grid-cols-2">
                {/* Text Div */}
                <div className="text-center lg:text-left">
                  <Badge className="gap-1 border-blue-200 bg-white/70 text-blue-700 px-3 py-1 text-xs">
                    <Sparkles className="w-3.5 h-3.5"/> Trip planning with AI 
                  </Badge>

                  <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
                     {firstName ? `${firstName}, plan` : "Plan" } your next trip in {" "}
                     <span className="bg-gradient-to-r from-blue-600 to-sky-500 bg-clip-text text-transparent"> 
                        minutes, not days.
                     </span>
                  </h1>

                  <p className="mx-auto mt-5 text-base max-w-lg text-slate-600 sm:text-lg lg:mx-0">
                    Give us your dates, budget and what you enjoy. {APP_NAME} puts together a day-by-day 
                    plan that you can change however you like.
                  </p>

                  <div className="mt-7 flex flex-col itmes-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
                      <Button className="h-12 w-full bg-blue-600 rounded-xl px-6 text-base text-white
                         shadow-lg hover:bg-blue-700 sm:w-auto shadow-blue-600/25"
                      onClick={()=>navigate("/plan-trip")}>
                        Plan a trip  <ArrowRight className="w-4 h-4"/>
                      </Button>

                      <Button onClick={()=>navigate("/trips")}  variant="outline"
                      className="h-12 w-full border-blue-200 rounded-xl bg-white/60 px-6 text-base 
                        text-slate-800 hover:bg-white sm:w-auto">
                         See my trips
                      </Button>
                  </div>


                  <div className="mx-auto mt-10 grid grid-cols-3 gap-4 max-w-md text-center lg:mx-0 lg:text-left">
                    {
                      [
                        ["Day-wise", "itineraries"],
                        ["Budget", "aware"],
                        ["Watch", "anything"]
                      ].map(([a,b])=>(
                        <div key={a}>
                          <dt className="text-lg font-bold text-slate-800 sm:text-xl">
                             {a}
                          </dt>
                          <dd className="text-xs text-slate-500 sm:text-sm">
                            {b}
                          </dd>
                        </div>
                      ))
                    }
                  </div>
                </div>

              {/* Map Div */}
                <div className="relative mx-auto w-full max-w-md">
                   <div className={`rounded-3xl p-4 sm:p-6 ${glass}`}>
                      <svg viewBox={India.viewBox} className="mx-auto w-full max-w-[18rem] sm:max-w-xs">
                         {India.locations.map((state:MapState)=>(
                           <path key={state.id} 
                             d={state.path}
                             onMouseEnter={()=>setHovered(state.name ?? "")}
                             onMouseLeave={()=>setHovered("")}
                             onClick={()=>setHovered(state.name ?? "")}
                             className="fill-blue-100 stroke-blue-300 cursor-pointer transition-colors 
                                hover:fill-blue-300"
                                strokeWidth={1}
                           />
                        ))}

                        <motion.path 
                          initial={{pathLength:0}}
                          animate={{pathLength:1}}
                          transition={{duration:2.5, ease:"easeInOut"}}
                          d={route}   strokeDasharray="6 6"
                          stroke="#2563eb" strokeWidth={2} fill="none" className="pointer-event-none"
                         >

                        </motion.path>

                         {
                          cities.map(({name,x,y})=>(
                            <g key={name} className="pointer-event-none">
                              <circle cx={x} cy={y} r={6} fill="#2563eb" stroke="white" strokeWidth={2}/>

                              <text  x={x+10} y={y+5} fontSize={18} fill="#0f172a" stroke="white"
                                strokeWidth={4} paintOrder="stroke">
                                 {name}
                              </text>
                            </g>
                          ))
                         }
                      </svg>

                      <p className="mt-1 h-5 text-center text-sm sm:text-md text-slate-500">
                        {hovered || "Tab a state"}
                      </p>
                   </div>


                   <motion.div
                   animate={{y:[0,-8,0]}}
                   transition={{duration:5,repeat:Infinity,ease:"easeInOut"}}
                    className={`absolute top-10 -left-4 hidden rounded-xl px-3 py-2 text-sm sm:block
                         lg:-left-10 ${glass}`}
                   > 
                      <p className="font-semibold">Goa • 4 days</p>
                      <p className="text-xs text-slate-500">Around ₹18,000</p>
                   </motion.div>


                   <motion.div
                   animate={{y:[0,8,0]}}
                   transition={{duration:5,repeat:Infinity,ease:"easeInOut"}}
                    className={`absolute bottom-16 -right-4 hidden rounded-xl px-3 py-2 text-sm sm:block
                         lg:-right-8 ${glass}`}
                   > 
                      <p className="font-semibold">Manali • 5 days</p>
                      <p className="text-xs text-slate-500">Plan ready</p>
                   </motion.div>
                </div>
              </div>
          </section>


          <section className="py-12 sm:py-16">
             <div className="mx-auto max-w-xl text-center">
                <h2 className="text-2xl font-bold sm:text-3xl">
                  Everything for the trip, in one place
                </h2>

                <p className="mt-3 text-slate-500" >
                  Start from any of these.
                </p>
             </div>

             <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {features.map(({title,text,icon:Icon,path})=>(
                <button key={title}   onClick={()=>navigate(path)}
                  className={`group rounded-2xl p-6 text-left transition hover:-translate-y-1 hover:bg-white/80
                  ${glass}`}
                >
                  <Icon className="h-6 w-6 text-blue-600"/>    
                  <h2 className="font-semibold mt-4 text-lg">{title}</h2>
                  <p className="text-sm text-slate-600 mt-1.5">{text}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-600">
                     Open
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1"/>
                  </span>

                </button>
              ))}
             </div>
          </section>

          <section id="coins" className="scroll-mt-20 py-12 sm:py-16">
            <div className="mx-auto max-w-xl text-center">
              <h2 className="text-2xl sm:text-3xl font-bold">
                Trip Coins
              </h2>

              <p className="mt-3 text-slate-600 ">
                 Each plan uses some coins. you have  
                 <span className="font-semibold text-slate-900"> {tripCoins} </span>
                 right now. 
              </p>
            </div>
            
            <div className="grid gap-4 mx-auto mt-10 max-w-4xl sm:grid-cols-3">
              {coinPack.map(({coins,price,note,popular})=>(
                 <div key={coins} className={`${glass} flex flex-col rounded-2xl p-6
                  ${popular ? "ring-2 ring-blue-500" :""} `}> 
                     <p className="text-sm text-slate-500">{note}</p>
                     <p className="mt-2 flex items-center gap-2 text-2xl font-bold">
                      <FaCoins className="text-blue-600 text-lg"/> {coins}
                      </p>
                      
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
                        <Check className="h-4 w-4 text-blue-600"/> One-time, no subscription
                      </p>

                      <Button className={`mt-6 rounded-lg 
                        ${popular?"bg-blue-600 text-white hover:bg-blue-700":"border border-blue-200 bg-white/70 text-slate-900 hover:bg-white"} 
                        `}>
                          Buy for ₹{price}
                      </Button>
                 </div>
              ))}
            </div>
          </section>


          <section className="pb-8">
              <div className="rounded-3xl bg-gradient-to-br from-blue-600 to-sky-500 px-6 py-10 text-center
                text-white shadow-xl shadow-blue-600/20 sm:py-14">
                   <h2 className="text-2xl sm:text-3xl font-semibold">
                       Got a place in mind?
                   </h2>

                   <p className="text-blue-50 mx-auto mt-3 max-w-md">
                      Start with the destination, we'll sort the rest out with you.
                   </p>

                   <Button onClick={()=>navigate("/plan-trip")}
                   className="h-12 mt-6 px-6 rounded-xl bg-white text-blue-700 hover:bg-blue-50">
                    Plan a trip <ArrowRight className="ml-2 h-4 w-4"/>
                   </Button>
              </div>
          </section>
       </PageLayout>
    )
}

export default Home