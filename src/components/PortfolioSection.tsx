import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Calendar, 
  Users, 
  CheckCircle,
  ArrowRight,
  Star
} from "lucide-react";
import projectRooftop from "@/assets/project-rooftop-after.jpg";
import projectPool from "@/assets/project-pool-complete.jpg";
import projectFacade from "@/assets/project-facade-done.jpg";
import projectBathroom from "@/assets/project-bathroom-finished.jpg";
import projectGarage from "@/assets/project-garage-complete.jpg";
import projectBalcony from "@/assets/project-balcony-finished.jpg";

const PortfolioSection = () => {
  const projects = [
    {
      id: 1,
      title: "Impermeabilização de Cobertura - Edifício Residencial",
      location: "Vila Madalena, São Paulo - SP",
      date: "Março 2024",
      type: "Impermeabilização",
      area: "800m²",
      duration: "15 dias",
      image: projectRooftop,
      description: "Impermeabilização completa de cobertura com sistema de manta asfáltica e garantia de 5 anos.",
      highlights: ["Manta asfáltica premium", "Sistema de drenagem", "Proteção UV", "Teste de estanqueidade"],
      client: "Condomínio Villa Residence"
    },
    {
      id: 2,
      title: "Tratamento de Piscina - Residência Luxo",
      location: "Morumbi, São Paulo - SP",
      date: "Janeiro 2024",
      type: "Piscina",
      area: "120m²",
      duration: "10 dias",
      image: projectPool,
      description: "Impermeabilização e acabamento de piscina residencial com materiais de alta qualidade.",
      highlights: ["Impermeabilização cristalizada", "Rejunte flexível", "Sistema anti-algas", "Acabamento premium"],
      client: "Residência Particular"
    },
    {
      id: 3,
      title: "Reforma de Fachada - Prédio Comercial",
      location: "Centro, São Paulo - SP", 
      date: "Fevereiro 2024",
      type: "Fachada",
      area: "1200m²",
      duration: "25 dias",
      image: projectFacade,
      description: "Reforma completa de fachada com impermeabilização e pintura especializada.",
      highlights: ["Limpeza química", "Impermeabilização acrílica", "Pintura anti-mofo", "Proteção contra chuvas"],
      client: "Edifício Comercial Downtown"
    },
    {
      id: 4,
      title: "Impermeabilização de Banheiros - Edifício Residencial",
      location: "Perdizes, São Paulo - SP",
      date: "Dezembro 2023",
      type: "Áreas Molhadas",
      area: "180m²",
      duration: "8 dias",
      image: projectBathroom,
      description: "Impermeabilização de 12 banheiros com sistema flexível contra infiltrações.",
      highlights: ["Sistema flexível", "Manta líquida", "Teste de permeabilidade", "Revestimento cerâmico"],
      client: "Condomínio Perdizes Tower"
    },
    {
      id: 5,
      title: "Garagem Subterrânea - Shopping Center",
      location: "Tatuapé, São Paulo - SP",
      date: "Novembro 2023",
      type: "Estrutural",
      area: "2500m²",
      duration: "35 dias",
      image: projectGarage,
      description: "Impermeabilização de garagem subterrânea com sistema contra pressão negativa.",
      highlights: ["Pressão negativa", "Drenagem completa", "Proteção estrutural", "Sistema anti-umidade"],
      client: "Shopping Tatuapé Plaza"
    },
    {
      id: 6,
      title: "Sacadas e Varandas - Complexo Residencial",
      location: "Alphaville, Barueri - SP",
      date: "Outubro 2023",
      type: "Sacadas",
      area: "450m²",
      duration: "18 dias",
      image: projectBalcony,
      description: "Impermeabilização de 36 sacadas com sistema decorativo e funcional.",
      highlights: ["Sistema decorativo", "Proteção solar", "Drenagem eficiente", "Acabamento resistente"],
      client: "Residencial Alpha Gardens"
    }
  ];

  const stats = [
    { number: "250+", label: "Projetos Concluídos" },
    { number: "5000+", label: "m² Impermeabilizados" },
    { number: "98%", label: "Satisfação dos Clientes" },
    { number: "5 Anos", label: "Garantia Oferecida" }
  ];

  return (
    <section id="portfolio" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-4">
            Nosso Portfólio
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
            Veja alguns dos nossos projetos mais recentes. Cada obra representa 
            nosso compromisso com a qualidade e satisfação dos clientes.
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {projects.map((project) => (
            <Card key={project.id} className="group hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 overflow-hidden">
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-accent text-accent-foreground">
                    {project.type}
                  </Badge>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="flex items-center gap-1 bg-background/90 backdrop-blur px-2 py-1 rounded">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">5.0</span>
                  </div>
                </div>
              </div>

              <CardContent className="p-6">
                {/* Project Title */}
                <h3 className="text-xl font-bold text-primary mb-3 line-clamp-2">
                  {project.title}
                </h3>

                {/* Project Info */}
                <div className="space-y-2 mb-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-accent" />
                    <span>{project.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-accent" />
                    <span>{project.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-accent" />
                    <span>{project.client}</span>
                  </div>
                </div>

                {/* Project Details */}
                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div>
                    <span className="font-medium text-primary">Área:</span>
                    <span className="ml-1 text-muted-foreground">{project.area}</span>
                  </div>
                  <div>
                    <span className="font-medium text-primary">Prazo:</span>
                    <span className="ml-1 text-muted-foreground">{project.duration}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Highlights */}
                <div className="mb-6">
                  <h4 className="font-medium text-primary mb-2 text-sm">Destaques:</h4>
                  <div className="space-y-1">
                    {project.highlights.slice(0, 2).map((highlight, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-3 h-3 text-accent flex-shrink-0" />
                        <span className="text-muted-foreground">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground group/btn">
                  Ver Detalhes
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <Card className="bg-gradient-primary max-w-4xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-3xl font-bold text-primary-foreground mb-4">
                Seu Projeto Pode Ser o Próximo!
              </h3>
              <p className="text-primary-foreground/90 text-lg mb-8">
                Entre em contato conosco e transforme seu problema de infiltração 
                em uma solução definitiva com garantia de 5 anos.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground px-8">
                  Ver Mais Projetos
                </Button>
                <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8">
                  Solicitar Orçamento
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;