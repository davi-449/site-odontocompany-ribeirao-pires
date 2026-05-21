import { Button } from '../components/ui/button'
import { Smile, Shield, Sparkles, UserPlus, Baby } from 'lucide-react'

const Treatments = () => {
  const treatments = [
    {
      title: 'Implantes Dentários',
      desc: 'Solução definitiva para a falta de dentes, devolvendo a estética e a função mastigatória.',
      icon: <Shield size={32} />,
      img: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'Ortodontia (Aparelhos)',
      desc: 'Correção do alinhamento dos dentes com aparelhos convencionais, estéticos e invisíveis.',
      icon: <Smile size={32} />,
      img: 'https://images.unsplash.com/photo-1594539829511-aa6364020a59?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'Clareamento Dental',
      desc: 'Dentes brancos e sorriso iluminado com técnicas seguras e eficazes.',
      icon: <Sparkles size={32} />,
      img: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'Próteses Dentárias',
      desc: 'Próteses fixas e removíveis de alta qualidade para um sorriso completo.',
      icon: <UserPlus size={32} />,
      img: 'https://images.unsplash.com/photo-1606811911673-42111bdad3f3?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'Odontopediatria',
      desc: 'Cuidado especializado e lúdico para a saúde bucal das crianças.',
      icon: <Baby size={32} />,
      img: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'Limpeza e Prevenção',
      desc: 'Remoção de tártaro e placa bacteriana para prevenir doenças e manter o hálito fresco.',
      icon: <Shield size={32} />,
      img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600'
    }
  ]

  return (
    <div className="flex flex-col">
      <section className="bg-[#00B2B2] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold">Nossos Tratamentos</h1>
          <p className="mt-4 text-xl text-teal-50">Soluções odontológicas completas para você e sua família.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {treatments.map((t, i) => (
              <div key={i} className="flex flex-col md:flex-row bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow">
                <div className="w-full md:w-2/5 h-64 md:h-auto">
                  <img src={t.img} alt={t.title} className="w-full h-full object-cover" />
                </div>
                <div className="w-full md:w-3/5 p-8 flex flex-col justify-between">
                  <div>
                    <div className="text-[#00B2B2] mb-4">{t.icon}</div>
                    <h3 className="text-2xl font-bold text-[#0054A6] mb-4">{t.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{t.desc}</p>
                  </div>
                  <Button variant="outline" className="mt-8 border-[#00B2B2] text-[#00B2B2] hover:bg-[#00B2B2] hover:text-white" asChild>
                    <a href="https://wa.me/551148227700">Solicitar Orçamento</a>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#0054A6] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold">Não encontrou o que procura?</h2>
          <p className="mt-4 text-xl text-blue-100">Entre em contato e fale com um de nossos especialistas. Realizamos diversos outros procedimentos.</p>
          <div className="mt-10">
            <Button variant="cta" size="xl" asChild>
              <a href="https://wa.me/551148227700">Falar com Especialista</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Treatments
