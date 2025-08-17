// 工具链接配置文件
// 可以在这里修改每个工具的跳转链接地址

export const toolLinks = {
  '精益价值树': 'https://lilbitty007.space',
  '产品原型图': 'https://lilbitty007.space',
  '客户旅程地图': 'https://lilbitty007.space',
  '业务流程图': 'https://lilbitty007.space',
  '产品逻辑流程图': 'https://lilbitty007.space',
  '产品功能架构图': 'https://lilbitty007.space',
  '用户故事地图': 'https://lilbitty007.space',
  '产品演进路线图': 'https://lilbitty007.space'
};

// 获取工具链接的辅助函数
export const getToolLink = (toolName) => {
  return toolLinks[toolName] || 'https://lilbitty007.space';
};