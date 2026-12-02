(function () {
  const storageKey = 'vortex-gym-language';
  const locales = { en: 'en-US', ka: 'ka-GE', ru: 'ru-RU' };
  const labels = { en: 'EN', ka: 'ქარ', ru: 'РУС' };
  const messages = {
    ka: {
      'Home': 'მთავარი',
      'About': 'ჩვენ შესახებ',
      'Location': 'მდებარეობა',
      'Membership': 'აბონემენტი',
      'Your Journal': 'ჩემი ჟურნალი',
      'YOUR JOURNAL': 'ჩემი ჟურნალი',
      'Shop': 'მაღაზია',
      'Cart': 'კალათა',
      'CART': 'კალათა',
      'Login': 'შესვლა',
      'Change language': 'ენის შეცვლა',
      'Toggle navigation menu': 'ნავიგაციის მენიუს გახსნა',
      'No Pain, No Gain.': 'ტკივილის გარეშე პროგრესი არ არის.',
      'Train Hard. Stay Strong.': 'ივარჯიშე ძლიერად. იყავი ძლიერი.',
      'Your Only Limit Is You.': 'შენი ერთადერთი ზღვარი თავად ხარ.',
      'Discipline Over Motivation.': 'დისციპლინა მოტივაციაზე მნიშვნელოვანია.',
      'START NOW': 'დაიწყე ახლავე',
      'SHOP NOW': 'შეიძინე ახლავე',
      'VORTEX PRIVATE GYM': 'VORTEX-ის კერძო დარბაზი',
      'VORTEX  PRIVATE GYM': 'VORTEX-ის კერძო დარბაზი',
      'Our Training Mindset': 'ჩვენი სავარჯიშო პრინციპები',
      'Built For Your Next Level': 'შენი შემდეგი წარმატებისთვის',
      'A focused gym where serious training meets a supportive community.': 'მოწესრიგებული დარბაზი, სადაც სერიოზული ვარჯიში და მხარდამჭერი საზოგადოება ერთიანდება.',
      'Train with modern equipment, clear guidance and a plan that matches your goals. From your first workout to your next personal record, our coaches and members push you forward.': 'ვარჯიშე თანამედროვე ინვენტარით, პროფესიონალური დახმარებით და შენს მიზნებზე მორგებული პროგრამით. პირველი ტრენინგიდან ახალ პირად რეკორდამდე ჩვენთან ერთად წინ იწევი.',
      'Read More': 'გაიგე მეტი',
      'COMING SOON': 'მალე ვგეგმავთ',
      'Pilates Studio': 'პილატესის სტუდია',
      'Strength, control and balance - coming to VORTEX.': 'ძალა, კონტროლი და ბალანსი - მალე VORTEX-ში.',
      'Our new Pilates studio will offer guided reformer and mat classes for every level. Move with confidence, improve posture and build a stronger, more balanced body with an experienced instructor.': 'ჩვენი ახალი პილატესის სტუდია ყველა დონისთვის სთავაზობს რეფორმერისა და ხალიჩის კლასებს პროფესიონალური ხელმძღვანელობით. ივარჯიშე თავდაჯერებულად, გააუმჯობესე პოზა და გამოცდილ ინსტრუქტორთან ერთად გააძლიერე სხეული და იპოვე ბალანსი.',
      'Explore Membership': 'მოიძებნე აბონემენტი',
      'A focused gym where serious training meets a supportive community.': 'მოწესრიგებული დარბაზი, სადაც სერიოზული ვარჯიში და მხარდამჭერი საზოგადოება ერთიანდება.',
      'Train with modern equipment, clear guidance and a plan that matches your goals. From your first workout to your next personal record, our coaches and members push you forward.': 'ვარჯიშე თანამედროვე ინვენტარით, პროფესიონალური დახმარებით და შენს მიზნებზე მორგებული პროგრამით. პირველი ტრენინგიდან ახალ პირად რეკორდამდე ჩვენთან ერთად წინ იწევი.',
      'TRAINING ACCESS': 'ხელმისაწვდომი ტრენინგი',
      'YEARS OF EXPERIENCE': 'წლის გამოცდილება',
      'STRONG COMMUNITY': 'ძლიერი საზოგადოება',
      'READ MORE': 'გაიგე მეტი',
      'TRAINING MINDSET': 'სავარჯიშო აზროვნება',
      'COMMITMENT': 'ერთგულება',
      'ONE COMMUNITY': 'ერთი საზოგადოება',
      '1 TEAM': '1 გუნდი',
      '1 GOAL': '1 მიზანი',
      'BECOME STRONGER': 'გაძლიერდი',
      '10 YEARS': '10 წელი',
      'OF TRAINING. 10 SUCCESSFUL CHAMPIONS.': 'ვარჯიშის 10 წელი. 10 წარმატებული ჩემპიონი.',
      'Need help getting started?': 'დაწყებაში დახმარება გჭირდება?',
      'VORTEX Gym Support': 'VORTEX Gym-ის მხარდაჭერა',
      'Register now and our support team will help you choose the right training plan.': 'დარეგისტრირდი და ჩვენი გუნდი შესაფერისი სავარჯიშო გეგმის არჩევაში დაგეხმარება.',
      'Call us:': 'დაგვირეკე:',
      '(sample number)': '(სატესტო ნომერი)',
      'Register for Support': 'დარეგისტრირდი დახმარებისთვის',
      'Registration': 'რეგისტრაცია',
      'Full name': 'სახელი და გვარი',
      'Email': 'ელფოსტა',
      'Phone': 'ტელეფონი',
      'Password': 'პაროლი',
      'I have read and agree to the Terms and Conditions for creating and using my VORTEX Gym account.': 'გავეცანი და ვეთანხმები VORTEX Gym-ის ანგარიშის შექმნისა და გამოყენების პირობებს.',
      'Register': 'რეგისტრაცია',
      'Close': 'დახურვა',
      'New here?': 'ახალი ხარ?',
      'Create an account': 'ანგარიშის შექმნა',
      'Your Cart': 'შენი კალათა',
      'Total': 'ჯამი',
      'Checkout': 'შეკვეთის გაფორმება',
      'Account': 'ანგარიში',
      'Billing': 'გადახდის მონაცემები',
      'Name on card': 'ბარათზე მითითებული სახელი',
      'e.g. 45': 'მაგ.: 45',
      'e.g. 320': 'მაგ.: 320',
      'e.g. 550': 'მაგ.: 550',
      'Card number': 'ბარათის ნომერი',
      'Expiry': 'ვადა',
      'CVC': 'CVC კოდი',
      'Billing address': 'გადახდის მისამართი',
      'City': 'ქალაქი',
      'ZIP': 'საფოსტო ინდექსი',
      'Order total': 'შეკვეთის ჯამი',
      'Place Order': 'შეკვეთის განთავსება',
      'Shop Supplements': 'სპორტული დანამატების მაღაზია',
      'Fuel your training with our selected products.': 'შეავსე ენერგია ვარჯიშისთვის შერჩეული პროდუქტებით.',
      'Quantity': 'რაოდენობა',
      'Add to Cart': 'კალათაში დამატება',
      'each': 'ერთეული',
      'Your cart is empty.': 'კალათა ცარიელია.',
      'Remove': 'წაშლა',
      'Demo checkout only. No payment has been processed.': 'ეს მხოლოდ შეკვეთის დემოა. გადახდა არ განხორციელებულა.',
      'ADDED TO CART': 'კალათაში დაემატა',
      'Choose the membership that matches your rhythm. Every plan includes a trial workout.': 'აირჩიე შენს რიტმზე მორგებული აბონემენტი. ყველა გეგმაში შედის საცდელი ვარჯიში.',
      'Plans': 'აბონემენტის გეგმები',
      'Starter': 'საწყისი',
      'Unlimited': 'შეუზღუდავი',
      'Pro Annual': 'წლიური პრო',
      '/ month': '/ თვეში',
      '/ year': '/ წელიწადში',
      '8 visits per month': 'თვეში 8 ვიზიტი',
      'Group classes': 'ჯგუფური ვარჯიშები',
      'Showers and locker': 'საშხაპე და გასახდელი',
      'Unlimited visits': 'შეუზღუდავი ვიზიტები',
      'All group classes': 'ყველა ჯგუფური ვარჯიში',
      'Weekly shake': 'ყოველკვირეული პროტეინის კოქტეილი',
      'Personal plan': 'პერსონალური გეგმა',
      '4 personal training sessions': '4 პერსონალური ვარჯიში',
      'Nutrition plan': 'კვების გეგმა',
      'Guest pass': 'სტუმრის საშვი',
      'Choose': 'არჩევა',
      'Personal Training Guide': 'პერსონალური ვარჯიშის გზამკვლევი',
      'Find Your Starting Training Range': 'იპოვე ვარჯიშის საწყისი დატვირთვა',
      'Enter your details for a general fitness and training recommendation.': 'ზოგადი ფიტნეს-რეკომენდაციის მისაღებად შეიყვანე შენი მონაცემები.',
      'Age': 'ასაკი',
      'Height (cm)': 'სიმაღლე (სმ)',
      'Weight (kg)': 'წონა (კგ)',
      'Calculate Recommendation': 'რეკომენდაციის გამოთვლა',
      'Complete the fields above to receive your suggested starting range.': 'რეკომენდებული საწყისი დატვირთვის მისაღებად შეავსე ზემოთ მოცემული ველები.',
      'Estimated Starting Recommendation': 'სავარაუდო საწყისი რეკომენდაცია',
      'BMI:': 'BMI:',
      'within the normal range': 'ნორმის ფარგლებში',
      'below the normal range': 'ნორმაზე დაბალი',
      'above the normal range': 'ნორმაზე მაღალი',
      'in the high range': 'მაღალ დიაპაზონში',
      'Suggested schedule:': 'რეკომენდებული განრიგი:',
      'Training load:': 'სავარჯიშო დატვირთვა:',
      '3-4 moderate sessions per week': 'კვირაში 3-4 ზომიერი ვარჯიში',
      'Light to moderate loads': 'მსუბუქი ან ზომიერი დატვირთვა',
      '3 strength sessions and 1-2 light cardio sessions per week': 'კვირაში 3 ძალოვანი და 1-2 მსუბუქი კარდიო ვარჯიში',
      'Moderate loads with controlled technique': 'ზომიერი დატვირთვა და კონტროლირებული ტექნიკა',
      '3 strength sessions and 2-3 cardio or HIIT sessions per week': 'კვირაში 3 ძალოვანი და 2-3 კარდიო ან HIIT ვარჯიში',
      'Moderate loads, 2-3 sets of 8-12 repetitions': 'ზომიერი დატვირთვა, 2-3 სეტი 8-12 გამეორებით',
      '2-3 low-impact sessions and 2 strength sessions per week': 'კვირაში 2-3 დაბალი დატვირთვისა და 2 ძალოვანი ვარჯიში',
      'Start with light resistance and gradually increase': 'დაიწყე მსუბუქი წინააღმდეგობით და თანდათან გაზარდე',
      'Moderate loads, 3 sets of 8-12 repetitions': 'ზომიერი დატვირთვა, 3 სეტი 8-12 გამეორებით',
      '2-3 strength sessions, low-impact cardio and 1 mobility session per week': 'კვირაში 2-3 ძალოვანი, დაბალი დატვირთვის კარდიო და 1 მობილობის ვარჯიში',
      'This is general guidance, not medical advice. Consult a coach or healthcare professional before starting an intensive program.': 'ეს ზოგადი რეკომენდაციაა და არა სამედიცინო რჩევა. ინტენსიური პროგრამის დაწყებამდე გაიარე კონსულტაცია მწვრთნელთან ან ექიმთან.',
      'Welcome back to VORTEX Gym.': 'კეთილი იყოს შენი დაბრუნება VORTEX Gym-ში.',
      'Join the VORTEX Gym community.': 'შემოუერთდი VORTEX Gym-ის საზოგადოებას.',
      'Already have an account?': 'უკვე გაქვს ანგარიში?',
      'Train with intention': 'ივარჯიშე მიზანმიმართულად',
      'Plan your sessions, track your time and keep your workout progress in one place.': 'დაგეგმე ვარჯიშები, აკონტროლე დრო და შეინახე პროგრესი ერთ სივრცეში.',
      'Previous month': 'წინა თვე',
      'Next month': 'შემდეგი თვე',
      'Workout calendar': 'ვარჯიშების კალენდარი',
      'Selected day:': 'არჩეული დღე:',
      'Log a workout': 'ვარჯიშის ჩანაწერი',
      'Start time': 'დაწყების დრო',
      'Enter a 24-hour time, for example 18:30.': 'შეიყვანე 24-საათიანი დრო, მაგალითად 18:30.',
      '24-hour format, e.g. 18:30.': '24-საათიანი ფორმატი, მაგ.: 18:30.',
      'Duration (minutes)': 'ხანგრძლივობა (წუთი)',
      'Workout type': 'ვარჯიშის ტიპი',
      'Choose a workout': 'აირჩიე ვარჯიში',
      'CARDIO': 'კარდიო',
      'CHEST': 'მკერდი',
      'BACK': 'ზურგი',
      'LEG': 'ფეხები',
      'BICEPS': 'ბიცეფსი',
      'TRICEPS': 'ტრიცეფსი',
      'SHOULDERS': 'მხრები',
      'ABS': 'მუცლის პრესი',
      'CALVES': 'წვივები',
      'GLUTES': 'დუნდულები',
      'FOREARMS': 'წინამხრები',
      'Calories burned (kcal)': 'დახარჯული კალორიები (კკალ)',
      'Calories consumed (kcal, optional)': 'მიღებული კალორიები (კკალ, არასავალდებულო)',
      'Workout notes': 'ვარჯიშის შენიშვნები',
      'Exercises, sets, how you felt...': 'ვარჯიშები, სეტები, შენი შეგრძნებები...',
      'Save workout': 'ვარჯიშის შენახვა',
      'Selected day totals': 'არჩეული დღის ჯამი',
      'WORKOUTS': 'ვარჯიში',
      'MINUTES': 'წუთი',
      'KCAL BURNED': 'დახარჯული კკალ',
      'Day entries': 'დღის ჩანაწერები',
      'Select a workout card to see the full details and date.': 'სრული დეტალებისა და თარიღის სანახავად აირჩიე ვარჯიშის ბარათი.',
      'No workouts logged for this day yet.': 'ამ დღისთვის ვარჯიში ჯერ არ არის ჩაწერილი.',
      'Date': 'თარიღი',
      'Time': 'დრო',
      'Workout': 'ვარჯიში',
      'Duration': 'ხანგრძლივობა',
      'Calories burned': 'დახარჯული კალორიები',
      'Calories consumed': 'მიღებული კალორიები',
      'Delete': 'წაშლა',
      'Could not save your journal. Check your browser storage and try again.': 'ჟურნალის შენახვა ვერ მოხერხდა. შეამოწმე ბრაუზერის საცავი და სცადე ხელახლა.',
      'Journal storage is unavailable, so this workout cannot be saved.': 'ჟურნალის საცავი მიუწვდომელია, ამიტომ ვარჯიშის შენახვა შეუძლებელია.',
      'Workout saved to your journal.': 'ვარჯიში შენს ჟურნალში შეინახა.',
      'Workout removed.': 'ვარჯიში წაიშალა.',
      'Could not load saved journal data. Your existing data has been left unchanged.': 'შენახული ჟურნალის მონაცემები ვერ ჩაიტვირთა. არსებული მონაცემები უცვლელად დარჩა.',
      'Home | VORTEX Gym': 'მთავარი | VORTEX Gym',
      'Premium Gym & Pilates Studio in Tbilisi | VORTEX Gym': 'პრემიუმ კლასის სპორტდარბაზი და პილატესი თბილისში | VORTEX Gym',
      'Shop | VORTEX Gym': 'მაღაზია | VORTEX Gym',
      'Membership | VORTEX Gym': 'აბონემენტი | VORTEX Gym',
      'Gym Membership Plans in Tbilisi | VORTEX Gym': 'სპორტდარბაზის აბონემენტები თბილისში | VORTEX Gym',
      'Login | VORTEX Gym': 'შესვლა | VORTEX Gym',
      'Register | VORTEX Gym': 'რეგისტრაცია | VORTEX Gym',
      'Your Journal | VORTEX Gym': 'ჩემი ჟურნალი | VORTEX Gym',
      '© 2026 VORTEX Gym - Functional Fitness Studio': '© 2026 VORTEX Gym - ფუნქციური ფიტნეს-სტუდია',
      'Delete {type} workout at {time}': 'წაშალე {time}-ზე ჩაწერილი {type} ვარჯიში',
      '{time} · {duration} min · {calories} kcal burned': '{time} · {duration} წთ · დახარჯულია {calories} კკალ',
      '{value} minutes': '{value} წუთი',
      '{value} kcal': '{value} კკალ',
      '{price} each': '{price} თითოეული'
    },
    ru: {
      'Home': 'Главная',
      'About': 'О нас',
      'Location': 'Адрес',
      'Membership': 'Абонемент',
      'Your Journal': 'Мой журнал',
      'YOUR JOURNAL': 'МОЙ ЖУРНАЛ',
      'Shop': 'Магазин',
      'Cart': 'Корзина',
      'CART': 'КОРЗИНА',
      'Login': 'Войти',
      'Change language': 'Изменить язык',
      'Toggle navigation menu': 'Открыть меню навигации',
      'No Pain, No Gain.': 'Без боли нет результата.',
      'Train Hard. Stay Strong.': 'Тренируйся усердно. Будь сильным.',
      'Your Only Limit Is You.': 'Твой предел — только ты сам.',
      'Discipline Over Motivation.': 'Дисциплина важнее мотивации.',
      'START NOW': 'НАЧАТЬ СЕЙЧАС',
      'SHOP NOW': 'КУПИТЬ СЕЙЧАС',
      'VORTEX PRIVATE GYM': 'Частный зал VORTEX',
      'VORTEX  PRIVATE GYM': 'Частный зал VORTEX',
      'Our Training Mindset': 'Наш подход к тренировкам',
      'Built For Your Next Level': 'Для твоего следующего уровня',
      'A focused gym where serious training meets a supportive community.': 'Современный зал, где серьёзные тренировки сочетаются с поддерживающим сообществом.',
      'Train with modern equipment, clear guidance and a plan that matches your goals. From your first workout to your next personal record, our coaches and members push you forward.': 'Тренируйся на современном оборудовании по плану, который подходит именно тебе. От первой тренировки до нового личного рекорда — вместе с тренерами и командой.',
      'Read More': 'ПОДРОБНЕЕ',
      'COMING SOON': 'СКОРО',
      'Pilates Studio': 'Студия пилатеса',
      'Strength, control and balance - coming to VORTEX.': 'Сила, контроль и баланс - скоро в VORTEX.',
      'Our new Pilates studio will offer guided reformer and mat classes for every level. Move with confidence, improve posture and build a stronger, more balanced body with an experienced instructor.': 'Наша новая студия пилатеса предложит занятия на реформере и коврике для любого уровня. Улучшайте осанку и развивайте силу и баланс тела вместе с опытным инструктором.',
      'Explore Membership': 'Смотреть абонементы',
      'A focused gym where serious training meets a supportive community.': 'Современный зал, где серьёзные тренировки сочетаются с поддерживающим сообществом.',
      'Train with modern equipment, clear guidance and a plan that matches your goals. From your first workout to your next personal record, our coaches and members push you forward.': 'Тренируйся на современном оборудовании по плану, который подходит именно тебе. От первой тренировки до нового личного рекорда — вместе с тренерами и командой.',
      'TRAINING ACCESS': 'Доступ к залу',
      'YEARS OF EXPERIENCE': 'Лет опыта',
      'STRONG COMMUNITY': 'Сильное сообщество',
      'READ MORE': 'ПОДРОБНЕЕ',
      'TRAINING MINDSET': 'НАСТРОЙ НА ТРЕНИРОВКИ',
      'COMMITMENT': 'ПРЕДАННОСТЬ',
      'ONE COMMUNITY': 'ОДНО СООБЩЕСТВО',
      '1 TEAM': '1 КОМАНДА',
      '1 GOAL': '1 ЦЕЛЬ',
      'BECOME STRONGER': 'СТАНОВИСЬ СИЛЬНЕЕ',
      '10 YEARS': '10 ЛЕТ',
      'OF TRAINING. 10 SUCCESSFUL CHAMPIONS.': '10 ЛЕТ ТРЕНИРОВОК. 10 УСПЕШНЫХ ЧЕМПИОНОВ.',
      'Need help getting started?': 'Нужна помощь с началом?',
      'VORTEX Gym Support': 'Поддержка VORTEX Gym',
      'Register now and our support team will help you choose the right training plan.': 'Зарегистрируйся, и наша команда поможет выбрать подходящий план тренировок.',
      'Call us:': 'Позвони нам:',
      '(sample number)': '(пример номера)',
      'Register for Support': 'Зарегистрироваться для поддержки',
      'Registration': 'Регистрация',
      'Full name': 'Полное имя',
      'Email': 'Электронная почта',
      'Phone': 'Телефон',
      'Password': 'Пароль',
      'I have read and agree to the Terms and Conditions for creating and using my VORTEX Gym account.': 'Я прочитал(-а) и принимаю условия создания и использования аккаунта VORTEX Gym.',
      'Register': 'Зарегистрироваться',
      'Close': 'Закрыть',
      'New here?': 'Впервые здесь?',
      'Create an account': 'Создать аккаунт',
      'Your Cart': 'Корзина',
      'Total': 'Итого',
      'Checkout': 'Оформить заказ',
      'Account': 'Аккаунт',
      'Billing': 'Оплата',
      'Name on card': 'Имя на карте',
      'e.g. 45': 'например, 45',
      'e.g. 320': 'например, 320',
      'e.g. 550': 'например, 550',
      'Card number': 'Номер карты',
      'Expiry': 'Срок действия',
      'CVC': 'CVC',
      'Billing address': 'Платёжный адрес',
      'City': 'Город',
      'ZIP': 'Индекс',
      'Order total': 'Сумма заказа',
      'Place Order': 'Оформить заказ',
      'Shop Supplements': 'Магазин спортивных добавок',
      'Fuel your training with our selected products.': 'Поддержи тренировки тщательно подобранными продуктами.',
      'Quantity': 'Количество',
      'Add to Cart': 'В корзину',
      'each': 'за штуку',
      'Your cart is empty.': 'Корзина пуста.',
      'Remove': 'Удалить',
      'Demo checkout only. No payment has been processed.': 'Это демонстрационное оформление заказа. Оплата не выполнена.',
      'ADDED TO CART': 'ДОБАВЛЕНО В КОРЗИНУ',
      'Choose the membership that matches your rhythm. Every plan includes a trial workout.': 'Выбери абонемент в своём ритме. В каждый план входит пробная тренировка.',
      'Plans': 'Планы',
      'Starter': 'Начальный',
      'Unlimited': 'Безлимитный',
      'Pro Annual': 'Годовой Pro',
      '/ month': '/ месяц',
      '/ year': '/ год',
      '8 visits per month': '8 посещений в месяц',
      'Group classes': 'Групповые занятия',
      'Showers and locker': 'Душ и шкафчик',
      'Unlimited visits': 'Неограниченные посещения',
      'All group classes': 'Все групповые занятия',
      'Weekly shake': 'Коктейль каждую неделю',
      'Personal plan': 'Персональный план',
      '4 personal training sessions': '4 персональные тренировки',
      'Nutrition plan': 'План питания',
      'Guest pass': 'Гостевой пропуск',
      'Choose': 'Выбрать',
      'Personal Training Guide': 'Руководство по персональным тренировкам',
      'Find Your Starting Training Range': 'Подбери начальный уровень нагрузки',
      'Enter your details for a general fitness and training recommendation.': 'Введи данные, чтобы получить общую рекомендацию по фитнесу и тренировкам.',
      'Age': 'Возраст',
      'Height (cm)': 'Рост (см)',
      'Weight (kg)': 'Вес (кг)',
      'Calculate Recommendation': 'Рассчитать рекомендацию',
      'Complete the fields above to receive your suggested starting range.': 'Заполни поля выше, чтобы получить рекомендуемый начальный уровень нагрузки.',
      'Estimated Starting Recommendation': 'Предварительная рекомендация',
      'BMI:': 'ИМТ:',
      'within the normal range': 'в пределах нормы',
      'below the normal range': 'ниже нормы',
      'above the normal range': 'выше нормы',
      'in the high range': 'в высоком диапазоне',
      'Suggested schedule:': 'Рекомендуемый график:',
      'Training load:': 'Нагрузка:',
      '3-4 moderate sessions per week': '3–4 умеренные тренировки в неделю',
      'Light to moderate loads': 'Лёгкая или умеренная нагрузка',
      '3 strength sessions and 1-2 light cardio sessions per week': '3 силовые и 1–2 лёгкие кардиотренировки в неделю',
      'Moderate loads with controlled technique': 'Умеренная нагрузка с контролируемой техникой',
      '3 strength sessions and 2-3 cardio or HIIT sessions per week': '3 силовые и 2–3 кардио- или HIIT-тренировки в неделю',
      'Moderate loads, 2-3 sets of 8-12 repetitions': 'Умеренная нагрузка, 2–3 подхода по 8–12 повторений',
      '2-3 low-impact sessions and 2 strength sessions per week': '2–3 тренировки с низкой ударной нагрузкой и 2 силовые в неделю',
      'Start with light resistance and gradually increase': 'Начни с лёгкого сопротивления и постепенно увеличивай нагрузку',
      'Moderate loads, 3 sets of 8-12 repetitions': 'Умеренная нагрузка, 3 подхода по 8–12 повторений',
      '2-3 strength sessions, low-impact cardio and 1 mobility session per week': '2–3 силовые, кардио с низкой нагрузкой и 1 тренировка на мобильность в неделю',
      'This is general guidance, not medical advice. Consult a coach or healthcare professional before starting an intensive program.': 'Это общая рекомендация, а не медицинский совет. Перед интенсивной программой проконсультируйся с тренером или врачом.',
      'Welcome back to VORTEX Gym.': 'С возвращением в VORTEX Gym.',
      'Join the VORTEX Gym community.': 'Присоединяйся к сообществу VORTEX Gym.',
      'Already have an account?': 'Уже есть аккаунт?',
      'Train with intention': 'Тренируйся целенаправленно',
      'Plan your sessions, track your time and keep your workout progress in one place.': 'Планируй занятия, следи за временем и храни прогресс тренировок в одном месте.',
      'Previous month': 'Предыдущий месяц',
      'Next month': 'Следующий месяц',
      'Workout calendar': 'Календарь тренировок',
      'Selected day:': 'Выбранный день:',
      'Log a workout': 'Записать тренировку',
      'Start time': 'Время начала',
      'Enter a 24-hour time, for example 18:30.': 'Введи время в 24-часовом формате, например 18:30.',
      '24-hour format, e.g. 18:30.': '24-часовой формат, например 18:30.',
      'Duration (minutes)': 'Длительность (минуты)',
      'Workout type': 'Тип тренировки',
      'Choose a workout': 'Выбери тренировку',
      'CARDIO': 'КАРДИО',
      'CHEST': 'ГРУДЬ',
      'BACK': 'СПИНА',
      'LEG': 'НОГИ',
      'BICEPS': 'БИЦЕПС',
      'TRICEPS': 'ТРИЦЕПС',
      'SHOULDERS': 'ПЛЕЧИ',
      'ABS': 'ПРЕСС',
      'CALVES': 'ИКРЫ',
      'GLUTES': 'ЯГОДИЦЫ',
      'FOREARMS': 'ПРЕДПЛЕЧЬЯ',
      'Calories burned (kcal)': 'Сожжённые калории (ккал)',
      'Calories consumed (kcal, optional)': 'Потреблённые калории (ккал, необязательно)',
      'Workout notes': 'Заметки о тренировке',
      'Exercises, sets, how you felt...': 'Упражнения, подходы, ощущения...',
      'Save workout': 'Сохранить тренировку',
      'Selected day totals': 'Итоги за выбранный день',
      'WORKOUTS': 'ТРЕНИРОВКИ',
      'MINUTES': 'МИНУТЫ',
      'KCAL BURNED': 'СЖИГАНИЕ ККАЛ',
      'Day entries': 'Записи за день',
      'Select a workout card to see the full details and date.': 'Выбери карточку тренировки, чтобы увидеть подробности и дату.',
      'No workouts logged for this day yet.': 'За этот день тренировок пока нет.',
      'Date': 'Дата',
      'Time': 'Время',
      'Workout': 'Тренировка',
      'Duration': 'Длительность',
      'Calories burned': 'Сожжённые калории',
      'Calories consumed': 'Потреблённые калории',
      'Delete': 'Удалить',
      'Could not save your journal. Check your browser storage and try again.': 'Не удалось сохранить журнал. Проверь хранилище браузера и попробуй снова.',
      'Journal storage is unavailable, so this workout cannot be saved.': 'Хранилище журнала недоступно, поэтому тренировку сохранить нельзя.',
      'Workout saved to your journal.': 'Тренировка сохранена в журнале.',
      'Workout removed.': 'Тренировка удалена.',
      'Could not load saved journal data. Your existing data has been left unchanged.': 'Не удалось загрузить журнал. Существующие данные не изменены.',
      'Home | VORTEX Gym': 'Главная | VORTEX Gym',
      'Premium Gym & Pilates Studio in Tbilisi | VORTEX Gym': 'Премиум-фитнес и студия пилатеса в Тбилиси | VORTEX Gym',
      'Shop | VORTEX Gym': 'Магазин | VORTEX Gym',
      'Membership | VORTEX Gym': 'Абонемент | VORTEX Gym',
      'Gym Membership Plans in Tbilisi | VORTEX Gym': 'Абонементы в спортзал в Тбилиси | VORTEX Gym',
      'Login | VORTEX Gym': 'Войти | VORTEX Gym',
      'Register | VORTEX Gym': 'Регистрация | VORTEX Gym',
      'Your Journal | VORTEX Gym': 'Мой журнал | VORTEX Gym',
      '© 2026 VORTEX Gym - Functional Fitness Studio': '© 2026 VORTEX Gym - студия функционального фитнеса',
      'Delete {type} workout at {time}': 'Удалить тренировку «{type}» в {time}',
      '{time} · {duration} min · {calories} kcal burned': '{time} · {duration} мин · сожжено {calories} ккал',
      '{value} minutes': '{value} минут',
      '{value} kcal': '{value} ккал',
      '{price} each': '{price} за штуку'
    }
  };

  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();
  let language = 'en';
  let originalTitle = document.title;

  function getMessage(source, selectedLanguage) {
    if (selectedLanguage === 'en') return source;
    return messages[selectedLanguage][source] || source;
  }

  function translateTextNode(node) {
    if (!originalText.has(node)) originalText.set(node, node.nodeValue);
    const source = originalText.get(node);
    const trimmed = source.trim();
    if (!trimmed) return;
    const translated = getMessage(trimmed, language);
    if (translated !== trimmed) {
      const leading = source.match(/^\s*/)[0];
      const trailing = source.match(/\s*$/)[0];
      node.nodeValue = `${leading}${translated}${trailing}`;
    } else if (node.nodeValue !== source) {
      node.nodeValue = source;
    }
  }

  function translateAttribute(element, attribute) {
    if (!element.hasAttribute(attribute)) return;
    let originals = originalAttributes.get(element);
    if (!originals) {
      originals = {};
      originalAttributes.set(element, originals);
    }
    if (!(attribute in originals)) originals[attribute] = element.getAttribute(attribute);
    const source = originals[attribute];
    const translated = getMessage(source, language);
    if (element.getAttribute(attribute) !== translated) element.setAttribute(attribute, translated);
  }

  function translateElement(element) {
    if (element.matches('script,style,textarea,[data-language-current]')) return;
    ['placeholder', 'title', 'aria-label'].forEach(attribute => translateAttribute(element, attribute));
    element.querySelectorAll('[placeholder],[title],[aria-label]').forEach(child => {
      if (!child.closest('[data-language-current]')) {
        ['placeholder', 'title', 'aria-label'].forEach(attribute => translateAttribute(child, attribute));
      }
    });
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue.trim() || node.parentElement.closest('script,style,textarea,[data-language-current]')) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let node;
    while ((node = walker.nextNode())) translateTextNode(node);
  }

  function updateLanguageButtons() {
    document.documentElement.lang = locales[language];
    document.body.dataset.language = language;
    document.querySelectorAll('[data-language-current]').forEach(element => {
      element.textContent = labels[language];
    });
    document.querySelectorAll('.language-toggle').forEach(button => {
      button.setAttribute('aria-expanded', String(!button.nextElementSibling.hidden));
    });
  }

  function setLanguage(nextLanguage) {
    if (!Object.prototype.hasOwnProperty.call(locales, nextLanguage)) return;
    language = nextLanguage;
    try {
      localStorage.setItem(storageKey, language);
    } catch (error) {
      console.error('Unable to save the selected language.', error);
    }
    updateLanguageButtons();
    translateElement(document.body);
    document.title = getMessage(originalTitle, language);
    document.dispatchEvent(new CustomEvent('vortex-language-change', {
      detail: { language, locale: locales[language] }
    }));
  }

  function closeLanguageMenus() {
    document.querySelectorAll('.language-menu').forEach(menu => { menu.hidden = true; });
    document.querySelectorAll('.language-toggle').forEach(button => button.setAttribute('aria-expanded', 'false'));
  }

  document.querySelectorAll('.language-toggle').forEach(button => {
    button.addEventListener('click', () => {
      const menu = button.nextElementSibling;
      const shouldOpen = menu.hidden;
      closeLanguageMenus();
      menu.hidden = !shouldOpen;
      button.setAttribute('aria-expanded', String(shouldOpen));
    });
  });

  document.querySelectorAll('.language-menu [data-language]').forEach(option => {
    option.addEventListener('click', () => {
      setLanguage(option.dataset.language);
      closeLanguageMenus();
    });
  });

  document.addEventListener('click', event => {
    if (!(event.target instanceof Element) || !event.target.closest('.language-switcher')) {
      closeLanguageMenus();
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeLanguageMenus();
    }
  });

  let savedLanguage;
  try {
    savedLanguage = localStorage.getItem(storageKey);
  } catch (error) {
    console.error('Unable to read the saved language.', error);
  }
  if (Object.prototype.hasOwnProperty.call(locales, savedLanguage)) language = savedLanguage;
  updateLanguageButtons();
  translateElement(document.body);
  document.title = getMessage(originalTitle, language);

  const observer = new MutationObserver(records => {
    records.forEach(record => {
      record.addedNodes.forEach(node => {
        if (node.nodeType === Node.TEXT_NODE) translateTextNode(node);
        else if (node.nodeType === Node.ELEMENT_NODE) translateElement(node);
      });
      if (record.type === 'attributes') translateAttribute(record.target, record.attributeName);
    });
  });
  observer.observe(document.body, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['placeholder', 'title', 'aria-label']
  });

  window.vortexI18n = {
    getLanguage() { return language; },
    getLocale() { return locales[language]; },
    t(key, values) {
      let message = getMessage(key, language);
      if (values) {
        Object.keys(values).forEach(name => {
          message = message.split(`{${name}}`).join(String(values[name]));
        });
      }
      return message;
    }
  };
})();
