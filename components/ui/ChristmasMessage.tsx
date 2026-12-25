import { useEffect, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";

const EXPIRES_AT = new Date("2027-01-07T00:00:00+01:00").getTime();

export default function ChristmasMessage() {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);

  // Checked on the client so a statically built page still expires
  useEffect(() => setVisible(Date.now() < EXPIRES_AT), []);

  if (!visible) return null;

  return (
    <section className="py-14">
      <Reveal>
        <article className="glass max-w-[760px] mx-auto p-7 md:p-10 text-ink leading-relaxed">
          <span className="eyebrow">Rotary Club of Agbara | District 9111, Nigeria</span>
          <h2 className="font-display text-[2rem] mt-2.5">
            Christmas Message from the President
          </h2>

          <div id="christmas-message" className="mt-5 space-y-4">
            <p className="italic">Fellow Rotarians, Distinguished Friends and Families,</p>
            <p>
              Christmas is more than a season of celebration; it is a season of love,
              sacrifice, generosity and renewed hope. It reminds us of the greatest gift
              of all — the gift of love, demonstrated through the birth of Jesus Christ.
            </p>
            <p>
              As we celebrate this beautiful season, I am filled with gratitude for the
              privilege of serving alongside a family of committed Rotarians whose
              passion, dedication and generosity continue to give meaning to our shared
              purpose.
            </p>

            {expanded && (
              <>
                <p>
                  Together, we have demonstrated that Rotary is more than an
                  organisation; it is a family bound by fellowship, strengthened by
                  service and united by the desire to make a difference. Every
                  contribution, every act of kindness, every sacrifice and every life
                  touched is a testimony to what we can achieve when we put{" "}
                  <em>Service Above Self.</em>
                </p>
                <p>
                  To every member of our great club, I say thank you. Thank you for your
                  commitment, your understanding, your support and, most importantly, for
                  believing in the ideals of Rotary. Our journey may not always have been
                  without challenges, but our collective determination has continued to
                  remind us that our strength lies in our unity.
                </p>
                <p>
                  As we celebrate Christmas, may we extend the joy beyond our homes and
                  tables. Let us remember the less privileged, bring smiles to the faces
                  of those in need, encourage the discouraged and become a source of hope
                  wherever we find ourselves.
                </p>
                <p className="italic">
                  My Christmas wish is that the light of this season will illuminate our
                  homes, strengthen our relationships, renew our friendships and inspire
                  us to serve with even greater purpose.
                </p>
                <p>
                  May the coming year bring us greater opportunities, stronger
                  fellowship, remarkable achievements and a renewed commitment to making
                  Rotary Club of Agbara a club that leaves lasting footprints in the
                  lives of people and communities.
                </p>
                <p>
                  On behalf of my family and the leadership of Rotary Club of Agbara, I
                  wish every Rotarian, our families and friends a{" "}
                  <em>Merry Christmas and a prosperous New Year!</em>
                </p>
                <p>
                  Let us keep the spirit of Christmas alive, not just in what we
                  celebrate, but in how we live, love and serve.
                </p>
                <p className="italic">
                  Together, we are stronger. Together, we serve. Together, we make a
                  difference!
                </p>
                <div>
                  <p>Yours in Rotary,</p>
                  <p className="font-semibold mt-3">THE PRESIDENT</p>
                  <p>Rotary Club of Agbara</p>
                  <p>District 9111, Nigeria</p>
                </div>
                <p className="font-semibold">SERVICE ABOVE SELF!</p>
              </>
            )}
          </div>

          <button
            type="button"
            className="mt-6 font-semibold underline underline-offset-4"
            aria-expanded={expanded}
            aria-controls="christmas-message"
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded ? "Show less" : "Read the full message"}
          </button>
        </article>
      </Reveal>
    </section>
  );
}