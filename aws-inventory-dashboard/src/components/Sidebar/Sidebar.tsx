import React from "react";
import SidebarIcons from "./SidebarIcons";
import SidebarMenu from "./SidebarMenu";
import "./Sidebar.scss";

const Sidebar: React.FC = () => {
  return (
    <div className="sidebar">
      <SidebarIcons />
      <SidebarMenu />
    </div>
  );
};

export default Sidebar;
