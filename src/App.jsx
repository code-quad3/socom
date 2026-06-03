import { useState, useEffect, useRef, useCallback } from "react";

// ─── Local Image Paths ───
const IMG = "/images";

const MOCK_BANNERS = [
  {
    id: 1,
    image: `${IMG}/banners/banner_enterprise.jpg`,
    title: "Scaling Your Enterprise",
    subtitle: "Master the strategies behind the fastest-growing companies in the Fortune 500",
    genre: "Leadership · Strategy · 2025",
  },
  {
    id: 2,
    image: `${IMG}/banners/banner_boardroom.jpg`,
    title: "The Boardroom Blueprint",
    subtitle: "Inside the executive decisions that reshaped global markets",
    genre: "Finance · Management · 2025",
  },
  {
    id: 3,
    image: `${IMG}/banners/banner_innovation.jpg`,
    title: "Innovation Lab: AI & Beyond",
    subtitle: "How cutting-edge technology is transforming modern business operations",
    genre: "Technology · Innovation · 2025",
  },
];

const BIZ_THUMBS = [
  `${IMG}/thumbnails/thumb_meeting.jpg`,
  `${IMG}/thumbnails/thumb_presentation.jpg`,
  `${IMG}/thumbnails/thumb_collab.jpg`,
  `${IMG}/thumbnails/thumb_dashboard.jpg`,
  `${IMG}/thumbnails/thumb_workshop.jpg`,
  `${IMG}/thumbnails/thumb_remote.jpg`,
  `${IMG}/thumbnails/thumb_devteam.jpg`,
  `${IMG}/thumbnails/thumb_techoffice.jpg`,
  `${IMG}/thumbnails/thumb_brainstorm.jpg`,
  `${IMG}/thumbnails/thumb_conference.jpg`,
  `${IMG}/thumbnails/thumb_whiteboard.jpg`,
  `${IMG}/thumbnails/thumb_coaching.jpg`,
  `${IMG}/thumbnails/thumb_startup.jpg`,
  `${IMG}/thumbnails/thumb_office.jpg`,
  `${IMG}/thumbnails/thumb_teamwork.jpg`,
];

const BIZ_TITLES = [
  "Q4 Growth Playbook",
  "Agile at Scale",
  "CFO Masterclass",
  "Supply Chain 4.0",
  "Brand Authority",
  "M&A Due Diligence",
  "SaaS Metrics Deep Dive",
  "Leadership Under Pressure",
  "Go-To-Market Strategy",
  "Venture Capital 101",
  "B2B Sales Engine",
  "Remote Team Ops",
  "Data-Driven Decisions",
  "ESG & Sustainability",
  "Negotiation Playbook",
];

const BIZ_DURATIONS = [
  "28 min", "42 min", "1h 05m", "35 min", "52 min",
  "1h 20m", "47 min", "38 min", "55 min", "1h 12m",
  "30 min", "44 min", "1h 02m", "25 min", "50 min",
];

const generateVideos = (prefix, count) =>
  Array.from({ length: count }, (_, i) => ({
    id: `${prefix}-${i}`,
    title: BIZ_TITLES[i % BIZ_TITLES.length],
    thumbnail: BIZ_THUMBS[i % BIZ_THUMBS.length],
    year: 2023 + (i % 3),
    rating: (7 + Math.random() * 2.5).toFixed(1),
    duration: BIZ_DURATIONS[i % BIZ_DURATIONS.length],
  }));

const MOCK_CATEGORIES = [
  { id: "cat1", name: "Leadership & Strategy", thumbnail: `${IMG}/categories/cat_leadership.jpg` },
  { id: "cat2", name: "Finance & Accounting", thumbnail: `${IMG}/categories/cat_finance.jpg` },
  { id: "cat3", name: "Marketing & Sales", thumbnail: `${IMG}/categories/cat_marketing.jpg` },
  { id: "cat4", name: "Technology & AI", thumbnail: `${IMG}/categories/cat_technology.jpg` },
  { id: "cat5", name: "Operations & Logistics", thumbnail: `${IMG}/categories/cat_operations.jpg` },
  { id: "cat6", name: "HR & Culture", thumbnail: `${IMG}/categories/cat_hr.jpg` },
];

const MOCK_ADVISORS = [
  { id: "a1", name: "Dr. Rebecca Lane", role: "Growth Strategist", thumbnail: `${IMG}/advisors/advisor_rebecca.jpg` },
  { id: "a2", name: "Marcus Whitfield", role: "Finance Expert", thumbnail: `${IMG}/advisors/advisor_marcus.jpg` },
  { id: "a3", name: "Priya Mehta", role: "Tech Advisor", thumbnail: `${IMG}/advisors/advisor_priya.jpg` },
  { id: "a4", name: "David Park", role: "M&A Specialist", thumbnail: `${IMG}/advisors/advisor_david.jpg` },
  { id: "a5", name: "Claire Donovan", role: "Brand Consultant", thumbnail: `${IMG}/advisors/advisor_claire.jpg` },
];

const SECTIONS = [
  { id: "latest", title: "Newly Added", items: generateVideos("lat", 12) },
  { id: "trending", title: "Trending in Business", items: generateVideos("trd", 12) },
  { id: "continue", title: "Continue Watching", items: generateVideos("cw", 6) },
];

// ─── Icons (inline SVG) ───
const Icons = {
  Home: () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  Videos: () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>,
  Search: () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  Categories: () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>,
  Profile: () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  Settings: () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"/></svg>,
  Play: () => <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>,
  PlaySmall: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>,
  Star: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="#F6C700" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  Back: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>,
  Clock: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  Share: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>,
  Plus: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  Check: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  Briefcase: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg>,
};

// ─── Styles ───
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,500;0,9..40,700;1,9..40,400&family=Space+Mono:wght@400;700&display=swap');

  :root {
    --bg-deep: #07090E;
    --bg-surface: #0D1017;
    --bg-card: #141820;
    --bg-card-hover: #1B2030;
    --bg-sidebar: #0A0D14;
    --accent: #3B82F6;
    --accent-glow: #3B82F644;
    --accent-soft: #3B82F618;
    --accent-secondary: #10B981;
    --gold: #F59E0B;
    --text-primary: #EDF2F7;
    --text-secondary: #8896AB;
    --text-muted: #4A5568;
    --border: #1A2030;
    --gradient-hero: linear-gradient(135deg, #3B82F6 0%, #2563EB 100%);
    --gradient-accent: linear-gradient(135deg, #3B82F6 0%, #10B981 100%);
    --font-display: 'Space Mono', monospace;
    --font-body: 'DM Sans', sans-serif;
    --radius-sm: 6px; --radius-md: 10px; --radius-lg: 16px; --radius-xl: 24px;
    --sidebar-w: 72px; --sidebar-expanded: 210px;
    --transition: 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body, #root { background: var(--bg-deep); color: var(--text-primary); font-family: var(--font-body); overflow: hidden; }
  .tv-app { display: flex; height: 100vh; width: 100vw; background: var(--bg-deep); overflow: hidden; }
  .tv-sidebar { width: var(--sidebar-w); min-width: var(--sidebar-w); background: var(--bg-sidebar); border-right: 1px solid var(--border); display: flex; flex-direction: column; align-items: center; padding: 20px 0; transition: width var(--transition), min-width var(--transition); z-index: 100; position: relative; overflow: hidden; }
  .tv-sidebar.expanded { width: var(--sidebar-expanded); min-width: var(--sidebar-expanded); }
  .tv-sidebar .logo { font-family: var(--font-display); font-size: 11px; font-weight: 700; color: var(--accent); letter-spacing: 2px; margin-bottom: 32px; white-space: nowrap; text-align: center; width: 100%; padding: 0 12px; }
  .tv-sidebar.expanded .logo { font-size: 13px; }
  .sidebar-nav { display: flex; flex-direction: column; gap: 4px; width: 100%; padding: 0 8px; flex: 1; }
  .sidebar-item { display: flex; align-items: center; gap: 14px; padding: 12px; border-radius: var(--radius-md); color: var(--text-secondary); cursor: pointer; transition: all var(--transition); white-space: nowrap; position: relative; overflow: hidden; justify-content: center; }
  .tv-sidebar.expanded .sidebar-item { justify-content: flex-start; padding: 12px 16px; }
  .sidebar-item:hover, .sidebar-item.focused { background: var(--accent-soft); color: var(--text-primary); }
  .sidebar-item.active { color: var(--accent); background: var(--accent-soft); }
  .sidebar-item.active::before { content: ''; position: absolute; left: 0; top: 50%; transform: translateY(-50%); width: 3px; height: 60%; background: var(--accent); border-radius: 0 3px 3px 0; }
  .sidebar-label { font-size: 13px; font-weight: 500; opacity: 0; width: 0; transition: all var(--transition); }
  .tv-sidebar.expanded .sidebar-label { opacity: 1; width: auto; }
  .tv-main { flex: 1; overflow-y: auto; overflow-x: hidden; scroll-behavior: smooth; }
  .tv-main::-webkit-scrollbar { width: 4px; }
  .tv-main::-webkit-scrollbar-thumb { background: var(--text-muted); border-radius: 4px; }
  .tv-main::-webkit-scrollbar-track { background: transparent; }
  .hero-section { position: relative; width: 100%; height: 480px; overflow: hidden; }
  .hero-slide { position: absolute; inset: 0; opacity: 0; transition: opacity 0.8s ease; }
  .hero-slide.active { opacity: 1; }
  .hero-slide img { width: 100%; height: 100%; object-fit: cover; filter: brightness(0.45); }
  .hero-overlay { position: absolute; inset: 0; background: linear-gradient(to right, rgba(7,9,14,0.97) 0%, rgba(7,9,14,0.55) 50%, transparent 100%), linear-gradient(to top, rgba(7,9,14,1) 0%, transparent 40%); }
  .hero-content { position: absolute; bottom: 80px; left: 48px; max-width: 540px; z-index: 10; }
  .hero-genre { font-family: var(--font-display); font-size: 11px; letter-spacing: 3px; color: var(--accent); text-transform: uppercase; margin-bottom: 12px; display: flex; align-items: center; gap: 8px; }
  .hero-genre-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent-secondary); }
  .hero-title { font-family: var(--font-display); font-size: 36px; font-weight: 700; line-height: 1.15; margin-bottom: 12px; color: var(--text-primary); }
  .hero-subtitle { font-size: 15px; color: var(--text-secondary); margin-bottom: 24px; line-height: 1.6; }
  .hero-actions { display: flex; gap: 12px; }
  .btn-primary-tv { display: inline-flex; align-items: center; gap: 10px; padding: 14px 28px; border-radius: var(--radius-xl); background: var(--gradient-hero); color: white; font-family: var(--font-display); font-size: 12px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; border: none; cursor: pointer; transition: all var(--transition); box-shadow: 0 4px 24px var(--accent-glow); }
  .btn-primary-tv:hover, .btn-primary-tv.focused { transform: scale(1.05); box-shadow: 0 8px 32px var(--accent-glow); }
  .btn-secondary-tv { display: inline-flex; align-items: center; gap: 8px; padding: 14px 24px; border-radius: var(--radius-xl); background: rgba(255,255,255,0.06); color: var(--text-primary); font-size: 12px; font-weight: 500; border: 1px solid rgba(255,255,255,0.1); cursor: pointer; transition: all var(--transition); backdrop-filter: blur(8px); }
  .btn-secondary-tv:hover, .btn-secondary-tv.focused { background: rgba(255,255,255,0.12); transform: scale(1.05); }
  .hero-dots { position: absolute; bottom: 32px; left: 48px; display: flex; gap: 8px; z-index: 10; }
  .hero-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--text-muted); transition: all var(--transition); cursor: pointer; }
  .hero-dot.active { background: var(--accent); width: 28px; border-radius: 4px; }
  .content-section { padding: 28px 48px 12px; }
  .section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
  .section-title { font-family: var(--font-display); font-size: 15px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: var(--text-primary); }
  .section-see-all { font-size: 13px; color: var(--text-muted); cursor: pointer; transition: color var(--transition); letter-spacing: 0.5px; }
  .section-see-all:hover { color: var(--accent); }
  .content-rail { display: flex; gap: 16px; overflow-x: auto; padding-bottom: 16px; scroll-behavior: smooth; -ms-overflow-style: none; scrollbar-width: none; }
  .content-rail::-webkit-scrollbar { display: none; }
  .video-card { flex: 0 0 280px; cursor: pointer; transition: all var(--transition); position: relative; }
  .video-card:hover, .video-card.focused { transform: scale(1.05); z-index: 10; }
  .video-card.focused { outline: 2px solid var(--accent); outline-offset: 4px; border-radius: var(--radius-md); }
  .video-poster { width: 280px; height: 158px; border-radius: var(--radius-md); overflow: hidden; position: relative; background: var(--bg-card); }
  .video-poster img { width: 100%; height: 100%; object-fit: cover; transition: filter var(--transition); }
  .video-card:hover .video-poster img, .video-card.focused .video-poster img { filter: brightness(0.6); }
  .video-play-overlay { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity var(--transition); background: rgba(0,0,0,0.25); }
  .video-card:hover .video-play-overlay, .video-card.focused .video-play-overlay { opacity: 1; }
  .video-rating { position: absolute; top: 8px; right: 8px; display: flex; align-items: center; gap: 3px; background: rgba(0,0,0,0.7); padding: 3px 8px; border-radius: 20px; font-size: 11px; font-weight: 700; backdrop-filter: blur(4px); }
  .video-duration-badge { position: absolute; bottom: 8px; right: 8px; background: rgba(0,0,0,0.75); padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600; backdrop-filter: blur(4px); color: var(--text-primary); }
  .video-info { padding: 10px 2px 0; }
  .video-title-text { font-size: 13px; font-weight: 600; color: var(--text-primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-bottom: 3px; }
  .video-meta { font-size: 11px; color: var(--text-muted); display: flex; align-items: center; gap: 6px; }
  .progress-bar-bg { width: 100%; height: 3px; background: rgba(255,255,255,0.08); border-radius: 2px; margin-top: 8px; overflow: hidden; }
  .progress-bar-fill { height: 100%; background: var(--accent); border-radius: 2px; }
  .category-card-tv { flex: 0 0 260px; height: 146px; border-radius: var(--radius-lg); overflow: hidden; cursor: pointer; position: relative; transition: all var(--transition); }
  .category-card-tv:hover, .category-card-tv.focused { transform: scale(1.05); z-index: 10; }
  .category-card-tv.focused { outline: 2px solid var(--accent); outline-offset: 4px; }
  .category-card-tv img { width: 100%; height: 100%; object-fit: cover; filter: brightness(0.4); transition: filter var(--transition); }
  .category-card-tv:hover img, .category-card-tv.focused img { filter: brightness(0.28); }
  .category-card-name { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-size: 12px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: white; text-shadow: 0 2px 12px rgba(0,0,0,0.5); text-align: center; padding: 12px; }
  .advisor-card-tv { flex: 0 0 150px; text-align: center; cursor: pointer; transition: all var(--transition); }
  .advisor-card-tv:hover, .advisor-card-tv.focused { transform: scale(1.08); }
  .advisor-card-tv.focused { outline: 2px solid var(--accent); outline-offset: 4px; border-radius: var(--radius-lg); }
  .advisor-avatar { width: 110px; height: 110px; border-radius: 50%; overflow: hidden; margin: 0 auto 10px; border: 3px solid var(--border); transition: border-color var(--transition); }
  .advisor-card-tv:hover .advisor-avatar, .advisor-card-tv.focused .advisor-avatar { border-color: var(--accent); }
  .advisor-avatar img { width: 100%; height: 100%; object-fit: cover; }
  .advisor-name { font-size: 13px; font-weight: 600; color: var(--text-secondary); }
  .advisor-role { font-size: 11px; color: var(--text-muted); margin-top: 2px; }
  .search-screen { padding: 40px 48px; }
  .search-input-wrap { display: flex; align-items: center; gap: 14px; background: var(--bg-card); border-radius: var(--radius-xl); padding: 16px 24px; margin-bottom: 32px; border: 2px solid transparent; transition: border-color var(--transition); }
  .search-input-wrap.focused { border-color: var(--accent); }
  .search-input { flex: 1; background: none; border: none; outline: none; font-size: 18px; color: var(--text-primary); font-family: var(--font-body); }
  .search-input::placeholder { color: var(--text-muted); }
  .search-results-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; }
  .detail-screen { position: relative; }
  .detail-backdrop { width: 100%; height: 500px; position: relative; }
  .detail-backdrop img { width: 100%; height: 100%; object-fit: cover; filter: brightness(0.35); }
  .detail-backdrop-overlay { position: absolute; inset: 0; background: linear-gradient(to top, var(--bg-deep) 0%, transparent 60%), linear-gradient(to right, var(--bg-deep) 0%, transparent 50%); }
  .detail-content { position: absolute; bottom: 0; left: 48px; right: 48px; padding-bottom: 40px; }
  .detail-genre-tag { display: inline-block; padding: 4px 12px; border-radius: 20px; background: var(--accent-soft); color: var(--accent); font-size: 11px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 12px; }
  .detail-title { font-family: var(--font-display); font-size: 38px; font-weight: 700; line-height: 1.1; margin-bottom: 12px; }
  .detail-meta { display: flex; align-items: center; gap: 16px; margin-bottom: 16px; color: var(--text-secondary); font-size: 14px; }
  .detail-meta-dot { width: 4px; height: 4px; border-radius: 50%; background: var(--text-muted); }
  .detail-description { font-size: 15px; color: var(--text-secondary); line-height: 1.6; max-width: 600px; margin-bottom: 24px; }
  .detail-actions { display: flex; gap: 12px; align-items: center; }
  .detail-related { padding: 32px 48px; }
  .profile-screen { padding: 48px; }
  .profile-header { display: flex; align-items: center; gap: 24px; margin-bottom: 40px; }
  .profile-avatar-large { width: 80px; height: 80px; border-radius: 50%; background: var(--gradient-hero); display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-size: 28px; font-weight: 700; color: white; }
  .profile-name { font-family: var(--font-display); font-size: 24px; font-weight: 700; }
  .profile-email { font-size: 14px; color: var(--text-secondary); }
  .profile-menu { display: flex; flex-direction: column; gap: 4px; max-width: 500px; }
  .profile-menu-item { display: flex; align-items: center; justify-content: space-between; padding: 18px 20px; border-radius: var(--radius-md); background: var(--bg-card); cursor: pointer; transition: all var(--transition); }
  .profile-menu-item:hover, .profile-menu-item.focused { background: var(--bg-card-hover); outline: 2px solid var(--accent); outline-offset: -2px; }
  .profile-menu-item span { font-size: 15px; }
  .profile-menu-item .arrow { color: var(--text-muted); font-size: 18px; }
  .login-screen { display: flex; align-items: center; justify-content: center; height: 100%; padding: 48px; }
  .login-card { background: var(--bg-surface); border-radius: var(--radius-xl); padding: 48px; width: 100%; max-width: 420px; border: 1px solid var(--border); }
  .login-logo { font-family: var(--font-display); font-size: 16px; font-weight: 700; color: var(--accent); text-align: center; margin-bottom: 32px; letter-spacing: 3px; }
  .login-title { font-family: var(--font-display); font-size: 22px; font-weight: 700; text-align: center; margin-bottom: 8px; }
  .login-subtitle { text-align: center; color: var(--text-secondary); font-size: 14px; margin-bottom: 32px; }
  .form-group { margin-bottom: 20px; }
  .form-label { display: block; font-size: 12px; font-weight: 600; color: var(--text-secondary); margin-bottom: 8px; letter-spacing: 0.5px; text-transform: uppercase; }
  .form-input { width: 100%; padding: 14px 16px; border-radius: var(--radius-md); background: var(--bg-card); border: 1px solid var(--border); color: var(--text-primary); font-size: 15px; font-family: var(--font-body); outline: none; transition: border-color var(--transition); }
  .form-input:focus, .form-input.focused { border-color: var(--accent); }
  .btn-login { width: 100%; padding: 16px; border-radius: var(--radius-xl); background: var(--gradient-hero); color: white; font-family: var(--font-display); font-size: 12px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; border: none; cursor: pointer; transition: all var(--transition); margin-top: 8px; }
  .btn-login:hover, .btn-login.focused { box-shadow: 0 8px 32px var(--accent-glow); transform: scale(1.02); }
  .login-footer { text-align: center; margin-top: 20px; font-size: 13px; color: var(--text-muted); }
  .login-footer a { color: var(--accent); cursor: pointer; }
  .back-btn { position: fixed; top: 20px; left: 88px; z-index: 50; width: 40px; height: 40px; border-radius: 50%; background: rgba(0,0,0,0.6); backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center; cursor: pointer; border: 1px solid rgba(255,255,255,0.1); color: var(--text-primary); transition: all var(--transition); }
  .back-btn:hover, .back-btn.focused { background: var(--accent); border-color: var(--accent); }
  .settings-screen { padding: 48px; }
  .settings-section { margin-bottom: 32px; }
  .settings-section-title { font-family: var(--font-display); font-size: 12px; letter-spacing: 2px; text-transform: uppercase; color: var(--text-muted); margin-bottom: 12px; }
  .settings-item { display: flex; align-items: center; justify-content: space-between; padding: 16px 20px; background: var(--bg-card); border-radius: var(--radius-md); margin-bottom: 4px; cursor: pointer; transition: all var(--transition); }
  .settings-item:hover, .settings-item.focused { background: var(--bg-card-hover); outline: 2px solid var(--accent); outline-offset: -2px; }
  .toggle-track { width: 44px; height: 24px; border-radius: 12px; background: var(--text-muted); position: relative; transition: background var(--transition); cursor: pointer; }
  .toggle-track.on { background: var(--accent); }
  .toggle-thumb { width: 20px; height: 20px; border-radius: 50%; background: white; position: absolute; top: 2px; left: 2px; transition: left var(--transition); }
  .toggle-track.on .toggle-thumb { left: 22px; }
  @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
  .animate-in { animation: fadeInUp 0.5s ease forwards; }
  .delay-1 { animation-delay: 0.1s; opacity: 0; }
  .delay-2 { animation-delay: 0.2s; opacity: 0; }
  .delay-3 { animation-delay: 0.3s; opacity: 0; }
  .delay-4 { animation-delay: 0.4s; opacity: 0; }
`;

// ─── Components ───
const VideoCard = ({ video, focused, onClick, showProgress }) => (
  <div className={`video-card ${focused ? "focused" : ""}`} onClick={onClick}>
    <div className="video-poster">
      <img src={video.thumbnail} alt={video.title} loading="lazy" />
      <div className="video-play-overlay"><Icons.PlaySmall /></div>
      <div className="video-rating"><Icons.Star /> {video.rating}</div>
      <div className="video-duration-badge">{video.duration}</div>
    </div>
    <div className="video-info">
      <div className="video-title-text">{video.title}</div>
      <div className="video-meta"><Icons.Briefcase /><span>{video.year}</span><span>·</span><span>{video.duration}</span></div>
      {showProgress && (<div className="progress-bar-bg"><div className="progress-bar-fill" style={{ width: `${30 + Math.random() * 60}%` }} /></div>)}
    </div>
  </div>
);

const ContentRail = ({ section, onVideoClick, showProgress }) => (
  <div className="content-section">
    <div className="section-header"><div className="section-title">{section.title}</div><div className="section-see-all">See All →</div></div>
    <div className="content-rail">{section.items.map((v) => (<VideoCard key={v.id} video={v} onClick={() => onVideoClick(v)} showProgress={showProgress} />))}</div>
  </div>
);

// ─── Screens ───
const HomeScreen = ({ onVideoClick }) => {
  const [bannerIdx, setBannerIdx] = useState(0);
  useEffect(() => { const t = setInterval(() => setBannerIdx((p) => (p + 1) % MOCK_BANNERS.length), 6000); return () => clearInterval(t); }, []);
  const banner = MOCK_BANNERS[bannerIdx];
  return (
    <div>
      <div className="hero-section">
        {MOCK_BANNERS.map((b, i) => (<div key={b.id} className={`hero-slide ${i === bannerIdx ? "active" : ""}`}><img src={b.image} alt={b.title} /></div>))}
        <div className="hero-overlay" />
        <div className="hero-content animate-in" key={bannerIdx}>
          <div className="hero-genre"><div className="hero-genre-dot" />{banner.genre}</div>
          <div className="hero-title">{banner.title}</div>
          <div className="hero-subtitle">{banner.subtitle}</div>
          <div className="hero-actions"><button className="btn-primary-tv"><Icons.Play /> Watch Now</button><button className="btn-secondary-tv"><Icons.Plus /> Watchlist</button></div>
        </div>
        <div className="hero-dots">{MOCK_BANNERS.map((_, i) => (<div key={i} className={`hero-dot ${i === bannerIdx ? "active" : ""}`} onClick={() => setBannerIdx(i)} />))}</div>
      </div>
      <div className="content-section"><div className="section-header"><div className="section-title">SoCom Business Advisors</div></div>
        <div className="content-rail">{MOCK_ADVISORS.map((a) => (<div key={a.id} className="advisor-card-tv"><div className="advisor-avatar"><img src={a.thumbnail} alt={a.name} /></div><div className="advisor-name">{a.name}</div><div className="advisor-role">{a.role}</div></div>))}</div>
      </div>
      <div className="content-section"><div className="section-header"><div className="section-title">Network Channels</div><div className="section-see-all">See All →</div></div>
        <div className="content-rail">{MOCK_CATEGORIES.map((c) => (<div key={c.id} className="category-card-tv"><img src={c.thumbnail} alt={c.name} /><div className="category-card-name">{c.name}</div></div>))}</div>
      </div>
      {SECTIONS.map((s) => (<ContentRail key={s.id} section={s} onVideoClick={onVideoClick} showProgress={s.id === "continue"} />))}
    </div>
  );
};

const SearchScreen = ({ onVideoClick }) => {
  const [query, setQuery] = useState("");
  const allVideos = SECTIONS.flatMap((s) => s.items);
  const results = query.length >= 2 ? allVideos.filter((m) => m.title.toLowerCase().includes(query.toLowerCase())) : allVideos.slice(0, 12);
  return (
    <div className="search-screen animate-in">
      <div className="search-input-wrap"><Icons.Search /><input className="search-input" placeholder="Search courses, webinars, channels..." value={query} onChange={(e) => setQuery(e.target.value)} autoFocus /></div>
      <div className="section-title" style={{ marginBottom: 20 }}>{query ? `Results for "${query}"` : "Popular in Business"}</div>
      <div className="search-results-grid">{results.map((m) => (<VideoCard key={m.id} video={m} onClick={() => onVideoClick(m)} />))}</div>
      {results.length === 0 && (<div style={{ textAlign: "center", padding: "60px 0", color: "var(--text-muted)" }}><div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div><div style={{ fontFamily: "var(--font-display)", fontSize: 16 }}>No results found</div></div>)}
    </div>
  );
};

const DETAIL_DESCRIPTIONS = [
  "A comprehensive deep-dive into enterprise growth strategies used by the world's most successful corporations. Learn frameworks for scaling operations, building resilient teams, and navigating market disruptions with confidence.",
  "Industry leaders share battle-tested insights on financial modeling, capital allocation, and strategic planning. This session equips executives with the analytical tools needed to drive sustainable profitability.",
  "Explore how cutting-edge AI and automation are reshaping supply chains, customer engagement, and decision-making at the C-suite level. Practical case studies from Fortune 500 companies included.",
];

const DetailScreen = ({ video, onBack, onPlay }) => {
  const [inWatchlist, setInWatchlist] = useState(false);
  if (!video) return null;
  const related = generateVideos("rel", 8);
  const desc = DETAIL_DESCRIPTIONS[Math.floor(Math.random() * DETAIL_DESCRIPTIONS.length)];
  const tags = ["Leadership", "Finance", "Strategy", "Operations", "Technology"];
  const tag = tags[Math.floor(Math.random() * tags.length)];
  return (
    <div className="detail-screen">
      <div className="back-btn" onClick={onBack}><Icons.Back /></div>
      <div className="detail-backdrop"><img src={video.thumbnail} alt={video.title} /><div className="detail-backdrop-overlay" />
        <div className="detail-content">
          <div className="detail-genre-tag animate-in delay-1">{tag}</div>
          <div className="detail-title animate-in delay-2">{video.title}</div>
          <div className="detail-meta animate-in delay-2"><span style={{ color: "var(--gold)", fontWeight: 700 }}>★ {video.rating}</span><div className="detail-meta-dot" /><span>{video.year}</span><div className="detail-meta-dot" /><span>{video.duration}</span><div className="detail-meta-dot" /><span>HD</span></div>
          <div className="detail-description animate-in delay-3">{desc}</div>
          <div className="detail-actions animate-in delay-4"><button className="btn-primary-tv" onClick={onPlay}><Icons.Play /> Play Now</button><button className="btn-secondary-tv" onClick={() => setInWatchlist(!inWatchlist)}>{inWatchlist ? <Icons.Check /> : <Icons.Plus />}{inWatchlist ? "In Watchlist" : "Watchlist"}</button><button className="btn-secondary-tv"><Icons.Share /> Share</button></div>
        </div>
      </div>
      <div className="detail-related"><ContentRail section={{ title: "Related Content", items: related }} onVideoClick={() => {}} /></div>
    </div>
  );
};

const PlayerScreen = ({ video, onBack }) => (
  <div style={{ position: "relative", width: "100%", height: "100%", background: "#000", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <div className="back-btn" onClick={onBack} style={{ left: 20 }}><Icons.Back /></div>
    <div style={{ textAlign: "center", maxWidth: 560 }}>
      <img src={video.thumbnail} alt="" style={{ width: "100%", height: 260, objectFit: "cover", borderRadius: 12, marginBottom: 24, opacity: 0.45 }} />
      <div style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, marginBottom: 8 }}>{video.title}</div>
      <div style={{ color: "var(--text-muted)", fontSize: 14, marginBottom: 32 }}>Video player would render here on the Android TV device</div>
      <div style={{ width: "100%", height: 4, background: "var(--bg-card)", borderRadius: 2, margin: "0 auto", overflow: "hidden" }}><div style={{ width: "35%", height: "100%", background: "var(--accent)", borderRadius: 2 }} /></div>
      <div style={{ display: "flex", justifyContent: "space-between", width: "100%", margin: "8px auto 0", fontSize: 12, color: "var(--text-muted)" }}><span>08:24</span><span>{video.duration}</span></div>
    </div>
  </div>
);

const ProfileScreen = () => {
  const menuItems = ["Subscription & Plans", "Watchlist", "Viewing History", "Change Password", "Billing Address", "Contact Support", "Terms & Conditions", "Privacy Policy", "About SoComOTT"];
  return (
    <div className="profile-screen animate-in">
      <div className="profile-header"><div className="profile-avatar-large">MJ</div><div><div className="profile-name">Michael Jensen</div><div className="profile-email">m.jensen@enterprise.com</div></div></div>
      <div className="profile-menu">{menuItems.map((item, i) => (<div key={i} className="profile-menu-item"><span>{item}</span><span className="arrow">›</span></div>))}</div>
      <div style={{ maxWidth: 500, marginTop: 16 }}><div className="profile-menu-item" style={{ background: "rgba(59,130,246,0.1)", color: "var(--accent)" }}><span style={{ fontWeight: 600 }}>Sign Out</span><span className="arrow" style={{ color: "var(--accent)" }}>›</span></div></div>
    </div>
  );
};

const SettingsScreen = () => {
  const [autoplay, setAutoplay] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [hd, setHd] = useState(true);
  const Toggle = ({ on, onToggle }) => (<div className={`toggle-track ${on ? "on" : ""}`} onClick={onToggle}><div className="toggle-thumb" /></div>);
  return (
    <div className="settings-screen animate-in">
      <div className="section-title" style={{ marginBottom: 32, fontSize: 22 }}>Settings</div>
      <div className="settings-section"><div className="settings-section-title">Playback</div><div className="settings-item"><span>Autoplay Next Episode</span><Toggle on={autoplay} onToggle={() => setAutoplay(!autoplay)} /></div><div className="settings-item"><span>HD Streaming</span><Toggle on={hd} onToggle={() => setHd(!hd)} /></div><div className="settings-item"><span>Preferred Language</span><span style={{ color: "var(--text-muted)" }}>English ›</span></div></div>
      <div className="settings-section"><div className="settings-section-title">Notifications</div><div className="settings-item"><span>Push Notifications</span><Toggle on={notifications} onToggle={() => setNotifications(!notifications)} /></div></div>
      <div className="settings-section"><div className="settings-section-title">About</div><div className="settings-item"><span>Version</span><span style={{ color: "var(--text-muted)" }}>1.0.0</span></div><div className="settings-item"><span>Terms & Conditions</span><span style={{ color: "var(--text-muted)" }}>›</span></div><div className="settings-item"><span>Privacy Policy</span><span style={{ color: "var(--text-muted)" }}>›</span></div></div>
    </div>
  );
};

const LoginScreen = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return (
    <div className="login-screen"><div className="login-card animate-in"><div className="login-logo">SOCOM · OTT</div><div className="login-title">Welcome Back</div><div className="login-subtitle">Sign in to access your enterprise account</div>
      <div className="form-group"><label className="form-label">Work Email</label><input className="form-input" type="email" placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
      <div className="form-group"><label className="form-label">Password</label><input className="form-input" type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} /></div>
      <button className="btn-login" onClick={onLogin}>Sign In</button>
      <div className="login-footer"><span style={{ marginRight: 8 }}>Need an account?</span><a>Sign Up</a><div style={{ marginTop: 8 }}><a>Forgot Password?</a></div></div>
    </div></div>
  );
};

// ─── Main App ───
const TABS = [
  { id: "home", label: "Home", icon: Icons.Home },
  { id: "videos", label: "Videos", icon: Icons.Videos },
  { id: "search", label: "Search", icon: Icons.Search },
  { id: "categories", label: "Channels", icon: Icons.Categories },
  { id: "profile", label: "Profile", icon: Icons.Profile },
  { id: "settings", label: "Settings", icon: Icons.Settings },
];

export default function SoComOTTApp() {
  const [activeTab, setActiveTab] = useState("home");
  const [sidebarExpanded, setSidebarExpanded] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [screen, setScreen] = useState("main");

  const handleVideoClick = (video) => { setSelectedVideo(video); setScreen("detail"); };
  const handleBack = () => { if (screen === "player") { setScreen("detail"); setPlaying(false); } else if (screen === "detail") { setScreen("main"); setSelectedVideo(null); } else if (screen === "login") { setScreen("main"); } };
  const handlePlay = () => { if (!isLoggedIn) { setScreen("login"); return; } setPlaying(true); setScreen("player"); };

  const renderContent = () => {
    if (screen === "login") return <LoginScreen onLogin={() => { setIsLoggedIn(true); setScreen("main"); }} />;
    if (screen === "player" && selectedVideo) return <PlayerScreen video={selectedVideo} onBack={handleBack} />;
    if (screen === "detail" && selectedVideo) return <DetailScreen video={selectedVideo} onBack={handleBack} onPlay={handlePlay} />;
    switch (activeTab) {
      case "home": return <HomeScreen onVideoClick={handleVideoClick} />;
      case "videos": return (<div><div style={{ padding: "32px 48px 0" }}><div className="section-title" style={{ fontSize: 22, marginBottom: 4 }}>Video Library</div><div style={{ color: "var(--text-muted)", fontSize: 14, marginBottom: 24 }}>Browse all business courses, webinars, and masterclasses</div></div>{SECTIONS.map((s) => <ContentRail key={s.id} section={s} onVideoClick={handleVideoClick} />)}</div>);
      case "search": return <SearchScreen onVideoClick={handleVideoClick} />;
      case "categories": return (<div className="animate-in" style={{ padding: "32px 48px" }}><div className="section-title" style={{ fontSize: 22, marginBottom: 24 }}>Network Channels</div><div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>{MOCK_CATEGORIES.map((c) => (<div key={c.id} className="category-card-tv" style={{ flex: "none", height: 160 }}><img src={c.thumbnail} alt={c.name} /><div className="category-card-name">{c.name}</div></div>))}</div><div className="section-title" style={{ fontSize: 22, margin: "40px 0 24px" }}>SoCom Business Advisors</div><div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 20 }}>{MOCK_ADVISORS.map((a) => (<div key={a.id} className="advisor-card-tv"><div className="advisor-avatar"><img src={a.thumbnail} alt={a.name} /></div><div className="advisor-name">{a.name}</div><div className="advisor-role">{a.role}</div></div>))}</div></div>);
      case "profile": return isLoggedIn ? <ProfileScreen /> : <LoginScreen onLogin={() => setIsLoggedIn(true)} />;
      case "settings": return <SettingsScreen />;
      default: return null;
    }
  };

  return (
    <><style>{CSS}</style>
      <div className="tv-app">
        <div className={`tv-sidebar ${sidebarExpanded ? "expanded" : ""}`} onMouseEnter={() => setSidebarExpanded(true)} onMouseLeave={() => setSidebarExpanded(false)}>
          <div className="logo">{sidebarExpanded ? "SOCOM·OTT" : "S"}</div>
          <div className="sidebar-nav">{TABS.map((tab) => { const Icon = tab.icon; return (<div key={tab.id} className={`sidebar-item ${activeTab === tab.id && screen === "main" ? "active" : ""}`} onClick={() => { setActiveTab(tab.id); setScreen("main"); setSelectedVideo(null); }}><Icon /><span className="sidebar-label">{tab.label}</span></div>); })}</div>
        </div>
        <div className="tv-main">{renderContent()}</div>
      </div>
    </>
  );
}
