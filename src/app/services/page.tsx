import type { ComponentType } from "react";
import LinkButton from "@/components/ui/link-button";
import { Shield, Code, Brain, Database, Server, Lock } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { services } from "@/data/content";

export const metadata = {
  title: "Services – NeuTechAfrica",
  description:
    "Explore NeuTechAfrica's core services: Cybersecurity, Web Development, AI Solutions, Data Science, and Networking services — tailored to help African businesses thrive.",
};

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  shield: Shield,
  code: Code,
  brain: Brain,
  database: Database,
  server: Server,
  lock: Lock,
};

export default function ServicesPage() {
  const details: Record<string, string[]> = {
    Cybersecurity: [
      "Penetration testing & vulnerability assessments",
      "Security architecture & hardening",
      "Incident response & threat hunting",
      "Compliance & risk management",
    ],
    "Web Development": [
      "Custom web applications & APIs",
      "Responsive & accessible UX/UI",
      "E-commerce and CMS integrations",
      "Performance optimization & testing",
    ],
    "AI Solutions": [
      "Custom ML model development",
      "Natural language processing & chatbots",
      "Automation & intelligent workflows",
      "Model deployment and MLOps",
    ],
    "Data Science": [
      "Data pipelines & ETL",
      "Exploratory analysis & visualization",
      "Predictive modeling & forecasting",
      "Business intelligence & dashboards",
    ],
    "Network Engineering": [
      "Network design & architecture",
      "WAN/LAN setup and optimization",
      "Cloud & hybrid network integrations",
      "Network monitoring & performance tuning",
    ],
    "Network Security": [
      "Firewall & segmentation design",
      "VPNs and secure remote access",
      "Intrusion detection & prevention",
      "Continuous monitoring & incident response",
    ],
  };

  return (
    <main className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <section className="text-center max-w-4xl mx-auto mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-lg text-gray-600">
            We deliver end-to-end technology solutions — from securing your infrastructure to
            building intelligent systems and extracting value from your data. Explore each
            offering to see how we can help your organization innovate and scale.
          </p>
          <div className="mt-8">
            <LinkButton href="/#contact" className="bg-blue-600 hover:bg-blue-700">
              Get in touch
            </LinkButton>
          </div>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <Card key={service.id} className="border-2 hover:shadow-xl transition-all duration-300 h-full">
                <CardHeader>
                  <div className="flex items-center space-x-4 mb-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <CardTitle className="text-lg">{service.title}</CardTitle>
                  </div>
                  <CardDescription className="text-sm text-gray-700 mb-4">
                    {service.description}
                  </CardDescription>
                  <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                    {(details[service.title] || []).map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                </CardHeader>
              </Card>
            );
          })}
        </section>

        <section className="mt-16 text-center max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold mb-3">Need a tailored solution?</h2>
          <p className="text-gray-600 mb-6">
            Tell us about your project and objectives — we’ll propose the right mix of services to
            help you achieve measurable results.
          </p>
          <LinkButton href="/#contact" size="lg" className="bg-blue-600 hover:bg-blue-700">
            Contact Us
          </LinkButton>
        </section>
      </div>
    </main>
  );
}
