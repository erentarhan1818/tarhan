import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from '@/pages/Landing';
import Projects from '@/pages/Projects';
import About from '@/pages/About';
import { Toaster } from "@/components/ui/sonner";

function App() {
  return (
    <div className="App font-sans text-foreground bg-background min-h-screen">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="bottom-right" theme="dark" />
    </div>
  );
}

export default App;
