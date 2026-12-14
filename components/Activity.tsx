"use client";
import { useEffect, useState, useRef } from "react";
type Day = { date: string; count: number; level: number };
type Snapshot = { days: Day[]; fetched: string };
const key = "amogh-calendar-v1";
const dateLabel = (day: Day) =>
  new Date(day.date).toLocaleDateString("en-US", {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
const label = (day: Day) =>
  dateLabel(day) +
  " · " +
  day.count +
  " contribution" +
  (day.count === 1 ? "" : "s");

export default function Activity() {
  const [data, setData] = useState<Snapshot>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    async function refresh() {
      try {
        const response = await fetch("/api/activity", {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) throw Error();
        const snapshot = await response.json();
        if (!snapshot.days?.length) throw Error();
        setData(snapshot);
        setFailed(false);
        try {
          localStorage.setItem(key, JSON.stringify(snapshot));
        } catch {}
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      }
    }
    async function start() {
      try {
        const cached = JSON.parse(localStorage.getItem(key) || "null");
        if (
          Array.isArray(cached?.days) &&
          cached.days.length &&
          cached.days.every(
            (d: Day) =>
              typeof d.date === "string" &&
              Number.isSafeInteger(d.count) &&
              Number.isInteger(d.level),
          )
        )
          setData(cached);
      } catch {}
      await refresh();
    }
    void start();
    const timer = setInterval(refresh, 900000);
    return () => {
      controller.abort();
      clearInterval(timer);
    };
  }, []);
  return (
    <div className="calendar">
      {data && <Graph days={data.days} key={data.days.at(-1)?.date} />}
      <div role="status">
        {failed
          ? data
            ? "Refresh failed. Showing saved activity. "
            : "Activity unavailable. Visit GitHub above or try again later. "
          : !data
            ? "Loading GitHub activity…"
            : ""}
        {data && (
          <>
            Last fetched{" "}
            <time dateTime={data.fetched}>
              {new Date(data.fetched).toLocaleString()}
            </time>
            . Source may lag by an hour or more.
          </>
        )}
      </div>
    </div>
  );
}

function Graph({ days }: { days: Day[] }) {
  const last = days.length - 1;
  const [index, select] = useState(last);
  const [hover, show] = useState<number>();
  const scroll = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = scroll.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, []);
  const offset = new Date(days[0].date).getUTCDay();
  const total = days.reduce((n, d) => n + d.count, 0);
  const month = new Intl.DateTimeFormat("en", {
    month: "short",
    timeZone: "UTC",
  });
  return (
    <>
      <div className="row">
        <h3>
          {total
            ? total.toLocaleString() + " contributions"
            : "No contributions"}
        </h3>
        {dateLabel(days[0])} – {dateLabel(days[last])}
      </div>
      <div className="plot">
        <div className="week">
          <div>Mon</div>
          <div>Wed</div>
          <div>Fri</div>
        </div>
        <div className="scroll" ref={scroll}>
          <div
            className="days"
            role="group"
            aria-label="Daily contributions. Arrow keys move by day vertically or week horizontally. Home and End jump to first and last."
            onMouseLeave={() => show(undefined)}
          >
            {days.map((d, i) => {
              const col = Math.floor((offset + i) / 7) + 1;
              return (
                <button
                  key={d.date}
                  style={{ gridColumn: col, gridRow: ((offset + i) % 7) + 2 }}
                  data-level={d.level}
                  aria-label={label(d)}
                  tabIndex={index === i ? 0 : -1}
                  onFocus={() => {
                    select(i);
                    show(undefined);
                  }}
                  onClick={() => {
                    select(i);
                    show(undefined);
                  }}
                  onMouseEnter={() => show(i)}
                  onKeyDown={(e) => {
                    const to: Record<string, number> = {
                      ArrowLeft: i - 7,
                      ArrowRight: i + 7,
                      ArrowUp: i - 1,
                      ArrowDown: i + 1,
                      Home: 0,
                      End: last,
                    };
                    if (Object.hasOwn(to, e.key)) {
                      e.preventDefault();
                      const next = Math.min(last, Math.max(0, to[e.key]));
                      e.currentTarget.parentElement
                        ?.querySelectorAll("button")
                        [next].focus();
                    }
                  }}
                />
              );
            })}
            {days.map((d, i) =>
              d.date.endsWith("-01") && i < last - 12 ? (
                <div
                  key={d.date + "m"}
                  style={{
                    gridRow: 1,
                    gridColumn: Math.floor((offset + i) / 7) + 1,
                  }}
                >
                  {month.format(new Date(d.date))}
                </div>
              ) : null,
            )}
          </div>
        </div>
      </div>
      <div className="row">
        <output>{label(days[hover ?? index])}</output>
        <div className="scale">
          Less{" "}
          {[0, 1, 2, 3, 4].map((n) => (
            <i key={n} data-level={n} />
          ))}{" "}
          More
        </div>
      </div>
    </>
  );
}
