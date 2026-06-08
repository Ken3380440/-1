import { useState } from 'react';
import { Link } from 'react-router-dom';

interface Chapter {
  id: number;
  title: string;
  description: string;
  modules: number;
  duration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  progress: number;
  completed: boolean;
}

const Home = () => {
  const [chapters] = useState<Chapter[]>([
    {
      id: 1,
      title: '数据分析基础',
      description: '学习数据类型、统计概念和数据清洗技术',
      modules: 8,
      duration: '3小时',
      difficulty: 'beginner',
      progress: 100,
      completed: true
    },
    {
      id: 2,
      title: 'Python数据分析',
      description: '掌握Pandas、NumPy和数据操作技巧',
      modules: 12,
      duration: '6小时',
      difficulty: 'intermediate',
      progress: 67,
      completed: false
    },
    {
      id: 3,
      title: 'SQL查询',
      description: '学习SQL语法、聚合函数和数据库操作',
      modules: 10,
      duration: '4小时',
      difficulty: 'intermediate',
      progress: 30,
      completed: false
    },
    {
      id: 4,
      title: '数据可视化',
      description: '使用Matplotlib、Seaborn创建专业图表',
      modules: 10,
      duration: '4小时',
      difficulty: 'intermediate',
      progress: 0,
      completed: false
    },
    {
      id: 5,
      title: '商务智能',
      description: '报表制作、仪表盘设计和数据故事讲述',
      modules: 8,
      duration: '3小时',
      difficulty: 'advanced',
      progress: 0,
      completed: false
    },
    {
      id: 6,
      title: '机器学习入门',
      description: '回归分析、分类算法和模型评估',
      modules: 12,
      duration: '6小时',
      difficulty: 'advanced',
      progress: 0,
      completed: false
    },
    {
      id: 7,
      title: '实战项目',
      description: '销售数据分析、客户行为分析等真实案例',
      modules: 6,
      duration: '5小时',
      difficulty: 'advanced',
      progress: 0,
      completed: false
    }
  ]);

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
      case 'beginner': return '入门';
      case 'intermediate': return '进阶';
      case 'advanced': return '高级';
      default: return difficulty;
    }
  };

  const totalProgress = Math.round(
    chapters.reduce((acc, chapter) => acc + chapter.progress, 0) / chapters.length
  );

  const completedChapters = chapters.filter(c => c.completed).length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
          </div>
          <h1 className="text-4xl font-bold mb-4">商务数据分析学习平台</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            从数据新手到分析专家，掌握Python、SQL和数据可视化技能，开启您的数据分析之旅
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link 
              to="/chapter/1" 
              className="bg-white text-blue-700 font-bold py-3 px-8 rounded-full hover:bg-blue-50 transition-colors"
            >
              开始学习
            </Link>
            <Link 
              to="/practice" 
              className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-full hover:bg-white/10 transition-colors"
            >
              实战练习
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">{chapters.length}</div>
              <div className="text-gray-500">学习章节</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">{completedChapters}</div>
              <div className="text-gray-500">已完成</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">{totalProgress}%</div>
              <div className="text-gray-500">学习进度</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">31小时</div>
              <div className="text-gray-500">总学习时长</div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapters Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">学习路径</h2>
          
          {/* Progress Bar */}
          <div className="mb-12">
            <div className="flex justify-between mb-2">
              <span className="text-gray-700">整体学习进度</span>
              <span className="font-bold">{totalProgress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div 
                className="bg-gradient-to-r from-blue-600 to-blue-800 h-4 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${totalProgress}%` }}
              ></div>
            </div>
          </div>

          {/* Chapters Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {chapters.map((chapter, index) => (
              <div key={chapter.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow border border-gray-100">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">{chapter.title}</h3>
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(chapter.difficulty)}`}>
                          {getDifficultyText(chapter.difficulty)}
                        </span>
                      </div>
                    </div>
                    {chapter.completed && (
                      <div className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <p className="text-gray-600 mb-4">{chapter.description}</p>
                  
                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-500">进度</span>
                      <span className="font-medium">{chapter.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-500 ${chapter.completed ? 'bg-green-500' : 'bg-blue-500'}`}
                        style={{ width: `${chapter.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Metadata */}
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>{chapter.modules} 节课</span>
                    <span>{chapter.duration}</span>
                  </div>

                  <Link 
                    to={`/chapter/${chapter.id}`} 
                    className={`block w-full py-2 px-4 rounded-lg text-center font-medium transition-colors ${
                      chapter.completed 
                        ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' 
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {chapter.completed ? '复习章节' : '开始学习'}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">为什么选择我们</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">交互式学习</h3>
              <p className="text-gray-600">实时代码编辑和运行，边学边练，加深理解</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">即时反馈</h3>
              <p className="text-gray-600">自动代码检查和测试，立即知道学习效果</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">实战项目</h3>
              <p className="text-gray-600">真实商务案例，学以致用，提升职场竞争力</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;