import Header from "./components/Header"
import Section from "./components/Section";
import { ShoppingCart, Home, Clock, MapPin, Bell, User, ChevronRight, Heart, Star, Package } from 'lucide-react';

type ProductType = {
  name : string;
  price : string;
  image : string;
  popular? : boolean
}

function App() {

  const products : ProductType[] = [
    { name: 'Baguette Tradition', price: '1.20€', image: '🥖', popular: true },
    { name: 'Pain de Campagne', price: '3.50€', image: '🍞' },
    { name: 'Croissant', price: '1.10€', image: '🥐', popular: true },
    { name: 'Pain au Chocolat', price: '1.30€', image: '🥐' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 p-4">
      <Header/>
      <Section>

        <div className="flex flex-col gap-10">
          {/* Card Pour vos client */}
          <div className="rounded-md shadow-md p-8 bg-white">
            <h2 className="text-2xl text-amber-900 font-bold mb-6">{"📱 Pour vos clients"}</h2>
            
            <div className="flex flex-col gap-4">
              <div className="inline-flex gap-4 mb-2">
                <div className="p-2 flex items-center rounded-lg bg-amber-100">
                  <Clock className="text-amber-600" size={24}/>
                </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Commande en 2 minutes</h3>
                    <p className="text-gray-400 text-sm">Interface simple et rapide
                    </p>
                  </div>
              </div>

              <div className="inline-flex gap-4 mb-2">
                <div className="p-2 flex items-center rounded-lg bg-amber-100 ">
                  <MapPin className="text-amber-600" size={24}/>
                </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Livraison à domicile</h3>
                    <p className="text-gray-400 text-sm">Dans un rayon de 2-3 km
                    </p>
                  </div>
              </div>

              <div className="inline-flex gap-4 mb-2">
                <div className="p-2 flex items-center rounded-lg bg-amber-100">
                  <Bell className="text-amber-600" size={24}/>
                </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Notifications en temps réel</h3>
                    <p className="text-gray-400 text-sm">Suivi de commande instantané</p>
                  </div>
              </div>
            </div>
          </div>

          {/* Card Pour votre boulangerie */}
          <div className="rounded-md shadow-2xl p-8 bg-white">
            <h2 className="text-2xl text-amber-900 font-bold mb-6">{"🏪 Pour votre boulangerie"}</h2>
            
            <div className="flex flex-col gap-4">
              <div className="inline-flex gap-4 mb-2">
                <div className="p-2 flex items-center rounded-lg bg-green-100">
                  <Clock className="text-green-600" size={24}/>
                </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Commande en 2 minutes</h3>
                    <p className="text-gray-400 text-sm">Interface simple et rapide
                    </p>
                  </div>
              </div>

              <div className="inline-flex gap-4 mb-2">
                <div className="p-2 flex items-center rounded-lg bg-green-100 ">
                  <MapPin className="text-green-600" size={24}/>
                </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Livraison à domicile</h3>
                    <p className="text-gray-400 text-sm">Dans un rayon de 2-3 km
                    </p>
                  </div>
              </div>

              <div className="inline-flex gap-4 mb-2">
                <div className="p-2 flex items-center rounded-lg bg-green-100">
                  <Bell className="text-green-600" size={24}/>
                </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Notifications en temps réel</h3>
                    <p className="text-gray-400 text-sm">Suivi de commande instantané</p>
                  </div>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  )
}

export default App
