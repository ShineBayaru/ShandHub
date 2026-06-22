/* eslint-disable @typescript-eslint/no-require-imports */
const { createClient } = require("@supabase/supabase-js");
const fs = require("fs");
const path = require("path");

// Read and parse .env.local
const envPath = path.join(__dirname, "../.env.local");
let supabaseUrl = "";
let supabaseAnonKey = "";

if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, "utf8");
  const lines = envContent.split("\n");
  for (const line of lines) {
    if (line.startsWith("NEXT_PUBLIC_SUPABASE_URL=")) {
      supabaseUrl = line.split("=")[1].trim();
    }
    if (line.startsWith("NEXT_PUBLIC_SUPABASE_ANON_KEY=")) {
      supabaseAnonKey = line.split("=")[1].trim();
    }
  }
}

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("Error: NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY not found in .env.local");
  process.exit(1);
}

console.log("Connecting to Supabase at:", supabaseUrl);
const serviceRoleKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFvem5nbndrdGRrZGFlcm9ocmh5Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4MTU2Njg1NCwiZXhwIjoyMDk3MTQyODU0fQ.sraYtRM_rLoEtkVs8a2Lpzk7Ou_llMb-1ark2WmtHKI";
const supabase = createClient(supabaseUrl, serviceRoleKey);

async function seed() {
  try {
    console.log("Seeding database using Service Role key (RLS bypassed)...");

    // 2. Define categories
    const categoriesToSeed = [
      { name: "Хоол, Ресторан", slug: "restaurants", icon: "🍔" },
      { name: "Кофе шоп, Паб", slug: "cafes", icon: "☕" },
      { name: "Зочид буудал", slug: "hotels", icon: "🏨" },
      { name: "Гоо сайхан, Үсчин", slug: "salons", icon: "💇" },
      { name: "Хүнсний дэлгүүр", slug: "shops", icon: "🛒" },
      { name: "Авто засвар", slug: "auto", icon: "🚗" },
      { name: "Сургууль, Курс", slug: "education", icon: "📚" },
      { name: "Эмнэлэг, Эмийн сан", slug: "medical", icon: "💊" }
    ];

    console.log("Seeding categories...");
    const { data: insertedCats, error: catError } = await supabase
      .from("categories")
      .upsert(categoriesToSeed, { onConflict: "slug" })
      .select();

    if (catError) throw catError;
    console.log(`Successfully seeded ${insertedCats.length} categories.`);

    // Helper map to find category UUID by slug
    const catMap = {};
    insertedCats.forEach(c => {
      catMap[c.slug] = c.id;
    });

    // 3. Define businesses
    const businessesToSeed = [
      {
        name: "Шанд Ази Ресторан",
        slug: "shand-asia-restaurant",
        category_id: catMap["restaurants"],
        description: "Ази болон Монгол үндэсний амтлаг хоолоор үйлчлүүлэгч олондоо үйлчилж байна. Тухлаг орчин, найрсаг хамт олон таныг хүлээж байна. Сүүлийн үеийн тоног төхөөрөмжөөр тоноглогдсон гал тогоотой.",
        phone: "9901-2345",
        address: "Сайншанд хот, 2-р баг, Залуучууд хороолол, 12-р байр",
        location_lat: 44.88765,
        location_lng: 110.13123,
        cover_image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=60",
        gallery_images: [
          "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=500&auto=format&fit=crop&q=60",
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&auto=format&fit=crop&q=60",
          "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&auto=format&fit=crop&q=60"
        ],
        social_facebook: "https://facebook.com/shandasia",
        social_instagram: "https://instagram.com/shandasia",
        is_premium: true,
        likes_count: 48
      },
      {
        name: "Говийн Наран Буудал",
        slug: "gobi-sun-hotel",
        category_id: catMap["hotels"],
        description: "Сайншанд хотын төвд байрлах, орчин үеийн тав тухтай өрөө бүхий зочид буудал. Жуулчид болон зочдод зориулсан ресторан, караоке болон хурлын танхимтай.",
        phone: "9919-8765",
        address: "Сайншанд хот, 3-р баг, Өртөөний гудамж, 45 тоот",
        location_lat: 44.89412,
        location_lng: 110.1389,
        cover_image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop&q=60",
        gallery_images: [
          "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=500&auto=format&fit=crop&q=60",
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=500&auto=format&fit=crop&q=60"
        ],
        social_facebook: "https://facebook.com/gobisunhotel",
        is_premium: true,
        likes_count: 35
      },
      {
        name: "Шанд Гранд Кофе Шоп",
        slug: "shand-grand-coffee",
        category_id: catMap["cafes"],
        description: "Шинэхэн хуурсан кофены үр, амтат десерт болон тухтай ажиллах орчин. Найзуудтайгаа уулзах, ажил хэрэг явуулахад хамгийн тохиромжтой дулаахан уур амьсгал.",
        phone: "8811-4455",
        address: "Сайншанд хот, 1-р баг, Төв номын сангийн хажууд",
        location_lat: 44.89111,
        location_lng: 110.13333,
        cover_image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&auto=format&fit=crop&q=60",
        gallery_images: [
          "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&auto=format&fit=crop&q=60",
          "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&auto=format&fit=crop&q=60"
        ],
        social_facebook: "https://facebook.com/shandgrandcoffee",
        social_instagram: "https://instagram.com/shandgrandcoffee",
        is_premium: true,
        likes_count: 59
      },
      {
        name: "Номин Супермаркет",
        slug: "nomin-supermarket-sainshand",
        category_id: catMap["shops"],
        description: "Номин сүлжээ дэлгүүрийн Сайншанд дахь салбар. Хүнс, ахуйн бараа, цахилгаан бараа болон бэлэн хувцасны өргөн сонголттойгоор үйлчилж байна.",
        phone: "7510-1010",
        address: "Сайншанд хот, 1-р баг, Төв талбайн зүүн талд, Номин Плаза",
        location_lat: 44.89234,
        location_lng: 110.13456,
        cover_image: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=800&auto=format&fit=crop&q=60",
        is_premium: false,
        likes_count: 12
      },
      {
        name: "Хатан Гоо Салон",
        slug: "khatan-goo-salon",
        category_id: catMap["salons"],
        description: "Мэргэжлийн үсчин, гоо сайханч, маникюр, педикюр болон сормуус суулгах үйлчилгээг нэг дороос чанартай хийж гүйцэтгэнэ.",
        phone: "8999-5566",
        address: "Сайншанд хот, 2-р баг, Барилгачдын гудамж, 3-р байр",
        location_lat: 44.8895,
        location_lng: 110.1298,
        cover_image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&auto=format&fit=crop&q=60",
        is_premium: false,
        likes_count: 18
      },
      {
        name: "Таван Шанд Авто Засвар",
        slug: "tavan-shand-auto",
        category_id: catMap["auto"],
        description: "Суудлын болон ачааны автомашины бүх төрлийн оношилгоо, засвар үйлчилгээ, тос тосолгоо солих, дугуй засвар болон сэлбэг хэрэгслийн худалдаа.",
        phone: "9009-8800",
        address: "Сайншанд хот, 4-р баг, Баруун үйлдвэрийн бүс, Тоёота төвийн замын урд",
        location_lat: 44.8812,
        location_lng: 110.1211,
        cover_image: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=800&auto=format&fit=crop&q=60",
        is_premium: false,
        likes_count: 9
      }
    ];

    console.log("Seeding businesses...");
    const { data: insertedBiz, error: bizError } = await supabase
      .from("businesses")
      .upsert(businessesToSeed, { onConflict: "slug" })
      .select();

    if (bizError) throw bizError;
    console.log(`Successfully seeded ${insertedBiz.length} businesses.`);

    // Helper map to find business UUID by slug
    const bizMap = {};
    insertedBiz.forEach(b => {
      bizMap[b.slug] = b.id;
    });

    // 4. Define posts (deals/news)
    const postsToSeed = [
      {
        business_id: bizMap["shand-asia-restaurant"],
        type: "deal",
        title: "Өдрийн хоолны комбо хямдрал - 15%",
        content: "Ажлын өдрүүдэд 12:00 - 15:00 цагийн хоороонд манай бүх комбо хоолнууд 15% хямдарлаа. Шөл + Үндсэн хоол + Салат + Цай ердөө 12,000₮! Найзууд, хамт олноороо хүрэлцэн ирж үйлчлүүлээрэй.",
        image_url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=60"
      },
      {
        business_id: bizMap["shand-grand-coffee"],
        type: "news",
        title: "Эрүүл мэндэд тустай шинэ Cold Brew кофе худалдаанд гарлаа",
        content: "Бид 18 цагийн турш хүйтэн усанд дусааж бэлтгэсэн, кофейны өндөр агууламжтай боловч ходоод цочроохгүй зөөлөн амттай шинэ Cold Brew кофогоо цэсэндээ нэмлээ. Та ирж сонирхоорой.",
        image_url: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=800&auto=format&fit=crop&q=60"
      }
    ];

    console.log("Seeding posts/ads...");
    const { data: insertedPosts, error: postError } = await supabase
      .from("posts")
      .upsert(postsToSeed)
      .select();

    if (postError) throw postError;
    console.log(`Successfully seeded ${insertedPosts.length} posts.`);

    // 5. Seed Transit Schedules
    const transitToSeed = [
      { transit_type: "train", route_name: "Улаанбаатар - Сайншанд", schedule_number: "№286", departure_time: "09:20:00", arrival_time: "17:10:00", frequency: "Өдөр бүр", price: 18500, remarks: "Суудлын вагон" },
      { transit_type: "train", route_name: "Сайншанд - Улаанбаатар", schedule_number: "№285", departure_time: "21:00:00", arrival_time: "06:00:00", frequency: "Өдөр бүр", price: 24000, remarks: "Купе, Плацкарт вагонтой" },
      { transit_type: "train", route_name: "Улаанбаатар - Замын-Үүд (Сайншандаар дайрах)", schedule_number: "№34", departure_time: "16:50:00", arrival_time: "00:15:00", frequency: "Өдөр бүр", price: 22000, remarks: "Хурдан галт тэрэг" },
      { transit_type: "train", route_name: "Сайншанд - Замын-Үүд", schedule_number: "№686", departure_time: "04:30:00", arrival_time: "08:20:00", frequency: "Өдөр бүр", price: 9500, remarks: "Нийтийн вагон" },
      { transit_type: "bus", route_name: "Улаанбаатар - Сайншанд", schedule_number: "Автобус", departure_time: "08:00:00", arrival_time: "14:30:00", frequency: "Өдөр бүр", price: 25000, remarks: "Төв автовокзалаас гарна" },
      { transit_type: "bus", route_name: "Сайншанд - Улаанбаатар", schedule_number: "Автобус", departure_time: "14:00:00", arrival_time: "20:30:00", frequency: "Өдөр бүр", price: 25000, remarks: "Сайншанд автовокзалаас гарна" }
    ];

    console.log("Seeding transit schedules...");
    const { data: insertedTransit, error: transitError } = await supabase
      .from("transit_schedules")
      .upsert(transitToSeed)
      .select();

    if (transitError) {
      console.warn("⚠️ Transit Seeding skipped (table might not exist):", transitError.message);
    } else {
      console.log(`Successfully seeded ${insertedTransit.length} transit schedules.`);
    }

    // 6. Seed Menu Items
    const menuToSeed = [
      {
        business_id: bizMap["shand-asia-restaurant"],
        name: "Ази комбо өдрийн хоол (Цуйван + Чинжүүтэй үхрийн мах + Шөл)",
        price: 12000,
        description: "Даваа-Баасан гарагт 12:00-15:00 хооронд үйлчилнэ. Сүүн цай дагалдана.",
        image_url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&auto=format&fit=crop&q=60",
        is_today_special: true
      },
      {
        business_id: bizMap["shand-asia-restaurant"],
        name: "Монгол комбо өдрийн хоол (Борцтой шөл + Хуушуур)",
        price: 10500,
        description: "Уламжлалт аргаар бэлтгэсэн амтат монгол хоолны багц.",
        image_url: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=500&auto=format&fit=crop&q=60",
        is_today_special: false
      },
      {
        business_id: bizMap["shand-grand-coffee"],
        name: "Кофе ба Кекс Багц (Капучино + Шоколадтай кекс)",
        price: 8500,
        description: "Үдээс хойшхи цагт эрч хүч өгөх амтат багц.",
        image_url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&auto=format&fit=crop&q=60",
        is_today_special: true
      }
    ];

    console.log("Seeding menu items...");
    const { data: insertedMenu, error: menuError } = await supabase
      .from("menu_items")
      .upsert(menuToSeed)
      .select();

    if (menuError) {
      console.warn("⚠️ Menu Items Seeding skipped (table might not exist):", menuError.message);
    } else {
      console.log(`Successfully seeded ${insertedMenu.length} menu items.`);
    }

    console.log("🎉 Database Seeding Completed Successfully! 🎉");

  } catch (err) {
    console.error("❌ Seeding Error:", err.message);
  }
}

seed();

