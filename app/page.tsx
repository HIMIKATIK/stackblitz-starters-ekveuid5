// app/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { Search, Plus, Heart, MessageCircle, MapPin, Clock } from 'lucide-react';

// Типы данных
interface BuyAd {
  id: string;
  title: string;
  description: string;
  category: string;
  budget: number;
  urgency: 'low' | 'medium' | 'high';
  location: string;
  createdAt: Date;
  views: number;
  responses: number;
}

export default function HomePage() {
  const [ads, setAds] = useState<BuyAd[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Категории для объявлений
  const categories = [
    'Электроника', 'Одежда', 'Мебель', 'Транспорт', 
    'Недвижимость', 'Услуги', 'Другое'
  ];

  // Заглушка данных
  useEffect(() => {
    setAds([
      {
        id: '1',
        title: 'Ищу iPhone 13 Pro Max',
        description: 'Ищу iPhone 13 Pro Max в хорошем состоянии, любой цвет. Бюджет до 70000 руб.',
        category: 'Электроника',
        budget: 70000,
        urgency: 'high',
        location: 'Москва',
        createdAt: new Date(),
        views: 124,
        responses: 8
      },
      {
        id: '2',
        title: 'Нужен диван для гостиной',
        description: 'Ищу угловой диван для гостиной, желательно светлых тонов. Состояние новое или б/у отличное.',
        category: 'Мебель',
        budget: 25000,
        urgency: 'medium',
        location: 'Санкт-Петербург',
        createdAt: new Date(Date.now() - 86400000),
        views: 89,
        responses: 5
      }
    ]);
  }, []);

  const filteredAds = ads.filter(ad => {
    const matchesSearch = ad.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ad.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || ad.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-blue-600">КупиМне</h1>
            <button className="bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center">
              <Plus className="w-5 h-5 mr-1" />
              Разместить запрос
            </button>
          </div>
        </div>
      </header>

      {/* Search Section */}
      <div className="container mx-auto px-4 py-6">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Что вы хотите купить?"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <select
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="all">Все категории</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-700">Бюджет</h3>
              <input type="range" className="w-full mt-2" />
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-700">Срочность</h3>
              <select className="w-full mt-2 p-2 rounded border">
                <option>Любая</option>
                <option>Срочно</option>
                <option>Не срочно</option>
              </select>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-700">Местоположение</h3>
              <div className="flex items-center mt-2">
                <MapPin className="w-4 h-4 mr-1 text-gray-600" />
                <span>Москва</span>
              </div>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-700">Дополнительно</h3>
              <div className="flex items-center mt-2">
                <input type="checkbox" id="with-photos" className="mr-2" />
                <label htmlFor="with-photos">С фото</label>
              </div>
            </div>
          </div>
        </div>

        {/* Ads Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAds.map(ad => (
            <div key={ad.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    ad.urgency === 'high' ? 'bg-red-100 text-red-800' :
                    ad.urgency === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {ad.urgency === 'high' ? 'Срочно' : ad.urgency === 'medium' ? 'Средняя срочность' : 'Не срочно'}
                  </span>
                  <button className="text-gray-400 hover:text-red-500">
                    <Heart className="w-5 h-5" />
                  </button>
                </div>

                <h3 className="font-semibold text-lg mb-2 line-clamp-2">{ad.title}</h3>
                <p className="text-sm text-gray-500 mb-3">{ad.category}</p>
                
                <p className="text-gray-700 text-sm mb-4 line-clamp-3">{ad.description}</p>
                
                <div className="flex items-center mb-4">
                  <span className="text-2xl font-bold text-green-600">
                    {ad.budget.toLocaleString('ru-RU')} ₽
                  </span>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {ad.location}
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-gray-400 border-t pt-3">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {new Date(ad.createdAt).toLocaleDateString('ru-RU')}
                    </div>
                    <div className="flex items-center">
                      <MessageCircle className="w-4 h-4 mr-1" />
                      {ad.responses} откликов
                    </div>
                  </div>
                  <span>{ad.views} просмотров</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredAds.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Объявления не найдены</p>
          </div>
        )}
      </div>
    </div>
  );
}