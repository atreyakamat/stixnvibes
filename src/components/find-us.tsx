import Link from "next/link";
import { site } from "@/content/site";
import { popUps } from "@/content/popups";
import { LiveStalls } from "@/components/live-stalls";

export function FindUs() {
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = popUps.filter((p) => p.date >= today).sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="max-w-md text-lg text-paper/75">
          We set up at college events, markets and pop-ups around Goa, mostly on weekends. Dates go on
          Instagram first. We cut stickers live at the stall, so come watch. Cash and UPI both work.
        </p>
        <p className="mt-8 flex flex-wrap items-center gap-3">
          <span className="text-sticker display -rotate-2 text-xl md:text-2xl">Free mini sticker</span>
          <span className="text-paper/80">Show us you follow {site.contact.instagramHandle} at the stall.</span>
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={site.contact.instagramDm} target="_blank" rel="noopener" className="btn btn-primary">
            DM us on Instagram
          </a>
          <a href={site.contact.instagram} target="_blank" rel="noopener" className="btn btn-ghost">
            Follow {site.contact.instagramHandle}
          </a>
        </div>
      </div>

      <div className="lg:col-span-7">
        <LiveStalls
          initial={upcoming}
          empty={
            <div className="ice rounded-[1.5rem] p-8 md:p-10">
            <p className="label text-lemon">Next stall</p>
            <p className="display mt-4 text-5xl md:text-6xl">Always up for a pop-up.</p>
            <p className="mt-4 max-w-md text-paper/70">
              Weekends get us excited. Running a fest, a market or a college event? Invite us and we
              bring the stickers, the Cricut and the crowd.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/book/" className="btn btn-primary">
                Invite us to your event
              </Link>
              <a href={site.contact.instagramDm} target="_blank" rel="noopener" className="btn btn-ghost">
                Ask where we are next
              </a>
            </div>
          </div>
          }
        />
      </div>
    </div>
  );
}
