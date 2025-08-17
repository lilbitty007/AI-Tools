import { useState, useEffect } from 'react';

const Challenges = () => {
  const [currentScenario, setCurrentScenario] = useState(0);

  const scenarios = [
    {
      id: 1,
      title: "画图太复杂，没时间完成",
      quote: "我需要为明天的会议准备一个客户旅程图，但是太复杂了，我不擅长画图，而且时间紧迫...",
      solution: "只需描述你需要的图表类型和内容，AI工具箱会自动生成专业的客户旅程图，包括所有阶段、触点和情感曲线。",
      image: "https://www.aipair.space/_next/image?url=%2Fimages%2Fstory-scene1-new.png&w=1080&q=75",
      alt: "Drawing is too complex"
    },
    {
      id: 2,
      title: "文档写作耗时太久",
      quote: "每次写PRD都要花费大量时间整理格式和内容，经常加班到很晚才能完成一份完整的产品需求文档...",
      solution: "AI工具箱可以根据你的产品描述自动生成结构化的PRD文档，包括功能描述、用户故事、验收标准等。",
      image: "https://www.aipair.space/_next/image?url=%2Fimages%2Fstory-scene2-new.png&w=1080&q=75",
      alt: "Document writing takes too long"
    },
    {
      id: 3,
      title: "沟通效率低，理解偏差大",
      quote: "和开发团队沟通需求时经常出现理解偏差，反复修改设计稿和原型，项目进度总是延期...",
      solution: "AI工具箱生成的可视化图表和交互原型让需求更清晰，减少沟通成本，提高团队协作效率。",
      image: "https://www.aipair.space/_next/image?url=%2Fimages%2Fstory-scene3-new.png&w=1080&q=75",
      alt: "Communication efficiency is low"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentScenario((prev) => (prev + 1) % scenarios.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [scenarios.length]);

  const currentScene = scenarios[currentScenario];

  return (
    <section className="py-16 sm:py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            没有AI 工具箱时，产品经理的一天
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            看看产品经理的日常挑战，以及AI工具箱如何帮助解决这些问题
          </p>
        </div>
        <div className="bg-gray-800 rounded-xl shadow-2xl overflow-hidden lg:grid lg:grid-cols-2 lg:gap-4 transition-all duration-500">
          <div className="pt-10 pb-12 px-6 sm:pt-16 sm:px-16 lg:py-16 lg:pr-0 xl:py-20 xl:px-20">
            <div className="lg:self-center">
              <span className="text-sm font-semibold uppercase tracking-wider text-blue-400">
                场景 {currentScene.id}/3
              </span>
              <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl transition-all duration-500">
                {currentScene.title}
              </h3>
              <p className="mt-4 text-lg text-gray-300 italic transition-all duration-500">
                "{currentScene.quote}"
              </p>
              <div className="mt-6">
                <h4 className="font-semibold text-white">AI工具箱解决方案:</h4>
                <p className="mt-2 text-gray-300 transition-all duration-500">
                  {currentScene.solution}
                </p>
              </div>
            </div>
          </div>
          <div className="aspect-w-5 aspect-h-3 md:aspect-w-2 md:aspect-h-1 lg:aspect-w-1">
            <img
              className="transform translate-x-6 translate-y-6 rounded-md object-cover object-left-top sm:translate-x-16 lg:translate-y-20 transition-all duration-500"
              src={currentScene.image}
              alt={currentScene.alt}
            />
          </div>
        </div>

        {/* Carousel indicators */}
        <div className="flex justify-center mt-8 space-x-2">
          {scenarios.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentScenario ? 'bg-blue-500' : 'bg-gray-600'
                }`}
              onClick={() => setCurrentScenario(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Challenges;