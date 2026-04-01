import DancingCat from './DancingCat'
import AnimationControls from './AnimationControls'
import { useAnimation } from '../hooks/useAnimation'
import '../styles/layout.css'

function Layout() {
  const { isPlaying, speed, toggle, changeSpeed } = useAnimation()

  return (
    <main className="page">
      <header className="page-header">
        <h1 className="title">🐱 Dancing Cat</h1>
        <p className="subtitle">귀여운 고양이의 댄스 타임!</p>
      </header>

      <section className="cat-section">
        <DancingCat isPlaying={isPlaying} speed={speed} />
      </section>

      <section className="controls-section">
        <AnimationControls
          isPlaying={isPlaying}
          speed={speed}
          onToggle={toggle}
          onSpeedChange={changeSpeed}
        />
      </section>
    </main>
  )
}

export default Layout
