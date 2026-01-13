import Link from "next/link";
import { CiLinkedin } from "react-icons/ci";
import { FaGithub, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { MdCastConnected } from "react-icons/md";
import Logo from "@/assets/logo.png";
import Image from "next/image";
import { Redressed } from "next/font/google";

const redressed = Redressed({ subsets: ["latin"], weight: ["400"] });

const LMSFooter = () => {
  return (
    <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-between bg-[#1E293B] text-white text-[14px] px-4 li:px-6 py-10 md:px-10">
      <div className="sm:max-w-[400px]">
        <div className="text-2xl flex items-center mb-3   font-bold">
          <div className="w-6 h-6 relative">
            <Image sizes="24px" src={Logo} fill priority alt="Logo" />
          </div>
          <span className={`${redressed.className} text-3xl`}>
            Connect.social
          </span>
        </div>
        <p className="text-[14px] ">
          Empowering learners through accessible and engaging online education.
          Connect is a leading online learning platform dedicated to providing
          high-quality, flexible, and affordable educational experiences.
        </p>
      </div>

      <div>
        <p className="text-2xl flex items-center gap-2 mb-3   font-bold">
          Get Help
        </p>

        <div className="flex flex-col gap-1">
          <p>Contact Us </p>
          <p>Latest Articles </p>
          <p>FAQ</p>
        </div>
      </div>

      <div>
        <p className="text-2xl flex items-center gap-2 mb-3   font-bold">
          Levels{" "}
        </p>
        <div className="flex flex-col gap-1">
          <p>University </p>
          <p>SHS </p>
          <p>JHS </p>
          <p>Primary</p>
        </div>
      </div>

      <div>
        <p className="text-2xl flex items-center gap-2 mb-3   font-bold">
          Contact Us
        </p>
        <div className="flex flex-col gap-1">
          <p>Address: Legon</p>
          <p>Tel: (090) 123-4567</p>
          <p>Mail: Connect@gmail.com</p>
          <div className="flex gap-3 mt-3 items-center">
            <Link href="https://www.instagram.com/kelvinmhacwilson/">
              <FaInstagram size={30} color="red" />
            </Link>

            <Link href="https://wa.me/qr/IROCZN5OQTYTF1">
              <FaWhatsapp size={30} color="green" />
            </Link>
            <Link href="https://www.linkedin.com/in/kelvin-mhacwilson-781521295/">
              <CiLinkedin size={30} color="blue" />
            </Link>
            <Link href="https://github.com/kelvinmhacwilson/">
              <FaGithub size={30} color="black" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LMSFooter;
