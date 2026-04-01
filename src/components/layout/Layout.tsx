import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, BookOpen, Building2, User } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
}

// 科普模式4项底部导航（始终展示，不受登录状态影响）
const NAV_PUBLIC = [
  { path: '/', label: '首页', icon: Home },
  { path: '/knowledge', label: '科普', icon: BookOpen },
  { path: '/about', label: '医院', icon: Building2 },
  { path: '/login', label: '我的', icon: User },
];

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';

  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-secondary">
      <main className="flex-1 pb-[68px]">{children}</main>
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-border z-50 safe-bottom">
        <div className="flex justify-around items-center h-[60px] max-w-lg mx-auto">
          {NAV_PUBLIC.map(({ path, label, icon: Icon }) => {
            const isActive = (() => {
              if (path === '/') return location.pathname === '/';
              if (path === '/login') return location.pathname === '/login';
              return location.pathname.startsWith(path);
            })();
            return (
              <Link
                key={path}
                to={path}
                className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${
                  isActive ? 'text-primary' : 'text-text-tertiary'
                }`}
              >
                <Icon size={22} strokeWidth={isActive ? 2.5 : 1.8} />
                <span className="text-[10px] mt-0.5 font-medium leading-tight">{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
