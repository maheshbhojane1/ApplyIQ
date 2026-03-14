// import { Lightbulb } from "lucide-react";

// function getInsights(data) {
//   const insights = [];

//   if (!data || data.total === 0) {
//     return [{
//       emoji: "📋",
//       text: "Add your first application to start seeing insights",
//       type: "info",
//     }];
//   }

//   // Response rate insight
//   if (data.responseRate >= 30) {
//     insights.push({
//       emoji: "🔥",
//       text: `Your ${data.responseRate}% response rate is above average. Keep it up!`,
//       type: "positive",
//     });
//   } else if (data.responseRate > 0) {
//     insights.push({
//       emoji: "📈",
//       text: `Your response rate is ${data.responseRate}%. Try tailoring your resume more to each JD.`,
//       type: "warning",
//     });
//   }

//   // Best day insight
//   if (data.byDay) {
//     const bestDay = data.byDay.reduce(
//       (a, b) => (b.count > a.count ? b : a),
//       { day: "Mon", count: 0 }
//     );
//     if (bestDay.count > 0) {
//       insights.push({
//         emoji: "📅",
//         text: `You apply most on ${bestDay.day}. Studies show Tue-Thu get best responses.`,
//         type: "info",
//       });
//     }
//   }

//   // Best platform insight
//   if (data.byPlatform?.length > 0) {
//     const best = data.byPlatform.reduce(
//       (a, b) => (b.value > a.value ? b : a)
//     );
//     insights.push({
//       emoji: "🌐",
//       text: `${best.name} is your most active platform with ${best.value} applications.`,
//       type: "info",
//     });
//   }

//   // Resume insight
//   if (data.byResume?.length > 1) {
//     const best = data.byResume.reduce(
//       (a, b) => (b.rate > a.rate ? b : a)
//     );
//     insights.push({
//       emoji: "📄",
//       text: `${best.version} has your best response rate at ${best.rate}%. Use it more!`,
//       type: "positive",
//     });
//   }

//   // Offer insight
//   if (data.offers > 0) {
//     insights.push({
//       emoji: "🏆",
//       text: `You have ${data.offers} offer${data.offers > 1 ? "s" : ""}! Amazing work — keep negotiating.`,
//       type: "positive",
//     });
//   }

//   // Volume insight
//   if (data.total < 10) {
//     insights.push({
//       emoji: "⚡",
//       text: "Apply to at least 10-15 jobs per week to increase your chances significantly.",
//       type: "warning",
//     });
//   }

//   return insights.slice(0, 4);
// }

// const TYPE_STYLES = {
//   positive: "border-accent3/30 bg-accent3/5",
//   warning:  "border-yellow-500/30 bg-yellow-500/5",
//   info:     "border-accent/30 bg-accent/5",
// };

// export default function AIInsights({ data }) {
//   const insights = getInsights(data);

//   return (
//     <div className="bg-card border border-border rounded-2xl p-5">
//       <div className="flex items-center gap-2 mb-4">
//         <div className="w-7 h-7 rounded-lg bg-accent/10
//           border border-accent/20 flex items-center justify-center">
//           <Lightbulb size={14} className="text-accent" />
//         </div>
//         <div>
//           <h3 className="font-syne font-bold text-sm">
//             AI Insights
//           </h3>
//           <p className="text-xs text-muted">
//             Based on your data
//           </p>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//         {insights.map((insight, i) => (
//           <div
//             key={i}
//             className={`border rounded-xl p-3.5 ${TYPE_STYLES[insight.type]}`}
//           >
//             <span className="text-lg">{insight.emoji}</span>
//             <p className="text-xs text-muted mt-1.5 leading-relaxed">
//               {insight.text}
//             </p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }



import { Lightbulb } from "lucide-react";
// import "./AIInsights.css";

function getInsights(data) {
  const insights = [];

  if (!data || data.total === 0) {
    return [{
      emoji: "📋",
      text: "Add your first application to start seeing insights",
      type: "info",
    }];
  }

  if (data.responseRate >= 30) {
    insights.push({
      emoji: "🔥",
      text: `Your ${data.responseRate}% response rate is above average. Keep it up!`,
      type: "positive",
    });
  } else if (data.responseRate > 0) {
    insights.push({
      emoji: "📈",
      text: `Your response rate is ${data.responseRate}%. Try tailoring your resume more to each JD.`,
      type: "warning",
    });
  }

  if (data.byDay) {
    const bestDay = data.byDay.reduce(
      (a, b) => (b.count > a.count ? b : a),
      { day: "Mon", count: 0 }
    );
    if (bestDay.count > 0) {
      insights.push({
        emoji: "📅",
        text: `You apply most on ${bestDay.day}. Studies show Tue-Thu get best responses.`,
        type: "info",
      });
    }
  }

  if (data.byPlatform?.length > 0) {
    const best = data.byPlatform.reduce(
      (a, b) => (b.value > a.value ? b : a)
    );
    insights.push({
      emoji: "🌐",
      text: `${best.name} is your most active platform with ${best.value} applications.`,
      type: "info",
    });
  }

  if (data.byResume?.length > 1) {
    const best = data.byResume.reduce(
      (a, b) => (b.rate > a.rate ? b : a)
    );
    insights.push({
      emoji: "📄",
      text: `${best.version} has your best response rate at ${best.rate}%. Use it more!`,
      type: "positive",
    });
  }

  if (data.offers > 0) {
    insights.push({
      emoji: "🏆",
      text: `You have ${data.offers} offer${data.offers > 1 ? "s" : ""}! Amazing work — keep negotiating.`,
      type: "positive",
    });
  }

  if (data.total < 10) {
    insights.push({
      emoji: "⚡",
      text: "Apply to at least 10-15 jobs per week to increase your chances significantly.",
      type: "warning",
    });
  }

  return insights.slice(0, 4);
}

export default function AIInsights({ data }) {
  const insights = getInsights(data);

  return (
    <div className="ai-insights">

      <div className="insights-header">
        <div className="insight-icon">
          <Lightbulb size={14} />
        </div>

        <div>
          <h3 className="insight-title">AI Insights</h3>
          <p className="insight-subtitle">Based on your data</p>
        </div>
      </div>

      <div className="insights-grid">
        {insights.map((insight, i) => (
          <div key={i} className={`insight-card ${insight.type}`}>
            <span className="insight-emoji">{insight.emoji}</span>

            <p className="insight-text">
              {insight.text}
            </p>
          </div>
        ))}
      </div>

    </div>
  );
}