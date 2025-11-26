import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Download, Search, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface ChannelData {
  channelId: string;
  channelName: string;
  channelUrl: string;
  description?: string;
  subscriberCount?: string;
  videoCount?: string;
  viewCount?: string;
  profileImageUrl?: string;
}

export default function ChannelSearch() {
  const [searchQuery, setSearchQuery] = useState("");
  const [channelData, setChannelData] = useState<ChannelData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const searchMutation = trpc.youtube.searchChannel.useMutation({
    onSuccess: (data) => {
      setChannelData(data);
      setError(null);
    },
    onError: (err) => {
      setError(err.message || "Failed to search for channel");
      setChannelData(null);
    },
  });

  const generatePDFMutation = trpc.youtube.generatePDF.useMutation({
    onSuccess: (data: any) => {
      if (data?.success && data?.pdf) {
        // Create a blob from the base64 PDF
        const byteCharacters = atob(data.pdf);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], { type: "application/pdf" });

        // Create a download link
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `${channelData?.channelName || "channel"}_report.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      }
    },
    onError: (err) => {
      setError(err.message || "Failed to generate PDF");
    },
  });

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      setError("Please enter a channel name");
      return;
    }
    searchMutation.mutate({ channelName: searchQuery });
  };

  const handleDownloadPDF = () => {
    if (channelData) {
      generatePDFMutation.mutate({
        channelId: channelData.channelId,
        channelName: channelData.channelName,
        description: channelData.description,
        subscriberCount: channelData.subscriberCount,
        videoCount: channelData.videoCount,
        viewCount: channelData.viewCount,
        profileImageUrl: channelData.profileImageUrl,
        channelUrl: channelData.channelUrl,
      });
    }
  };

  const formatNumber = (num?: string) => {
    if (!num) return "N/A";
    const n = parseInt(num);
    if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
    if (n >= 1000) return (n / 1000).toFixed(1) + "K";
    return num;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">YouTube Channel Reporter</h1>
          <p className="text-slate-600">Search for any YouTube channel and download a detailed report as PDF</p>
        </div>

        {/* Search Form */}
        <Card className="mb-8 shadow-lg">
          <CardHeader>
            <CardTitle>Search Channel</CardTitle>
            <CardDescription>Enter the name of a YouTube channel to get its details</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSearch} className="flex gap-2">
              <Input
                placeholder="e.g., TED, MrBeast, Kurzgesagt..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                disabled={searchMutation.isPending}
                className="flex-1"
              />
              <Button
                type="submit"
                disabled={searchMutation.isPending}
                className="gap-2"
              >
                {searchMutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Searching...
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4" />
                    Search
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Error Alert */}
        {error && (
          <Alert variant="destructive" className="mb-8">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Channel Details */}
        {channelData && (
          <Card className="shadow-lg">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-2xl mb-2">{channelData.channelName}</CardTitle>
                  {channelData.channelUrl && (
                    <a
                      href={channelData.channelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline text-sm"
                    >
                      Visit Channel →
                    </a>
                  )}
                </div>
                {channelData.profileImageUrl && (
                  <img
                    src={channelData.profileImageUrl}
                    alt={channelData.channelName}
                    className="w-24 h-24 rounded-full object-cover ml-4"
                  />
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Description */}
              {channelData.description && (
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">Description</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {channelData.description}
                  </p>
                </div>
              )}

              {/* Statistics */}
              <div>
                <h3 className="font-semibold text-slate-900 mb-4">Channel Statistics</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <p className="text-slate-600 text-sm font-medium">Subscribers</p>
                    <p className="text-2xl font-bold text-blue-600 mt-1">
                      {formatNumber(channelData.subscriberCount)}
                    </p>
                  </div>
                  <div className="bg-green-50 rounded-lg p-4">
                    <p className="text-slate-600 text-sm font-medium">Total Videos</p>
                    <p className="text-2xl font-bold text-green-600 mt-1">
                      {formatNumber(channelData.videoCount)}
                    </p>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-4">
                    <p className="text-slate-600 text-sm font-medium">Total Views</p>
                    <p className="text-2xl font-bold text-purple-600 mt-1">
                      {formatNumber(channelData.viewCount)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Download Button */}
              <div className="pt-4 border-t">
                <Button
                  onClick={handleDownloadPDF}
                  disabled={generatePDFMutation.isPending}
                  size="lg"
                  className="w-full gap-2 bg-blue-600 hover:bg-blue-700"
                >
                  {generatePDFMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Generating PDF...
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      Download as PDF
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Empty State */}
        {!channelData && !error && !searchMutation.isPending && (
          <Card className="text-center py-12">
            <div className="text-slate-400 mb-4">
              <Search className="w-12 h-12 mx-auto opacity-50" />
            </div>
            <p className="text-slate-600">Search for a YouTube channel to get started</p>
          </Card>
        )}
      </div>
    </div>
  );
}
