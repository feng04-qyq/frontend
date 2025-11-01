# 🔗 前后端对接完整指南

**更新时间**: 2025-10-30

---

## ✅ 前端功能检查

### 已完成 ✅

1. ✅ **用户认证系统**
   - 登录页面
   - JWT Token管理
   - 路由保护
   - 自动Token刷新

2. ✅ **API配置界面**
   - DeepSeek API配置
   - Bybit API配置
   - 实时API验证
   - 环境切换

3. ✅ **WebSocket实时通信**
   - 自动连接
   - 自动重连
   - 11种事件监听

4. ✅ **状态管理**
   - 用户状态（Zustand）
   - 交易状态（Zustand）

5. ✅ **完整API集成**
   - 认证API
   - 配置API
   - 交易API
   - 用户管理API

---

## 📁 新增文件

```
crypto-trading-platform/
├── lib/
│   ├── api/
│   │   └── trading.ts           ✅ 新增（交易相关API）
│   ├── hooks/
│   │   └── useWebSocket.ts      ✅ 完善（WebSocket Hooks）
│   └── store/
│       └── useTradingStore.ts   ✅ 完善（交易状态管理）
└── .env.local.example           ✅ 新增（环境变量示例）
```

---

## 🚀 快速开始

### 1. 配置环境变量

复制并修改环境变量文件：

```bash
cd live_trading_system/crypto-trading-platform
cp .env.local.example .env.local
```

编辑 `.env.local`:

```bash
# 本地开发
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_WS_URL=ws://localhost:8000/ws
```

---

### 2. 安装依赖

```bash
npm install
# 或
pnpm install
```

---

### 3. 启动后端

```bash
cd live_trading_system
python api_server_enterprise.py
```

后端应该运行在 `http://localhost:8000`

---

### 4. 启动前端

```bash
cd crypto-trading-platform
npm run dev
```

前端应该运行在 `http://localhost:3000`

---

### 5. 测试登录

1. 打开浏览器访问 `http://localhost:3000`
2. 应该自动跳转到登录页面
3. 使用默认账号登录：
   - 用户名: `admin`
   - 密码: `admin123`

---

## 🔧 API端点对接说明

### 认证相关

```typescript
// 登录
POST /api/auth/login
Request: FormData { username, password }
Response: { access_token, username, is_admin, scopes }

// 获取当前用户
GET /api/auth/me
Headers: { Authorization: "Bearer <token>" }
Response: { username, is_admin, scopes }

// 刷新Token
POST /api/auth/refresh
Headers: { Authorization: "Bearer <token>" }
Response: { access_token, expires_in }
```

### 配置相关

```typescript
// 获取配置
GET /api/config/all
Response: { deepseek: {...}, bybit: {...}, trading: {...} }

// 验证DeepSeek API
POST /api/config/validate/deepseek
Body: { api_key, model }
Response: { success: true/false, error?: string }

// 验证Bybit API
POST /api/config/validate/bybit
Body: { api_key, api_secret, use_testnet, use_demo }
Response: { success: true/false, error?: string }

// 更新配置
PUT /api/config/{category}
Body: { ...config }
Response: { success: true }
```

### 交易相关

```typescript
// 获取余额
GET /api/balance
Response: { balance: number, currency: string }

// 获取持仓
GET /api/positions
Response: [{ symbol, side, size, pnl, ... }]

// 获取交易历史
GET /api/trades?limit=20&offset=0&status=closed
Response: { trades: [...], total: number }

// 获取AI决策历史
GET /api/ai/decisions?limit=50&action=LONG
Response: { decisions: [...], total: number }
```

### WebSocket事件

```typescript
// 连接
ws://localhost:8000/ws?token=<jwt_token>

// 事件类型
connected           // 连接成功
market_update       // 市场数据更新
position_update     // 持仓更新
trade_open          // 开仓通知
trade_close         // 平仓通知
ai_decision         // AI决策
risk_warning        // 风险警告
trailing_stop_update // 移动止损更新
account_update      // 账户更新
system_status       // 系统状态
log                 // 系统日志
```

---

## 🎯 使用示例

### 在页面中使用API

```typescript
import { getTrades, getPositions, getBalance } from '@/lib/api/trading'
import { useEffect, useState } from 'react'

export default function TradePage() {
  const [trades, setTrades] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadTrades()
  }, [])

  const loadTrades = async () => {
    try {
      const data = await getTrades({ limit: 20 })
      setTrades(data.trades)
    } catch (error) {
      toast.error(error.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div>
      {isLoading ? <Loading /> : <TradeTable trades={trades} />}
    </div>
  )
}
```

### 使用WebSocket

```typescript
import { useWebSocket, useWebSocketEvent } from '@/lib/hooks/useWebSocket'
import { useTradingStore } from '@/lib/store/useTradingStore'
import { toast } from 'sonner'

export default function Dashboard() {
  const ws = useWebSocket() // 自动连接
  const { updateBalance, addTrade } = useTradingStore()

  // 监听账户更新
  useWebSocketEvent('account_update', (data) => {
    updateBalance(data.balance)
  })

  // 监听开仓通知
  useWebSocketEvent('trade_open', (data) => {
    toast.success(`开仓：${data.symbol} ${data.side}`)
    addTrade(data)
  })

  // 监听平仓通知
  useWebSocketEvent('trade_close', (data) => {
    const message = data.pnl > 0 
      ? `盈利 $${data.pnl.toFixed(2)}` 
      : `亏损 $${Math.abs(data.pnl).toFixed(2)}`
    toast(message, { icon: data.pnl > 0 ? '🎉' : '😢' })
  })

  return <div>Dashboard Content</div>
}
```

### 使用状态管理

```typescript
import { useTradingStore } from '@/lib/store/useTradingStore'

export default function PositionsPage() {
  const { positions, balance, openPositionsCount } = useTradingStore()

  return (
    <div>
      <p>余额: ${balance}</p>
      <p>持仓数量: {openPositionsCount}</p>
      {positions.map(pos => (
        <PositionCard key={pos.symbol} position={pos} />
      ))}
    </div>
  )
}
```

---

## 🔍 调试指南

### 1. 检查后端是否运行

```bash
curl http://localhost:8000/health
```

应该返回: `{"status": "healthy"}`

### 2. 检查WebSocket连接

打开浏览器控制台，应该看到：

```
[v0] Connecting to WebSocket: ws://localhost:8000/ws?token=...
[v0] WebSocket connected
```

### 3. 检查API调用

在浏览器Network标签中查看：
- 请求是否成功（状态码200）
- 是否携带Authorization头
- 响应数据是否正确

### 4. 常见问题

#### 问题1: 无法登录
```
原因: 后端未启动或端口不对
解决: 
1. 检查后端是否运行在8000端口
2. 检查.env.local中的API_URL是否正确
```

#### 问题2: WebSocket连接失败
```
原因: WebSocket URL错误或后端不支持WebSocket
解决:
1. 检查NEXT_PUBLIC_WS_URL是否正确
2. 确认后端支持WebSocket (ws://localhost:8000/ws)
```

#### 问题3: API调用401错误
```
原因: Token过期或无效
解决:
1. 重新登录
2. 检查Token是否正确保存
3. 查看localStorage中的token
```

#### 问题4: CORS错误
```
原因: 后端未配置CORS
解决:
在后端添加CORS中间件：

from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

## 📊 功能完整性检查清单

### 前端 ✅

- [x] 登录页面
- [x] Dashboard
- [x] 交易历史页面
- [x] 持仓管理页面
- [x] AI决策页面
- [x] 数据分析页面
- [x] 系统设置页面
- [x] 用户管理页面（管理员）
- [x] API配置表单
- [x] WebSocket实时推送
- [x] 状态管理
- [x] 路由保护

### 后端API ✅

- [x] 认证端点
- [x] 配置端点
- [x] 交易端点
- [x] 用户管理端点
- [x] WebSocket端点
- [x] CORS配置
- [x] JWT认证

---

## 🎉 完成标志

当以下所有功能都正常工作时，说明对接完成：

1. ✅ 可以登录
2. ✅ 可以配置DeepSeek和Bybit API
3. ✅ 可以验证API密钥
4. ✅ WebSocket连接成功
5. ✅ Dashboard显示实时数据
6. ✅ 可以查看交易历史
7. ✅ 可以查看AI决策
8. ✅ 可以查看持仓信息
9. ✅ 管理员可以管理用户
10. ✅ 接收实时通知（开仓、平仓、风险警告等）

---

## 🚀 下一步

对接完成后，可以：

1. 部署到生产环境
2. 添加更多功能
3. 优化UI/UX
4. 完善错误处理
5. 添加更多图表和数据可视化

---

**恭喜！您现在拥有一个功能完整的AI自动交易系统！** 🎉✨📊




