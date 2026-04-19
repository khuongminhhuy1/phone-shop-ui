import React from 'react'
import { Layout, Button, Typography, Space } from 'antd'

const { Header } = Layout
const { Title } = Typography

const MainHeader: React.FC = () => {
  return (
    <Header style={{ padding: '0 24px', background: '#fff', borderBottom: '1px solid #f0f0f0' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%' }}>
        <Space size="middle" align="center">
          <Title level={4} style={{ margin: 0 }}>
            e-Shop
          </Title>
        </Space>

        <Button type="primary">Login</Button>
      </div>
    </Header>
  )
}

export default MainHeader