
export default function RootLayout({
  children,
  analys,
  notifi,
  user

}: Readonly<{
  children: React.ReactNode;
  analys: React.ReactNode;
  notifi: React.ReactNode;
  user: React.ReactNode;
}>) {
  return (
    <>
      {children}
        {analys}
        {notifi}
        {user}
    
    </>
    
        
    
      
  );
}