import { Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-xl font-bold mb-4 text-[#00B2B2]">OdontoCompany</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              A maior rede de clínicas odontológicas do mundo, agora em Ribeirão Pires. Excelência e cuidado com o seu sorriso.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook size={24} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 border-b border-gray-800 pb-2">Links Rápidos</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/" className="hover:text-[#00B2B2] transition-colors">Início</Link></li>
              <li><Link to="/sobre" className="hover:text-[#00B2B2] transition-colors">Sobre Nós</Link></li>
              <li><Link to="/tratamentos" className="hover:text-[#00B2B2] transition-colors">Tratamentos</Link></li>
              <li><Link to="/contato" className="hover:text-[#00B2B2] transition-colors">Contato</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 border-b border-gray-800 pb-2">Tratamentos</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Implantes Dentários</li>
              <li>Ortodontia (Aparelhos)</li>
              <li>Clareamento Dental</li>
              <li>Próteses</li>
              <li>Odontopediatria</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 border-b border-gray-800 pb-2">Contato</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start">
                <MapPin size={20} className="mr-3 text-[#00B2B2] flex-shrink-0" />
                <span>Rua do Comércio, 123 - Centro, Ribeirão Pires - SP</span>
              </li>
              <li className="flex items-center">
                <Phone size={20} className="mr-3 text-[#00B2B2] flex-shrink-0" />
                <span>(11) 4822-7700</span>
              </li>
              <li className="flex items-center">
                <Mail size={20} className="mr-3 text-[#00B2B2] flex-shrink-0" />
                <span>ribeiraopires@odontocompany.com.br</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} OdontoCompany Ribeirão Pires. Todos os direitos reservados.</p>
          <p className="mt-1">Desenvolvido por Agencia B2B</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
