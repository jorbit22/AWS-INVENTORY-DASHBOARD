import React from "react";
import { DownOutlined, RightOutlined } from "@ant-design/icons";

const SidebarMenu: React.FC = () => {
  return (
    <div className="sidebar-menu">
      <ul className="menu-list">
        <li>Help Assistant</li>
        <li>Add Amazon Monitor</li>

        <li className="submenu">
          <div className="submenu-title">
            All Accounts <DownOutlined style={{ fontSize: "10px" }} />
          </div>
          <ul>
            <li className="active">Inventory Dashboard</li>
            <li>Infrastructure</li>
            <li>EC2 Instance</li>
            <li>RDS Instance</li>
            <li>SNS Topic</li>
            <li>Classic Load Balancer</li>
            <li>Application Load Balancer</li>
            <li>DynamoDB Table</li>
          </ul>
        </li>

        <li className="submenu">
          AWS Dev1 <RightOutlined style={{ fontSize: "10px" }} />
        </li>
        <li className="submenu">
          AWS Prod 1 <RightOutlined style={{ fontSize: "10px" }} />
        </li>
        <li className="submenu">
          AWS Project 2 <RightOutlined style={{ fontSize: "10px" }} />
        </li>
      </ul>
    </div>
  );
};

export default SidebarMenu;
