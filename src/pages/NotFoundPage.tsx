import { ArrowLeft, Wrench } from "lucide-react";
import { useSite } from "../context/SiteContext";

export default function NotFoundPage() {
  const { t, navigate } = useSite();

  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-surface-light px-4 py-16">
      <div className="w-full max-w-lg rounded-xl border border-border-subtle bg-white p-8 text-center shadow-xs sm:p-10">
        <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white">
          <Wrench className="h-6 w-6 text-orange" aria-hidden="true" />
        </div>
        <p className="font-display text-4xl font-bold tabular-nums text-orange">
          {t.notFound.code}
        </p>
        <h1 className="mt-2 text-2xl font-bold text-navy">{t.notFound.title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          {t.notFound.description}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate("/");
            }}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-light whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.notFound.backHome}</span>
          </a>
          <a
            href="/services"
            onClick={(e) => {
              e.preventDefault();
              navigate("/services");
            }}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-navy px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white whitespace-nowrap"
          >
            <span>{t.notFound.browseServices}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
