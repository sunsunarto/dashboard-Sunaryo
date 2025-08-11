"use client";
import react from "react";
import Link from "next/link";
import { Menu, Layout, Typography, Button } from "antd";
import { UserOutlined, DashboardOutlined, SettingOutlined, LogoutOutlined } from "@ant-design/icons";

const { Header, Content } = Layout;
const { Title, Paragraph } = Typography;
function Dashboard() {
    
    return (
        <div className="">
            <Header>
                <Menu theme="dark" mode="horizontal" defaultSelectedKeys={["1"]}>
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
            <Content className="text-center">
                <Title>Dashboard</Title>
                <Paragraph>
                    <Link href="/Pages/Student.js">
                        <Button type="primary">Go to Student</Button>
                    </Link>
                </Paragraph>

            </Content>

        </div>
    );
}

export default Dashboard