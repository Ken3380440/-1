import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface Project {
  id: number;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

const Home = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    // 模拟项目数据
    const mockProjects: Project[] = [
      {
        id: 1,
        title: 'Hello World',
        description: '编写一个简单的程序来打印"Hello, World!"',
        difficulty: 'beginner'
      },
      {
        id: 2,
        title: '猜数字游戏',
        description: '创建一个电脑猜数字的游戏',
        difficulty: 'beginner'
      },
      {
        id: 3,
        title: '计算器',
        description: '构建一个具有算术运算的基本计算器',
        difficulty: 'beginner'
      },
      {
        id: 4,
        title: '密码生成器',
        description: '生成强随机密码',
        difficulty: 'intermediate'
      },
      {
        id: 5,
        title: '待办事项列表',
        description: '创建一个待办事项应用',
        difficulty: 'intermediate'
      },
      {
        id: 6,
        title: '天气应用',
        description: '从API获取并显示天气数据',
        difficulty: 'intermediate'
      },
      {
        id: 7,
        title: '网页爬虫',
        description: '从网站抓取数据',
        difficulty: 'advanced'
      },
      {
        id: 8,
        title: '机器学习分类器',
        description: '构建一个简单的ML模型来分类数据',
        difficulty: 'advanced'
      },
      {
        id: 9,
        title: 'API服务器',
        description: '创建一个RESTful API服务器',
        difficulty: 'advanced'
      },
      {
        id: 10,
        title: '数据可视化',
        description: '使用图表和图形可视化数据',
        difficulty: 'advanced'
      }
    ];
    setProjects(mockProjects);
  }, []);

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.difficulty === filter);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return '初级';
      case 'intermediate': return '中级';
      case 'advanced': return '高级';
      default: return difficulty;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 英雄区域 */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Python练习平台</h1>
          <p className="text-xl mb-8">通过交互式项目学习Python</p>
          <Link 
            to="/project/1" 
            className="bg-white text-blue-700 font-bold py-2 px-6 rounded-full hover:bg-blue-50 transition-colors"
          >
            开始学习
          </Link>
        </div>
      </section>

      {/* 项目列表 */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">练习项目</h2>
          
          {/* 过滤器 */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex rounded-md shadow-sm" role="group">
              <button
                type="button"
                className={`px-4 py-2 text-sm font-medium rounded-l-lg ${filter === 'all' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
                onClick={() => setFilter('all')}
              >
                全部
              </button>
              <button
                type="button"
                className={`px-4 py-2 text-sm font-medium ${filter === 'beginner' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
                onClick={() => setFilter('beginner')}
              >
                初级
              </button>
              <button
                type="button"
                className={`px-4 py-2 text-sm font-medium ${filter === 'intermediate' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
                onClick={() => setFilter('intermediate')}
              >
                中级
              </button>
              <button
                type="button"
                className={`px-4 py-2 text-sm font-medium rounded-r-lg ${filter === 'advanced' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
                onClick={() => setFilter('advanced')}
              >
                高级
              </button>
            </div>
          </div>

          {/* 项目网格 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map(project => (
              <div key={project.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-gray-800">{project.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(project.difficulty)}`}>
                      {getDifficultyText(project.difficulty)}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-6">{project.description}</p>
                  <Link 
                    to={`/project/${project.id}`} 
                    className="block w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition-colors text-center"
                  >
                    开始项目
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;