import React, { useEffect, useState, useRef } from 'react'
import axios from 'axios'
import Card from './components/Card'
import Lightbox from './components/Lightbox'

const App = () => {
  const [userData, setUserData] = useState([])
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedPhoto, setSelectedPhoto] = useState(null)
  const [hasMore, setHasMore] = useState(true)
  
  const loaderRef = useRef(null)

  const getData = async (pageNum, isNew = false) => {
    if (loading) return
    setLoading(true)
    try {
      const response = await axios.get(`https://picsum.photos/v2/list?page=${pageNum}&limit=12`)
      if (response.data.length === 0) {
        setHasMore(false)
      } else {
        setUserData(prev => isNew ? response.data : [...prev, ...response.data])
      }
    } catch (error) {
      console.error("Error fetching data:", error)
    } finally {
      setLoading(false)
    }
  }

  // Initial load
  useEffect(() => {
    getData(1, true)
  }, [])

  // Infinite Scroll Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          setPage(prev => prev + 1)
        }
      },
      { threshold: 1.0 }
    )

    if (loaderRef.current) {
      observer.observe(loaderRef.current)
    }

    return () => observer.disconnect()
  }, [hasMore, loading])

  // Load more when page changes
  useEffect(() => {
    if (page > 1) {
      getData(page)
    }
  }, [page])

  const filteredData = userData.filter(item => 
    item.author.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white selection:bg-indigo-500/30">
      {/* Premium Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-40 glass px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/20">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
            </div>
            <h1 className="text-xl font-bold tracking-tight hidden sm:block">
              Lumina<span className="text-indigo-500">Gallery</span>
            </h1>
          </div>

          <div className="flex-1 max-w-md relative group">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-indigo-400 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            </div>
            <input 
              type="text" 
              placeholder="Search by author..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:bg-white/10 transition-all text-sm"
            />
          </div>

          <div className="flex items-center gap-4">
             <button className="hidden md:flex px-4 py-2 bg-white/5 hover:bg-white/10 rounded-full text-sm font-medium transition-all">
                Favorites
             </button>
             <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 p-[2px]">
                <div className="h-full w-full rounded-full bg-[#0a0a0c] flex items-center justify-center overflow-hidden">
                   <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Zakki" alt="User" className="w-full h-full object-cover" />
                </div>
             </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight text-gradient">
            Discover breathtaking <br className="hidden md:block" /> visuals from around the world.
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
            A curated collection of high-resolution photography powered by Picsum. 
            Experience a seamless, immersive gallery designed for inspiration.
          </p>
          
          <div className="flex flex-wrap justify-center gap-3">
             {['Nature', 'Architecture', 'Portrait', 'Abstract', 'Street'].map(tag => (
               <button key={tag} className="px-5 py-2 rounded-full bg-white/5 border border-white/10 hover:border-indigo-500/50 hover:bg-indigo-500/10 transition-all text-sm font-medium">
                 {tag}
               </button>
             ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <main className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredData.map((elem, idx) => (
            <Card 
              key={`${elem.id}-${idx}`} 
              elem={elem} 
              onClick={setSelectedPhoto}
            />
          ))}
          
          {/* Skeletons while loading */}
          {loading && Array.from({ length: 4 }).map((_, i) => (
            <div key={`skeleton-${i}`} className="aspect-[4/5] rounded-2xl bg-white/5 animate-pulse" />
          ))}
        </div>

        {/* Infinite Scroll Trigger */}
        <div ref={loaderRef} className="h-20 flex items-center justify-center mt-12">
          {loading && <span className="loader"></span>}
          {!hasMore && <p className="text-gray-500">No more photos to load.</p>}
        </div>
      </main>

      {/* Lightbox Modal */}
      <Lightbox 
        photo={selectedPhoto} 
        onClose={() => setSelectedPhoto(null)} 
      />

      {/* Floating Action Button */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 h-12 w-12 rounded-full glass flex items-center justify-center hover:bg-indigo-600 transition-all shadow-xl group"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-y-1 transition-transform"><polyline points="18 15 12 9 6 15"></polyline></svg>
      </button>
    </div>
  )
}

export default App