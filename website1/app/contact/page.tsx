"use client"
import React from 'react';

// Import your standard layout components
import NavBarSection from '@/components/NavBarSection';
import FooterSection from '@/components/FooterSection';

// Import the new contact page component
import ContactPageSection from '@/components/pages/ContactPageSection';

export default function Contact() {
  return (
    <main>
      <NavBarSection />
      <ContactPageSection />
      <FooterSection />
    </main>
  );
}