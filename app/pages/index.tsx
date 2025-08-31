// app/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { Search, Plus, Heart, MessageCircle, MapPin, Clock, Trash2, Edit, User, ArrowLeft, Filter, X } from 'lucide-react';

// Типы данных
interface BuyAd {
  id: string;
  title: string;
  description: string;
  category: string;
  budgetMin: number;
  budgetMax: number;
  days: number;
  location: string;
  contact: string;
  createdAt: Date;
  views: number;
  responses: number;
  isFavorite: boolean;
}

export default function HomePage() {
  const [ads, setAds] = useState<BuyAd[]>([]);
  const [filteredAds, setFilteredAds] = useState<BuyAd[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [minBudget, setMinBudget] = useState(0);
  const [maxBudget, setMaxBudget] = useState(100000);
  const [selectedDays, setSelectedDays] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState('home'); // 'home', 'create', 'details'

  // Категории для объявлений
  const categories = [
    'Электроника', 'Одежда', 'Мебель', 'Транспорт', 
    'Недвижимость', 'Услуги', 'Другое'
  ];

  // Города России (крупные города с расстоянием около 200 км)
  const cities = [
    'Москва', 'Санкт-Петербург', 'Ярославль', 'Нижний Новгород', 'Казань',
    'Самара', 'Уфа', 'Челябинск', 'Екатеринбург', 'Тюмень', 'Омск',
    'Новосибирск', 'Красноярск', 'Иркутск', 'Улан-Удэ', 'Чита', 'Хабаровск', 'Владивосток'
  ];

  // Дни для фильтра
  const daysOptions = [
    { value: 'all', label: 'Любые сроки' },
    { value: '1', label: '1 день' },
    { value: '3', label: 'до 3 дней' },
    { value: '7', label: 'до недели' },
    { value: '30', label: 'до месяца' }
  ];

  // Загрузка данных из localStorage при загрузке
  useEffect(() => {
    const savedAds = localStorage.getItem('pagra-ads');
    if (savedAds) {
      const parsedAds = JSON.parse(savedAds).map((ad: any) => ({
        ...ad,
        createdAt: new Date(ad.createdAt),
      }));
      setAds(parsedAds);
      setFilteredAds(parsedAds);
    }
  }, []);

  // Фильтрация объявлений
  useEffect(() => {
    let result = ads;
    
    // Фильтр по поисковому запросу
    if (searchTerm) {
      result = result.filter(ad => 
        ad.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ad.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Фильтр по категории
    if (selectedCategory !== 'all') {
      result = result.filter(ad => ad.category === selectedCategory);
    }
    
    // Фильтр по бюджету
    result = result.filter(ad => ad.budgetMin >= minBudget && ad.budgetMax <= maxBudget);
    
    // Фильтр по дням
    if (selectedDays !== 'all') {
      const daysValue = parseInt(selectedDays);
      result = result.filter(ad => ad.days <= daysValue);
    }
    
    // Фильтр по местоположению
    if (selectedLocation !== 'all') {
      result = result.filter(ad => ad.location === selectedLocation);
    }
    
    setFilteredAds(result);
  }, [ads, searchTerm, selectedCategory, minBudget, maxBudget, selectedDays, selectedLocation]);

  // Добавление в избранное
  const handleToggleFavorite = (id: string) => {
    const updatedAds = ads.map(ad => 
      ad.id === id ? { ...ad, isFavorite: !ad.isFavorite } : ad
    );
    
    setAds(updatedAds);
    localStorage.setItem('pagra-ads', JSON.stringify(updatedAds));
  };

  // Удаление объявления
  const handleDeleteAd = (id: string) => {
    if (confirm('Вы уверены, что хотите удалить это объявление?')) {
      const updatedAds = ads.filter(ad => ad.id !== id);
      setAds(updatedAds);
      localStorage.setItem('pagra-ads', JSON.stringify(updatedAds));
    }
  };

  // Создание нового объявления
  const handleCreateAd = (newAd: Omit<BuyAd, 'id' | 'createdAt' | 'views' | 'responses'>) => {
    const ad: BuyAd = {
      ...newAd,
      id: Date.now().toString(),
      createdAt: new Date(),
      views: 0,
      responses: 0,
      isFavorite: false,
    };
    
    const updatedAds = [...ads, ad];
    setAds(updatedAds);
    localStorage.setItem('pagra-ads', JSON.stringify(updatedAds));
    setCurrentPage('home');
  };

  // Сброс фильтров
  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setMinBudget(0);
    setMaxBudget(100000);
    setSelectedDays('all');
    setSelectedLocation('all');
  };

  // Проверка, есть ли активные фильтры
  const hasActiveFilters = searchTerm || selectedCategory !== 'all' || minBudget > 0 || 
                          maxBudget < 100000 || selectedDays !== 'all' || selectedLocation !== 'all';

  return (
    <div className="min-h-screen bg-gray-50">
      {currentPage === 'home' && (
        <>
          {/* Header */}
          <header className="bg-white shadow-sm border-b sticky top-0 z-10">
            <div className="container mx-auto px-4 py-3">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-blue-600">Pagra</h1>
                <div className="flex items-center space-x-4">
                  <button className="p-2 rounded-full hover:bg-gray-100">
                    <User className="w-6 h-6" />
                  </button>
                  <button 
                    onClick={() => setCurrentPage('create')}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-600 transition-colors"
                  >
                    <Plus className="w-5 h-5 mr-1" />
                    Разместить запрос
                  </button>
                </div>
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
                
                <button 
                  onClick={() => setShowFilters(!showFilters)}
                  className="px-4 py-3 bg-gray-100 text-gray-700 rounded-lg flex items-center hover:bg-gray-200 transition-colors"
                >
                  <Filter className="w-5 h-5 mr-1" />
                  Фильтры
                </button>
              </div>

              {showFilters && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Категория
                    </label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="all">Все категории</option>
                      {categories.map(category => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Бюджет: {minBudget.toLocaleString('ru-RU')}₽ - {maxBudget.toLocaleString('ru-RU')}₽
                    </label>
                    <div className="space-y-2">
                      <input
                        type="range"
                        min="0"
                        max="100000"
                        step="1000"
                        value={minBudget}
                        onChange={(e) => setMinBudget(parseInt(e.target.value))}
                        className="w-full"
                      />
                      <input
                        type="range"
                        min="0"
                        max="100000"
                        step="1000"
                        value={maxBudget}
                        onChange={(e) => setMaxBudget(parseInt(e.target.value))}
                        className="w-full"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Срок актуальности
                    </label>
                    <select
                      value={selectedDays}
                      onChange={(e) => setSelectedDays(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      {daysOptions.map(option => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Город
                    </label>
                    <select
                      value={selectedLocation}
                      onChange={(e) => setSelectedLocation(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="all">Все города</option>
                      {cities.map(city => (
                        <option key={city} value={city}>{city}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-end">
                    {hasActiveFilters && (
                      <button
                        onClick={resetFilters}
                        className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg flex items-center hover:bg-gray-300 transition-colors"
                      >
                        <X className="w-4 h-4 mr-1" />
                        Сбросить
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Ads Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAds.map(ad => (
                <div key={ad.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        Актуально {ad.days} дн.
                      </span>
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => handleToggleFavorite(ad.id)}
                          className={`p-2 rounded-full ${ad.isFavorite ? 'text-red-500 bg-red-50' : 'text-gray-400 hover:bg-gray-100'}`}
                        >
                          <Heart className="w-5 h-5" fill={ad.isFavorite ? 'currentColor' : 'none'} />
                        </button>
                        <button 
                          onClick={() => handleDeleteAd(ad.id)}
                          className="p-2 text-gray-400 rounded-full hover:bg-gray-100 hover:text-red-500"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    <h3 className="font-semibold text-lg mb-2 line-clamp-2">{ad.title}</h3>
                    <p className="text-sm text-gray-500 mb-3">{ad.category}</p>
                    
                    <p className="text-gray-700 text-sm mb-4 line-clamp-3">{ad.description}</p>
                    
                    <div className="flex items-center mb-4">
                      <span className="text-2xl font-bold text-green-600">
                        {ad.budgetMin.toLocaleString('ru-RU')}₽ - {ad.budgetMax.toLocaleString('ru-RU')}₽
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

                    <button className="w-full mt-4 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors">
                      Предложить товар
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredAds.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg mb-4">Объявления не найдены</p>
                {hasActiveFilters ? (
                  <button
                    onClick={resetFilters}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    Сбросить фильтры
                  </button>
                ) : (
                  <button
                    onClick={() => setCurrentPage('create')}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    Создать первое объявление
                  </button>
                )}
              </div>
            )}
          </div>
        </>
      )}

      {currentPage === 'create' && (
        <CreateAdPage 
          onCancel={() => setCurrentPage('home')}
          onSubmit={handleCreateAd}
          categories={categories}
          cities={cities}
        />
      )}
    </div>
  );
}

// Компонент для создания объявления
function CreateAdPage({ onCancel, onSubmit, categories, cities }: { 
  onCancel: () => void; 
  onSubmit: (ad: Omit<BuyAd, 'id' | 'createdAt' | 'views' | 'responses'>) => void;
  categories: string[];
  cities: string[];
}) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    budgetMin: '',
    budgetMax: '',
    days: '7',
    location: '',
    contact: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.description || !formData.category || 
        !formData.budgetMin || !formData.budgetMax || !formData.location || !formData.contact) {
      alert('Пожалуйста, заполните все обязательные поля');
      return;
    }

    if (parseInt(formData.budgetMin) > parseInt(formData.budgetMax)) {
      alert('Минимальный бюджет не может быть больше максимального');
      return;
    }

    onSubmit({
      title: formData.title,
      description: formData.description,
      category: formData.category,
      budgetMin: Number(formData.budgetMin),
      budgetMax: Number(formData.budgetMax),
      days: Number(formData.days),
      location: formData.location,
      contact: formData.contact
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center">
            <button 
              onClick={onCancel}
              className="mr-4 p-2 rounded-full hover:bg-gray-100"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-xl font-bold">Создать запрос на покупку</h1>
          </div>
        </div>
      </header>

      {/* Form */}
      <div className="container mx-auto px-4 py-6">
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6">
          <div className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Что вы хотите купить? *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Например, iPhone 13 Pro Max"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Подробное описание *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Опишите, что именно вы ищете, желаемые характеристики, состояние и т.д."
              />
            </div>

            {/* Category and Budget */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Категория *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Выберите категорию</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Срок актуальности (дней) *
                </label>
                <input
                  type="number"
                  name="days"
                  value={formData.days}
                  onChange={handleChange}
                  required
                  min="1"
                  max="365"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Сколько дней актуально объявление"
                />
              </div>
            </div>

            {/* Budget Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Бюджет (₽) *
              </label>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <input
                    type="number"
                    name="budgetMin"
                    value={formData.budgetMin}
                    onChange={handleChange}
                    required
                    min="0"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="От"
                  />
                </div>
                <div>
                  <input
                    type="number"
                    name="budgetMax"
                    value={formData.budgetMax}
                    onChange={handleChange}
                    required
                    min="0"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="До"
                  />
                </div>
              </div>
            </div>

            {/* Location and Contact */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Город *
                </label>
                <select
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Выберите город</option>
                  {cities.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Контактная информация *
                </label>
                <input
                  type="text"
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Телефон или email для связи"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-end space-x-4 pt-6">
              <button
                type="button"
                onClick={onCancel}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Отмена
              </button>
              <button
                type="submit"
                className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                Опубликовать запрос
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}