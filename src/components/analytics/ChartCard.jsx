// export default function ChartCard({
//   title, subtitle, children, className = ""
// }) {
//   return (
//     <div className={`bg-card border border-border rounded-2xl p-5
//       ${className}`}>
//       <div className="mb-4">
//         <h3 className="font-syne font-bold text-sm">{title}</h3>
//         {subtitle && (
//           <p className="text-xs text-muted mt-0.5">{subtitle}</p>
//         )}
//       </div>
//       {children}
//     </div>
//   );
// }



// import "./ChartCard.css";

export default function ChartCard({
  title,
  subtitle,
  children,
  className = ""
}) {
  return (
    <div className={`chart-card ${className}`}>
      <div className="chart-card-header">
        <h3 className="chart-card-title">{title}</h3>

        {subtitle && (
          <p className="chart-card-subtitle">{subtitle}</p>
        )}
      </div>

      {children}
    </div>
  );
}