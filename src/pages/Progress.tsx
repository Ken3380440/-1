import { useState, useEffect } from 'react';

interface Project {
  id: number;
  title: string;
  difficulty: string;
  completed: boolean;
}

const Progress = () => {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    // 模拟进度数据
    const mockProjects: Project[] = [
      { id: 1, title: 'Hello World', difficulty: 'beginner', completed: true },
      { id: 2, title: '猜数字游戏', difficulty: 'beginner', completed: true },
      { id: 3, title: '计算器', difficulty: 'beginner', completed: false },
      { id: 4, title: '密码生成器', difficulty: 'intermediate', completed: false },
      { id: 5, title: '待办事项列表', difficulty: 'intermediate', completed: false },
      { id: 6, title: '天气应用', difficulty: 'intermediate', completed: false },
      { id: 7, title: '网页爬虫', difficulty: 'advanced', completed: false },
      { id: 8, title: '机器学习分类器', difficulty: 'advanced', completed: false },
      { id: 9, title: 'API服务器', difficulty: 'advanced', completed: false },
      { id: 10, title: '数据可视化', difficulty: 'advanced', completed: false }
    ];
    setProjects(mockProjects);
  }, []);

  const completedProjects = projects.filter(project => project.completed);
  const completionPercentage = Math.round((completedProjects.length / projects.length) * 100);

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
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-center">你的学习进度</h1>

        {/* 进度概览 */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">学习概览</h2>
          <div className="mb-4">
            <div className="flex justify-between mb-2">
              <span className="text-gray-700">完成率</span>
              <span className="font-bold">{completionPercentage}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div 
                className="bg-blue-600 h-4 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${completionPercentage}%` }}
              ></div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-gray-500 text-sm mb-1">总项目数</div>
              <div className="text-2xl font-bold">{projects.length}</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-gray-500 text-sm mb-1">已完成</div>
              <div className="text-2xl font-bold text-green-600">{completedProjects.length}</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-gray-500 text-sm mb-1">待完成</div>
              <div className="text-2xl font-bold text-yellow-600">{projects.length - completedProjects.length}</div>
            </div>
          </div>
        </div>

        {/* 项目状态 */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">项目状态</h2>
          <div className="space-y-3">
            {projects.map(project => (
              <div key={project.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${project.completed ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                    {project.completed ? '✓' : '○'}
                  </div>
                  <div>
                    <div className="font-medium">{project.title}</div>
                    <div className={`inline-block px-2 py-1 rounded-full text-xs ${getDifficultyColor(project.difficulty)}`}>
                      {getDifficultyText(project.difficulty)}
                    </div>
                  </div>
                </div>
                <div>
                  {project.completed ? (
                    <span className="text-green-600 font-medium">已完成</span>
                  ) : (
                    <span className="text-gray-500">未开始</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Progress;