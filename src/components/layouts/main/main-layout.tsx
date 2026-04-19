import { Layout } from "antd";
import { Outlet } from "react-router-dom";
import MainFooter from "../../main/common/main-footer";
import MainHeader from "../../main/common/main-header";

const { Content } = Layout;

export default function MainLayout() {
  return (
    <Layout className="main-layout">
      <MainHeader />
      <Content className="main-layout__content">
        <Outlet />
      </Content>
      <MainFooter />
    </Layout>
  );
}
