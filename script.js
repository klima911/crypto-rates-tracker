// 全局变量
let rateChart;
let historicalData = {
    timestamps: [],
    ethUsdt: [],
    ethUsdc: [],
    solUsdt: [],
    solUsdc: []
};

// 模拟利率数据（实际应用中应该从API获取）
const mockRates = {
    ethereum: {
        usdt: { rate: 3.45, change: 0.12 },
        usdc: { rate: 2.89, change: -0.05 }
    },
    solana: {
        usdt: { rate: 4.12, change: 0.23 },
        usdc: { rate: 3.67, change: 0.08 }
    }
};

// 初始化应用
document.addEventListener('DOMContentLoaded', function() {
    initializeChart();
    loadInitialData();
    setupEventListeners();
    startAutoRefresh();
});

// 设置事件监听器
function setupEventListeners() {
    const refreshBtn = document.getElementById('refreshBtn');
    refreshBtn.addEventListener('click', refreshData);
}

// 初始化图表
function initializeChart() {
    const ctx = document.getElementById('rateChart').getContext('2d');
    
    rateChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [
                {
                    label: 'ETH USDT',
                    data: [],
                    borderColor: '#627eea',
                    backgroundColor: 'rgba(98, 126, 234, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'ETH USDC',
                    data: [],
                    borderColor: '#2779bd',
                    backgroundColor: 'rgba(39, 121, 189, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'SOL USDT',
                    data: [],
                    borderColor: '#9945ff',
                    backgroundColor: 'rgba(153, 69, 255, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'SOL USDC',
                    data: [],
                    borderColor: '#f56565',
                    backgroundColor: 'rgba(245, 101, 101, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        font: {
                            size: 12,
                            family: 'Inter'
                        }
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    titleColor: '#2d3748',
                    bodyColor: '#4a5568',
                    borderColor: '#e2e8f0',
                    borderWidth: 1,
                    cornerRadius: 8,
                    displayColors: true
                }
            },
            scales: {
                x: {
                    display: true,
                    title: {
                        display: true,
                        text: '时间',
                        color: '#4a5568',
                        font: {
                            family: 'Inter',
                            size: 12
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    },
                    ticks: {
                        color: '#718096',
                        font: {
                            family: 'Inter',
                            size: 10
                        }
                    }
                },
                y: {
                    display: true,
                    title: {
                        display: true,
                        text: '利率 (%)',
                        color: '#4a5568',
                        font: {
                            family: 'Inter',
                            size: 12
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    },
                    ticks: {
                        color: '#718096',
                        font: {
                            family: 'Inter',
                            size: 10
                        },
                        callback: function(value) {
                            return value.toFixed(2) + '%';
                        }
                    }
                }
            },
            interaction: {
                mode: 'nearest',
                axis: 'x',
                intersect: false
            }
        }
    });
}

// 加载初始数据
async function loadInitialData() {
    try {
        // 模拟API调用延迟
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // 获取模拟数据
        const rates = await fetchRates();
        updateUI(rates);
        
        // 生成历史数据
        generateHistoricalData();
        updateChart();
        
        updateLastUpdated();
    } catch (error) {
        console.error('加载数据失败:', error);
        showError('数据加载失败，请稍后重试');
    }
}

// 获取利率数据
async function fetchRates() {
    // 模拟API调用
    return new Promise((resolve) => {
        setTimeout(() => {
            // 添加一些随机变化来模拟真实数据
            const rates = {
                ethereum: {
                    usdt: {
                        rate: mockRates.ethereum.usdt.rate + (Math.random() - 0.5) * 0.5,
                        change: mockRates.ethereum.usdt.change + (Math.random() - 0.5) * 0.2
                    },
                    usdc: {
                        rate: mockRates.ethereum.usdc.rate + (Math.random() - 0.5) * 0.5,
                        change: mockRates.ethereum.usdc.change + (Math.random() - 0.5) * 0.2
                    }
                },
                solana: {
                    usdt: {
                        rate: mockRates.solana.usdt.rate + (Math.random() - 0.5) * 0.5,
                        change: mockRates.solana.usdt.change + (Math.random() - 0.5) * 0.2
                    },
                    usdc: {
                        rate: mockRates.solana.usdc.rate + (Math.random() - 0.5) * 0.5,
                        change: mockRates.solana.usdc.change + (Math.random() - 0.5) * 0.2
                    }
                }
            };
            resolve(rates);
        }, 500);
    });
}

// 更新UI显示
function updateUI(rates) {
    // 更新以太坊数据
    updateRateDisplay('eth-usdt-rate', rates.ethereum.usdt.rate);
    updateRateChange('eth-usdt-change', rates.ethereum.usdt.change);
    
    updateRateDisplay('eth-usdc-rate', rates.ethereum.usdc.rate);
    updateRateChange('eth-usdc-change', rates.ethereum.usdc.change);
    
    // 更新Solana数据
    updateRateDisplay('sol-usdt-rate', rates.solana.usdt.rate);
    updateRateChange('sol-usdt-change', rates.solana.usdt.change);
    
    updateRateDisplay('sol-usdc-rate', rates.solana.usdc.rate);
    updateRateChange('sol-usdc-change', rates.solana.usdc.change);
}

// 更新利率显示
function updateRateDisplay(elementId, rate) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = rate.toFixed(2) + '%';
    }
}

// 更新利率变化
function updateRateChange(elementId, change) {
    const element = document.getElementById(elementId);
    if (element) {
        const changeText = (change >= 0 ? '+' : '') + change.toFixed(2) + '%';
        element.textContent = changeText;
        
        // 移除之前的类
        element.classList.remove('positive', 'negative', 'neutral');
        
        // 添加新的类
        if (change > 0) {
            element.classList.add('positive');
        } else if (change < 0) {
            element.classList.add('negative');
        } else {
            element.classList.add('neutral');
        }
    }
}

// 更新最后更新时间
function updateLastUpdated() {
    const now = new Date();
    const timeString = now.toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    
    const lastUpdateElement = document.getElementById('lastUpdate');
    if (lastUpdateElement) {
        lastUpdateElement.textContent = `最后更新: ${timeString}`;
    }
}

// 生成历史数据
function generateHistoricalData() {
    const now = new Date();
    const hours = [];
    const ethUsdtData = [];
    const ethUsdcData = [];
    const solUsdtData = [];
    const solUsdcData = [];
    
    // 生成过去24小时的数据
    for (let i = 23; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 60 * 60 * 1000);
        hours.push(time.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }));
        
        // 生成模拟数据，添加一些随机波动
        ethUsdtData.push(mockRates.ethereum.usdt.rate + (Math.random() - 0.5) * 2);
        ethUsdcData.push(mockRates.ethereum.usdc.rate + (Math.random() - 0.5) * 2);
        solUsdtData.push(mockRates.solana.usdt.rate + (Math.random() - 0.5) * 2);
        solUsdcData.push(mockRates.solana.usdc.rate + (Math.random() - 0.5) * 2);
    }
    
    historicalData.timestamps = hours;
    historicalData.ethUsdt = ethUsdtData;
    historicalData.ethUsdc = ethUsdcData;
    historicalData.solUsdt = solUsdtData;
    historicalData.solUsdc = solUsdcData;
}

// 更新图表
function updateChart() {
    if (rateChart) {
        rateChart.data.labels = historicalData.timestamps;
        rateChart.data.datasets[0].data = historicalData.ethUsdt;
        rateChart.data.datasets[1].data = historicalData.ethUsdc;
        rateChart.data.datasets[2].data = historicalData.solUsdt;
        rateChart.data.datasets[3].data = historicalData.solUsdc;
        rateChart.update();
    }
}

// 刷新数据
async function refreshData() {
    const refreshBtn = document.getElementById('refreshBtn');
    refreshBtn.disabled = true;
    refreshBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 刷新中...';
    
    try {
        const rates = await fetchRates();
        updateUI(rates);
        
        // 添加新数据点到历史数据
        addNewDataPoint(rates);
        updateChart();
        
        updateLastUpdated();
        showSuccess('数据已更新');
    } catch (error) {
        console.error('刷新数据失败:', error);
        showError('刷新失败，请稍后重试');
    } finally {
        refreshBtn.disabled = false;
        refreshBtn.innerHTML = '<i class="fas fa-sync-alt"></i> 刷新';
    }
}

// 添加新数据点
function addNewDataPoint(rates) {
    const now = new Date();
    const timeString = now.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
    
    // 移除最旧的数据点
    historicalData.timestamps.shift();
    historicalData.ethUsdt.shift();
    historicalData.ethUsdc.shift();
    historicalData.solUsdt.shift();
    historicalData.solUsdc.shift();
    
    // 添加新的数据点
    historicalData.timestamps.push(timeString);
    historicalData.ethUsdt.push(rates.ethereum.usdt.rate);
    historicalData.ethUsdc.push(rates.ethereum.usdc.rate);
    historicalData.solUsdt.push(rates.solana.usdt.rate);
    historicalData.solUsdc.push(rates.solana.usdc.rate);
}

// 开始自动刷新
function startAutoRefresh() {
    setInterval(async () => {
        try {
            const rates = await fetchRates();
            updateUI(rates);
            addNewDataPoint(rates);
            updateChart();
            updateLastUpdated();
        } catch (error) {
            console.error('自动刷新失败:', error);
        }
    }, 30000); // 每30秒刷新一次
}

// 显示成功消息
function showSuccess(message) {
    showNotification(message, 'success');
}

// 显示错误消息
function showError(message) {
    showNotification(message, 'error');
}

// 显示通知
function showNotification(message, type) {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    // 添加样式
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#48bb78' : '#f56565'};
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 8px;
        font-family: 'Inter', sans-serif;
        font-size: 14px;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // 显示动画
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // 自动隐藏
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// 添加键盘快捷键
document.addEventListener('keydown', function(event) {
    if (event.ctrlKey && event.key === 'r') {
        event.preventDefault();
        refreshData();
    }
});

// 添加网络状态监听
window.addEventListener('online', function() {
    showSuccess('网络连接已恢复');
});

window.addEventListener('offline', function() {
    showError('网络连接已断开');
}); 