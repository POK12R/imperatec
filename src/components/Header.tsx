import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-background border-b border-border">
      {/* Top contact bar */}
      <div className="bg-primary text-primary-foreground py-2">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center md:justify-between items-center text-sm gap-4">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>(11) 99999-9999</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>contato@imperatec.com.br</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>São Paulo - SP</span>
              </div>
            </div>
            <div className="hidden md:block text-sm">
              Orçamento Gratuito - Horário Comercial
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="bg-background py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">I</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-primary">IMPERATEC</h1>
                <p className="text-xs text-muted-foreground">Reformas e Impermeabilização</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#inicio" className="text-foreground hover:text-primary transition-colors">Início</a>
              <a href="#sobre" className="text-foreground hover:text-primary transition-colors">Sobre</a>
              <a href="#servicos" className="text-foreground hover:text-primary transition-colors">Serviços</a>
              <a href="#portfolio" className="text-foreground hover:text-primary transition-colors">Portfólio</a>
              <a href="#contato" className="text-foreground hover:text-primary transition-colors">Contato</a>
            </div>
            
            <Button variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Solicitar Orçamento
            </Button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;