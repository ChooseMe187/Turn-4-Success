export async function onRequest({ request, next }) {
  const response = await next();
  if (new URL(request.url).hostname === 'www.turning4successpropertymanagement.com') return response;
  const safe = new Response(response.body, response);
  safe.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return safe;
}
