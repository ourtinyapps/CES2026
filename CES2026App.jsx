import React, { useState, useMemo } from 'react';
import { Calendar, MapPin, Clock, Filter, List, Grid, Info, ChevronRight, Star, Shield, Cpu, Activity, Users, Globe, Search, Map, UserCheck, MessageSquare, BookOpen, Bus, Wifi, ArrowRight, Zap, Menu, ExternalLink } from 'lucide-react';

// --- DATA SOURCE: SCHEDULE (FULL 94 EVENTS) ---
const SCHEDULE_DATA = [
  // MONDAY JAN 5
  { id: 1, title: "CTA Foundation Health Innovation Challenge", location: "Venetian Expo, Hall G", time: "8:30 AM", date: "2026-01-05", day: "Mon, Jan 5", type: "narrow", topics: ["Digital Health", "Innovation"] },
  { id: 2, title: "Bucket Robotics Power Session", location: "Mandalay Bay, Level 3, Palm A", time: "10:00 AM", date: "2026-01-05", day: "Mon, Jan 5", type: "broad", topics: ["Robotics"] },
  { id: 3, title: "Transforming Industries with Physical AI", location: "LVCC, West Level 2, Waba", time: "1:00 PM", date: "2026-01-05", day: "Mon, Jan 5", type: "broad", topics: ["AI", "Future of Work"] },
  { id: 4, title: "Future-Ready: Shaping the Workforce in the AI Era", location: "LVCC, West Level 2, Waef", time: "1:00 PM", date: "2026-01-05", day: "Mon, Jan 5", type: "broad", topics: ["AI", "Future of Work"] },
  { id: 5, title: "Supercharge Your Business with Agentic AI", location: "LVCC, West Level 2, Waef", time: "2:00 PM", date: "2026-01-05", day: "Mon, Jan 5", type: "broad", topics: ["AI", "Enterprise"] },
  { id: 6, title: "Driving Trust and Innovation in Connected Health with Standards", location: "LVCC, West Level 2, Waba", time: "3:00 PM", date: "2026-01-05", day: "Mon, Jan 5", type: "narrow", topics: ["Digital Health", "Standards"] },
  { id: 7, title: "Building the Enterprise AI Blueprint", location: "LVCC, West Level 2, Waba", time: "4:00 PM", date: "2026-01-05", day: "Mon, Jan 5", type: "broad", topics: ["AI", "Enterprise"] },
  { id: 8, title: "Accessibility & AgeTech (Networking)", location: "Venetian, Level 2 Lobby", time: "6:30 PM", date: "2026-01-05", day: "Mon, Jan 5", type: "broad", topics: ["Innovation For All"] },

  // TUESDAY JAN 6
  { id: 9, title: "Siemens Keynote (AI & Automation)", location: "Venetian, Level 5, Palazzo Ballroom", time: "8:30 AM", date: "2026-01-06", day: "Tue, Jan 6", type: "broad", topics: ["AI", "Enterprise"] },
  { id: 10, title: "Innovating for Women's Health: Closing Gaps to unlock $1T Market", location: "Venetian, Level 4, Marcello 4404", time: "9:00 AM", date: "2026-01-06", day: "Tue, Jan 6", type: "narrow", topics: ["Digital Health", "Women's Health Tech"] },
  { id: 11, title: "Automotive AI 2 Unleashing New Possibilities", location: "LVCC, West Level 2, WP[", time: "9:00 AM", date: "2026-01-06", day: "Tue, Jan 6", type: "broad", topics: ["AI", "Vehicle Tech"] },
  { id: 12, title: "Solving Agentic AI's Hardest Problems (Intel)", location: "LVCC, West Level 2, WP[f", time: "9:00 AM", date: "2026-01-06", day: "Tue, Jan 6", type: "broad", topics: ["AI"] },
  { id: 13, title: "AgeTech Collaborative from AARP (Booth Open Daily)", location: "Venetian Expo, Level 2, Halls A-D", time: "10:00 AM", date: "2026-01-06", day: "Tue, Jan 6", type: "narrow", topics: ["Digital Health", "Longevity"] },
  { id: 14, title: "The GLP-1 Effect: Women Shaping the Future of Health", location: "Venetian, Level 4, Marcello 4404", time: "10:50 AM", date: "2026-01-06", day: "Tue, Jan 6", type: "narrow", topics: ["Biotech", "Digital Health", "Women's Health"] },
  { id: 15, title: "Next-Gen Biomarkers for Better Health", location: "Venetian Expo, Level 2, Halls A-D", time: "11:00 AM", date: "2026-01-06", day: "Tue, Jan 6", type: "narrow", topics: ["Digital Health", "Longevity"] },
  { id: 16, title: "Insights to Action: The Power of Biowearables", location: "Venetian, Level 4, Marcello 4404", time: "12:40 PM", date: "2026-01-06", day: "Tue, Jan 6", type: "narrow", topics: ["Digital Health", "Wearables"] },
  { id: 17, title: "Connected Communities: How AI Powers the Next Era", location: "LVCC, North Level 2, NPa[", time: "1:00 PM", date: "2026-01-06", day: "Tue, Jan 6", type: "broad", topics: ["AI", "Smart Communities"] },
  { id: 18, title: "Intelligence Through Motion: AI Takes Physical Form", location: "LVCC, West Level 2, WP[f", time: "1:00 PM", date: "2026-01-06", day: "Tue, Jan 6", type: "broad", topics: ["AI", "Robotics"] },
  { id: 19, title: "Medicine at the Final Frontier: Innovations for Space and Earth", location: "Venetian, Level 4, Marcello 4404", time: "1:35 PM", date: "2026-01-06", day: "Tue, Jan 6", type: "narrow", topics: ["Digital Health", "Space Tech"] },
  { id: 20, title: "Patient Voices First: Partnering for Startup Success", location: "Venetian Expo, Level 1, Hall G", time: "1:50 PM", date: "2026-01-06", day: "Tue, Jan 6", type: "narrow", topics: ["Digital Health", "Startups"] },
  { id: 21, title: "Immersive Healthcare - How US Veterans Are Succeeding with XR", location: "Venetian Expo, Level 2, Accessibility Stage", time: "2:10 PM", date: "2026-01-06", day: "Tue, Jan 6", type: "narrow", topics: ["Accessibility", "Digital Health"] },
  { id: 22, title: "The Road Ahead for Automotive Cybersecurity", location: "LVCC, West Level 2, WP[", time: "2:00 PM", date: "2026-01-06", day: "Tue, Jan 6", type: "broad", topics: ["AI", "Cybersecurity"] },
  { id: 23, title: "AI and the Workforce: Adaptation, Automation", location: "LVCC, North Level 2, NPQR", time: "2:00 PM", date: "2026-01-06", day: "Tue, Jan 6", type: "broad", topics: ["AI", "Future of Work"] },
  { id: 24, title: "AI at Work: Automation and Intelligence Power Industry", location: "LVCC, West Level 2, WP[f", time: "2:00 PM", date: "2026-01-06", day: "Tue, Jan 6", type: "broad", topics: ["AI", "Robotics"] },
  { id: 25, title: "Women in Tech Q&A 2", location: "LVCC, Grand Lobby, CTA Stage", time: "2:00 PM", date: "2026-01-06", day: "Tue, Jan 6", type: "broad", topics: ["Innovation For All"] },
  { id: 26, title: "Investing in Wellness: Trillions Saved, Healthier Futures", location: "Venetian, Level 4, Marcello 4404", time: "2:30 PM", date: "2026-01-06", day: "Tue, Jan 6", type: "narrow", topics: ["Digital Health"] },
  { id: 27, title: "Innovations Transforming Women's Health", location: "Venetian Expo, Level 2, Halls A-D", time: "3:00 PM", date: "2026-01-06", day: "Tue, Jan 6", type: "narrow", topics: ["Digital Health", "Longevity"] },
  { id: 28, title: "AI at Work: Turning Hype into Hard ROI", location: "ARIA, Level 1, Joshua 9", time: "3:00 PM", date: "2026-01-06", day: "Tue, Jan 6", type: "broad", topics: ["AI", "Future of Work"] },
  { id: 29, title: "Access & Opportunity: Reimagining Work for Everyone", location: "Venetian Expo, Level 2, Accessibility Stage", time: "3:00 PM", date: "2026-01-06", day: "Tue, Jan 6", type: "broad", topics: ["Future of Work", "Accessibility"] },
  { id: 30, title: "Next-Gen Skills: Preparing Students for Tomorrow’s Tech", location: "LVCC, Grand Lobby, CTA Stage", time: "3:00 PM", date: "2026-01-06", day: "Tue, Jan 6", type: "broad", topics: ["Future of Work", "Innovation For All"] },
  { id: 31, title: "Reimagining Manufacturing: Unlocking Value with Agentic AI", location: "LVCC, West Level 2, WP[f", time: "3:00 PM", date: "2026-01-06", day: "Tue, Jan 6", type: "broad", topics: ["AI", "Robotics"] },
  { id: 32, title: "Liveable Tech: Trustworthy Automation in Connected Health", location: "Venetian, Level 4, Marcello 4405", time: "3:30 PM", date: "2026-01-06", day: "Tue, Jan 6", type: "narrow", topics: ["Digital Health"] },
  { id: 33, title: "Advancing Human Security in Connected Communities", location: "LVCC, North Level 2, NPa[", time: "4:00 PM", date: "2026-01-06", day: "Tue, Jan 6", type: "broad", topics: ["Smart Communities"] },

  // WEDNESDAY JAN 7
  { id: 34, title: "Unlocking the Power of AI to Transform Mental Health Care", location: "Venetian, Level 4, Lando 4304", time: "9:00 AM", date: "2026-01-07", day: "Wed, Jan 7", type: "narrow", topics: ["AI", "Digital Health"] },
  { id: 35, title: "LoRaWAN in Action: Turning IoT into Reality", location: "LVCC, North Level 2, N_ef", time: "9:00 AM", date: "2026-01-07", day: "Wed, Jan 7", type: "narrow", topics: ["IoT/Sensors", "Next G"] },
  { id: 36, title: "Precision Meets Performance: Industrial Robotics", location: "LVCC, West Level 2, W_`d", time: "9:00 AM", date: "2026-01-07", day: "Wed, Jan 7", type: "broad", topics: ["Robotics"] },
  { id: 37, title: "Tech-Driven Nutrition: Innovation for Consumer Wellness", location: "Venetian Expo, Level 1, Hall G", time: "9:20 AM", date: "2026-01-07", day: "Wed, Jan 7", type: "narrow", topics: ["Digital Health", "Startups"] },
  { id: 38, title: "Always On: How Continuous Health Data is Transforming Care", location: "LVCC, West Level 2, W_n_", time: "10:00 AM", date: "2026-01-07", day: "Wed, Jan 7", type: "narrow", topics: ["Digital Health", "Research"] },
  { id: 39, title: "Real-World ROI: Monetizing LoRaWAN Today", location: "LVCC, North Level 2, N_ef", time: "10:00 AM", date: "2026-01-07", day: "Wed, Jan 7", type: "narrow", topics: ["IoT/Sensors", "Next G"] },
  { id: 40, title: "Fueling Innovation: Ecosystems That Empower Startups (AgeTech)", location: "Venetian, Level 4, Marcello 4404", time: "10:00 AM", date: "2026-01-07", day: "Wed, Jan 7", type: "narrow", topics: ["Digital Health", "Longevity"] },
  { id: 41, title: "Youth Mental Health: Helping a Generation Thrive in a Digital World", location: "Venetian, Level 4, Lando 4304", time: "10:00 AM", date: "2026-01-07", day: "Wed, Jan 7", type: "narrow", topics: ["Digital Health", "Research"] },
  { id: 42, title: "Super Strategies for AI Enterprises (PwC)", location: "Fontainebleau, Level 4, Azure Ballroom", time: "10:00 AM", date: "2026-01-07", day: "Wed, Jan 7", type: "broad", topics: ["AI", "Enterprise"] },
  { id: 43, title: "Not Quite Human: How Humanoids Are Changing Work", location: "LVCC, West Level 2, W_`d", time: "10:00 AM", date: "2026-01-07", day: "Wed, Jan 7", type: "broad", topics: ["AI", "Robotics"] },
  { id: 44, title: "Innovation For All Curated Conversations", location: "By Invitation Only", time: "10:00 AM", date: "2026-01-07", day: "Wed, Jan 7", type: "broad", topics: ["Innovation For All"] },
  { id: 45, title: "Physical AI and the Big Bang of General Robotics", location: "Fontainebleau, Level 4, Azure Ballroom", time: "10:30 AM", date: "2026-01-07", day: "Wed, Jan 7", type: "broad", topics: ["AI"] },
  { id: 46, title: "LoRaWAN at Scale: Global Innovation and the Future of IoT Connectivity", location: "LVCC, North Level 2, N_ef", time: "11:00 AM", date: "2026-01-07", day: "Wed, Jan 7", type: "narrow", topics: ["IoT/Sensors", "Next G"] },
  { id: 47, title: "Tech with Intention: Designing the Future of Aging", location: "Venetian, Level 4, Marcello 4404", time: "12:00 PM", date: "2026-01-07", day: "Wed, Jan 7", type: "narrow", topics: ["Digital Health", "Longevity"] },
  { id: 48, title: "From static apps to living, adaptive care with Human-AI interaction Models", location: "Venetian, Level 3, Lido 3105", time: "12:10 PM", date: "2026-01-07", day: "Wed, Jan 7", type: "narrow", topics: ["Digital Health", "AI"] },
  { id: 49, title: "Four Futures of AI: Culture Meets Technology", location: "Fontainebleau, Level 4, Azure Ballroom", time: "12:30 PM", date: "2026-01-07", day: "Wed, Jan 7", type: "broad", topics: ["AI"] },
  { id: 50, title: "Meet The RoboStore: The Next Wave of Food Kiosks", location: "Venetian, Level 4, Lando 4302", time: "1:00 PM", date: "2026-01-07", day: "Wed, Jan 7", type: "narrow", topics: ["Food Tech", "IoT/Sensors"] },
  { id: 51, title: "Inside the AI-Native Enterprise", location: "Fontainebleau, Level 4, Azure Ballroom", time: "1:00 PM", date: "2026-01-07", day: "Wed, Jan 7", type: "broad", topics: ["AI", "Enterprise"] },
  { id: 52, title: "Work Rewired: The Next Tech Revolution", location: "LVCC, Grand Lobby, CTA Stage", time: "1:00 PM", date: "2026-01-07", day: "Wed, Jan 7", type: "broad", topics: ["Future of Work", "Innovation For All"] },
  { id: 53, title: "Consumer experience transformation in the age of agentic AI", location: "Venetian, Level 3, Lido 3105", time: "1:00 PM", date: "2026-01-07", day: "Wed, Jan 7", type: "broad", topics: ["AI"] },
  { id: 54, title: "Agentic AI in Health Care: Beyond the Hype", location: "Venetian, Level 4, Marcello 4404", time: "2:00 PM", date: "2026-01-07", day: "Wed, Jan 7", type: "narrow", topics: ["AI", "Digital Health"] },
  { id: 55, title: "Observing the Earth in New Ways with AI", location: "LVCC, West Level 2, W_`d", time: "2:00 PM", date: "2026-01-07", day: "Wed, Jan 7", type: "broad", topics: ["AI", "Space Tech"] },
  { id: 56, title: "Is Your Health Data Safe?", location: "Venetian, Level 4, Marcello 4404", time: "3:00 PM", date: "2026-01-07", day: "Wed, Jan 7", type: "narrow", topics: ["Cybersecurity", "Digital Health"] },
  { id: 57, title: "AI-Powered Workflows: Transforming Frontline Operations", location: "Fontainebleau, Level 4, Azure Ballroom", time: "3:00 PM", date: "2026-01-07", day: "Wed, Jan 7", type: "broad", topics: ["AI"] },
  { id: 58, title: "The Rising Influence of Tech Giants in Healthcare", location: "Venetian, Level 4, Marcello 4404", time: "4:00 PM", date: "2026-01-07", day: "Wed, Jan 7", type: "narrow", topics: ["Digital Health"] },
  { id: 59, title: "From Brainwaves to Blood Sugar: How Next-Gen Tech Shapes Diets", location: "Venetian, Level 4, Lando 4302", time: "4:00 PM", date: "2026-01-07", day: "Wed, Jan 7", type: "narrow", topics: ["Digital Health", "Food Tech"] },
  { id: 60, title: "Resilient AI: Building Models for the People", location: "Unknown Location (Foundry Stages)", time: "4:00 PM", date: "2026-01-07", day: "Wed, Jan 7", type: "broad", topics: ["AI"] },

  // THURSDAY JAN 8
  { id: 61, title: "Next-Gen Diagnostics: A New Era of Early Detection", location: "Venetian, Level 4, Marcello 4404", time: "9:00 AM", date: "2026-01-08", day: "Thu, Jan 8", type: "narrow", topics: ["Digital Health"] },
  { id: 62, title: "Wearables: AI Superpowers", location: "Venetian, Lando 4302", time: "9:00 AM", date: "2026-01-08", day: "Thu, Jan 8", type: "narrow", topics: ["Wearables"] },
  { id: 63, title: "Unlocking AI Transformation: From Devices to Culture", location: "Fontainebleau, Level 4, Azure Ballroom", time: "9:00 AM", date: "2026-01-08", day: "Thu, Jan 8", type: "broad", topics: ["AI"] },
  { id: 64, title: "From Hands Off to Eyes Off: The Race to Level 4 Automation", location: "LVCC, West Level 2, WQRS", time: "9:00 AM", date: "2026-01-08", day: "Thu, Jan 8", type: "broad", topics: ["AI", "Vehicle Tech"] },
  { id: 65, title: "The Sensor Revolution: Wearables Driving Precision Medicine", location: "Venetian, Level 4, Marcello 4404", time: "10:00 AM", date: "2026-01-08", day: "Thu, Jan 8", type: "narrow", topics: ["Digital Health", "Wearables"] },
  { id: 66, title: "Agents Among Us: Architecting the Future of Work", location: "Fontainebleau, Level 4, Azure Ballroom", time: "10:00 AM", date: "2026-01-08", day: "Thu, Jan 8", type: "broad", topics: ["Future of Work", "AI"] },
  { id: 67, title: "Innovation For All Curated Conversations", location: "By Invitation Only", time: "10:00 AM", date: "2026-01-08", day: "Thu, Jan 8", type: "broad", topics: ["Innovation For All"] },
  { id: 68, title: "AI-Powered Evolution: Transforming Product Lifecycle", location: "LVCC, North Level 2, NQaR", time: "10:00 AM", date: "2026-01-08", day: "Thu, Jan 8", type: "broad", topics: ["AI", "Sourcing"] },
  { id: 69, title: "The Big Shift to Hospital at Home", location: "Venetian Expo, Level 2, Halls AhD", time: "11:00 AM", date: "2026-01-08", day: "Thu, Jan 8", type: "narrow", topics: ["Digital Health", "Longevity"] },
  { id: 70, title: "Drug Discovery Disrupted: Tech That's Changing the Game", location: "Venetian, Level 4, Marcello 4404", time: "11:00 AM", date: "2026-01-08", day: "Thu, Jan 8", type: "narrow", topics: ["AI", "Digital Health"] },
  { id: 71, title: "Biohacking: Rings, Glasses, Earbuds", location: "Venetian, Lando 4302", time: "11:00 AM", date: "2026-01-08", day: "Thu, Jan 8", type: "narrow", topics: ["Wearables"] },
  { id: 72, title: "Smarter Shopping: AI Agents Powering Innovation", location: "Fontainebleau, Level 4, Azure Ballroom", time: "12:00 PM", date: "2026-01-08", day: "Thu, Jan 8", type: "broad", topics: ["AI", "Retail"] },
  { id: 73, title: "Robots Among Us: Welcome to the Age of Humanoids", location: "Fontainebleau, Level 4, Azure Ballroom", time: "12:30 PM", date: "2026-01-08", day: "Thu, Jan 8", type: "broad", topics: ["AI", "Robotics"] },
  { id: 74, title: "Home Is Where the Health Is", location: "Venetian, Level 4, Marcello 4404", time: "1:00 PM", date: "2026-01-08", day: "Thu, Jan 8", type: "narrow", topics: ["Digital Health", "IoT/Sensors"] },
  { id: 75, title: "Agentic AI: Revolutionizing Consumer Electronics", location: "Fontainebleau, Level 4, Azure Ballroom", time: "1:00 PM", date: "2026-01-08", day: "Thu, Jan 8", type: "broad", topics: ["AI"] },
  { id: 76, title: "Driven by AI: Smarter, Safer, Faster Vehicle Manufacturing", location: "LVCC, West Level 2, WQRS", time: "1:00 PM", date: "2026-01-08", day: "Thu, Jan 8", type: "broad", topics: ["AI", "Manufacturing"] },
  { id: 77, title: "Cybersecurity: New Selling Point in Connected Devices?", location: "LVCC, North Level 2, NQaR", time: "1:00 PM", date: "2026-01-08", day: "Thu, Jan 8", type: "broad", topics: ["Cybersecurity"] },
  { id: 78, title: "Uplifting Robots for Independent Living", location: "Venetian Expo, Level 2, Halls AhD", time: "2:00 PM", date: "2026-01-08", day: "Thu, Jan 8", type: "narrow", topics: ["Digital Health", "Robotics"] },
  { id: 79, title: "Longevity Tech: Hype, Hope, or Here to Stay?", location: "Venetian, Level 4, Marcello 4404", time: "2:00 PM", date: "2026-01-08", day: "Thu, Jan 8", type: "narrow", topics: ["Digital Health", "Longevity"] },
  { id: 80, title: "Ultra Low-Power Connectivity Standards Unlock Consumers' Future", location: "LVCC, North Level 2, NQZ[", time: "2:00 PM", date: "2026-01-08", day: "Thu, Jan 8", type: "narrow", topics: ["IoT/Sensors", "Standards"] },
  { id: 81, title: "Staying Ahead in the Data Defense Game", location: "LVCC, North Level 2, NQaR", time: "2:00 PM", date: "2026-01-08", day: "Thu, Jan 8", type: "broad", topics: ["AI", "Cybersecurity"] },
  { id: 82, title: "Will Robots Save Us? (Surgical/Caregiving)", location: "Venetian, Level 4, Marcello 4404", time: "3:00 PM", date: "2026-01-08", day: "Thu, Jan 8", type: "narrow", topics: ["Digital Health", "Robotics"] },
  { id: 83, title: "Mapping What's Possible With AI", location: "Fontainebleau, Level 4, Azure Ballroom", time: "3:00 PM", date: "2026-01-08", day: "Thu, Jan 8", type: "broad", topics: ["AI"] },
  { id: 84, title: "Connected, Secure, and Sustainable Smart Communities", location: "LVCC, North Level 2, NQZ[", time: "3:00 PM", date: "2026-01-08", day: "Thu, Jan 8", type: "broad", topics: ["Smart Communities", "Security"] },
  { id: 85, title: "Bridging the Opportunity Gap for Underserved Populations", location: "LVCC, West Level 2, WQrQ", time: "3:00 PM", date: "2026-01-08", day: "Thu, Jan 8", type: "broad", topics: ["Innovation For All"] },
  { id: 86, title: "Backing Bold Ideas: Expanding Access to Entrepreneurship", location: "Venetian Expo, Level 1, Hall G", time: "3:20 PM", date: "2026-01-08", day: "Thu, Jan 8", type: "broad", topics: ["Innovation For All"] },
  { id: 87, title: "AI and Aging: Designing for Longevity and Personalization", location: "Fontainebleau, Level 4, Azure Ballroom", time: "3:30 PM", date: "2026-01-08", day: "Thu, Jan 8", type: "narrow", topics: ["Digital Health"] },
  { id: 88, title: "Quantum Leap: Computing's Next Frontier in Health", location: "Venetian, Level 4, Marcello 4404", time: "4:00 PM", date: "2026-01-08", day: "Thu, Jan 8", type: "narrow", topics: ["Digital Health", "Quantum"] },
  { id: 89, title: "Masterclass: AI Prompt Engineering", location: "Venetian Expo, Level 1, Hall G", time: "4:00 PM", date: "2026-01-08", day: "Thu, Jan 8", type: "broad", topics: ["AI", "Innovation For All"] },

  // FRIDAY JAN 9
  { id: 90, title: "Introduction to AI Strategy for Any Business", location: "LVCC, North Level 2, NOUV", time: "9:00 AM", date: "2026-01-09", day: "Fri, Jan 9", type: "broad", topics: ["AI"] },
  { id: 91, title: "Beyond Brainstorming: Creative Thinking for the AI Era", location: "LVCC, North Level 2, NOPQ", time: "10:15 AM", date: "2026-01-09", day: "Fri, Jan 9", type: "broad", topics: ["AI"] },
  { id: 92, title: "AI Implementation Strategy for Any Business", location: "LVCC, North Level 2, NOUV", time: "10:15 AM", date: "2026-01-09", day: "Fri, Jan 9", type: "broad", topics: ["AI"] },
  { id: 93, title: "AI You Can Trust: The Adoption Checklist", location: "LVCC, North Level 2, NOUV", time: "11:30 AM", date: "2026-01-09", day: "Fri, Jan 9", type: "broad", topics: ["AI"] },
  { id: 94, title: "Introduction to Prompt Engineering", location: "LVCC, North Level 2, NOPQ", time: "11:30 AM", date: "2026-01-09", day: "Fri, Jan 9", type: "broad", topics: ["AI"] },
];

const EXHIBITS_DATA = [
  // GIANTS & ANCHORS
  { id: 101, name: "Abbott", location: "LVCC North Hall #8713", category: "Giants & Anchors", desc: "Biowearables, Continuous Glucose Monitoring (Lingo), and consumer medical devices.", tags: ["Digital Health", "Biotech"] },
  { id: 102, name: "Samsung Health", location: "LVCC Central Hall #15803", category: "Giants & Anchors", desc: "Galaxy Ring, Energy Score, Sleep AI, and Galaxy Watch 8 ecosystem.", tags: ["Wearables", "AI"] },
  { id: 103, name: "Garmin", location: "LVCC West Hall #3453", category: "Giants & Anchors", desc: "Fenix 8 Pro (MicroLED), Venu 4, and new advanced sleep/body battery metrics.", tags: ["Wearables", "Fitness"] },
  { id: 104, name: "Withings", location: "Venetian Expo, Halls A-D", category: "Giants & Anchors", desc: "ScanWatch Nova, BeamO 4-in-1 checkup device, and connected scales.", tags: ["Digital Health", "IoT"] },
  { id: 105, name: "Oura", location: "Venetian Campus (TBD)", category: "Giants & Anchors", desc: "Oura Ring 4 demos, new Resilience and Stress detection features.", tags: ["Wearables", "Wellness"] },
  { id: 106, name: "Bosch", location: "LVCC Central Hall #16203", category: "Giants & Anchors", desc: "Connected health sensors and IoT infrastructure for medical devices.", tags: ["IoT", "Sensors"] },
  { id: 107, name: "Sleep Number", location: "LVCC North Hall", category: "Giants & Anchors", desc: "Next-Gen Smart Beds: Research-grade sensors detecting insomnia and sleep apnea.", tags: ["IoT", "Sleep Tech"] },
  { id: 108, name: "Omron Healthcare", location: "Venetian Expo", category: "Giants & Anchors", desc: "Going for Zero: Wearable blood pressure monitors and EKG tech.", tags: ["Digital Health", "Heart Health"] },

  // INNOVATION LEADERS
  { id: 201, name: "Naqi Logix", location: "Venetian Level 2", category: "Innovation Leaders", desc: "Naqi Neural Earbuds: Hands-free device control via facial gestures & brainwaves.", tags: ["Wearables", "Accessibility", "Innovation Award"] },
  { id: 202, name: "Ceragem", location: "Venetian Halls A-D", category: "Innovation Leaders", desc: "Home Therapy Booth 2.0: AI-driven private wellness home healthcare station.", tags: ["Digital Health", "AI"] },
  { id: 203, name: "Movano Health", location: "Venetian Halls A-D", category: "Innovation Leaders", desc: "Evie Ring: Medical-grade smart ring designed specifically for women's health.", tags: ["Wearables", "Women's Health"] },
  { id: 204, name: "NuraLogix", location: "Venetian Expo", category: "Innovation Leaders", desc: "Anura: Contactless health vitals scanning using video/camera technology.", tags: ["AI", "Digital Health"] },
  { id: 205, name: "EssilorLuxottica", location: "Venetian Expo", category: "Innovation Leaders", desc: "Nuance Audio: Glasses with invisible built-in OTC hearing aid technology.", tags: ["Wearables", "Audio", "Accessibility"] },
  { id: 206, name: "Baracoda", location: "Venetian Expo (Health)", category: "Innovation Leaders", desc: "BMind Smart Mirror (Mental Health AI) and Kolibree Kids (AI toothbrush).", tags: ["Mental Health", "IoT"] },
  { id: 207, name: "Agility Robotics", location: "Fontainebleau / Venetian", category: "Innovation Leaders", desc: "Digit: Bipedal humanoid robot demos focused on logistics and future of work.", tags: ["Robotics", "Humanoids"] },

  // IOT & SENSORS
  { id: 301, name: "TDK", location: "LVCC Central Hall #15803", category: "IoT & Sensors", desc: "'In Everything, Better': Physical AI, medical sensors, and edge computing.", tags: ["IoT", "AI"] },
  { id: 302, name: "Kyocera", location: "LVCC West Hall #6501", category: "IoT & Sensors", desc: "Triple Lens AI depth sensors for autonomous tech and healthcare monitoring.", tags: ["Sensors", "AI"] },
];

const EXPERTS_DATA = [
  { id: 401, name: "Lisa Earnhardt", role: "EVP, Medical Devices", company: "Abbott", desc: "Leading the charge on biowearables (Lingo). Speaking on biowearable tech.", interest: "Digital Health" },
  { id: 402, name: "Tom Hale", role: "CEO", company: "Oura", desc: "Keynote speaker. The expert on smart ring form factors and personal health data agency.", interest: "Wearables" },
  { id: 403, name: "Dr. Michelle Tarver", role: "Director, Center for Devices", company: "FDA", desc: "Crucial contact for understanding the regulatory landscape of digital health tools.", interest: "Policy/Regulation" },
  { id: 404, name: "Jim O'Neill", role: "Deputy Secretary", company: "HHS", desc: "Discussing US administration priorities in accelerating digital health breakthroughs.", interest: "Policy" },
  { id: 405, name: "Deepu Talla", role: "VP of Robotics", company: "NVIDIA", desc: "Driving the 'Physical AI' revolution. Speaking on robotics and edge AI.", interest: "Robotics/AI" },
  { id: 406, name: "Pras Velagapudi", role: "CTO", company: "Agility Robotics", desc: "The technical mind behind Digit. Expert on humanoid robot deployment.", interest: "Robotics" },
  { id: 407, name: "Ranndy Kellogg", role: "CEO", company: "Omron Healthcare", desc: "Championing the 'Going for Zero' mission (zero heart attacks/strokes).", interest: "Digital Health" },
];

const RESOURCES_DATA = [
  { id: 501, name: "Digital Health Trends 2026", type: "Trend", desc: "1. Invisible Health Sensors: Miniaturized spectroscopy (trinamiX) & audio wearables. 2. Remote Monitoring 2.0: Withings BeamO (4-in-1 checkup) & continuous glucose rings. 3. Home Labs: Vivoo (at-home UTI tests) & diagnostic kits. 4. Mental Health: NuraLogix (contactless vitals) & DeepSleep tech." },
  { id: 502, name: "CES 2026 City View Map", type: "Link", url: "https://www.ces.tech/media/jtyhjhla/ces-2026-las-vegas-city-view-map.pdf", desc: "Official PDF map of all venue locations." },
  { id: 503, name: "Official Floor Plans", type: "Link", url: "https://exhibitors.ces.tech/8_0/floorplan/index.cfm", desc: "Interactive maps for LVCC and Venetian Expo halls." },
  { id: 504, name: "Digital Health Summit", type: "Link", url: "https://www.ces.tech/explore-ces/digital-health-summit/", desc: "Track details, partners, and networking events." },
  { id: 505, name: "Transportation Guide", type: "Link", url: "https://www.ces.tech/attendee-guides/transportation/", desc: "Shuttles, Monorail, and The Loop schedules." },
];

// --- HELPERS ---
const CURRENT_SIMULATED_TIME = new Date("2026-01-06T08:00:00");

const parseDateTime = (dateStr, timeStr) => {
  const [time, period] = timeStr.split(' ');
  const [hours, minutes] = time.split(':');
  let h = parseInt(hours);
  if (period === 'PM' && h !== 12) h += 12;
  if (period === 'AM' && h === 12) h = 0;
  
  const d = new Date(dateStr);
  d.setHours(h, parseInt(minutes), 0);
  return d;
};

// --- COMPONENTS ---

const AppHeader = () => (
  <header className="bg-white border-b border-gray-100 py-3 px-4 sticky top-0 z-50 bg-opacity-95 backdrop-blur-md">
    <div className="flex items-center gap-3">
      <img 
        src="https://cdn.prod.website-files.com/6891f1b26aafe2063f6f97f7/68e9049ba35da72154ba02c3_Event%20Page%20Cover%20(1).png" 
        alt="CES 2026 Logo" 
        className="h-8 w-auto object-contain"
      />
      <div className="flex flex-col">
        <h1 className="text-lg font-bold text-gray-900 leading-none">CES 2026</h1>
        <p className="text-[10px] font-medium text-blue-600 truncate mt-0.5">Companion App for Healthcare and Digital Health</p>
      </div>
    </div>
  </header>
);

const EventCard = ({ event, isSaved, onToggleSave }) => {
  const isNarrow = event.type === 'narrow';

  return (
    <div className="bg-white rounded-lg p-0 mb-3 shadow-sm border border-gray-100 overflow-hidden flex">
      {/* Time Column */}
      <div className="w-16 bg-gray-50 flex flex-col items-center justify-start pt-4 border-r border-gray-100 shrink-0">
        <span className="text-sm font-bold text-gray-900">{event.time.split(' ')[0]}</span>
        <span className="text-[10px] font-semibold text-gray-400 uppercase">{event.time.split(' ')[1]}</span>
      </div>

      {/* Content Column */}
      <div className="flex-1 p-3 flex flex-col justify-between relative">
        {isNarrow && (
          <div className="absolute top-0 right-0 bg-blue-50 text-blue-600 text-[9px] font-bold px-2 py-0.5 rounded-bl-md">
            MUST SEE
          </div>
        )}
        
        <div>
          <h3 className={`font-semibold text-[15px] leading-tight mb-1 pr-6 ${isNarrow ? 'text-gray-900' : 'text-gray-700'}`}>
            {event.title}
          </h3>
          <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
            <MapPin size={10} />
            <span className="truncate max-w-[200px]">{event.location}</span>
          </div>
        </div>

        <div className="flex justify-between items-end mt-1">
          <div className="flex flex-wrap gap-1">
            {event.topics.slice(0, 2).map(topic => (
              <span key={topic} className={`text-[9px] px-1.5 py-0.5 rounded border ${isNarrow ? 'bg-blue-50 border-blue-100 text-blue-700' : 'bg-gray-50 border-gray-100 text-gray-500'}`}>
                {topic}
              </span>
            ))}
            {event.topics.length > 2 && (
              <span className="text-[9px] text-gray-400 px-1 py-0.5">+{event.topics.length - 2}</span>
            )}
          </div>
          
          <button 
            onClick={(e) => { e.stopPropagation(); onToggleSave(event.id); }}
            className={`p-1.5 -mr-1 -mb-1 rounded-full transition-colors ${isSaved ? 'text-yellow-500' : 'text-gray-300 hover:text-gray-400'}`}
          >
            <Star size={18} fill={isSaved ? "currentColor" : "none"} />
          </button>
        </div>
      </div>
    </div>
  );
};

const TodayTab = ({ savedIds, allEvents, allExhibits, allExperts, onToggleSave }) => {
  const myEvents = useMemo(() => {
    return allEvents
      .filter(e => savedIds.includes(e.id))
      .map(e => ({ ...e, parsedDate: parseDateTime(e.date, e.time) }))
      .sort((a, b) => a.parsedDate - b.parsedDate);
  }, [savedIds, allEvents]);

  const [nextEvent, upcomingEvents] = useMemo(() => {
    const upcoming = myEvents.filter(e => e.parsedDate >= CURRENT_SIMULATED_TIME);
    if (upcoming.length === 0) return [null, []];
    return [upcoming[0], upcoming.slice(1)];
  }, [myEvents]);

  const savedExhibitsList = useMemo(() => allExhibits.filter(e => savedIds.includes(e.id)), [savedIds, allExhibits]);
  const savedExpertsList = useMemo(() => allExperts.filter(e => savedIds.includes(e.id)), [savedIds, allExperts]);

  if (savedIds.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-gray-50">
        <div className="bg-white p-4 rounded-full shadow-sm mb-4">
          <Calendar size={32} className="text-blue-400" />
        </div>
        <h2 className="text-lg font-bold text-gray-800 mb-2">Your Dashboard is Empty</h2>
        <p className="text-gray-500 text-sm max-w-[200px]">
          Star events, exhibits, or experts to build your personalized daily guide.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-gray-50 overflow-y-auto">
      {nextEvent ? (
        <div className="bg-gradient-to-br from-blue-700 to-blue-600 p-5 text-white shadow-md">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.8)]"></div>
            <span className="text-[10px] font-bold tracking-widest uppercase opacity-80">Up Next</span>
          </div>
          
          <h2 className="text-xl font-bold leading-snug mb-4">{nextEvent.title}</h2>
          
          <div className="flex gap-4 mb-4">
            <div>
              <div className="text-[10px] font-bold opacity-60 uppercase mb-0.5">Time</div>
              <div className="font-medium text-sm">{nextEvent.time}</div>
            </div>
            <div className="w-px bg-white/20"></div>
            <div>
              <div className="text-[10px] font-bold opacity-60 uppercase mb-0.5">Location</div>
              <div className="font-medium text-sm">{nextEvent.location}</div>
            </div>
          </div>
          
          <div className="flex gap-1.5">
             {nextEvent.topics.map(t => (
               <span key={t} className="text-[9px] font-medium bg-white/10 px-2 py-1 rounded border border-white/10">{t}</span>
             ))}
          </div>
        </div>
      ) : (
        <div className="bg-blue-600 p-6 text-white text-center">
           <h2 className="text-lg font-bold">You're all caught up!</h2>
           <p className="opacity-75 text-xs mt-1">Check your saved list below.</p>
        </div>
      )}

      {/* AGENDA */}
      <div className="p-4 pb-0">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 pl-1">My Agenda</h3>
        <div className="space-y-0">
          {upcomingEvents.length > 0 ? (
            upcomingEvents.map(event => (
              <EventCard key={event.id} event={event} isSaved={true} onToggleSave={onToggleSave} />
            ))
          ) : (
            <p className="text-center text-gray-400 text-xs py-4 italic bg-white rounded-lg border border-gray-100">No upcoming sessions saved.</p>
          )}
        </div>
      </div>

      {/* SAVED EXHIBITS & CONNECT */}
      {(savedExhibitsList.length > 0 || savedExpertsList.length > 0) && (
        <div className="p-4">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 pl-1">To Visit & Connect</h3>
          <div className="space-y-2">
            {savedExhibitsList.map(item => (
              <div key={item.id} className="bg-white p-3 rounded-lg border border-gray-100 flex justify-between items-center shadow-sm">
                <div>
                  <h4 className="text-sm font-bold text-gray-800">{item.name}</h4>
                  <p className="text-xs text-gray-500 flex items-center gap-1"><MapPin size={10}/> {item.location}</p>
                </div>
                <button onClick={() => onToggleSave(item.id)} className="text-yellow-500"><Star size={16} fill="currentColor"/></button>
              </div>
            ))}
            {savedExpertsList.map(item => (
              <div key={item.id} className="bg-white p-3 rounded-lg border border-gray-100 flex justify-between items-center shadow-sm">
                <div>
                  <h4 className="text-sm font-bold text-gray-800">{item.name}</h4>
                  <p className="text-xs text-gray-500">{item.role} @ {item.company}</p>
                </div>
                <button onClick={() => onToggleSave(item.id)} className="text-yellow-500"><Star size={16} fill="currentColor"/></button>
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="h-20" />
    </div>
  );
};

const ScheduleTab = ({ events, currentDate, filterMode, setFilterMode, onDateChange, savedIds, onToggleSave }) => {
  const todaysEvents = useMemo(() => {
    return events.filter(e => e.date === currentDate);
  }, [events, currentDate]);

  const displayedEvents = useMemo(() => {
    if (filterMode === 'narrow') {
      return todaysEvents.filter(e => e.type === 'narrow');
    }
    return todaysEvents; 
  }, [todaysEvents, filterMode]);

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-white border-b border-gray-100 shadow-sm z-10 sticky top-0">
        {/* Date Selector */}
        <div className="flex overflow-x-auto px-2 py-3 gap-2 no-scrollbar">
          {['2026-01-05', '2026-01-06', '2026-01-07', '2026-01-08', '2026-01-09'].map(date => {
            const dayObj = new Date(date + 'T12:00:00');
            const dayName = dayObj.toLocaleDateString('en-US', { weekday: 'short' });
            const dayNum = dayObj.getDate();
            const isActive = currentDate === date;
            
            return (
              <button
                key={date}
                onClick={() => onDateChange(date)}
                className={`flex flex-col items-center justify-center min-w-[52px] h-[52px] rounded-xl transition-all ${
                  isActive ? 'bg-blue-600 text-white shadow-md scale-105' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'
                }`}
              >
                <span className="text-[10px] font-bold uppercase tracking-wide leading-none mb-0.5">{dayName}</span>
                <span className="text-lg font-bold leading-none">{dayNum}</span>
              </button>
            );
          })}
        </div>

        {/* Filter Controller */}
        <div className="px-4 pb-3">
          <div className="bg-gray-100 p-1 rounded-lg flex mb-2">
            <button
              onClick={() => setFilterMode('narrow')}
              className={`flex-1 py-1.5 rounded-md text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                filterMode === 'narrow' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500'
              }`}
            >
              <Star size={12} className={filterMode === 'narrow' ? 'fill-blue-600' : ''} />
              Must See
            </button>
            <button
              onClick={() => setFilterMode('mixed')}
              className={`flex-1 py-1.5 rounded-md text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                filterMode === 'mixed' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'
              }`}
            >
              <Filter size={12} />
              Broader
            </button>
          </div>
          
          <div className="text-[10px] text-gray-500 px-1 leading-relaxed text-center">
            {filterMode === 'narrow' ? (
              <span><strong>Includes:</strong> BioTech, Digital Health, IoT/Sensors, Wearables</span>
            ) : (
              <span><strong>Includes:</strong> AI, Cyber, Future of Work, Robotics, Smart Communities + Must Sees</span>
            )}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        {displayedEvents.length > 0 ? (
          displayedEvents.map(event => (
            <EventCard 
              key={event.id} 
              event={event} 
              isSaved={savedIds.includes(event.id)}
              onToggleSave={onToggleSave}
            />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center h-48 text-gray-400">
            <p className="text-sm">No events found for this filter.</p>
          </div>
        )}
        <div className="h-20" /> 
      </div>
    </div>
  );
};

const ExhibitsTab = ({ savedIds, onToggleSave }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ["All", "Giants & Anchors", "Innovation Leaders", "IoT & Sensors"];

  const filteredExhibits = activeCategory === 'All' 
    ? EXHIBITS_DATA 
    : EXHIBITS_DATA.filter(e => e.category === activeCategory);

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-white border-b border-gray-100 p-4 sticky top-0 z-10">
        <div className="flex overflow-x-auto gap-2 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                activeCategory === cat ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-500 border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {filteredExhibits.map(exhibit => (
          <div key={exhibit.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 relative">
            <button 
              onClick={() => onToggleSave(exhibit.id)}
              className={`absolute top-4 right-4 p-1 rounded-full ${savedIds.includes(exhibit.id) ? 'text-yellow-500' : 'text-gray-300 hover:text-gray-400'}`}
            >
              <Star size={18} fill={savedIds.includes(exhibit.id) ? "currentColor" : "none"} />
            </button>

            <div className="flex justify-between items-start mb-2 pr-8">
              <h3 className="text-[15px] font-bold text-gray-900">{exhibit.name}</h3>
              <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wide ${exhibit.category.includes('Giants') ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'}`}>
                {exhibit.category === 'Giants & Anchors' ? 'Anchor' : 'Innovator'}
              </span>
            </div>
            
            <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium mb-3">
               <MapPin size={12} />
               {exhibit.location}
            </div>

            <p className="text-sm text-gray-600 mb-3 leading-relaxed">
              {exhibit.desc}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {exhibit.tags.map(tag => (
                <span key={tag} className="text-[10px] bg-gray-50 text-gray-500 px-2 py-1 rounded border border-gray-100">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
        <div className="h-20" />
      </div>
    </div>
  );
};

const ExpertsTab = ({ savedIds, onToggleSave }) => {
  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {EXPERTS_DATA.map(expert => (
          <div key={expert.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex items-start gap-3 relative">
            <button 
              onClick={() => onToggleSave(expert.id)}
              className={`absolute top-4 right-4 p-1 rounded-full ${savedIds.includes(expert.id) ? 'text-yellow-500' : 'text-gray-300 hover:text-gray-400'}`}
            >
              <Star size={18} fill={savedIds.includes(expert.id) ? "currentColor" : "none"} />
            </button>

            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0 text-blue-600 font-bold text-sm">
              {expert.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="pr-6">
              <h3 className="text-sm font-bold text-gray-900">{expert.name}</h3>
              <p className="text-xs font-medium text-blue-600 mb-1">{expert.role} @ {expert.company}</p>
              <p className="text-xs text-gray-500 leading-relaxed">{expert.desc}</p>
            </div>
          </div>
        ))}
        <div className="h-20" />
      </div>
    </div>
  );
};

const ResourcesTab = () => {
  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {RESOURCES_DATA.map(res => (
          <div key={res.id}>
            {res.type === 'Trend' ? (
              <div className="bg-blue-600 rounded-lg p-4 mb-4 text-white shadow-md">
                <div className="flex items-center gap-2 mb-2">
                  <Zap size={18} className="text-yellow-300" />
                  <h3 className="font-bold text-sm uppercase tracking-wide">Digital Health Trends 2026</h3>
                </div>
                <div className="text-sm leading-relaxed opacity-90 space-y-2">
                  <p><strong>1. Invisible Health Sensors:</strong> Miniaturized spectroscopy (trinamiX) & audio wearables.</p>
                  <p><strong>2. Remote Monitoring 2.0:</strong> Withings BeamO (4-in-1 checkup) & continuous glucose rings.</p>
                  <p><strong>3. Home Labs:</strong> Vivoo (at-home UTI tests) & diagnostic kits.</p>
                  <p><strong>4. Mental Health:</strong> NuraLogix (contactless vitals) & DeepSleep tech.</p>
                </div>
              </div>
            ) : (
              <a 
                href={res.url} 
                target="_blank" 
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.preventDefault();
                  window.open(res.url, '_blank', 'noopener,noreferrer');
                }}
                className="w-full bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex items-center gap-4 active:scale-[0.99] transition-transform text-left block"
              >
                <div className="bg-gray-50 p-2.5 rounded-full text-gray-600">
                   {res.type === 'Link' && <ExternalLink size={20} />}
                   {res.type === 'Map' && <Map size={20} />}
                   {res.type === 'Transport' && <Bus size={20} />}
                   {res.type === 'Guide' && <BookOpen size={20} />}
                   {res.type === 'Security' && <Shield size={20} />}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 text-sm">{res.name}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{res.desc}</p>
                </div>
                <ChevronRight size={16} className="text-gray-300" />
              </a>
            )}
          </div>
        ))}
        <div className="h-20" />
      </div>
    </div>
  );
};

// --- MAIN APP COMPONENT ---

const App = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [currentDate, setCurrentDate] = useState('2026-01-06'); 
  const [filterMode, setFilterMode] = useState('narrow');
  const [savedIds, setSavedIds] = useState([10, 16, 54]); 

  const toggleSave = (id) => {
    setSavedIds(prev => 
      prev.includes(id) ? prev.filter(eid => eid !== id) : [...prev, id]
    );
  };

  const NavButton = ({ tabId, icon: Icon, label }) => (
    <button 
      onClick={() => setActiveTab(tabId)}
      className={`flex-1 flex flex-col items-center gap-1 pt-2 pb-1 transition-colors ${activeTab === tabId ? 'text-blue-600' : 'text-gray-400 hover:text-gray-500'}`}
    >
      <Icon size={22} strokeWidth={activeTab === tabId ? 2.5 : 2} />
      <span className="text-[9px] font-bold tracking-wide">{label}</span>
    </button>
  );

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-white shadow-2xl overflow-hidden font-sans text-gray-900 border-x border-gray-100">
      
      <AppHeader />

      <main className="flex-1 overflow-hidden relative bg-gray-50">
        {activeTab === 'home' && (
          <TodayTab 
            savedIds={savedIds} 
            allEvents={SCHEDULE_DATA} 
            allExhibits={EXHIBITS_DATA}
            allExperts={EXPERTS_DATA}
            onToggleSave={toggleSave}
          />
        )}
        
        {activeTab === 'schedule' && (
          <ScheduleTab 
            events={SCHEDULE_DATA} 
            currentDate={currentDate} 
            filterMode={filterMode} 
            setFilterMode={setFilterMode}
            onDateChange={setCurrentDate}
            savedIds={savedIds}
            onToggleSave={toggleSave}
          />
        )}
        
        {activeTab === 'exhibits' && <ExhibitsTab savedIds={savedIds} onToggleSave={toggleSave} />}
        {activeTab === 'experts' && <ExpertsTab savedIds={savedIds} onToggleSave={toggleSave} />}
        {activeTab === 'resources' && <ResourcesTab />}
      </main>

      <nav className="bg-white border-t border-gray-100 flex justify-between items-center z-30 pb-safe">
        <NavButton tabId="home" icon={Star} label="TODAY" />
        <NavButton tabId="schedule" icon={Calendar} label="EVENTS" />
        <NavButton tabId="exhibits" icon={MapPin} label="EXHIBITS" />
        <NavButton tabId="experts" icon={Users} label="CONNECT" />
        <NavButton tabId="resources" icon={Menu} label="GUIDES" />
      </nav>
    </div>
  );
};

export default App;

