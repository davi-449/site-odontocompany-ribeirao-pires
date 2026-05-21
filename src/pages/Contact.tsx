import { Button } from '../components/ui/button'
import { Phone, MapPin, Mail, Instagram, Facebook, MessageCircle } from 'lucide-react'

const Contact = () => {
  return (
    <div className="flex flex-col">
      <section className="bg-gray-100 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#0054A6]">Contato</h1>
          <p className="mt-4 text-xl text-gray-600">Estamos aqui para tirar suas dúvidas e agendar sua avaliação.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold text-[#0054A6] mb-8">Informações de Contato</h2>
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-full mr-4 text-[#0054A6]">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Telefone e WhatsApp</h4>
                    <p className="text-gray-600">(11) 4822-7700</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-teal-100 p-3 rounded-full mr-4 text-[#00B2B2]">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Endereço</h4>
                    <p className="text-gray-600">Rua do Comércio, 123 - Centro<br />Ribeirão Pires - SP, 09400-000</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-full mr-4 text-[#0054A6]">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">E-mail</h4>
                    <p className="text-gray-600">ribeiraopires@odontocompany.com.br</p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <h4 className="font-bold text-lg mb-4">Siga-nos</h4>
                <div className="flex space-x-4">
                  <a href="#" className="bg-gray-200 p-3 rounded-full text-gray-700 hover:bg-[#E1306C] hover:text-white transition-all">
                    <Instagram size={24} />
                  </a>
                  <a href="#" className="bg-gray-200 p-3 rounded-full text-gray-700 hover:bg-[#4267B2] hover:text-white transition-all">
                    <Facebook size={24} />
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-2xl border border-gray-100">
              <h2 className="text-2xl font-bold text-[#0054A6] mb-6">Agende via WhatsApp</h2>
              <p className="text-gray-600 mb-8">
                A forma mais rápida de ser atendido é através do nosso WhatsApp. Nossa equipe está pronta para te auxiliar.
              </p>
              <Button variant="cta" className="w-full justify-center h-16 text-xl" asChild>
                <a href="https://wa.me/551148227700" className="flex items-center">
                  <MessageCircle size={28} className="mr-3" /> Chamar no WhatsApp
                </a>
              </Button>
              <div className="mt-8 text-center text-sm text-gray-500">
                Atendimento de Segunda a Sexta: 08h às 19h | Sábado: 08h às 13h
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="h-[400px] w-full bg-gray-200">
         <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.898686940381!2d-46.4123689!3d-23.710312!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce1506509f611d%3A0xc3f1f3e79872e482!2sOdontoCompany!5e0!3m2!1spt-BR!2sbr!4v1709412345678!5m2!1spt-BR!2sbr"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
          ></iframe>
      </section>
    </div>
  )
}

export default Contact
