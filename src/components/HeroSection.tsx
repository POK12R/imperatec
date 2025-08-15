import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Clock, Award } from "lucide-react";
import heroImage from "@/assets/hero-waterproofing.jpg";

const HeroSection = () => {
  return (
    <section id="inicio" className="relative min-h-screen bg-gradient-hero overflow-hidden">
      {/* Geometric background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary-glow transform rotate-45"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-primary-glow transform -rotate-12"></div>
        <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-accent transform rotate-12"></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in">
              Impermeabilização de Lajes
              <span className="block text-accent"> com Garantia de 5 Anos</span>
            </h1>
            
            <p className="text-xl text-primary-foreground/90 mb-8 animate-fade-in max-w-2xl">
              Soluções profissionais em impermeabilização para prédios e residências. 
              Acabou de vez com infiltrações e vazamentos!
            </p>

            {/* Features */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="flex items-center gap-3 text-primary-foreground">
                <Shield className="w-8 h-8 text-accent" />
                <div>
                  <h3 className="font-semibold">Garantia de 5 Anos</h3>
                  <p className="text-sm opacity-90">Proteção completa</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-primary-foreground">
                <Clock className="w-8 h-8 text-accent" />
                <div>
                  <h3 className="font-semibold">Horário Comercial</h3>
                  <p className="text-sm opacity-90">Seg-Sex: 8h às 18h</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-primary-foreground">
                <Award className="w-8 h-8 text-accent" />
                <div>
                  <h3 className="font-semibold">Profissionais</h3>
                  <p className="text-sm opacity-90">Equipe especializada</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 text-lg">
                Orçamento Gratuito
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8 py-4 text-lg">
                (11) 99999-9999
              </Button>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="shadow-elegant">
            <CardContent className="p-6">
              <h3 className="text-2xl font-bold text-primary mb-6 text-center">
                Fale Conosco - Orçamento Sem Custo
              </h3>
              
              <form className="space-y-4">
                <div>
                  <Input 
                    placeholder="Seu nome completo" 
                    className="h-12"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <Input 
                    placeholder="Telefone" 
                    className="h-12"
                  />
                  <Input 
                    type="email"
                    placeholder="E-mail" 
                    className="h-12"
                  />
                </div>
                
                <div>
                  <Input 
                    placeholder="Cidade" 
                    className="h-12"
                  />
                </div>
                
                <div>
                  <Textarea 
                    placeholder="Descreva seu projeto ou problema com infiltração"
                    className="min-h-[100px]"
                  />
                </div>
                
                <Button className="w-full h-12 bg-accent hover:bg-accent/90 text-accent-foreground text-lg font-semibold">
                  Solicitar Orçamento Gratuito
                </Button>
                
                <p className="text-sm text-muted-foreground text-center">
                  Resposta em até 2 horas úteis
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Hero Image Background (subtle) */}
      <div 
        className="absolute inset-0 opacity-20 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
    </section>
  );
};

export default HeroSection;