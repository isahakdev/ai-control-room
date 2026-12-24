import './globals.css';
export const metadata={title:'AI Control Room | এআই কন্ট্রোল রুম',description:'An interactive control-room explainer of the AI safety and agent-governance updates of 22–24 December 2026, with sources.'};
export const viewport={themeColor:[{media:'(prefers-color-scheme: dark)',color:'#05080f'},{media:'(prefers-color-scheme: light)',color:'#f4f6f9'}]};
// Set the theme before first paint so dark mode never flashes white / light sections.
const themeInit=`try{var t=localStorage.getItem('acr-theme-v2');document.documentElement.dataset.theme=(t==='light'?'light':'dark');}catch(e){document.documentElement.dataset.theme='dark';}`;
export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en" data-theme="dark" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{__html:themeInit}}/></head>
    <body>{children}</body>
  </html>;
}
