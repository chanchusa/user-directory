import { FaHome } from "react-icons/fa"

function Navbar() {
  return (
    <nav className="bg-indigo-900 text-white p-4 flex items-center justify-between">
      <div className="flex items-center space-x-6">
        <FaHome />
        <a href="#" className="font-semibold text-lg hover:underline">
          Home
        </a>
        <a href="#faq" className="font-semibold text-lg hover:underline">
          FAQ
        </a>
      </div>
      <div className="flex items-center space-x-2">
        <a
          href="#contact"
          className="px-3 py-1 bg-gradient-to-r from-blue-500 to-blue-700 rounded-md text-white text-sm"
        >
          Contact Us
        </a>
        <a
          href="#about"
          className="px-3 py-1 bg-gradient-to-r from-blue-500 to-blue-700 rounded-md text-white text-sm"
        >
          About Us
        </a>
        <a
          href="#join"
          className="px-3 py-1 bg-gradient-to-r from-blue-500 to-blue-700 rounded-md text-white text-sm"
        >
          Join Us
        </a>
      </div>
    </nav>
  )
}

export default Navbar
