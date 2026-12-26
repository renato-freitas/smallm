import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { CopilotKit } from "@copilotkit/react-core/v2";
import "./globals.css";
import { Suspense } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SMaLLM",
  description: "Semiautomatic Mashup Generation",
};

export default function RootLayout({ children, }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Suspense fallback={null}>
          {children}
        </Suspense>
      </body>
    </html >
  )
}


// export default function RootLayout({ children }: LayoutProps<"/">) {
//   return (
//     <html
//       lang="en"
//       className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
//     >
//       <body className="min-h-full flex flex-col">
//         {/* <CopilotKit runtimeUrl="/api/copilotkit"> */}
//         {/* <Suspense fallback={null}> */}

//         {/* <CopilotKit runtimeUrl="http://localhost:8000/simple-review-flow" publicApiKey=""> */}
//         {/* <CopilotKit runtimeUrl="/api/copilotkit"> */}
//         {children}
//         {/* </CopilotKit> */}
//         {/* </Suspense> */}
//       </body>
//     </html>
//   );
// }
