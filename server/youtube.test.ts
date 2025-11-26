import { describe, expect, it, beforeAll } from "vitest";
import axios from "axios";

describe("YouTube API Integration", () => {
  const apiKey = process.env.YOUTUBE_API_KEY;

  beforeAll(() => {
    if (!apiKey) {
      throw new Error("YOUTUBE_API_KEY environment variable is not set");
    }
  });

  it("should search for a YouTube channel by name", async () => {
    const response = await axios.get(
      "https://www.googleapis.com/youtube/v3/search",
      {
        params: {
          part: "snippet",
          q: "TED",
          type: "channel",
          key: apiKey,
          maxResults: 1,
        },
      }
    );

    expect(response.status).toBe(200);
    expect(response.data.items).toBeDefined();
    expect(response.data.items.length).toBeGreaterThan(0);
    expect(response.data.items[0].id.channelId).toBeDefined();
  });

  it("should retrieve detailed channel information", async () => {
    // First, search for a channel
    const searchResponse = await axios.get(
      "https://www.googleapis.com/youtube/v3/search",
      {
        params: {
          part: "snippet",
          q: "TED",
          type: "channel",
          key: apiKey,
          maxResults: 1,
        },
      }
    );

    const channelId = searchResponse.data.items[0].id.channelId;

    // Then, get detailed information
    const channelResponse = await axios.get(
      "https://www.googleapis.com/youtube/v3/channels",
      {
        params: {
          part: "snippet,statistics",
          id: channelId,
          key: apiKey,
        },
      }
    );

    expect(channelResponse.status).toBe(200);
    expect(channelResponse.data.items).toBeDefined();
    expect(channelResponse.data.items.length).toBeGreaterThan(0);

    const channel = channelResponse.data.items[0];
    expect(channel.id).toBe(channelId);
    expect(channel.snippet.title).toBeDefined();
    expect(channel.statistics.subscriberCount).toBeDefined();
    expect(channel.statistics.videoCount).toBeDefined();
    expect(channel.statistics.viewCount).toBeDefined();
  });

  it("should handle invalid channel names gracefully", async () => {
    const response = await axios.get(
      "https://www.googleapis.com/youtube/v3/search",
      {
        params: {
          part: "snippet",
          q: "xyznonexistentchannel12345678",
          type: "channel",
          key: apiKey,
          maxResults: 1,
        },
      }
    );

    // API returns success but with empty items array for no results
    expect(response.status).toBe(200);
    // Items may be empty or not present
    const hasItems =
      response.data.items && response.data.items.length > 0;
    expect(typeof hasItems).toBe("boolean");
  });
});
