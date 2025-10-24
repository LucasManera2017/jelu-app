import logoJelu from "../../public/images/logoJelu.png"

const Navbar = () => {
  return (
    <div>
      <div className="navbar bg-base-100 px-5 shadow-sm md-px-10">
        <div className="w-full flex items-center pr-8 md:flex md:items-center md:justify-self-start md:w-[50%]">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={-1}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li className="font-mono tracking-wider text-lg ">
                <a>Produtos</a>
              </li>
              <li className="font-mono tracking-wider text-lg">
                <a>Sobre nós</a>
              </li>
              <li className="font-mono tracking-wider text-lg">
                <a>Contatos</a>
              </li>
            </ul>
          </div>
          <a href="#">
            <img
              src={logoJelu}
              alt="logo jelu"
              className="w-36 md:w-40 relative left-10"
            />
          </a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li className="font-mono tracking-wider text-lg">
              <a>Produtos</a>
            </li>
            <li className="font-mono tracking-wider text-lg">
              <a>Sobre nós</a>
            </li>
            <li className="font-mono tracking-wider text-lg">
              <a>Contatos</a>
            </li>
          </ul>
        </div>
        <div className="hidden md:flex md:w-[50%] md:items-center md:justify-end">
          <input
            type="text"
            placeholder="Search"
            className="input input-bordered md:w-auto"
          />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
