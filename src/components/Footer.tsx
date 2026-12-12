import { Link } from "react-router-dom";
import { Linkedin, Mail, Phone } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white py-20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="mb-6 block">
              <img src="/wtc-logo-wit.png" alt="WE THE CROWD" className="h-12 w-auto object-contain" />
            </Link>
            <p className="text-gray-400 max-w-sm mb-8">
              Creatieve oplossingen. Strakke uitvoering. Blijvende impact.
            </p>
            <div className="flex gap-4">
              <a href="https://www.linkedin.com/in/luca-dik-78390b1b5/" target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-accent hover:text-black transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:luca@wethecrowd.nl" className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-accent hover:text-black transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Menu */}
          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-gray-400">Menu</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/over-luca" className="text-gray-400 hover:text-white transition-colors">Over mij</Link></li>
              <li><Link to="/dit-doe-ik-graag" className="text-gray-400 hover:text-white transition-colors">Diensten</Link></li>
              <li><Link to="/projecten" className="text-gray-400 hover:text-white transition-colors">Projecten</Link></li>
              <li><Link to="/jubileum" className="text-gray-400 hover:text-white transition-colors">Jubileum</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-gray-400">Contact</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-center gap-3 whitespace-nowrap">
                <Mail className="w-4 h-4 shrink-0" />
                <a href="mailto:luca@wethecrowd.nl" className="hover:text-white transition-colors">luca@wethecrowd.nl</a>
              </li>
              <li className="flex items-center gap-3 whitespace-nowrap">
                <Phone className="w-4 h-4 shrink-0" />
                <a href="tel:+31646964338" className="hover:text-white transition-colors">+31 6 46 96 43 38</a>
              </li>
              {/* Adres als <address>, zodat het adres in de LocalBusiness-data
                  ook zichtbaar op de site staat. */}
              <li>
                <address className="not-italic text-sm leading-relaxed">
                  Mozartweg 56h<br />
                  3816 LT Amersfoort<br />
                  Nederland
                </address>
              </li>
              <li className="text-sm">
                KVK 92394469
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© {currentYear} WE THE CROWD. Alle rechten voorbehouden.</p>
          <div className="flex gap-8">
            <a href="/algemene-voorwaarden.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Algemene Voorwaarden</a>
            <a href="/privacy.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
