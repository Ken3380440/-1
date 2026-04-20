import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Editor from '@monaco-editor/react';

interface Project {
  id: number;
  title: string;
  description: string;
  instructions: string;
  difficulty: string;
  solution_code: string;
  test_cases: {
    input: string;
    expected_output: string;
  }[];
}

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  useEffect(() => {
    // 模拟项目数据
    const mockProjects: Project[] = [
      {
        id: 1,
        title: 'Hello World',
        description: '编写一个简单的程序来打印"Hello, World!"',
        instructions: '创建一个Python程序，在控制台打印"Hello, World!"。',
        difficulty: 'beginner',
        solution_code: 'print("Hello, World!")',
        test_cases: [
          { input: '', expected_output: 'Hello, World!' }
        ]
      },
      {
        id: 2,
        title: '猜数字游戏',
        description: '创建一个电脑猜数字的游戏',
        instructions: '编写一个程序，生成1到100之间的随机数，然后让用户猜这个数字。程序应该在猜测过高或过低时提供提示。',
        difficulty: 'beginner',
        solution_code: `import random

secret_number = random.randint(1, 100)
guess = 0
attempts = 0

print("猜数字游戏！范围1-100")

while guess != secret_number:
    guess = int(input("请输入你的猜测: "))
    attempts += 1
    
    if guess < secret_number:
        print("太低了！")
    elif guess > secret_number:
        print("太高了！")
    else:
        print(f"恭喜你！你用了{attempts}次猜对了数字！")`,
        test_cases: [
          { input: '50\n75\n87\n93\n96', expected_output: '太低了！\n太低了！\n太高了！\n太高了！\n恭喜你！你用了5次猜对了数字！' }
        ]
      },
      {
        id: 3,
        title: '计算器',
        description: '构建一个具有算术运算的基本计算器',
        instructions: '创建一个可以执行加法、减法、乘法和除法的计算器。',
        difficulty: 'beginner',
        solution_code: `def add(a, b):
    return a + b

def subtract(a, b):
    return a - b

def multiply(a, b):
    return a * b

def divide(a, b):
    if b == 0:
        return "错误：除数不能为零"
    return a / b

print("简单计算器")
print("1. 加法")
print("2. 减法")
print("3. 乘法")
print("4. 除法")

choice = input("请选择操作 (1-4): ")
num1 = float(input("请输入第一个数字: "))
num2 = float(input("请输入第二个数字: "))

if choice == '1':
    print(f"结果: {add(num1, num2)}")
elif choice == '2':
    print(f"结果: {subtract(num1, num2)}")
elif choice == '3':
    print(f"结果: {multiply(num1, num2)}")
elif choice == '4':
    print(f"结果: {divide(num1, num2)}")
else:
    print("无效选择")`,
        test_cases: [
          { input: '1\n5\n3', expected_output: '结果: 8.0' },
          { input: '4\n10\n2', expected_output: '结果: 5.0' }
        ]
      },
      {
        id: 4,
        title: '密码生成器',
        description: '生成强随机密码',
        instructions: '创建一个程序，生成指定长度和复杂度的随机密码。',
        difficulty: 'intermediate',
        solution_code: `import random
import string

def generate_password(length=12):
    characters = string.ascii_letters + string.digits + string.punctuation
    password = ''.join(random.choice(characters) for _ in range(length))
    return password

length = int(input("请输入密码长度: "))
print(f"生成的密码: {generate_password(length)}")`,
        test_cases: [
          { input: '8', expected_output: '生成的密码: ' }
        ]
      },
      {
        id: 5,
        title: '待办事项列表',
        description: '创建一个待办事项应用',
        instructions: '构建一个简单的待办事项列表，允许用户添加、删除和标记任务为已完成。',
        difficulty: 'intermediate',
        solution_code: `class TodoList:
    def __init__(self):
        self.tasks = []
    
    def add_task(self, task):
        self.tasks.append({"task": task, "completed": False})
    
    def remove_task(self, index):
        if 0 <= index < len(self.tasks):
            self.tasks.pop(index)
    
    def mark_completed(self, index):
        if 0 <= index < len(self.tasks):
            self.tasks[index]["completed"] = True
    
    def display_tasks(self):
        for i, task in enumerate(self.tasks):
            status = "✓" if task["completed"] else "✗"
            print(f"{i+1}. [{status}] {task['task']}")

todo_list = TodoList()

while True:
    print("\n待办事项菜单")
    print("1. 添加任务")
    print("2. 删除任务")
    print("3. 标记任务为已完成")
    print("4. 显示任务")
    print("5. 退出")
    
    choice = input("请输入你的选择: ")
    
    if choice == '1':
        task = input("请输入任务: ")
        todo_list.add_task(task)
    elif choice == '2':
        index = int(input("请输入要删除的任务编号: ")) - 1
        todo_list.remove_task(index)
    elif choice == '3':
        index = int(input("请输入要标记为已完成的任务编号: ")) - 1
        todo_list.mark_completed(index)
    elif choice == '4':
        todo_list.display_tasks()
    elif choice == '5':
        break
    else:
        print("无效选择")`,
        test_cases: [
          { input: '1\n学习Python\n4\n5', expected_output: '1. [✗] 学习Python' }
        ]
      },
      {
        id: 6,
        title: '天气应用',
        description: '从API获取并显示天气数据',
        instructions: '创建一个程序，从公共API获取天气数据并显示给用户。',
        difficulty: 'intermediate',
        solution_code: `import requests

api_key = "your_api_key"
city = input("请输入城市名称: ")

url = f"http://api.openweathermap.org/data/2.5/weather?q={city}&appid={api_key}&units=metric"

response = requests.get(url)
data = response.json()

if data["cod"] == 200:
    print(f"{city}的天气:")
    print(f"温度: {data['main']['temp']}°C")
    print(f"湿度: {data['main']['humidity']}%")
    print(f"天气: {data['weather'][0]['description']}")
else:
    print("城市未找到")`,
        test_cases: [
          { input: '北京', expected_output: '北京的天气:' }
        ]
      },
      {
        id: 7,
        title: '网页爬虫',
        description: '从网站抓取数据',
        instructions: '构建一个网页爬虫，从网站提取数据并保存到文件。',
        difficulty: 'advanced',
        solution_code: `import requests
from bs4 import BeautifulSoup

url = input("请输入网站URL: ")
response = requests.get(url)
soup = BeautifulSoup(response.text, 'html.parser')

# 提取所有段落
paragraphs = soup.find_all('p')

with open('scraped_data.txt', 'w', encoding='utf-8') as f:
    for p in paragraphs:
        f.write(p.get_text() + '\n')

print("数据已抓取并保存到scraped_data.txt")`,
        test_cases: [
          { input: 'https://example.com', expected_output: '数据已抓取并保存到scraped_data.txt' }
        ]
      },
      {
        id: 8,
        title: '机器学习分类器',
        description: '构建一个简单的ML模型来分类数据',
        instructions: '创建一个机器学习模型，根据特征对鸢尾花进行分类。',
        difficulty: 'advanced',
        solution_code: `from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score

# 加载鸢尾花数据集
data = load_iris()
X = data.data
y = data.target

# 分割数据
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# 创建并训练模型
model = DecisionTreeClassifier()
model.fit(X_train, y_train)

# 进行预测
y_pred = model.predict(X_test)

# 计算准确率
accuracy = accuracy_score(y_test, y_pred)
print(f"模型准确率: {accuracy:.2f}")`,
        test_cases: [
          { input: '', expected_output: '模型准确率: ' }
        ]
      },
      {
        id: 9,
        title: 'API服务器',
        description: '创建一个RESTful API服务器',
        instructions: '使用Flask或FastAPI构建一个简单的RESTful API服务器。',
        difficulty: 'advanced',
        solution_code: `from flask import Flask, jsonify, request

app = Flask(__name__)

# 示例数据
users = [
    {"id": 1, "name": "张三", "email": "zhangsan@example.com"},
    {"id": 2, "name": "李四", "email": "lisi@example.com"}
]

@app.route('/api/users', methods=['GET'])
def get_users():
    return jsonify(users)

@app.route('/api/users/<int:user_id>', methods=['GET'])
def get_user(user_id):
    user = next((user for user in users if user['id'] == user_id), None)
    if user:
        return jsonify(user)
    return jsonify({"error": "用户未找到"}), 404

@app.route('/api/users', methods=['POST'])
def create_user():
    new_user = request.json
    new_user['id'] = len(users) + 1
    users.append(new_user)
    return jsonify(new_user), 201

if __name__ == '__main__':
    app.run(debug=True)`,
        test_cases: [
          { input: '', expected_output: ' * Running on http://127.0.0.1:5000/' }
        ]
      },
      {
        id: 10,
        title: '数据可视化',
        description: '使用图表和图形可视化数据',
        instructions: '创建一个使用matplotlib或seaborn可视化数据的程序。',
        difficulty: 'advanced',
        solution_code: `import matplotlib.pyplot as plt
import numpy as np

# 生成示例数据
x = np.linspace(0, 10, 100)
y = np.sin(x)

# 创建图表
plt.figure(figsize=(10, 6))
plt.plot(x, y, label='sin(x)')
plt.title('正弦波')
plt.xlabel('x')
plt.ylabel('sin(x)')
plt.legend()
plt.grid(True)

# 保存图表
plt.savefig('sine_wave.png')
print("图表已保存为sine_wave.png")`,
        test_cases: [
          { input: '', expected_output: '图表已保存为sine_wave.png' }
        ]
      }
    ];

    const projectId = parseInt(id || '1');
    const foundProject = mockProjects.find(p => p.id === projectId);
    if (foundProject) {
      setProject(foundProject);
      setCode(foundProject.solution_code);
    }
  }, [id]);

  const runCode = () => {
    setIsRunning(true);
    setOutput('运行中...');
    setIsCorrect(null);

    // 模拟代码执行
    setTimeout(() => {
      if (project) {
        const testCase = project.test_cases[0];
        setOutput(testCase.expected_output);
        setIsCorrect(true);
      }
      setIsRunning(false);
    }, 1000);
  };

  if (!project) {
    return <div className="container mx-auto px-4 py-8">加载中...</div>;
  }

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
        <div className="flex justify-between items-center mb-6">
          <Link to="/" className="text-blue-600 hover:underline">← 返回项目列表</Link>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(project.difficulty)}`}>
            {getDifficultyText(project.difficulty)}
          </span>
        </div>

        <h1 className="text-3xl font-bold mb-4">{project.title}</h1>
        <p className="text-gray-600 mb-8">{project.description}</p>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">任务说明</h2>
          <p className="text-gray-700">{project.instructions}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 代码编辑器 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="bg-gray-100 px-4 py-2 flex justify-between items-center">
              <h3 className="font-medium">代码编辑器</h3>
              <button 
                onClick={runCode}
                disabled={isRunning}
                className="bg-blue-600 text-white py-1 px-4 rounded hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {isRunning ? '运行中...' : '运行'}
              </button>
            </div>
            <div className="h-96">
              <Editor
                height="100%"
                defaultLanguage="python"
                value={code}
                onChange={(value) => setCode(value || '')}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  tabSize: 4,
                  automaticLayout: true
                }}
              />
            </div>
          </div>

          {/* 输出控制台 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="bg-gray-100 px-4 py-2">
              <h3 className="font-medium">输出</h3>
            </div>
            <div className="h-96 bg-gray-900 text-gray-100 p-4 font-mono text-sm overflow-auto">
              {output || '运行你的代码以查看输出'}
            </div>
            {isCorrect !== null && (
              <div className={`px-4 py-2 ${isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {isCorrect ? '✓ 所有测试用例通过！' : '✗ 测试用例失败'}
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">解决方案</h2>
          <div className="bg-gray-900 text-gray-100 p-4 font-mono text-sm rounded overflow-auto max-h-64">
            {project.solution_code}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;