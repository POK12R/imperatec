import { Phone, Mail, MapPin, Clock, Shield } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-xl">I</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">IMPERATEC</h3>
                <p className="text-sm opacity-90">Reformas e Impermeabilização</p>
              </div>
            </div>
            <p className="text-primary-foreground/80 mb-4">
              Especialistas em impermeabilização com garantia de 5 anos. 
              Protegemos seu patrimônio há mais de 15 anos.
            </p>
            <div className="flex items-center gap-2 text-accent">
              <Shield className="w-5 h-5" />
              <span className="font-semibold">Garantia de 5 Anos</span>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-4">Nossos Serviços</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>• Impermeabilização de Lajes</li>
              <li>• Reformas Prediais</li>
              <li>• Tratamento de Piscinas</li>
              <li>• Fachadas e Coberturas</li>
              <li>• Manutenção Preventiva</li>
              <li>• Consultoria Técnica</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-4">Contato</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent" />
                <div>
                  <p className="font-semibold">(11) 99999-9999</p>
                  <p className="text-sm opacity-80">WhatsApp disponível</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent" />
                <div>
                  <p className="font-semibold">contato@imperatec.com.br</p>
                  <p className="text-sm opacity-80">Resposta em 2h</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-accent" />
                <div>
                  <p className="font-semibold">São Paulo - SP</p>
                  <p className="text-sm opacity-80">Atendemos toda região</p>
                </div>
              </div>
            </div>
          </div>

          {/* Business Hours */}
          <div>
            <h4 className="text-lg font-bold mb-4">Horário de Atendimento</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-accent mt-0.5" />
                <div>
                  <p className="font-semibold">Segunda a Sexta</p>
                  <p className="text-sm opacity-80">8:00h às 18:00h</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-accent mt-0.5" />
                <div>
                  <p className="font-semibold">Sábado</p>
                  <p className="text-sm opacity-80">8:00h às 14:00h</p>
                </div>
              </div>
              <div className="bg-accent/20 p-3 rounded-lg mt-4">
                <p className="font-semibold text-accent">Horário Comercial</p>
                <p className="text-sm opacity-90">Seg-Sex: 8h-18h | Sáb: 8h-14h</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/60 text-sm">
              © 2024 Imperatec Reformas e Impermeabilização. Todos os direitos reservados.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#inicio" className="hover:text-accent transition-colors">Início</a>
              <a href="#sobre" className="hover:text-accent transition-colors">Sobre</a>
              <a href="#servicos" className="hover:text-accent transition-colors">Serviços</a>
              <a href="#portfolio" className="hover:text-accent transition-colors">Portfólio</a>
              <a href="#contato" className="hover:text-accent transition-colors">Contato</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;