import { Seo } from "@/components/Seo";
import movingCorgi from "@/assets/domain-moving-corgi.jpg";

const DomainTransfer = () => (
  <main className="flex min-h-screen flex-col items-center bg-background px-6 py-10 text-center sm:py-14">
    <Seo
      title="Domain Transferring | The Scrub Boutique ULTD"
      description="This domain is currently transferring. The Scrub Boutique ULTD will be back soon."
      canonicalPath="/"
    />
    <p className="mb-8 font-display text-xl text-primary sm:text-2xl">The Scrub Boutique ULTD</p>
    <div className="w-full max-w-3xl">
      <p className="mb-3 text-sm font-medium uppercase text-secondary">A little moving-day maintenance</p>
      <h1 className="text-4xl font-semibold leading-tight text-primary sm:text-5xl">
        This Domain Is<br className="hidden sm:block" /> Currently Transferring
      </h1>
      <p className="mt-5 text-lg text-muted-foreground">Please bear with us. Our moving crew has very short legs.</p>
      <img
        src={movingCorgi}
        alt="A determined corgi in teal scrubs moving a wobbly stack of boxes with a hand truck."
        width={1536}
        height={1024}
        fetchPriority="high"
        className="mx-auto mt-8 h-auto w-full max-w-2xl rounded-lg"
      />
      <p className="mt-6 text-base text-muted-foreground">Thanks for your patience — we’ll be back soon!</p>
    </div>
  </main>
);

export default DomainTransfer;