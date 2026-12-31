import { Button } from "@/components/ui/button"
import { Plane } from "lucide-react"
import { motion } from "motion/react"
import { Link } from "react-router-dom"

const PageNotFound = () => {
    return (
        <div className="relative flex min-h-screen mx-auto justify-center items-center overflow-hidden
             text-slate-700 bg-gradient-to-b from-[#e8f0ff] via-white to-[#f3f7ff] p-4">
            <motion.div
                animate={{ y: [0, 50, 0], x: [0, 30, 0] }}
                transition={{ duration: 9, repeat: Infinity }}
                className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-blue-300/40 blur-3xl 
               sm:h-96 sm:w-96"
            />

            <motion.div
                animate={{ y: [0, -50, 0], x: [0, -30, 0] }}
                transition={{ duration: 9, repeat: Infinity }}
                className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-sky-200/60 blur-3xl 
               sm:h-96 sm:w-96"
            />

            <motion.div
                initial={{ x: "-20vw" }}
                animate={{ x: "110vw", y: [0, -25, 0, 25, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="absolute left-0 top-[15%] flex -translate-y-1/2 items-center">
                <div className="h-px w-32 bg-gradient-to-r from-transparent to-blue-500" />
                <Plane className="h-9 w-9 rotate-45 text-blue-600" />
            </motion.div>


            <div className="relative w-full max-w-md rounded-3xl p-8 text-center sm:p-10 border 
                border-white/80 bg-white/55 backdrop-blur-xl shadow-[0_8px_30px_rgba(37,99,235,0.08)]">
                <h1 className="mt-4 bg-gradient-to-r from-blue-600 to-sky-500 bg-clip-text
                 text-7xl font-bold text-transparent sm:text-8xl">
                    404
                </h1>
                <p className="mt-3 text-lg font-semibold">
                    This page took a wrong turn.
                </p>
                <p className="mt-1 text-sm text-slate-600">
                    The link may be broken, or the page doesn't exist anymore.
                </p>
                <Button className="mt-6 h-11 rounded-xl bg-blue-600 px-6 text-white shadow-md 
                  shadow-blue-600/20 hover:bg-blue-700">
                    <Link to="/">Go Home</Link>
                </Button>

            </div>
        </div>
    )
}

export default PageNotFound