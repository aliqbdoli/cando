import BannerCarousel from './components/banner';
import Category from "./components/category";



export const metadata = {
    title: "خرید چمدان میکاپ و صندلی میکاپ آرتیست | لوازم آرایشی اورجینال و اصل | کندومارت",
    description:
        " کندومارت تخصصی‌ترین فروشگاه لوازم و اکسسوری میکاپ مخصوص میکاپ آرتیست‌هاست. خرید چمدان میکاپ حرفه‌ای، صندلی قابل حمل، تجهیزات گریم و ابزار تخصصی با بهترین کیفیت و قیمت | ارسال سریع و تضمین اصالت.",
    keywords: [
        "چمدان میکاپ",
        "صندلی میکاپ آرتیست",
        "اکسسوری میکاپ",
        "لوازم آرایش اصل",
        "میکاپ آرتیست",
        "چمدان گریم",
        "صندلی گریم",
        "ابزار آرایش تخصصی",
        "خرید لوازم میکاپ",
        "کندومارت",
        "محصولات madebymitchell",
        "صندلی تاشو میکاپ و گریم"
    ],
    openGraph: {
        title: "خرید چمدان میکاپ و صندلی میکاپ | کندومارت",
        description:
            "فروشگاه کندومارت ارائه‌دهنده تخصصی‌ترین اکسسوری‌ها و تجهیزات میکاپ برای میکاپ آرتیست‌ها — از چمدان حرفه‌ای میکاپ تا صندلی قابل حمل با طراحی لوکس و کیفیت جهانی.",
        url: "https://candomart.com",
        siteName: "Candomart",
        locale: "fa_IR",
        type: "website",
    },
    alternates: {
        canonical: "https://candomart.com",
    },
    images: [
        {
            url: "https://candomart.com/images/candomart_logo.avif",
            width: 800,
            height: 600,
            alt: "Candomart Logo",
        },
    ],
    alternates: {
        canonical: "https://candomart.com",
        languages: {
            "fa-IR": "https://candomart.com",
        },
    },


};

const getData = async () => {
    const res = await fetch("https://fakestoreapi.com/products", {
        next: { revalidate: 60 },
    });
    return res.json();
};

const HomePage = async () => {
    const data = await getData();

    return (
        <>
            <h1 className="sr-only">
                چمدان میکاپ - صندلی گریم - کیف آرایشی چرخ دار - صندلی میکاپ - ترولی میکاپ - صندلی تاشو گریم صندلی تاشو میکاپ| کندومارت
            </h1>

            <BannerCarousel />

            <div className="text-center py-10 bg-gradient-to-t from-white via-[#fafafa] to-transparent">
                <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800">
                    زیبایی اتفاقی نیست، انتخاب توست.
                </h2>
                <p className="mt-3 text-gray-500">
                    برای اونایی که زیبایی، کارشونه نه تفریحشون.                </p>
            </div>
            <div className="bg-[#f4f4f4] p-4">
                <Category />
            </div>
            <section className="max-w-4xl mx-auto px-4 py-10 text-gray-700 leading-relaxed">
                <h2 className="text-2xl font-bold mb-4">درباره کندومارت</h2>
                <p>
                    کندومارت فروشگاهی تخصصی در زمینه لوازم و اکسسوری میکاپ برای میکاپ‌آرتیست‌هاست.
                    ما چمدان‌های حرفه‌ای میکاپ، صندلی‌های تاشو مخصوص گریم و انواع ابزارهای تخصصی آرایش را با تضمین اصالت کالا عرضه می‌کنیم.
                </p>

            </section>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Store",
                        name: "کندومارت",
                        url: "https://candomart.com",
                        description:
                            "فروشگاه تخصصی لوازم و اکسسوری میکاپ برای میکاپ آرتیست‌ها",
                        sameAs: [
                            "https://www.instagram.com/candomart",
                            "https://t.me/candomart",
                        ],
                        logo: "https://candomart.com/images/candomart_logo.avif",
                    }),
                }}
            />
        </>

    );
};

export default HomePage;
