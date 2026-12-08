import Head from "next/head";
import Navbar from "../shared/components/Navbar";
import Footer from "../shared/components/Footer";
import { useTheme } from "../shared/hooks/useTheme";

// The privacy policy for jazzharris.com and for the small personal tools Jazz runs for herself (Dec 8: Google asks a
// published app for one; her Raspberry Pi's backup tool signs in to her own Google Drive as "jazz-pi-backup").
// Plain facts only: keep it in step with what the site and those tools really do.
const UPDATED = "December 8, 2026";

function Section({ title, children }) {
  return (
    <section className="mt-8">
      <h2 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        {title}
      </h2>
      <div className="mt-2 space-y-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-base">
        {children}
      </div>
    </section>
  );
}

export default function Privacy() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <Head>
        <title>Privacy — Jazz Harris</title>
        <meta
          name="description"
          content="How jazzharris.com and Jazz Harris's personal tools handle information."
        />
      </Head>

      <main className="flex min-h-screen flex-col bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
        <Navbar theme={theme} toggleTheme={toggleTheme} />

        <article className="mx-auto w-full max-w-2xl flex-1 px-4 pb-24 pt-32 sm:px-6">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Privacy
          </h1>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Last updated {UPDATED}
          </p>

          <Section title="This website">
            <p>
              jazzharris.com is a portfolio. It has no accounts, no ads and no
              tracking cookies. If you send a project request through the
              contact form, your message and the details you type in are kept by
              the site&apos;s host, Netlify, so I can read and answer it. They
              are used only for that, and never sold or shared.
            </p>
          </Section>

          <Section title="My personal tools">
            <p>
              I also run a few small tools for myself, such as a backup job on
              my own Raspberry Pi. Some of them sign in to my own Google account
              (for example, &quot;jazz-pi-backup&quot; copies encrypted backups
              to my Google Drive). They are used only by me, on my own accounts.
            </p>
            <p>
              The backup tool can see only the files it creates in my Drive. It
              does not read my other files, email or contacts. Its sign-in is
              stored only on my own device, and nothing it handles is shared
              with anyone.
            </p>
          </Section>

          <Section title="Questions or removal">
            <p>
              To ask about anything here, or to have a message you sent me
              deleted, use the contact form on the home page.
            </p>
          </Section>
        </article>

        <Footer />
      </main>
    </>
  );
}
