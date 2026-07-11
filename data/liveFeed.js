// ─────────────────────────────────────────────────────────────
//  LIVE PROJECTS FEED — real site photos & videos.
//  ⚠️ Video caption is a placeholder — replace with what's
//  actually shown (I can't preview video content in this environment).
//  To add more videos: save as /public/site-video-2.mp4 etc. and
//  add a matching { type: 'video', src: '/site-video-2.mp4', ... } entry.
// ─────────────────────────────────────────────────────────────

const liveFeed = [
  { type: 'photo', src: '/completed-exterior-1.jpeg', caption: 'Completed multi-story residential facade', status: 'Completed', featured: true },
  { type: 'video', src: '/site-video-1.mp4', caption: 'Site walkthrough', status: 'Video' },
  { type: 'photo', src: '/site-progress-1.jpeg', caption: 'Bamboo scaffolding installation ahead of exterior work', status: 'In Progress' },
  { type: 'photo', src: '/site-progress-2.jpeg', caption: 'Structural brickwork and rooftop plumbing in progress', status: 'In Progress' },
  { type: 'photo', src: '/site-progress-3.jpeg', caption: 'Safety netting installed on scaffolding for exterior work', status: 'In Progress' },
  { type: 'photo', src: '/completed-interior-1.jpeg', caption: 'Interior paint and flooring finish', status: 'Completed' },
]

export default liveFeed
