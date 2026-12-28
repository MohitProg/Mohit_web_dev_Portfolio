"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, Film, Play, Tv, Youtube } from "lucide-react";
import { YOUTUBE_CHANNEL } from "@/data/youtubeData";

export const YouTubeSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const isChannelConfigured =
    !YOUTUBE_CHANNEL.channelUrl.startsWith("[ADD_");

  return (
    <section
      id="youtube"
      aria-label="YouTube Channel Unemployed Mohit"
      className="min-h-full bg-canvas-deep text-ink py-12 sm:py-16"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        {/* Studio Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-edge pb-8">
          <div className="lg:col-span-7 space-y-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand block">
              07 · YouTube Channel
            </span>
            <div className="flex items-center gap-3 flex-wrap">
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink">
                {YOUTUBE_CHANNEL.channelName}
              </h2>
              <span className="px-2.5 py-1 rounded border border-edge bg-surface font-mono text-xs text-ink-muted">
                {YOUTUBE_CHANNEL.handlePlaceholder}
              </span>
            </div>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-2xl">
              {YOUTUBE_CHANNEL.intro}
            </p>
          </div>

          <div className="lg:col-span-5 flex lg:justify-end">
            {isChannelConfigured ? (
              <a
                href={YOUTUBE_CHANNEL.subscribeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-clay hover:bg-clay-hover text-surface font-mono text-xs font-bold uppercase tracking-wider transition-colors shadow-xs"
              >
                <Youtube className="w-4 h-4" />
                <span>Subscribe on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <div className="p-3.5 rounded-lg border border-edge bg-surface space-y-2 w-full sm:w-auto">
                <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-clay text-surface font-mono text-xs font-bold uppercase tracking-wider">
                  <Youtube className="w-4 h-4" />
                  <span>Subscribe · Unemployed Mohit</span>
                </span>
                <p className="font-mono text-[11px] text-ink-muted">
                  Channel link placeholder: {YOUTUBE_CHANNEL.channelUrl}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Featured Video Showcase */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="rounded-xl border border-slatepanel-border bg-slatepanel text-surface overflow-hidden shadow-xs"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Video Frame / Embed Slot */}
            <div className="lg:col-span-7 aspect-video bg-slatepanel-deep border-b lg:border-b-0 lg:border-r border-slatepanel-border flex items-center justify-center p-6">
              {YOUTUBE_CHANNEL.featuredVideo.embedUrl ? (
                <iframe
                  src={YOUTUBE_CHANNEL.featuredVideo.embedUrl}
                  title={YOUTUBE_CHANNEL.featuredVideo.title}
                  className="w-full h-full rounded"
                  allowFullScreen
                />
              ) : (
                <div className="text-center space-y-3 max-w-md">
                  <div className="w-14 h-14 rounded-full border border-sandgold/40 bg-slatepanel flex items-center justify-center mx-auto">
                    <Play className="w-6 h-6 text-sandgold ml-0.5" />
                  </div>
                  <p className="font-mono text-xs uppercase tracking-wider text-sandgold">
                    Featured Video Slot (Placeholder)
                  </p>
                  <p className="text-xs text-edge/85 leading-relaxed">
                    Add your YouTube embed URL in{" "}
                    <code className="text-surface">src/data/youtubeData.ts</code>{" "}
                    to render your featured video directly here.
                  </p>
                </div>
              )}
            </div>

            {/* Featured Video Metadata */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-slatepanel-border bg-slatepanel-card font-mono text-[11px] uppercase tracking-wider text-sandgold">
                  <Tv className="w-3.5 h-3.5" />
                  <span>{YOUTUBE_CHANNEL.featuredVideo.tag}</span>
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-surface leading-snug">
                  {YOUTUBE_CHANNEL.featuredVideo.title}
                </h3>
                <p className="text-sm text-edge leading-relaxed">
                  {YOUTUBE_CHANNEL.featuredVideo.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slatepanel-border flex items-center justify-between gap-2 font-mono text-xs text-sandgold/80">
                <span>URL: {YOUTUBE_CHANNEL.featuredVideo.videoUrl}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Video Gallery Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink flex items-center gap-2">
              <Film className="w-4 h-4 text-brand" />
              <span>Video Gallery</span>
            </span>
            <span className="font-mono text-[11px] text-ink-muted">
              Managed in src/data/youtubeData.ts
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {YOUTUBE_CHANNEL.videos.map((video) => {
              const hasRealUrl = !video.videoUrl.startsWith("[ADD_");
              return (
                <article
                  key={video.id}
                  className="rounded-xl border border-edge bg-surface overflow-hidden flex flex-col justify-between shadow-xs"
                >
                  <div>
                    {/* Warm Editorial Thumbnail Frame */}
                    <div className="aspect-video bg-slatepanel text-surface p-4 flex flex-col justify-between border-b border-edge">
                      <div className="flex items-center justify-between font-mono text-[10px] text-edge">
                        <span className="text-sandgold">{video.topic}</span>
                        <span>{video.durationPlaceholder}</span>
                      </div>
                      <div className="flex items-center justify-center">
                        <span className="w-10 h-10 rounded-full border border-sandgold/50 bg-slatepanel-deep flex items-center justify-center">
                          <Play className="w-4 h-4 text-sandgold ml-0.5" />
                        </span>
                      </div>
                      <span className="font-mono text-[10px] text-edge/75">
                        {video.thumbnailLabel}
                      </span>
                    </div>

                    <div className="p-5 space-y-2">
                      <h4 className="text-base font-bold text-ink leading-snug">
                        {video.title}
                      </h4>
                      <p className="text-xs text-ink-muted leading-relaxed">
                        {video.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 border-t border-edge bg-canvas flex items-center justify-between font-mono text-[11px]">
                    {hasRealUrl ? (
                      <a
                        href={video.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand font-semibold inline-flex items-center gap-1 hover:underline"
                      >
                        <span>Watch Video</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-ink-muted truncate">
                        {video.videoUrl}
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
