import Header from "./components/Header"
import Section from "./components/Section";
import { ShoppingCart, Home, Clock, MapPin, Bell, User, ChevronRight, Heart, Star, Package } from 'lucide-react';
import CardList from "./components/CardList";
import type { CardProps } from "./components/Card";
import CTAButton from "./components/CTAButton";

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

  const cardInfos : CardProps[] = [
    {
      primary_title : "📱 Pour vos clients",
      bg_color : "bg-amber-100",
      contents : [
        {
          icon : <Clock size={24}/>,
          secondary_title : "Commande en 2 minutes",
          description : "Interface simple et rapide "
        },
        {
          icon : <MapPin size={24}/>,
          secondary_title : "Livraison à domicile",
          description : "Dans un rayon de 2-3 km"
        },
        {
          icon : <Bell size={24}/>,
          secondary_title : "Notifications en temps réel",
          description : "Suivi de commande instantané"
        }
      ]
    },
    {
      primary_title : "🏪 Pour votre boulangerie",
      bg_color : "bg-green-100",
      contents : [
        {
          icon : <Package size={24}/>,
          secondary_title : "Nouveau canal de vente",
          description : "Augmentez votre chiffre d'affaires"
        },
        {
          icon : <User size={24}/>,
          secondary_title : "Fidélisation client",
          description : "Base de clients réguliers"
        },
        {
          icon : <Star size={24}/>,
          secondary_title : "Gestion simplifiée",
          description : "Tableau de bord intuitif"
        }
      ]
    }
  ]

  const model_economique = [
    {
      number : "10%",
      detail : "Commission sur chaque vente"
    },

    {
      number : "2-3€",
      detail : "Frais de livraison client"
    },

    {
      number : "0€",
      detail : "Frais d'installation"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 pb-10">
      {/* Header */}

      {/* Main section */}
      <Section>
      <Header/>
        <div className="flex flex-col gap-10 mb-16">
          <CardList
            cardInfos={cardInfos}
          />
        </div>

        <div className="flex justify-center mb-16">
          <CTAButton/>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-2xl">
          <h3 className="text-center text-2xl font-bold text-amber-900 mb-4">💰 Modèle économique</h3>

          <div className="flex flex-col gap-6">
            {
              model_economique.map((info, index) =>(
                <div key={index} className="bg-amber-50 py-8 rounded-md flex justify-center flex-col items-center gap-2">
                  <h4 className="text-amber-600 font-bold text-4xl">{info.number}</h4>
                  <p className="text-gray-600 text-md">{info.detail}</p>
                </div>
              ))
            }
          </div>
        </div>
      </Section>
    </div>
  )
}

export default App
