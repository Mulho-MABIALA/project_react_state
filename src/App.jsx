import React from 'react'
import './App.css'

class App extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      show: false,
      elapsedTime: 0,
      person: {
        fullName: 'Mulho -MABIALA',
        bio: 'Développeur passionné par React et JavaScript. J\'aime créer des applications web modernes et performantes.',
        imgSrc: 'https://via.placeholder.com/200?text=Jean+Dupont',
        profession: 'Développeur Full Stack'
      }
    }
  }

  componentDidMount() {
    // Démarrer le comptage du temps écoulé depuis le montage du composant
    this.intervalId = setInterval(() => {
      this.setState(prevState => ({
        elapsedTime: prevState.elapsedTime + 1
      }))
    }, 1000)
  }

  componentWillUnmount() {
    // Arrêter l'intervalle lors du démontage du composant
    if (this.intervalId) {
      clearInterval(this.intervalId)
    }
  }

  toggleShow = () => {
    this.setState(prevState => ({
      show: !prevState.show
    }))
  }

  formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${minutes}m ${secs}s`
  }

  render() {
    const { show, elapsedTime, person } = this.state

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        {/* Animated Background Elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-12">
          <div className="w-full max-w-3xl">
            {/* Header Section */}
            <div className="text-center mb-16">
              <div className="inline-block mb-6">
                <div className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full">
                  <p className="text-white text-sm font-semibold tracking-wider uppercase">Bienvenue</p>
                </div>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
                Mon <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">Profil</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Découvrez mon parcours et mes compétences
              </p>
            </div>

            {/* Timer Card */}
            <div className="mb-12 perspective">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 shadow-2xl hover:shadow-purple-500/20 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-gray-400 text-sm font-medium tracking-wider uppercase">Session active</p>
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                </div>
                <div className="text-center">
                  <div className="text-6xl font-bold font-mono bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent tracking-tighter">
                    {this.formatTime(elapsedTime)}
                  </div>
                  <p className="text-gray-500 text-sm mt-4">Temps écoulé depuis le montage du composant</p>
                </div>
              </div>
            </div>

            {/* Toggle Button */}
            <div className="text-center mb-12">
              <button
                onClick={this.toggleShow}
                className={`group relative inline-flex items-center justify-center px-10 py-4 font-bold text-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                  show
                    ? 'bg-gradient-to-r from-red-600 to-pink-600 text-white focus:ring-pink-500 shadow-lg shadow-pink-500/50 hover:shadow-pink-500/70'
                    : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white focus:ring-purple-500 shadow-lg shadow-purple-500/50 hover:shadow-purple-500/70'
                } rounded-xl overflow-hidden`}
              >
                <span className="relative z-10 flex items-center gap-2">
                  <span className="text-xl">{show ? '✕' : '✓'}</span>
                  {show ? 'Masquer le profil' : 'Afficher le profil'}
                </span>
              </button>
            </div>

            {/* Profile Card */}
            {show && (
              <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-3xl overflow-hidden shadow-2xl border border-gray-700 transform transition-all duration-500 animate-fadeIn">
                {/* Profile Header Background */}
                <div className="h-48 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full mix-blend-screen"></div>
                    <div className="absolute bottom-0 right-0 w-32 h-32 bg-white rounded-full mix-blend-screen"></div>
                  </div>
                </div>

                {/* Profile Content */}
                <div className="px-8 pb-12 pt-0">
                  {/* Profile Image */}
                  <div className="flex justify-center -mt-32 relative z-10 mb-8">
                    <div className="relative group">
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
                      <img
                        src={person.imgSrc}
                        alt={person.fullName}
                        className="relative w-48 h-48 rounded-full border-4 border-gray-800 shadow-2xl object-cover"
                      />
                    </div>
                  </div>

                  {/* Profile Information */}
                  <div className="text-center mb-10">
                    <h2 className="text-4xl font-bold text-white mb-3">{person.fullName}</h2>
                    <div className="inline-block mb-4">
                      <p className="text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text font-bold text-lg">
                        {person.profession}
                      </p>
                    </div>
                    <p className="text-gray-400 text-center max-w-xl mx-auto leading-relaxed">
                      {person.bio}
                    </p>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-10 border-t border-gray-700">
                    <div className="bg-gray-800 rounded-xl p-6 hover:bg-gray-700 transition-all duration-300 transform hover:scale-105">
                      <p className="text-gray-500 text-xs font-semibold tracking-widest uppercase mb-3">Nom</p>
                      <p className="text-xl font-bold text-white">{person.fullName}</p>
                    </div>
                    <div className="bg-gray-800 rounded-xl p-6 hover:bg-gray-700 transition-all duration-300 transform hover:scale-105">
                      <p className="text-gray-500 text-xs font-semibold tracking-widest uppercase mb-3">Rôle</p>
                      <p className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                        {person.profession}
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-4 mt-10">
                    <button className="w-full py-3 px-4 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-lg transition-all duration-300 border border-gray-600 hover:border-purple-500">
                      Contacter
                    </button>
                    <button className="w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg">
                      Suivre
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Empty State */}
            {!show && (
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-12 text-center border border-gray-700 border-dashed transform transition-all duration-500">
                <div className="mb-6">
                  <div className="inline-block p-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Profil Masqué</h3>
                <p className="text-gray-400 text-lg max-w-md mx-auto">
                  Cliquez sur le bouton "Afficher le profil" pour découvrir les informations
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }
}

export default App
