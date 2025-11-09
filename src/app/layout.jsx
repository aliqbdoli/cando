
import '@/styles/globals.css';
import FooterComponent from './components/footer';
import HamburgerMenu from './components/header';
import Script from 'next/script';



export const metadata = {
    title: '  کندومارت | چمدان ',
    description: 'چمدان میکاپ حرفه ای که به میز تاشو تبدیل میشود ! اصل و وارداتی . با بهترین قیمت و سریع ترین ارسال در ایران',

    icons: {
        icon: "/favicon.ico",   // دسکتاپ
        shortcut: "/favicon-32x32.png", // برای مرورگرها
        apple: "/apple-touch-icon.png", // iPhone / iPad
    },
    manifest: "/site.webmanifest",  // Android / PWA
};

const RootLayout = ({ children }) => {
    return (

        <html lang="en">
            <head>
  
            </head>

            <body>
                <header>

                    <HamburgerMenu />

                </header>
                <div className=' min-h-screen bg-white text-black font-bold text-center'>

                    <br />
                    {children}

                </div>
                <FooterComponent />

                 {/* ✅ بهینه‌شده و بدون reflow در render */}
        <Script
          id="clarity-script"
          strategy="afterInteractive" // یعنی بعد از اینکه صفحه کامل بالا اومد
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/trintrxwlk";
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "trintrxwlk");
            `,
          }}
        />
            </body>
        </html>
    );
}
export default RootLayout;