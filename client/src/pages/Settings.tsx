import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/_core/hooks/useAuth";
import { Bell, Moon, Globe, Eye } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";
import PageHeader from "@/components/PageHeader";

export default function Settings() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [theme, setTheme] = useState("dark");
  const [notifications, setNotifications] = useState(true);
  const [dataCollection, setDataCollection] = useState(true);

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <PageHeader title="Settings" description="Customize your experience" backTo="/dashboard" />

      <div className="max-w-3xl mx-auto py-8 px-4">

        {/* Display Settings */}
        <Card className="bg-slate-800 border-slate-700 mb-6">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Moon className="w-5 h-5" />
              Display
            </CardTitle>
            <CardDescription>Customize how the app looks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-slate-700">
              <div>
                <p className="text-white font-medium">Theme</p>
                <p className="text-slate-400 text-sm">Choose your preferred color scheme</p>
              </div>
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                className="bg-slate-700 text-white border border-slate-600 rounded px-3 py-2"
              >
                <option value="dark">Dark</option>
                <option value="light">Light</option>
                <option value="auto">Auto</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Privacy Settings */}
        <Card className="bg-slate-800 border-slate-700 mb-6">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Eye className="w-5 h-5" />
              Privacy
            </CardTitle>
            <CardDescription>Control your data and privacy</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-slate-700">
              <div>
                <p className="text-white font-medium">Data Collection</p>
                <p className="text-slate-400 text-sm">Allow us to collect analytics data</p>
              </div>
              <button
                onClick={() => setDataCollection(!dataCollection)}
                className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                  dataCollection ? "bg-blue-600" : "bg-slate-600"
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                    dataCollection ? "translate-x-7" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-medium">Search History</p>
                <p className="text-slate-400 text-sm">Keep track of your searches</p>
              </div>
              <Button variant="outline" size="sm">
                Clear History
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="bg-slate-800 border-slate-700 mb-6">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notifications
            </CardTitle>
            <CardDescription>Manage notification preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-slate-700">
              <div>
                <p className="text-white font-medium">Email Notifications</p>
                <p className="text-slate-400 text-sm">Get updates about new features</p>
              </div>
              <button
                onClick={() => setNotifications(!notifications)}
                className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                  notifications ? "bg-blue-600" : "bg-slate-600"
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                    notifications ? "translate-x-7" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Localization */}
        <Card className="bg-slate-800 border-slate-700 mb-6">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Globe className="w-5 h-5" />
              Localization
            </CardTitle>
            <CardDescription>Set your language and region</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-slate-700">
              <div>
                <p className="text-white font-medium">Language</p>
                <p className="text-slate-400 text-sm">Choose your preferred language</p>
              </div>
              <select className="bg-slate-700 text-white border border-slate-600 rounded px-3 py-2">
                <option>English (US)</option>
                <option>Spanish</option>
                <option>French</option>
                <option>German</option>
                <option>Chinese</option>
                <option>Japanese</option>
              </select>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-medium">Number Format</p>
                <p className="text-slate-400 text-sm">How numbers are displayed</p>
              </div>
              <select className="bg-slate-700 text-white border border-slate-600 rounded px-3 py-2">
                <option>1,000,000</option>
                <option>1.000.000</option>
                <option>1 000 000</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Save Button */}
        <Button className="w-full bg-blue-600 hover:bg-blue-700 gap-2">
          Save Settings
        </Button>
      </div>
    </div>
  );
}
