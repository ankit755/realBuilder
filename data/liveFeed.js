// ─────────────────────────────────────────────────────────────
//  LIVE PROJECTS FEED — real site photos & videos.
//  ⚠️ Video caption is a placeholder — replace with what's
//  actually shown (I can't preview video content in this environment).
//  To add more videos: save as /public/site-video-2.mp4 etc. and
//  add a matching { type: 'video', src: '/site-video-2.mp4', ... } entry.
// ─────────────────────────────────────────────────────────────

const liveFeed = [
  {
    type: 'photo',
    src: '/completed-exterior-1.jpeg',
    caption: { en: 'Completed multi-story residential facade', hi: 'पूर्ण बहु-मंजिला आवासीय भवन का अग्रभाग' },
    status: { en: 'Completed', hi: 'पूर्ण' },
    featured: true,
  },
  {
    type: 'video',
    src: '/site-video-1.mp4',
    caption: { en: 'Site walkthrough', hi: 'साइट वॉकथ्रू' },
    status: { en: 'Video', hi: 'वीडियो' },
  },
  {
    type: 'photo',
    src: '/site-progress-1.jpeg',
    caption: { en: 'Traditional bamboo scaffolding — OSHA-compliant method for exterior facade work on this residential project', hi: 'पारंपरिक बांस की स्कैफोल्डिंग — इस आवासीय प्रोजेक्ट के बाहरी अग्रभाग के काम के लिए OSHA-अनुपालन विधि' },
    status: { en: 'In Progress', hi: 'निर्माणाधीन' },
  },
  {
    type: 'photo',
    src: '/site-progress-2.jpeg',
    caption: { en: 'Structural brickwork and rooftop plumbing in progress', hi: 'संरचनात्मक ईंट का काम और छत की प्लंबिंग जारी है' },
    status: { en: 'In Progress', hi: 'निर्माणाधीन' },
  },
  {
    type: 'photo',
    src: '/site-progress-3.jpeg',
    caption: { en: 'Safety netting installed on scaffolding for exterior work', hi: 'बाहरी काम के लिए स्कैफोल्डिंग पर सुरक्षा जाल लगाया गया' },
    status: { en: 'In Progress', hi: 'निर्माणाधीन' },
  },
  {
    type: 'photo',
    src: '/completed-interior-1.jpeg',
    caption: { en: 'Interior paint and flooring finish', hi: 'इंटीरियर पेंट और फ्लोरिंग फिनिश' },
    status: { en: 'Completed', hi: 'पूर्ण' },
  },
]

export default liveFeed
