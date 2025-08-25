import Hero from "../Hero/Hero"
import NavBar from "../NavBar/NavBar"


const Header = () => {
  return (
    <div className="header relative h-screen">
      <NavBar />
      <Hero />
    </div>
  )
}

export default Header
