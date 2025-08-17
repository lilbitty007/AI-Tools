const HowItWorks = () => {
  const steps = [
    {
      number: '1',
      title: '描述你的需求',
      description: '用自然语言告诉AI工具箱你需要什么类型的图表或文档',
    },
    {
      number: '2',
      title: 'AI智能生成',
      description: 'AI工具箱分析你的需求，自动生成专业的图表或文档',
    },
    {
      number: '3',
      title: '简单调整完成',
      description: '根据需要进行微调，一键导出为各种格式',
    },
  ];

  return (
    <section className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            从苦恼到微笑只需三步
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            使用AI工具箱的简单流程，让产品经理的工作更轻松高效
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center p-6 bg-gray-800 rounded-lg shadow-lg transform hover:-translate-y-2 transition-transform duration-300">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-600 text-white text-3xl font-bold mb-6">
                {step.number}
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
              <p className="text-gray-400">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;