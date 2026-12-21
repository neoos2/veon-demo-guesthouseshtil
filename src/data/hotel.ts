// Content of the homepage. Source of every fact: veon/client.json (ids B-F001…B-F018). Nothing invented.
const nb = " ";
const uah = (v: string) => `${v.replace(" ", nb)}${nb}грн`;

export interface Phone { href: string; label: string; }
export const phones: Phone[] = [
  { href: "tel:+380636416363", label: `+38${nb}063${nb}641${nb}63${nb}63` },
  { href: "tel:+380686416363", label: `+38${nb}068${nb}641${nb}63${nb}63` },
  { href: "tel:+380956416363", label: `+38${nb}095${nb}641${nb}63${nb}63` },
];

export const telegram = { href: "https://t.me/Shtil_Hotel", handle: "@Shtil_Hotel" };
export const email = { href: "mailto:gdshtil@gmail.com", label: "gdshtil@gmail.com" };
export const mapUrl = "https://www.google.com/maps?q=50.486594,30.562822";
export const address = {
  line1: "Воскресенські Сади, Садова 209, ділянка 1",
  line2: "Київ, Дніпровський район",
};
export const stayHours = { checkin: "14:00", checkout: "12:00" };

export interface Room {
  id: string;
  name: string;
  area: number;
  guests: string;
  note: string;
  weekday: string;
  weekend: string;
  img: string;
  alt: string;
  focus?: string;
}

// Ordered by area: the frame width on the horizon is proportional to it.
export const rooms: Room[] = [
  { id: "standard", name: "Стандарт", area: 18, guests: "до 2 гостей", note: "Вид на подвір'я", weekday: uah("2 000"), weekend: uah("2 300"), img: "room-standard", alt: "Номер «Стандарт»: ліжко під дерев'яним скатом даху", focus: "40% 50%" },
  { id: "studio", name: "Студіо з балконом", area: 18, guests: "до 2 гостей", note: "Балкон у бік Дніпра, власна кухня", weekday: uah("2 500"), weekend: uah("2 700"), img: "room-studio", alt: "Балкон номера «Студіо» з видом на Дніпро", focus: "62% 50%" },
  { id: "smart", name: "Смарт", area: 20, guests: "місткість уточнюйте", note: "Власна тераса, вид на Дніпро", weekday: uah("2 500"), weekend: uah("2 700"), img: "room-smart", alt: "Тераса номера «Смарт» з видом на Дніпро", focus: "40% 50%" },
  { id: "luxury", name: "Двокімнатний люкс", area: 46, guests: "до 4 гостей", note: "Спальня і вітальня з розкладним диваном, балкон", weekday: uah("4 000"), weekend: uah("4 500"), img: "room-luxury", alt: "Спальня двокімнатного люксу", focus: "50% 60%" },
  { id: "penthouse", name: "Пентхаус із терасою", area: 50, guests: "до 4 гостей", note: "Мебльована тераса над Дніпром, мінікухня, окрема ванна", weekday: uah("4 000"), weekend: uah("4 500"), img: "room-penthouse", alt: "Тераса пентхауса на заході сонця над Дніпром", focus: "50% 45%" },
];

export const waterHouse = {
  prices: [
    { day: "Пн–чт", value: uah("8 000"), match: "wk" },
    { day: "Пт і нд", value: uah("10 000"), match: "we" },
    { day: "Сб", value: uah("14 000"), match: "we" },
  ],
};

export const bathhouse = {
  prices: [
    { day: "Пн–чт", value: uah("800"), match: "wk" },
    { day: "Пт–нд", value: uah("950"), match: "we" },
  ],
};
export const gazebo = { price: uah("3 000") };

export const futurePages = [
  "Номери",
  "Будинок на воді",
  "Лазня",
  "Альтанка",
  "Бронювання за датами",
  "Політика конфіденційності",
];

export const note = "Розділ у розробці";
