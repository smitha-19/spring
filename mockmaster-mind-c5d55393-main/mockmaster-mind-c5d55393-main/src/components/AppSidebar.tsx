import { NavLink, useLocation } from "react-router-dom";
import { LayoutDashboard, Mic, FileText, User, LogOut } from "lucide-react";

interface AppSidebarProps {
  userName: string;
  onLogout: () => void;
}

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/interview", label: "Start Interview", icon: Mic },
  { to: "/history", label: "History", icon: FileText },
  { to: "/profile", label: "Profile", icon: User },
];

export function AppSidebar({ userName, onLogout }: AppSidebarProps) {
  const location = useLocation();

  return (
    <aside className="hidden md:flex w-64 flex-col bg-card border-r border-border h-screen sticky top-0">
      <div className="p-6 border-b border-border">
        <h1 className="text-lg font-bold text-foreground">MockPrep AI</h1>
        <p className="text-xs text-muted-foreground mt-0.5">Interview Simulator</p>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={() => {
              const active = location.pathname === item.to;
              return `flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              }`;
            }}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 mb-3 px-3">
          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
            {userName.charAt(0).toUpperCase()}
          </div>
          <span className="text-sm font-medium text-foreground truncate">{userName}</span>
        </div>
        <button onClick={onLogout} className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-muted-foreground hover:bg-destructive/10 hover:text-destructive w-full transition-colors">
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
