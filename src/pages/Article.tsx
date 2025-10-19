import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, Calendar, User, Tag } from 'lucide-react';

const Article: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  // Sample article data - in a real app, this would come from an API
  const articles = {
    '1': {
      title: 'برای هر لباس چه مقدار پارچه بخرم؟',
      content: `
        <p>تمام افراد با سلیقه و خوش پوشی که به مد و فشن علاقه دارند، می‌دانند که انتخاب پارچه مناسب یکی از مهم‌ترین عوامل در خلق یک استایل زیبا و راحت است. اما سوال مهم این است که برای هر نوع لباس چه مقدار پارچه نیاز داریم؟</p>
        
        <h2>عوامل موثر در محاسبه مقدار پارچه</h2>
        <p>چندین عامل مهم در تعیین مقدار پارچه مورد نیاز نقش دارند:</p>
        <ul>
          <li><strong>اندازه لباس:</strong> سایز لباس مهم‌ترین عامل است</li>
          <li><strong>نوع پارچه:</strong> عرض پارچه در محاسبه مهم است</li>
          <li><strong>طراحی لباس:</strong> لباس‌های پیچیده پارچه بیشتری نیاز دارند</li>
          <li><strong>الگوی برش:</strong> نحوه چیدمان الگو روی پارچه</li>
        </ul>

        <h2>محاسبه برای لباس‌های مختلف</h2>
        <h3>لباس زنانه</h3>
        <ul>
          <li><strong>بلوز ساده:</strong> 1.5 تا 2 متر</li>
          <li><strong>دامن:</strong> 1 تا 1.5 متر</li>
          <li><strong>شلوار:</strong> 1.5 تا 2 متر</li>
          <li><strong>لباس مجلسی:</strong> 3 تا 5 متر</li>
        </ul>

        <h3>لباس مردانه</h3>
        <ul>
          <li><strong>پیراهن:</strong> 2 تا 2.5 متر</li>
          <li><strong>شلوار:</strong> 1.5 تا 2 متر</li>
          <li><strong>کت:</strong> 2.5 تا 3.5 متر</li>
        </ul>

        <h2>نکات مهم</h2>
        <p>همیشه 10 تا 15 درصد اضافه در نظر بگیرید تا در صورت اشتباه در برش، پارچه کافی داشته باشید. همچنین برای پارچه‌های طرح‌دار، باید الگو را طوری بچینید که طرح‌ها درست قرار بگیرند.</p>
      `,
      author: 'تیم تحریریه دی تو دی',
      date: '15 دی 1403',
      category: 'راهنمای خرید',
      image: '/img/denim-fabric.jpg'
    },
    '2': {
      title: 'همه چیز درباره مینی اسکارف، ترند شیک ۲۰۲۴',
      content: `
        <p>سال ۲۰۲۴ سال ترندهای زیبا و شیکی است که بر اساس سلیقه و نیازهای مدرن طراحی شده‌اند. یکی از محبوب‌ترین ترندهای امسال، مینی اسکارف است که به عنوان یک اکسسوری شیک و کاربردی شناخته می‌شود.</p>
        
        <h2>مینی اسکارف چیست؟</h2>
        <p>مینی اسکارف یک شال کوچک و ظریف است که معمولاً از پارچه‌های نازک و سبک ساخته می‌شود. این اکسسوری می‌تواند به روش‌های مختلفی استفاده شود و استایل شما را تکمیل کند.</p>

        <h2>انواع مینی اسکارف</h2>
        <ul>
          <li><strong>مینی اسکارف مربعی:</strong> برای بستن دور گردن</li>
          <li><strong>مینی اسکارف مستطیلی:</strong> برای بستن به عنوان هدبند</li>
          <li><strong>مینی اسکارف مثلثی:</strong> برای بستن به عنوان بند کیف</li>
        </ul>

        <h2>نحوه استفاده</h2>
        <p>مینی اسکارف را می‌توانید به روش‌های مختلفی استفاده کنید:</p>
        <ul>
          <li>دور گردن ببندید</li>
          <li>به عنوان هدبند استفاده کنید</li>
          <li>دور مچ دست ببندید</li>
          <li>به عنوان بند کیف استفاده کنید</li>
        </ul>
      `,
      author: 'تیم تحریریه دی تو دی',
      date: '12 دی 1403',
      category: 'ترندهای مد',
      image: '/img/scarf-fashion.jpg'
    }
    ,
    '3': {
      title: 'استفاده از رنگ نود برای استایل جذاب',
      content: `
        <p>رنگ نود یکی از پرکاربردترین رنگ‌ها در استایل‌های مینیمال و رسمی است. این رنگ با اکثر تناژهای پوستی و طیف‌های رنگی دیگر به‌خوبی هماهنگ می‌شود.</p>
        <h2>نکات ست کردن رنگ نود</h2>
        <ul>
          <li><strong>ترکیب با رنگ‌های تیره:</strong> تضاد دلنشین و شیک ایجاد می‌کند</li>
          <li><strong>تک‌رنگ (مونوتون):</strong> استایلی یکدست و لوکس می‌سازد</li>
          <li><strong>بافت‌ها:</strong> استفاده از بافت‌های مختلف برای جلوگیری از یکنواختی</li>
        </ul>
        <p>برای استایلی جذاب، از اکسسوری‌های طلایی یا قهوه‌ای سوخته در کنار رنگ نود استفاده کنید.</p>
      `,
      author: 'تیم تحریریه دی تو دی',
      date: '10 دی 1403',
      category: 'الهام استایل',
      image: '/img/c.jpg'
    },
    '4': {
      title: 'چگونه با رنگ مشکی استایل خاص مورد نظرمان را خلق کنیم؟',
      content: `
        <p>رنگ مشکی نماد سادگی، قدرت و وقار است. انتخاب درست پارچه و برش می‌تواند استایلی بسیار خاص و ماندگار خلق کند.</p>
        <h2>اصول استایل با رنگ مشکی</h2>
        <ul>
          <li><strong>لایه‌بندی:</strong> با ترکیب بافت‌ها و طول‌های متفاوت عمق ایجاد کنید</li>
          <li><strong>اکسسوری متالیک:</strong> طلایی یا نقره‌ای جلوه‌ای لوکس می‌دهد</li>
          <li><strong>براق و مات:</strong> تضاد در بافت پارچه به شیک‌تر شدن کمک می‌کند</li>
        </ul>
        <p>برای مهمانی‌های رسمی، یک کت مشکی با پارچه باکیفیت در کنار اکسسوری مینیمال بهترین انتخاب است.</p>
      `,
      author: 'تیم تحریریه دی تو دی',
      date: '8 دی 1403',
      category: 'راهنمای استایل',
      image: '/img/d.jpg'
    },
    '5': {
      title: 'نکات مهم در انتخاب پارچه مناسب',
      content: `
        <p>انتخاب پارچه مناسب کیفیت نهایی دوخت و راحتی پوشش را تعیین می‌کند. شناخت ویژگی‌های هر پارچه به تصمیم‌گیری بهتر کمک می‌کند.</p>
        <h2>آنچه باید بدانید</h2>
        <ul>
          <li><strong>وزن و تراکم:</strong> روی افتادگی و فرم لباس اثر می‌گذارد</li>
          <li><strong>الیاف:</strong> طبیعی، مصنوعی یا ترکیبی و اثر آن‌ها بر تنفس و دوام</li>
          <li><strong>مراقبت:</strong> شست‌وشو، اتوکشی و ماندگاری رنگ</li>
        </ul>
        <p>قبل از خرید، لمس پارچه و بررسی راهنمای شست‌وشو را فراموش نکنید.</p>
      `,
      author: 'تیم تحریریه دی تو دی',
      date: '5 دی 1403',
      category: 'راهنمای خرید',
      image: '/img/e.jpg'
    }
  };

  const article = articles[id as keyof typeof articles] || articles['1'];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <div className="mb-8">
          <Link 
            to="/" 
            className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors duration-200"
          >
            <ArrowRight className="h-5 w-5 ml-2" />
            بازگشت به صفحه اصلی
          </Link>
        </div>

        {/* Article Header */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
          <div className="relative">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-64 md:h-80 object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjE5MiIgdmlld0JveD0iMCAwIDMyMCAxOTIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMjAiIGhlaWdodD0iMTkyIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNjAgNjRMMjQwIDEyOEgxNjBMMTYwIDE5Mkw4MCAxMjhIMTYwWiIgZmlsbD0iIzlDQTNBRiIvPgo8dGV4dCB4PSIxNjAiIHk9IjE1MiIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE0IiBmaWxsPSIjNkI3MjgwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj7Yt9i52YjYqCDYp9mE2KfYsdit2YrYqTwvdGV4dD4KPC9zdmc+';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            <div className="absolute bottom-6 right-6 left-6">
              <div className="flex items-center space-x-4 space-x-reverse mb-4">
                <div className="flex items-center text-white/80 text-sm">
                  <Calendar className="h-4 w-4 ml-2" />
                  {article.date}
                </div>
                <div className="flex items-center text-white/80 text-sm">
                  <User className="h-4 w-4 ml-2" />
                  {article.author}
                </div>
                <div className="flex items-center text-white/80 text-sm">
                  <Tag className="h-4 w-4 ml-2" />
                  {article.category}
                </div>
              </div>
              <h1 className="text-2xl md:text-4xl font-bold text-white">
                {article.title}
              </h1>
            </div>
          </div>
        </div>

        {/* Article Content */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div 
            className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-ul:text-gray-700 prose-li:text-gray-700 prose-strong:text-gray-900"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
        </div>

        {/* Related Articles */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">مقالات مرتبط</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link 
              to="/article/2" 
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 overflow-hidden"
            >
              <img
                src="/img/b.jpg"
                alt="همه چیز درباره مینی اسکارف"
                className="w-full h-48 object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjE5MiIgdmlld0JveD0iMCAwIDMyMCAxOTIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMjAiIGhlaWdodD0iMTkyIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNjAgNjRMMjQwIDEyOEgxNjBMMTYwIDE5Mkw4MCAxMjhIMTYwWiIgZmlsbD0iIzlDQTNBRiIvPgo8dGV4dCB4PSIxNjAiIHk9IjE1MiIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE0IiBmaWxsPSIjNkI3MjgwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj7Yt9i52YjYqCDYp9mE2KfYsdit2YrYqTwvdGV4dD4KPC9zdmc+';
                }}
              />
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  همه چیز درباره مینی اسکارف، ترند شیک ۲۰۲۴
                </h3>
                <p className="text-sm text-gray-600">
                  سال ۲۰۲۴ سال ترندهای زیبا و شیکی است که بر اساس سلیقه و نیازهای مدرن طراحی شده‌اند...
                </p>
              </div>
            </Link>

            <Link 
              to="/article/1" 
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 overflow-hidden"
            >
              <img
                src="/img/a.jpg"
                alt="برای هر لباس چه مقدار پارچه بخرم؟"
                className="w-full h-48 object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjE5MiIgdmlld0JveD0iMCAwIDMyMCAxOTIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMjAiIGhlaWdodD0iMTkyIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNjAgNjRMMjQwIDEyOEgxNjBMMTYwIDE5Mkw4MCAxMjhIMTYwWiIgZmlsbD0iIzlDQTNBRiIvPgo8dGV4dCB4PSIxNjAiIHk9IjE1MiIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE0IiBmaWxsPSIjNkI3MjgwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj7Yt9i52YjYqCDYp9mE2KfYsdit2YrYqTwvdGV4dD4KPC9zdmc+';
                }}
              />
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  برای هر لباس چه مقدار پارچه بخرم؟
                </h3>
                <p className="text-sm text-gray-600">
                  تمام افراد با سلیقه و خوش پوشی که به مد و فشن علاقه دارند، می‌دانند که انتخاب پارچه مناسب...
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Article;
