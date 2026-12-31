// Splits a body string on blank lines; a block where every line starts with
// "• " renders as a real bulleted list (red dot), everything else renders as
// a plain paragraph. Lets plain-text content (with "\n\n" + "• " markers)
// author real list styling without every section needing structured data.
const renderBody = (body) => {
  if (!body) return null;

  // A section's body can also be raw JSX (e.g. a paragraph with an inline
  // <a> link) rather than a plain string — render that as-is.
  if (typeof body !== "string") {
    return (
      <p className="mt-2 text-sm font-normal leading-6 text-gray-600 sm:mt-3 sm:text-base sm:leading-7">
        {body}
      </p>
    );
  }

  return body.split(/\n\n+/).map((block, index) => {
    const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
    const isBulletBlock = lines.length > 0 && lines.every((line) => line.startsWith("• "));

    if (isBulletBlock) {
      return (
        <ul
          key={index}
          className="ml-5 mt-3 list-disc space-y-2 text-sm font-normal leading-6 text-gray-600 marker:text-[#dc1739] sm:text-base sm:leading-7"
        >
          {lines.map((line, lineIndex) => (
            <li key={lineIndex} className="pl-1">
              {line.replace(/^•\s*/, "")}
            </li>
          ))}
        </ul>
      );
    }

    return (
      <p
        key={index}
        className="mt-2 whitespace-pre-line text-sm font-normal leading-6 text-gray-600 sm:mt-3 sm:text-base sm:leading-7"
      >
        {block}
      </p>
    );
  });
};

export default function StaticInfoPage({ eyebrow, title, intro, sections }) {
  return (
    <section className="bg-white px-4 py-8 sm:px-6 sm:py-12 lg:px-10 xl:px-16">
      <div className="mx-auto max-w-[1100px]">
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#dc1739] sm:text-sm sm:tracking-[0.14em]">
          {eyebrow}
        </p>
        <h1 className="mt-2 font-serif text-2xl font-bold leading-tight text-gray-950 sm:mt-3 sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-3 max-w-[1100px] text-sm font-normal leading-6 text-gray-600 sm:mt-5 sm:text-base sm:leading-7 lg:text-lg">
          {intro}
        </p>

        <div className="mt-6 space-y-4 sm:mt-10 sm:space-y-6">
          {sections.map((section) => (
            <article
              key={section.title}
              className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-7"
            >
              <h2 className="text-base font-semibold text-gray-950 sm:text-xl">
                {section.title}
              </h2>

              {Array.isArray(section.points) ? (
                <div className="mt-3 space-y-4">
                  {section.points.map((point) => (
                    <div key={point.label}>
                      <p className="text-sm font-semibold text-gray-800 sm:text-base">
                        {point.label}
                      </p>
                      <p className="mt-1 whitespace-pre-line text-sm font-normal leading-6 text-gray-600 sm:text-base sm:leading-7">
                        {point.text}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                renderBody(section.body)
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}