import { useEffect, useState } from "react";
import {
  LuBuilding2,
  LuFolderKanban,
  LuUsersRound,
  LuCreditCard,
} from "react-icons/lu";
import { BiBriefcaseAlt } from "react-icons/bi";
import { useNavigate, useLocation } from "react-router-dom";
import { CustomUser } from "@trumio/trumio-design-system";
/* eslint-disable react/react-in-jsx-scope */

<CustomUser />;

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedOption, setSelectedOption] = useState<string>("");

  const sidebarOptions = [
    { name: "Organization", icon: <LuBuilding2 size={18} />, path: "/" },
    {
      name: "Departments",
      icon: <LuFolderKanban size={18} />,
      path: "/departments",
    },
    { name: "Users", icon: <LuUsersRound size={18} />, path: "/users" },
    { name: "Talents", icon: <BiBriefcaseAlt size={18} />, path: "/talents" },
    {
      name: "Billing and EPU Purchase",
      icon: <LuCreditCard size={18} />,
      path: "/billing",
    },
  ];

  useEffect(() => {
    const foundOption = sidebarOptions.find(
      (option) => option.path === location.pathname
    );
    if (foundOption) {
      setSelectedOption(foundOption.name);
    } else {
      setSelectedOption("");
    }
  }, [location.pathname]);

  const handleClick = (path: string) => {
    navigate(path);
  };

  return (
    <div className="h-full border-r border-gray-200 shadow-2xl px-5 py-10 bg-[#F6FCFF] overflow-y-auto">
      <div className="uppercase text-gray-500 px-3">Management</div>

      <ul className="flex flex-col my-5 gap-2">
        {sidebarOptions.map(({ name, icon, path }) => (
          <li
            key={name}
            className={`cursor-pointer rounded-lg px-3 py-2 min-w-max transition-colors ${
              selectedOption === name
                ? "bg-[#4294D1] text-white"
                : "hover:bg-primary-light hover:text-[#4294D1]"
            }`}
            onClick={() => handleClick(path)}
          >
            <div className="flex items-center gap-3 text-[14px] font-semibold tracking-wide">
              {icon}
              {name}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
