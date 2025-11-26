import { Button } from "@/components/ui/button";
import { ArrowLeft, Home, Settings, Info, User } from "lucide-react";
import { useLocation } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";

interface PageHeaderProps {
  title: string;
  description?: string;
  backButton?: boolean;
  backTo?: string;
}

export default function PageHeader({
  title,
  description,
  backButton = true,
  backTo = "/dashboard",
}: PageHeaderProps) {
  const [, setLocation] = useLocation();
  const { user } = useAuth();

  return (
    <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4 flex-1">
          {backButton && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation(backTo)}
              className="gap-2 text-slate-400 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
          )}
          <div>
            <h1 className="text-2xl font-bold text-white">{title}</h1>
            {description && (
              <p className="text-slate-400 text-sm">{description}</p>
            )}
          </div>
        </div>

        {user && (
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation("/dashboard")}
              className="gap-2 text-slate-300 hover:text-white"
              title="Dashboard"
            >
              <Home className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation("/profile")}
              className="gap-2 text-slate-300 hover:text-white"
              title="Profile"
            >
              <User className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation("/settings")}
              className="gap-2 text-slate-300 hover:text-white"
              title="Settings"
            >
              <Settings className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation("/about")}
              className="gap-2 text-slate-300 hover:text-white"
              title="About"
            >
              <Info className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
