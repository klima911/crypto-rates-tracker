// API集成示例 - 用于获取真实的DeFi利率数据
// 注意：这些API可能需要API密钥，请根据实际情况配置

class DeFiRateAPI {
    constructor() {
        this.baseUrls = {
            compound: 'https://api.compound.finance/api/v2',
            aave: 'https://api.thegraph.com/subgraphs/name/aave/protocol-v3',
            coingecko: 'https://api.coingecko.com/api/v3',
            defillama: 'https://api.llama.fi'
        };
    }

    // 获取Compound Finance利率
    async getCompoundRates() {
        try {
            const response = await fetch(`${this.baseUrls.compound}/ctoken`);
            const data = await response.json();
            
            // 解析Compound数据
            const rates = {};
            data.cToken.forEach(token => {
                if (token.symbol === 'cUSDT' || token.symbol === 'cUSDC') {
                    const supplyRate = parseFloat(token.supply_rate.value) * 100;
                    const borrowRate = parseFloat(token.borrow_rate.value) * 100;
                    
                    rates[token.symbol] = {
                        supplyRate,
                        borrowRate,
                        totalSupply: parseFloat(token.total_supply.value),
                        totalBorrow: parseFloat(token.total_borrow.value)
                    };
                }
            });
            
            return rates;
        } catch (error) {
            console.error('获取Compound利率失败:', error);
            return null;
        }
    }

    // 获取Aave利率
    async getAaveRates() {
        try {
            const query = `
                {
                    reserves {
                        symbol
                        currentLiquidityRate
                        currentVariableBorrowRate
                        totalScaledVariableDebt
                        totalLiquidity
                    }
                }
            `;
            
            const response = await fetch(this.baseUrls.aave, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ query })
            });
            
            const data = await response.json();
            
            const rates = {};
            data.data.reserves.forEach(reserve => {
                if (reserve.symbol === 'USDT' || reserve.symbol === 'USDC') {
                    rates[reserve.symbol] = {
                        supplyRate: parseFloat(reserve.currentLiquidityRate) * 100,
                        borrowRate: parseFloat(reserve.currentVariableBorrowRate) * 100,
                        totalSupply: parseFloat(reserve.totalLiquidity),
                        totalBorrow: parseFloat(reserve.totalScaledVariableDebt)
                    };
                }
            });
            
            return rates;
        } catch (error) {
            console.error('获取Aave利率失败:', error);
            return null;
        }
    }

    // 获取CoinGecko市场数据
    async getCoinGeckoData() {
        try {
            const response = await fetch(
                `${this.baseUrls.coingecko}/simple/price?ids=tether,usd-coin&vs_currencies=usd&include_24hr_change=true`
            );
            const data = await response.json();
            
            return {
                usdt: {
                    price: data.tether.usd,
                    change24h: data.tether.usd_24h_change
                },
                usdc: {
                    price: data['usd-coin'].usd,
                    change24h: data['usd-coin'].usd_24h_change
                }
            };
        } catch (error) {
            console.error('获取CoinGecko数据失败:', error);
            return null;
        }
    }

    // 获取DeFi Llama协议数据
    async getDefiLlamaData() {
        try {
            const response = await fetch(`${this.baseUrls.defillama}/protocols`);
            const data = await response.json();
            
            // 筛选出包含稳定币借贷的协议
            const lendingProtocols = data.filter(protocol => 
                protocol.category === 'Lending' && 
                protocol.tvl > 1000000 // TVL > 1M
            );
            
            return lendingProtocols.slice(0, 10); // 返回前10个协议
        } catch (error) {
            console.error('获取DeFi Llama数据失败:', error);
            return null;
        }
    }

    // 获取Solana DeFi协议数据（示例）
    async getSolanaRates() {
        try {
            // 这里需要集成Solana特定的API
            // 例如：Serum, Raydium, Orca等协议的API
            
            // 模拟Solana数据
            return {
                usdt: {
                    supplyRate: 4.5 + Math.random() * 2,
                    borrowRate: 6.2 + Math.random() * 2,
                    totalSupply: 1000000 + Math.random() * 500000,
                    totalBorrow: 300000 + Math.random() * 200000
                },
                usdc: {
                    supplyRate: 3.8 + Math.random() * 2,
                    borrowRate: 5.5 + Math.random() * 2,
                    totalSupply: 1500000 + Math.random() * 500000,
                    totalBorrow: 400000 + Math.random() * 200000
                }
            };
        } catch (error) {
            console.error('获取Solana利率失败:', error);
            return null;
        }
    }

    // 聚合所有数据
    async getAllRates() {
        try {
            const [compoundRates, aaveRates, coingeckoData, solanaRates] = await Promise.allSettled([
                this.getCompoundRates(),
                this.getAaveRates(),
                this.getCoinGeckoData(),
                this.getSolanaRates()
            ]);

            return {
                ethereum: {
                    compound: compoundRates.status === 'fulfilled' ? compoundRates.value : null,
                    aave: aaveRates.status === 'fulfilled' ? aaveRates.value : null,
                    market: coingeckoData.status === 'fulfilled' ? coingeckoData.value : null
                },
                solana: {
                    rates: solanaRates.status === 'fulfilled' ? solanaRates.value : null
                },
                timestamp: new Date().toISOString()
            };
        } catch (error) {
            console.error('获取所有利率数据失败:', error);
            return null;
        }
    }

    // 计算加权平均利率
    calculateWeightedAverageRates(data) {
        const ethereumRates = {
            usdt: { supply: 0, borrow: 0, totalSupply: 0 },
            usdc: { supply: 0, borrow: 0, totalSupply: 0 }
        };

        // 处理Compound数据
        if (data.ethereum.compound) {
            Object.keys(data.ethereum.compound).forEach(symbol => {
                const token = symbol === 'cUSDT' ? 'usdt' : 'usdc';
                const rate = data.ethereum.compound[symbol];
                
                ethereumRates[token].supply += rate.supplyRate * rate.totalSupply;
                ethereumRates[token].borrow += rate.borrowRate * rate.totalBorrow;
                ethereumRates[token].totalSupply += rate.totalSupply;
            });
        }

        // 处理Aave数据
        if (data.ethereum.aave) {
            Object.keys(data.ethereum.aave).forEach(symbol => {
                const token = symbol.toLowerCase();
                const rate = data.ethereum.aave[symbol];
                
                ethereumRates[token].supply += rate.supplyRate * rate.totalSupply;
                ethereumRates[token].borrow += rate.borrowRate * rate.totalBorrow;
                ethereumRates[token].totalSupply += rate.totalSupply;
            });
        }

        // 计算加权平均
        const result = {
            ethereum: {
                usdt: {
                    supplyRate: ethereumRates.usdt.totalSupply > 0 ? 
                        ethereumRates.usdt.supply / ethereumRates.usdt.totalSupply : 0,
                    borrowRate: ethereumRates.usdt.totalSupply > 0 ? 
                        ethereumRates.usdt.borrow / ethereumRates.usdt.totalSupply : 0
                },
                usdc: {
                    supplyRate: ethereumRates.usdc.totalSupply > 0 ? 
                        ethereumRates.usdc.supply / ethereumRates.usdc.totalSupply : 0,
                    borrowRate: ethereumRates.usdc.totalSupply > 0 ? 
                        ethereumRates.usdc.borrow / ethereumRates.usdc.totalSupply : 0
                }
            },
            solana: data.solana.rates
        };

        return result;
    }
}

// 使用示例
async function fetchRealRates() {
    const api = new DeFiRateAPI();
    
    try {
        console.log('正在获取真实DeFi利率数据...');
        const rawData = await api.getAllRates();
        
        if (rawData) {
            const processedData = api.calculateWeightedAverageRates(rawData);
            console.log('处理后的利率数据:', processedData);
            return processedData;
        } else {
            console.log('使用模拟数据');
            return null;
        }
    } catch (error) {
        console.error('获取真实数据失败:', error);
        return null;
    }
}

// 导出供其他文件使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { DeFiRateAPI, fetchRealRates };
} 