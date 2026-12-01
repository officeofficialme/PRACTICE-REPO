const Navbar = () => {
  return (
    <nav className="sticky top-0 w-fit">
      <ul className="">
        <li className="px-2 py-1 bg-blue-200 w-fit mb-2 ">
            <a href="/">React Home</a>
        </li>
        <li className="px-2 py-1 bg-blue-200 w-fit mb-2 ">
            <a href="/context-api">Context API</a>
        </li>
        <li className="px-2 py-1 bg-blue-200 w-fit mb-2 ">
            <a href="/mouse-effect">Mouse Effect</a>
        </li>
        <li className="px-2 py-1 bg-blue-200 w-fit mb-2 ">
            <a href="/scroll-based-animation">Scroll Based Animation</a>
        </li>
        <li className="px-2 py-1 bg-blue-200 w-fit mb-2 ">
            <a href="/image-with-rings">Image With Rings</a>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
