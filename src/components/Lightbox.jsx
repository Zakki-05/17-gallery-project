import React from 'react'

const Lightbox = ({ photo, onClose }) => {
  if (!photo) return null

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 animate-fade-in"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.9)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <button 
        className="absolute top-6 right-6 text-white hover:text-gray-300 transition-colors"
        onClick={onClose}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </button>

      <div 
        className="relative max-w-5xl w-full max-h-full flex flex-col items-center gap-4 animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        <img 
          src={photo.download_url} 
          alt={photo.author}
          className="max-h-[80vh] w-auto object-contain rounded-lg shadow-2xl"
        />
        
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-1">{photo.author}</h2>
          <p className="text-gray-400 text-sm">Original Resolution: {photo.width} x {photo.height}</p>
          
          <div className="mt-6 flex gap-4 justify-center">
            <a 
              href={photo.download_url} 
              download 
              target="_blank"
              rel="noreferrer"
              className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full font-medium transition-all"
            >
              Download HD
            </a>
            <a 
              href={photo.url} 
              target="_blank" 
              rel="noreferrer"
              className="px-6 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full font-medium transition-all"
            >
              View on Unsplash
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Lightbox
