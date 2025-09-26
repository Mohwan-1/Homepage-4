import React, { useState } from 'react';
import './AccessibilityTools.css';

const AccessibilityTools = ({ fontSize, setFontSize }) => {
  const [isOpen, setIsOpen] = useState(false);

  const fontSizes = [
    { key: 'small', label: '작게', icon: 'A' },
    { key: 'medium', label: '보통', icon: 'A' },
    { key: 'large', label: '크게', icon: 'A' }
  ];

  const togglePanel = () => {
    setIsOpen(!isOpen);
  };

  const handleFontSizeChange = (size) => {
    setFontSize(size);
    localStorage.setItem('sidonthing-font-size', size);
  };

  // 페이지 로드 시 저장된 폰트 크기 불러오기
  React.useEffect(() => {
    const savedFontSize = localStorage.getItem('sidonthing-font-size');
    if (savedFontSize) {
      setFontSize(savedFontSize);
    }
  }, [setFontSize]);

  return (
    <div className="accessibility-tools">
      <button
        className={`accessibility-tools__toggle ${isOpen ? 'accessibility-tools__toggle--active' : ''}`}
        onClick={togglePanel}
        aria-label="접근성 도구 열기"
        aria-expanded={isOpen}
      >
        <span className="toggle-icon">⚙️</span>
        <span className="toggle-text">접근성</span>
      </button>

      <div className={`accessibility-tools__panel ${isOpen ? 'accessibility-tools__panel--open' : ''}`}>
        <div className="panel__header">
          <h3 className="panel__title">
            <span className="panel__icon">👁️</span>
            접근성 설정
          </h3>
          <button
            className="panel__close"
            onClick={() => setIsOpen(false)}
            aria-label="닫기"
          >
            ×
          </button>
        </div>

        <div className="panel__content">
          <div className="setting-group">
            <h4 className="setting-group__title">
              <span className="setting-icon">🔤</span>
              글자 크기
            </h4>
            <div className="font-size-controls">
              {fontSizes.map((size) => (
                <button
                  key={size.key}
                  className={`font-size-btn ${
                    fontSize === size.key ? 'font-size-btn--active' : ''
                  } font-size-btn--${size.key}`}
                  onClick={() => handleFontSizeChange(size.key)}
                  aria-label={`글자 크기 ${size.label}로 변경`}
                >
                  <span className="font-size-icon">{size.icon}</span>
                  <span className="font-size-label">{size.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="setting-group">
            <h4 className="setting-group__title">
              <span className="setting-icon">📞</span>
              빠른 연락
            </h4>
            <div className="quick-actions">
              <a 
                href="tel:02-1234-5678" 
                className="quick-action"
                aria-label="전화로 상담하기"
              >
                <span className="quick-action__icon">📞</span>
                <span className="quick-action__text">전화 상담</span>
              </a>
              <a 
                href="#contact" 
                className="quick-action"
                onClick={() => {
                  const element = document.getElementById('contact');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                  setIsOpen(false);
                }}
                aria-label="상담 신청하러 가기"
              >
                <span className="quick-action__icon">📝</span>
                <span className="quick-action__text">상담 신청</span>
              </a>
            </div>
          </div>

          <div className="setting-group">
            <p className="accessibility-note">
              호국 정보통신보조기기인 시각장애인을 위한<br />
              웹 접근성 지침을 준수합니다.
            </p>
          </div>
        </div>
      </div>

      {/* 백드롭 */}
      {isOpen && (
        <div
          className="accessibility-tools__backdrop"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        ></div>
      )}
    </div>
  );
};

export default AccessibilityTools;