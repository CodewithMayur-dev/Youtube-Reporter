import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Calendar, Users, Eye, Video } from "lucide-react";

export default function SearchHistory() {
  const historyQuery = trpc.youtube.getHistory.useQuery();

  if (historyQuery.isLoading) {
    return (
      <Card className="bg-slate-800 border-slate-700">
        <CardContent className="pt-6 flex items-center justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-slate-400" />
        </CardContent>
      </Card>
    );
  }

  const searches = historyQuery.data || [];

  if (searches.length === 0) {
    return (
      <Card className="bg-slate-800 border-slate-700">
        <CardContent className="pt-6 text-center">
          <p className="text-slate-400">No search history yet. Start searching for channels!</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {searches.map((search, index) => (
        <Card key={`${search.channelId}-${index}`} className="bg-slate-800 border-slate-700 hover:border-slate-600 transition">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              {search.profileImageUrl && (
                <img
                  src={search.profileImageUrl}
                  alt={search.channelName}
                  className="w-16 h-16 rounded-full object-cover"
                />
              )}
              <div className="flex-1">
                <h3 className="text-white font-semibold text-lg">{search.channelName}</h3>
                <p className="text-slate-400 text-sm mt-1">{search.description}</p>
                <div className="grid grid-cols-3 gap-4 mt-4">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-blue-400" />
                    <span className="text-slate-300 text-sm">
                      {parseInt(search.subscriberCount || "0").toLocaleString()} subscribers
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Video className="w-4 h-4 text-green-400" />
                    <span className="text-slate-300 text-sm">
                      {search.videoCount} videos
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4 text-purple-400" />
                    <span className="text-slate-300 text-sm">
                      {parseInt(search.viewCount || "0").toLocaleString()} views
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-4 text-slate-400 text-xs">
                  <Calendar className="w-3 h-3" />
                  {new Date(search.createdAt).toLocaleDateString()}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
