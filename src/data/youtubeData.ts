export interface YouTubeVideoItem {
  id: string;
  title: string;
  topic: string;
  status: "Placeholder";
  durationPlaceholder: string;
  description: string;
  videoUrl: string;
  thumbnailLabel: string;
}

export const YOUTUBE_CHANNEL = {
  channelName: "Unemployed_Mohit",
  handlePlaceholder: "@unemployed_mohit",
  channelUrl: "https://www.youtube.com/@unemployed_mohit",
  subscribeUrl: "https://www.youtube.com/@unemployed_mohit?sub_confirmation=1",
  intro:
    "Hello Everyone this is a learning channel here I am uploading content related to programming field or tech related. Honest build logs, self-taught developer reflections, and coding tutorials.",
  featuredVideo: {
    id: "8tsCf3_Qer8",
    title: "Welcome to Unemployed Mohit! My Journey as a Self-Taught Developer.",
    description:
      "Reflects on learning HTML, CSS, JavaScript, React, and MERN stack, dealing with offline course gaps, and focusing on professionalism while looking for engineering opportunities.",
    videoUrl: "http://www.youtube.com/watch?v=8tsCf3_Qer8",
    embedUrl: "https://www.youtube.com/embed/8tsCf3_Qer8",
    tag: "Featured Upload",
  },
  videos: [

  ] as YouTubeVideoItem[],
};