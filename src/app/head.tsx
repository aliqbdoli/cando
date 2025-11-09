// app/head.tsx
export default function Head() {
  return (
    <>
      <title>خرید چمدان میکاپ و صندلی میکاپ آرتیست | کندومارت</title>
      <meta name="description" content="فروشگاه تخصصی لوازم و اکسسوری میکاپ برای میکاپ آرتیست‌ها" />
      
      {/* Preload فونت‌ها */}
      <link
        rel="preload"
        href="/fonts/Shabnam.ttf"
        as="font"
        type="font/ttf"
        crossOrigin="anonymous"
      />
      <link
        rel="preload"
        href="/fonts/Iraniansans.ttf"
        as="font"
        type="font/ttf"
        crossOrigin="anonymous"
      />
      <link
        rel="preload"
        href="/fonts/Yekan.ttf"
        as="font"
        type="font/ttf"
        crossOrigin="anonymous"
      />
      {/* سایر متاها، لینک‌ها و موارد head */}
    </>
  );
}
