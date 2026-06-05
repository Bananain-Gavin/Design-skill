import type { BadgeProps, DescriptionsProps, TableProps, TabsProps } from 'antd';
import {
  Alert,
  Badge,
  Button,
  Card,
  Descriptions,
  Divider,
  Layout,
  Progress,
  Space,
  Steps,
  Table,
  Tabs,
  Tag,
  Timeline,
  Typography,
} from 'antd';

const { Content } = Layout;
const { Paragraph, Text, Title } = Typography;

type CheckItem = {
  key: string;
  category: string;
  item: string;
  standard: string;
  result: '合格' | '异常' | '待复核';
  owner: string;
  remark: string;
};

type IssueItem = {
  key: string;
  issue: string;
  level: '高' | '中' | '低';
  owner: string;
  deadline: string;
  status: '待整改' | '整改中' | '已完成';
};

const checkSummary: DescriptionsProps['items'] = [
  { key: 'no', label: '检查单号', children: 'INS-20260605-018' },
  { key: 'scene', label: '检查对象', children: '深圳南山门店 / 鲜食区' },
  { key: 'type', label: '检查类型', children: '日常运营检查' },
  { key: 'person', label: '检查人员', children: '李明、王佳' },
  { key: 'time', label: '检查时间', children: '2026-06-05 10:30 - 11:45' },
  { key: 'status', label: '当前状态', children: <Badge status="processing" text="整改中" /> },
];

const checkItems: CheckItem[] = [
  {
    key: 'environment',
    category: '环境卫生',
    item: '操作台与地面清洁',
    standard: '无明显污渍、积水和杂物',
    result: '合格',
    owner: '门店值班长',
    remark: '现场符合要求',
  },
  {
    key: 'temperature',
    category: '设备温控',
    item: '冷藏柜温度记录',
    standard: '2-8℃，每 2 小时记录一次',
    result: '异常',
    owner: '设备管理员',
    remark: '10:00 档缺少签字确认',
  },
  {
    key: 'label',
    category: '商品标识',
    item: '临期标签与效期管理',
    standard: '临期商品需独立标识并前置陈列',
    result: '待复核',
    owner: '鲜食主管',
    remark: '2 个 SKU 待补充照片',
  },
  {
    key: 'fire',
    category: '安全管理',
    item: '消防通道与灭火器',
    standard: '通道无遮挡，灭火器压力正常',
    result: '合格',
    owner: '安全员',
    remark: '灭火器在有效期内',
  },
];

const issueItems: IssueItem[] = [
  {
    key: 'issue-1',
    issue: '冷藏柜温度记录表缺少 10:00 档签字',
    level: '中',
    owner: '设备管理员',
    deadline: '06-06 18:00',
    status: '整改中',
  },
  {
    key: 'issue-2',
    issue: '临期商品复核照片缺失',
    level: '低',
    owner: '鲜食主管',
    deadline: '06-05 20:00',
    status: '待整改',
  },
];

const resultColor: Record<CheckItem['result'], string> = {
  合格: 'success',
  异常: 'error',
  待复核: 'warning',
};

const issueLevelColor: Record<IssueItem['level'], string> = {
  高: 'error',
  中: 'warning',
  低: 'default',
};

const issueStatusColor: Record<IssueItem['status'], BadgeProps['status']> = {
  待整改: 'error',
  整改中: 'processing',
  已完成: 'success',
};

const checkColumns: TableProps<CheckItem>['columns'] = [
  { title: '检查分类', dataIndex: 'category', width: 120 },
  { title: '检查项目', dataIndex: 'item', width: 180 },
  { title: '判定标准', dataIndex: 'standard' },
  {
    title: '结果',
    dataIndex: 'result',
    width: 100,
    render: (result: CheckItem['result']) => <Tag color={resultColor[result]}>{result}</Tag>,
  },
  { title: '责任人', dataIndex: 'owner', width: 120 },
  { title: '备注', dataIndex: 'remark' },
];

const issueColumns: TableProps<IssueItem>['columns'] = [
  { title: '问题描述', dataIndex: 'issue' },
  {
    title: '风险等级',
    dataIndex: 'level',
    width: 110,
    render: (level: IssueItem['level']) => <Tag color={issueLevelColor[level]}>{level}</Tag>,
  },
  { title: '责任人', dataIndex: 'owner', width: 120 },
  { title: '截止时间', dataIndex: 'deadline', width: 130 },
  {
    title: '整改状态',
    dataIndex: 'status',
    width: 120,
    render: (status: IssueItem['status']) => (
      <Badge status={issueStatusColor[status]} text={status} />
    ),
  },
];

const tabs: TabsProps['items'] = [
  {
    key: 'items',
    label: '检查明细',
    children: (
      <Table
        columns={checkColumns}
        dataSource={checkItems}
        pagination={false}
        rowKey="key"
        scroll={{ x: 880 }}
      />
    ),
  },
  {
    key: 'issues',
    label: '整改问题',
    children: (
      <Table
        columns={issueColumns}
        dataSource={issueItems}
        pagination={false}
        rowKey="key"
        scroll={{ x: 760 }}
      />
    ),
  },
];

export default function InspectionDetail() {
  return (
    <Layout className="page-shell">
      <Content className="page-content">
        <section className="hero">
          <div>
            <Text className="eyebrow">检查管理 / 检查详情</Text>
            <Title className="hero-title" level={2}>
              检查详情
            </Title>
            <Paragraph className="hero-copy">
              展示检查单基础信息、过程节点、检查项目结果与整改跟踪，帮助门店和督导快速判断当前风险与后续动作。
            </Paragraph>
          </div>
          <Space className="hero-actions" wrap>
            <Button>导出报告</Button>
            <Button type="primary">提交复核</Button>
          </Space>
        </section>

        <div className="summary-grid">
          <Card className="metric-card">
            <Text type="secondary">综合得分</Text>
            <div className="metric-value">86</div>
            <Progress percent={86} showInfo={false} />
          </Card>
          <Card className="metric-card">
            <Text type="secondary">检查项</Text>
            <div className="metric-value">24</div>
            <Text type="secondary">合格 21 项，异常 1 项，待复核 2 项</Text>
          </Card>
          <Card className="metric-card">
            <Text type="secondary">整改进度</Text>
            <div className="metric-value">50%</div>
            <Progress percent={50} status="active" showInfo={false} />
          </Card>
        </div>

        <Card className="section-card" title="基础信息">
          <Descriptions bordered column={{ xs: 1, md: 2, lg: 3 }} items={checkSummary} />
        </Card>

        <div className="main-grid">
          <Card className="section-card" title="检查流程">
            <Steps
              orientation="vertical"
              current={2}
              items={[
                { title: '创建检查单', description: '系统按门店计划自动生成' },
                { title: '现场检查', description: '督导已完成现场采集' },
                { title: '问题整改', description: '责任人处理中' },
                { title: '复核归档', description: '等待整改后复核' },
              ]}
            />
          </Card>

          <Card className="section-card" title="现场记录">
            <Timeline
              items={[
                { color: 'green', children: '10:30 到店签到，确认检查范围为鲜食区和冷藏设备。' },
                { color: 'blue', children: '10:55 完成环境卫生、安全管理检查，未发现高风险项。' },
                { color: 'red', children: '11:20 发现冷藏柜温度记录缺少签字，已创建整改任务。' },
                { color: 'gray', children: '11:45 现场检查结束，等待责任人补充复核材料。' },
              ]}
            />
          </Card>
        </div>

        <Alert
          className="section-alert"
          type="warning"
          showIcon
          title="存在 2 个待处理事项"
          description="请在截止时间前完成温度记录补签与临期商品照片补充，复核通过后检查单将自动归档。"
        />

        <Card className="section-card" title="检查结果">
          <Tabs defaultActiveKey="items" items={tabs} />
          <Divider />
          <Space className="footer-actions" wrap>
            <Button>返回列表</Button>
            <Button>保存草稿</Button>
            <Button type="primary">确认整改完成</Button>
          </Space>
        </Card>
      </Content>
    </Layout>
  );
}
