import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { track } from "@/lib/analytics";
import { AppLink } from "./AppLink";

/* ── INVESTING IQ: ONE REAL QUESTION ─────────────────────────────────────────

   The first question of the app's quiz, asked here. Answering costs a tap and
   teaches something by itself, and the tap travels with the link (?a=12 is
   version 1, option 2), so the app opens on question 2 instead of a title page
   asking them to start again.

   THE WORDS ARE THE APP'S. They are `price-b` in the app repo's
   src/data/iq/bank.ts, and a test there (offer.test.ts, "the website's
   question") pins the same wording. Change both or neither: the app scores
   the option by its position. */

const VERSION = 1;
const QUESTION = {
  prompt: "A share was ৳500 last year. Now it's ৳100. Is that a bargain?",
  options: ["Yes, that's 80% off!", "Only if the business is still good", "No, never buy after a fall"],
  answer: 1,
  why: "A shirt on sale is the same shirt. A company on sale may have changed. Find out why the price fell first.",
};

export const IqTeaser = () => {
  const [picked, setPicked] = useState<number | null>(null);
  const answered = picked !== null;
  const right = picked === QUESTION.answer;
  const next = useRef<HTMLDivElement>(null);

  /* Keep a keyboard or screen-reader user with the answer: the button they
     pressed is now disabled, and focus would fall back to the page. */
  useEffect(() => {
    if (answered) next.current?.focus({ preventScroll: true });
  }, [answered]);

  const pick = (i: number) => {
    setPicked(i);
    track("iq_teaser_answered", { right: i === QUESTION.answer, option: i });
  };

  return (
    <section className="sec iqt" id="investing-iq">
      <div className="wrap iqt__grid">
        <div className="iqt__text">
          <h2 className="h-display" data-reveal>
            What&rsquo;s your <span className="grad-text">Investing IQ?</span>
          </h2>
          <p className="h-sub" data-reveal style={{ ["--d" as string]: "80ms" }}>
            12 quick questions on prices, tips, scams and scary days. Here&rsquo;s the first one.
          </p>
        </div>

        <div className="iqt__stage" data-reveal="fade">
          <img className="iqt__cub" src="/img/iq-bagachu.webp" alt="" width={520} height={520} loading="lazy" decoding="async" />
          <div className="iqt__card">
            <h3 className="iqt__q" id="iqt-q">{QUESTION.prompt}</h3>
            <div className="iqt__opts" role="group" aria-labelledby="iqt-q">
              {QUESTION.options.map((o, i) => {
                const state = !answered ? "idle" : i === QUESTION.answer ? "right" : i === picked ? "wrong" : "dim";
                return (
                  <button key={o} type="button" className="iqt__opt" data-state={state} disabled={answered} onClick={() => pick(i)}>
                    <span>{o}</span>
                    {state === "right" && <Check size={18} strokeWidth={3} aria-label="Best answer" />}
                  </button>
                );
              })}
            </div>
            {answered && (
              <div className="iqt__after" ref={next} tabIndex={-1} aria-live="polite">
                <p className="iqt__why"><b>{right ? "That's it!" : "This one catches people."}</b> {QUESTION.why}</p>
                <AppLink className="btn btn-primary iqt__go" to={`/investing-iq?a=${VERSION}${picked}`} from="investing-iq">
                  On to question 2 <ArrowRight size={17} strokeWidth={2.4} />
                </AppLink>
              </div>
            )}
            <p className="iqt__note">{answered ? "1 of 12 done. About 4 more minutes." : "Free, about 5 minutes, no sign-up."}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
