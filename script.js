(() => {
  "use strict";
  // Russian text is also the no-script fallback. Each entry contains English and Ukrainian.
  // prettier-ignore
  const translations = {
    "Перейти к содержимому": ["Skip to content", "Перейти до вмісту"],
    "Инструменты для Windows": ["Windows tools", "Інструменти для Windows"],
    "Главная": ["Home", "Головна"],
    "Загрузки": ["Downloads", "Завантаження"],
    "Программа": ["Software", "Програма"],
    "Тестирование": ["Testing", "Тестування"],
    "Документация": ["Documentation", "Документація"],
    "Расширения": ["Extensions", "Розширення"],
    "Об авторе": ["About", "Про автора"],
    "Создатель проекта": ["Project creator", "Автор проєкту"],
    "Развиваю DenofyOptimizer и делюсь инструментами и материалами по настройке Windows и игрового ПК. На этой странице находятся мои публичные профили.": ["I develop DenofyOptimizer and share tools and resources for Windows configuration and gaming PC performance. This page contains my public profiles.", "Розвиваю DenofyOptimizer і ділюся інструментами та матеріалами з налаштування Windows та ігрового ПК. На цій сторінці розміщені мої публічні профілі."],
    "♡ Поддержать проект": ["♡ Support the project", "♡ Підтримати проєкт"],
    "Профили, контакты и возможность поддержать проект.": ["Profiles, contacts and an option to support the project.", "Профілі, контакти та можливість підтримати проєкт."],
    "Профили и контакты": ["Profiles and contacts", "Профілі та контакти"],
    "Профиль ↗": ["Profile ↗", "Профіль ↗"],
    "DenofyOptimizer · Материалы и инструменты для Windows": ["DenofyOptimizer · Windows tools and resources", "DenofyOptimizer · Матеріали та інструменти для Windows"],
    "Наверх ↑": ["Back to top ↑", "Нагору ↑"],
    "Справочные материалы": ["Reference materials", "Довідкові матеріали"],
    "Здесь собраны общие сведения и рекомендации. Подробный перечень твиков будет добавлен после проверки содержимого сборки и описания каждого изменения.": ["This page contains general information and recommendations. A detailed list of tweaks will be added after the package contents and each change have been reviewed.", "Тут зібрано загальні відомості та рекомендації. Докладний перелік твіків буде додано після перевірки вмісту збірки й опису кожної зміни."],
    "Состав сборки": ["Package contents", "Склад збірки"],
    "Перечень скриптов, параметров и системных компонентов с объяснением назначения каждого изменения.": ["A list of scripts, parameters and system components, with an explanation of each change.", "Перелік скриптів, параметрів і системних компонентів із поясненням призначення кожної зміни."],
    "Перед запуском": ["Before running", "Перед запуском"],
    "Проверка содержимого архива, чтение инструкций и подготовка системы к изменениям.": ["Review the archive contents, read the instructions and prepare the system for changes.", "Перевірка вмісту архіву, читання інструкцій і підготовка системи до змін."],
    "Вопросы и ответы": ["Frequently asked questions", "Запитання та відповіді"],
    "Ответы о совместимости, установке и проверке применённых настроек.": ["Answers about compatibility, installation and verifying applied settings.", "Відповіді про сумісність, встановлення та перевірку застосованих налаштувань."],
    "Важно: автоматический откат в сборке 2.3 не предусмотрен.": ["Important: build 2.3 does not include automatic rollback.", "Важливо: автоматичне скасування змін у збірці 2.3 не передбачено."],
    "Пакет не предоставляет встроенного механизма возврата всех применённых изменений. Перед запуском системных твиков рекомендуется вручную создать точку восстановления Windows (если функция доступна) и сохранить важные данные. Не применяй настройки, назначение которых тебе неизвестно. Возможности управления и отмены изменений для будущей программы пока не подтверждены.": ["The package does not provide a built-in mechanism to revert all applied changes. Before running system tweaks, manually create a Windows restore point (if available) and back up important data. Do not apply settings whose purpose you do not understand. Change management and rollback features for the future application have not been confirmed.", "Пакет не має вбудованого механізму повернення всіх застосованих змін. Перед запуском системних твіків рекомендується вручну створити точку відновлення Windows (якщо функція доступна) та зберегти важливі дані. Не застосовуй налаштування, призначення яких тобі невідоме. Можливості керування та скасування змін у майбутній програмі поки не підтверджені."],
    "Какую версию Windows поддерживает сборка?": ["Which Windows version does the package support?", "Яку версію Windows підтримує збірка?"],
    "На странице загрузки указана Windows 11. Совместимость с конкретными редакциями и сборками Windows следует уточнить в инструкции к архиву.": ["The download page lists Windows 11. Check the archive instructions for compatibility with specific Windows editions and builds.", "На сторінці завантаження вказано Windows 11. Сумісність із конкретними редакціями та збірками Windows слід уточнити в інструкції до архіву."],
    "Нет. В сборке 2.3 автоматический откат не предусмотрен. Подготовь точку восстановления вручную до применения системных изменений.": ["No. Build 2.3 does not include automatic rollback. Create a restore point manually before applying system changes.", "Ні. У збірці 2.3 автоматичне скасування змін не передбачено. Створи точку відновлення вручну до застосування системних змін."],
    "Гарантирует ли оптимизация увеличение FPS?": ["Does optimization guarantee an FPS increase?", "Чи гарантує оптимізація збільшення FPS?"],
    "Нет универсальной гарантии. Эффект зависит от конфигурации и исходного состояния системы. Сравнивать результат следует в одинаковых условиях.": ["There is no universal guarantee. Results depend on the configuration and initial system state. Compare results under identical conditions.", "Універсальної гарантії немає. Результат залежить від конфігурації та початкового стану системи. Порівнювати результат слід за однакових умов."],
    "Где будет опубликована информация о будущей программе?": ["Where will information about the upcoming application be published?", "Де буде опубліковано інформацію про майбутню програму?"],
    "Информация о реализованных возможностях будет добавляться на страницу «Программа» по мере готовности.": ["Information about implemented features will be added to the Software page as they become available.", "Інформація про реалізовані можливості додаватиметься на сторінку «Програма» в міру готовності."],
    "Файлы проекта": ["Project files", "Файли проєкту"],
    "Актуальные сборки и дополнительные инструменты. Перед запуском системных скриптов изучи их назначение и заранее позаботься о резервной копии важных данных.": ["Current builds and additional tools. Review the purpose of system scripts and back up important data before running them.", "Актуальні збірки та додаткові інструменти. Перед запуском системних скриптів з'ясуй їхнє призначення та заздалегідь подбай про резервну копію важливих даних."],
    "Последняя версия": ["Latest version", "Остання версія"],
    "Сборка с набором твиков и скриптов для Windows 11.": ["A package of tweaks and scripts for Windows 11.", "Збірка з набором твіків і скриптів для Windows 11."],
    "Скачать ↗": ["Download ↗", "Завантажити ↗"],
    "Утилита": ["Utility", "Утиліта"],
    "Проверка ПК": ["PC Check", "Перевірка ПК"],
    "Инструмент диагностики и тестирования системы.": ["A system diagnostics and testing utility.", "Інструмент діагностики та тестування системи."],
    "Дополнительный материал": ["Additional resource", "Додатковий матеріал"],
    "Сборка для Minecraft PvP, Fabric 1.21.11.": ["A Minecraft PvP build for Fabric 1.21.11.", "Збірка для Minecraft PvP, Fabric 1.21.11."],
    "Ссылки ведут на внешние облачные хранилища. Перед запуском содержимого архива проверь файлы и ознакомься с инструкциями.": ["Links lead to external cloud storage. Check the files and read the instructions before running archive contents.", "Посилання ведуть до зовнішніх хмарних сховищ. Перед запуском вмісту архіву перевір файли та ознайомся з інструкціями."],
    "Дополнительные инструменты": ["Additional tools", "Додаткові інструменти"],
    "Расширения браузера": ["Browser extensions", "Розширення браузера"],
    "Ссылки на расширения, которые ранее были представлены на сайте. Это сторонние продукты, они не входят в состав сборки DenofyOptimizer и устанавливаются отдельно.": ["Links to extensions previously listed on the website. These are third-party products, are not part of the DenofyOptimizer package and are installed separately.", "Посилання на розширення, які раніше були представлені на сайті. Це сторонні продукти, вони не входять до складу збірки DenofyOptimizer та встановлюються окремо."],
    "Дополнительные инструменты для работы с FACEIT.": ["Additional tools for FACEIT.", "Додаткові інструменти для роботи з FACEIT."],
    "Открыть в Chrome Web Store ↗": ["Open in Chrome Web Store ↗", "Відкрити в Chrome Web Store ↗"],
    "Статистика матчей и игроков на FACEIT.": ["FACEIT match and player statistics.", "Статистика матчів і гравців на FACEIT."],
    "ЮБуст: VPN для YouTube": ["YuBoost - VPN for YouTube", "ЮБуст: VPN для YouTube"],
    "Расширение для доступа к YouTube.": ["An extension for accessing YouTube.", "Розширення для доступу до YouTube."],
    "Twitch 1080 и 1440": ["Twitch 1080 and 1440", "Twitch 1080 та 1440"],
    "Расширение для изменения доступных вариантов качества видео на Twitch.": ["An extension for changing available video quality options on Twitch.", "Розширення для зміни доступних варіантів якості відео на Twitch."],
    "Расширение VPN для браузера.": ["A VPN browser extension.", "VPN-розширення для браузера."],
    "Перед установкой сторонних расширений проверяй издателя, запрашиваемые разрешения и политику конфиденциальности. DenofyOptimizer не управляет их разработкой и обновлениями.": ["Before installing third-party extensions, check the publisher, requested permissions and privacy policy. DenofyOptimizer does not control their development or updates.", "Перед встановленням сторонніх розширень перевіряй видавця, запитувані дозволи та політику конфіденційності. DenofyOptimizer не керує їх розробкою та оновленнями."],
    "Настройка системы.": ["System tuning.", "Налаштування системи."],
    "Без лишнего шума.": ["Without the noise.", "Без зайвого шуму."],
    "DenofyOptimizer: набор инструментов и материалов для настройки Windows и производительности ПК. Здесь доступны текущие сборки, документация и информация о разрабатываемой программе.": ["DenofyOptimizer is a collection of tools and resources for Windows configuration and PC performance. Find current builds, documentation and information about the application in development.", "DenofyOptimizer - набір інструментів і матеріалів для налаштування Windows та продуктивності ПК. Тут доступні поточні збірки, документація й інформація про програму, що розробляється."],
    "Перейти к загрузкам": ["Browse downloads", "Перейти до завантажень"],
    "Будущая программа": ["Upcoming software", "Майбутня програма"],
    "Технические материалы": ["Technical resources", "Технічні матеріали"],
    "Текущая сборка": ["Current build", "Поточна збірка"],
    "Доступна": ["Available", "Доступна"],
    "Платформа": ["Platform", "Платформа"],
    "Формат": ["Format", "Формат"],
    "Архив сборки": ["Optimization package", "Архів збірки"],
    "Скачать версию 2.3 ↗": ["Download version 2.3 ↗", "Завантажити версію 2.3 ↗"],
    "Загрузка через Google Drive": ["Download hosted on Google Drive", "Завантаження через Google Drive"],
    "Материалы проекта": ["Project resources", "Матеріали проєкту"],
    "Осознанная настройка": ["Careful configuration", "Обдумане налаштування"],
    "Проверка результатов": ["Results testing", "Перевірка результатів"],
    "Разработка": ["Development", "Розробка"],
    "Собственная программа.": ["A standalone application.", "Власна програма."],
    "В разработке.": ["In development.", "У розробці."],
    "Планируется отдельное приложение DenofyOptimizer для Windows. Оно будет развиваться отдельно от текущего архива твиков. Дата выхода и окончательный список возможностей пока не объявлены.": ["A standalone DenofyOptimizer application for Windows is planned. It will be developed separately from the current tweaks package. No release date or final feature list has been announced.", "Планується окрема програма DenofyOptimizer для Windows. Вона розвиватиметься окремо від поточного архіву твіків. Дату виходу та остаточний перелік можливостей поки не оголошено."],
    "Статус: разработка": ["Status: in development", "Статус: розробка"],
    "Не просто набор скриптов": ["More than a collection of scripts", "Не просто набір скриптів"],
    "Цель: создать удобный интерфейс для диагностики системы и управления настройками Windows. Конкретный набор функций будет опубликован после того, как решения будут реализованы и проверены.": ["The goal is to create a convenient interface for system diagnostics and Windows settings. The feature list will be published after the features have been implemented and tested.", "Мета - створити зручний інтерфейс для діагностики системи та керування налаштуваннями Windows. Перелік функцій буде опубліковано після реалізації та перевірки рішень."],
    "Отдельное приложение для Windows.": ["A standalone Windows application.", "Окрема програма для Windows."],
    "Понятная организация инструментов и настроек.": ["A clear organization of tools and settings.", "Зрозуміла організація інструментів і налаштувань."],
    "Описание действий и системных изменений.": ["Descriptions of actions and system changes.", "Опис дій і системних змін."],
    "Публикация подтверждённых возможностей по мере готовности.": ["Confirmed features will be documented as they are completed.", "Підтверджені можливості публікуватимуться в міру готовності."],
    "Предварительная схема интерфейса": ["Preliminary interface concept", "Попередня схема інтерфейсу"],
    "Проверка результата": ["Results review", "Перевірка результату"],
    "Производительность зависит от конфигурации ПК, версии Windows, драйверов и условий теста. Для объективного сравнения нужны одинаковые условия и повторяемая методика.": ["Performance depends on the PC configuration, Windows version, drivers and test conditions. An objective comparison requires identical conditions and a repeatable methodology.", "Продуктивність залежить від конфігурації ПК, версії Windows, драйверів та умов тесту. Для об'єктивного порівняння потрібні однакові умови й повторювана методика."],
    "До оптимизации": ["Before optimization", "До оптимізації"],
    "После оптимизации": ["After optimization", "Після оптимізації"],
    "К этим изображениям не приложены подробные условия и методика измерений. Поэтому они не являются самостоятельным доказательством прироста производительности.": ["Detailed test conditions and measurement methodology were not provided for these images. They are not independent proof of a performance increase.", "До цих зображень не додано докладних умов і методики вимірювань. Тому вони не є самостійним доказом приросту продуктивності."],
    "Методика": ["Methodology", "Методика"],
    "Что имеет смысл измерять": ["What is worth measuring", "Що має сенс вимірювати"],
    "Одного среднего FPS недостаточно, чтобы оценить плавность игры и стабильность системы.": ["Average FPS alone is not enough to evaluate game smoothness and system stability.", "Одного середнього FPS недостатньо, щоб оцінити плавність гри та стабільність системи."],
    "FPS и 1% Low": ["FPS and 1% Low", "FPS та 1% Low"],
    "Средняя частота кадров и редкие просадки производительности.": ["Average frame rate and occasional performance drops.", "Середня частота кадрів і рідкісні просідання продуктивності."],
    "Время формирования кадра и равномерность его вывода.": ["Frame generation time and frame pacing.", "Час формування кадру та рівномірність його виведення."],
    "Условия теста": ["Test conditions", "Умови тесту"],
    "Одинаковые железо, драйверы, настройки и сценарии тестирования.": ["Identical hardware, drivers, settings and test scenarios.", "Однакове обладнання, драйвери, налаштування та сценарії тестування."],
    "Предусмотрен ли автоматический откат в сборке?": ["Does the package include automatic rollback?", "Чи передбачено автоматичне скасування змін у пакеті?"],
    "Изображение показывает концепцию оформления, а не скриншот готовой программы. Возможность отмены изменений в приложении пока не заявлена.": ["The image is a design concept, not a screenshot of a finished application. A rollback feature has not been announced.", "Зображення - концепція оформлення, а не скриншот готової програми. Можливість скасування змін у програмі поки не заявлена."],
    "Язык": ["Language", "Мова"],
    "Основная навигация": ["Main navigation", "Основна навігація"],
    "Открыть меню": ["Open menu", "Відкрити меню"],
    "Закрыть меню": ["Close menu", "Закрити меню"],
    "· 1,92 ГБ": ["· 1.92 GB", "· 1,92 ГБ"],
    "1,92 ГБ": ["1.92 GB", "1,92 ГБ"],
    "1,85 ГБ": ["1.85 GB", "1,85 ГБ"],
    "218 МБ": ["218 MB", "218 МБ"],
    "Архив": ["Archive", "Архів"],
    "До оптимизации ↗": ["Before optimization ↗", "До оптимізації ↗"],
    "После оптимизации ↗": ["After optimization ↗", "Після оптимізації ↗"],
    "Ползунок сравнения изображений": ["Compare images", "Повзунок порівняння зображень"],
    "Перетащи разделитель или используй клавиши ← и →.": ["Drag the divider or use the ← and → keys.", "Перетягни роздільник або скористайся клавішами ← і →."],
    "1:1 — Исходный размер": ["1:1 — Original size", "1:1 — Початковий розмір"],
    "Просмотр изображения": ["Image viewer", "Перегляд зображення"],
    "Закрыть просмотр": ["Close viewer", "Закрити перегляд"],
    "DenofyOptimizer · Макет": ["DenofyOptimizer · Concept", "DenofyOptimizer · Макет"],
    "Обзор системы": ["System overview", "Огляд системи"],
    "Обзор": ["Overview", "Огляд"],
    "Система": ["System", "Система"],
    "Настройки": ["Settings", "Налаштування"],
    "Профили": ["Profiles", "Профілі"],
    "Отчёты": ["Reports", "Звіти"],
    "ОС": ["OS", "ОС"],
    "Оборудование": ["Hardware", "Обладнання"],
    "Активность": ["Activity", "Активність"],
    "Профили и контакты автора DenofyOptimizer.": ["Profiles and contact details for the creator of DenofyOptimizer.", "Профілі та контакти автора DenofyOptimizer."],
    "Инструкции и важные сведения о применении сборки DenofyOptimizer и системных твиков.": ["Instructions and important information about using the DenofyOptimizer package and system tweaks.", "Інструкції та важлива інформація щодо застосування збірки DenofyOptimizer і системних твіків."],
    "Сборки DenofyOptimizer, утилита проверки ПК и дополнительные файлы проекта.": ["DenofyOptimizer builds, the PC Check utility and additional project files.", "Збірки DenofyOptimizer, утиліта перевірки ПК та додаткові файли проєкту."],
    "Каталог ссылок на расширения браузера, ранее размещённые на сайте DenofyOptimizer.": ["Links to browser extensions previously featured on DenofyOptimizer.", "Посилання на розширення браузера, раніше представлені на сайті DenofyOptimizer."],
    "DenofyOptimizer - инструменты, сборки и материалы для настройки Windows и производительности ПК.": ["DenofyOptimizer tools, builds and resources for Windows tuning and PC performance.", "DenofyOptimizer — інструменти, збірки та матеріали для налаштування Windows і продуктивності ПК."],
    "Информация о разрабатываемом приложении DenofyOptimizer для Windows.": ["Information about the DenofyOptimizer application in development for Windows.", "Відомості про застосунок DenofyOptimizer для Windows, що розробляється."],
    "Материалы сравнения до и после настройки и принципы тестирования производительности ПК.": ["Before and after comparisons and guidelines for testing PC performance.", "Порівняння до і після налаштування та принципи тестування продуктивності ПК."],
  };
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("site-nav");
  const languages = document.querySelectorAll("[data-lang]");
  const desktop = matchMedia("(min-width: 1101px)");
  const key = "denofy-language";
  const valid = (lang) => ["ru", "en", "uk"].includes(lang);
  function textFor(text) {
    const lang = document.documentElement.lang;
    return lang === "ru" ? text : (translations[text]?.[lang === "en" ? 0 : 1] ?? text);
  }

  // Keep the originals of translated nodes only, including the spaces around inline icons.
  const updates = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const raw = node.nodeValue;
    const source = raw.trim();
    if (Object.hasOwn(translations, source)) {
      updates.push(() => {
        node.nodeValue = raw.replace(source, () => textFor(source));
      });
    }
  }
  for (const attr of ["alt", "aria-label", "data-viewer-alt", "content"]) {
    for (const element of document.querySelectorAll("[" + attr + "]")) {
      const source = element.getAttribute(attr);
      if (Object.hasOwn(translations, source)) {
        updates.push(() => element.setAttribute(attr, textFor(source)));
      }
    }
  }

  function setMenu(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", textFor(open ? "Закрыть меню" : "Открыть меню"));
  }

  function translate(lang) {
    if (!valid(lang)) return;
    document.documentElement.lang = lang;
    for (const update of updates) update();
    for (const button of languages) {
      button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
    }
    setMenu(false);
    document.title = nav.querySelector("[aria-current]").textContent + " | DenofyOptimizer";
    document.querySelector('[property="og:title"]').content = document.title;
    document.querySelector('[property="og:locale"]').content = { ru: "ru_RU", en: "en_US", uk: "uk_UA" }[
      lang
    ];
    document.dispatchEvent(new Event("denofy:language"));
  }

  function restoreLanguage() {
    try {
      const stored = localStorage.getItem(key);
      if (valid(stored) && stored !== document.documentElement.lang) translate(stored);
    } catch {
      /* The language buttons still work without storage. */
    }
  }
  for (const button of languages) {
    button.addEventListener("click", () => {
      const lang = button.dataset.lang;
      translate(lang);
      try {
        localStorage.setItem(key, lang);
      } catch {
        /* Storage is optional. */
      }
    });
  }
  restoreLanguage();
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) {
      setMenu(false);
      restoreLanguage();
    }
  });

  toggle.addEventListener("click", () => {
    const open = !nav.classList.contains("open");
    setMenu(open);
    if (open) nav.querySelector("a").focus({ preventScroll: true });
  });
  desktop.addEventListener("change", () => setMenu(false));
  nav.addEventListener("click", () => setMenu(false));
  function dismissOutside(event) {
    if (nav.classList.contains("open") && !nav.contains(event.target) && !toggle.contains(event.target))
      setMenu(false);
  }
  document.addEventListener("click", dismissOutside);
  document.addEventListener("focusin", dismissOutside);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      toggle.focus();
    }
  });
})();
