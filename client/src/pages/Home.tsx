import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getLoginUrl, getGoogleLoginUrl, getGitHubLoginUrl } from "@/const";
import { Zap, BarChart3, Sparkles, Lock, Info } from "lucide-react";
import { useLocation } from "wouter";

export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">YouTube Channel Reporter</h1>
            <p className="text-slate-400">Professional channel analysis & AI-powered insights</p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation("/about")}
              className="gap-2 text-slate-300 hover:text-white"
            >
              <Info className="w-4 h-4" />
              <span className="hidden sm:inline">About</span>
            </Button>
            <Button
              onClick={() => (window.location.href = getLoginUrl())}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Sign In / Sign Up
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-4">
            Analyze YouTube Channels Like a Pro
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Get detailed analytics, AI-powered insights, and content strategies for any YouTube channel
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button
              onClick={() => (window.location.href = getGoogleLoginUrl())}
              size="lg"
              className="bg-white text-gray-900 hover:bg-gray-100 gap-2"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </Button>
          </div>
          <p className="text-sm text-slate-400">Sign in with your Google account to get started</p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <BarChart3 className="w-8 h-8 text-blue-400 mb-2" />
              <CardTitle className="text-white">Channel Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-400 text-sm">
                Get comprehensive statistics including subscribers, views, and video counts
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <Sparkles className="w-8 h-8 text-purple-400 mb-2" />
              <CardTitle className="text-white">AI Ideas</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-400 text-sm">
                Get AI-powered content ideas and strategies tailored to any channel
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <Lock className="w-8 h-8 text-green-400 mb-2" />
              <CardTitle className="text-white">PDF Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-400 text-sm">
                Download professional PDF reports with all channel details and insights
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <Zap className="w-8 h-8 text-yellow-400 mb-2" />
              <CardTitle className="text-white">Unlimited Access</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-400 text-sm">
                Unlimited searches and all features - completely free, forever
              </p>
            </CardContent>
          </Card>
        </div>

        {/* All Features Free Section */}
        <div className="mb-16">
          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 border-0">
            <CardHeader>
              <CardTitle className="text-white text-2xl">Everything is Free</CardTitle>
              <CardDescription className="text-blue-100">No limits, no paywalls, no credit card required</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="grid md:grid-cols-2 gap-4 text-white">
                <li className="flex gap-2"><span>✓</span> Unlimited searches</li>
                <li className="flex gap-2"><span>✓</span> Channel analytics</li>
                <li className="flex gap-2"><span>✓</span> PDF download</li>
                <li className="flex gap-2"><span>✓</span> AI ideas generation</li>
                <li className="flex gap-2"><span>✓</span> Real-time data</li>
                <li className="flex gap-2"><span>✓</span> Search history</li>
              </ul>
              <Button
                onClick={() => (window.location.href = getLoginUrl())}
                size="lg"
                className="w-full bg-white text-blue-600 hover:bg-slate-100 font-semibold"
              >
                Start Analyzing Now - Free
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="text-center py-16 border-t border-slate-700">
          <h3 className="text-3xl font-bold text-white mb-4">Ready to analyze channels?</h3>
          <p className="text-slate-400 mb-8">
            Unlimited searches. Free forever. No credit card required.
          </p>
          <Button
            onClick={() => (window.location.href = getLoginUrl())}
            size="lg"
            className="bg-blue-600 hover:bg-blue-700"
          >
            Sign In / Sign Up Now
          </Button>
        </div>
      </main>
    </div>
  );
}
