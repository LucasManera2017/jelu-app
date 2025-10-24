import { FaWhatsapp, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <div>
      <footer className="footer footer-horizontal footer-center bg-base-200 text-base-content rounded p-10">
        <nav>
          <div className="grid grid-flow-col gap-4">
            <a href="https://wa.me/seunumero" target="_blank" rel="noopener noreferrer">
              <FaWhatsapp size={'30'}  className=" hover:text-green-400" />
            </a>
            <a href="https://www.instagram.com/seuusuario" target="_blank" rel="noopener noreferrer">
              <FaInstagram size={'30'}  className="hover:text-pink-300" />
            </a>
          </div>
        </nav>
        <aside>
          <p>
            Copyright © {new Date().getFullYear()} Jelu Geleias - Todos direitos reservados.
          </p>
        </aside>
      </footer>
    </div>
  );
};

export default Footer;
