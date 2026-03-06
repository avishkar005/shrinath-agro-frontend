import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout({ children }) {
  return (
    <>
      {/* Film grain overlay */}
      <div className="grain pointer-events-none" aria-hidden />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  )
}
