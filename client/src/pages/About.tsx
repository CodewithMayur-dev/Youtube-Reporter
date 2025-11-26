import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Github, Globe, Mail } from "lucide-react";
import { useLocation } from "wouter";
import PageHeader from "@/components/PageHeader";

export default function About() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <PageHeader title="About YouTube Channel Reporter" description="Professional channel analysis, completely free" backTo="/" />

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Mission */}
        <Card className="bg-slate-800 border-slate-700 mb-6">
          <CardHeader>
            <CardTitle className="text-white">Our Mission</CardTitle>
          </CardHeader>
          <CardContent className="text-slate-300 space-y-4">
            <p>
              YouTube Channel Reporter is built to make YouTube channel analysis accessible to everyone.
              Whether you're a content creator, researcher, or marketer, our tools help you understand
              and analyze YouTube channels quickly and effectively.
            </p>
            <p>
              We believe powerful analytics should be free, transparent, and easy to use. No subscriptions,
              no hidden fees, no paywalls.
            </p>
          </CardContent>
        </Card>

        {/* Features */}
        <Card className="bg-slate-800 border-slate-700 mb-6">
          <CardHeader>
            <CardTitle className="text-white">What We Offer</CardTitle>
            <CardDescription>All features are completely free</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-white font-semibold mb-2">Channel Search & Analytics</h3>
                <p className="text-slate-400 text-sm">
                  Search for any YouTube channel and get detailed statistics including subscriber count,
                  video count, total views, and more.
                </p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-2">PDF Reports</h3>
                <p className="text-slate-400 text-sm">
                  Download professional PDF reports with all channel details that you can save or share.
                </p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-2">AI-Powered Ideas</h3>
                <p className="text-slate-400 text-sm">
                  Get AI-generated content ideas and strategies tailored to any YouTube channel.
                </p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-2">Search History</h3>
                <p className="text-slate-400 text-sm">
                  Keep track of all your previous searches and revisit channel details anytime.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Technology */}
        <Card className="bg-slate-800 border-slate-700 mb-6">
          <CardHeader>
            <CardTitle className="text-white">Built With Modern Tech</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4 text-slate-300">
              <div>
                <p className="font-semibold text-white mb-2">Frontend</p>
                <ul className="text-sm space-y-1">
                  <li>• React 19</li>
                  <li>• TypeScript</li>
                  <li>• Tailwind CSS</li>
                  <li>• Vite</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-white mb-2">Backend</p>
                <ul className="text-sm space-y-1">
                  <li>• Node.js</li>
                  <li>• tRPC</li>
                  <li>• Express</li>
                  <li>• TypeScript</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact */}
        <Card className="bg-gradient-to-r from-blue-600 to-purple-600 border-0 mb-6">
          <CardHeader>
            <CardTitle className="text-white">Get In Touch</CardTitle>
            <CardDescription className="text-blue-100">
              Have questions or suggestions? We'd love to hear from you
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="secondary" className="gap-2">
                <Mail className="w-4 h-4" />
                Email Us
              </Button>
              <Button variant="secondary" className="gap-2">
                <Github className="w-4 h-4" />
                View on GitHub
              </Button>
              <Button variant="secondary" className="gap-2">
                <Globe className="w-4 h-4" />
                Visit Website
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Version */}
        <div className="text-center text-slate-400 text-sm">
          <p>YouTube Channel Reporter v1.0.0</p>
          <p className="mt-2">© 2025. All rights reserved. Built with ❤️</p>
        </div>
      </div>
    </div>
  );
}
