import React, { useState } from 'react'

const Card = ({ elem, onClick }) => {
  const [isLiked, setIsLiked] = useState(false)

  return (
    <div 
      className="group relative glass-card aspect-[4/5] overflow-hidden rounded-2xl animate-fade-in-up"
      onClick={() => onClick(elem)}
    >
      {/* Image Container */}
      <div className="h-full w-full overflow-hidden">
        <img
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          src={elem.download_url}
          alt={elem.author}
          loading="lazy"
        />
      </div>

      {/* Overlay - Bottom Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Action Buttons (Top Right) */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-4 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
        <button 
          onClick={(e) => {
            e.stopPropagation()
            setIsLiked(!isLiked)
          }}
          className={`p-2 rounded-full backdrop-blur-md transition-colors ${isLiked ? 'bg-red-500 text-white' : 'bg-white/10 text-white hover:bg-white/20'}`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill={isLiked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
        </button>
      </div>

      {/* Info Container (Bottom) */}
      <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <p className="text-xs font-medium text-indigo-400 uppercase tracking-widest mb-1">Photography</p>
        <h3 className="text-lg font-bold text-white leading-tight mb-3">
          {elem.author}
        </h3>
        
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400">ID: {elem.id}</span>
          <div className="flex gap-2">
            <button className="text-white/70 hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Card