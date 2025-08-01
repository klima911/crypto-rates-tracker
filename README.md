# 稳定币利率追踪器

一个现代化的网页应用，用于实时追踪以太坊和Solana链上稳定币(USDT/USDC)的利率变化。

## 功能特性

- 🚀 **实时数据更新** - 每30秒自动刷新利率数据
- 📊 **可视化图表** - 使用Chart.js显示24小时历史趋势
- 🎨 **现代化UI** - 响应式设计，支持移动端
- ⚡ **快速响应** - 优化的用户交互体验
- 🔄 **手动刷新** - 支持手动刷新数据
- 📱 **移动友好** - 完全响应式设计

## 技术栈

- **前端**: HTML5, CSS3, JavaScript (ES6+)
- **图表库**: Chart.js
- **图标**: Font Awesome
- **字体**: Inter (Google Fonts)
- **样式**: 自定义CSS，包含渐变背景和毛玻璃效果

## 项目结构

```
crypto-rates-tracker/
├── index.html          # 主页面
├── styles.css          # 样式文件
├── script.js           # JavaScript逻辑
└── README.md           # 项目说明
```

## 功能说明

### 1. 利率显示
- 显示以太坊和Solana链上的USDT和USDC利率
- 实时显示利率变化百分比
- 颜色编码：绿色表示上升，红色表示下降

### 2. 历史趋势图
- 24小时利率变化趋势
- 四条独立的数据线（ETH USDT/USDC, SOL USDT/USDC）
- 交互式图表，支持悬停查看详细数据

### 3. 自动更新
- 每30秒自动刷新数据
- 显示最后更新时间
- 支持手动刷新（点击刷新按钮或Ctrl+R）

### 4. 响应式设计
- 适配桌面端、平板和手机
- 流畅的动画效果
- 现代化的毛玻璃设计

## 使用方法

1. **直接打开**: 在浏览器中打开 `index.html` 文件
2. **本地服务器**: 使用任何HTTP服务器运行项目
3. **在线部署**: 可以部署到任何静态网站托管服务

### 本地服务器运行

```bash
# 使用Python
python -m http.server 8000

# 使用Node.js (需要安装http-server)
npx http-server

# 使用PHP
php -S localhost:8000
```

然后在浏览器中访问 `http://localhost:8000`

## 数据来源

当前版本使用模拟数据演示功能。在实际应用中，可以集成以下API：

- **Compound Finance API** - 获取借贷利率
- **Aave Protocol API** - 获取流动性挖矿利率
- **CoinGecko API** - 获取市场数据
- **Solana DeFi协议API** - 获取Solana生态利率

## 自定义配置

### 修改更新频率
在 `script.js` 中修改 `startAutoRefresh` 函数中的间隔时间：

```javascript
setInterval(async () => {
    // 更新逻辑
}, 30000); // 修改这个数值（毫秒）
```

### 修改图表样式
在 `script.js` 的 `initializeChart` 函数中修改图表配置。

### 修改UI颜色
在 `styles.css` 中修改CSS变量或直接修改颜色值。

## 浏览器兼容性

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 开发计划

- [ ] 集成真实API数据
- [ ] 添加更多区块链支持
- [ ] 实现数据导出功能
- [ ] 添加价格提醒功能
- [ ] 支持更多稳定币
- [ ] 添加暗色主题

## 贡献

欢迎提交Issue和Pull Request来改进这个项目！

## 许可证

MIT License

## 免责声明

本项目仅用于学习和演示目的。显示的利率数据为模拟数据，不构成投资建议。在实际投资决策中，请务必进行充分的研究和风险评估。 