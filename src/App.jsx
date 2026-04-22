import {
  AlignLeft,
  AppleIcon,
  Home,
  LayoutDashboard,
  LogOut,
  Settings,
} from "lucide-react";
import React, { useState } from "react";

const App = () => {
  const [show, setShow] = useState(false);
  const handleDrawer = () => {
    setShow(!show);
  };
  const menus = [
    {
      label: "Homepage",
      icon: <Home />,
      link: "#",
    },
    {
      label: "Dashboard",
      icon: <LayoutDashboard />,
      link: "#",
    },
    {
      label: "Applications",
      icon: <AppleIcon />,
      link: "#",
    },
    {
      label: "Settings",
      icon: <Settings />,
      link: "#",
    },
    {
      label: "Logout",
      icon: <LogOut />,
      link: "#",
    },
  ];
  return (
    <div>
      {show && (
        <div onClick={handleDrawer} className="fixed inset-0 bg-black/10"></div>
      )}
      {show && (
        <div
          className={`fixed top-0 left-0 w-['280px'] bg-white shadow-2xl h-full p-8 space-y-2 border-r border-gray-100 ${show ? "translate-x-0" : "-translate-x-full"}`}
        >
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=female-587"
            alt="avatar"
            className="rounded-full w-20 h-20 shadow-xl border-gray-200"
          />
          <div className="mt-3">
            <h1 className="text-lg font-medium">Sejal Bajaj</h1>
            <p className="text-black/60">sejalbajaj003@gmail.com</p>
          </div>
          <div className="mt-8 -mx-3">
            {menus.map((menu) => (
              <a
                key={menu.label}
                href={menu.link}
                className="flex items-center gap-3 space-y-2   text-black/70 hover:bg-gray-100 py-3 rounded-lg hover:text-black  transition duration-300"
              >
                {menu.icon}
                {menu.label}
              </a>
            ))}
          </div>
        </div>
      )}

      <div>
        <nav className="bg-violet-600 p-4  flex items-center justify-between gap-4 px-6">
          <h1 className="text-white font-lg font-semibold">Dashboard</h1>
          <button
            onClick={handleDrawer}
            className="bg-violet-500 p-2 rounded hover:bg-violet-400 hover:cursor-pointer"
          >
            <AlignLeft className="text-white" />
          </button>
        </nav>
      </div>
    </div>
  );
};

export default App;
