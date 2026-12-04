'use client';

import { useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ModalForm from '../../components/ModalForm';
import BackToTop from '../../components/BackToTop';
import WorkShowcase from '../../components/WorkShowcase';

export default function WorkPage() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Header onContactClick={() => setOpen(true)} />

      <main id="top">
        <WorkShowcase />
      </main>

      <Footer />
      <ModalForm open={open} onClose={() => setOpen(false)} />
      <BackToTop />
    </>
  );
}