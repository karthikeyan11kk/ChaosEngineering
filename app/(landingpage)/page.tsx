"use client"

import type React from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { FileText, Zap, Shield, CheckCircle2, ArrowRight} from "lucide-react"

export default function Page() {
  const router = useRouter()

  const viewExistingFiles = () => {
    router.push('/chos/cmbc1mmv4006ru0zcqt77v0dx')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden">
      {/* Modern background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-48 h-48 sm:w-72 sm:h-72 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-40 h-40 sm:w-60 sm:h-60 bg-gradient-to-r from-indigo-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}} />
        <div className="absolute top-1/2 left-0 w-32 h-32 sm:w-48 sm:h-48 bg-gradient-to-r from-teal-400/20 to-blue-400/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '4s'}} />
      </div>

      {/* Floating geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-2 h-2 sm:w-3 sm:h-3 bg-blue-500/30 rotate-45 animate-bounce" style={{animationDelay: '1s'}} />
        <div className="absolute bottom-1/3 left-1/4 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-purple-500/30 rounded-full animate-bounce" style={{animationDelay: '3s'}} />
        <div className="absolute top-2/3 right-1/4 w-1 h-4 sm:w-1 sm:h-6 bg-indigo-500/30 animate-bounce" style={{animationDelay: '5s'}} />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-6 py-6 sm:py-8 lg:py-8 min-h-screen flex flex-col justify-center">
        <div className="w-full max-w-2xl lg:max-w-3xl mx-auto">
          {/* Enhanced Hero Header */}
          <div className="text-center mb-6 sm:mb-8 lg:mb-12">
            <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-md rounded-full px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-6 shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300">
              <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-green-500 rounded-full animate-pulse" />
              <FileText className="w-3 h-3 sm:w-4 sm:h-4 text-slate-600" />
              <span className="text-xs font-semibold text-slate-700 tracking-wide">CHAOS ENGINEERING</span>
            </div>
            
            <h1 className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-black text-slate-900 mb-4 sm:mb-6 leading-tight tracking-tight px-2">
              Transform Your
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent block sm:inline"> Chaos Testing</span>
            </h1>
            
            <p className="text-base sm:text-lg lg:text-xl text-slate-600 mb-6 sm:mb-8 px-4 leading-relaxed max-w-2xl mx-auto">
              Streamline your chaos engineering workflow with intelligent scenario management and comprehensive testing protocols.
            </p>
            
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-10 px-2">
              {[
                { icon: CheckCircle2, text: "Smart Analysis", color: "from-green-500 to-emerald-600" },
                { icon: Shield, text: "Secure Testing", color: "from-blue-500 to-cyan-600" },
                { icon: Zap, text: "Fast Results", color: "from-purple-500 to-violet-600" }
              ].map((badge, index) => (
                <div key={index} className={`flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r ${badge.color} rounded-full px-3 sm:px-4 py-2 sm:py-2.5 text-sm font-semibold text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105`}>
                  <badge.icon className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span>{badge.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="text-center mb-6 sm:mb-8">
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Button
                onClick={viewExistingFiles}
                variant="outline"
                className="backdrop-blur-lg  bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 text-white text-base shadow-lg hover:text-white hover:shadow-xl transition-all duration-300 text-sm sm:text-base px-6 sm:px-8 py-3 sm:py-4 rounded-xl group order-2 sm:order-1"
              >
                <span>Start Chaos Testing</span>
                <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}