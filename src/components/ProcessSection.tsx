import { Card, CardContent } from "@/components/ui/card";
import { 
  Calendar, 
  Search, 
  FileText, 
  Wrench, 
  CheckCircle 
} from "lucide-react";

const ProcessSection = () => {
  const steps = [
    {
      number: "01",
      icon: Calendar,
      title: "Agendamento",
      description: "Entre em contato conosco e agende uma vistoria gratuita em horário comercial.",
      color: "bg-primary"
    },
    {
      number: "02", 
      icon: Search,
      title: "Diagnóstico",
      description: "Nossa equipe técnica realiza uma análise completa do problema, identificando as causas e soluções ideais.",
      color: "bg-primary-glow"
    },
    {
      number: "03",
      icon: FileText,
      title: "Orçamento", 
      description: "Apresentamos um orçamento detalhado com materiais, prazo de execução e garantias oferecidas.",
      color: "bg-accent"
    },
    {
      number: "04",
      icon: Wrench,
      title: "Execução",
      description: "Iniciamos os trabalhos com nossa equipe especializada, utilizando materiais de primeira qualidade.",
      color: "bg-primary"
    },
    {
      number: "05",
      icon: CheckCircle,
      title: "Garantia",
      description: "Concluímos o serviço com garantia de 5 anos e acompanhamento pós-obra para sua total tranquilidade.",
      color: "bg-primary-glow"
    }
  ];

  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-4">
            Como Trabalhamos
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Nosso processo é estruturado para garantir os melhores resultados, 
            desde o primeiro contato até o acompanhamento pós-obra.
          </p>
        </div>

        {/* Process Timeline */}
        <div className="relative">
          {/* Timeline line - hidden on mobile */}
          <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary via-primary-glow to-accent"></div>

          <div className="space-y-12 lg:space-y-24">
            {steps.map((step, index) => (
              <div key={index} className={`flex flex-col lg:flex-row items-center gap-8 ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              }`}>
                {/* Content Card */}
                <Card className="w-full lg:w-5/12 hover:shadow-elegant transition-all duration-300 hover:-translate-y-2">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className={`w-16 h-16 ${step.color} rounded-full flex items-center justify-center flex-shrink-0`}>
                        <step.icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-primary mb-3">
                          {step.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Timeline Node */}
                <div className="hidden lg:flex w-2/12 justify-center">
                  <div className="relative">
                    <div className="w-16 h-16 bg-background border-4 border-primary rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-2xl font-bold text-primary">
                        {step.number}
                      </span>
                    </div>
                    {/* Connecting lines */}
                    {index !== 0 && (
                      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full w-1 h-24 bg-gradient-to-t from-primary to-transparent"></div>
                    )}
                    {index !== steps.length - 1 && (
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full w-1 h-24 bg-gradient-to-b from-primary to-transparent"></div>
                    )}
                  </div>
                </div>

                {/* Mobile Number */}
                <div className="lg:hidden">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                    <span className="text-lg font-bold text-primary-foreground">
                      {step.number}
                    </span>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden lg:block w-5/12"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <Card className="bg-gradient-primary max-w-2xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-primary-foreground mb-4">
                Pronto para Começar?
              </h3>
              <p className="text-primary-foreground/90 mb-6">
                Agende agora sua vistoria gratuita e descubra a solução ideal para seu problema.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3 rounded-lg font-semibold transition-colors">
                  Agendar Vistoria Gratuita
                </button>
                <button className="border border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8 py-3 rounded-lg font-semibold transition-colors">
                  Ligar Agora
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;