"use client";
import React, { useEffect } from "react";
import { Card, Typography, Button, Space, Avatar, message, Menu, Layout } from "antd";
import { UserOutlined, IdcardOutlined, BookOutlined, StarOutlined, CheckCircleOutlined, DashboardOutlined, SettingOutlined, LogoutOutlined } from "@ant-design/icons";
import Link from "next/link";

const { Title, Text } = Typography;
const { Header } = Layout;

export default function Student() {
    
  useEffect(() => {
    message.success("Welcome to your dashboard!");
  }, []);

  return (
    <>
    <Header>
                <Menu theme="dark" mode="horizontal" defaultSelectedKeys={["2"]}>
                    <Menu.Item key="1" icon={<DashboardOutlined />}>
                        <Link href="/Pages/Dashboard.js">Dashboard</Link>
                    </Menu.Item>
                    <Menu.Item key="2" icon={<UserOutlined />}>
                        <Link href="/Pages/Student.js">Student</Link>
                    </Menu.Item>
                    <Menu.Item key="3" icon={<SettingOutlined />}>
                        <Link href="/Pages/Setting.js">Setting</Link>
                    </Menu.Item>
                    <Menu.Item key="4" icon={<LogoutOutlined />}>
                        <Link href="/">Logout</Link>
                    </Menu.Item>
                </Menu>
            </Header>
    <div style={{ display: "flex", justifyContent: "center", padding: "48px" }}>
      <Card
        title={
          <Space>
            <Avatar size="large" icon={<UserOutlined />} />
            <Title level={4} style={{ margin: 0 }}>
              Student Overview
            </Title>
          </Space>
        }
        style={{ width: 400 }}>
        <Space direction="vertical" size="middle" style={{ width: "100%" }}>
          <Text><UserOutlined /> <strong>Full Name:</strong> Sunaryo Soengkono</Text>
          <Text><IdcardOutlined /> <strong>Student ID:</strong> 0095426981</Text>
          <Text><BookOutlined /> <strong>Current Semester:</strong> 3</Text>
          <Text><StarOutlined /> <strong>GPA:</strong> 4.00</Text>
          <Text><CheckCircleOutlined /> <strong>Status:</strong> Active</Text>
          <Space style={{ marginTop: "16px" }}>
            <Button type="primary">View Profile</Button>
            <Button type="default"><Link href="/Pages/Dashboard.js">Log Out</Link></Button>
          </Space>
        </Space>
      </Card>
    </div>
    </>
  );
}


