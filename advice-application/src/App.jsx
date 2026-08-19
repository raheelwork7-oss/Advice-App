import React, { useState } from 'react'

const App = () => {

  const [step, setStep] = useState(0)

  const advice = [
    "Career Advice — career, skills aur future field choose karne ke liye",
    "Relationship Advice — relationship aur future decisions ke liye",
    "Health Advice — health aur healthy habits ke liye",
  ]

  const nextStep = () => {
    setStep((step + 1) % 3)
  }

  const previousStep = () => {
    setStep((step - 1 + 3) % 3)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-sky-100 flex items-center justify-center px-5 py-10">

      <div className="w-full max-w-3xl">

        <div className="text-center mb-14">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
            Advice
          </h1>

          <p className="text-slate-400 mt-2">
            Find the right guidance for you
          </p>
        </div>

        <div className="flex justify-center items-start gap-10 md:gap-24 mb-14">

          <div className="flex flex-col items-center">
            <div
              className={`w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold transition-all duration-500 ${
                step === 0
                  ? "bg-blue-500 text-white scale-110 shadow-[0_0_0_7px_rgba(59,130,246,0.12),0_10px_30px_rgba(59,130,246,0.25)]"
                  : "bg-white text-slate-400 border border-slate-200 shadow-sm"
              }`}
            >
              1
            </div>

            <span
              className={`mt-4 text-sm font-semibold transition-all duration-500 ${
                step === 0 ? "text-blue-600" : "text-slate-400"
              }`}
            >
              Career
            </span>
          </div>

          <div className="flex flex-col items-center">
            <div
              className={`w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold transition-all duration-500 ${
                step === 1
                  ? "bg-blue-500 text-white scale-110 shadow-[0_0_0_7px_rgba(59,130,246,0.12),0_10px_30px_rgba(59,130,246,0.25)]"
                  : "bg-white text-slate-400 border border-slate-200 shadow-sm"
              }`}
            >
              2
            </div>

            <span
              className={`mt-4 text-sm font-semibold transition-all duration-500 ${
                step === 1 ? "text-blue-600" : "text-slate-400"
              }`}
            >
              Relationship
            </span>
          </div>

          <div className="flex flex-col items-center">
            <div
              className={`w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold transition-all duration-500 ${
                step === 2
                  ? "bg-blue-500 text-white scale-110 shadow-[0_0_0_7px_rgba(59,130,246,0.12),0_10px_30px_rgba(59,130,246,0.25)]"
                  : "bg-white text-slate-400 border border-slate-200 shadow-sm"
              }`}
            >
              3
            </div>

            <span
              className={`mt-4 text-sm font-semibold transition-all duration-500 ${
                step === 2 ? "text-blue-600" : "text-slate-400"
              }`}
            >
              Health
            </span>
          </div>

        </div>

        <div className="relative max-w-2xl mx-auto">

          <div className="absolute -inset-4 bg-blue-300/20 blur-3xl rounded-[40px]"></div>

          <div className="relative bg-white/95 backdrop-blur-xl rounded-[30px] border border-white shadow-[0_25px_70px_rgba(59,130,246,0.18)] p-7 md:p-10">

            <div className="flex items-center justify-between mb-8">

              <div>
                <p className="text-xs uppercase tracking-[3px] text-blue-500 font-semibold">
                  Step {step + 1}
                </p>

                <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mt-2">
                  {step === 0 && "Career Advice"}
                  {step === 1 && "Relationship Advice"}
                  {step === 2 && "Health Advice"}
                </h2>
              </div>

              <span className="text-3xl font-bold text-blue-500">
                0{step + 1}
              </span>

            </div>

            <div className="rounded-2xl bg-blue-50 border border-blue-100 p-6 min-h-[130px] flex items-center">

              <p className="text-slate-600 text-base md:text-lg leading-7">
                {advice[step]}
              </p>

            </div>

            <div className="flex justify-between items-center mt-8">

              <button
                onClick={previousStep}
                className="px-6 py-3 rounded-xl border border-slate-200 bg-white text-slate-500 font-medium hover:bg-slate-50 hover:text-slate-700 transition-all"
              >
                Previous
              </button>

              <button
                onClick={nextStep}
                className="px-8 py-3 rounded-xl bg-blue-500 text-white font-semibold shadow-lg shadow-blue-500/25 hover:bg-blue-600 hover:-translate-y-0.5 active:scale-95 transition-all"
              >
                Next
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default App