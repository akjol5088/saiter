
import React, { createContext, useState, useContext, useEffect } from 'react';

const CinemaContext = createContext();

const translations = {
  ky: {
    home: 'Башкы бет',
    movies: 'Фильмдер',
    sessions: 'Сеанстар',
    booking: 'Орундарды ээлөө',
    tickets: 'Менин билеттерим',
    contact: 'Байланыш',
    selectSession: 'Сеансты тандоо',
    selectSeat: 'Орун тандоо',
    totalPrice: 'Жалпы баасы',
    book: 'Брондоо',
    delete: 'Өчүрүү',
    address: 'Дарек: Ош ш., Алиев көчөсү 45',
    phone: 'Телефон: +996 (778) 06-86-80',
    whatsapp: 'WhatsApp аркылуу байланышуу',
    availableNow: 'Учурда бош тасмалар',
    oshCity: 'Ош шаары',
    noTickets: 'Сизде азырынча билеттер жок',
    successMsg: 'Ийгиликтүү жөнөтүлдү!',
    nameLabel: 'Атыңыз / Имя',
    msgLabel: 'Билдирүү / Сообщение',
    sendBtn: 'Жөнөтүү / Отправить'
  },
  ru: {
    home: 'Главная',
    movies: 'Фильмы',
    sessions: 'Сеансы',
    booking: 'Бронирование',
    tickets: 'Мои билеты',
    contact: 'Контакты',
    selectSession: 'Выбрать сеанс',
    selectSeat: 'Выбрать место',
    totalPrice: 'Общая сумма',
    book: 'Забронировать',
    delete: 'Удалить',
    address: 'Адрес: г. Ош, ул. Алиева 45',
    phone: 'Телефон: +996 (778) 06-86-80',
    whatsapp: 'Связаться через WhatsApp',
    availableNow: 'Сейчас в прокате',
    oshCity: 'Город Ош',
    noTickets: 'У вас пока нет билетов',
    successMsg: 'Успешно отправлено!',
    nameLabel: 'Ваше имя',
    msgLabel: 'Сообщение',
    sendBtn: 'Отправить'
  }
};

export const CinemaProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('cinema_lang') || 'ky';
  });
  
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedSession, setSelectedSession] = useState(null);
  const [tickets, setTickets] = useState(() => {
    const saved = localStorage.getItem('cinema_tickets_v2');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cinema_lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('cinema_tickets_v2', JSON.stringify(tickets));
  }, [tickets]);

  const addTicket = (newTicket) => {
    setTickets((prev) => [...prev, newTicket]);
  };

  const deleteTicket = (id) => {
    setTickets((prev) => prev.filter(t => t.id !== id));
  };

  const t = (key) => translations[lang][key] || key;

  return (
    <CinemaContext.Provider value={{ 
      lang, setLang, t,
      selectedMovie, setSelectedMovie, 
      selectedSession, setSelectedSession, 
      tickets, addTicket, deleteTicket
    }}>
      {children}
    </CinemaContext.Provider>
  );
};

export const useCinema = () => useContext(CinemaContext);
