import { getToolLink } from '../config/toolLinks';

const ToolCard = ({ title, description, imageUrl }) => {
  const handleToolClick = () => {
    const link = getToolLink(title);
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="group relative overflow-hidden rounded-lg bg-gray-800 shadow-lg transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer">
      <img src={imageUrl} alt={title} className="w-full h-48 object-cover transition-opacity duration-300 group-hover:opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
      
      {/* Hover button in center */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button 
          onClick={handleToolClick}
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-700 transform hover:scale-105 transition-all duration-200"
        >
          立即使用
        </button>
      </div>
      
      <div className="absolute bottom-0 left-0 p-4">
        <h3 className="text-lg font-bold text-white">{title}</h3>
        <p className="text-sm text-gray-300 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">{description}</p>
      </div>
    </div>
  );
};

const Tools = () => {
  const tools = [
    {
      title: '精益价值树',
      description: '可视化产品北极星，机会举措',
      imageUrl: 'https://www.aipair.space/_next/image?url=%2Fimages%2Ftool-lvt.png&w=3840&q=75',
    },
    {
      title: '产品原型图',
      description: '快速创建真正工作的产品原型',
      imageUrl: 'https://www.aipair.space/_next/image?url=%2Fimages%2Ftool-wireframe.png&w=3840&q=75',
    },
    {
      title: '客户旅程地图',
      description: '可视化用户体验，识别痛点和机会',
      imageUrl: 'https://www.aipair.space/_next/image?url=%2Fimages%2Ftool-journey-map.png&w=3840&q=75',
    },
    {
      title: '业务流程图',
      description: '梳理复杂业务流程，优化工作效率',
      imageUrl: 'https://www.aipair.space/_next/image?url=%2Fimages%2Ftool-flowchart.png&w=3840&q=75',
    },
    {
      title: '产品逻辑流程图',
      description: '可视化详细的产品处理逻辑',
      imageUrl: 'https://www.aipair.space/_next/image?url=%2Fimages%2Ftool-activity-map.png&w=3840&q=75',
    },
    {
      title: '产品功能架构图',
      description: '可视化产品功能架构图',
      imageUrl: 'https://www.aipair.space/_next/image?url=%2Fimages%2Ftool-architecture.png&w=3840&q=75',
    },
    {
      title: '用户故事地图',
      description: '组织用户故事，规划产品发布',
      imageUrl: 'https://www.aipair.space/_next/image?url=%2Fimages%2Ftool-story-map.png&w=3840&q=75',
    },
    {
      title: '产品演进路线图',
      description: '构建产品迭代演进路线',
      imageUrl: 'https://www.aipair.space/_next/image?url=%2Fimages%2Ftool-roadmap.png&w=3840&q=75',
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            AI 工具箱，来帮你！
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            专为产品经理打造的AI工具箱，一站式解决各类文档和图表需求
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {tools.map((tool, index) => (
            <ToolCard key={index} {...tool} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tools;