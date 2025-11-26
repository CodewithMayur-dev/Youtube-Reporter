import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, User, Calendar, Shield, LogOut } from "lucide-react";
import { useLocation } from "wouter";
import PageHeader from "@/components/PageHeader";

export default function Profile() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();

  if (!user) {
    return null;
  }

  const handleLogout = async () => {
    await logout();
    setLocation("/");
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(date));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <PageHeader title="My Profile" description="Manage your account settings" backTo="/dashboard" />
      
      <div className="max-w-2xl mx-auto py-8 px-4">

        {/* Profile Card */}
        <Card className="bg-slate-800 border-slate-700 mb-6">
          <CardHeader>
            <CardTitle className="text-white">Account Information</CardTitle>
            <CardDescription>Your personal details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Name */}
            <div className="flex items-center gap-4 pb-4 border-b border-slate-700">
              <User className="w-5 h-5 text-blue-400" />
              <div>
                <p className="text-slate-400 text-sm">Full Name</p>
                <p className="text-white font-medium">{user.name || "Not provided"}</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-4 pb-4 border-b border-slate-700">
              <Mail className="w-5 h-5 text-blue-400" />
              <div>
                <p className="text-slate-400 text-sm">Email</p>
                <p className="text-white font-medium">{user.email || "Not provided"}</p>
              </div>
            </div>

            {/* Role */}
            <div className="flex items-center gap-4 pb-4 border-b border-slate-700">
              <Shield className="w-5 h-5 text-green-400" />
              <div>
                <p className="text-slate-400 text-sm">Account Type</p>
                <p className="text-white font-medium capitalize">{user.role}</p>
              </div>
            </div>

            {/* Account Created */}
            <div className="flex items-center gap-4 pb-4 border-b border-slate-700">
              <Calendar className="w-5 h-5 text-purple-400" />
              <div>
                <p className="text-slate-400 text-sm">Member Since</p>
                <p className="text-white font-medium">
                  {formatDate(user.createdAt)}
                </p>
              </div>
            </div>

            {/* Last Signed In */}
            <div className="flex items-center gap-4">
              <Calendar className="w-5 h-5 text-yellow-400" />
              <div>
                <p className="text-slate-400 text-sm">Last Signed In</p>
                <p className="text-white font-medium">
                  {formatDate(user.lastSignedIn)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Features Card */}
        <Card className="bg-gradient-to-r from-blue-600 to-purple-600 border-0 mb-6">
          <CardHeader>
            <CardTitle className="text-white">Your Benefits</CardTitle>
            <CardDescription className="text-blue-100">
              Everything is included for free
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="grid md:grid-cols-2 gap-4 text-white">
              <li className="flex gap-2">
                <span>✓</span> Unlimited searches
              </li>
              <li className="flex gap-2">
                <span>✓</span> Channel analytics
              </li>
              <li className="flex gap-2">
                <span>✓</span> PDF downloads
              </li>
              <li className="flex gap-2">
                <span>✓</span> AI ideas generation
              </li>
              <li className="flex gap-2">
                <span>✓</span> Search history
              </li>
              <li className="flex gap-2">
                <span>✓</span> Real-time data
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Logout Button */}
        <Button
          onClick={handleLogout}
          variant="destructive"
          size="lg"
          className="w-full gap-2"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </Button>
      </div>
    </div>
  );
}
