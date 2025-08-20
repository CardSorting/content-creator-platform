import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Content Creator Platform
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Monetize your content with paywalls, subscriptions, and PPV access.
            Connect with your audience and get paid for your creative work.
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/auth/signin">Get Started</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/explore">Explore Creators</Link>
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-6 rounded-lg border bg-card">
            <h3 className="text-xl font-semibold mb-4">For Creators</h3>
            <p className="text-muted-foreground">
              Set up paywalls, manage subscriptions, and build direct relationships with your fans.
            </p>
          </div>
          <div className="text-center p-6 rounded-lg border bg-card">
            <h3 className="text-xl font-semibold mb-4">Flexible Pricing</h3>
            <p className="text-muted-foreground">
              Offer subscriptions, one-time payments, or exclusive content bundles.
            </p>
          </div>
          <div className="text-center p-6 rounded-lg border bg-card">
            <h3 className="text-xl font-semibold mb-4">Direct Access</h3>
            <p className="text-muted-foreground">
              No middlemen, no algorithms. Connect directly with your most dedicated supporters.
            </p>
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-3xl font-bold mb-8">Ready to start creating?</h2>
          <Button asChild size="lg">
            <Link href="/auth/signin">Join the Platform</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
