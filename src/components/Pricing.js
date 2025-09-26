import React from 'react';
import './Pricing.css';

const Pricing = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const plans = [
    {
      id: 'basic',
      name: '기초 코칭',
      price: '무료',
      icon: '🆓',
      popular: false,
      features: [
        '유튜브 기초 가이드북',
        '온라인 세미나 참여 (월 1회)',
        '카카오톡 Q&A 지원',
        '시니어 커뮤니티 참여',
        '기본 촬영 가이드'
      ],
      buttonText: '무료 체험하기',
      buttonClass: 'btn-secondary'
    },
    {
      id: 'premium',
      name: '프리미엄 코칭',
      price: '월 19만원',
      icon: '🏆',
      popular: true,
      features: [
        '1:1 개인 코칭 (월 4회)',
        '영상 제작 실습 지원',
        '수익화 전략 컨설팅',
        '24시간 카톡 상담',
        '성공 시까지 무제한 지원',
        '개인별 맞춤 콘텐츠 기획',
        '월 2회 오프라인 모임',
        '성공 사례 분석 리포트'
      ],
      buttonText: '프리미엄 시작하기',
      buttonClass: 'btn-primary'
    }
  ];

  return (
    <section id="pricing" className="pricing section">
      <div className="container">
        <div className="pricing__header">
          <h2 className="section-title animate-fadeInUp">
            <span className="highlight">합리적인 요금</span>으로 시작하세요
          </h2>
          <p className="pricing__subtitle animate-fadeInUp">
            무료 체험부터 시작해서 성공까지 함께합니다
          </p>
        </div>

        <div className="pricing__plans">
          {plans.map((plan, index) => (
            <div
              key={plan.id}
              className={`pricing-card ${
                plan.popular ? 'pricing-card--popular' : ''
              } animate-fadeInUp`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {plan.popular && (
                <div className="pricing-card__badge">
                  <span>🔥 가장 인기</span>
                </div>
              )}

              <div className="pricing-card__header">
                <div className="pricing-card__icon">{plan.icon}</div>
                <h3 className="pricing-card__name">{plan.name}</h3>
                <div className="pricing-card__price">
                  <span className="price__amount">{plan.price}</span>
                  {plan.id === 'premium' && (
                    <span className="price__period">/ 월</span>
                  )}
                </div>
              </div>

              <ul className="pricing-card__features">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="feature">
                    <span className="feature__icon">✅</span>
                    <span className="feature__text">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={scrollToContact}
                className={`btn btn-large pricing-card__button ${
                  plan.buttonClass
                }`}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>

        {/* 추가 안내 */}
        <div className="pricing__notice">
          <div className="notice__card">
            <h3 className="notice__title">
              <span className="notice__icon">💡</span>
              안심하고 시작하세요!
            </h3>
            <div className="notice__content">
              <div className="notice__item">
                <span className="notice__check">✅</span>
                <span>7일 무료 체험 가능</span>
              </div>
              <div className="notice__item">
                <span className="notice__check">✅</span>
                <span>언제든 해지 가능</span>
              </div>
              <div className="notice__item">
                <span className="notice__check">✅</span>
                <span>첫 달 50% 할인 (신규 회원)</span>
              </div>
              <div className="notice__item">
                <span className="notice__check">✅</span>
                <span>성공 보장제 (6개월 무성과시 전액 환불)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;