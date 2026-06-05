import { ConfigProvider } from 'antd';
import SampleList from './pages/SampleList';
import { getAntdTheme, type BrandKey } from './theme';

type AppProps = {
  /** 产品品牌,决定主题色。组件库共用一套,仅主题色随产品切换。 */
  brand?: BrandKey;
};

export default function App({ brand = 'tiandao' }: AppProps) {
  return (
    <ConfigProvider theme={getAntdTheme(brand)}>
      <SampleList />
    </ConfigProvider>
  );
}
