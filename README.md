# 🚀 Bybit AI Trading System - Frontend

**版本**: v2.0 Enterprise Edition  
**状态**: ✅ 生产就绪

---

## 📋 功能清单

- ✅ 用户认证系统（JWT）
- ✅ API配置界面（DeepSeek + Bybit）
- ✅ WebSocket实时推送
- ✅ 专业K线图（Lightweight Charts）
- ✅ 交易历史管理
- ✅ 持仓实时监控
- ✅ AI决策历史
- ✅ 数据分析统计
- ✅ 用户管理（管理员）
- ✅ 多环境支持（测试网/模拟盘/实盘）

---

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
# 或
pnpm install
```

### 2. 配置环境变量

创建 `.env.local` 文件：

```bash
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_WS_URL=ws://localhost:8000/ws
```

### 3. 启动后端

```bash
cd ..
python api_server_enterprise.py
```

### 4. 启动前端

```bash
npm run dev
```

### 5. 访问系统

打开浏览器访问: `http://localhost:3000`

默认登录：
- 用户名: `admin`
- 密码: `admin123`

---

## 📁 项目结构

```
crypto-trading-platform/
├── app/                      # Next.js 页面
│   ├── (auth)/              # 认证相关页面
│   │   └── login/           # 登录页面
│   └── (dashboard)/         # Dashboard布局
│       ├── dashboard/       # 仪表盘
│       ├── trades/          # 交易历史
│       ├── positions/       # 持仓管理
│       ├── ai-insights/     # AI决策
│       ├── analytics/       # 数据分析
│       ├── settings/        # 系统设置
│       └── user-management/ # 用户管理
├── components/              # React组件
│   ├── charts/             # 图表组件
│   ├── pages/              # 页面组件
│   ├── settings/           # 设置组件
│   └── ui/                 # UI组件库
├── lib/                     # 工具库
│   ├── api/                # API调用
│   │   ├── auth.ts         # 认证API
│   │   ├── config.ts       # 配置API
│   │   ├── trading.ts      # 交易API
│   │   ├── users.ts        # 用户API
│   │   └── websocket.ts    # WebSocket
│   ├── hooks/              # React Hooks
│   │   └── useWebSocket.ts # WebSocket Hook
│   ├── store/              # 状态管理
│   │   ├── useUserStore.ts # 用户状态
│   │   └── useTradingStore.ts # 交易状态
│   └── types/              # TypeScript类型
└── middleware.ts            # 路由中间件
```

---

## 🔗 API端点

### 认证
- `POST /api/auth/login` - 登录
- `GET /api/auth/me` - 获取当前用户
- `POST /api/auth/refresh` - 刷新Token

### 配置
- `GET /api/config/all` - 获取配置
- `POST /api/config/validate/deepseek` - 验证DeepSeek API
- `POST /api/config/validate/bybit` - 验证Bybit API
- `PUT /api/config/{category}` - 更新配置

### 交易
- `GET /api/balance` - 获取余额
- `GET /api/positions` - 获取持仓
- `GET /api/trades` - 获取交易历史
- `GET /api/ai/decisions` - 获取AI决策

### WebSocket
- `ws://localhost:8000/ws?token={jwt}` - 实时数据推送

---

## 🎯 使用示例

### 在组件中使用API

```typescript
import { getTrades, getPositions } from '@/lib/api/trading'
import { toast } from 'sonner'

export default function MyComponent() {
  const loadData = async () => {
    try {
      const trades = await getTrades({ limit: 20 })
      const positions = await getPositions()
      // 使用数据...
    } catch (error) {
      toast.error(error.message)
    }
  }

  return <div>...</div>
}
```

### 使用WebSocket

```typescript
import { useWebSocket, useWebSocketEvent } from '@/lib/hooks/useWebSocket'

export default function Dashboard() {
  const ws = useWebSocket() // 自动连接

  // 监听开仓通知
  useWebSocketEvent('trade_open', (data) => {
    toast.success(`开仓：${data.symbol}`)
  })

  return <div>...</div>
}
```

### 使用状态管理

```typescript
import { useTradingStore } from '@/lib/store/useTradingStore'

export default function BalanceDisplay() {
  const { balance, positions } = useTradingStore()

  return (
    <div>
      <p>余额: ${balance}</p>
      <p>持仓: {positions.length}</p>
    </div>
  )
}
```

---

## 🛠️ 开发命令

```bash
npm run dev      # 启动开发服务器
npm run build    # 构建生产版本
npm run start    # 启动生产服务器
npm run lint     # 运行代码检查
```

---

## 📚 相关文档

- `INTEGRATION_GUIDE.md` - 完整对接指南
- `../FRONTEND_CODE_ANALYSIS.md` - 前端代码分析
- `../FRONTEND_BACKEND_INTEGRATION_COMPLETE.md` - 对接完成报告

---

## ⚠️ 注意事项

1. **环境变量**: 必须配置 `.env.local` 文件
2. **后端**: 前端需要后端支持才能正常工作
3. **WebSocket**: 确保后端支持WebSocket连接
4. **CORS**: 后端需要配置CORS允许前端域名

---

## 🐛 常见问题

### 无法登录
检查:
1. 后端是否运行在 `http://localhost:8000`
2. `.env.local` 中的 `NEXT_PUBLIC_API_URL` 是否正确

### WebSocket连接失败
检查:
1. `.env.local` 中的 `NEXT_PUBLIC_WS_URL` 格式
2. 后端是否支持WebSocket (`ws://localhost:8000/ws`)

### API调用401错误
解决:
1. 重新登录获取新Token
2. 清除浏览器缓存
3. 检查Token是否正确保存

---

## 📄 许可证

Private

---

## 📞 技术支持

如有问题，请查看:
1. 完整文档: `INTEGRATION_GUIDE.md`
2. 浏览器控制台错误信息
3. Network标签查看API调用

---

**🎉 祝您使用愉快！** 🚀📊✨



