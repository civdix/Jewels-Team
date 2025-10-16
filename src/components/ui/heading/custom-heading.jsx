import React from 'react'

function CustomHeading({text}) {
  return (
    <div className="my-10 px-2 py-1 w-full bg-[linear-gradient(to_right,_white_0%,_white_10%,_#FFF5F2_30%,_#FFF5F2_70%,_white_100%)] text-cta special-text font-semibold text-2xl text-center">
  {text}
</div>
  )
}

export default CustomHeading