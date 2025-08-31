// 特性标志配置
interface FeatureFlags {
  // 可以添加更多特性标志
}

// 默认特性标志配置
const defaultFlags: FeatureFlags = {
  // 未来的特性标志将在这里添加
};

// 从环境变量或本地存储获取特性标志
function getFeatureFlags(): FeatureFlags {
  // 在开发环境中，可以从 localStorage 读取
  if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
    try {
      const stored = localStorage.getItem('feature-flags');
      if (stored) {
        return { ...defaultFlags, ...JSON.parse(stored) };
      }
    } catch (error) {
      console.warn('Failed to parse feature flags from localStorage:', error);
    }
  }

  // 从环境变量读取
  const envFlags: Partial<FeatureFlags> = {};

  // 未来的环境变量配置将在这里添加

  return { ...defaultFlags, ...envFlags };
}

// 获取特性标志实例
const featureFlags = getFeatureFlags();

// 检查特性标志的 Hook
export function useFeatureFlag(flag: keyof FeatureFlags): boolean {
  return featureFlags[flag];
}

// 直接检查特性标志的函数
export function isFeatureEnabled(flag: keyof FeatureFlags): boolean {
  return featureFlags[flag];
}

// 在开发环境中设置特性标志
export function setFeatureFlag(flag: keyof FeatureFlags, enabled: boolean): void {
  if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
    const current = getFeatureFlags();
    const updated = { ...current, [flag]: enabled };
    localStorage.setItem('feature-flags', JSON.stringify(updated));
    
    // 更新当前实例
    (featureFlags as any)[flag] = enabled;
    
    console.log(`Feature flag '${flag}' set to:`, enabled);
  }
}

// 获取所有特性标志
export function getAllFeatureFlags(): FeatureFlags {
  return { ...featureFlags };
}

// 重置所有特性标志为默认值
export function resetFeatureFlags(): void {
  if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
    localStorage.removeItem('feature-flags');
    Object.assign(featureFlags, defaultFlags);
    console.log('Feature flags reset to defaults');
  }
}
