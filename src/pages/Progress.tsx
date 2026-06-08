import { useState } from 'react';
import { Link } from 'react-router-dom';

interface Chapter {
  id: number;
  title: string;
  modules: number;
  duration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  progress: number;
  completed: boolean;
}

interface QuizResult {
  category: string;
  score: number;
  total: number;
  date: string;
}

const Progress = () => {
  const [chapters] = useState<Chapter[]>([
    { id: 1, title: '数据分析基础', modules: 8, duration: '3小时', difficulty: 'beginner', progress: 100, completed: true },
    { id: 2, title: 'Python数据分析', modules: 12, duration: '6小时', difficulty: 'intermediate', progress: 67, completed: false },
    { id: 3, title: 'SQL查询', modules: 10, duration: '4小时', difficulty: 'intermediate', progress: 30, completed: false },
    { id: 4, title: '数据可视化', modules: 10, duration: '4小时', difficulty: 'intermediate', progress: 0, completed: false },
    { id: 5, title: '商务智能', modules: 8, duration: '3小时', difficulty: 'advanced', progress: 0, completed: false },
    { id: 6, title: '机器学习入门', modules: 12, duration: '6小时', difficulty: 'advanced', progress: 0, completed: false },
    { id: 7, title: '实战项目', modules: 6, duration: '5小时', difficulty: 'advanced', progress: 0, completed: false }
  ]);

  const [quizResults] = useState<QuizResult[]>([
    { category: '数据分析基础', score: 4, total: 4, date: '2024-01-15' },
    { category: 'Python数据分析', score: 3, total: 4, date: '2024-01-14' },
    { category: 'SQL查询', score: 2, total: 4, date: '2024-01-13' }
  ]);

  const totalProgress = Math.round(chapters.reduce((acc, chapter) => acc + chapter.progress, 0) / chapters.length);
  const completedChapters = chapters.filter(c => c.completed).length;
  const totalModules = chapters.reduce((acc, chapter) => acc + chapter.modules, 0);
  const completedModules = Math.round(chapters.reduce((acc, chapter) => acc + (chapter.modules * chapter.progress / 100), 0));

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

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <Link to="/" className="text-blue-600 hover:underline">← 返回首页</Link>
            <h1 className="text-3xl font-bold mt-2">学习进度</h1>
            <p className="text-gray-600">跟踪您的学习成果和测验成绩</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-gray-500 text-sm">总进度</div>
                <div className="text-3xl font-bold text-blue-600">{totalProgress}%</div>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-gray-500 text-sm">已完成章节</div>
                <div className="text-3xl font-bold text-green-600">{completedChapters}/{chapters.length}</div>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-gray-500 text-sm">完成课程</div>
                <div className="text-3xl font-bold text-purple-600">{completedModules}/{totalModules}</div>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-gray-500 text-sm">测验通过</div>
                <div className="text-3xl font-bold text-orange-600">{quizResults.length}</div>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Chapters Progress */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold mb-4">章节进度</h2>
            <div className="space-y-4">
              {chapters.map((chapter, index) => (
                <div key={chapter.id}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${chapter.completed ? 'bg-green-500 text-white' : 'bg-blue-100 text-blue-600'}`}>
                        {chapter.completed ? '✓' : index + 1}
                      </div>
                      <div>
                        <div className="font-medium">{chapter.title}</div>
                        <div className="text-sm text-gray-500">{chapter.modules} 节课 · {chapter.duration}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">{chapter.progress}%</div>
                      <span className={`text-xs px-2 py-1 rounded-full ${getDifficultyColor(chapter.difficulty)}`}>
                        {getDifficultyText(chapter.difficulty)}
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${chapter.completed ? 'bg-green-500' : 'bg-blue-500'}`}
                      style={{ width: `${chapter.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quiz Results */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold mb-4">测验成绩</h2>
            {quizResults.length > 0 ? (
              <div className="space-y-4">
                {quizResults.map((result, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-medium">{result.category}</div>
                      <div className="text-sm text-gray-500">{result.date}</div>
                    </div>
                    <div className="text-right">
                      <div className={`text-2xl font-bold ${result.score === result.total ? 'text-green-600' : 'text-blue-600'}`}>
                        {result.score}/{result.total}
                      </div>
                      <div className="text-sm text-gray-500">
                        {Math.round((result.score / result.total) * 100)}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-700 mb-2">暂无测验记录</h3>
                <p className="text-gray-500">完成章节学习后进行测验来检验知识</p>
                <Link
                  to="/quiz"
                  className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  开始测验
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Overall Progress */}
        <div className="mt-6 bg-gradient-to-r from-blue-700 to-blue-900 rounded-xl shadow-md p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold">继续学习</h3>
              <p className="text-blue-200">完成剩余章节，获取数据分析认证</p>
            </div>
            <Link
              to="/chapter/2"
              className="px-6 py-3 bg-white text-blue-700 font-bold rounded-lg hover:bg-blue-50 transition-colors"
            >
              继续学习
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Progress;