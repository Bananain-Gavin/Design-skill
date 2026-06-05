import {
  AccountBookOutlined,
  AppstoreOutlined,
  BellOutlined,
  ExperimentOutlined,
  FullscreenOutlined,
  InboxOutlined,
  LockOutlined,
  PictureOutlined,
  RightOutlined,
  SearchOutlined,
  UserOutlined,
  WarningOutlined,
} from '@ant-design/icons';
import type { MenuProps, TableProps, TabsProps } from 'antd';
import {
  Avatar,
  Badge,
  Button,
  Checkbox,
  Layout,
  Menu,
  Pagination,
  Radio,
  Space,
  Table,
  Tabs,
  Tag,
  Typography,
} from 'antd';
import { layout } from '../theme/tokens';

const { Header, Sider, Content } = Layout;
const { Link, Text } = Typography;

type StatusText = '已完成' | '打样中';

interface SupplierRow {
  supplier: string;
  craftStatus: StatusText;
  version: string;
  versionStatus: StatusText;
}

interface Scheme {
  name: string;
  actions: string[];
  suppliers: SupplierRow[];
}

interface Kuan {
  year: string;
  styleNo: string;
  tags: { text: string; color: string }[];
  craftName: string;
  thumb: string;
  colors: string[];
  category: string;
  gender: string;
  productName: string;
  coord: string;
  designer: string;
  schemes: Scheme[];
}

const kuans: Kuan[] = [
  {
    year: '27FW',
    styleNo: '1010040005',
    tags: [
      { text: '新品', color: 'gold' },
      { text: '针织', color: 'default' },
    ],
    craftName: '1010920005-方案-2025FW-过程-商坐标',
    thumb: '#e3e8f0',
    colors: ['#3b3b3b', '#6b7280', '#9ca3af', '#1f2937', '#d1d5db', '#e5e7eb', '#475569', '#334155'],
    category: '内衣/内裤/三角内裤/三角内裤',
    gender: '男士',
    productName: '501Color-精梳棉基础印花中腰平角裤',
    coord: '501Color',
    designer: '李冰玟',
    schemes: [
      {
        name: '方案一',
        actions: ['方案废弃', '推送资料'],
        suppliers: [
          { supplier: '龙成', craftStatus: '已完成', version: '试布样1轮', versionStatus: '已完成' },
          { supplier: '成发', craftStatus: '已完成', version: '试布样1轮', versionStatus: '已完成' },
        ],
      },
    ],
  },
  {
    year: '27FW',
    styleNo: '1010031006',
    tags: [
      { text: '新品', color: 'gold' },
      { text: '方案已废弃', color: 'orange' },
    ],
    craftName: '1010920051-方案-2025FW-过程-2轮',
    thumb: '#f1ddd0',
    colors: ['#f3e9dd', '#e7d9c5', '#cdbca3', '#8a9a5b', '#b5c48a', '#6b7d3a'],
    category: '成衣/袜子/女士袜子/日常袜子',
    gender: '男士',
    productName: '蕉内银 301Standard 女士7A抗菌中筒袜',
    coord: '301',
    designer: '李冰玟',
    schemes: [
      {
        name: '方案一',
        actions: ['方案激活'],
        suppliers: [
          { supplier: '深圳蕉内板房', craftStatus: '已完成', version: '过程样1轮', versionStatus: '已完成' },
          { supplier: '富士美', craftStatus: '已完成', version: '过程样1轮', versionStatus: '已完成' },
          { supplier: '安妮芬', craftStatus: '已完成', version: '过程样1轮', versionStatus: '已完成' },
        ],
      },
      {
        name: '方案二',
        actions: ['方案废弃', '推送资料'],
        suppliers: [
          { supplier: '泰慕士', craftStatus: '打样中', version: '评审样(齐色)1轮', versionStatus: '打样中' },
        ],
      },
    ],
  },
  {
    year: '27FW',
    styleNo: '1010040128',
    tags: [{ text: '新品', color: 'gold' }],
    craftName: '1010920051-方案-2025FW-过程-2轮',
    thumb: '#7a2230',
    colors: ['#7a2230', '#9b2d3b', '#b34a55', '#5a1a24', '#c98b91'],
    category: '内衣/内裤/三角内裤/三角内裤',
    gender: '男士',
    productName: '新品类333',
    coord: '505',
    designer: '李冰玟',
    schemes: [
      {
        name: '方案一',
        actions: ['方案废弃', '推送资料'],
        suppliers: [
          { supplier: '上海蕉内板房', craftStatus: '打样中', version: '评审样(齐色)1轮', versionStatus: '打样中' },
        ],
      },
    ],
  },
];

interface FlatRow extends SupplierRow {
  key: string;
  kuanFirst: boolean;
  kuanSpan: number;
  schemeFirst: boolean;
  schemeSpan: number;
  schemeName: string;
  schemeActions: string[];
  year: string;
  styleNo: string;
  tags: { text: string; color: string }[];
  craftName: string;
  thumb: string;
  colors: string[];
  category: string;
  gender: string;
  productName: string;
  coord: string;
  designer: string;
}

const rows: FlatRow[] = [];
kuans.forEach((k) => {
  const kuanSpan = k.schemes.reduce((sum, s) => sum + s.suppliers.length, 0);
  let kuanRowIndex = 0;
  k.schemes.forEach((scheme) => {
    scheme.suppliers.forEach((sup, si) => {
      rows.push({
        key: `${k.styleNo}-${scheme.name}-${sup.supplier}`,
        kuanFirst: kuanRowIndex === 0,
        kuanSpan,
        schemeFirst: si === 0,
        schemeSpan: scheme.suppliers.length,
        schemeName: scheme.name,
        schemeActions: scheme.actions,
        ...sup,
        year: k.year,
        styleNo: k.styleNo,
        tags: k.tags,
        craftName: k.craftName,
        thumb: k.thumb,
        colors: k.colors,
        category: k.category,
        gender: k.gender,
        productName: k.productName,
        coord: k.coord,
        designer: k.designer,
      });
      kuanRowIndex += 1;
    });
  });
});

const statusBadge = (s: StatusText) => (
  <Badge status={s === '已完成' ? 'success' : 'processing'} text={s} />
);

const kuanCell = (row: FlatRow) => ({ rowSpan: row.kuanFirst ? row.kuanSpan : 0 });
const schemeCell = (row: FlatRow) => ({ rowSpan: row.schemeFirst ? row.schemeSpan : 0 });

const columns: TableProps<FlatRow>['columns'] = [
  {
    title: <Checkbox />,
    key: 'selection',
    width: 44,
    fixed: 'left',
    onCell: kuanCell,
    render: () => <Checkbox />,
  },
  { title: '年份版本', dataIndex: 'year', width: 90, onCell: kuanCell },
  {
    title: '设计款号',
    dataIndex: 'styleNo',
    width: 130,
    onCell: kuanCell,
    render: (_, row) => (
      <div className="td-stack">
        <span className="td-cell-title">{row.styleNo}</span>
        <Space size={4} wrap>
          {row.tags.map((t) => (
            <Tag key={t.text} color={t.color} style={{ marginInlineEnd: 0 }}>
              {t.text}
            </Tag>
          ))}
        </Space>
      </div>
    ),
  },
  {
    title: '最新工艺单名称',
    dataIndex: 'craftName',
    width: 180,
    onCell: kuanCell,
    render: (v: string) => <Link>{v}</Link>,
  },
  {
    title: '款式图',
    dataIndex: 'thumb',
    width: 88,
    onCell: kuanCell,
    render: (c: string) => (
      <div className="td-thumb" style={{ background: c }}>
        <PictureOutlined />
      </div>
    ),
  },
  {
    title: '齐色图',
    dataIndex: 'colors',
    width: 120,
    onCell: kuanCell,
    render: (colors: string[]) => (
      <div className="td-swatches">
        {colors.map((c, i) => (
          <span key={i} className="td-swatch" style={{ background: c }} />
        ))}
      </div>
    ),
  },
  {
    title: '品类 & 性别',
    key: 'category',
    width: 180,
    onCell: kuanCell,
    render: (_, row) => (
      <div className="td-stack">
        <span>
          <Text type="secondary">品类：</Text>
          {row.category}
        </span>
        <span>
          <Text type="secondary">性别：</Text>
          {row.gender}
        </span>
      </div>
    ),
  },
  {
    title: '商品名称 & 坐标',
    key: 'product',
    width: 200,
    onCell: kuanCell,
    render: (_, row) => (
      <div className="td-stack">
        <span className="td-cell-title">{row.productName}</span>
        <span className="td-cell-muted">坐标：{row.coord}</span>
      </div>
    ),
  },
  {
    title: '打样方案',
    dataIndex: 'schemeName',
    width: 90,
    onCell: schemeCell,
  },
  { title: '成衣供应商', dataIndex: 'supplier', width: 120 },
  {
    title: '最新工艺单状态',
    dataIndex: 'craftStatus',
    width: 120,
    render: (s: StatusText) => statusBadge(s),
  },
  {
    title: '最新打样版次',
    key: 'version',
    width: 150,
    render: (_, row) => (
      <div className="td-stack">
        <span>{row.version}</span>
        {statusBadge(row.versionStatus)}
      </div>
    ),
  },
  { title: '设计师', dataIndex: 'designer', width: 90, onCell: kuanCell },
  {
    title: '操作',
    key: 'action',
    width: 110,
    fixed: 'right',
    onCell: schemeCell,
    render: (_, row) => (
      <div className="td-stack">
        {row.schemeActions.map((a) => (
          <Link key={a}>{a}</Link>
        ))}
      </div>
    ),
  },
];

const headerNav = ['首页', '档案', '企划', '研发', '下单', '生产', '供应商协同', '财务'];

const siderItems: MenuProps['items'] = [
  { key: '包材研发', icon: <InboxOutlined />, label: '包材研发' },
  { key: '材料寻源管理', icon: <SearchOutlined />, label: '材料寻源管理' },
  {
    key: '产品研发',
    icon: <ExperimentOutlined />,
    label: '产品研发',
    children: [
      { key: '工艺单', label: '工艺单' },
      { key: '手编BOM圈选列表', label: '手编BOM圈选列表' },
      { key: '打样图单', label: '打样图单' },
      { key: '面辅料配色', label: '面辅料配色' },
    ],
  },
  { key: '议报价管理', icon: <AccountBookOutlined />, label: '议报价管理' },
  { key: '材料风险评估', icon: <WarningOutlined />, label: '材料风险评估' },
  { key: '产品风险评估', icon: <WarningOutlined />, label: '产品风险评估' },
  { key: '包材风险评估', icon: <WarningOutlined />, label: '包材风险评估' },
];

const statusTabs: TabsProps['items'] = [
  '全部',
  '待发起 (3)',
  '草稿中 (3)',
  '技术部完善中 (3)',
  '待打样 (3)',
  '打样中 (3)',
  '袜子待签收 (3)',
  '袜子待戴置 (3)',
  '待资料核查 (3)',
  '工艺批量中 (3)',
  '已批复 (3)',
  '物料封板确认中 (3)',
  '工艺封板中',
].map((label) => ({ key: label, label }));

const moduleChips = ['物料需求确认', 'BOM用量', 'BOM用量维护1', '物料需求确认分配1'];

export default function SampleList() {
  return (
    <Layout className="td-shell">
      <Header className="td-header" style={{ background: layout.headerBg }}>
        <div className="td-brand" style={{ color: layout.headerText }}>
          <span className="td-logo">∞</span>
          天道系统
        </div>
        <nav className="td-nav">
          {headerNav.map((n) => (
            <span
              key={n}
              className={n === '研发' ? 'td-nav-item active' : 'td-nav-item'}
              style={{ color: n === '研发' ? '#fff' : layout.headerTextMuted }}
            >
              {n}
            </span>
          ))}
        </nav>
        <div className="td-header-right" style={{ color: layout.headerTextMuted }}>
          <LockOutlined />
          <AppstoreOutlined />
          <BellOutlined />
          <Avatar size={28} icon={<UserOutlined />} />
        </div>
      </Header>

      <Layout>
        <Sider width={200} theme="light" style={{ background: layout.siderBg }}>
          <Menu
            mode="inline"
            defaultOpenKeys={['产品研发']}
            selectedKeys={['打样图单']}
            items={siderItems}
            style={{ borderInlineEnd: 0, height: '100%' }}
          />
        </Sider>

        <Content className="td-content">
          <div className="td-modules">
            {moduleChips.map((m) => (
              <span key={m} className="td-module-chip">
                {m}
              </span>
            ))}
            <Button type="primary" size="small">
              待指派进行打样 <RightOutlined />
            </Button>
          </div>

          <div className="td-panel">
            <Tabs defaultActiveKey="待发起 (3)" items={statusTabs} size="small" />

            <div className="td-toolbar">
              <div className="td-toolbar-left">
                <Button type="primary">推送开发款资料</Button>
                <Button>导出 BOM</Button>
                <Button>锁定设计款号</Button>
              </div>
              <div className="td-toolbar-right">
                <Radio.Group defaultValue="year" optionType="default">
                  <Radio value="year">年份版本 + 款维度</Radio>
                  <Radio value="craft">工艺单维度</Radio>
                </Radio.Group>
                <FullscreenOutlined />
                <Link>自定义查看</Link>
              </div>
            </div>

            <Table<FlatRow>
              columns={columns}
              dataSource={rows}
              pagination={false}
              rowKey="key"
              size="middle"
              bordered
              scroll={{ x: 1860 }}
            />

            <div className="td-footer">
              <div className="td-footer-info">
                数量：<b>1230</b>　共 2893 条
              </div>
              <Pagination
                defaultCurrent={1}
                defaultPageSize={25}
                total={2893}
                showSizeChanger
                showQuickJumper
              />
            </div>
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}
