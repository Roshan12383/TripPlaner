import PageLayout from "@/components/PageLayout"
import { Badge } from "@/components/ui/badge"
import { APP_NAME } from "@/lib/helper"
import type { RootState } from "@/redux/store"
import { Sparkle, Sparkles } from "lucide-react"
import { useSelector } from "react-redux"

const Home=()=>{
    const {user}=useSelector((state:RootState)=>state.auth)
    const firstName=user?.name?.split(" ")[0]
    const tripCoins=user?.tripCoins
    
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
                </div>

              {/* Map Div */}
                <div>

                </div>
              </div>
          </section>
       </PageLayout>
    )
}

export default Home