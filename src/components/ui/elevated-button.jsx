import React from 'react'

function ElevatedButton({buttonText}) {
  return (
        <button
      className={`
        w-full
           relative p-2 font-semibold text-sm my-1 text-white 
        bg-cta rounded-lg 
        shadow-[0_4px_0_0_#EADDCA] 
        active:shadow-[0_0_0_0] 
        active:translate-y-1
        transition-all duration-150
      `}
    >
      {buttonText}
    </button>
  )
}

export default ElevatedButton