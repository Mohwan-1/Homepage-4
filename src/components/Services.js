import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    {
      id: 1,
      icon: '🎬',
      title: '기초부터 차근차근',
      subtitle: '스마트폰 하나로 시작하는 유튜브 제작 A to Z',
      features: [
        '채널 개설부터 첫 영상 업로드까지',
        '중장년층 맞춤 쉬운 설명',
        '스마트폰 촬영 및 편집 노하우',
        '유튜브 기본 기능 완전 정복'
      ],
      color: 'var(--primary-color)'
    },
    {
      id: 2,
      icon: '💰',
      title: '수익화 전략 코칭',
      subtitle: '구독자 1000명, 수익화까지 체계적 로드맵',
      features: [
        '광고 수익, 후원, 제품 판매까지',
        '실제 성공 사례 기반 노하우',
        '채널 성장 전략 및 분석',
        '수익 다각화 방법론'
      ],
      color: 'var(--secondary-color)'
    },
    {
      id: 3,
      icon: '👥',
      title: '1:1 맞춤 멘토링',
      subtitle: '개인별 관심사와 경험을 활용한 콘텐츠 발굴',
      features: [
        '요리, 원예, 여행, 육아 등 시니어 특화 주제',
        '지속적인 채널 관리 지원',
        '개인별 콘텐츠 기획 및 제작 가이드',
        '정기적인 피드백과 개선 방안'
      ],
      color: 'var(--accent-color)'
    }
  ];

  return (
    <section id="services" className="services section">
      <div className="container">
        <div className="services__header">
          <h2 className="section-title animate-fadeInUp">
            시돈띵의 <span className="highlight">3단계 코칭 시스템</span>
          </h2>
          <p className="services__subtitle animate-fadeInUp">
            초보자도 쉽게 따라할 수 있는 체계적인 유튜브 성공 로드맵
          </p>
        </div>

        <div className="services__grid">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`service-card animate-fadeInUp`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="service-card__header">
                <div
                  className="service-card__icon"
                  style={{ backgroundColor: service.color }}
                >
                  {service.icon}
                </div>
                <div className="service-card__title-group">
                  <h3 className="service-card__title">{service.title}</h3>
                  <p className="service-card__subtitle">{service.subtitle}</p>
                </div>
              </div>

              <ul className="service-card__features">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="service-card__feature">
                    <span className="service-card__feature-icon">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="service-card__footer">
                <span className="service-card__step">
                  STEP {service.id}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* 프로세스 흐름도 */}
        <div className="services__process">
          <div className="process__line"></div>
          <div className="process__steps">
            <div className="process__step">
              <div className="process__step-number">1</div>
              <div className="process__step-text">기초 학습</div>
            </div>
            <div className="process__arrow">→</div>
            <div className="process__step">
              <div className="process__step-number">2</div>
              <div className="process__step-text">수익화 준비</div>
            </div>
            <div className="process__arrow">→</div>
            <div className="process__step">
              <div className="process__step-number">3</div>
              <div className="process__step-text">맞춤 코칭</div>
            </div>
          </div>
        </div>

        {/* 추가 혜택 섹션 */}
        <div className="services__benefits">
          <div className="benefits__card">
            <h3 className="benefits__title">
              <span className="benefits__icon">🎁</span>
              추가 혜택
            </h3>
            <div className="benefits__list">
              <div className="benefit__item">
                <span className="benefit__check">✅</span>
                <span>월 2회 온라인 그룹 세미나</span>
              </div>
              <div className="benefit__item">
                <span className="benefit__check">✅</span>
                <span>시니어 유튜버 커뮤니티 참여</span>
              </div>
              <div className="benefit__item">
                <span className="benefit__check">✅</span>
                <span>24시간 카카오톡 Q&A 지원</span>
              </div>
              <div className="benefit__item">
                <span className="benefit__check">✅</span>
                <span>성공 시까지 무제한 재수강</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;