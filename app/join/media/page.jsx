import Link from 'next/link';

export const metadata = {
  title: 'Join the Media Team',
  description:
    'Apply to join the Media Team at AWS Student Builder Group at Hamdard University Islamabad Campus.',
};

const EXPERTISE = ['Photography', 'Videography', 'Reels', 'Editing'];

const BULLET_TILES = [
  '/tiles/D3.svg',
  '/tiles/B2.svg',
  '/tiles/A3.svg',
  '/tiles/C2.svg',
];

export default function MediaTeamPage() {
  return (
    <main className="hire">
      <header className="bg-black text-white">
        <div className="mx-auto max-w-content px-4 py-8 sm:px-6 md:py-12 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-wider text-neutral-300">
            AWS Student Builder Group · Hamdard University Islamabad
          </p>
          <h1 className="mt-4 max-w-[82%] font-mono text-[clamp(2.1rem,5vw,4.25rem)] font-semibold leading-[1.08] tracking-[-0.055em]">
            Join the Media Team
          </h1>
          <p className="mt-4 max-w-[min(62ch,80%)] text-base text-neutral-300 sm:text-lg">
            Can you capture a campus event in photos, video or a 30-second reel? Show us what you can do with your phone or camera.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href="#apply"
              className="inline-flex items-center bg-accent-green px-5 py-3.5 font-sans text-base font-bold text-[#080808] hover:bg-[#a1ff87]"
            >
              Apply now ↓
            </a>
            <span className="text-sm text-neutral-300">About 1 minute</span>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-content px-4 py-8 sm:px-6 md:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-9 md:grid-cols-[36%_minmax(0,1fr)] md:gap-[10%]">
          <section>
            <h2 className="font-mono text-[clamp(1.6rem,3vw,2.1rem)] font-semibold leading-[1.16] tracking-[-0.03em]">
              Why join?
            </h2>
            <ul className="m-0 mt-5 list-none p-0">
              {[
                'Dedicated AWS swag for team members',
                'A chance to showcase your work to the global AWS community',
                'Lead event coverage, from planning shots to publishing the final reel',
                'Meet industry speakers and build your portfolio with real event work',
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex items-center gap-4 border-t border-neutral-300 py-3.5"
                >
                  <img
                    src={BULLET_TILES[i % BULLET_TILES.length]}
                    alt=""
                    width={30}
                    height={30}
                    className="h-[30px] w-[30px] shrink-0 md:h-8 md:w-8"
                  />
                  <span className="text-base text-ink">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section id="apply" className="scroll-mt-8">
            <h2 className="font-mono text-[clamp(1.6rem,3vw,2.1rem)] font-semibold leading-[1.16] tracking-[-0.03em]">
              Your application
            </h2>

            <form
              action="https://formsubmit.co/awssbghuic@gmail.com"
              method="POST"
              className="mt-6 grid gap-4"
              aria-label="Media team application"
            >
              <input type="hidden" name="_subject" value="New Media Team Application — AWS SBG HUIC" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_next" value="https://aws-sbg-huic.netlify.app/join/media" />
              <input type="text" name="_honey" style={{ display: 'none' }} />

              <div>
                <label htmlFor="fullName" className="block font-bold">
                  Full name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  className="mt-1.5 block min-h-[46px] w-full border border-neutral-500 bg-white px-3 py-2.5 text-base"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1.7fr_1fr]">
                <div>
                  <label htmlFor="department" className="block font-bold">
                    Department
                  </label>
                  <input
                    id="department"
                    name="department"
                    type="text"
                    required
                    className="mt-1.5 block min-h-[46px] w-full border border-neutral-500 bg-white px-3 py-2.5 text-base"
                  />
                </div>
                <div>
                  <label htmlFor="semester" className="block font-bold">
                    Semester
                  </label>
                  <select
                    id="semester"
                    name="semester"
                    required
                    className="mt-1.5 block min-h-[46px] w-full border border-neutral-500 bg-white px-3 py-2.5 text-base"
                  >
                    <option value="">Select</option>
                    <option>1st</option>
                    <option>2nd</option>
                    <option>3rd</option>
                    <option>4th</option>
                    <option>5th</option>
                    <option>6th</option>
                    <option>7th</option>
                    <option>8th</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="huicEmail" className="block font-bold">
                  HUIC email
                </label>
                <input
                  id="huicEmail"
                  name="huicEmail"
                  type="email"
                  required
                  className="mt-1.5 block min-h-[46px] w-full border border-neutral-500 bg-white px-3 py-2.5 text-base"
                />
              </div>

              <div>
                <label htmlFor="personalEmail" className="block font-bold">
                  Personal email
                </label>
                <input
                  id="personalEmail"
                  name="personalEmail"
                  type="email"
                  required
                  className="mt-1.5 block min-h-[46px] w-full border border-neutral-500 bg-white px-3 py-2.5 text-base"
                />
              </div>

              <div>
                <label htmlFor="whatsapp" className="block font-bold">
                  WhatsApp number
                </label>
                <input
                  id="whatsapp"
                  name="whatsapp"
                  type="tel"
                  required
                  className="mt-1.5 block min-h-[46px] w-full border border-neutral-500 bg-white px-3 py-2.5 text-base"
                />
              </div>

              <fieldset className="min-w-0 border-0 p-0">
                <legend className="block p-0 font-bold">
                  Your expertise{' '}
                  <span className="ml-1.5 text-sm font-medium text-neutral-600">
                    Choose all that apply
                  </span>
                </legend>
                <div className="mt-2 flex flex-wrap">
                  {EXPERTISE.map((skill) => (
                    <label
                      key={skill}
                      className="mr-1.5 mt-1.5 inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-neutral-500 px-3 py-2 font-medium has-[:checked]:border-[#20660c] has-[:checked]:bg-[#dcffd4]"
                    >
                      <input
                        type="checkbox"
                        name="expertise"
                        value={skill}
                        className="h-4 w-4 accent-[#111]"
                      />
                      <span className="text-base">{skill}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div>
                <label htmlFor="device" className="block font-bold">
                  Phone or camera you own
                </label>
                <input
                  id="device"
                  name="device"
                  type="text"
                  placeholder="Brand and model"
                  className="mt-1.5 block min-h-[46px] w-full border border-neutral-500 bg-white px-3 py-2.5 text-base"
                />
              </div>

              <div>
                <label htmlFor="why" className="block font-bold">
                  Why do you want to join?
                </label>
                <textarea
                  id="why"
                  name="why"
                  rows={3}
                  required
                  placeholder="One or two sentences"
                  className="mt-1.5 block min-h-[46px] w-full border border-neutral-500 bg-white px-3 py-2.5 text-base"
                />
              </div>

              <fieldset className="mt-2 border-t border-neutral-300 pt-4">
                <legend className="text-base font-bold">
                  Social links &amp; sample work{' '}
                  <span className="ml-1.5 text-sm font-medium text-neutral-600">
                    Optional
                  </span>
                </legend>

                <div className="mt-3 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="instagram" className="block font-bold">Instagram</label>
                    <input
                      id="instagram"
                      name="instagram"
                      type="url"
                      placeholder="https://"
                      className="mt-1.5 block min-h-[46px] w-full border border-neutral-500 bg-white px-3 py-2.5 text-base"
                    />
                  </div>
                  <div>
                    <label htmlFor="linkedin" className="block font-bold">LinkedIn</label>
                    <input
                      id="linkedin"
                      name="linkedin"
                      type="url"
                      placeholder="https://"
                      className="mt-1.5 block min-h-[46px] w-full border border-neutral-500 bg-white px-3 py-2.5 text-base"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="drive" className="block font-bold">
                      Sample work (Google Drive)
                    </label>
                    <p className="mt-1 text-sm font-medium text-neutral-700">
                      Upload your work to Google Drive, allow viewing by anyone with the link, then paste the link below.
                    </p>
                    <input
                      id="drive"
                      name="drive"
                      type="url"
                      placeholder="https://"
                      className="mt-2 block min-h-[46px] w-full border border-neutral-500 bg-white px-3 py-2.5 text-base"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="otherLink" className="block font-bold">Other link</label>
                    <input
                      id="otherLink"
                      name="otherLink"
                      type="url"
                      placeholder="https://"
                      className="mt-1.5 block min-h-[46px] w-full border border-neutral-500 bg-white px-3 py-2.5 text-base"
                    />
                  </div>
                </div>
              </fieldset>

              <button
                type="submit"
                className="mt-2 inline-flex items-center justify-self-start bg-accent-green px-5 py-3.5 font-sans text-base font-bold text-[#080808] hover:bg-[#a1ff87]"
              >
                Submit application →
              </button>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}