import { APP_NAME } from "@/lib/helper";
import { Plane } from "lucide-react";
import { motion } from "motion/react";

const LoadingScreen = () => {
    return (
        <div className="relative flex min-h-screen flex-col items-center justify-center gap-5 
        overflow-hidden bg-gradient-to-b from-[#e8f0ff] via-white to-[#f3f7ff] text-slate-700">
           
           <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-blue-300/40
            blur-3xl" />

          
           <motion.div
               animate={{ rotate: 360 }}
               transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
               className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full
                border border-dashed border-blue-400"
           >
               <Plane className="absolute -top-3 h-6 w-6 rotate-45 text-blue-600" />
           </motion.div>

    
           <div className="relative z-10 text-center"> 
               <h2 className="text-xl font-semibold">
                   {APP_NAME}
               </h2>

               <motion.p
                   animate={{ opacity: [0.4, 1, 0.4] }}
                   transition={{ duration: 3, repeat: Infinity }}
                   className="mt-1 text-sm text-slate-500"
               >
                   Loading your trips...
               </motion.p>
           </div>

        </div>
    );
};

export default LoadingScreen;
