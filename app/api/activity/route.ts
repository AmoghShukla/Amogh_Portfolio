const source =
  "https://github-contributions-api.jogruber.de/v4/AmoghShukla?y=last";

export async function GET() {
  try {
    const response = await fetch(source, {
      cache: "no-store",
      signal: AbortSignal.timeout(25000),
    });
    if (!response.ok) throw Error();
    const { contributions: days } = await response.json();
    if (
      !Array.isArray(days) ||
      days.length < 365 ||
      // GitHub aligns the first column to Sunday, adding up to six days.
      days.length > 373 ||
      !days.every(
        ({ date, count, level }, i) =>
          /^\d{4}-\d{2}-\d{2}$/.test(date) &&
          Number.isSafeInteger(count) &&
          count >= 0 &&
          Number.isInteger(level) &&
          level >= 0 &&
          level <= 4 &&
          (!i || Date.parse(date) - Date.parse(days[i - 1].date) === 86400000),
      )
    )
      throw Error();
    return Response.json(
      { days, fetched: new Date().toISOString() },
      {
        headers: {
          "Cache-Control": "no-store",
          "Vercel-CDN-Cache-Control": "public, s-maxage=900",
        },
      },
    );
  } catch {
    return Response.json(
      { error: "Calendar unavailable" },
      {
        status: 503,
        headers: { "Cache-Control": "no-store", "Retry-After": "900" },
      },
    );
  }
}
