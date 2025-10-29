import React from "react";
import { MenuOutlined } from "@ant-design/icons";
import "./MainDashboard.scss";

const MainDashboard: React.FC = () => {
  return (
    <div className="main-dashboard">
      {/*Top Title Bar*/}
      <div className="title-bar">
        <div className="title-left">
          <h1 className="title">Inventory Dashboard - All Accounts</h1>
          <MenuOutlined className="menu-icon" />
        </div>
      </div>

      {/* Top Cards Grid */}
      <div className="top-grid">
        <div className="card-section">
          <h3 className="section-title">AWS Resources</h3>
          {/* inside top-grid -> card-section -> card (aws-resources) */}
          <div className="card aws-resources-card">
            <div className="resources-content">
              <div className="left-circle">
                <div className="circle-center">
                  <h1>27</h1>
                  <p>Resources</p>
                </div>
              </div>

              <div className="right-list">
                <ul>
                  <li>
                    <span>Elastic Compute Cloud (EC2)</span>
                    <span>9</span>
                  </li>
                  <li>
                    <span>Relational Database Service (RDS)</span>
                    <span>3</span>
                  </li>
                  <li>
                    <span>Simple Notification Service (SNS)</span>
                    <span>6</span>
                  </li>
                  <li>
                    <span>Elastic Load Balancer (ELB)</span>
                    <span>6</span>
                  </li>
                  <li>
                    <span>DynamoDB</span>
                    <span>3</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="card-section">
          <h3 className="section-title">AWS Account</h3>
          <div className="card aws-account-card">
            <div className="account-content">
              <p>🟢 AWS Dev1</p>
              <p>🟢 AWS Project 2</p>
              <p>🟢 AWS Prod 1</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Cards Grid */}
      <div className="main-cards-grid">
        {/* Card 1: Elastic Compute Cloud (EC2) */}
        <div className="main-card">
          <div className="card-header">
            <span className="card-icon">🟧</span>
            <h4 className="card-title">Elastic Compute Cloud (EC2)</h4>
            <span className="card-count">9</span>
          </div>

          <div className="card-body">
            <div className="card-row">
              <span>Running Instances</span>
              <span>1</span>
            </div>
            <p className="subtext">Across 1 Region(s) in 3 Account(s)</p>

            <div className="card-row">
              <span>EBS Volumes</span>
              <span>1</span>
            </div>
            <p className="subtext">Total Storage 8 GB</p>
          </div>
        </div>

        {/* Card 2: Relational Database Service (RDS)*/}
        <div className="main-card">
          <div className="card-header">
            <span className="card-icon">🟦</span>
            <h4 className="card-title">Relational Database Service (RDS)</h4>
            <span className="card-count">3</span>
          </div>

          <div className="card-body">
            {/* DB Engines Used — shows count on the right, with engine name below */}
            <div className="card-row engine-row">
              <span>DB Engines Used</span>
              <span className="engine-count">1</span>
            </div>
            <p className="engine-subtext">MySQL</p>

            {/* Database Connections */}
            <div className="card-row">
              <span>Database Connections</span>
              <span>0</span>
            </div>
          </div>
        </div>

        {/* Card 3: Simple Notification Service (SNS) */}
        <div className="main-card">
          <div className="card-header">
            <span className="card-icon">🟣</span>
            <h4 className="card-title">Simple Notification Service (SNS)</h4>
            <span className="card-count">6</span>
          </div>

          <div className="card-body">
            <div className="card-row">
              <span>Messages Published</span>
              <span>0</span>
            </div>

            <div className="card-row">
              <span>Notifications Delivered</span>
              <span>0</span>
            </div>

            <div className="card-row">
              <span>Notifications Failed</span>
              <span>0</span>
            </div>
          </div>
        </div>

        {/* Row B (Second Row of Cards)*/}

        {/* Card 4: DynamoDB */}
        <div className="main-card">
          <div className="card-header">
            <span className="card-icon">💙</span>
            <h4 className="card-title">DynamoDB</h4>
            <span className="card-count">3</span>
          </div>

          <div className="card-body">
            <div className="card-row">
              <span>Provisioned Read Capacity Units</span>
              <span>1</span>
            </div>

            <div className="card-row">
              <span>Provisioned Write Capacity Units</span>
              <span>1</span>
            </div>
          </div>
        </div>

        {/* Card 5: Elastic Load Balancer (ELB) */}
        <div className="main-card">
          <div className="card-header">
            <span className="card-icon">🟧</span>
            <h4 className="card-title">Elastic Load Balancer (ELB)</h4>
            <span className="card-count">6</span>
          </div>

          <div className="card-body">
            <div className="card-row">
              <span>Healthy Hosts</span>
              <span>4</span>
            </div>
            <p className="subtext">Across 1 Region(s)</p>

            <div className="card-row">
              <span>Unhealthy Hosts</span>
              <span>0</span>
            </div>
            <p className="subtext">Across 0 Region(s)</p>
          </div>
        </div>

        {/* Card 6: Simple Storage Service (S3)*/}
        <div className="main-card">
          <div className="card-header">
            <span className="card-icon">🟥</span>
            <h4 className="card-title">Simple Storage Service (S3)</h4>
            <span className="card-count">33</span>
          </div>

          <div className="card-body">
            <div className="card-row">
              <span>Buckets</span>
              <span>33</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainDashboard;
