import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Editor from '@monaco-editor/react';

interface PracticeProject {
  id: number;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  starterCode: string;
  solution: string;
  hints: string[];
  testCases?: { input: string; expected: string }[];
}

interface CodeHistoryItem {
  id: number;
  code: string;
  timestamp: Date;
  projectId: number;
}

const DEFAULT_FREE_MODE_CODE = `# 自由实验模式
# 尽情探索Python数据分析
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

# 示例：创建数据
data = pd.DataFrame({
    '产品': ['A', 'B', 'C', 'A', 'B', 'C'],
    '销量': [100, 150, 200, 120, 180, 220],
    '利润': [20, 30, 40, 25, 35, 45]
})

print("数据预览:")
print(data.head())

# 你可以在这里自由编写代码进行实验！
`;

const Practice = () => {
  const [projects] = useState<PracticeProject[]>([
    {
      id: 1,
      title: '销售数据分析',
      description: '学习Pandas基础，分析销售数据计算统计指标',
      difficulty: 'beginner',
      category: 'Pandas',
      starterCode: `import pandas as pd

# 销售数据
sales_data = pd.DataFrame({
    '日期': ['2024-01-01', '2024-01-02', '2024-01-03', '2024-01-04', '2024-01-05'],
    '销售额': [1200, 1500, 900, 2000, 1800],
    '产品': ['A', 'B', 'A', 'C', 'B']
})

print("销售数据:")
print(sales_data)

# 任务1: 计算总销售额
total_sales = sales_data['销售额'].sum()
print(f"\\n总销售额: {total_sales}")

# 任务2: 计算平均销售额
avg_sales = sales_data['销售额'].mean()
print(f"平均销售额: {avg_sales:.2f}")

# 任务3: 找出销售额最高的日期
max_date = sales_data.loc[sales_data['销售额'].idxmax(), '日期']
print(f"最高销售额日期: {max_date}")
`,
      solution: `import pandas as pd

# 销售数据
sales_data = pd.DataFrame({
    '日期': ['2024-01-01', '2024-01-02', '2024-01-03', '2024-01-04', '2024-01-05'],
    '销售额': [1200, 1500, 900, 2000, 1800],
    '产品': ['A', 'B', 'A', 'C', 'B']
})

print("销售数据:")
print(sales_data)

# 计算总销售额
total_sales = sales_data['销售额'].sum()
print(f"\\n总销售额: {total_sales}")

# 计算平均销售额
avg_sales = sales_data['销售额'].mean()
print(f"平均销售额: {avg_sales:.2f}")

# 找出销售额最高的日期
max_date = sales_data.loc[sales_data['销售额'].idxmax(), '日期']
print(f"最高销售额日期: {max_date}")
`,
      hints: [
        '使用 sum() 方法计算总和',
        '使用 mean() 方法计算平均值',
        '使用 idxmax() 找到最大值的索引'
      ],
      testCases: [{ input: '', expected: '总销售额:' }]
    },
    {
      id: 2,
      title: '客户数据清洗',
      description: '处理缺失值、异常值和重复数据',
      difficulty: 'intermediate',
      category: 'Pandas',
      starterCode: `import pandas as pd
import numpy as np

# 客户数据
customer_data = pd.DataFrame({
    '客户ID': [1, 2, 3, 4, 5, 6, 7],
    '姓名': ['张三', '李四', None, '王五', '赵六', '钱七', '张三'],
    '年龄': [25, 30, 200, 35, None, 40, 25],
    '收入': [8000, None, 12000, 15000, 10000, 50000, 8000]
})

print("原始数据:")
print(customer_data)

# 任务1: 删除年龄超过150的异常值
customer_data = customer_data[customer_data['年龄'] <= 150]

# 任务2: 用均值填充年龄缺失值
customer_data['年龄'] = customer_data['年龄'].fillna(customer_data['年龄'].mean())

# 任务3: 用"未知"填充姓名字段
customer_data['姓名'] = customer_data['姓名'].fillna('未知')

# 任务4: 删除重复数据
customer_data = customer_data.drop_duplicates()

print("\\n清洗后数据:")
print(customer_data)
`,
      solution: `import pandas as pd
import numpy as np

# 客户数据
customer_data = pd.DataFrame({
    '客户ID': [1, 2, 3, 4, 5, 6, 7],
    '姓名': ['张三', '李四', None, '王五', '赵六', '钱七', '张三'],
    '年龄': [25, 30, 200, 35, None, 40, 25],
    '收入': [8000, None, 12000, 15000, 10000, 50000, 8000]
})

print("原始数据:")
print(customer_data)

# 删除年龄超过150的异常值
customer_data = customer_data[customer_data['年龄'] <= 150]

# 用均值填充年龄缺失值
customer_data['年龄'] = customer_data['年龄'].fillna(customer_data['年龄'].mean())

# 用"未知"填充姓名字段
customer_data['姓名'] = customer_data['姓名'].fillna('未知')

# 删除重复数据
customer_data = customer_data.drop_duplicates()

print("\\n清洗后数据:")
print(customer_data)
`,
      hints: [
        '使用布尔索引过滤异常值',
        '使用 fillna() 填充缺失值',
        '使用 drop_duplicates() 删除重复'
      ],
      testCases: [{ input: '', expected: '清洗后数据:' }]
    },
    {
      id: 3,
      title: '产品销售统计',
      description: '使用 groupby 进行数据聚合分析',
      difficulty: 'intermediate',
      category: 'Pandas',
      starterCode: `import pandas as pd

# 销售记录
sales_data = pd.DataFrame({
    '产品': ['A', 'B', 'C', 'A', 'B', 'C', 'A', 'B', 'C'],
    '销售额': [100, 150, 200, 120, 180, 220, 140, 160, 240],
    '地区': ['华北', '华东', '华南', '华北', '华东', '华南', '华东', '华北', '华南']
})

print("销售数据:")
print(sales_data)

# 任务1: 计算每个产品的总销售额
product_sales = sales_data.groupby('产品')['销售额'].sum()
print("\\n各产品销售总额:")
print(product_sales)

# 任务2: 计算每个地区的平均销售额
region_avg = sales_data.groupby('地区')['销售额'].mean()
print("\\n各地区平均销售额:")
print(region_avg)

# 任务3: 找出每个地区销售最好的产品
best_product = sales_data.loc[sales_data.groupby('地区')['销售额'].idxmax()]
print("\\n各地区最佳产品:")
print(best_product[['地区', '产品', '销售额']])
`,
      solution: `import pandas as pd

# 销售记录
sales_data = pd.DataFrame({
    '产品': ['A', 'B', 'C', 'A', 'B', 'C', 'A', 'B', 'C'],
    '销售额': [100, 150, 200, 120, 180, 220, 140, 160, 240],
    '地区': ['华北', '华东', '华南', '华北', '华东', '华南', '华东', '华北', '华南']
})

print("销售数据:")
print(sales_data)

# 计算每个产品的总销售额
product_sales = sales_data.groupby('产品')['销售额'].sum()
print("\\n各产品销售总额:")
print(product_sales)

# 计算每个地区的平均销售额
region_avg = sales_data.groupby('地区')['销售额'].mean()
print("\\n各地区平均销售额:")
print(region_avg)

# 找出每个地区销售最好的产品
best_product = sales_data.loc[sales_data.groupby('地区')['销售额'].idxmax()]
print("\\n各地区最佳产品:")
print(best_product[['地区', '产品', '销售额']])
`,
      hints: [
        'groupby() 可以按列分组',
        'sum() 和 mean() 是常用的聚合函数',
        'idxmax() 返回最大值的索引'
      ],
      testCases: [{ input: '', expected: '各产品销售总额:' }]
    },
    {
      id: 4,
      title: 'NumPy数组操作',
      description: '学习NumPy基础和数组运算',
      difficulty: 'beginner',
      category: 'NumPy',
      starterCode: `import numpy as np

# 创建数组
arr1 = np.array([1, 2, 3, 4, 5])
print("数组1:", arr1)

# 数组运算
print("\\n数组加2:", arr1 + 2)
print("数组平方:", arr1 ** 2)

# 统计运算
print("\\n均值:", np.mean(arr1))
print("标准差:", np.std(arr1))

# 创建二维数组
matrix = np.array([[1, 2, 3], [4, 5, 6]])
print("\\n二维数组:")
print(matrix)
print("矩阵形状:", matrix.shape)
`,
      solution: `import numpy as np

# 创建数组
arr1 = np.array([1, 2, 3, 4, 5])
print("数组1:", arr1)

# 数组运算
print("\\n数组加2:", arr1 + 2)
print("数组平方:", arr1 ** 2)

# 统计运算
print("\\n均值:", np.mean(arr1))
print("标准差:", np.std(arr1))

# 创建二维数组
matrix = np.array([[1, 2, 3], [4, 5, 6]])
print("\\n二维数组:")
print(matrix)
print("矩阵形状:", matrix.shape)
`,
      hints: [
        'np.array() 创建数组',
        '数组运算支持向量化操作',
        '使用 np.mean(), np.std() 等统计函数'
      ],
      testCases: [{ input: '', expected: '数组1:' }]
    },
    {
      id: 5,
      title: '数据可视化',
      description: '使用Matplotlib创建图表',
      difficulty: 'advanced',
      category: 'Matplotlib',
      starterCode: `import pandas as pd
import matplotlib.pyplot as plt
import numpy as np

# 月度销售数据
data = pd.DataFrame({
    '月份': ['1月', '2月', '3月', '4月', '5月', '6月'],
    '销售额': [12000, 15000, 13500, 18000, 16500, 20000],
    '订单数': [120, 150, 135, 180, 165, 200]
})

# 创建折线图
plt.figure(figsize=(10, 6))
plt.plot(data['月份'], data['销售额'], marker='o', label='销售额', color='blue')
plt.plot(data['月份'], data['订单数']*100, marker='s', label='订单数(×100)', color='orange')

# 添加标题和标签
plt.title('月度销售趋势', fontsize=14)
plt.xlabel('月份', fontsize=12)
plt.ylabel('金额', fontsize=12)
plt.legend()
plt.grid(True)

# 保存图表为字符串（在浏览器中显示
plt.savefig('sales_plot.png')
plt.show()
print("图表已生成!")
`,
      solution: `import pandas as pd
import matplotlib.pyplot as plt
import numpy as np

# 月度销售数据
data = pd.DataFrame({
    '月份': ['1月', '2月', '3月', '4月', '5月', '6月'],
    '销售额': [12000, 15000, 13500, 18000, 16500, 20000],
    '订单数': [120, 150, 135, 180, 165, 200]
})

# 创建折线图
plt.figure(figsize=(10, 6))
plt.plot(data['月份'], data['销售额'], marker='o', label='销售额', color='blue')
plt.plot(data['月份'], data['订单数']*100, marker='s', label='订单数(×100)', color='orange')

# 添加标题和标签
plt.title('月度销售趋势', fontsize=14)
plt.xlabel('月份', fontsize=12)
plt.ylabel('金额', fontsize=12)
plt.legend()
plt.grid(True)

# 保存图表为字符串（在浏览器中显示
plt.savefig('sales_plot.png')
plt.show()
print("图表已生成!")
`,
      hints: [
        'plt.plot() 创建折线图',
        'plt.title(), plt.xlabel() 设置标签',
        'plt.legend() 添加图例',
        'plt.grid() 添加网格'
      ],
      testCases: [{ input: '', expected: '图表已生成!' }]
    }
  ]);

  const [selectedProject, setSelectedProject] = useState<PracticeProject | null>(null);
  const [isFreeMode, setIsFreeMode] = useState(false);
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [pyodide, setPyodide] = useState<any>(null);
  const [codeHistory, setCodeHistory] = useState<CodeHistoryItem[]>([]);
  const [showHints, setShowHints] = useState(false);
  const [currentHintIndex, setCurrentHintIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'code' | 'history'>('code');

  const editorRef = useRef<any>(null);

  // 加载Pyodide
  useEffect(() => {
    const loadPyodide = async () => {
      try {
        const { loadPyodide } = await import('pyodide');
        const py = await loadPyodide({
          indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.1/full/'
        });
        await py.loadPackage(['numpy', 'pandas', 'matplotlib']);
        setPyodide(py);
        setIsLoading(false);
      } catch (error) {
        console.error('加载Pyodide失败:', error);
        setIsLoading(false);
        setOutput('警告: Python运行环境加载失败，使用模拟模式');
      }
    };
    loadPyodide();
  }, []);

  const handleSelectProject = (project: PracticeProject) => {
    setSelectedProject(project);
    setCode(project.starterCode);
    setOutput('');
    setIsFreeMode(false);
    setShowHints(false);
    setCurrentHintIndex(0);
  };

  const handleFreeMode = () => {
    setSelectedProject(null);
    setCode(DEFAULT_FREE_MODE_CODE);
    setOutput('');
    setIsFreeMode(true);
    setShowHints(false);
  };

  const runCode = async () => {
    if (!pyodide) {
      setIsRunning(true);
      setTimeout(() => {
        setOutput('代码运行环境正在加载中，请稍后重试...');
        setIsRunning(false);
      }, 500);
      return;
    }

    setIsRunning(true);
    setOutput('运行中...');

    try {
      // 保存到历史记录
      if (selectedProject || isFreeMode) {
        const newHistory: CodeHistoryItem = {
          id: Date.now(),
          code: code,
          timestamp: new Date(),
          projectId: selectedProject?.id || 0
        };
        setCodeHistory(prev => [newHistory, ...prev.slice(0, 49)]);
      }

      // 运行Python代码
      const result = await pyodide.runPythonAsync(`
import sys
from io import StringIO

# 捕获输出
old_stdout = sys.stdout
sys.stdout = mystdout = StringIO()

try:
    ${code}
except Exception as e:
    print(f"错误: {str(e)}")
    import traceback
    traceback.print_exc()
finally:
    sys.stdout = old_stdout

mystdout.getvalue()
      `);

      setOutput(result || '代码执行完成，无输出');
    } catch (error) {
      setOutput(`执行错误: ${error}`);
    } finally {
      setIsRunning(false);
    }
  };

  const resetCode = () => {
    if (selectedProject) {
      setCode(selectedProject.starterCode);
    } else if (isFreeMode) {
      setCode(DEFAULT_FREE_MODE_CODE);
    }
    setOutput('');
  };

  const showSolution = () => {
    if (selectedProject) {
      setCode(selectedProject.solution);
    }
  };

  const loadHistoryCode = (historyItem: CodeHistoryItem) => {
    setCode(historyItem.code);
  };

  const showNextHint = () => {
    if (selectedProject && selectedProject.hints) {
      setShowHints(true);
      if (currentHintIndex < selectedProject.hints.length - 1) {
        setCurrentHintIndex(currentHintIndex + 1);
      }
    }
  };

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

  const formatTime = (date: Date) => {
    return date.toLocaleString('zh-CN', {
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <Link to="/" className="text-blue-600 hover:underline">← 返回首页</Link>
            <h1 className="text-3xl font-bold mt-2">实战练习</h1>
            <p className="text-gray-600">选择项目或自由实验，学习数据分析</p>
          </div>
          <button
            onClick={handleFreeMode}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              isFreeMode
                ? 'bg-purple-600 text-white'
                : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
            }`}
          >
            🚀 自由实验
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* 左侧面板 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-4 mb-4">
              <h3 className="font-bold mb-4">练习项目</h3>
              <div className="space-y-2">
                {projects.map((project) => (
                  <button
                    key={project.id}
                    onClick={() => handleSelectProject(project)}
                    className={`w-full text-left p-3 rounded-lg transition-colors border ${
                      selectedProject?.id === project.id && !isFreeMode
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-gray-800 text-sm">{project.title}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${getDifficultyColor(project.difficulty)}`}>
                        {getDifficultyText(project.difficulty)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">{project.category}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* 代码模板 */}
            <div className="bg-white rounded-xl shadow-md p-4">
              <h3 className="font-bold mb-3">📋 代码模板</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setCode(prev => prev + `\n\n# 导入Pandas和NumPy\nimport pandas as pd\nimport numpy as np\n`)}
                  className="w-full text-left px-3 py-2 bg-gray-50 rounded hover:bg-gray-100 text-sm text-gray-700"
                >
                  导入基础库
                </button>
                <button
                  onClick={() => setCode(prev => prev + `\n\n# 创建DataFrame\ndata = pd.DataFrame({\n    '列1': [1, 2, 3],\n    '列2': ['a', 'b', 'c']\n})\nprint(data)\n`)}
                  className="w-full text-left px-3 py-2 bg-gray-50 rounded hover:bg-gray-100 text-sm text-gray-700"
                >
                  创建DataFrame
                </button>
                <button
                  onClick={() => setCode(prev => prev + `\n\n# 数据过滤\nfiltered = data[data['列名'] > 10]\nprint(filtered)\n`)}
                  className="w-full text-left px-3 py-2 bg-gray-50 rounded hover:bg-gray-100 text-sm text-gray-700"
                >
                  数据过滤
                </button>
                <button
                  onClick={() => setCode(prev => prev + `\n\n# 分组统计\ngrouped = data.groupby('分组列')['数值列'].sum()\nprint(grouped)\n`)}
                  className="w-full text-left px-3 py-2 bg-gray-50 rounded hover:bg-gray-100 text-sm text-gray-700"
                >
                  分组统计
                </button>
              </div>
              </div>
          </div>

          {/* 右侧主面板 */}
          <div className="lg:col-span-3">
            {selectedProject || isFreeMode ? (
              <div className="bg-white rounded-xl shadow-md overflow-hidden">
                {/* 顶部工具栏 */}
                <div className="bg-gray-800 px-4 py-3">
                  <div className="flex justify-between items-center mb-2">
                    <div>
                      <h3 className="text-white font-medium">
                        {isFreeMode ? '🧪 自由实验模式' : selectedProject?.title}
                      </h3>
                      {!isFreeMode && <p className="text-gray-400 text-xs">{selectedProject?.description}</p>}
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={resetCode}
                        className="bg-gray-700 text-gray-300 px-3 py-1.5 rounded text-sm hover:bg-gray-600"
                      >
                        🔄 重置
                      </button>
                      {!isFreeMode && (
                        <button
                          onClick={showSolution}
                          className="bg-green-600 text-white px-3 py-1.5 rounded text-sm hover:bg-green-700"
                        >
                          📖 答案
                        </button>
                      )}
                      <button
                        onClick={runCode}
                        disabled={isRunning || isLoading}
                        className="bg-blue-600 text-white px-4 py-1.5 rounded text-sm hover:bg-blue-700 disabled:opacity-50"
                      >
                        {isRunning ? '⏳ 运行中...' : isLoading ? '🔄 加载中...' : '▶️ 运行'}
                      </button>
                    </div>
                  </div>
                  {isLoading && (
                    <div className="text-yellow-400 text-xs">
                      ⏳ 正在加载Python运行环境，请稍候...
                    </div>
                  )}
                </div>

                {/* 标签页切换 */}
                <div className="flex border-b bg-gray-50">
                  <button
                    onClick={() => setActiveTab('code')}
                    className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                      activeTab === 'code'
                        ? 'border-blue-500 text-blue-600 bg-white'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    代码编辑器
                  </button>
                  <button
                    onClick={() => setActiveTab('history')}
                    className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                      activeTab === 'history'
                        ? 'border-blue-500 text-blue-600 bg-white'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    历史记录 ({codeHistory.length})
                  </button>
                </div>

                {/* 内容区 */}
                {activeTab === 'code' ? (
                  <div>
                    {/* 提示区 */}
                    {!isFreeMode && selectedProject?.hints && (
                      <div className="px-4 py-3 bg-blue-50 border-b">
                        <button
                          onClick={() => setShowHints(!showHints)}
                          className="text-sm text-blue-600 hover:text-blue-800"
                        >
                          💡 {showHints ? '隐藏提示' : `显示提示 (${selectedProject.hints.length})`}
                        </button>
                        {showHints && selectedProject.hints && (
                          <div className="mt-2 space-y-1">
                            {selectedProject.hints.slice(0, currentHintIndex + 1).map((hint, idx) => (
                              <div key={idx} className="text-sm text-blue-800 bg-blue-100 px-3 py-1.5 rounded">
                                {hint}
                              </div>
                            ))}
                            {currentHintIndex < selectedProject.hints.length - 1 && (
                              <button
                                onClick={showNextHint}
                                className="text-sm text-blue-600 hover:text-blue-800 mt-1"
                              >
                                下一条提示 →
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {/* 编辑器 */}
                    <div className="h-96">
                      <Editor
                        height="100%"
                        defaultLanguage={selectedProject?.category === 'SQL' ? 'sql' : 'python'}
                        value={code}
                        onChange={(value) => setCode(value || '')}
                        options={{
                          minimap: { enabled: false },
                          fontSize: 14,
                          tabSize: 4,
                          automaticLayout: true,
                          lineNumbers: 'on'
                        }}
                      />
                    </div>

                    {/* 输出区 */}
                    <div className="p-4 border-t">
                      <div className="bg-gray-900 rounded-lg p-4">
                        <div className="text-gray-400 text-xs mb-2">输出结果</div>
                        <pre className="text-gray-100 font-mono text-sm whitespace-pre-wrap max-h-40 overflow-y-auto">
                          {output || '点击"运行"按钮执行代码'}
                        </pre>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4">
                    <div className="max-h-96 overflow-y-auto">
                      {codeHistory.length === 0 ? (
                        <div className="text-center py-8 text-gray-500">
                          <div className="text-4xl mb-2">📝</div>
                          <p>还没有代码历史记录</p>
                          <p className="text-sm">运行代码后会保存到这里</p>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          {codeHistory.map((item) => (
                            <div
                              key={item.id} className="border rounded-lg p-3 hover:bg-gray-50 cursor-pointer" onClick={() => loadHistoryCode(item)}>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">{formatTime(item.timestamp)}</span>
                                <span className="text-xs text-gray-400">
                                  {item.projectId ? projects.find(p => p.id === item.projectId)?.title || '项目' : '自由实验'}
                                </span>
                              </div>
                              <pre className="text-xs text-gray-500 mt-1 truncate">{item.code}</pre>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-md p-12 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">开始你的数据分析之旅</h3>
                <p className="text-gray-600 mb-6">
                  选择一个练习项目或进入自由实验模式
                </p>
                <div className="flex justify-center gap-4">
                  <button
                    onClick={handleFreeMode}
                    className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 font-medium"
                  >
                    🚀 开始自由实验
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Practice;
