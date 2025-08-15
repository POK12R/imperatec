import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Droplets, 
  Building, 
  Home, 
  Shield, 
  Wrench, 
  CheckCircle,
  ArrowRight
} from "lucide-react";
import iconWaterproofing from "@/assets/icon-waterproofing.jpg";
import iconConstruction from "@/assets/icon-construction.jpg";
import iconWarranty from "@/assets/icon-warranty.jpg";

const ServicesSection = () => {
  const mainServices = [
    {
      icon: Droplets,
      title: "Impermeabilização",
      description: "Sistemas completos de impermeabilização para lajes, piscinas, banheiros e áreas molhadas.",
      features: ["Garantia de 5 anos", "Materiais premium", "Tecnologia avançada"],
      image: iconWaterproofing
    },
    {
      icon: Building,
      title: "Reformas Prediais",
      description: "Reformas completas em prédios residenciais e comerciais com foco em durabilidade.",
      features: ["Projeto completo", "Execução profissional", "Pós-obra garantido"], 
      image: iconConstruction
    },
    {
      icon: Shield,
      title: "Manutenção Preventiva",
      description: "Programas de manutenção para evitar problemas futuros e preservar seu patrimônio.",
      features: ["Inspeções periódicas", "Relatórios técnicos", "Correções preventivas"],
      image: iconWarranty
    }
  ];

  const specificServices = [
    { icon: Home, title: "Impermeabilização de Lajes", description: "Proteção total contra infiltrações" },
    { icon: Droplets, title: "Tratamento de Piscinas", description: "Impermeabilização e revestimentos" },
    { icon: Building, title: "Fachadas Prediais", description: "Limpeza e impermeabilização" },
    { icon: Wrench, title: "Manutenção Preventiva", description: "Cuidados regulares e reparos" },
    { icon: Shield, title: "Consultoria Técnica", description: "Análise e diagnóstico especializado" },
    { icon: CheckCircle, title: "Vistoria Gratuita", description: "Avaliação completa sem custo" }
  ];

  return (
    <section id="servicos" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-4">
            Nossos Serviços
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Soluções completas em impermeabilização e reformas com garantia de 5 anos. 
            Proteja seu patrimônio com nossa expertise comprovada.
          </p>
        </div>

        {/* Main Services */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {mainServices.map((service, index) => (
            <Card key={index} className="group hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <service.icon className="w-10 h-10 text-primary-foreground" />
                  </div>
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="absolute -top-2 -right-2 w-8 h-8 rounded-full opacity-80"
                  />
                </div>
                
                <h3 className="text-2xl font-bold text-primary mb-4 text-center">
                  {service.title}
                </h3>
                
                <p className="text-muted-foreground mb-6 text-center">
                  {service.description}
                </p>

                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground group">
                  Solicitar Orçamento
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Specific Services */}
        <div className="bg-muted rounded-3xl p-8">
          <h3 className="text-3xl font-bold text-primary text-center mb-12">
            Serviços Especializados
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {specificServices.map((service, index) => (
              <div key={index} className="bg-background rounded-xl p-6 hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <service.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-2">
                      {service.title}
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <Card className="bg-gradient-primary max-w-4xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-3xl font-bold text-primary-foreground mb-4">
                Precisa de Impermeabilização?
              </h3>
              <p className="text-primary-foreground/90 text-lg mb-8">
                Entre em contato conosco e receba um orçamento gratuito. 
                Atendimento especializado e garantia de 5 anos.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground px-8">
                  Orçamento Gratuito
                </Button>
                <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8">
                  (11) 99999-9999
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;