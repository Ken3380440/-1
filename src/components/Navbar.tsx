import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="text-2xl font-bold">Python练习平台</div>
        </div>
        <div className="flex items-center space-x-6">
          <Link to="/" className="hover:text-blue-200 transition-colors">首页</Link>
          <Link to="/progress" className="hover:text-blue-200 transition-colors">学习进度</Link>
          <Link to="/login" className="hover:text-blue-200 transition-colors">登录</Link>
          <Link to="/register" className="hover:text-blue-200 transition-colors">注册</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;