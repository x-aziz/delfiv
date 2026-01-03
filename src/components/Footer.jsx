import React from "react";
import { Facebook, Linkedin } from "lucide-react";

  const Footer = () => {
    return (
      <footer className="bg-gray-900 border-t border-white/10 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-primary-500 to-purple-500 bg-clip-text text-transparent mb-4">
                DELFIV
              </h3>
              <p className="text-gray-400 mb-6">
                Votre partenaire technologique de confiance depuis 1990
              </p>
              <div className="flex gap-4">
                <a
                  href="https://web.facebook.com/delfiv.dz?_rdc=1&_rdr#"
                  className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary-500/20 transition-colors"
                >
                  <Facebook size={20} />
                </a>
                <a
                  href="https://www.linkedin.com/search/results/all/?fetchDeterministicClustersOnly=true&heroEntityKey=urn%3Ali%3Aorganization%3A18957410&keywords=delfiv&origin=RICH_QUERY_TYPEAHEAD_HISTORY&position=0&searchId=3683a95c-79d3-45e8-8d8c-7ca3a56d5de2&sid=Eh!&spellCorrectionEnabled=true"
                  className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary-500/20 transition-colors"
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Solutions</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="/solutions" className="hover:text-white transition-colors">
                    LOGICOM
                  </a>
                </li>
                <li>
                  <a href="/tsplus" className="hover:text-white transition-colors">
                    TS PLUS
                  </a>
                </li>
                <li>
                  <a href="/support" className="hover:text-white transition-colors">
                    Support
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Entreprise</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    À propos
                  </a>
                </li>
                <li>
                  <a href="/services" className="hover:text-white transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="/contact" className="hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Alger: 023757360</li>
                <li>Ghardaia: +213 (0) 661 58 01 03</li>
                <li>El Eulma: +213 (0) 699 30 09 00</li>
                <li>Oran: +213 (0) 552 29 77 494</li>
                <li>info@delfiv.com</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 text-center text-gray-400">
            <p>
              &copy; 2025 DELFIV. Tous droits réservés. | Développé avec
              excellence
            </p>
            
          </div>
        </div>
      </footer>
    );
  };

export default Footer;