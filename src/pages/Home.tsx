import { Button } from '../components/ui/button'
import { CheckCircle2, Star, MapPin, Phone, Clock } from 'lucide-react'

const Home = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=1920"
            alt="Sorriso perfeito"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent"></div>
        </div>
        
        <div className="container relative z-10 mx-auto px-4">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold text-[#0054A6] leading-tight">
              Recupere a confiança do seu <span className="text-[#00B2B2]">sorriso</span>
            </h1>
            <p className="mt-6 text-xl text-gray-700 leading-relaxed">
              A OdontoCompany Ribeirão Pires oferece tecnologia de ponta e os melhores profissionais para cuidar da sua saúde bucal.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Button variant="cta" size="xl" asChild>
                <a href="https://wa.me/551148227700">Agendar Avaliação Grátis</a>
              </Button>
              <Button variant="outline" size="xl" className="border-[#0054A6] text-[#0054A6] hover:bg-[#0054A6] hover:text-white" asChild>
                <a href="#tratamentos">Conhecer Tratamentos</a>
              </Button>
            </div>
            <div className="mt-8 flex items-center space-x-2 text-sm text-gray-600">
              <div className="flex text-yellow-400">
                {[...Array(4)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                <Star size={16} className="text-gray-300" fill="currentColor" />
              </div>
              <span><strong>3.9/5</strong> (181 avaliações no Google)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-12 bg-[#0054A6] text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Tecnologia Avançada', desc: 'Equipamentos modernos para diagnósticos precisos.' },
              { title: 'Profissionais Especialistas', desc: 'Equipe altamente qualificada em diversas áreas.' },
              { title: 'Atendimento Humanizado', desc: 'Cuidado e atenção especial para cada paciente.' },
            ].map((benefit, i) => (
              <div key={i} className="flex items-center space-x-4">
                <CheckCircle2 size={32} className="text-[#00B2B2] flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-lg">{benefit.title}</h3>
                  <p className="text-blue-100 text-sm">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Treatments Preview */}
      <section id="tratamentos" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0054A6]">Nossos Principais Tratamentos</h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">Oferecemos soluções completas para todas as idades, do preventivo ao estético.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              { title: 'Implantes', desc: 'Recupere seus dentes e sua mastigação com segurança.', img: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=400' },
              { title: 'Ortodontia', desc: 'Aparelhos modernos para alinhar seu sorriso de forma discreta.', img: 'https://images.unsplash.com/photo-1594539829511-aa6364020a59?auto=format&fit=crop&q=80&w=400' },
              { title: 'Clareamento', desc: 'Dentes mais brancos e radiantes em poucas sessões.', img: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&q=80&w=400' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
                <img src={item.img} alt={item.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#0054A6]">{item.title}</h3>
                  <p className="mt-2 text-gray-600">{item.desc}</p>
                  <Button variant="link" className="mt-4 text-[#00B2B2] font-semibold" asChild>
                    <a href="/tratamentos">Saiba mais &rarr;</a>
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <Button variant="brand" size="lg" asChild>
               <a href="/tratamentos">Ver todos os tratamentos</a>
            </Button>
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2">
              <img
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800"
                alt="Nossa Clínica"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-[#0054A6]">Sobre a OdontoCompany Ribeirão Pires</h2>
              <p className="mt-6 text-gray-600 leading-relaxed">
                Somos parte da maior rede de clínicas odontológicas do mundo. Nossa unidade em Ribeirão Pires nasceu com o propósito de democratizar o acesso à odontologia de qualidade, unindo preços acessíveis, tecnologia e um atendimento diferenciado.
              </p>
              <div className="mt-8 space-y-4">
                <div className="flex items-start">
                  <div className="bg-blue-100 p-2 rounded-lg mr-4">
                    <MapPin className="text-[#0054A6]" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">Localização Privilegiada</h4>
                    <p className="text-sm text-gray-600">Fácil acesso no centro de Ribeirão Pires.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-teal-100 p-2 rounded-lg mr-4">
                    <Clock className="text-[#00B2B2]" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">Horário Flexível</h4>
                    <p className="text-sm text-gray-600">Atendimento de segunda a sábado.</p>
                  </div>
                </div>
              </div>
              <Button variant="brand" className="mt-10" asChild>
                <a href="/sobre">Conheça nossa história</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#00B2B2] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">O que nossos pacientes dizem</h2>
          <div className="flex justify-center mt-4 text-yellow-300">
             {[...Array(4)].map((_, i) => <Star key={i} size={24} fill="currentColor" />)}
             <Star size={24} className="text-teal-400" fill="currentColor" />
          </div>
          <p className="mt-2 font-semibold">3.9/5 estrelas • 181 avaliações no Google</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 text-gray-800">
            {[
              { name: 'Maria Silva', text: 'Atendimento nota 10! Os profissionais são muito atenciosos e explicam tudo com paciência.' },
              { name: 'João Pereira', text: 'Fiz meu implante aqui e ficou perfeito. Recuperou minha autoestima e segurança para comer.' },
              { name: 'Ana Oliveira', text: 'Clínica muito limpa e moderna. O clareamento dental superou minhas expectativas.' },
            ].map((review, i) => (
              <div key={i} className="bg-white p-8 rounded-xl shadow-lg italic relative">
                <span className="absolute top-4 left-4 text-6xl text-teal-100 font-serif leading-none">"</span>
                <p className="relative z-10">{review.text}</p>
                <p className="mt-6 font-bold text-[#0054A6] not-italic">— {review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map and Info */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-8 bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="w-full md:w-2/3 h-[400px]">
              {/* Placeholder for Map - Google Maps iframe is standard */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.898686940381!2d-46.4123689!3d-23.710312!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce1506509f611d%3A0xc3f1f3e79872e482!2sOdontoCompany!5e0!3m2!1spt-BR!2sbr!4v1709412345678!5m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            <div className="w-full md:w-1/3 p-8 flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-[#0054A6]">Onde estamos</h3>
              <p className="mt-4 text-gray-600 flex items-start">
                <MapPin className="mr-2 text-[#00B2B2] flex-shrink-0" />
                Rua do Comércio, 123 - Centro, Ribeirão Pires - SP, 09400-000
              </p>
              <div className="mt-6 space-y-2">
                <p className="font-bold">Horário de Funcionamento:</p>
                <p className="text-gray-600">Segunda a Sexta: 08h às 19h</p>
                <p className="text-gray-600">Sábado: 08h às 13h</p>
              </div>
              <Button variant="cta" className="mt-8 w-full" asChild>
                <a href="https://wa.me/551148227700">Como Chegar</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-[#0054A6]">Pronto para transformar seu sorriso?</h2>
          <p className="mt-6 text-xl text-gray-600">Agende agora sua avaliação e descubra o melhor tratamento para você.</p>
          <div className="mt-10">
            <Button variant="cta" size="xl" asChild>
              <a href="https://wa.me/551148227700" className="flex items-center">
                <Phone size={24} className="mr-3" /> Fale com a gente: (11) 4822-7700
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
