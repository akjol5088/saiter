
export const movies = [
  {
    id: 1,
    title: { ky: "Бейиш — эненин таманында", ru: "Рай — под стопами матерей" },
    genre: { ky: "Драма", ru: "Драма" },
    duration: "135 мүн",
    poster: "https://img.youtube.com/vi/cZu2pMgZeQ4/hqdefault.jpg",
    description: { 
      ky: "Адилеттин апасын Меккеге алып баруу тууралуу аруу тилеги жана анын саякаты.",
      ru: "История о сыне, который решил исполнить мечту матери и отвезти ее в Мекку."
    },
    rating: 9.8,
    trailerUrl: "https://www.youtube.com/embed/XD5Y0FCHzn8"
  },

  {
    id: 3,
    title: { ky: "Эсимде", ru: "Эсимде" },
    genre: { ky: "Драма", ru: "Драма" },
    duration: "105 мүн",
    poster: "https://img.youtube.com/vi/-qw87wp8vfY/maxresdefault.jpg",
    description: {
      ky: "Эс тутумун жоготкон адамдын өзүн издөө саякаты.",
      ru: "Путешествие человека, потерявшего память, в поисках самого себя."
    },
    rating: 8.9,
    trailerUrl: "https://www.youtube.com/embed/-qw87wp8vfY"
  },
  {
    id: 4,
    title: { ky: "От", ru: "Огонь" },
    genre: { ky: "Драма, Экшн", ru: "Драма, Экшн" },
    duration: "100 мүн",
    poster: "https://img.youtube.com/vi/BgOmgEAFcDc/maxresdefault.jpg",
    description: {
      ky: "Оттун жанында өскөн адамдын тагдыры жана күрөшү.",
      ru: "Судьба и борьба человека, выросшего у огня."
    },
    rating: 9.0,
    trailerUrl: "https://www.youtube.com/embed/BgOmgEAFcDc"
  },
  {
    id: 5,
    title: { ky: "Белек", ru: "Подарок" },
    genre: { ky: "Драма", ru: "Драма" },
    duration: "120 мүн",
    poster: "https://img.youtube.com/vi/4WW7XPWij8U/maxresdefault.jpg",
    description: {
      ky: "Жашоонун эң кымбат белеги тууралуу тасма.",
      ru: "Фильм о самом дорогом подарке жизни."
    },
    rating: 8.7,
    trailerUrl: "https://www.youtube.com/embed/4WW7XPWij8U"
  },
  {
    id: 6,
    title: { ky: "Оюн", ru: "Игра" },
    genre: { ky: "Триллер", ru: "Триллер" },
    duration: "95 мүн",
    poster: "https://img.youtube.com/vi/xFxXksP3-RM/maxresdefault.jpg",
    description: {
      ky: "Тагдырдын оюнуна түшкөн жаштын окуясы.",
      ru: "История молодого человека, попавшего в игру судьбы."
    },
    rating: 8.4,
    trailerUrl: "https://www.youtube.com/embed/xFxXksP3-RM"
  },
  {
    id: 7,
    title: { ky: "Мастан", ru: "Мастан" },
    genre: { ky: "Комедия, Драма", ru: "Комедия, Драма" },
    duration: "105 мүн",
    poster: "https://img.youtube.com/vi/0necOPwb33Q/hqdefault.jpg",
    description: {
      ky: "Айылдагы жашоонун күлкүлүү жана таасирдүү окуясы.",
      ru: "Весёлая и трогательная история сельской жизни."
    },
    rating: 8.1,
    trailerUrl: "https://www.youtube.com/embed/0necOPwb33Q"
  },
  {
    id: 8,
    title: { ky: "Шамбала", ru: "Шамбала" },
    genre: { ky: "Драма", ru: "Драма" },
    duration: "110 мүн",
    poster: "https://img.youtube.com/vi/2gSYrrmSMts/maxresdefault.jpg",
    description: {
      ky: "Тоолордун арасында жашырылган сырдуу жөнүндө окуя.",
      ru: "История о тайне, скрытой среди гор."
    },
    rating: 8.5,
    trailerUrl: "https://www.youtube.com/embed/2gSYrrmSMts"
  },
  {
    id: 9,
    title: { ky: "Аватар 3", ru: "Аватар 3: Огонь и пепел" },
    genre: { ky: "Фантастика, Экшн", ru: "Фантастика, Экшн" },
    duration: "160 мүн",
    poster: "https://img.youtube.com/vi/nb_fFj_0rq8/maxresdefault.jpg",
    description: {
      ky: "Пандоранын жаңы жана коркунучтуу аймактарын изилдөө.",
      ru: "Исследование новых и опасных территорий Пандоры."
    },
    rating: 9.5,
    trailerUrl: "https://www.youtube.com/embed/nb_fFj_0rq8"
  }
];

export const halls = [
  { id: 1, name: { ky: "Зал №1", ru: "Зал №1" }, type: "STANDARD" },
  { id: 2, name: { ky: "Зал №2", ru: "Зал №2" }, type: "STANDARD" },
  { id: 3, name: { ky: "VIP Зал №1", ru: "VIP Зал №1" }, type: "VIP" },
  { id: 4, name: { ky: "VIP Зал №2", ru: "VIP Зал №2" }, type: "VIP" }
];

export const sessions = [
  { id: 101, movieId: 1, hallId: 1, date: "2024-05-20", time: "14:00", freeTime: "16:15", isAvailable: true },
  { id: 103, movieId: 3, hallId: 3, date: "2024-05-20", time: "18:00", freeTime: "19:40", isAvailable: false },
  { id: 104, movieId: 4, hallId: 4, date: "2024-05-20", time: "20:00", freeTime: "21:55", isAvailable: true },
  { id: 105, movieId: 5, hallId: 1, date: "2024-05-21", time: "10:00", freeTime: "12:00", isAvailable: true },
  { id: 106, movieId: 6, hallId: 2, date: "2024-05-21", time: "12:00", freeTime: "13:35", isAvailable: true },
  { id: 107, movieId: 7, hallId: 3, date: "2024-05-21", time: "14:00", freeTime: "15:45", isAvailable: true },
  { id: 108, movieId: 8, hallId: 4, date: "2024-05-21", time: "16:00", freeTime: "17:50", isAvailable: true },
  { id: 109, movieId: 9, hallId: 1, date: "2024-05-21", time: "18:00", freeTime: "21:00", isAvailable: true }
];

export const seatTypes = {
  VIP: { price: 400, color: "#FFD700", label: { ky: "VIP", ru: "VIP" } },
  STANDARD: { price: 150, color: "#3498db", label: { ky: "Стандарт", ru: "Стандарт" } },
  CHILDREN: { price: 100, color: "#2ecc71", label: { ky: "Балдар", ru: "Детский" } },
  OCCUPIED: { color: "#e74c3c", label: { ky: "Ээлеп алынган", ru: "Занято" } }
};
