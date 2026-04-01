import catSvg from '../assets/images/cat.svg'
import '../styles/animations.css'

function DancingCat({ isPlaying, speed }) {
  const animationStyle = {
    animationPlayState: isPlaying ? 'running' : 'paused',
    animationDuration: `${2 / speed}s`,
  }

  const noteStyle1 = {
    animationPlayState: isPlaying ? 'running' : 'paused',
    animationDuration: `${1.5 / speed}s`,
  }

  const noteStyle2 = {
    animationPlayState: isPlaying ? 'running' : 'paused',
    animationDuration: `${1.8 / speed}s`,
  }

  const noteStyle3 = {
    animationPlayState: isPlaying ? 'running' : 'paused',
    animationDuration: `${2.2 / speed}s`,
  }

  return (
    <div className="cat-stage">
      {/* 음표 장식 */}
      <span className="music-note note-1" style={noteStyle1} aria-hidden="true">♪</span>
      <span className="music-note note-2" style={noteStyle2} aria-hidden="true">♫</span>
      <span className="music-note note-3" style={noteStyle3} aria-hidden="true">♩</span>
      <span className="music-note note-4" style={noteStyle1} aria-hidden="true">♬</span>

      <div
        className="cat-wrapper"
        style={animationStyle}
        role="img"
        aria-label="춤추는 귀여운 고양이"
      >
        <img src={catSvg} alt="Dancing cat" className="cat-image" />
      </div>

      {/* 그림자 */}
      <div className="cat-shadow" style={animationStyle} aria-hidden="true" />
    </div>
  )
}

export default DancingCat
