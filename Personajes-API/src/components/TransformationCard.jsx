const TransformationCard = ({ name }) => {
  return (
    <div className="bg-black rounded-xl p-5 border border-gray-800 hover:border-yellow-500 hover:shadow-lg hover:shadow-yellow-500/5 transition-all group cursor-pointer">
      <div className="flex items-center gap-3">
        
        <div className="w-10 h-10 bg-yellow-900/30 rounded-lg flex items-center justify-center group-hover:bg-yellow-900/50 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-yellow-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
          </svg>
        </div>
        <div>
          <h4 className="text-yellow-400 font-semibold text-lg group-hover:text-yellow-300 transition-colors">{name}</h4>
          <p className="text-gray-600 text-xs mt-1">Transformación</p>
        </div>
      </div>
    </div>
  )
}

export default TransformationCard 