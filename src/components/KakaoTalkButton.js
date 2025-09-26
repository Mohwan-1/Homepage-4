import React, { useState, useEffect } from 'react';
import './KakaoTalkButton.css';

const KakaoTalkButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // 케러셔 비시언 후 1초 후에 보이기 시작
    const timer = setTimeout(() => {
      setIsVisible(true);
      
      // 3초 후에 툴팁 보여주기
      setTimeout(() => {
        setShowTooltip(true);
        
        // 5초 후에 툴팁 숨기기
        setTimeout(() => {
          setShowTooltip(false);
        }, 5000);
      }, 3000);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleClick = () => {
    // 실제로는 카카오톡 채널로 이동
    // window.open('https://pf.kakao.com/_xxxxxxxx/chat', '_blank');
    
    // 데모용으로 알리미 표시
    alert('카카오톡 상담으로 연결됩니다!\n실제 서비스에서는 카카오톡 채널로 이동합니다.');
  };

  if (!isVisible) return null;

  return (
    <div className="kakao-talk-button">
      {/* 툴팁 */}
      <div className={`kakao-tooltip ${showTooltip ? 'kakao-tooltip--visible' : ''}`}>
        <div className="tooltip__content">
          <p className="tooltip__text">
            👋 기기한 점이 있으시거나<br />
            도움이 필요하시면<br />
            언제든 카카오톡으로 연락주세요!
          </p>
          <div className="tooltip__cta">
            <strong>💬 무료 상담 가능</strong>
          </div>
        </div>
        <div className="tooltip__arrow"></div>
      </div>

      {/* 메인 버튼 */}
      <button
        className="kakao-button"
        onClick={handleClick}
        aria-label="카카오톡으로 상담하기"
      >
        <div className="button__icon">
          <svg viewBox="0 0 24 24" className="kakao-icon">
            <path 
              fill="currentColor" 
              d="M12 2C6.477 2 2 5.581 2 10c0 2.804 1.868 5.263 4.666 6.733L6 20.5a.5.5 0 00.8.4l4.4-3.2c.266.016.533.025.8.025 5.523 0 10-3.581 10-8S17.523 2 12 2z"
            />
          </svg>
        </div>
        <div className="button__text">
          <span className="button__main">KakaoTalk</span>
          <span className="button__sub">상담하기</span>
        </div>
      </button>

      {/* 애니메이션 이팩트 */}
      <div className="kakao-button__effect"></div>
    </div>
  );
};

export default KakaoTalkButton;