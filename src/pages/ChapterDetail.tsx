import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Editor from '@monaco-editor/react';

interface Section {
  id: number;
  title: string;
  content: string;
  code?: string;
  exercise?: {
    question: string;
    starterCode: string;
    solution: string;
    testCases: { input: string; expected: string }[];
  };
}

interface Chapter {
  id: number;
  title: string;
  description: string;
  sections: Section[];
}

const ChapterDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [currentSection, setCurrentSection] = useState(0);
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [activeTab, setActiveTab] = useState<'theory' | 'practice'>('theory');

  useEffect(() => {
    const mockChapters: Chapter[] = [
      {
        id: 1,
        title: '数据分析基础',
        description: '学习数据类型、统计概念和数据清洗技术',
        sections: [
          {
            id: 1,
            title: '什么是数据分析',
            content: `数据分析是将原始数据转换为有意义信息的过程。在商务领域，数据分析帮助企业做出数据驱动的决策。

**数据分析的重要性：**
- 帮助理解客户行为
- 优化业务流程
- 预测市场趋势
- 发现业务机会

**数据分析流程：**
1. 定义问题
2. 收集数据
3. 清洗数据
4. 分析数据
5. 可视化结果
6. 报告发现`
          },
          {
            id: 2,
            title: '数据类型',
            content: `在数据分析中，我们处理多种类型的数据：

**数值型数据：**
- 连续型：身高、体重、收入
- 离散型：产品数量、员工人数

**分类型数据：**
- 名义型：性别、产品类别
- 有序型：满意度等级、教育程度

**时间序列数据：**
- 销售记录、股票价格、天气数据`,
            code: `# Python中的数据类型
import pandas as pd

# 创建不同类型的数据
data = {
    '姓名': ['张三', '李四', '王五'],
    '年龄': [25, 30, 35],
    '性别': ['男', '女', '男'],
    '收入': [8000, 12000, 15000],
    '满意度': ['高', '中', '高']
}

df = pd.DataFrame(data)
print(df.dtypes)`
          },
          {
            id: 3,
            title: '统计概念',
            content: `了解基本统计概念对于数据分析至关重要：

**集中趋势：**
- 均值：所有值的平均值
- 中位数：排序后的中间值
- 众数：出现次数最多的值

**离散程度：**
- 标准差：数据的分散程度
- 方差：标准差的平方
- 范围：最大值与最小值之差

**相关性：**
- 衡量两个变量之间的关系
- 相关系数范围：-1到1`,
            code: `# 统计分析示例
import pandas as pd
import numpy as np

# 创建示例数据
data = pd.DataFrame({
    '销售额': [1000, 1200, 900, 1500, 1300],
    '广告支出': [500, 600, 450, 750, 650]
})

# 计算统计指标
print("均值:", np.mean(data['销售额']))
print("中位数:", np.median(data['销售额']))
print("标准差:", np.std(data['销售额']))
print("相关系数:\n", data.corr())`
          },
          {
            id: 4,
            title: '数据清洗',
            content: `数据清洗是数据分析的关键步骤：

**常见数据问题：**
- 缺失值
- 异常值
- 重复数据
- 格式不一致

**数据清洗步骤：**
1. 识别缺失值
2. 处理缺失值（删除或填充）
3. 检测异常值
4. 删除重复数据
5. 统一数据格式`,
            code: `# 数据清洗示例
import pandas as pd

# 创建带有问题的数据
data = pd.DataFrame({
    '姓名': ['张三', '李四', None, '王五', '张三'],
    '年龄': [25, 30, 200, 35, 25],
    '收入': [8000, None, 12000, 15000, 8000]
})

print("原始数据:")
print(data)

# 处理缺失值
data['姓名'] = data['姓名'].fillna('未知')
data['收入'] = data['收入'].fillna(data['收入'].mean())

# 处理异常值（年龄超过150视为异常）
data = data[data['年龄'] < 150]

# 删除重复数据
data = data.drop_duplicates()

print("\n清洗后数据:")
print(data)`,
            exercise: {
              question: '请完成数据清洗代码，处理缺失值和异常值',
              starterCode: `import pandas as pd

# 加载数据
data = pd.DataFrame({
    '客户ID': [1, 2, 3, 4, 5, 6],
    '购买金额': [200, None, 350, 5000, 400, 400],
    '购买次数': [2, 3, None, 1, 2, 2]
})

print("原始数据:")
print(data)

# TODO: 处理购买金额中的异常值（超过1000视为异常）


# TODO: 用均值填充购买次数的缺失值


# TODO: 删除重复数据


print("\n清洗后数据:")
print(data)`,
              solution: `import pandas as pd

# 加载数据
data = pd.DataFrame({
    '客户ID': [1, 2, 3, 4, 5, 6],
    '购买金额': [200, None, 350, 5000, 400, 400],
    '购买次数': [2, 3, None, 1, 2, 2]
})

print("原始数据:")
print(data)

# 处理购买金额中的异常值（超过1000视为异常）
data = data[data['购买金额'] <= 1000]

# 用均值填充购买次数的缺失值
data['购买次数'] = data['购买次数'].fillna(data['购买次数'].mean())

# 删除重复数据
data = data.drop_duplicates()

print("\n清洗后数据:")
print(data)`,
              testCases: [
                { input: '', expected: '清洗后数据:' }
              ]
            }
          },
          {
            id: 5,
            title: '数据探索',
            content: `数据探索是理解数据的过程：

**探索性数据分析（EDA）：**
- 查看数据结构
- 计算基本统计量
- 绘制数据分布图
- 分析变量关系

**常用方法：**
- head() - 查看前几行
- describe() - 统计摘要
- value_counts() - 频次统计
- plot() - 可视化`,
            code: `# 数据探索示例
import pandas as pd
import matplotlib.pyplot as plt

# 加载数据
data = pd.DataFrame({
    '产品': ['A', 'B', 'A', 'C', 'B', 'A', 'C', 'B'],
    '销售额': [100, 150, 120, 80, 130, 110, 90, 140],
    '利润': [20, 30, 25, 15, 28, 22, 18, 26]
})

# 查看数据结构
print("数据前5行:")
print(data.head())

print("\n统计摘要:")
print(data.describe())

print("\n产品销售频次:")
print(data['产品'].value_counts())

# 可视化销售额分布
data['销售额'].hist(bins=5)
plt.title('销售额分布')
plt.show()`
          }
        ]
      },
      {
        id: 2,
        title: 'Python数据分析',
        description: '掌握Pandas、NumPy和数据操作技巧',
        sections: [
          {
            id: 1,
            title: 'NumPy基础',
            content: `NumPy是Python中用于数值计算的核心库：

**NumPy数组：**
- 同类型元素的多维数组
- 比Python列表更高效
- 支持向量化操作

**常用操作：**
- 创建数组：np.array(), np.zeros(), np.ones()
- 数组运算：+、-、*、/
- 统计函数：np.mean(), np.sum(), np.max()`,
            code: `import numpy as np

# 创建数组
arr = np.array([1, 2, 3, 4, 5])
print("一维数组:", arr)

# 创建二维数组
matrix = np.array([[1, 2], [3, 4], [5, 6]])
print("二维数组:\n", matrix)

# 数组运算
print("数组加2:", arr + 2)
print("数组平方:", arr ** 2)

# 统计函数
print("均值:", np.mean(arr))
print("求和:", np.sum(arr))
print("最大值:", np.max(arr))`
          },
          {
            id: 2,
            title: 'Pandas数据结构',
            content: `Pandas提供两种主要数据结构：

**Series：**
- 一维标签数组
- 类似于带标签的列表

**DataFrame：**
- 二维表格数据结构
- 由行和列组成
- 每列可以是不同的数据类型`,
            code: `import pandas as pd

# 创建Series
s = pd.Series([10, 20, 30, 40], index=['a', 'b', 'c', 'd'])
print("Series:")
print(s)

# 创建DataFrame
df = pd.DataFrame({
    '姓名': ['张三', '李四', '王五'],
    '年龄': [25, 30, 35],
    '城市': ['北京', '上海', '广州']
})
print("\nDataFrame:")
print(df)

# 访问列
print("\n姓名列:")
print(df['姓名'])

# 访问行
print("\n第一行:")
print(df.loc[0])`
          },
          {
            id: 3,
            title: '数据选择与过滤',
            content: `Pandas提供多种方式选择和过滤数据：

**列选择：**
- df['列名'] - 选择单列
- df[['列1', '列2']] - 选择多列

**行选择：**
- df.loc[index] - 按标签选择
- df.iloc[index] - 按位置选择

**条件过滤：**
- df[df['列名'] > 值]
- 使用&（与）、|（或）、~（非）`,
            code: `import pandas as pd

data = pd.DataFrame({
    '产品': ['A', 'B', 'C', 'A', 'B', 'C'],
    '销售额': [100, 150, 200, 120, 180, 220],
    '利润': [20, 30, 40, 25, 35, 45],
    '地区': ['华北', '华东', '华南', '华北', '华东', '华南']
})

# 选择单列
print("销售额列:")
print(data['销售额'])

# 选择多列
print("\n产品和利润:")
print(data[['产品', '利润']])

# 条件过滤
print("\n利润大于30的记录:")
print(data[data['利润'] > 30])

# 多条件过滤
print("\n华东地区且销售额大于150:")
print(data[(data['地区'] == '华东') & (data['销售额'] > 150)])`
          },
          {
            id: 4,
            title: '数据聚合与分组',
            content: `分组和聚合是数据分析的核心操作：

**groupby操作：**
- 按一列或多列分组
- 对每组应用聚合函数

**常用聚合函数：**
- sum() - 求和
- mean() - 均值
- count() - 计数
- max()/min() - 最大/最小值

**透视表：**
- 交叉表分析
- 多维数据汇总`,
            code: `import pandas as pd

data = pd.DataFrame({
    '产品': ['A', 'B', 'C', 'A', 'B', 'C'],
    '销售额': [100, 150, 200, 120, 180, 220],
    '利润': [20, 30, 40, 25, 35, 45],
    '地区': ['华北', '华东', '华南', '华北', '华东', '华南']
})

# 按产品分组求和
print("按产品分组销售总额:")
print(data.groupby('产品')['销售额'].sum())

# 按地区分组计算均值
print("\n按地区分组统计:")
print(data.groupby('地区').agg({
    '销售额': ['sum', 'mean'],
    '利润': 'sum'
}))

# 创建透视表
print("\n产品-地区销售矩阵:")
print(pd.pivot_table(data, values='销售额', index='产品', columns='地区', aggfunc='sum'))`,
            exercise: {
              question: '请完成分组统计代码，计算各地区各产品的平均利润',
              starterCode: `import pandas as pd

data = pd.DataFrame({
    '产品': ['A', 'B', 'C', 'A', 'B', 'C', 'A', 'B'],
    '销售额': [100, 150, 200, 120, 180, 220, 140, 160],
    '利润': [20, 30, 40, 25, 35, 45, 28, 32],
    '地区': ['华北', '华东', '华南', '华北', '华东', '华南', '华东', '华北']
})

print("原始数据:")
print(data)

# TODO: 计算每个地区每种产品的平均利润


# TODO: 找出利润最高的产品


print("\n各地区各产品平均利润:")
# 打印结果`,
              solution: `import pandas as pd

data = pd.DataFrame({
    '产品': ['A', 'B', 'C', 'A', 'B', 'C', 'A', 'B'],
    '销售额': [100, 150, 200, 120, 180, 220, 140, 160],
    '利润': [20, 30, 40, 25, 35, 45, 28, 32],
    '地区': ['华北', '华东', '华南', '华北', '华东', '华南', '华东', '华北']
})

print("原始数据:")
print(data)

# 计算每个地区每种产品的平均利润
result = data.groupby(['地区', '产品'])['利润'].mean()

# 找出利润最高的产品
max_profit_product = data.groupby('产品')['利润'].mean().idxmax()

print("\n各地区各产品平均利润:")
print(result)
print(f"\n利润最高的产品: {max_profit_product}")`,
              testCases: [
                { input: '', expected: '各地区各产品平均利润:' }
              ]
            }
          },
          {
            id: 5,
            title: '数据合并',
            content: `数据合并是整合多个数据源的重要操作：

**合并类型：**
- inner join - 交集
- outer join - 并集
- left join - 左表全部，右表匹配部分
- right join - 右表全部，左表匹配部分

**concat操作：**
- 按行或列连接数据`,
            code: `import pandas as pd

# 创建两个DataFrame
df1 = pd.DataFrame({
    'ID': [1, 2, 3, 4],
    '姓名': ['张三', '李四', '王五', '赵六'],
    '部门': ['销售', '技术', '销售', '技术']
})

df2 = pd.DataFrame({
    'ID': [1, 2, 3, 5],
    '工资': [8000, 12000, 9000, 15000],
    '入职日期': ['2020-01-01', '2019-06-01', '2021-03-01', '2018-11-01']
})

# Inner join
print("Inner Join:")
print(pd.merge(df1, df2, on='ID'))

# Left join
print("\nLeft Join:")
print(pd.merge(df1, df2, on='ID', how='left'))

# 按行连接
df3 = pd.DataFrame({
    'ID': [6, 7],
    '姓名': ['钱七', '孙八'],
    '部门': ['市场', '财务']
})
print("\n按行连接:")
print(pd.concat([df1, df3]))`
          }
        ]
      },
      {
        id: 3,
        title: 'SQL查询',
        description: '学习SQL语法、聚合函数和数据库操作',
        sections: [
          {
            id: 1,
            title: 'SQL基础语法',
            content: `SQL（Structured Query Language）是用于管理关系型数据库的标准语言。

**基本SELECT语句：**
\`\`\`sql
SELECT 列名1, 列名2 FROM 表名;
\`\`\`

**WHERE子句：**
\`\`\`sql
SELECT * FROM 表名 WHERE 条件;
\`\`\`

**ORDER BY：**
\`\`\`sql
SELECT * FROM 表名 ORDER BY 列名 DESC;
\`\`\``,
            code: `-- 选择所有列
SELECT * FROM customers;

-- 选择特定列
SELECT customer_id, name, email FROM customers;

-- 使用WHERE条件
SELECT * FROM customers WHERE country = '中国';

-- 排序
SELECT * FROM orders ORDER BY order_date DESC;

-- 限制结果数量
SELECT * FROM products LIMIT 10;`
          },
          {
            id: 2,
            title: '聚合函数',
            content: `SQL提供多种聚合函数用于数据汇总：

**常用聚合函数：**
- COUNT() - 计数
- SUM() - 求和
- AVG() - 平均值
- MAX()/MIN() - 最大/最小值

**GROUP BY：**
按一列或多列分组后应用聚合函数

**HAVING：**
对分组结果进行过滤`,
            code: `-- 计算总订单数
SELECT COUNT(*) FROM orders;

-- 计算总销售额
SELECT SUM(amount) FROM orders;

-- 计算平均订单金额
SELECT AVG(amount) FROM orders;

-- 按客户分组统计订单数
SELECT customer_id, COUNT(*) as order_count 
FROM orders 
GROUP BY customer_id;

-- 找出订单数超过5的客户
SELECT customer_id, COUNT(*) as order_count 
FROM orders 
GROUP BY customer_id 
HAVING COUNT(*) > 5;`
          },
          {
            id: 3,
            title: '多表连接',
            content: `连接操作用于合并多个表的数据：

**INNER JOIN：**
只返回两个表中匹配的行

**LEFT JOIN：**
返回左表所有行，右表匹配的行

**RIGHT JOIN：**
返回右表所有行，左表匹配的行

**FULL JOIN：**
返回两个表的所有行`,
            code: `-- Inner join
SELECT orders.order_id, customers.name, orders.amount
FROM orders
INNER JOIN customers ON orders.customer_id = customers.customer_id;

-- Left join
SELECT customers.name, COUNT(orders.order_id) as order_count
FROM customers
LEFT JOIN orders ON customers.customer_id = orders.customer_id
GROUP BY customers.name;

-- 多表连接
SELECT orders.order_id, customers.name, products.product_name, order_items.quantity
FROM orders
JOIN customers ON orders.customer_id = customers.customer_id
JOIN order_items ON orders.order_id = order_items.order_id
JOIN products ON order_items.product_id = products.product_id;`
          }
        ]
      },
      {
        id: 4,
        title: '数据可视化',
        description: '使用Matplotlib、Seaborn创建专业图表',
        sections: [
          {
            id: 1,
            title: 'Matplotlib基础',
            content: `Matplotlib是Python最常用的数据可视化库。

**基本图表类型：**
- 折线图 - plot()
- 柱状图 - bar()
- 直方图 - hist()
- 散点图 - scatter()

**图表组件：**
- 标题 - title()
- 坐标轴标签 - xlabel(), ylabel()
- 图例 - legend()`,
            code: `import matplotlib.pyplot as plt
import numpy as np

# 创建数据
x = np.linspace(0, 10, 100)
y = np.sin(x)

# 创建折线图
plt.figure(figsize=(10, 6))
plt.plot(x, y, label='sin(x)', color='blue', linewidth=2)
plt.title('正弦函数')
plt.xlabel('x')
plt.ylabel('sin(x)')
plt.legend()
plt.grid(True)
plt.show()`
          },
          {
            id: 2,
            title: 'Seaborn进阶',
            content: `Seaborn是基于Matplotlib的高级可视化库：

**特点：**
- 更美观的默认样式
- 专门为统计图表设计
- 更好的颜色方案

**常用图表：**
- 箱线图 - boxplot()
- 热力图 - heatmap()
- 分布图 - distplot()
- 关系图 - relplot()`,
            code: `import seaborn as sns
import pandas as pd

# 加载示例数据
tips = sns.load_dataset('tips')

# 箱线图
plt.figure(figsize=(10, 6))
sns.boxplot(x='day', y='total_bill', data=tips)
plt.title('每日消费分布')
plt.show()

# 热力图（相关矩阵）
corr = tips.corr()
plt.figure(figsize=(8, 6))
sns.heatmap(corr, annot=True, cmap='coolwarm')
plt.title('变量相关性')
plt.show()`
          }
        ]
      },
      {
        id: 5,
        title: '商务智能',
        description: '报表制作、仪表盘设计和数据故事讲述',
        sections: [
          {
            id: 1,
            title: '报表设计原则',
            content: `设计有效的商务报表：

**清晰性：**
- 简洁明了
- 使用适当的图表类型
- 避免信息过载

**准确性：**
- 数据准确无误
- 标注清晰
- 来源可靠

**可视化最佳实践：**
- 选择合适的图表类型
- 使用一致的配色方案
- 添加必要的上下文`
          },
          {
            id: 2,
            title: '仪表盘设计',
            content: `仪表盘是实时数据展示的关键工具：

**仪表盘组成：**
- 关键指标（KPI）
- 趋势图表
- 数据表格
- 过滤器

**设计原则：**
- 层次分明
- 重点突出
- 交互友好`,
            code: `# 简单仪表盘示例
import dash
from dash import dcc, html
import plotly.express as px
import pandas as pd

app = dash.Dash(__name__)

# 示例数据
data = pd.DataFrame({
    '月份': ['1月', '2月', '3月', '4月', '5月', '6月'],
    '销售额': [12000, 15000, 13500, 18000, 16500, 20000],
    '订单数': [120, 150, 135, 180, 165, 200]
})

app.layout = html.Div([
    html.H1('销售仪表盘'),
    dcc.Graph(
        figure=px.line(data, x='月份', y='销售额', title='销售趋势')
    ),
    dcc.Graph(
        figure=px.bar(data, x='月份', y='订单数', title='订单数量')
    )
])

if __name__ == '__main__':
    app.run_server(debug=True)`
          }
        ]
      },
      {
        id: 6,
        title: '机器学习入门',
        description: '回归分析、分类算法和模型评估',
        sections: [
          {
            id: 1,
            title: '回归分析',
            content: `回归分析用于预测连续数值：

**线性回归：**
\`\`\`
y = a + bx
\`\`\`

**多元线性回归：**
\`\`\`
y = a + b1*x1 + b2*x2 + ... + bn*xn
\`\`\`

**评估指标：**
- 均方误差（MSE）
- 决定系数（R²）`,
            code: `from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error, r2_score
import numpy as np

# 创建数据
X = np.array([[1], [2], [3], [4], [5]])
y = np.array([2, 3.5, 5, 6.5, 8])

# 创建并训练模型
model = LinearRegression()
model.fit(X, y)

# 预测
y_pred = model.predict(X)

# 评估
print("系数:", model.coef_)
print("截距:", model.intercept_)
print("MSE:", mean_squared_error(y, y_pred))
print("R²:", r2_score(y, y_pred))`
          },
          {
            id: 2,
            title: '分类算法',
            content: `分类用于预测类别标签：

**常见算法：**
- 逻辑回归
- 决策树
- 随机森林
- SVM

**评估指标：**
- 准确率
- 精确率
- 召回率
- F1分数`,
            code: `from sklearn.tree import DecisionTreeClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score
from sklearn.datasets import load_iris

# 加载数据
data = load_iris()
X, y = data.data, data.target

# 划分数据集
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

# 创建并训练模型
model = DecisionTreeClassifier()
model.fit(X_train, y_train)

# 预测
y_pred = model.predict(X_test)

# 评估
print("准确率:", accuracy_score(y_test, y_pred))`
          }
        ]
      },
      {
        id: 7,
        title: '实战项目',
        description: '销售数据分析、客户行为分析等真实案例',
        sections: [
          {
            id: 1,
            title: '销售数据分析',
            content: `分析销售数据，发现业务洞察：

**分析目标：**
- 销售趋势分析
- 产品销售排行
- 地区销售对比
- 客户购买行为`,
            code: `import pandas as pd
import matplotlib.pyplot as plt

# 加载销售数据
sales_data = pd.DataFrame({
    '日期': pd.date_range(start='2024-01-01', periods=12, freq='M'),
    '销售额': [12000, 15000, 13500, 18000, 16500, 20000, 19000, 22000, 21000, 25000, 24000, 28000],
    '订单数': [120, 150, 135, 180, 165, 200, 190, 220, 210, 250, 240, 280]
})

# 销售趋势分析
plt.figure(figsize=(12, 6))
plt.plot(sales_data['日期'], sales_data['销售额'], marker='o', label='销售额')
plt.plot(sales_data['日期'], sales_data['订单数']*100, marker='s', label='订单数(×100)')
plt.title('月度销售趋势')
plt.xlabel('日期')
plt.ylabel('金额')
plt.legend()
plt.xticks(rotation=45)
plt.show()`
          },
          {
            id: 2,
            title: '客户细分分析',
            content: `通过RFM模型进行客户细分：

**RFM指标：**
- Recency（最近购买时间）
- Frequency（购买频率）
- Monetary（购买金额）

**客户分层：**
- 重要价值客户
- 重要发展客户
- 重要保持客户
- 重要挽留客户`,
            code: `import pandas as pd

# 模拟客户数据
customer_data = pd.DataFrame({
    '客户ID': [1, 2, 3, 4, 5, 6, 7, 8],
    '最近购买天数': [5, 30, 10, 60, 15, 90, 2, 45],
    '购买次数': [10, 3, 8, 2, 6, 1, 15, 4],
    '总消费额': [5000, 1500, 4000, 800, 3000, 300, 8000, 2000]
})

# RFM评分
customer_data['R_score'] = pd.qcut(customer_data['最近购买天数'], 4, labels=[4, 3, 2, 1])
customer_data['F_score'] = pd.qcut(customer_data['购买次数'], 4, labels=[1, 2, 3, 4])
customer_data['M_score'] = pd.qcut(customer_data['总消费额'], 4, labels=[1, 2, 3, 4])

# 计算RFM总分
customer_data['RFM_total'] = customer_data['R_score'].astype(int) + \
                           customer_data['F_score'].astype(int) + \
                           customer_data['M_score'].astype(int)

print(customer_data[['客户ID', 'R_score', 'F_score', 'M_score', 'RFM_total']])`
          }
        ]
      }
    ];

    const chapterId = parseInt(id || '1');
    const foundChapter = mockChapters.find(c => c.id === chapterId);
    if (foundChapter) {
      setChapter(foundChapter);
      if (foundChapter.sections[0]?.exercise) {
        setCode(foundChapter.sections[0].exercise.starterCode);
      }
    }
  }, [id]);

  const runCode = () => {
    setIsRunning(true);
    setOutput('运行中...');
    setIsCorrect(null);

    setTimeout(() => {
      if (chapter && chapter.sections[currentSection]?.exercise) {
        const testCase = chapter.sections[currentSection].exercise.testCases[0];
        setOutput(testCase.expected);
        setIsCorrect(true);
      }
      setIsRunning(false);
    }, 1000);
  };

  const resetCode = () => {
    if (chapter && chapter.sections[currentSection]?.exercise) {
      setCode(chapter.sections[currentSection].exercise.starterCode);
      setOutput('');
      setIsCorrect(null);
    }
  };

  if (!chapter) {
    return <div className="container mx-auto px-4 py-8">加载中...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <Link to="/" className="text-blue-600 hover:underline">← 返回首页</Link>
            <h1 className="text-3xl font-bold mt-2">{chapter.title}</h1>
            <p className="text-gray-600">{chapter.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-4">
              <h3 className="font-bold mb-4">章节内容</h3>
              <nav className="space-y-2">
                {chapter.sections.map((section, index) => (
                  <button
                    key={section.id}
                    onClick={() => {
                      setCurrentSection(index);
                      if (section.exercise) {
                        setCode(section.exercise.starterCode);
                      }
                      setOutput('');
                      setIsCorrect(null);
                    }}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      currentSection === index
                        ? 'bg-blue-100 text-blue-700 font-medium'
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    {index + 1}. {section.title}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              {/* Tabs */}
              <div className="flex border-b">
                <button
                  onClick={() => setActiveTab('theory')}
                  className={`px-6 py-3 font-medium transition-colors ${
                    activeTab === 'theory'
                      ? 'border-b-2 border-blue-600 text-blue-600 bg-blue-50'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  理论学习
                </button>
                {chapter.sections[currentSection]?.exercise && (
                  <button
                    onClick={() => setActiveTab('practice')}
                    className={`px-6 py-3 font-medium transition-colors ${
                      activeTab === 'practice'
                        ? 'border-b-2 border-blue-600 text-blue-600 bg-blue-50'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    实战练习
                  </button>
                )}
              </div>

              <div className="p-6">
                {activeTab === 'theory' ? (
                  <div>
                    <h2 className="text-xl font-bold mb-4">
                      {currentSection + 1}. {chapter.sections[currentSection].title}
                    </h2>
                    <div className="prose max-w-none">
                      {chapter.sections[currentSection].content.split('\n').map((paragraph, idx) => (
                        paragraph.startsWith('**') ? (
                          <h3 key={idx} className="font-bold text-lg mt-4 mb-2">{paragraph.replace(/\*\*/g, '')}</h3>
                        ) : paragraph.startsWith('- ') ? (
                          <li key={idx} className="ml-4 text-gray-700">{paragraph.substring(2)}</li>
                        ) : paragraph.startsWith('1. ') || paragraph.startsWith('2. ') || paragraph.startsWith('3. ') || paragraph.startsWith('4. ') || paragraph.startsWith('5. ') || paragraph.startsWith('6. ') ? (
                          <li key={idx} className="ml-4 text-gray-700">{paragraph}</li>
                        ) : paragraph.startsWith('```') ? (
                          <pre key={idx} className="bg-gray-900 text-gray-100 p-4 rounded font-mono text-sm overflow-x-auto">
                            <code>{chapter.sections[currentSection].code}</code>
                          </pre>
                        ) : (
                          <p key={idx} className="text-gray-700 mb-4">{paragraph}</p>
                        )
                      ))}
                    </div>
                    {chapter.sections[currentSection].code && (
                      <div className="mt-6">
                        <h3 className="font-bold mb-2">代码示例</h3>
                        <pre className="bg-gray-900 text-gray-100 p-4 rounded font-mono text-sm overflow-x-auto">
                          <code>{chapter.sections[currentSection].code}</code>
                        </pre>
                      </div>
                    )}
                  </div>
                ) : (
                  <div>
                    <h2 className="text-xl font-bold mb-4">实战练习</h2>
                    <p className="text-gray-700 mb-6">
                      {chapter.sections[currentSection].exercise?.question}
                    </p>
                    
                    {/* Code Editor */}
                    <div className="bg-gray-100 rounded-lg overflow-hidden mb-4">
                      <div className="bg-gray-800 px-4 py-2 flex justify-between items-center">
                        <span className="text-gray-300 text-sm">代码编辑器</span>
                        <div className="flex space-x-2">
                          <button
                            onClick={resetCode}
                            className="bg-gray-700 text-gray-300 px-3 py-1 rounded text-sm hover:bg-gray-600"
                          >
                            重置
                          </button>
                          <button
                            onClick={runCode}
                            disabled={isRunning}
                            className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 disabled:opacity-50"
                          >
                            {isRunning ? '运行中...' : '运行'}
                          </button>
                        </div>
                      </div>
                      <div className="h-64">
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

                    {/* Output */}
                    <div className="bg-gray-900 rounded-lg p-4">
                      <div className="text-gray-400 text-sm mb-2">输出结果</div>
                      <pre className="text-gray-100 font-mono text-sm whitespace-pre-wrap">
                        {output || '运行代码查看输出'}
                      </pre>
                      {isCorrect !== null && (
                        <div className={`mt-4 p-3 rounded ${isCorrect ? 'bg-green-900/30 text-green-400' : 'bg-red-900/30 text-red-400'}`}>
                          {isCorrect ? '✓ 代码执行成功！' : '✗ 代码执行失败'}
                        </div>
                      )}
                    </div>

                    {/* Solution */}
                    <div className="mt-6">
                      <button
                        onClick={() => {
                          if (chapter.sections[currentSection].exercise) {
                            setCode(chapter.sections[currentSection].exercise.solution);
                          }
                        }}
                        className="bg-gray-100 text-gray-700 px-4 py-2 rounded hover:bg-gray-200"
                      >
                        查看参考答案
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChapterDetail;