import { COOKIE_NAME } from "@shared/const";
import { TRPCError } from "@trpc/server";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { saveChannelSearch, getUserChannelSearches } from "./db";
import { invokeLLM } from "./_core/llm";
import axios from "axios";
import PDFDocument from "pdfkit";
import type { InsertChannelSearch } from "../drizzle/schema";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  youtube: router({
    searchChannel: protectedProcedure
      .input(
        z.object({
          channelName: z.string().min(1, "Channel name is required"),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const apiKey = process.env.YOUTUBE_API_KEY;
        if (!apiKey) {
          throw new Error("YouTube API key is not configured");
        }

        try {
          // Search for the channel
          const searchResponse = await axios.get(
            "https://www.googleapis.com/youtube/v3/search",
            {
              params: {
                part: "snippet",
                q: input.channelName,
                type: "channel",
                key: apiKey,
                maxResults: 1,
              },
            }
          );

          if (!searchResponse.data.items || searchResponse.data.items.length === 0) {
            throw new Error("Channel not found");
          }

          const channelId = searchResponse.data.items[0].id.channelId;

          // Get detailed channel information
          const channelResponse = await axios.get(
            "https://www.googleapis.com/youtube/v3/channels",
            {
              params: {
                part: "snippet,statistics,brandingSettings",
                id: channelId,
                key: apiKey,
              },
            }
          );

          if (!channelResponse.data.items || channelResponse.data.items.length === 0) {
            throw new Error("Could not retrieve channel details");
          }

          const channel = channelResponse.data.items[0];
          const channelUrl = `https://www.youtube.com/channel/${channel.id}`;
          const channelData = {
            channelId: channel.id,
            channelName: channel.snippet.title,
            channelUrl: channelUrl,
            description: channel.snippet.description || undefined,
            subscriberCount: channel.statistics.subscriberCount || undefined,
            videoCount: channel.statistics.videoCount || undefined,
            viewCount: channel.statistics.viewCount || undefined,
            profileImageUrl: channel.snippet.thumbnails?.high?.url || undefined,
          };

          // Save to database
          const insertData: InsertChannelSearch = {
            channelId: channelData.channelId,
            channelName: channelData.channelName,
            channelUrl: channelData.channelUrl,
            description: channelData.description,
            subscriberCount: channelData.subscriberCount,
            videoCount: channelData.videoCount,
            viewCount: channelData.viewCount,
            profileImageUrl: channelData.profileImageUrl,
          };
          await saveChannelSearch(ctx.user.id, insertData);

          return channelData;
        } catch (error) {
          if (axios.isAxiosError(error)) {
            throw new Error(
              error.response?.data?.error?.message || "Failed to fetch channel data"
            );
          }
          throw error;
        }
      }),

    getHistory: protectedProcedure.query(async ({ ctx }) => {
      return await getUserChannelSearches(ctx.user.id);
    }),

    getQuotaInfo: protectedProcedure.query(async ({ ctx }) => {
      // No quota - everything is unlimited and free
      return { allowed: true, remaining: Infinity, limit: Infinity };
    }),

    generateChannelIdeas: protectedProcedure
      .input(
        z.object({
          channelName: z.string(),
          description: z.string().optional(),
          niche: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        try {
          const response = await invokeLLM({
            messages: [
              {
                role: "system",
                content: "You are a YouTube content strategy expert. Generate creative channel ideas and content strategies.",
              },
              {
                role: "user",
                content: `Based on YouTube channel ${input.channelName}, provide content ideas, naming suggestions, and growth strategies.`,
              },
            ],
          });

          return {
            success: true,
            ideas: response.choices[0]?.message?.content || "",
          };
        } catch (error) {
          throw new Error(`Failed to generate ideas: ${error}`);
        }
      }),

    generatePDF: protectedProcedure
      .input(
        z.object({
          channelId: z.string(),
          channelName: z.string(),
          description: z.string().optional(),
          subscriberCount: z.string().optional(),
          videoCount: z.string().optional(),
          viewCount: z.string().optional(),
          profileImageUrl: z.string().optional(),
          channelUrl: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        try {
          const doc = new PDFDocument();
          const chunks: Buffer[] = [];

          doc.on("data", (chunk: Buffer) => chunks.push(chunk));

          // Title
          doc.fontSize(24).font("Helvetica-Bold").text("YouTube Channel Report", {
            align: "center",
          });
          doc.moveDown(0.5);

          // Channel Name
          doc.fontSize(18).font("Helvetica-Bold").text(input.channelName);
          doc.moveDown(0.3);

          // Channel URL
          if (input.channelUrl) {
            doc.fontSize(10).fillColor("blue").text(input.channelUrl, {
              link: input.channelUrl,
            });
            doc.fillColor("black");
          }
          doc.moveDown(0.5);

          // Divider
          doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke();
          doc.moveDown(0.5);

          // Channel Statistics
          doc.fontSize(14).font("Helvetica-Bold").text("Channel Statistics");
          doc.moveDown(0.3);

          const stats = [
            { label: "Subscribers:", value: input.subscriberCount || "N/A" },
            { label: "Total Videos:", value: input.videoCount || "N/A" },
            { label: "Total Views:", value: input.viewCount || "N/A" },
          ];

          stats.forEach((stat) => {
            doc.fontSize(11).font("Helvetica");
            doc.text(`${stat.label} ${stat.value}`);
            doc.moveDown(0.2);
          });

          doc.moveDown(0.5);

          // Description
          if (input.description) {
            doc.fontSize(14).font("Helvetica-Bold").text("Description");
            doc.moveDown(0.3);
            doc.fontSize(11).font("Helvetica").text(input.description, {
              align: "left",
            });
          }

          // Footer
          doc.moveDown(1);
          doc.fontSize(9).fillColor("gray");
          doc.text(
            `Generated on ${new Date().toLocaleString()} | YouTube Channel Reporter`,
            { align: "center" }
          );

          doc.end();

          return new Promise((resolve, reject) => {
            doc.on("end", () => {
              const pdfBuffer = Buffer.concat(chunks);
              resolve({
                success: true,
                pdf: pdfBuffer.toString("base64"),
              });
            });
            doc.on("error", reject);
          });
        } catch (error) {
          throw new Error(`Failed to generate PDF: ${error}`);
        }
      }),
  }),
});

export type AppRouter = typeof appRouter;
