import { Link } from "react-router-dom";
import kogenticLogo from "@/assets/kogentic-logo.png";

const Footer = () => {
  return (
    <footer className="bg-secondary border-t border-border/10 py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">

          {/* MAIN */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">

            {/* BRAND */}
            <div className="col-span-2 md:col-span-1">
              <a href="#" className="flex items-center mb-4">
                <img
                  src={kogenticLogo}
                  alt="Kogentic"
                  className="h-8 w-auto brightness-0 invert"
                />
              </a>

              <p className="text-sm text-secondary-foreground/60 leading-relaxed">
                Autonomous AI sales agents that find leads, run outreach, and book meetings.
              </p>
            </div>

            {/* PRODUCT */}
            <div>
              <h4 className="font-semibold text-secondary-foreground mb-4">
                Product
              </h4>
              <ul className="space-y-3 text-sm text-secondary-foreground/60">
                <li><Link to="/features" className="hover:text-primary">Features</Link></li>
                <li><Link to="/pricing" className="hover:text-primary">Pricing</Link></li>
                <li>Integrations</li>
                <li>API</li>
              </ul>
            </div>

            {/* COMPANY */}
            <div>
              <h4 className="font-semibold text-secondary-foreground mb-4">
                Company
              </h4>
              <ul className="space-y-3 text-sm text-secondary-foreground/60">
                <li><Link to="/about" className="hover:text-primary">About</Link></li>
                <li>Blog</li>
                <li>Careers</li>
                <li>Contact</li>
                {/* <li><Link to="/blog" className="hover:text-primary">Blog</Link></li>
                <li><Link to="/careers" className="hover:text-primary">Careers</Link></li>
                <li><Link to="/contact" className="hover:text-primary">Contact</Link></li> */}
              </ul>
            </div>

            {/* RESOURCES */}
            <div>
              <h4 className="font-semibold text-secondary-foreground mb-4">
                Resources
              </h4>
              <ul className="space-y-3 text-sm text-secondary-foreground/60">
                <li>Documentation</li>
                <li>Help Center</li>
                <li>Community</li>
                <li>Changelog</li>
                {/* <li><a href="#" className="hover:text-primary">Documentation</a></li>
                <li><a href="#" className="hover:text-primary">Help Center</a></li>
                <li><a href="#" className="hover:text-primary">Community</a></li>
                <li><a href="#" className="hover:text-primary">Changelog</a></li> */}
              </ul>
            </div>

            {/* LEGAL */}
            <div>
              <h4 className="font-semibold text-secondary-foreground mb-4">
                Legal
              </h4>
              <ul className="space-y-3 text-sm text-secondary-foreground/60">
                <li><Link to="/privacy" className="hover:text-primary">Privacy</Link></li>
                <li><Link to="/terms" className="hover:text-primary">Terms</Link></li>
                <li><Link to="/security" className="hover:text-primary">Security</Link></li>
                <li>GDPR</li>
                {/* <li><a href="#" className="hover:text-primary">GDPR</a></li> */}
              </ul>
            </div>

          </div>

          {/* BOTTOM */}
          <div className="pt-8 border-t border-secondary-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-4">

            <p className="text-sm text-secondary-foreground/50">
              © {new Date().getFullYear()} Kogentic. All rights reserved.
            </p>

            <div className="flex items-center gap-6 text-sm text-secondary-foreground/50">
              <a href="#" className="hover:text-primary">Twitter</a>
              <a href="#" className="hover:text-primary">LinkedIn</a>
              <a href="#" className="hover:text-primary">GitHub</a>
            </div>

          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;