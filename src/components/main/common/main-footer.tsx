import React from "react";
import { Layout, Row, Col, Typography, Space } from "antd";
import { GithubOutlined, MailOutlined, PhoneOutlined } from "@ant-design/icons";

const { Footer } = Layout;
const { Title, Text, Link } = Typography;

const MainFooter: React.FC = () => {
  return (
    <Footer
      style={{ background: "#001529", color: "#fff", padding: "40px 24px" }}
    >
      <Row gutter={[24, 24]}>
        <Col xs={24} sm={12} lg={8}>
          <Title level={4} style={{ color: "#fff", marginBottom: 16 }}>
            e-Shop
          </Title>
          <Text style={{ color: "rgba(255,255,255,0.75)" }}>
            A modern storefront for quality products. Shop easy, pay secure, and
            enjoy fast delivery.
          </Text>
        </Col>

        <Col xs={24} sm={12} lg={8}>
          <Title level={5} style={{ color: "#fff", marginBottom: 16 }}>
            Quick Links
          </Title>
          <Space direction="vertical">
            <Link style={{ color: "#fff" }} href="#">
              Home
            </Link>
            <Link style={{ color: "#fff" }} href="#">
              Products
            </Link>
            <Link style={{ color: "#fff" }} href="#">
              About Us
            </Link>
            <Link style={{ color: "#fff" }} href="#">
              Contact
            </Link>
          </Space>
        </Col>

        <Col xs={24} sm={12} lg={8}>
          <Title level={5} style={{ color: "#fff", marginBottom: 16 }}>
            Contact
          </Title>
          <Space direction="vertical" size="middle">
            <Text style={{ color: "rgba(255,255,255,0.85)" }}>
              <PhoneOutlined /> +1 (800) 123-4567
            </Text>
            <Text style={{ color: "rgba(255,255,255,0.85)" }}>
              <MailOutlined /> support@e-shop.com
            </Text>
            <Text style={{ color: "rgba(255,255,255,0.85)" }}>
              <GithubOutlined /> github.com/e-shop
            </Text>
          </Space>
        </Col>
      </Row>
    </Footer>
  );
};

export default MainFooter;
