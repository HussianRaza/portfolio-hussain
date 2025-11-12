// data/portfolioData.js

/**
 * Static data definitions for navigation and project content.
 * This separates content from presentation logic.
 */

export const NAV_ITEMS = [
  { name: 'Home', href: '#home', icon: 'Home' },
  { name: 'About', href: '#about', icon: 'User' },
  { name: 'Projects', href: '#projects', icon: 'Code' },
  { name: 'Contact', href: '#contact', icon: 'Mail' },
];

export const PROJECTS = [
  {
    id: 1,
    title: 'Jamming App',
    description:
      'A React-based music application that integrates the Spotify API, allowing users to search tracks and add them directly to their playlists.',
    tags: ['React', 'Spotify API', 'JavaScript', 'OAuth'],
  },
  {
    id: 2,
    title: 'Mini Reddit',
    description:
      'A minimalistic Reddit clone that fetches and displays live Reddit posts using the Reddit API, showcasing trending topics and discussions.',
    tags: ['React', 'Reddit API', 'REST API', 'Tailwind CSS'],
  },
  {
    id: 3,
    title: 'AI Eyes',
    description:
      'An intelligent vision system built with YOLO for real-time object detection and distance estimation, featuring PKR currency recognition and audio feedback.',
    tags: ['Python', 'YOLOv8', 'OpenCV', 'Text-to-Speech', 'Ultralytics'],
  },
  {
    id: 4,
    title: 'AI Job Recommender',
    description:
      'A job recommendation system that extracts text from CVs, analyzes skills, and suggests relevant job opportunities using NLP techniques.',
    tags: ['Python', 'NLP', 'OCR', 'Scikit-learn', 'FastAPI'],
  },
];
