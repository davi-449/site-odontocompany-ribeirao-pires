import { Button } from '../components/ui/button'

const About = () => {
  return (
    <div className="flex flex-col">
      <section className="bg-[#0054A6] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold">Sobre Nós</h1>
          <p className="mt-4 text-xl text-blue-100">Conheça a clínica que está transformando sorrisos em Ribeirão Pires.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="w-full md:w-1/2">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800"
                alt="Consultório OdontoCompany"
                className="rounded-2xl shadow-xl"
              />
            </div>
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl font-bold text-[#0054A6]">Nossa Missão</h2>
              <p className="mt-6 text-gray-600 leading-relaxed text-lg">
                A OdontoCompany é a maior rede de clínicas odontológicas do mundo, com mais de 30 anos de mercado. Em Ribeirão Pires, nossa unidade traz todo esse know-how para oferecer um atendimento de excelência.
              </p>
              <p className="mt-4 text-gray-600 leading-relaxed text-lg">
                Nossa missão é tornar a odontologia de alta qualidade acessível a todos, utilizando as melhores técnicas e materiais disponíveis no mercado mundial.
              </p>
              <div className="grid grid-cols-2 gap-8 mt-10">
                <div>
                  <h4 className="text-4xl font-bold text-[#00B2B2]">+30</h4>
                  <p className="text-gray-500">Anos de Experiência</p>
                </div>
                <div>
                  <h4 className="text-4xl font-bold text-[#00B2B2]">+180</h4>
                  <p className="text-gray-500">Pacientes Satisfeitos</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-[#0054A6]">Nossos Valores</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-12">
            {[
              { title: 'Qualidade', desc: 'Excelência em cada detalhe do tratamento.' },
              { title: 'Respeito', desc: 'Cuidado e atenção com nossos pacientes.' },
              { title: 'Inovação', desc: 'Sempre atualizados com as novas tecnologias.' },
              { title: 'Ética', desc: 'Transparência e honestidade em nossos serviços.' },
            ].map((v, i) => (
              <div key={i} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-xl text-[#00B2B2]">{v.title}</h3>
                <p className="mt-2 text-gray-600">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-[#0054A6]">Venha nos visitar</h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">Nossa equipe está pronta para te receber e cuidar do seu sorriso com todo o carinho que você merece.</p>
          <div className="mt-10">
            <Button variant="cta" size="xl" asChild>
              <a href="https://wa.me/551148227700">Agendar Minha Visita</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
