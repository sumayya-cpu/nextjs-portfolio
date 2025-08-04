import { Outfit as OutfitFont, Ovo as OvoFont, Poppins as PoppinsFont } from "next/font/google";
import "./globals.css";
import { Providers } from "./Providers";
import { CursorProvider } from "./context/CursorContext";
import CustomCursor from "./components/CustomCursor";

const Outfit = OutfitFont({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const Poppins = PoppinsFont({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const Ovo = OvoFont({ subsets: ["latin"], weight: ["400"] });

export const metadata = {
  title: "Portfolio - Sumayya",
  description: "",
};

export default function RootLayout({ children }) {
  
  return (
    <html lang="en" className="scroll-smooth">
      <CursorProvider>
        <body className={`${Outfit.className} ${Ovo.className} antialiased leading-8 overflow-x-hidden dark:bg-darkTheme dark:text-white bg-lightHover`}>
          <Providers>{children}</Providers>
          <CustomCursor />
        </body>
      </CursorProvider>
    </html>
  );
}
