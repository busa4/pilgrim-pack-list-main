import { Check, MapPin, Clock, Download } from "lucide-react";
import winterHeader from "@/assets/winter-camp-header.jpg";

const CampDocument = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-muted print:bg-white">
      {/* Print Button */}
      <button 
        onClick={handlePrint}
        className="no-print fixed top-3 right-3 z-50 flex items-center gap-1.5 bg-accent text-accent-foreground px-4 py-2 rounded text-sm font-medium shadow-lg hover:opacity-90"
      >
        <Download className="w-4 h-4" />
        Скачать PDF
      </button>

      <div className="document p-6 print:p-0">
        {/* === PAGE 1 === */}
        
        {/* Header */}
        <header className="relative h-32 -mx-6 -mt-6 mb-4 overflow-hidden print:-mx-0 print:-mt-0">
          <img src={winterHeader} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/85" />
          <div className="absolute inset-0 flex items-center justify-between px-6 text-primary-foreground">
            <div>
              <div className="text-xs uppercase tracking-widest opacity-80">Зимний лагерь</div>
              <h1 className="text-3xl font-bold">ПИЛИГРИМ</h1>
            </div>
            <div className="text-right">
              <div className="text-xl font-semibold">23–25 января</div>
              <div className="text-sm opacity-80">ЗИМА 2026</div>
            </div>
          </div>
        </header>

        {/* Location Bar */}
        <div className="flex items-center gap-2 bg-secondary px-3 py-2 rounded text-sm mb-4">
          <MapPin className="w-4 h-4 text-primary" />
          <span className="font-medium">База отдыха Чудское озеро</span>
          <span className="text-muted-foreground">• RANNAPARGI, KARJAMAA, 41002 IDA-VIRU MAAKOND</span>
        </div>

        {/* Welcome + Times Row */}
        <div className="grid grid-cols-3 gap-4 mb-4">
          {/* Welcome Message */}
          <div className="col-span-2">
            <h2 className="text-lg font-semibold text-primary mb-2">Добро пожаловать!</h2>
            <p className="text-sm text-foreground mb-2">
              Дорогой друг, очень рад, что ты стал участником лагеря «Пилигрим»! 
              Мы с нетерпением ждем встречи с тобой.
            </p>
            <p className="text-sm text-foreground mb-2">
              Для твоего удобства составили список вещей, которые необходимо взять с собой.
            </p>
            <p className="text-xs text-muted-foreground italic">
              В случае изменения планов просьба сообщить заранее.
            </p>
          </div>

          {/* Check-in/out */}
          <div className="space-y-2">
            <div className="bg-primary text-primary-foreground rounded p-3">
              <div className="flex items-center gap-1.5 text-xs uppercase tracking-wide opacity-80 mb-1">
                <Clock className="w-3 h-3" /> Заезд
              </div>
              <div className="text-sm">23 января</div>
              <div className="text-lg font-bold">17:00–18:00</div>
            </div>
            <div className="bg-secondary rounded p-3 border border-border">
              <div className="flex items-center gap-1.5 text-xs uppercase tracking-wide text-muted-foreground mb-1">
                <Clock className="w-3 h-3" /> Выезд
              </div>
              <div className="text-sm">25 января</div>
              <div className="text-lg font-bold text-primary">15:00</div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border my-4" />

        {/* === PACKING LIST === */}
        <h2 className="text-lg font-semibold text-primary mb-3">Список вещей</h2>

        <div className="grid grid-cols-4 gap-3 mb-4">
          {/* Clothes */}
          <div>
            <h3 className="text-sm font-semibold mb-2 flex items-center gap-1.5">
              <span className="w-5 h-5 bg-primary text-primary-foreground rounded flex items-center justify-center text-xs">👕</span>
              Одежда
            </h3>
            <ul className="space-y-1 text-sm">
              {["Комфортная и теплая одежда для помещения", "Белье", "Запасные носки", "Уличная одежда (на улице -15 градусов) "].map((item, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <Check className="w-3.5 h-3.5 text-accent mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Shoes */}
          <div>
            <h3 className="text-sm font-semibold mb-2 flex items-center gap-1.5">
              <span className="w-5 h-5 bg-primary text-primary-foreground rounded flex items-center justify-center text-xs">👟</span>
              Обувь
            </h3>
            <ul className="space-y-1 text-sm">
              {["Тапочки/сменка", "Уличная"].map((item, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <Check className="w-3.5 h-3.5 text-accent mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Hygiene */}
          <div>
            <h3 className="text-sm font-semibold mb-2 flex items-center gap-1.5">
              <span className="w-5 h-5 bg-primary text-primary-foreground rounded flex items-center justify-center text-xs">🧴</span>
              Гигиена
            </h3>
            <ul className="space-y-1 text-sm">
              {["Зубная паста/щетка", "Полотенце", "Шампунь", "Гель для душа", "Мочалка", "Дезодорант", "Расческа"].map((item, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <Check className="w-3.5 h-3.5 text-accent mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Other */}
          <div>
            <h3 className="text-sm font-semibold mb-2 flex items-center gap-1.5">
              <span className="w-5 h-5 bg-primary text-primary-foreground rounded flex items-center justify-center text-xs">📱</span>
              Другое
            </h3>
            <ul className="space-y-1 text-sm">
              {["Библия","Блокнот для записей","Лекарства", "Зарядка", "Телефон", "Документ", "Мешок для грязного", "Доверенность*"].map((item, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <Check className="w-3.5 h-3.5 text-accent mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted-foreground mt-1">*для несовершеннолетних</p>
          </div>
        </div>

        {/* Bedding */}
        <div className="bg-secondary rounded p-3 mb-4">
          <h3 className="text-sm font-semibold mb-2 flex items-center gap-1.5">
            <span className="w-5 h-5 bg-primary text-primary-foreground rounded flex items-center justify-center text-xs">🛏️</span>
            Постельное белье
          </h3>
          <div className="flex gap-8 text-sm">
            <div>
              <span className="text-muted-foreground">Вариант 1:</span>
              <span className="ml-2">Наволочка + Пододеяльник + Простыня</span>
            </div>
            <div>
              <span className="text-muted-foreground">Вариант 2:</span>
              <span className="ml-2 font-medium">Спальный мешок</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center pt-3 border-t border-border">
          <p className="text-sm font-semibold text-accent">До встречи в лагере! 🏕️</p>
          <p className="text-xs text-muted-foreground">ПИЛИГРИМ • Зима 2026 • Чудское озеро</p>
        </footer>
      </div>
    </div>
  );
};

export default CampDocument;
