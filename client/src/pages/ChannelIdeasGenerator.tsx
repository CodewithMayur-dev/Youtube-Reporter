import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Sparkles, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Streamdown } from "streamdown";

export default function ChannelIdeasGenerator() {
  const [channelName, setChannelName] = useState("");
  const [description, setDescription] = useState("");
  const [niche, setNiche] = useState("");
  const [ideas, setIdeas] = useState<string | null>(null);

  const generateMutation = trpc.youtube.generateChannelIdeas.useMutation({
    onSuccess: (data: any) => {
      setIdeas(data?.ideas || "");
    },
  });

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!channelName.trim()) {
      return;
    }
    generateMutation.mutate({
      channelName,
      description: description || undefined,
      niche: niche || undefined,
    });
  };

  return (
    <div className="space-y-6">
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Generate Channel Ideas</CardTitle>
          <CardDescription>Get AI-powered content strategies</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <label className="text-white text-sm font-medium">Channel Name</label>
              <Input
                placeholder="e.g., TED, MrBeast..."
                value={channelName}
                onChange={(e) => setChannelName(e.target.value)}
                disabled={generateMutation.isPending}
                className="mt-1 bg-slate-700 border-slate-600 text-white"
              />
            </div>

            <div>
              <label className="text-white text-sm font-medium">Description</label>
              <Textarea
                placeholder="Describe the channel..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                disabled={generateMutation.isPending}
                className="mt-1 bg-slate-700 border-slate-600 text-white"
                rows={3}
              />
            </div>

            <Button
              type="submit"
              disabled={generateMutation.isPending || !channelName.trim()}
              className="w-full gap-2 bg-purple-600 hover:bg-purple-700"
            >
              {generateMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Generate Ideas
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {generateMutation.isError && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{generateMutation.error.message}</AlertDescription>
        </Alert>
      )}

      {ideas && (
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">AI-Generated Ideas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-invert max-w-none text-slate-300">
              <Streamdown>{ideas}</Streamdown>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
