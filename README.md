# 🐛 BugLens — AI Nature Identification Platform

## Project Overview
- **Name**: BugLens
- **Goal**: Free AI-powered platform for identifying insects, spiders, plants, flowers, and bug bites
- **AI**: OpenAI GPT-4o Vision — embedded server-side, no user API key required
- **Theme**: Light green nature aesthetic (Playfair Display + Source Sans 3)
- **Stack**: Hono + TypeScript + Cloudflare Pages/Workers

## ✅ All Features Completed

### 5 AI Identification Tools
| Tool | URL | Species Coverage |
|---|---|---|
| 🐛 Insect Identifier | `/insect-identifier` | 10,000+ species |
| 🕷️ Spider Identifier | `/spider-identifier` | 45,000+ species + venom risk |
| 🌿 Plant Identifier | `/plant-identifier` | 300,000+ species + toxicity |
| 🌸 Flower Identifier | `/flower-identifier` | 400,000+ species + meanings |
| 🩹 Bug Bite Identifier | `/bug-bite-identifier` | All common bites + first aid |

### 9 Content Pages
| Page | URL |
|---|---|
| About | `/about` |
| Blog (15 posts) | `/blog` |
| Contact | `/contact` |
| Privacy Policy | `/privacy-policy` |
| Resources | `/resources` |
| FAQ (12 questions) | `/faq` |
| Reviews | `/reviews` |
| API Docs | `/api-docs` |
| Accuracy Report | `/accuracy-report` |

### 15 Blog Posts with Internal Linking
1. How to Identify the 10 Most Dangerous Spiders
2. 50 Common Garden Insects: Friend or Foe?
3. Complete Wildflower Identification Guide
4. Bug Bite Identification Guide
5. Understanding Insect Life Cycles
6. 15 Poisonous Plants to Avoid on Hikes
7. Identify Spiders by Their Webs
8. Monarch Butterfly Migration Guide
9. Houseplant Disease Visual Guide
10. Bees vs. Wasps vs. Hornets
11. 8 Invasive Insect Species
12. How AI is Revolutionizing Nature ID
13. 20 Native Plants for Pollinators
14. Complete Tick Prevention Guide
15. 12 Medicinal Plants to Grow at Home

## Live URLs
- **Sandbox**: https://3000-ir55d7jmchitjir8vs1sc-82b888ba.sandbox.novita.ai
- **Production**: Deploy to Cloudflare Pages via Deploy tab

## API Architecture
- `POST /api/identify` — OpenAI GPT-4o Vision proxy
- Body: `{ tool, imageData (base64), mediaType, location?, environment?, symptoms? }`
- Tool values: `insect | spider | plant | flower | bugbite`
- API key embedded server-side — no user input required

## Theme
- Light green: `#2d8a4e` primary, `#f0faf2` background
- Fonts: Playfair Display (headings) + Source Sans 3 (body)
- Fully responsive, mobile-first with hamburger nav

## Development
```bash
cd /home/user/webapp
npm run build
pm2 start ecosystem.config.cjs
```
- **Last Updated**: 2025-03-29
