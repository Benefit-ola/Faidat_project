import React from 'react'

const AboutCard = ({ icon, title, description }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mt-4 border border-gray-200 w-full md:w-1/3">
      <div className="text-orange-400 text-4xl mb-2">{icon}</div>
      <h3 className="font-bold text-xl mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  )
}

export default AboutCard
