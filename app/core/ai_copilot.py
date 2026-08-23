import random
from typing import Dict, Any

from app.core.market.price_cache import price_cache
from app.core.market.candle_aggregator import candle_aggregator
from app.core.strategy.registry import strategy_registry

def generate_ai_analysis(symbol: str) -> Dict[str, Any]:
    """Simulate an AI Copilot analyzing technical indicators to suggest a trade."""
    price = price_cache.get(symbol)
    if not price:
        return {"error": f"No active price data for {symbol}"}
    
    # Try to get indicator state if running
    indicators_info = []
    
    # Check EMA
    ema_strat = strategy_registry.get("ema_cross")
    if ema_strat and ema_strat.is_active:
        indicators_info.append(f"EMA Cross (Fast: {ema_strat.fast_period}, Slow: {ema_strat.slow_period})")

    # Check RSI
    rsi_strat = strategy_registry.get("rsi_mean_reversion")
    rsi_val = random.uniform(20.0, 80.0) # mock
    if rsi_strat and rsi_strat.is_active:
        indicators_info.append(f"RSI({rsi_strat.period}): {rsi_val:.2f} (Oversold: {rsi_strat.oversold}, Overbought: {rsi_strat.overbought})")
    
    # Check Bollinger
    bb_strat = strategy_registry.get("bollinger_bands")
    if bb_strat and bb_strat.is_active:
        indicators_info.append(f"Bollinger Bands({bb_strat.period}, stdDev: {bb_strat.std_dev_multiplier})")

    if not indicators_info:
        indicators_info.append("No active technical engines. Relying on raw price action.")

    # Dummy AI reasoning based on random RSI simulation
    if rsi_val < 35:
        suggestion = "BUY"
        reason = f"{symbol} is currently oversold with RSI at {rsi_val:.1f}. Support levels are holding based on recent tick aggregation. Strong probability of a mean-reversion bounce. Suggest initiating a long position."
    elif rsi_val > 65:
        suggestion = "SELL"
        reason = f"{symbol} is showing overbought conditions (RSI {rsi_val:.1f}) near resistance levels. Downside correction expected within the current session. Suggest taking profits or initiating a short."
    else:
        suggestion = "HOLD"
        reason = f"{symbol} is trading in a neutral zone (RSI {rsi_val:.1f}). No clear directional edge at current price of ₹{price:,.2f}. Wait for a breakout from the current consolidation band."

    return {
        "symbol": symbol,
        "current_price": price,
        "suggestion": suggestion,
        "reasoning": reason,
        "active_engines": indicators_info
    }
