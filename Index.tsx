import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sprout, ShoppingBasket, TrendingUp, Shield } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm fixed top-0 w-full z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sprout className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl text-foreground">AgroMarket</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link to="/register">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
              Direct from Farm <br />
              <span className="text-primary">to Your Table</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Connecting farmers directly with consumers. Fair prices, fresh produce, zero middlemen.
            </p>
            <div className="flex gap-4 justify-center pt-4">
              <Link to="/register?role=buyer">
                <Button size="lg" className="gap-2">
                  <ShoppingBasket className="h-5 w-5" />
                  Shop Fresh Produce
                </Button>
              </Link>
              <Link to="/register?role=farmer">
                <Button size="lg" variant="outline" className="gap-2">
                  <Sprout className="h-5 w-5" />
                  Start Selling
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
            Why Choose AgroMarket?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card p-6 rounded-lg border border-border">
              <TrendingUp className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-foreground">Fair Pricing</h3>
              <p className="text-muted-foreground">
                Direct transactions ensure farmers get fair value and consumers pay reasonable prices.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border">
              <Sprout className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-foreground">Fresh & Local</h3>
              <p className="text-muted-foreground">
                Get access to the freshest produce directly from local farms in your area.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border">
              <Shield className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-foreground">Secure Platform</h3>
              <p className="text-muted-foreground">
                Safe and transparent transactions with verified farmers and secure payment options.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>&copy; 2025 AgroMarket. Empowering farmers, serving consumers.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
