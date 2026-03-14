import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Calendar, Users, Building2, ChefHat, BarChart3, Shield } from 'lucide-react';

const features = [
  { icon: Calendar, title: 'Booking Management', description: 'Seamlessly manage all your event bookings with calendar views and real-time updates.' },
  { icon: Building2, title: 'Venue Control', description: 'Track venue availability, capacity, and pricing all in one place.' },
  { icon: ChefHat, title: 'Catering Services', description: 'Customize menus and packages for every event with ease.' },
  { icon: Users, title: 'Staff Scheduling', description: 'Assign staff, track attendance, and manage roles efficiently.' },
  { icon: BarChart3, title: 'Analytics & Reports', description: 'Gain insights with comprehensive reports and KPI tracking.' },
  { icon: Shield, title: 'Secure & Reliable', description: 'Enterprise-grade security to protect your business data.' },
];

export const Landing = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">B</span>
            </div>
            <span className="text-xl font-bold">Banquet MS</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link to="/login">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto text-center max-w-4xl">
          <h1 className="text-5xl font-bold mb-6">
            Streamline Your <span className="text-primary">Banquet Operations</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            The complete management solution for banquet halls, event venues, and catering businesses. 
            Manage bookings, staff, inventory, and billing all in one powerful platform.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link to="/login">
              <Button size="lg" className="px-8">
                Start Free Trial
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="px-8">
              Watch Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Everything You Need</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Powerful features designed to help you manage every aspect of your banquet business.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-card p-6 rounded-xl border border-border hover:shadow-lg transition-shadow"
              >
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Business?</h2>
          <p className="mb-8 opacity-90 max-w-2xl mx-auto">
            Join hundreds of banquet managers who have streamlined their operations with our platform.
          </p>
          <Link to="/login">
            <Button size="lg" variant="secondary" className="px-8">
              Get Started Today
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>© 2025 Banquet Management System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
