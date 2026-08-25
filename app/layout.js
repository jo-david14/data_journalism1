import "./globals.css";

export const metadata = {
  title: "Riz sénégalais : la promesse de 2029 tient-elle la route ?",
  description:
    "Une enquête de datajournalisme sur la filière du riz et l'autosuffisance alimentaire au Sénégal.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        {children}
      </body>
    </html>
  );
}