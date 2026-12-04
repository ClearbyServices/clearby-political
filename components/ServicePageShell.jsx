'use client';

import { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import ModalForm from './ModalForm';
import BackToTop from './BackToTop';

export default function ServicePageShell({ children, defaultService }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Header onContactClick={() => setOpen(true)} />
      {children}
      <Footer />
      <ModalForm
        open={open}
        onClose={() => setOpen(false)}
        defaultService={defaultService}
      />
      <BackToTop />
    </>
  );
}