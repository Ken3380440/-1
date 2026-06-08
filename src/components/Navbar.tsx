import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-blue-700 to-blue-900 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="text-2xl font-bold">商务数据分析</div>
        </div>
        <div className="flex items-center space-x-6">
          <Link to="/" className="hover:text-blue-200 transition-colors">首页</Link>
          <Link to="/chapter/1" className="hover:text-blue-200 transition-colors">学习章节</Link>
          <Link to="/practice" className="hover:text-blue-200 transition-colors">实战练习</Link>
          <Link to="/quiz" className="hover:text-blue-200 transition-colors">知识测验</Link>
          <Link to="/login" className="hover:text-blue-200 transition-colors">登录</Link>
          <Link to="/register" className="hover:text-blue-200 transition-colors">注册</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;