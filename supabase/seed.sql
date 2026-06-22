-- 1. Seed Categories
INSERT INTO categories (name, slug, icon) VALUES
('Хоол, Ресторан', 'restaurants', '🍔'),
('Кофе шоп, Паб', 'cafes', '☕'),
('Зочид буудал', 'hotels', '🏨'),
('Гоо сайхан, Үсчин', 'salons', '💇'),
('Хүнсний дэлгүүр', 'shops', '🛒'),
('Авто засвар', 'auto', '🚗'),
('Сургууль, Курс', 'education', '📚'),
('Эмнэлэг, Эмийн сан', 'medical', '💊')
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, icon = EXCLUDED.icon;

-- 2. Seed Businesses
INSERT INTO businesses (name, slug, category_id, description, phone, address, location_lat, location_lng, cover_image, gallery_images, social_facebook, social_instagram, is_premium, likes_count) VALUES
(
  'Шанд Ази Ресторан', 
  'shand-asia-restaurant', 
  (SELECT id FROM categories WHERE slug = 'restaurants' LIMIT 1), 
  'Ази болон Монгол үндэсний амтлаг хоолоор үйлчлүүлэгч олондоо үйлчилж байна. Тухлаг орчин, найрсаг хамт олон таныг хүлээж байна. Сүүлийн үеийн тоног төхөөрөмжөөр тоноглогдсон гал тогоотой.', 
  '9901-2345', 
  'Сайншанд хот, 2-р баг, Залуучууд хороолол, 12-р байр', 
  44.88765, 
  110.13123, 
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=60', 
  ARRAY['https://images.unsplash.com/photo-1552566626-52f8b828add9?w=500&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&auto=format&fit=crop&q=60'], 
  'https://facebook.com/shandasia', 
  'https://instagram.com/shandasia', 
  true, 
  48
),
(
  'Говийн Наран Буудал', 
  'gobi-sun-hotel', 
  (SELECT id FROM categories WHERE slug = 'hotels' LIMIT 1), 
  'Сайншанд хотын төвд байрлах, орчин үеийн тав тухтай өрөө бүхий зочид буудал. Жуулчид болон зочдод зориулсан ресторан, караоке болон хурлын танхимтай.', 
  '9919-8765', 
  'Сайншанд хот, 3-р баг, Өртөөний гудамж, 45 тоот', 
  44.89412, 
  110.1389, 
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop&q=60', 
  ARRAY['https://images.unsplash.com/photo-1582719508461-905c673771fd?w=500&auto=format&fit=crop&q=60'], 
  'https://facebook.com/gobisunhotel', 
  null, 
  true, 
  35
),
(
  'Шанд Гранд Кофе Шоп', 
  'shand-grand-coffee', 
  (SELECT id FROM categories WHERE slug = 'cafes' LIMIT 1), 
  'Шинэхэн хуурсан кофены үр, амтат десерт болон тухтай ажиллах орчин. Найзуудтайгаа уулзах, ажил хэрэг явуулахад хамгийн тохиромжтой дулаахан уур амьсгал.', 
  '8811-4455', 
  'Сайншанд хот, 1-р баг, Төв номын сангийн хажууд', 
  44.89111, 
  110.13333, 
  'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&auto=format&fit=crop&q=60', 
  ARRAY['https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&auto=format&fit=crop&q=60'], 
  'https://facebook.com/shandgrandcoffee', 
  'https://instagram.com/shandgrandcoffee', 
  true, 
  59
),
(
  'Номин Супермаркет', 
  'nomin-supermarket-sainshand', 
  (SELECT id FROM categories WHERE slug = 'shops' LIMIT 1), 
  'Номин сүлжээ дэлгүүрийн Сайншанд дахь салбар. Хүнс, ахуйн бараа, цахилгаан бараа болон бэлэн хувцасны өргөн сонголттойгоор үйлчилж байна.', 
  '7510-1010', 
  'Сайншанд хот, 1-р баг, Төв талбайн зүүн талд, Номин Плаза', 
  44.89234, 
  110.13456, 
  'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=800&auto=format&fit=crop&q=60', 
  null, 
  null, 
  null, 
  false, 
  12
),
(
  'Хатан Гоо Салон', 
  'khatan-goo-salon', 
  (SELECT id FROM categories WHERE slug = 'salons' LIMIT 1), 
  'Мэргэжлийн үсчин, гоо сайханч, маникюр, педикюр болон сормуус суулгах үйлчилгээг нэг дороос чанартай хийж гүйцэтгэнэ.', 
  '8999-5566', 
  'Сайншанд хот, 2-р баг, Барилгачдын гудамж, 3-р байр', 
  44.8895, 
  110.1298, 
  'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&auto=format&fit=crop&q=60', 
  null, 
  null, 
  null, 
  false, 
  18
),
(
  'Таван Шанд Авто Засвар', 
  'tavan-shand-auto', 
  (SELECT id FROM categories WHERE slug = 'auto' LIMIT 1), 
  'Суудлын болон ачааны автомашины бүх төрлийн оношилгоо, засвар үйлчилгээ, тос тосолгоо солих, дугуй засвар болон сэлбэг хэрэгслийн худалдаа.', 
  '9009-8800', 
  'Сайншанд хот, 4-р баг, Баруун үйлдвэрийн бүс, Тоёота төвийн замын урд', 
  44.8812, 
  110.1211, 
  'https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=800&auto=format&fit=crop&q=60', 
  null, 
  null, 
  null, 
  false, 
  9
)
ON CONFLICT (slug) DO UPDATE SET 
  category_id = EXCLUDED.category_id, 
  description = EXCLUDED.description, 
  phone = EXCLUDED.phone, 
  address = EXCLUDED.address, 
  location_lat = EXCLUDED.location_lat, 
  location_lng = EXCLUDED.location_lng, 
  cover_image = EXCLUDED.cover_image, 
  gallery_images = EXCLUDED.gallery_images, 
  social_facebook = EXCLUDED.social_facebook, 
  social_instagram = EXCLUDED.social_instagram;

-- 3. Seed Posts
INSERT INTO posts (business_id, type, title, content, image_url) VALUES
(
  (SELECT id FROM businesses WHERE slug = 'shand-asia-restaurant' LIMIT 1), 
  'job', 
  'Зөөгч болон Гал тогооны туслах ажилтан авна', 
  'Шанд Ази ресторанд тогтвор суурьшилтай ажиллах зөөгч (2 хүн) болон бэлтгэгч тогооч ажилд авна. 

Шаардлага:
- Харилцааны соёлтой
- Цаг баримталдаг
- Багаар ажиллах чадвартай

Тавигдах хангамж:
- Өдрийн хоол ресторан хариуцна
- Унааны мөнгө олгоно
- Цалин тохиролцно

Холбоо барих утас: 9901-2345', 
  'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&auto=format&fit=crop&q=60'
),
(
  (SELECT id FROM businesses WHERE slug = 'gobi-sun-hotel' LIMIT 1), 
  'job', 
  'Зочид буудлын Хүлээн авагч (Receptionist) авна', 
  'Говийн Наран зочид буудалд Хүлээн авагч ажилтан хайж байна. 

Үүрэг даалгавар:
- Зочдыг угтан авч бүртгэх
- Утасны дуудлагад хариулах
- Өрөө захиалга зохицуулах

Шаардлага:
- Англи эсвэл Орос хэлний анхан шатны мэдлэгтэй
- Компьютерийн хэрэглээний программууд дээр ажиллах чадвартай
- Ээлжээр ажиллах боломжтой (24/48)

Утас: 9919-8765', 
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop&q=60'
),
(
  (SELECT id FROM businesses WHERE slug = 'shand-asia-restaurant' LIMIT 1), 
  'deal', 
  'Өдрийн хоолны комбо хямдрал - 15%', 
  'Ажлын өдрүүдэд 12:00 - 15:00 цагийн хоороонд манай бүх комбо хоолнууд 15% хямдарлаа. Шөл + Үндсэн хоол + Салат + Цай өдөр бүр ердөө 12,000₮! Найзууд, хамт олноороо хүрэлцэн ирж үйлчлүүлээрэй.', 
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=60'
),
(
  (SELECT id FROM businesses WHERE slug = 'shand-grand-coffee' LIMIT 1), 
  'news', 
  'Эрүүл мэндэд тустай шинэ Cold Brew кофе худалдаанд гарлаа', 
  'Бид 18 цагийн турш хүйтэн усанд дусааж бэлтгэсэн, кофейны өндөр агууламжтай боловч ходоод цочроохгүй зөөлөн амттай шинэ Cold Brew кофогоо цэсэндээ нэмлээ. Та ирж сонирхоорой.', 
  'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=800&auto=format&fit=crop&q=60'
);

-- 4. Seed Transit Schedules
INSERT INTO transit_schedules (transit_type, route_name, schedule_number, departure_time, arrival_time, frequency, price, remarks) VALUES
('train', 'Улаанбаатар - Сайншанд', '№286', '09:20:00', '17:10:00', 'Өдөр бүр', 18500, 'Суудлын вагон'),
('train', 'Сайншанд - Улаанбаатар', '№285', '21:00:00', '06:00:00', 'Өдөр бүр', 24000, 'Купе, Плацкарт вагонтой'),
('train', 'Улаанбаатар - Замын-Үүд (Сайншандаар дайрах)', '№34', '16:50:00', '00:15:00', 'Өдөр бүр', 22000, 'Хурдан галт тэрэг'),
('train', 'Сайншанд - Замын-Үүд', '№686', '04:30:00', '08:20:00', 'Өдөр бүр', 9500, 'Нийтийн вагон'),
('bus', 'Улаанбаатар - Сайншанд', 'Автобус', '08:00:00', '14:30:00', 'Өдөр бүр', 25000, 'Төв автовокзалаас гарна'),
('bus', 'Сайншанд - Улаанбаатар', 'Автобус', '14:00:00', '20:30:00', 'Өдөр бүр', 25000, 'Сайншанд автовокзалаас гарна');

-- 5. Seed Menu Items
INSERT INTO menu_items (business_id, name, price, description, image_url, is_today_special) VALUES
(
  (SELECT id FROM businesses WHERE slug = 'shand-asia-restaurant' LIMIT 1),
  'Ази комбо өдрийн хоол (Цуйван + Чинжүүтэй үхрийн мах + Шөл)',
  12000,
  'Даваа-Баасан гарагт 12:00-15:00 хооронд үйлчилнэ. Сүүн цай дагалдана.',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&auto=format&fit=crop&q=60',
  true
),
(
  (SELECT id FROM businesses WHERE slug = 'shand-asia-restaurant' LIMIT 1),
  'Монгол комбо өдрийн хоол (Борцтой шөл + Хуушуур)',
  10500,
  'Уламжлалт аргаар бэлтгэсэн амтат монгол хоолны багц.',
  'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=500&auto=format&fit=crop&q=60',
  false
),
(
  (SELECT id FROM businesses WHERE slug = 'shand-grand-coffee' LIMIT 1),
  'Кофе ба Кекс Багц (Капучино + Шоколадтай кекс)',
  8500,
  'Үдээс хойшхи цагт эрч хүч өгөх амтат багц.',
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&auto=format&fit=crop&q=60',
  true
);

