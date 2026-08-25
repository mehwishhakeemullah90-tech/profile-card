/**
 * Primary + secondary call-to-action buttons.
 * Update the `href` values below to point at a real mailto link,
 * contact form, or resume/portfolio page.
 */
function ActionButtons() {
  return (
    <div className="flex w-full flex-col gap-3 sm:flex-row">
      <a
        href="mailto:mehwish@example.com?subject=Let's%20work%20together"
        className="flex-1 rounded-xl bg-gradient-to-r from-accent to-accent-dark px-5 py-2.5 text-center font-body text-sm font-semibold text-white shadow-md shadow-accent/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
      >
        Hire Me
      </a>
      <a
        href="mailto:mehwish@example.com"
        className="flex-1 rounded-xl border border-ink/15 bg-white/70 px-5 py-2.5 text-center font-body text-sm font-semibold text-ink/80 backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/30 hover:text-accent-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
      >
        Contact
      </a>
    </div>
  );
}

export default ActionButtons;
