/**
 * Services menu in the desktop header.
 * Opens on hover, click or keyboard. The links are always in the page, so
 * search engines can follow them.
 */

import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { buildServices, setupServices, servicePath } from '../../data/services';

const ServicesMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const closeOutside = (e) => {
      if (!menuRef.current?.contains(e.target)) setIsOpen(false);
    };
    const closeOnEscape = (e) => {
      if (e.key !== 'Escape') return;
      setIsOpen(false);
      menuRef.current?.querySelector('button')?.focus();
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [isOpen]);

  const onMouse = (open) => (e) => {
    if (e.pointerType === 'mouse') setIsOpen(open);
  };

  // With a mouse the menu is already open from the hover, so a click keeps it open
  const onClick = (e) => {
    const byMouse = e.nativeEvent.pointerType === 'mouse';
    setIsOpen((open) => byMouse || !open);
  };

  const group = (title, items) => (
    <div>
      <p className="services-menu__title">{title}</p>
      <ul>
        {items.map((service) => (
          <li key={service.slug}>
            <Link to={servicePath(service.slug)} onClick={() => setIsOpen(false)}>
              {service.footerLabel}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div
      ref={menuRef}
      className={`services-menu ${isOpen ? 'is-open' : ''}`}
      onPointerEnter={onMouse(true)}
      onPointerLeave={onMouse(false)}
    >
      <button
        type="button"
        className="header-nav-link services-menu__button"
        aria-expanded={isOpen}
        aria-controls="services-menu-panel"
        onClick={onClick}
      >
        Services
        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
          <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      <div className="services-menu__panel" id="services-menu-panel">
        <div className="services-menu__box">
          {group('We build', buildServices)}
          {group('We set up', setupServices)}
        </div>
      </div>
    </div>
  );
};

export default ServicesMenu;
