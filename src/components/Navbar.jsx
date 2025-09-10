import brandLogo from "../assets/imgs/brand_logo.png";

const Navbar = () => {
  return (
    <div>
      <nav className="flex justify-between m-0x-20 items-center">
        <div className="flex items-center">
          <img src={brandLogo} alt="Brand Logo" />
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

        <button className="font-500 bg-red-600 text-white px-24px">Login</button>
      </nav>
    </div>
  );
};

export default Navbar;
