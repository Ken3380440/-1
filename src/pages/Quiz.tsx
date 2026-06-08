import { useState } from 'react';
import { Link } from 'react-router-dom';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface QuizCategory {
  id: number;
  name: string;
  description: string;
  questions: Question[];
}

const Quiz = () => {
  const [categories] = useState<QuizCategory[]>([
    {
      id: 1,
      name: '数据分析基础',
      description: '测试您对数据分析基本概念的理解',
      questions: [
        {
          id: 1,
          question: '以下哪项不是数据分析的基本步骤？',
          options: ['数据收集', '数据清洗', '数据存储', '数据分析'],
          correctAnswer: 2,
          explanation: '数据存储是数据管理的一部分，而不是数据分析的核心步骤。数据分析的基本步骤包括：定义问题、收集数据、清洗数据、分析数据、可视化结果和报告发现。'
        },
        {
          id: 2,
          question: '以下哪种数据类型属于分类型数据？',
          options: ['身高', '收入', '性别', '年龄'],
          correctAnswer: 2,
          explanation: '性别是分类型数据（名义型），而身高、收入和年龄都是数值型数据。'
        },
        {
          id: 3,
          question: '在统计分析中，中位数的主要优点是什么？',
          options: ['计算简单', '不受极端值影响', '适用于所有数据类型', '可以进行数学运算'],
          correctAnswer: 1,
          explanation: '中位数的主要优点是不受极端值（异常值）的影响，这使其在数据分布不均匀时比均值更能代表数据的中心趋势。'
        },
        {
          id: 4,
          question: '数据清洗过程中，处理缺失值的常用方法不包括？',
          options: ['删除含缺失值的行', '用均值填充', '用中位数填充', '增加新数据'],
          correctAnswer: 3,
          explanation: '增加新数据不是处理缺失值的方法。常用的方法包括删除、用均值/中位数/众数填充、使用机器学习模型预测等。'
        }
      ]
    },
    {
      id: 2,
      name: 'Python数据分析',
      description: '测试您对Pandas和NumPy的掌握程度',
      questions: [
        {
          id: 1,
          question: '在Pandas中，以下哪个方法用于查看DataFrame的前几行？',
          options: ['view()', 'head()', 'show()', 'display()'],
          correctAnswer: 1,
          explanation: 'head()方法用于查看DataFrame的前几行（默认前5行），是数据探索中最常用的方法之一。'
        },
        {
          id: 2,
          question: '以下哪种方法可以用于按列分组并计算聚合统计？',
          options: ['sort()', 'filter()', 'groupby()', 'merge()'],
          correctAnswer: 2,
          explanation: 'groupby()方法用于按指定列分组数据，然后可以对每组应用聚合函数如sum()、mean()等。'
        },
        {
          id: 3,
          question: '在NumPy中，创建全零数组的函数是？',
          options: ['np.zeros()', 'np.zero()', 'np.allzero()', 'np.create_zero()'],
          correctAnswer: 0,
          explanation: 'np.zeros()是NumPy中创建全零数组的标准函数，可以指定数组形状和数据类型。'
        },
        {
          id: 4,
          question: '以下哪个操作可以合并两个DataFrame？',
          options: ['concat()', 'join()', 'merge()', '以上都是'],
          correctAnswer: 3,
          explanation: 'concat()用于按行或列连接，join()用于按索引合并，merge()用于按指定列合并，这三种方法都可以用于合并DataFrame。'
        }
      ]
    },
    {
      id: 3,
      name: 'SQL查询',
      description: '测试您的SQL语法知识',
      questions: [
        {
          id: 1,
          question: '用于从表中选择所有列的SQL语句是？',
          options: ['SELECT *', 'SELECT ALL', 'SELECT columns', 'SELECT * FROM'],
          correctAnswer: 0,
          explanation: 'SELECT * 用于选择表中的所有列，其中星号(*)表示所有列。'
        },
        {
          id: 2,
          question: '以下哪个SQL子句用于过滤行？',
          options: ['ORDER BY', 'WHERE', 'GROUP BY', 'HAVING'],
          correctAnswer: 1,
          explanation: 'WHERE子句用于在查询结果中过滤满足条件的行。GROUP BY用于分组，HAVING用于过滤分组结果，ORDER BY用于排序。'
        },
        {
          id: 3,
          question: '计算表中记录总数的聚合函数是？',
          options: ['SUM()', 'AVG()', 'COUNT()', 'TOTAL()'],
          correctAnswer: 2,
          explanation: 'COUNT()函数用于计算行数，可以使用COUNT(*)计算所有行，或COUNT(column)计算非空值的数量。'
        },
        {
          id: 4,
          question: '连接两个表并返回左表所有行的连接类型是？',
          options: ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL JOIN'],
          correctAnswer: 1,
          explanation: 'LEFT JOIN返回左表的所有行，以及右表中匹配的行。如果右表中没有匹配，则返回NULL值。'
        }
      ]
    },
    {
      id: 4,
      name: '数据可视化',
      description: '测试您对数据可视化工具和技术的理解',
      questions: [
        {
          id: 1,
          question: '用于展示数据分布的常用图表类型是？',
          options: ['折线图', '柱状图', '直方图', '散点图'],
          correctAnswer: 2,
          explanation: '直方图用于展示连续数据的分布情况，它将数据分成若干区间并显示每个区间的频数。'
        },
        {
          id: 2,
          question: '在Matplotlib中，添加图表标题的方法是？',
          options: ['plt.title()', 'plt.header()', 'plt.caption()', 'plt.label()'],
          correctAnswer: 0,
          explanation: 'plt.title()用于添加图表标题，是Matplotlib中设置标题的标准方法。'
        },
        {
          id: 3,
          question: 'Seaborn库主要用于创建哪种类型的图表？',
          options: ['交互式图表', '统计图表', '3D图表', '地理图表'],
          correctAnswer: 1,
          explanation: 'Seaborn是基于Matplotlib的高级可视化库，专门设计用于创建统计图表，提供了更美观的默认样式。'
        },
        {
          id: 4,
          question: '展示变量之间相关性的常用图表是？',
          options: ['饼图', '热力图', '面积图', '雷达图'],
          correctAnswer: 1,
          explanation: '热力图（Heatmap）常用于展示相关矩阵，直观地显示变量之间的相关性强弱。'
        }
      ]
    }
  ]);

  const [selectedCategory, setSelectedCategory] = useState<QuizCategory | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);

  const handleSelectCategory = (category: QuizCategory) => {
    setSelectedCategory(category);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnsweredCount(0);
  };

  const handleSelectAnswer = (answerIndex: number) => {
    if (!showResult) {
      setSelectedAnswer(answerIndex);
    }
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer !== null && selectedCategory) {
      setShowResult(true);
      setAnsweredCount(prev => prev + 1);
      if (selectedAnswer === selectedCategory.questions[currentQuestion].correctAnswer) {
        setScore(prev => prev + 1);
      }
    }
  };

  const handleNextQuestion = () => {
    if (selectedCategory && currentQuestion < selectedCategory.questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  const handleRestart = () => {
    setSelectedCategory(null);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnsweredCount(0);
  };

  const getScorePercentage = () => {
    if (answeredCount === 0) return 0;
    return Math.round((score / answeredCount) * 100);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <Link to="/" className="text-blue-600 hover:underline">← 返回首页</Link>
            <h1 className="text-3xl font-bold mt-2">知识测验</h1>
            <p className="text-gray-600">测试您的数据分析知识</p>
          </div>
        </div>

        {!selectedCategory ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleSelectCategory(category)}
                className="bg-white rounded-xl shadow-md p-6 text-left hover:shadow-lg transition-shadow border border-gray-100"
              >
                <h3 className="text-xl font-bold text-gray-800 mb-2">{category.name}</h3>
                <p className="text-gray-600 mb-4">{category.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{category.questions.length} 道题目</span>
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="max-w-2xl mx-auto">
            {/* Progress */}
            <div className="bg-white rounded-xl shadow-md p-4 mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-700">{selectedCategory.name}</span>
                <span className="text-gray-700">题目 {currentQuestion + 1} / {selectedCategory.questions.length}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuestion + 1) / selectedCategory.questions.length) * 100}%` }}
                ></div>
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-sm text-gray-500">得分: {score}/{answeredCount}</span>
                <span className="text-sm text-gray-500">正确率: {getScorePercentage()}%</span>
              </div>
            </div>

            {/* Question */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
              <h2 className="text-xl font-bold mb-6">
                {currentQuestion + 1}. {selectedCategory.questions[currentQuestion].question}
              </h2>
              
              <div className="space-y-3">
                {selectedCategory.questions[currentQuestion].options.map((option, index) => {
                  let optionClass = 'border-gray-200 hover:border-blue-300 hover:bg-blue-50';
                  if (showResult) {
                    if (index === selectedCategory.questions[currentQuestion].correctAnswer) {
                      optionClass = 'border-green-500 bg-green-50';
                    } else if (index === selectedAnswer && index !== selectedCategory.questions[currentQuestion].correctAnswer) {
                      optionClass = 'border-red-500 bg-red-50';
                    } else {
                      optionClass = 'border-gray-200 opacity-50';
                    }
                  } else if (selectedAnswer === index) {
                    optionClass = 'border-blue-500 bg-blue-50';
                  }
                  
                  return (
                    <button
                      key={index}
                      onClick={() => handleSelectAnswer(index)}
                      disabled={showResult}
                      className={`w-full p-4 rounded-lg border-2 text-left transition-colors ${optionClass}`}
                    >
                      <div className="flex items-center">
                        <span className={`w-8 h-8 rounded-full flex items-center justify-center mr-4 font-medium ${
                          showResult && index === selectedCategory.questions[currentQuestion].correctAnswer
                            ? 'bg-green-500 text-white'
                            : showResult && index === selectedAnswer && index !== selectedCategory.questions[currentQuestion].correctAnswer
                            ? 'bg-red-500 text-white'
                            : 'bg-gray-100 text-gray-600'
                        }`}>
                          {String.fromCharCode(65 + index)}
                        </span>
                        <span className="text-gray-800">{option}</span>
                        {showResult && index === selectedCategory.questions[currentQuestion].correctAnswer && (
                          <svg className="w-5 h-5 text-green-500 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                        {showResult && index === selectedAnswer && index !== selectedCategory.questions[currentQuestion].correctAnswer && (
                          <svg className="w-5 h-5 text-red-500 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Explanation */}
              {showResult && (
                <div className={`mt-6 p-4 rounded-lg ${selectedAnswer === selectedCategory.questions[currentQuestion].correctAnswer ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
                  <div className="font-medium mb-2">
                    {selectedAnswer === selectedCategory.questions[currentQuestion].correctAnswer ? '✓ 回答正确！' : '✗ 回答错误'}
                  </div>
                  <p className="text-gray-700 text-sm">{selectedCategory.questions[currentQuestion].explanation}</p>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex justify-between">
              <button
                onClick={handleRestart}
                className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                返回选题
              </button>
              
              {!showResult ? (
                <button
                  onClick={handleSubmitAnswer}
                  disabled={selectedAnswer === null}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  提交答案
                </button>
              ) : currentQuestion < selectedCategory.questions.length - 1 ? (
                <button
                  onClick={handleNextQuestion}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  下一题 →
                </button>
              ) : (
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-800 mb-2">
                    测验完成！
                  </div>
                  <div className="text-gray-600">
                    得分: {score}/{selectedCategory.questions.length} ({getScorePercentage()}%)
                  </div>
                  <button
                    onClick={handleRestart}
                    className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    重新测试
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Quiz;