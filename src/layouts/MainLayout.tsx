import React, { useState } from 'react';
import { Layout, Menu, Button } from 'antd';
import {
    UserOutlined,
    ReadOutlined,
    MenuUnfoldOutlined,
    MenuFoldOutlined,
} from '@ant-design/icons';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';

const { Header, Sider, Content } = Layout;

const MainLayout: React.FC = () => {
    const [collapsed, setCollapsed] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Sider trigger={null} collapsible collapsed={collapsed} breakpoint="lg" onBreakpoint={(broken) => {
                if (broken) {
                    setCollapsed(true);
                }
            }}>
                <div className="demo-logo-vertical" style={{ height: 32, margin: 16, background: 'rgba(255, 255, 255, 0.2)' }} />
                <Menu
                    theme="dark"
                    mode="inline"
                    selectedKeys={[location.pathname]}
                    onClick={({ key }) => navigate(key)}
                    items={[
                        {
                            key: '/customer',
                            icon: <ReadOutlined />,
                            label: 'Customer Dashboard',
                        },
                        {
                            key: 'admin',
                            icon: <UserOutlined />,
                            label: 'Admin Dashboard',
                            children: [
                                { key: '/admin/manage', label: 'Manage Books' },
                                { key: '/admin/analytics', label: 'Book Analytics' },
                                { key: '/admin/trends', label: 'Monthly Trend' },
                                { key: '/admin/distribution', label: 'Distribution' },
                            ]
                        },
                    ]}
                />
            </Sider>
            <Layout>
                <Header style={{ padding: 0, background: '#fff', display: 'flex', alignItems: 'center' }}>
                    <Button
                        type="text"
                        icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                        onClick={() => setCollapsed(!collapsed)}
                        style={{
                            fontSize: '16px',
                            width: 64,
                            height: 64,
                        }}
                    />
                    <h2 style={{ margin: 0 }}>Library Management System</h2>
                </Header>
                <Content
                    style={{
                        margin: '24px 16px',
                        padding: 24,
                        minHeight: 280,
                        background: '#fff',
                        borderRadius: 8,
                        overflow: 'auto',
                    }}
                >
                    <Outlet />
                </Content>
            </Layout>
        </Layout>
    );
};

export default MainLayout;
