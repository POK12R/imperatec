import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageCircle,
  Shield
} from "lucide-react";

const ContactSection = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Telefone",
      info: "(11) 99999-9999",
      description: "Ligação ou WhatsApp",
      action: "tel:+5511999999999"
    },
    {
      icon: Mail,
      title: "E-mail", 
      info: "contato@imperatec.com.br",
      description: "Resposta em até 2h",
      action: "mailto:contato@imperatec.com.br"
    },
    {
      icon: MapPin,
      title: "Localização",
      info: "São Paulo - SP",
      description: "Atendemos toda região",
      action: null
    },
    {
      icon: Clock,
      title: "Horário",
      info: "Seg-Sex: 8h às 18h",
      description: "Sáb: 8h às 14h",
      action: null
    }
  ];

  return (
    <section id="contato" className="py-20 bg-gradient-hero relative overflow-hidden">
      {/* Geometric Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary-glow transform rotate-45"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-accent transform -rotate-12"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-primary-glow transform rotate-12"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary-foreground mb-4">
            Fale Conosco - Orçamento Sem Custo
          </h2>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">
            Entre em contato agora e receba seu orçamento gratuito. 
            Atendimento em horário comercial.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <Card className="shadow-elegant bg-background/95 backdrop-blur">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <MessageCircle className="w-8 h-8 text-primary" />
                <h3 className="text-2xl font-bold text-primary">
                  Solicite Seu Orçamento
                </h3>
              </div>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Nome Completo *
                    </label>
                    <Input 
                      placeholder="Digite seu nome"
                      className="h-12"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Telefone *
                    </label>
                    <Input 
                      placeholder="(11) 99999-9999"
                      className="h-12"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    E-mail *
                  </label>
                  <Input 
                    type="email"
                    placeholder="seu@email.com"
                    className="h-12"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Cidade
                  </label>
                  <Input 
                    placeholder="Ex: São Paulo - SP"
                    className="h-12"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Descreva seu problema ou projeto *
                  </label>
                  <Textarea 
                    placeholder="Descreva detalhes sobre infiltrações, vazamentos ou serviços necessários..."
                    className="min-h-[120px]"
                    required
                  />
                </div>

                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">
                    Seus dados estão protegidos. Não compartilhamos informações com terceiros.
                  </p>
                </div>

                <Button className="w-full h-14 bg-accent hover:bg-accent/90 text-accent-foreground text-lg font-bold">
                  Enviar Solicitação - Orçamento Gratuito
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                  📞 Resposta garantida em até 2 horas úteis
                </p>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {contactInfo.map((contact, index) => (
                <Card key={index} className="bg-background/95 backdrop-blur hover:shadow-glow transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                        <contact.icon className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-primary mb-1">
                          {contact.title}
                        </h4>
                        {contact.action ? (
                          <a 
                            href={contact.action}
                            className="text-lg font-semibold text-accent hover:text-accent/80 transition-colors block"
                          >
                            {contact.info}
                          </a>
                        ) : (
                          <p className="text-lg font-semibold text-foreground">
                            {contact.info}
                          </p>
                        )}
                        <p className="text-sm text-muted-foreground">
                          {contact.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Contact CTA */}
            <Card className="bg-accent">
              <CardContent className="p-8 text-center">
                <Phone className="w-12 h-12 text-accent-foreground mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-accent-foreground mb-3">
                  Fale Conosco
                </h3>
                <p className="text-accent-foreground/90 mb-6">
                  Entre em contato em nosso horário comercial!
                </p>
                <Button 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-bold"
                >
                  (11) 99999-9999
                </Button>
              </CardContent>
            </Card>

            {/* Guarantee Badge */}
            <Card className="bg-gradient-primary">
              <CardContent className="p-6 text-center">
                <Shield className="w-10 h-10 text-primary-foreground mx-auto mb-3" />
                <h4 className="text-xl font-bold text-primary-foreground mb-2">
                  Garantia de 5 Anos
                </h4>
                <p className="text-primary-foreground/90 text-sm">
                  Garantimos todos os nossos serviços de impermeabilização por 5 anos completos.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;