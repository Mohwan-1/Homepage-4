import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className={`header ${isScrolled ? 'header--scrolled' : ''}`}>
      <div className="container">
        <div className="header__content">
          {/* 로고 */}
          <div className="header__logo">
            <h1
              className="logo"
              onClick={() => scrollToSection('hero')}
              role="button"
              tabIndex={0}
              aria-label="시돈띵 홈으로 가기"
            >
              시돈띵
            </h1>
          </div>

          {/* 데스크톱 네비게이션 */}
          <nav className="header__nav" aria-label="주요 메뉴">
            <ul className="nav__list">
              <li className="nav__item">
                <button
                  onClick={() => scrollToSection('services')}
                  className="nav__link"
                >
                  코칭소개
                </button>
              </li>
              <li className="nav__item">
                <button
                  onClick={() => scrollToSection('testimonials')}
                  className="nav__link"
                >
                  성공사례
                </button>
              </li>
              <li className="nav__item">
                <button
                  onClick={() => scrollToSection('pricing')}
                  className="nav__link"
                >
                  요금제
                </button>
              </li>
              <li className="nav__item">
                <button
                  onClick={() => scrollToSection('contact')}
                  className="nav__link nav__link--cta"
                >
                  문의하기
                </button>
              </li>
            </ul>
          </nav>

          {/* 모바일 햄버거 메뉴 */}
          <button
            className={`header__hamburger ${isMenuOpen ? 'header__hamburger--active' : ''}`}
            onClick={toggleMenu}
            aria-label={isMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={isMenuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        {/* 모바일 메뉴 */}
        <div className={`mobile-menu ${isMenuOpen ? 'mobile-menu--open' : ''}`}>
          <nav className="mobile-menu__nav" aria-label="모바일 메뉴">
            <ul className="mobile-menu__list">
              <li className="mobile-menu__item">
                <button
                  onClick={() => scrollToSection('services')}
                  className="mobile-menu__link"
                >
                  📚 코칭소개
                </button>
              </li>
              <li className="mobile-menu__item">
                <button
                  onClick={() => scrollToSection('testimonials')}
                  className="mobile-menu__link"
                >
                  🏆 성공사례
                </button>
              </li>
              <li className="mobile-menu__item">
                <button
                  onClick={() => scrollToSection('pricing')}
                  className="mobile-menu__link"
                >
                  💰 요금제
                </button>
              </li>
              <li className="mobile-menu__item">
                <button
                  onClick={() => scrollToSection('contact')}
                  className="mobile-menu__link mobile-menu__link--cta"
                >
                  💬 문의하기
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      {/* 모바일 메뉴 백드롭 */}
      {isMenuOpen && (
        <div
          className="mobile-menu__backdrop"
          onClick={() => setIsMenuOpen(false)}
          aria-hidden="true"
        ></div>
      )}
    </header>
  );
};

export default Header;