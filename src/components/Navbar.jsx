import brandLogo from "../assets/imgs/brand_logo.png";

const Navbar = () => {
  return (
    <div>
      <nav className="flex justify-between items-center max-w-1280px h-[72px] ">
        <div >
          <img className="flex items-center" src={brandLogo} alt="Brand Logo" />
        </div>

        <ul className="flex gap-4 ">
          <li className="font-semibold font-16px font-wieght-600">
            <a href="#">Menu</a>
          </li>
          <li className="font-semibold font-16px font-wieght-600">
            <a href="#">Location</a>
          </li>
          <li className="font-semibold font-16px font-wieght-600">
            <a href="#">About</a>
          </li>
          <li className="font-semibold font-16px font-wieght-600">
            <a href="#">Contact</a>
          </li>
        </ul>
          <button className="px-56px py-6px h-32px bg-red-600 text-white font-medium">Login</button>

      </nav>
    </div>
  );
};

export default Navbar;
