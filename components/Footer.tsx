import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-deep py-8 border-t border-brand-primary/20 text-center">
      <p className="text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Fanny Automation & AI. Diseñado con eficiencia y código limpio.
      </p>
    </footer>
  );
};

export default Footer;