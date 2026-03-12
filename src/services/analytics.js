import { supabase } from "./supabase";

export const getAnalyticsData = async (userId) => {
  const { data, error } = await supabase
    .from("applications")
    .select("*")
    .eq("user_id", userId)
    .order("applied_date", { ascending: true });

  if (error) throw error;

  const apps = data || [];
  const total = apps.length;

  // Response rate (not in Applied or Rejected)
  const responded = apps.filter((a) =>
    ["Screening", "Interview", "Offer"].includes(a.stage)
  ).length;
  const responseRate = total
    ? Math.round((responded / total) * 100)
    : 0;

  // Interview conversion
  const interviews = apps.filter((a) =>
    ["Interview", "Offer"].includes(a.stage)
  ).length;
  const interviewRate = total
    ? Math.round((interviews / total) * 100)
    : 0;

  // Offers
  const offers = apps.filter((a) => a.stage === "Offer").length;
  const offerRate = total
    ? Math.round((offers / total) * 100)
    : 0;

  // By stage
  const byStage = ["Applied", "Screening", "Interview",
    "Offer", "Rejected"].map((stage) => ({
    stage,
    count: apps.filter((a) => a.stage === stage).length,
  }));

  // By platform
  const platformMap = {};
  apps.forEach((a) => {
    platformMap[a.platform] = (platformMap[a.platform] || 0) + 1;
  });
  const byPlatform = Object.entries(platformMap).map(
    ([name, value]) => ({ name, value })
  );

  // Applications over time (last 30 days)
  const last30 = [];
  for (let i = 29; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split("T")[0];
    const count = apps.filter((a) =>
      a.applied_date?.startsWith(dateStr)
    ).length;
    last30.push({
      date: date.toLocaleDateString("en-US", {
        month: "short", day: "numeric"
      }),
      applications: count,
    });
  }

  // By day of week
  const dayNames = ["Sun", "Mon", "Tue", "Wed",
    "Thu", "Fri", "Sat"];
  const byDay = dayNames.map((day) => ({ day, count: 0 }));
  apps.forEach((a) => {
    const d = new Date(a.applied_date).getDay();
    byDay[d].count += 1;
  });

  // Resume performance
  const resumeMap = {};
  apps.forEach((a) => {
    if (!resumeMap[a.resume_version]) {
      resumeMap[a.resume_version] = { total: 0, responses: 0 };
    }
    resumeMap[a.resume_version].total += 1;
    if (["Screening", "Interview", "Offer"].includes(a.stage)) {
      resumeMap[a.resume_version].responses += 1;
    }
  });
  const byResume = Object.entries(resumeMap).map(
    ([version, stats]) => ({
      version,
      total: stats.total,
      responses: stats.responses,
      rate: stats.total
        ? Math.round((stats.responses / stats.total) * 100)
        : 0,
    })
  );

  // Avg response time
  const responseTimes = apps
    .filter((a) => a.stage !== "Applied" && a.updated_at)
    .map((a) =>
      Math.floor(
        (new Date(a.updated_at) - new Date(a.applied_date)) /
        (1000 * 60 * 60 * 24)
      )
    )
    .filter((d) => d >= 0);
  const avgResponseTime = responseTimes.length
    ? Math.round(
        responseTimes.reduce((a, b) => a + b, 0) /
        responseTimes.length
      )
    : 0;

  return {
    total,
    responseRate,
    interviewRate,
    offerRate,
    offers,
    interviews,
    avgResponseTime,
    byStage,
    byPlatform,
    last30,
    byDay,
    byResume,
  };
};