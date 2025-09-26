import React from 'react';
import './Hero.css';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTestimonials = () => {
    const element = document.getElementById('testimonials');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero">
      <div className="hero__background">
        <div className="hero__overlay"></div>
      </div>

      <div className="container">
        <div className="hero__content animate-fadeInUp">
          {/* 메인 카피 */}
          <h1 className="hero__title">
            <span className="hero__title-highlight">유튜브로 제2의 인생</span>을<br />
            시작하세요
          </h1>

          {/* 서브 카피 */}
          <p className="hero__subtitle">
            40년 인생경험이 바로 콘텐츠입니다.<br />
            <strong>시돈띵</strong>과 함께 유튜브 수익화까지!
          </p>

          {/* 주요 혜택 포인트 */}
          <div className="hero__benefits">
            <div className="hero__benefit">
              <span className="hero__benefit-icon">🎬</span>
              <span className="hero__benefit-text">스마트폰으로 쉽게 시작</span>
            </div>
            <div className="hero__benefit">
              <span className="hero__benefit-icon">💰</span>
              <span className="hero__benefit-text">수익화까지 체계적 코칭</span>
            </div>
            <div className="hero__benefit">
              <span className="hero__benefit-icon">👥</span>
              <span className="hero__benefit-text">1:1 맞춤 멘토링</span>
            </div>
          </div>

          {/* CTA 버튼들 */}
          <div className="hero__cta">
            <button
              onClick={scrollToContact}
              className="btn btn-primary btn-large hero__cta-primary animate-pulse"
            >
              💬 무료 상담 받기
            </button>
            <button
              onClick={scrollToTestimonials}
              className="btn btn-secondary btn-large hero__cta-secondary"
            >
              🏆 성공사례 보기
            </button>
          </div>

          {/* 신뢰도 지표 */}
          <div className="hero__trust">
            <div className="hero__trust-item">
              <span className="hero__trust-number">1,200+</span>
              <span className="hero__trust-label">성공한 시니어</span>
            </div>
            <div className="hero__trust-item">
              <span className="hero__trust-number">평균 월 80만원</span>
              <span className="hero__trust-label">수익 달성</span>
            </div>
            <div className="hero__trust-item">
              <span className="hero__trust-number">98%</span>
              <span className="hero__trust-label">만족도</span>
            </div>
          </div>
        </div>
      </div>

      {/* 스크롤 유도 화살표 */}
      <div className="hero__scroll-indicator">
        <div className="hero__scroll-arrow"></div>
        <span className="hero__scroll-text">아래로 스크롤해서 더 알아보세요</span>
      </div>
    </section>
  );
};

export default Hero;