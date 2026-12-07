// Use YouTube channel IDs that start with UC and contain 22 valid characters
const CHANNEL_ID = /^UC[A-Za-z0-9_-]{22}$/;

// Return a JSON response, adding cross-origin headers when an origin is supplied
function json(body, status, origin = '') {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Vary': 'Origin'
  };
  if (origin) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Content-Type';
    headers['Access-Control-Max-Age'] = '86400';
  }
  return new Response(JSON.stringify(body), {status, headers});
}

export default {
  async fetch(request, env, ctx) {
    // Only accept requests with an origin listed in the Worker configuration
    const origin = request.headers.get('Origin') || '';
    const allowedOrigins = (env.ALLOWED_ORIGINS || '').split(',').map(value => value.trim()).filter(Boolean);
    if (!allowedOrigins.includes(origin)) return json({error: 'Origin not allowed'}, 403);

    // Answer the browser's request
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: {
          'Access-Control-Allow-Origin': origin,
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
          'Access-Control-Max-Age': '86400',
          'Vary': 'Origin'
        }
      });
    }
    if (request.method !== 'POST') return json({error: 'Method not allowed'}, 405, origin);
    if (!env.YOUTUBE_API_KEY) return json({error: 'Channel service is not configured'}, 503, origin);

    // Parse the request and keep at most three unique, valid channel IDs
    let body;
    try { body = await request.json(); } catch (_) { return json({error: 'Invalid JSON'}, 400, origin); }
    const ids = [...new Set(Array.isArray(body?.ids) ? body.ids.filter(id => typeof id === 'string' && CHANNEL_ID.test(id)) : [])].slice(0, 3);
    if (!ids.length) return json({images: {}}, 200, origin);

    // Sort IDs so the same set uses the same cache key regardless of order
    const cacheUrl = new URL(request.url);
    cacheUrl.pathname = '/_channel-cache';
    cacheUrl.search = `?ids=${ids.slice().sort().join(',')}`;
    const cacheKey = new Request(cacheUrl.toString(), {method: 'GET'});
    const cache = caches.default;
    let cached = await cache.match(cacheKey);

    if (!cached) {
      // Fetch channel metadata using the API key stored in the Worker
      const youtubeUrl = new URL('https://www.googleapis.com/youtube/v3/channels');
      youtubeUrl.search = new URLSearchParams({part: 'snippet', id: ids.join(','), key: env.YOUTUBE_API_KEY});
      let upstream;
      try {
        upstream = await fetch(youtubeUrl, {headers: {'Accept': 'application/json'}});
      } catch (_) {
        return json({error: 'YouTube request failed'}, 502, origin);
      }
      if (!upstream.ok) return json({error: 'YouTube request failed'}, 502, origin);

      // Keep thumbnail URLs only from the expected YouTube image hosts
      const data = await upstream.json();
      const images = {};
      for (const item of data.items || []) {
        const image = item.snippet?.thumbnails?.medium?.url || item.snippet?.thumbnails?.default?.url || '';
        if (CHANNEL_ID.test(item.id || '') && /^https:\/\/(yt3\.ggpht\.com|yt3\.googleusercontent\.com)\//.test(image)) {
          images[item.id] = image;
        }
      }

      // Cache the image URLs for one day to reduce repeated API requests
      cached = new Response(JSON.stringify({images}), {
        headers: {'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=86400'}
      });
      ctx.waitUntil(cache.put(cacheKey, cached.clone()));
    }

    // Return the cached or recently fetched URLs to the allowed origin
    return new Response(cached.body, {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=300',
        'Access-Control-Allow-Origin': origin,
        'Vary': 'Origin'
      }
    });
  }
};
