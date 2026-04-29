export default function Navbar() {
  return (
    <nav className="flex items-center justify-between bg-blue-500 h-[7vh] p-5 text-white">
      <div className="text-lg font-bold">Fahmi Milan Amyar</div>
      <div className="flex gap-6 font-medium">
        <a href="#home" className="inline-block hover:text-blue-200 hover:scale-110 transition-all duration-300">Home</a>
        <a href="#profile" className="inline-block hover:text-blue-200 hover:scale-110 transition-all duration-300">Profile</a>
        <a href="#contact" className="inline-block hover:text-blue-200 hover:scale-110 transition-all duration-300">Contact</a>
      </div>
    </nav>
  );
}