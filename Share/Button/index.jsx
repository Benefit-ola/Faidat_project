import React from 'react'

const Button = ({ children, className }) => {
  return (
    <button className={` text-white px-7 py-1 rounded-lg hover:bg-orange-600 ${className}`}>
      {children}
    </button>
  )
}

export default Button
