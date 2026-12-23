window.DRINKIT_DATA = {
  categories: [
    { id: 'milk', label: 'Молоко', icon: 'milk', color: '#334CDB' },
    { id: 'syrup', label: 'Сиропы', icon: 'syrup', color: '#D97706' },
    { id: 'sugar', label: 'Сахар', icon: 'sugar', color: '#DB2777' },
    { id: 'base', label: 'Основы и пюре', icon: 'fruit', color: '#EA580C' },
    { id: 'sprinkle', label: 'Посыпки', icon: 'sparkle', color: '#7C3AED' },
    { id: 'foam', label: 'Пенки, муссы, боллы', icon: 'cloud', color: '#0284C7' },
    { id: 'func', label: 'Функциональные', icon: 'capsule', color: '#059669' },
    { id: 'shot', label: 'Шоты и концентраты', icon: 'coffee', color: '#4338CA' },
    { id: 'serve', label: 'Подача и температура', icon: 'thermometer', color: '#0891B2' },
    { id: 'title', label: 'Коды напитков (шапки)', icon: 'tag', color: '#182DA8' }
  ],

  abbreviations: [
    { id: 'milk-cow', abbr: 'Мк', name: 'Молоко коровье', cat: 'milk', hot: 'S: 50 · M: 75 · L: 100 мл', cold: 'L: 100 · XL: 100 мл', hint: 'М = Молоко, к = коровье (не путай с Мкк — кокосовое!)' },
    { id: 'milk-oat', abbr: 'Мо', name: 'Молоко овсяное', cat: 'milk', hot: 'S: 50 · M: 75 · L: 100 мл', cold: 'L: 100 · XL: 100 мл', hint: 'М + о = овсяное. Самое популярное для матчи.' },
    { id: 'milk-coconut', abbr: 'Мкк', name: 'Молоко кокосовое', cat: 'milk', hot: 'S: 50 · M: 75 · L: 100 мл', cold: 'L: 100 · XL: 100 мл', hint: 'Две «к» = КоКос (Мкк).' },
    { id: 'milk-banana', abbr: 'Мбн', name: 'Молоко банановое', cat: 'milk', hot: 'S: 50 · M: 75 · L: 100 мл', cold: 'L: 100 · XL: 100 мл', hint: 'М + бн = БаНан (не путай с Мбз — безлактозное!).' },
    { id: 'milk-almond', abbr: 'Ммд', name: 'Молоко миндальное', cat: 'milk', hot: 'S: 50 · M: 75 · L: 100 мл', cold: 'L: 100 · XL: 100 мл', hint: 'М + мд = МинДаль.' },
    { id: 'milk-lactosefree', abbr: 'Мбз', name: 'Молоко безлактозное', cat: 'milk', hot: 'S: 50 · M: 75 · L: 100 мл', cold: 'L: 100 · XL: 100 мл', hint: 'М + бз = БеЗлактозное.' },
    { id: 'cream-10', abbr: 'Мсл', name: 'Сливки 10%', cat: 'milk', hot: 'S: 50 · M: 75 · L: 100 мл', cold: 'L: 100 · XL: 100 мл', hint: 'М + сл = СЛивки (идут в группе «молоко»).' },
    { id: 'milk-hazelnut', abbr: 'Мфд', name: 'Молоко фундучное', cat: 'milk', hot: 'S: 50 · M: 75 · L: 100 мл', cold: 'L: 100 · XL: 100 мл', hint: 'М + фд = ФунДук.' },
    { id: 'milk-protein', abbr: 'Мпр', name: 'Молоко протеиновое', cat: 'milk', hot: 'S: 50 · M: 75 · L: 100 мл', cold: 'L: 100 · XL: 100 мл', hint: 'М + пр = ПРотеиновое (не путай с прВ — порошок протеина).' },

    { id: 'syr-coconut', abbr: 'Скк', name: 'Сироп кокос', cat: 'syrup', hot: 'S: 1 · M: 2 · L: 3 памп', cold: 'L: 3 · XL: 4 памп', hint: 'С = Сироп, кк = КоКос (как в Мкк).' },
    { id: 'syr-chestnut', abbr: 'Скш', name: 'Сироп каштан', cat: 'syrup', hot: 'S: 1 · M: 2 · L: 3 памп', cold: 'L: 3 · XL: 4 памп', hint: 'С + кш = КаШтан.' },
    { id: 'syr-caramel', abbr: 'Скр', name: 'Сироп карамель', cat: 'syrup', hot: 'S: 1 · M: 2 · L: 3 памп', cold: 'L: 3 · XL: 4 памп', hint: 'С + кр = КаРамель.' },
    { id: 'syr-raspberry', abbr: 'Смл', name: 'Сироп малина', cat: 'syrup', hot: 'S: 1 · M: 2 · L: 3 памп', cold: 'L: 3 · XL: 4 памп', hint: 'С + мл = МаЛина.' },
    { id: 'syr-lime', abbr: 'Слй', name: 'Сироп лайм', cat: 'syrup', hot: 'S: 1 · M: 2 · L: 3 памп', cold: 'L: 2 · XL: 3 памп', hint: 'С + лй = ЛаЙм. В холодных меньше: 2 / 3 пампа!' },
    { id: 'syr-mint', abbr: 'Смт', name: 'Сироп мята', cat: 'syrup', hot: 'S: 1 · M: 2 · L: 3 памп', cold: 'L: 3 · XL: 4 памп', hint: 'С + мт = МяТа.' },
    { id: 'syr-vanilla', abbr: 'Св', name: 'Сироп ваниль', cat: 'syrup', hot: 'S: 1 · M: 2 · L: 3 памп', cold: 'L: 3 · XL: 4 памп', hint: 'Самый короткий сироп: просто Св = Ваниль.' },
    { id: 'syr-ginger', abbr: 'Сим', name: 'Сироп имбирь', cat: 'syrup', hot: 'S: 1 · M: 2 · L: 3 памп', cold: 'L: 2 · XL: —', hint: 'С + им = ИМбирь. В холодных только L (2 пампа).' },
    { id: 'syr-chili', abbr: 'Счл', name: 'Сироп чили', cat: 'syrup', hot: 'S: 1 · M: 2 · L: 2 памп', cold: 'L: 1 · XL: 2 памп', hint: 'С + чл = ЧиЛи. Острый, поэтому меньше пампов (1/2/2 и 1/2)!' },

    { id: 'sugar', abbr: 'Сх', name: 'Сахар белый', cat: 'sugar', hot: 'S: 1 · M: 2 · L: 3 стика', cold: '—', hint: 'Сх = СаХар.' },
    { id: 'sugar-cane', abbr: 'Схт', name: 'Сахар тростниковый', cat: 'sugar', hot: 'S: 1 · M: 2 · L: 3 стика', cold: '—', hint: 'Сх + т = Тростниковый.' },
    { id: 'sweetener', abbr: 'Сзм', name: 'Сахарозаменитель', cat: 'sugar', hot: 'S: 1 · M: 2 · L: 3 шт', cold: '—', hint: 'С + зм = ЗаМенитель.' },

    { id: 'top-saltcaramel', abbr: 'Тск', name: 'Топпинг солёная карамель', cat: 'base', hot: 'S: 40 · M: 45 · L: 50 г', cold: 'L: 45 · XL: 50 г', hint: 'Т = Топпинг, ск = Солёная Карамель.' },
    { id: 'base-hibiscus', abbr: 'Огп', name: 'Основа гибискус пряный', cat: 'base', hot: 'S: 5 (50г) · M: 6 (60г) · L: 8 (80г)', cold: 'L: 8 (80г) · XL: 9 (90г)', hint: 'О = Основа, гп = Гибискус Пряный (раньше была Огб!).' },
    { id: 'base-lingonberry', abbr: 'оБр', name: 'Основа брусника', cat: 'base', hot: 'S: 2 (20г) · M: 3 (30г) · L: 4 (40г)', cold: 'L: 3 (30г) · XL: —', hint: 'о = основа, Бр = Брусника.' },
    { id: 'base-honeycake', abbr: 'оМд', name: 'Основа медовик', cat: 'base', hot: 'S: 3 (30г) · M: 4 (40г) · L: 5 (50г)', cold: 'L: 4 (40г) · XL: 5 (50г)', hint: 'о + Мд = МеДовик (не путай с оМо — мандарин-османтус!).' },
    { id: 'base-earlgrey', abbr: 'оЭг', name: 'Основа эрл грей', cat: 'base', hot: 'S: 3 (30г) · M: 4 (40г) · L: 5 (50г)', cold: 'L: 4 (40г) · XL: 5 (50г)', hint: 'о + Эг = Эрл Грей.' },
    { id: 'base-mandarin-osmanthus', abbr: 'оМо', name: 'Основа мандарин-османтус', cat: 'base', hot: 'S: 3 · M: 4 · L: 5 памп', cold: 'L: 4 · XL: 5 памп', hint: 'о + М + о = Мандарин-Османтус.' },
    { id: 'base-gingerbread', abbr: 'оИп', name: 'Основа имбирное печенье', cat: 'base', hot: 'S: 3 · M: 4 · L: 5 памп', cold: 'L: 4 · XL: 5 памп', hint: 'о + Ип = Имбирное Печенье.' },
    { id: 'base-pumpkin', abbr: 'оТы', name: 'Основа тыква', cat: 'base', hot: 'S: 4 · M: 4 · L: 5 памп', cold: 'L: 4 · XL: 5 памп', hint: 'о + Ты = Тыква.' },
    { id: 'cordial-mango', abbr: 'кМГ', name: 'Кордиал манго', cat: 'base', hot: 'S: 1 (13г) · M: 2 (26г) · L: 3 (38г)', cold: 'L: 2 (26г) · XL: 3 (38г)', hint: 'к = кордиал, МГ = МанГо.' },
    { id: 'puree-yuzu', abbr: 'пЮз', name: 'Пюре юдзу', cat: 'base', hot: 'S: 1 (18г) · M: 2 (38г) · L: 3 (55г)', cold: 'L: 2 (38г) · XL: 3 (58г)', hint: 'п = пюре, Юз = Юдзу.' },
    { id: 'puree-seabuckthorn', abbr: 'Поб', name: 'Пюре облепиха', cat: 'base', hot: 'По техкарте', cold: 'По техкарте', hint: 'П = Пюре, об = Облепиха.' },

    { id: 'spr-cinnamon', abbr: 'пКр', name: 'Посыпка корица', cat: 'sprinkle', hot: 'Вниз: 1 перевёртыш · Сверху: вся пов-сть', cold: 'По всей поверхности', hint: 'пКр = посыпка КоРица (маленькая «п» — обновлено в 2026!).' },
    { id: 'spr-cocoa', abbr: 'Пкк', name: 'Посыпка какао', cat: 'sprinkle', hot: 'По всей поверхности', cold: 'По всей поверхности', hint: 'П + кк = КаКао (не путай с Мкк/Скк — там кокос!).' },
    { id: 'marshmallow', abbr: 'МШМ', name: 'Маршмеллоу', cat: 'sprinkle', hot: '1 каппинг-ложка', cold: '1 каппинг-ложка', hint: 'МШМ = МарШМеллоу (капсом, как СЫР и МУС).' },
    { id: 'spr-cookie', abbr: 'Ппч', name: 'Посыпка печенье', cat: 'sprinkle', hot: '1 ложка 2,5 мл', cold: '1 ложка 2,5 мл', hint: 'П + пч = ПеЧенье.' },
    { id: 'spr-ube-blueberry', abbr: 'пЧр', name: 'Посыпка убэ-черника', cat: 'sprinkle', hot: 'По всей поверхности', cold: 'По всей поверхности', hint: 'п + Чр = ЧеРника (убэ-черника).' },
    { id: 'spr-raspberry', abbr: 'Пмл', name: 'Посыпка малина (пудра)', cat: 'sprinkle', hot: 'По всей поверхности', cold: 'По всей поверхности', hint: 'Пмл = Посыпка МаЛина (порошок). А Млн = сублимированные кусочки!' },
    { id: 'freeze-raspberry', abbr: 'Млн', name: 'Сублимированная малина', cat: 'sprinkle', hot: '1 ложка 1 мл', cold: '1 ложка 1 мл', hint: 'Без «П» в начале: Млн = именно кусочки (сублимат), 1 ложка 1 мл.' },
    { id: 'spr-mango', abbr: 'Пмг', name: 'Посыпка манго', cat: 'sprinkle', hot: '1 ложка 2,5 мл', cold: '1 ложка 2,5 мл', hint: 'П + мг = МанГо (не путай с Пмд — медовик, Пмн — мандарин!).' },
    { id: 'spr-honeycake', abbr: 'Пмд', name: 'Посыпка медовик', cat: 'sprinkle', hot: 'По всей поверхности', cold: 'По всей поверхности', hint: 'П + мд = МеДовик (как оМд).' },
    { id: 'spr-earlgrey', abbr: 'Пэг', name: 'Посыпка эрл грей тимут', cat: 'sprinkle', hot: 'По всей поверхности', cold: 'По всей поверхности', hint: 'П + эг = Эрл Грей (как оЭг).' },
    { id: 'spr-flower', abbr: 'Пцв', name: 'Цветочная посыпка', cat: 'sprinkle', hot: '1 ложка 1 мл', cold: '1 ложка 1 мл', hint: 'П + цв = ЦВеточная.' },
    { id: 'spr-mandarin', abbr: 'Пмн', name: 'Посыпка мандарин', cat: 'sprinkle', hot: '1 ложка 1,25 мл', cold: '1 ложка 1,25 мл', hint: 'П + мн = МаНдарин (1 ложка 1,25 мл!).' },
    { id: 'spr-pumpkin-seeds', abbr: 'Птс', name: 'Посыпка тыквенные семечки', cat: 'sprinkle', hot: '2 ложки 1 мл', cold: '2 ложки 1 мл', hint: 'П + тс = Тыквенные Семечки.' },
    { id: 'spr-glitter', abbr: 'Псб', name: 'Посыпка блёстки', cat: 'sprinkle', hot: 'По всей поверхности', cold: 'По всей поверхности', hint: 'П + сб = Съедобные Блёстки (или сияющие блёстки).' },
    { id: 'spr-black-matcha', abbr: 'Пчм', name: 'Посыпка чёрная матча', cat: 'sprinkle', hot: 'По всей поверхности', cold: 'По всей поверхности', hint: 'П + чм = Чёрная Матча.' },

    { id: 'foam-cheese', abbr: 'СЫР', name: 'Сырная пенка', cat: 'foam', hot: 'S: 60 · M: 75 · L: 75 г', cold: 'L: 60 · XL: 60 г (400 мл техкарта: 90 г)', hint: 'СЫР капсом — легендарная сырная пенка Дринкита.' },
    { id: 'mousse-ginger', abbr: 'МУС', name: 'Имбирный мусс', cat: 'foam', hot: '0,5 см до края стакана', cold: '0,5 см до края стакана', hint: 'Просто МУС = имбирный мусс.' },
    { id: 'mousse-pumpkin', abbr: 'МТЫ', name: 'Мусс тыква', cat: 'foam', hot: '0,5 см до края стакана', cold: '0,5 см до края стакана', hint: 'М + ТЫ = Мусс ТЫква.' },
    { id: 'jusballs-coconut', abbr: 'ккБ', name: 'Джусболлы кокос', cat: 'foam', hot: '2 / 2 / 2 ложки 15 мл', cold: 'L: 2 · XL: 3 ложки 15 мл', hint: 'кк + Б = КоКос Боллы.' },
    { id: 'chocoballs', abbr: 'шкБ', name: 'Шокоболлы', cat: 'foam', hot: '2 / 2 / 2 ложки 15 мл', cold: 'L: 2 · XL: 3 ложки 15 мл (или 2 каппинг-л.)', hint: 'шк + Б = ШоКо Боллы.' },

    { id: 'protein-vanilla', abbr: 'прВ', name: 'Ванильный протеин', cat: 'func', hot: '3 ложки 15 мл', cold: '3 ложки 15 мл', hint: 'пр + В = Протеин Ванильный.' },
    { id: 'collagen', abbr: 'КЛГ', name: 'Морской коллаген', cat: 'func', hot: '1 ложка 5 мл', cold: '1 ложка 5 мл', hint: 'КЛГ = КоЛЛаГен.' },
    { id: 'mct-oil', abbr: 'мсТ', name: 'Масло МСТ', cat: 'func', hot: '3 ложки 2,5 мл', cold: '3 ложки 2,5 мл', hint: 'мсТ = МСТ-масло.' },
    { id: 'creatine', abbr: 'крТ', name: 'Креатин', cat: 'func', hot: '—', cold: 'L: 2 · XL: 2 ложки 5 мл', hint: 'крТ = КРеаТин (только в холодные!).' },

    { id: 'espresso', abbr: 'Экл', name: 'Эспрессо классический', cat: 'shot', hot: 'По рецепту', cold: 'По рецепту', hint: 'Э + кл = Эспрессо КЛассика.' },
    { id: 'espresso-decaf', abbr: 'Эдк', name: 'Эспрессо декаф', cat: 'shot', hot: 'По рецепту', cold: 'По рецепту', hint: 'Э + дк = Эспрессо ДеКаф (без кофеина).' },
    { id: 'matcha', abbr: 'Мтч', name: 'Матча зелёная', cat: 'shot', hot: 'S/M/L: 1 ложка 5 мл', cold: 'Шот: 30 г воды + L: 1 / XL: 2 л. 5 мл', hint: 'Мтч = МаТЧа.' },
    { id: 'cocoa-nosugar', abbr: 'Кбс', name: 'Какао без сахара (100%)', cat: 'shot', hot: 'S: 1 · M: 2 · L: 3 л. 15 мл', cold: 'Шот: 30 г воды + L: 2 / XL: 3 л. 15 мл', hint: 'К + бс = Какао Без Сахара (на 1 ложку меньше, чем с сахаром!).' },
    { id: 'cocoa-sugar', abbr: 'Ксх', name: 'Какао с сахаром', cat: 'shot', hot: 'S: 2 · M: 3 · L: 4 л. 15 мл', cold: 'Шот: 30 г воды + L: 3 / XL: 4 л. 15 мл (мокко: 2/3)', hint: 'К + сх = Какао с СаХаром (помни Сх = сахар).' },
    { id: 'chicory', abbr: 'Цкр', name: 'Цикорий', cat: 'shot', hot: 'S/M/L: 1 ложка 10 мл', cold: 'Шот: 30 г воды + 1 ложка 10 мл', hint: 'Цкр = ЦиКоРий.' },
    { id: 'coffee-concentrate', abbr: 'Кнц', name: 'Кофейный концентрат', cat: 'shot', hot: '—', cold: 'L: 40 · XL: 50 мл', hint: 'Кнц = КоНЦентрат кофе (стандарт 40 мл).' },
    { id: 'tea-concentrate-jasmine', abbr: 'Чкц', name: 'Чайный концентрат жасмин', cat: 'shot', hot: 'S: 40 · M: 50 · L: 60 мл', cold: 'L: 40 · XL: 50 мл', hint: 'Ч + кц = Чайный КонЦентрат.' },

    { id: 'serve-ice-cup', abbr: 'Лёд', name: 'Горячий напиток в стакан со льдом', cat: 'serve', hot: 'В холодный стакан со льдом', cold: '—', hint: 'Если на горячем чеке стоит «Лёд» — готовим в холодный стакан со льдом!' },
    { id: 'serve-heat-milk', abbr: '🔥Мк', name: 'Подогреть молоко', cat: 'serve', hot: 'Подогреть молоко', cold: '—', hint: 'Огонёк + Мк = подогреть молоко.' },
    { id: 'temp-hot', abbr: 'ТмГ', name: 'Температура погорячее', cat: 'serve', hot: 'Погорячее', cold: '—', hint: 'Тм + Г = Горячее.' },
    { id: 'temp-std', abbr: 'ТмС', name: 'Температура стандартная', cat: 'serve', hot: 'Стандарт', cold: '—', hint: 'Тм + С = Стандарт.' },
    { id: 'temp-low', abbr: 'ТмН', name: 'Температура негорячая', cat: 'serve', hot: 'S: 1 · M: 2 · L: 3 кубика льда', cold: '—', hint: 'Тм + Н = Негорячая (добавляем 1/2/3 кубика льда!).' },
    { id: 'own-cup', abbr: 'КРЖ', name: 'В свою кружку', cat: 'serve', hot: 'В кружку гостя', cold: 'В кружку гостя', hint: 'КРЖ = КРуЖка.' },
    { id: 'no-lid', abbr: 'КрО', name: 'Без крышки', cat: 'serve', hot: 'Без крышки', cold: 'Без крышки', hint: 'Кр + О (ноль) = Крышек 0 (без крышки).' },
    { id: 'sleeve', abbr: 'Мж', name: 'Манжет', cat: 'serve', hot: 'Надеть манжет', cold: '—', hint: 'Мж = МанЖет.' },
    { id: 'no-sleeve', abbr: 'бМж', name: 'Без манжета', cat: 'serve', hot: 'Без манжета', cold: '—', hint: 'б + Мж = Без Манжета.' },
    { id: 'no-ice', abbr: 'Блд', name: 'Без льда', cat: 'serve', hot: '—', cold: 'Молоко/база +50 мл (до 300 или 3 линии)', hint: 'Б + лд = Без ЛьДа. Увеличиваем базу на +50 мл!' },

    { id: 't-ice', abbr: 'Х', name: 'Холодный / Айс напиток', cat: 'title', hot: '—', cold: '400 мл', hint: 'Х в начале названия = Холодный (Айс).' },
    { id: 't-lmnd', abbr: 'Лмнд', name: 'Лимонад', cat: 'title', hot: '—', cold: '400 мл', hint: 'Лмнд = ЛиМоНаД.' },
    { id: 't-kf', abbr: 'КФ', name: 'Кофе (в тониках)', cat: 'title', hot: '—', cold: '400 мл', hint: 'КФ тоник = КоФе-тоник.' },
    { id: 't-imb', abbr: 'имб', name: 'Цитрус-имбирь', cat: 'title', hot: '—', cold: 'Основа имбирь 4 пампа + лайм 2 пампа', hint: 'КФ имб тоник = кофе-тоник цитрус-имбирь.' },
    { id: 't-rpn', abbr: 'рПН', name: 'Розовая пенка (малиновое облачко)', cat: 'title', hot: '—', cold: '90 г (0,5 см от верха)', hint: 'р + ПН = Розовая ПеНка.' },
    { id: 't-mpn', abbr: 'мПН', name: 'Матча пенка (матча-облачко)', cat: 'title', hot: '—', cold: '90 г (0,5 см от верха)', hint: 'м + ПН = Матча ПеНка.' },
    { id: 't-roz', abbr: 'роз матча', name: 'Розовая матча', cat: 'title', hot: '—', cold: 'Шот: 30 г воды + 8 г', hint: 'Розовая матча = 8 г порошка на 30 г воды (не 1л 5мл!).' },
    { id: 't-prsk', abbr: 'прск', name: 'Персик', cat: 'title', hot: '—', cold: 'Пюре персик 3 пампа', hint: 'прск = ПеРСиК (всегда 3 пампа пюре!).' },
    { id: 't-zhsmn', abbr: 'жсмн', name: 'Жасмин (чайный концентрат)', cat: 'title', hot: '—', cold: 'Концентрат чай 40', hint: 'жсмн = ЖаСМиН.' },
    { id: 't-anch', abbr: 'анч', name: 'Анчан (синий чай)', cat: 'title', hot: '—', cold: 'Шот анчан 40', hint: 'анч = АНЧан (40 мл).' },
    { id: 't-rfshr', abbr: 'рфшр', name: 'Рефрешер', cat: 'title', hot: '—', cold: '400 мл', hint: 'рфшр = РеФреШеР.' },
    { id: 't-sl-liker', abbr: 'сл. ликер', name: 'Сироп сливочный ликёр', cat: 'title', hot: '—', cold: '1 памп (в Матча латте айс)', hint: 'Идёт 1 памп в классический Матча латте айс!' }
  ],

  twins: [
    {
      title: 'Молоко: коровье vs кокосовое vs сливки',
      items: ['milk-cow', 'milk-coconut', 'cream-10'],
      tip: 'Мк = Коровье (1 буква к). Мкк = КоКос (2 буквы к). Мсл = СЛивки.'
    },
    {
      title: 'Банан vs Безлактозное vs Миндаль',
      items: ['milk-banana', 'milk-lactosefree', 'milk-almond'],
      tip: 'Мбн = БаНан. Мбз = БеЗлактозное. Ммд = МинДаль.'
    },
    {
      title: 'Малина: сироп vs пудра vs сублимат',
      items: ['syr-raspberry', 'spr-raspberry', 'freeze-raspberry'],
      tip: 'Смл = Сироп. Пмл = Посыпка (пудра по всей поверхности). Млн = кусочки (1 л. 1 мл).'
    },
    {
      title: 'Посыпки на Пм-: манго, медовик, мандарин',
      items: ['spr-mango', 'spr-honeycake', 'spr-mandarin'],
      tip: 'Пмг = МанГо (2,5 мл). Пмд = МеДовик (вся пов-сть). Пмн = МаНдарин (1,25 мл).'
    },
    {
      title: 'Основы: оМо vs оМд vs оИп',
      items: ['base-mandarin-osmanthus', 'base-honeycake', 'base-gingerbread'],
      tip: 'оМо = Мандарин-Османтус. оМд = МеДовик. оИп = Имбирное Печенье.'
    },
    {
      title: 'Какао: с сахаром vs без сахара',
      items: ['cocoa-sugar', 'cocoa-nosugar'],
      tip: 'Ксх = с СаХаром (3 л. в холодном). Кбс = Без Сахара / 100% (2 л. в холодном).'
    },
    {
      title: 'Пенки и муссы: СЫР, МУС, МТЫ, рПН, мПН',
      items: ['foam-cheese', 'mousse-ginger', 'mousse-pumpkin', 't-rpn', 't-mpn'],
      tip: 'СЫР = сырная. МУС = имбирный. МТЫ = тыква. рПН = розовая. мПН = матча.'
    },
    {
      title: 'Температура и подача: ТмГ / ТмС / ТмН / Блд / КрО',
      items: ['temp-hot', 'temp-std', 'temp-low', 'no-ice', 'no-lid'],
      tip: 'ТмГ = Горячее, ТмС = Стандарт, ТмН = Негорячая (1/2/3 кубика льда). КрО = Крышек 0.'
    },
    {
      title: 'Протеин-молоко vs Протеин-порошок vs Коллаген',
      items: ['milk-protein', 'protein-vanilla', 'collagen', 'creatine'],
      tip: 'Мпр = Молоко протеиновое. прВ = Ванильный протеин (3л 15мл). КЛГ = Коллаген. крТ = Креатин.'
    }
  ],

  goldenRules: [
    {
      num: '01',
      title: 'Префиксы — 80% всех сокращений',
      badge: 'ТРЕКЕР',
      body: 'Первая буква почти всегда говорит категорию: <b>М</b> = Молоко, <b>С</b> = Сироп/Сахар, <b>о/О</b> = Основа, <b>П/п</b> = Посыпка, <b>Э</b> = Эспрессо, <b>Тм</b> = Температура, <b>б/Б</b> = Без (...), <b>...Б</b> в конце = Боллы (ккБ, шкБ).'
    },
    {
      num: '02',
      title: 'Стандарт холодного стакана 400 мл',
      badge: 'ТЕХКАРТЫ',
      body: 'Обычный айс-напиток: <b>со льдом = 250 мл</b> (или 2 линия) + лёд <b>до каёмки</b>. <b>Безо льда = 300 мл</b> (или 3 линия). Просто запомни шаг <b>+50 мл</b> без льда!'
    },
    {
      num: '03',
      title: 'Правило пенки (СЫР / рПН / мПН)',
      badge: 'ТЕХКАРТЫ',
      body: 'Если сверху идёт пенка <b>90 г</b>: база уменьшается на 50 мл! <b>Со льдом = 200 мл</b> + лёд <b>до 3 линии</b>; <b>безо льда = 250 мл</b>. Исключение: кокосовая вода с пенкой — всегда <b>250 / 300</b>.'
    },
    {
      num: '04',
      title: '4 главных шота в айс-меню',
      badge: 'ШОТЫ',
      body: '• Кофе: <b>40 кнц / 2 шота</b> (Американо айс = <b>3 эспрессо</b>)<br>• Матча зел./син.: <b>30 г воды + 1л 5 мл</b> (розовая: <b>+ 8 г</b>)<br>• Какао: <b>30 г воды + 3л 15 мл</b> (с сахаром) или <b>2л 15 мл</b> (100%)<br>• Мокко: <b>2л 15 мл какао с сахаром + 40 кнц</b>'
    },
    {
      num: '05',
      title: 'Порядок слоёв в стакане',
      badge: 'СБОРКА',
      body: 'Всегда собираем снизу вверх: <b>1) Боллы / Сироп / Пюре / Основа</b> → <b>2) Молоко / Фреш / Газвода / Тоник</b> → <b>3) Перемешать</b> → <b>4) Лёд</b> → <b>5) Шот / Концентрат</b> → <b>6) Пенка</b> → <b>7) Посыпка / Чипс</b>.'
    },
    {
      num: '06',
      title: 'Фишка «Мисо-карамель» (Лето 2025)',
      badge: 'ЛЕТО',
      body: 'В сольных напитках с мисо: <b>4 пампа по стенкам</b> + <b>3 лёгких помешивания не касаясь стенок</b> (чтобы узор остался!). Только в Милкти мисо-персик-жасмин идёт <b>3 пампа</b> и обычное перемешивание.'
    },
    {
      num: '07',
      title: 'Лимонады и Персик — запомни 3 цифры',
      badge: 'СЕЗОН',
      body: '• <b>Гибискус</b> = 8 памп (80 г) + лайм 2 пампа<br>• <b>Цитрус-имбирь</b> = 4 пампа (40 г) + лайм 2 пампа<br>• <b>Персик</b> = всегда <b>3 пампа пюре</b> (+ лайм 2 пампа в чае и лимонаде)'
    }
  ],

  recipeGroups: [
    { id: 'coffee', label: 'Холодный кофе', icon: 'coffee', color: '#92400E' },
    { id: 'matcha-cocoa', label: 'Матча и какао', icon: 'leaf', color: '#059669' },
    { id: 'color-matcha', label: 'Голубая и розовая матча', icon: 'sparkle', color: '#DB2777' },
    { id: 'mocha', label: 'Айс Мокка', icon: 'cup', color: '#78350F' },
    { id: 'lemonade', label: 'Лимонады и тоники', icon: 'citrus', color: '#CA8A04' },
    { id: 'foam-spring', label: 'Цветные пенки (рПН / мПН)', icon: 'cloud', color: '#E11D48' },
    { id: 'summer', label: 'Лето: Персик и Мисо', icon: 'fruit', color: '#EA580C' }
  ],

  recipes: [
    {
      id: 'latte-ice',
      code: 'Х Латте',
      name: 'Латте Айс',
      group: 'coffee',
      liquidColor: '#E5D3B3',
      shotColor: '#5C3317',
      steps: [
        { type: 'milk', label: 'Молоко', ice: '250 мл', noIce: '300 мл' },
        { type: 'ice', label: 'Лёд', ice: 'до каёмки', noIce: null },
        { type: 'shot', label: 'Кофе', ice: '40 кнц / 2 шота', noIce: '40 кнц / 2 шота' }
      ]
    },
    {
      id: 'latte-ice-cheese',
      code: 'Х Латте СЫР',
      name: 'Латте Айс СЫР',
      group: 'coffee',
      liquidColor: '#E5D3B3',
      shotColor: '#5C3317',
      foamColor: '#FFFBEB',
      steps: [
        { type: 'milk', label: 'Молоко', ice: '200 мл', noIce: '250 мл' },
        { type: 'ice', label: 'Лёд', ice: 'до 3 линии', noIce: null },
        { type: 'shot', label: 'Кофе', ice: '40 кнц / 2 шота', noIce: '40 кнц / 2 шота' },
        { type: 'foam', label: 'Сырная пенка / мусс', ice: '90 г', noIce: '90 г' }
      ]
    },
    {
      id: 'bumble-coffee',
      code: 'Х Бамбл КФ',
      name: 'Бамбл кофе',
      group: 'coffee',
      liquidColor: '#FB923C',
      shotColor: '#4A2511',
      steps: [
        { type: 'syrup', label: 'Сироп карамель', ice: '1 памп', noIce: '1 памп' },
        { type: 'milk', label: 'Фреш апельсин', ice: '250 мл', noIce: '300 мл' },
        { type: 'stir', label: 'Перемешать', ice: 'перемешать', noIce: 'перемешать' },
        { type: 'ice', label: 'Лёд', ice: 'до каёмки', noIce: null },
        { type: 'shot', label: 'Кофе', ice: '40 кнц / 2 шота', noIce: '40 кнц / 2 шота' }
      ]
    },
    {
      id: 'americano-ice',
      code: 'Х Американо',
      name: 'Американо айс',
      group: 'coffee',
      liquidColor: '#3B2314',
      shotColor: '#241208',
      steps: [
        { type: 'milk', label: 'Вода холодная', ice: '250 мл', noIce: '300 мл' },
        { type: 'ice', label: 'Лёд', ice: 'до каёмки', noIce: null },
        { type: 'shot', label: 'Эспрессо', ice: 'x 3 шота', noIce: 'x 3 шота' }
      ]
    },

    {
      id: 'matcha-latte-ice',
      code: 'Х Мтч Латте',
      name: 'Матча латте айс',
      group: 'matcha-cocoa',
      liquidColor: '#E9E2D0',
      shotColor: '#4D7C0F',
      steps: [
        { type: 'syrup', label: 'Сироп сл. ликёр', ice: '1 памп', noIce: '1 памп' },
        { type: 'milk', label: 'Молоко овёс', ice: '250 мл', noIce: '300 мл' },
        { type: 'stir', label: 'Перемешать', ice: 'перемешать', noIce: 'перемешать' },
        { type: 'ice', label: 'Лёд', ice: 'до каёмки', noIce: null },
        { type: 'shot', label: 'Матча шот', ice: '30 г воды + 1л 5 мл', noIce: '30 г воды + 1л 5 мл' }
      ]
    },
    {
      id: 'matcha-latte-cheese',
      code: 'Х Мтч Латте СЫР',
      name: 'Матча латте айс СЫР',
      group: 'matcha-cocoa',
      liquidColor: '#E9E2D0',
      shotColor: '#4D7C0F',
      foamColor: '#FFFBEB',
      steps: [
        { type: 'milk', label: 'Молоко овёс', ice: '200 мл', noIce: '250 мл' },
        { type: 'ice', label: 'Лёд', ice: 'до 3 линии', noIce: null },
        { type: 'shot', label: 'Матча шот', ice: '30 г воды + 1л 5 мл', noIce: '30 г воды + 1л 5 мл' },
        { type: 'foam', label: 'Сырная пенка', ice: '90 г', noIce: '90 г' }
      ]
    },
    {
      id: 'matcha-bumble',
      code: 'Х Мтч Бамбл',
      name: 'Матча бамбл',
      group: 'matcha-cocoa',
      liquidColor: '#FB923C',
      shotColor: '#4D7C0F',
      steps: [
        { type: 'syrup', label: 'Сироп карамель', ice: '1 памп', noIce: '1 памп' },
        { type: 'milk', label: 'Фреш апельсин', ice: '250 мл', noIce: '300 мл' },
        { type: 'stir', label: 'Перемешать', ice: 'перемешать', noIce: 'перемешать' },
        { type: 'ice', label: 'Лёд', ice: 'до каёмки', noIce: null },
        { type: 'shot', label: 'Матча шот', ice: '30 г воды + 1л 5 мл', noIce: '30 г воды + 1л 5 мл' }
      ]
    },
    {
      id: 'cocoa-ice',
      code: 'Х Какао',
      name: 'Какао айс',
      group: 'matcha-cocoa',
      liquidColor: '#E5D3B3',
      shotColor: '#6B3E26',
      steps: [
        { type: 'milk', label: 'Молоко', ice: '250 мл', noIce: '300 мл' },
        { type: 'ice', label: 'Лёд', ice: 'до каёмки', noIce: null },
        { type: 'shot', label: 'Шот какао', ice: '30 г воды + 3л 15мл (Ксх) / 2л (Кбс)', noIce: '30 г воды + 3л 15мл (Ксх) / 2л (Кбс)' }
      ]
    },
    {
      id: 'cocoa-ice-cheese',
      code: 'Х Какао СЫР',
      name: 'Какао айс СЫР',
      group: 'matcha-cocoa',
      liquidColor: '#E5D3B3',
      shotColor: '#6B3E26',
      foamColor: '#FFFBEB',
      steps: [
        { type: 'milk', label: 'Молоко', ice: '200 мл', noIce: '250 мл' },
        { type: 'ice', label: 'Лёд', ice: 'до 3 линии', noIce: null },
        { type: 'shot', label: 'Шот какао', ice: '30 г воды + 3л 15мл (Ксх) / 2л (Кбс)', noIce: '30 г воды + 3л 15мл (Ксх) / 2л (Кбс)' },
        { type: 'foam', label: 'Сырная пенка', ice: '90 г', noIce: '90 г' },
        { type: 'topping', label: 'Посыпка какао', ice: 'по всей поверхности', noIce: 'по всей поверхности' }
      ]
    },

    {
      id: 'pink-matcha',
      code: 'Х роз матча',
      name: 'Айс розовая матча',
      group: 'color-matcha',
      liquidColor: '#F5EFE6',
      shotColor: '#F472B6',
      steps: [
        { type: 'syrup', label: 'Сироп ваниль', ice: '2 пампа', noIce: '2 пампа' },
        { type: 'milk', label: 'Молоко', ice: '250 мл', noIce: '300 мл' },
        { type: 'stir', label: 'Перемешать', ice: 'перемешать', noIce: 'перемешать' },
        { type: 'ice', label: 'Лёд', ice: 'до каёмки', noIce: null },
        { type: 'shot', label: 'Розовая матча шот', ice: '30 г воды + 8 г матчи', noIce: '30 г воды + 8 г матчи' }
      ]
    },
    {
      id: 'pink-matcha-cheese',
      code: 'Х роз матча СЫР',
      name: 'Айс розовая матча СЫР',
      group: 'color-matcha',
      liquidColor: '#F5EFE6',
      shotColor: '#F472B6',
      foamColor: '#FFFBEB',
      steps: [
        { type: 'syrup', label: 'Сироп ваниль', ice: '2 пампа', noIce: '2 пампа' },
        { type: 'milk', label: 'Молоко', ice: '200 мл', noIce: '250 мл' },
        { type: 'stir', label: 'Перемешать', ice: 'перемешать', noIce: 'перемешать' },
        { type: 'ice', label: 'Лёд', ice: 'до 3 линии', noIce: null },
        { type: 'shot', label: 'Розовая матча шот', ice: '30 г воды + 8 г матчи', noIce: '30 г воды + 8 г матчи' },
        { type: 'foam', label: 'Сырная пенка', ice: '90 г', noIce: '90 г' }
      ]
    },
    {
      id: 'blue-matcha',
      code: 'Х голубая матча',
      name: 'Айс голубая матча',
      group: 'color-matcha',
      liquidColor: '#F5EFE6',
      shotColor: '#38BDF8',
      steps: [
        { type: 'syrup', label: 'Сироп кокос', ice: '2 пампа', noIce: '2 пампа' },
        { type: 'milk', label: 'Молоко', ice: '250 мл', noIce: '300 мл' },
        { type: 'stir', label: 'Перемешать', ice: 'перемешать', noIce: 'перемешать' },
        { type: 'ice', label: 'Лёд', ice: 'до каёмки', noIce: null },
        { type: 'shot', label: 'Синяя матча шот', ice: '30 г воды + 1л 5 мл', noIce: '30 г воды + 1л 5 мл' }
      ]
    },
    {
      id: 'blue-matcha-cheese',
      code: 'Х голубая матча СЫР',
      name: 'Айс голубая матча Сыр',
      group: 'color-matcha',
      liquidColor: '#F5EFE6',
      shotColor: '#38BDF8',
      foamColor: '#FFFBEB',
      steps: [
        { type: 'syrup', label: 'Сироп кокос', ice: '2 пампа', noIce: '2 пампа' },
        { type: 'milk', label: 'Молоко', ice: '200 мл', noIce: '250 мл' },
        { type: 'stir', label: 'Перемешать', ice: 'перемешать', noIce: 'перемешать' },
        { type: 'ice', label: 'Лёд', ice: 'до 3 линии', noIce: null },
        { type: 'shot', label: 'Синяя матча шот', ice: '30 г воды + 1л 5 мл', noIce: '30 г воды + 1л 5 мл' },
        { type: 'foam', label: 'Сырная пенка', ice: '90 г', noIce: '90 г' }
      ]
    },

    {
      id: 'mocha-ice',
      code: 'Х Мокко',
      name: 'Айс Мокко',
      group: 'mocha',
      liquidColor: '#E5D3B3',
      shotColor: '#4A2511',
      steps: [
        { type: 'milk', label: 'Молоко', ice: '2 линия', noIce: '3 линия' },
        { type: 'ice', label: 'Лёд', ice: 'до каёмки', noIce: null },
        { type: 'shot', label: 'Шот Мокко', ice: '2л 15 мл Ксх + 40 кнц', noIce: '2л 15 мл Ксх + 40 кнц' }
      ]
    },
    {
      id: 'mocha-raspberry',
      code: 'Х Мокко Смл',
      name: 'Айс Мокко малиновый',
      group: 'mocha',
      liquidColor: '#F3C6D3',
      shotColor: '#4A2511',
      steps: [
        { type: 'syrup', label: 'Сироп малина', ice: '3 пампа', noIce: '3 пампа' },
        { type: 'milk', label: 'Молоко', ice: '2 линия', noIce: '3 линия' },
        { type: 'stir', label: 'Перемешать', ice: 'перемешать', noIce: 'перемешать' },
        { type: 'ice', label: 'Лёд', ice: 'до каёмки', noIce: null },
        { type: 'shot', label: 'Шот Мокко', ice: '2л 15 мл Ксх + 40 кнц', noIce: '2л 15 мл Ксх + 40 кнц' },
        { type: 'topping', label: 'Посыпка малина кусочки', ice: 'ложка 1 мл', noIce: 'ложка 1 мл' }
      ]
    },
    {
      id: 'mocha-cherry',
      code: 'Х Мокко вишня',
      name: 'Айс Мокко вишня-шоколад',
      group: 'mocha',
      liquidColor: '#D6A4A4',
      shotColor: '#4A2511',
      steps: [
        { type: 'syrup', label: 'Соус вишня', ice: '3 витка', noIce: '3 витка' },
        { type: 'milk', label: 'Молоко', ice: '2 линия', noIce: '3 линия' },
        { type: 'ice', label: 'Лёд', ice: 'до каёмки', noIce: null },
        { type: 'shot', label: 'Шот Мокко', ice: '2л 15 мл Ксх + 40 кнц', noIce: '2л 15 мл Ксх + 40 кнц' },
        { type: 'topping', label: 'Посыпка гибискус', ice: 'ложка 1 мл', noIce: 'ложка 1 мл' }
      ]
    },

    {
      id: 'lmnd-hibiscus',
      code: 'Лмнд Гибискус',
      name: 'Лимонад гибискус',
      group: 'lemonade',
      liquidColor: '#E11D48',
      shotColor: '#BE123C',
      steps: [
        { type: 'syrup', label: 'Основа пряный гибискус', ice: '8 памп (80 г)', noIce: '8 памп (80 г)' },
        { type: 'syrup', label: 'Сироп лайм', ice: '2 пампа', noIce: '2 пампа' },
        { type: 'milk', label: 'Газ вода', ice: '250 мл', noIce: '300 мл' },
        { type: 'stir', label: 'Перемешать', ice: 'перемешать', noIce: 'перемешать' },
        { type: 'ice', label: 'Лёд', ice: 'до каёмки', noIce: null }
      ]
    },
    {
      id: 'coffee-hibiscus',
      code: 'Х кофе гибискус',
      name: 'Айс кофе гибискус',
      group: 'lemonade',
      liquidColor: '#E11D48',
      shotColor: '#3B1D0A',
      steps: [
        { type: 'syrup', label: 'Основа пряный гибискус', ice: '8 памп (80 г)', noIce: '8 памп (80 г)' },
        { type: 'syrup', label: 'Сироп лайм', ice: '2 пампа', noIce: '2 пампа' },
        { type: 'milk', label: 'Газ вода', ice: '250 мл', noIce: '300 мл' },
        { type: 'stir', label: 'Перемешать', ice: 'перемешать', noIce: 'перемешать' },
        { type: 'ice', label: 'Лёд', ice: 'до каёмки', noIce: null },
        { type: 'shot', label: 'Концентрат кофе', ice: '40 мл', noIce: '40 мл' }
      ]
    },
    {
      id: 'lmnd-ginger',
      code: 'Лмнд цитрус имбирь',
      name: 'Лимонад цитрус-имбирь',
      group: 'lemonade',
      liquidColor: '#FACC15',
      shotColor: '#EAB308',
      steps: [
        { type: 'syrup', label: 'Основа имбирь', ice: '4 пампа (40 г)', noIce: '4 пампа (40 г)' },
        { type: 'syrup', label: 'Сироп лайм', ice: '2 пампа', noIce: '2 пампа' },
        { type: 'milk', label: 'Газ вода', ice: '250 мл', noIce: '300 мл' },
        { type: 'stir', label: 'Перемешать', ice: 'перемешать', noIce: 'перемешать' },
        { type: 'ice', label: 'Лёд', ice: 'до каёмки', noIce: null },
        { type: 'topping', label: 'Цитрусовый чипс', ice: '1 шт', noIce: '1 шт' }
      ]
    },
    {
      id: 'kf-tonic',
      code: 'КФ тоник',
      name: 'Кофе-тоник',
      group: 'lemonade',
      liquidColor: '#CBD5E1',
      shotColor: '#3B1D0A',
      steps: [
        { type: 'milk', label: 'Тоник', ice: '250 мл', noIce: '300 мл' },
        { type: 'ice', label: 'Лёд', ice: 'до каёмки', noIce: null },
        { type: 'shot', label: 'Концентрат кофе', ice: '40 мл', noIce: '40 мл' }
      ]
    },
    {
      id: 'mtch-tonic',
      code: 'Мтч тоник',
      name: 'Матча-тоник',
      group: 'lemonade',
      liquidColor: '#CBD5E1',
      shotColor: '#4D7C0F',
      steps: [
        { type: 'milk', label: 'Тоник', ice: '250 мл', noIce: '300 мл' },
        { type: 'ice', label: 'Лёд', ice: 'до каёмки', noIce: null },
        { type: 'shot', label: 'Матча шот', ice: '30 г воды + 1л 5 мл', noIce: '30 г воды + 1л 5 мл' }
      ]
    },
    {
      id: 'kf-imb-tonic',
      code: 'КФ имб тоник',
      name: 'Кофе-тоник цитрус-имбирь',
      group: 'lemonade',
      liquidColor: '#FDE047',
      shotColor: '#3B1D0A',
      steps: [
        { type: 'syrup', label: 'Основа имбирь', ice: '4 пампа (40 г)', noIce: '4 пампа (40 г)' },
        { type: 'syrup', label: 'Сироп лайм', ice: '2 пампа', noIce: '2 пампа' },
        { type: 'milk', label: 'Тоник', ice: '250 мл', noIce: '300 мл' },
        { type: 'stir', label: 'Перемешать', ice: 'перемешать', noIce: 'перемешать' },
        { type: 'ice', label: 'Лёд', ice: 'до каёмки', noIce: null },
        { type: 'shot', label: 'Концентрат кофе', ice: '40 мл', noIce: '40 мл' }
      ]
    },

    {
      id: 'rpn-latte',
      code: 'рПН Х Латте',
      name: 'Айс латте малиновое облачко',
      group: 'foam-spring',
      liquidColor: '#E5D3B3',
      shotColor: '#5C3317',
      foamColor: '#FDA4AF',
      steps: [
        { type: 'milk', label: 'Молоко', ice: '200 мл', noIce: '250 мл' },
        { type: 'ice', label: 'Лёд', ice: 'до 3 линии', noIce: null },
        { type: 'shot', label: 'Кофе', ice: '40 кнц / 2 шота', noIce: '40 кнц / 2 шота' },
        { type: 'foam', label: 'Розовая пенка', ice: '90 г (0,5 см от верха)', noIce: '90 г (0,5 см от верха)' }
      ]
    },
    {
      id: 'rpn-cocoa',
      code: 'рПН Х Какао',
      name: 'Айс какао малиновое облачко',
      group: 'foam-spring',
      liquidColor: '#E5D3B3',
      shotColor: '#6B3E26',
      foamColor: '#FDA4AF',
      steps: [
        { type: 'milk', label: 'Молоко', ice: '200 мл', noIce: '250 мл' },
        { type: 'ice', label: 'Лёд', ice: 'до 3 линии', noIce: null },
        { type: 'shot', label: 'Шот какао', ice: '30 г воды + 3л (Ксх) / 2л (Кбс)', noIce: '30 г воды + 3л (Ксх) / 2л (Кбс)' },
        { type: 'foam', label: 'Розовая пенка', ice: '90 г (0,5 см от верха)', noIce: '90 г (0,5 см от верха)' },
        { type: 'topping', label: 'Посыпка гибискус', ice: 'ложка 1 мл', noIce: 'ложка 1 мл' }
      ]
    },
    {
      id: 'rpn-blue-matcha',
      code: 'рПН Х голубая матча',
      name: 'Айс голубая матча малиновое облачко',
      group: 'foam-spring',
      liquidColor: '#F5EFE6',
      shotColor: '#38BDF8',
      foamColor: '#FDA4AF',
      steps: [
        { type: 'syrup', label: 'Сироп кокос', ice: '2 пампа', noIce: '2 пампа' },
        { type: 'milk', label: 'Молоко', ice: '200 мл', noIce: '250 мл' },
        { type: 'stir', label: 'Перемешать', ice: 'перемешать', noIce: 'перемешать' },
        { type: 'ice', label: 'Лёд', ice: 'до 3 линии', noIce: null },
        { type: 'shot', label: 'Шот синей матчи', ice: 'шот / мерная ложка 5 мл', noIce: 'шот / мерная ложка 5 мл' },
        { type: 'foam', label: 'Розовая пенка', ice: '90 г (0,5 см от верха)', noIce: '90 г (0,5 см от верха)' },
        { type: 'topping', label: 'Посыпка цветочная', ice: 'ложка 1 мл', noIce: 'ложка 1 мл' }
      ]
    },
    {
      id: 'rpn-cherry-matcha',
      code: 'рПН Х вишня матча',
      name: 'Айс матча латте малиновое облачко',
      group: 'foam-spring',
      liquidColor: '#E9E2D0',
      shotColor: '#4D7C0F',
      foamColor: '#FDA4AF',
      steps: [
        { type: 'syrup', label: 'Соус вишня', ice: '3 витка', noIce: '3 витка' },
        { type: 'milk', label: 'Молоко овсяное', ice: '200 мл', noIce: '250 мл' },
        { type: 'ice', label: 'Лёд', ice: 'до 3 линии', noIce: null },
        { type: 'shot', label: 'Матча шот', ice: '30 г воды + 1л 5 мл', noIce: '30 г воды + 1л 5 мл' },
        { type: 'foam', label: 'Розовая пенка', ice: '90 г (0,5 см от верха)', noIce: '90 г (0,5 см от верха)' },
        { type: 'topping', label: 'Посыпка гибискус', ice: 'ложка 1 мл', noIce: 'ложка 1 мл' }
      ]
    },
    {
      id: 'rpn-coco-water',
      code: 'рПН Х кокосовая вода',
      name: 'Рефрешер малиновое облачко',
      group: 'foam-spring',
      liquidColor: '#E0F2FE',
      shotColor: '#BAE6FD',
      foamColor: '#FDA4AF',
      steps: [
        { type: 'syrup', label: 'Сироп кокос', ice: '1 памп', noIce: '1 памп' },
        { type: 'milk', label: 'Кокосовая вода', ice: '250 мл', noIce: '300 мл' },
        { type: 'stir', label: 'Перемешать', ice: 'перемешать', noIce: 'перемешать' },
        { type: 'ice', label: 'Лёд', ice: 'до 3 линии', noIce: null },
        { type: 'foam', label: 'Розовая пенка', ice: '90 г (0,5 см от верха)', noIce: '90 г (0,5 см от верха)' }
      ]
    },
    {
      id: 'mpn-latte',
      code: 'мПН Х латте',
      name: 'Айс латте с матча-облачком',
      group: 'foam-spring',
      liquidColor: '#E5D3B3',
      shotColor: '#5C3317',
      foamColor: '#86EFAC',
      steps: [
        { type: 'milk', label: 'Молоко', ice: '200 мл', noIce: '250 мл' },
        { type: 'ice', label: 'Лёд', ice: 'до 3 линии', noIce: null },
        { type: 'shot', label: 'Кофе', ice: '40 кнц / 2 шота', noIce: '40 кнц / 2 шота' },
        { type: 'stir', label: 'Перемешать', ice: 'перемешать', noIce: 'перемешать' },
        { type: 'foam', label: 'Матча пенка', ice: '90 г (0,5 см от верха)', noIce: '90 г (0,5 см от верха)' }
      ]
    },
    {
      id: 'mpn-pink-matcha',
      code: 'мПН Х роз матча',
      name: 'Айс дабл матча латте',
      group: 'foam-spring',
      liquidColor: '#F5EFE6',
      shotColor: '#F472B6',
      foamColor: '#86EFAC',
      steps: [
        { type: 'syrup', label: 'Сироп ваниль', ice: '2 пампа', noIce: '2 пампа' },
        { type: 'milk', label: 'Молоко', ice: '200 мл', noIce: '250 мл' },
        { type: 'stir', label: 'Перемешать', ice: 'перемешать', noIce: 'перемешать' },
        { type: 'ice', label: 'Лёд', ice: 'до 3 линии', noIce: null },
        { type: 'shot', label: 'Шот розовой матчи', ice: '30 г воды + 8 г', noIce: '30 г воды + 8 г' },
        { type: 'foam', label: 'Матча пенка', ice: '90 г (0,5 см от верха)', noIce: '90 г (0,5 см от верха)' },
        { type: 'topping', label: 'Посыпка малина кусочки', ice: 'ложка 1 мл', noIce: 'ложка 1 мл' }
      ]
    },
    {
      id: 'mpn-coco-water',
      code: 'мПН Х кокосовая вода',
      name: 'Рефрешер матча облачко',
      group: 'foam-spring',
      liquidColor: '#E0F2FE',
      shotColor: '#BAE6FD',
      foamColor: '#86EFAC',
      steps: [
        { type: 'syrup', label: 'Сироп кокос', ice: '1 памп', noIce: '1 памп' },
        { type: 'milk', label: 'Кокосовая вода', ice: '250 мл', noIce: '300 мл' },
        { type: 'stir', label: 'Перемешать', ice: 'перемешать', noIce: 'перемешать' },
        { type: 'ice', label: 'Лёд', ice: 'до 3 линии', noIce: null },
        { type: 'foam', label: 'Матча пенка', ice: '90 г (0,5 см от верха)', noIce: '90 г (0,5 см от верха)' }
      ]
    },

    {
      id: 'latte-peach',
      code: 'Х Латте прск',
      name: 'Айс латте персик',
      group: 'summer',
      liquidColor: '#FDBA74',
      shotColor: '#5C3317',
      steps: [
        { type: 'syrup', label: 'Пюре персик', ice: '3 пампа', noIce: '3 пампа' },
        { type: 'milk', label: 'Молоко', ice: '2 линия', noIce: '3 линия' },
        { type: 'stir', label: 'Перемешать', ice: 'перемешать', noIce: 'перемешать' },
        { type: 'ice', label: 'Лёд', ice: 'до каёмки', noIce: null },
        { type: 'shot', label: 'Кофе', ice: '40 кнц / 2 шота', noIce: '40 кнц / 2 шота' },
        { type: 'topping', label: 'Посыпка блёстки', ice: 'по всей поверхности', noIce: 'по всей поверхности' }
      ]
    },
    {
      id: 'latte-miso-balls',
      code: 'Х Латте мисо шкБ',
      name: 'Айс латте с мисо-карамелью и шоко-боллами',
      group: 'summer',
      liquidColor: '#E5C49F',
      shotColor: '#5C3317',
      steps: [
        { type: 'balls', label: 'Шоко-боллы', ice: '2 каппинг-ложки', noIce: '2 каппинг-ложки' },
        { type: 'syrup', label: 'Мисо-карамель', ice: '4 пампа по стенкам', noIce: '4 пампа по стенкам' },
        { type: 'milk', label: 'Молоко', ice: '2 линия', noIce: '3 линия' },
        { type: 'stir', label: 'Помешивание', ice: '3 лёгких не касаясь стенок', noIce: '3 лёгких не касаясь стенок' },
        { type: 'ice', label: 'Лёд', ice: 'до каёмки', noIce: null },
        { type: 'shot', label: 'Кофе', ice: '40 кнц / 2 шота', noIce: '40 кнц / 2 шота' }
      ]
    },
    {
      id: 'matcha-peach',
      code: 'Х Матча прск',
      name: 'Айс матча латте персик',
      group: 'summer',
      liquidColor: '#FDBA74',
      shotColor: '#4D7C0F',
      steps: [
        { type: 'syrup', label: 'Пюре персик', ice: '3 пампа', noIce: '3 пампа' },
        { type: 'milk', label: 'Молоко', ice: '2 линия', noIce: '3 линия' },
        { type: 'stir', label: 'Перемешать', ice: 'перемешать', noIce: 'перемешать' },
        { type: 'ice', label: 'Лёд', ice: 'до каёмки', noIce: null },
        { type: 'shot', label: 'Матча шот', ice: '30 г воды + 1л 5 мл', noIce: '30 г воды + 1л 5 мл' }
      ]
    },
    {
      id: 'cocoa-miso',
      code: 'Х Какао мисо',
      name: 'Айс какао с мисо-карамелью',
      group: 'summer',
      liquidColor: '#E5C49F',
      shotColor: '#6B3E26',
      steps: [
        { type: 'syrup', label: 'Мисо-карамель', ice: '4 пампа по стенкам', noIce: '4 пампа по стенкам' },
        { type: 'milk', label: 'Молоко', ice: '2 линия', noIce: '3 линия' },
        { type: 'stir', label: 'Помешивание', ice: '3 лёгких не касаясь стенок', noIce: '3 лёгких не касаясь стенок' },
        { type: 'ice', label: 'Лёд', ice: 'до каёмки', noIce: null },
        { type: 'shot', label: 'Шот какао', ice: '30 г воды + 3л (Ксх) / 2л (Кбс)', noIce: '30 г воды + 3л (Ксх) / 2л (Кбс)' }
      ]
    },
    {
      id: 'milktea-miso-peach',
      code: 'Х Милкти мисо прск жсмн',
      name: 'Айс милкти персик-жасмин с мисо-карамелью',
      group: 'summer',
      liquidColor: '#FDBA74',
      shotColor: '#D97706',
      steps: [
        { type: 'syrup', label: 'Пюре персик', ice: '3 пампа', noIce: '3 пампа' },
        { type: 'syrup', label: 'Мисо-карамель', ice: '3 пампа', noIce: '3 пампа' },
        { type: 'milk', label: 'Молоко', ice: '2 линия', noIce: '3 линия' },
        { type: 'stir', label: 'Перемешать', ice: 'перемешать', noIce: 'перемешать' },
        { type: 'ice', label: 'Лёд', ice: 'до каёмки', noIce: null },
        { type: 'shot', label: 'Концентрат чай (жасмин)', ice: '40 мл', noIce: '40 мл' },
        { type: 'topping', label: 'Посыпка цветочная', ice: 'ложка 1 мл', noIce: 'ложка 1 мл' }
      ]
    },
    {
      id: 'tea-peach-jasmine',
      code: 'Х Чай прск жсмн',
      name: 'Айс ти персик-жасмин',
      group: 'summer',
      liquidColor: '#FED7AA',
      shotColor: '#D97706',
      steps: [
        { type: 'syrup', label: 'Пюре персик', ice: '3 пампа', noIce: '3 пампа' },
        { type: 'syrup', label: 'Сироп лайм', ice: '2 пампа', noIce: '2 пампа' },
        { type: 'milk', label: 'Газ вода', ice: '2 линия', noIce: '3 линия' },
        { type: 'stir', label: 'Перемешать', ice: 'перемешать', noIce: 'перемешать' },
        { type: 'ice', label: 'Лёд', ice: 'до каёмки', noIce: null },
        { type: 'shot', label: 'Концентрат чай (жасмин)', ice: '40 мл', noIce: '40 мл' },
        { type: 'topping', label: 'Посыпка цветочная', ice: 'ложка 1 мл', noIce: 'ложка 1 мл' }
      ]
    },
    {
      id: 'coco-peach-anch',
      code: 'Х Кокос вода прск анч',
      name: 'Рефрешер персик-анчан',
      group: 'summer',
      liquidColor: '#FED7AA',
      shotColor: '#3B82F6',
      steps: [
        { type: 'syrup', label: 'Пюре персик', ice: '3 пампа', noIce: '3 пампа' },
        { type: 'milk', label: 'Кокосовая вода', ice: '2 линия', noIce: '3 линия' },
        { type: 'stir', label: 'Перемешать', ice: 'перемешать', noIce: 'перемешать' },
        { type: 'ice', label: 'Лёд', ice: 'до каёмки', noIce: null },
        { type: 'shot', label: 'Шот анчан', ice: '40 мл', noIce: '40 мл' }
      ]
    },
    {
      id: 'rfshr-miso-anch',
      code: 'Х рфшр мисо анч шкБ',
      name: 'Рефрешер анчан с мисо-карамелью и шоко-боллами',
      group: 'summer',
      liquidColor: '#E5C49F',
      shotColor: '#3B82F6',
      steps: [
        { type: 'balls', label: 'Шоко-боллы', ice: '2 каппинг-ложки', noIce: '2 каппинг-ложки' },
        { type: 'syrup', label: 'Мисо-карамель', ice: '4 пампа по стенкам', noIce: '4 пампа по стенкам' },
        { type: 'milk', label: 'Молоко', ice: '2 линия', noIce: '3 линия' },
        { type: 'stir', label: 'Помешивание', ice: '3 лёгких не касаясь стенок', noIce: '3 лёгких не касаясь стенок' },
        { type: 'ice', label: 'Лёд', ice: 'до каёмки', noIce: null },
        { type: 'shot', label: 'Шот анчан', ice: '40 мл', noIce: '40 мл' }
      ]
    },
    {
      id: 'lmnd-peach',
      code: 'Лмнд персик',
      name: 'Лимонад персик-лайм',
      group: 'summer',
      liquidColor: '#FDBA74',
      shotColor: '#FB923C',
      steps: [
        { type: 'syrup', label: 'Пюре персик', ice: '3 пампа', noIce: '3 пампа' },
        { type: 'syrup', label: 'Сироп лайм', ice: '2 пампа', noIce: '2 пампа' },
        { type: 'milk', label: 'Вода газ', ice: '2 линия', noIce: '3 линия' },
        { type: 'stir', label: 'Перемешать', ice: 'перемешать', noIce: 'перемешать' },
        { type: 'ice', label: 'Лёд', ice: 'до каёмки', noIce: null },
        { type: 'topping', label: 'Посыпка цветочная', ice: 'ложка 1 мл', noIce: 'ложка 1 мл' },
        { type: 'topping', label: 'Цитрусовый чипс', ice: '1 шт', noIce: '1 шт' }
      ]
    }
  ]
};
