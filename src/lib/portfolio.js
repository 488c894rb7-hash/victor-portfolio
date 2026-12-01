import fallback from '../data/portfolio.json'

export const CATEGORIES = ['Cinematic Edits', 'Event Highlights', 'Behind the Scenes', 'Talking Head Video Edit', 'Music Videos', 'Creative Storytelling']
export const fallbackData = fallback

// The site reads its projects and contact details from here.
// Later, replace the body with a Supabase query and keep returning { reel, cfg, items }.
export async function getPortfolio() {
  return fallback
}
