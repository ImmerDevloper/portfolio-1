"use client";
import React from 'react';
import Header from '@/components/sections/Header';
import Hero from '@/components/sections/Hero';
import Profile from '@/components/sections/Profile';
import Socials from '@/components/sections/Socials';
import About from '@/components/sections/About';
import GithubStats from '@/components/sections/GithubStats';
import Stack from '@/components/sections/Stack';
import FeaturedPosts from '@/components/sections/FeaturedPosts';
import Experience from '@/components/sections/Experience';

import Projects from '@/components/sections/Projects';
import Footer from '@/components/sections/Footer';
import Separator from '@/components/ui/Separator';

export default function Home() {
  return (
    <div className="min-h-screen scroll-smooth bg-black text-zinc-400 font-mono selection:bg-zinc-800 selection:text-white">
      <Header />
      <Separator />
      <Hero />
      <Separator />
      <Profile />
      <Separator />
      <Socials />
      <Separator />
      <About />
      <Separator />
      <Stack />
      <Separator />
      <FeaturedPosts />
      <Separator />
      
      <Footer />
    </div>
  );
}
"{<GithubStats />}"