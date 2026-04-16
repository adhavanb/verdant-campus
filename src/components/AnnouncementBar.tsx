const announcements = [
  "📢 Admissions Open for 2025-26 — Apply Now!",
  "🏆 JKKMCAS Ranked Among Top Agriculture Colleges",
  "📅 Annual Agricultural Fest — March 15-17, 2025",
  "🎓 Placement Drive by Leading Agri-Companies",
  "🌱 New Research Wing Inaugurated",
];

const AnnouncementBar = () => {
  return (
    <div className="bg-primary overflow-hidden py-2.5">
      <div className="animate-marquee whitespace-nowrap flex gap-16">
        {[...announcements, ...announcements].map((text, i) => (
          <span
            key={i}
            className="text-sm font-medium text-accent inline-block"
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementBar;
