import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Users, Trophy, Clock } from "lucide-react";

const AboutSection = () => {
  const features = [
    {
      icon: CheckCircle,
      title: "Garantia de 5 Anos",
      description: "Garantimos nossos serviços de impermeabilização por 5 anos completos."
    },
    {
      icon: Users,
      title: "Equipe Especializada", 
      description: "Profissionais certificados com mais de 15 anos de experiência em impermeabilização."
    },
    {
      icon: Trophy,
      title: "Qualidade Comprovada",
      description: "Mais de 5.000 obras realizadas com sucesso em São Paulo e região metropolitana."
    },
    {
      icon: Clock,
      title: "Horário Comercial", 
      description: "Atendimento de segunda a sexta das 8h às 18h e sábados das 8h às 14h."
    }
  ];

  const stats = [
    { number: "15+", label: "Anos de Experiência" },
    { number: "5000+", label: "Obras Realizadas" },
    { number: "100%", label: "Clientes Satisfeitos" },
    { number: "5 Anos", label: "Garantia Completa" }
  ];

  return (
    <section id="sobre" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-4">
            IMPERATEC - A Solução Definitiva
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Somos especialistas em impermeabilização com a missão de oferecer soluções 
            definitivas contra infiltrações, com tecnologia avançada e garantia de 5 anos.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                {stat.number}
              </div>
              <div className="text-muted-foreground font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-elegant transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Mission Statement */}
        <Card className="bg-gradient-primary">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold text-primary-foreground mb-4">
              Nossa Missão
            </h3>
            <p className="text-primary-foreground/90 text-lg max-w-3xl mx-auto">
              Proporcionar tranquilidade e segurança aos nossos clientes através de soluções 
              inovadoras em impermeabilização, utilizando materiais de primeira qualidade e 
              técnicas avançadas que garantem resultados duradouros.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default AboutSection;