import React, { useState } from "react";
import {
  HomeOutlined,
  GlobalOutlined,
  LaptopOutlined,
  ClusterOutlined,
  LineChartOutlined,
  CloudOutlined,
  BellOutlined,
  FileTextOutlined,
  SettingOutlined,
  MessageOutlined,
} from "@ant-design/icons";

interface IconItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

const SidebarIcons: React.FC = () => {
  const [active, setActive] = useState<string>("aws");

  const icons: IconItem[] = [
    { id: "home", label: "Home", icon: <HomeOutlined /> },
    { id: "web", label: "Web", icon: <GlobalOutlined /> },
    { id: "server", label: "Server", icon: <LaptopOutlined /> },
    { id: "network", label: "Network", icon: <ClusterOutlined /> },
    { id: "apm", label: "APM", icon: <LineChartOutlined /> },
    { id: "aws", label: "AWS", icon: <CloudOutlined /> },
    { id: "alarms", label: "Alarms", icon: <BellOutlined /> },
    { id: "reports", label: "Reports", icon: <FileTextOutlined /> },
    { id: "admin", label: "Admin", icon: <SettingOutlined /> },
  ];

  return (
    <div className="sidebar-icons">
      {/* top group taking 60% height */}
      <div className="icon-group">
        {icons.map((item) => (
          <div
            key={item.id}
            className={`icon-item ${active === item.id ? "active" : ""}`}
            title={item.label}
            onClick={() => setActive(item.id)}
          >
            {item.icon}
            <span className="label">{item.label}</span>
          </div>
        ))}
      </div>

      {/* bottom section */}
      <div className="sidebar-bottom">
        <div className="icon-item feedback" title="Feedback">
          <MessageOutlined />
        </div>
        <div className="time">7:53 PM</div>
      </div>
    </div>
  );
};

export default SidebarIcons;
