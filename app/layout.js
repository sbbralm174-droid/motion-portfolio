import { Inter } from 'next/font/google';
import './globals.css';
import AnimatedCursor from '@/components/AnimatedCursor';
import MotionCanvas from '@/components/MotionCanvas';
import AudioContext from '@/components/AudioContext';
import WorldTransition from '@/components/WorldTransition';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Living Portfolio',
  description: 'An experimental motion-driven experience',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-black text-white overflow-hidden`}>
        {/* <AudioContext /> */}
        <AnimatedCursor />
        <MotionCanvas />
        <WorldTransition />
        <div id="world-container" className="relative z-10">
          {children}
        </div>
        <div id="portal-root"></div>
      </body>
    </html>
  );
}