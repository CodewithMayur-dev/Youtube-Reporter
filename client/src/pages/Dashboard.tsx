import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2, History, Lightbulb, LogOut, User, Settings, Info } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import ChannelSearch from "./ChannelSearch";
import ChannelIdeasGenerator from "./ChannelIdeasGenerator";
import SearchHistory from "./SearchHistory";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("search");

  if (!user) {
    return null;
  }

  const handleLogout = async () => {
    await logout();
    setLocation("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-white">YouTube Channel Reporter</h1>
            <p className="text-slate-400 text-sm">Professional channel analysis & insights - Completely Free</p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation("/profile")}
              className="gap-2 text-slate-300 hover:text-white"
              title="Profile"
            >
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">{user.name}</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation("/settings")}
              className="gap-2 text-slate-300 hover:text-white"
              title="Settings"
            >
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Settings</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation("/about")}
              className="gap-2 text-slate-300 hover:text-white"
              title="About"
            >
              <Info className="w-4 h-4" />
              <span className="hidden sm:inline">About</span>
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={handleLogout}
              className="gap-2"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-slate-800">
            <TabsTrigger value="search" className="gap-2">
              <span>🔍</span> <span className="hidden sm:inline">Search Channels</span>
            </TabsTrigger>
            <TabsTrigger value="ideas" className="gap-2">
              <Lightbulb className="w-4 h-4" /> <span className="hidden sm:inline">AI Ideas</span>
            </TabsTrigger>
            <TabsTrigger value="history" className="gap-2">
              <History className="w-4 h-4" /> <span className="hidden sm:inline">History</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="search" className="mt-6">
            <ChannelSearch />
          </TabsContent>

          <TabsContent value="ideas" className="mt-6">
            <ChannelIdeasGenerator />
          </TabsContent>

          <TabsContent value="history" className="mt-6">
            <SearchHistory />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
