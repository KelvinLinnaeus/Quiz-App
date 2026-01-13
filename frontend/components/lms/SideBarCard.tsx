import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconType } from "react-icons";

interface SideBarCardProps {
  item: { title: string; path: string };
  icon: IconType;
  toggleSidebar?: boolean;
}

const SideBarCard: React.FC<SideBarCardProps> = ({
  item: { title, path },
  icon: Icon,
  toggleSidebar,
}) => {
  const browserPath = usePathname();

  return (
    <Link
      href={path}
      className={`flex items-center gap-3 rounded-lg p-2 ${
        browserPath.includes(path) &&
        path !== "/lms/client" &&
        path !== "/lms/admin"
          ? "bg-[#2b618d] text-white"
          : "hover:bg-blue-200 hover:text-blue-600 text-blue-600"
      } ${
        path === browserPath &&
        "bg-[#2b618d] hover:bg-[#2b618d] hover:text-white text-white"
      } ${toggleSidebar && "justify-center"} `}
    >
      <Icon size={24} />
      {!toggleSidebar && <p>{title}</p>}
    </Link>
  );
};

export default SideBarCard;
