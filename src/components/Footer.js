import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        {/* 메인 푸터 콘텐츠 */}
        <div className="footer__main">
          {/* 브랜드 정보 */}
          <div className="footer__brand">
            <h3 className="footer__logo">시돈띵</h3>
            <p className="footer__tagline">
              시니어의 새로운 도전을 응원합니다
            </p>
            <div className="footer__contact-quick">
              <p>📞 02-1234-5678</p>
              <p>📧 hello@sidonthing.co.kr</p>
            </div>
          </div>

          {/* 서비스 링크 */}
          <div className="footer__links">
            <h4 className="footer__links-title">서비스</h4>
            <ul className="footer__links-list">
              <li><a href="#services">코칭소개</a></li>
              <li><a href="#testimonials">성공사례</a></li>
              <li><a href="#pricing">요금제</a></li>
              <li><a href="#contact">문의하기</a></li>
            </ul>
          </div>

          {/* 소셜 링크 */}
          <div className="footer__social">
            <h4 className="footer__links-title">SNS 팔로우</h4>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="유튜브">
                <span className="social-icon">📺</span>
                <span>시돈띵TV</span>
              </a>
              <a href="#" className="social-link" aria-label="인스타그램">
                <span className="social-icon">📱</span>
                <span>@sidonthing_official</span>
              </a>
              <a href="#" className="social-link" aria-label="네이버 블로그">
                <span className="social-icon">📰</span>
                <span>네이버 블로그</span>
              </a>
              <a href="#" className="social-link" aria-label="카카오톡">
                <span className="social-icon">💬</span>
                <span>@시돈띵코칭</span>
              </a>
            </div>
          </div>

          {/* 회사 정보 */}
          <div className="footer__company">
            <h4 className="footer__links-title">회사 정보</h4>
            <div className="company-info">
              <p><strong>시돈띵 코칭센터</strong></p>
              <p>대표: 김○○</p>
              <p>사업자등록번호: 123-45-67890</p>
              <p>주소: 서울시 강남구 테헤란로 123, 4층</p>
            </div>
          </div>
        </div>

        {/* 하단 법적 정보 */}
        <div className="footer__bottom">
          <div className="footer__legal">
            <a href="#" className="legal-link">이용약관</a>
            <span className="legal-divider">|</span>
            <a href="#" className="legal-link">개인정보처리방침</a>
            <span className="legal-divider">|</span>
            <a href="#" className="legal-link">환불정책</a>
          </div>
          <div className="footer__copyright">
            <p>&copy; {currentYear} 시돈띵 코칭센터. All rights reserved.</p>
          </div>
        </div>
      </div>

      {/* 배경 장식 */}
      <div className="footer__decoration">
        <div className="decoration-circle decoration-circle--1"></div>
        <div className="decoration-circle decoration-circle--2"></div>
        <div className="decoration-circle decoration-circle--3"></div>
      </div>
    </footer>
  );
};

export default Footer;