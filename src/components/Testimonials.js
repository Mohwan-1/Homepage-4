import React, { useState, useEffect } from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      id: 1,
      name: '김영숙',
      age: 58,
      channel: '요리',
      rating: 5,
      content: '손자 이유식 만드는 영상으로 시작해서 지금 구독자 5만명! 용돈도 벌고 재미도 있어요. 시돈띵 덕분에 제2의 전성기를 만났어요.',
      achievement: '구독자 5만명 달성',
      monthlyIncome: '월 120만원',
      avatar: '👵',
      beforeAfter: {
        before: '완전 초보',
        after: '인기 요리 유튜버'
      }
    },
    {
      id: 2,
      name: '박상철',
      age: 62,
      channel: '목공',
      rating: 5,
      content: '퇴직 후 취미로 하던 목공을 영상으로... 이제 월 100만원 수익이 나와요! 나이가 많다고 포기할 필요 없다는 걸 깨달았습니다.',
      achievement: '구독자 3만명 달성',
      monthlyIncome: '월 100만원',
      avatar: '👨‍🦳',
      beforeAfter: {
        before: '퇴직 후 무료함',
        after: '목공 전문 유튜버'
      }
    },
    {
      id: 3,
      name: '최미경',
      age: 45,
      channel: '육아',
      rating: 5,
      content: '아이 키우는 노하우를 나누다가 협찬까지! 시돈띵 덕분에 새로운 꿈을 찾았어요. 이제는 다른 엄마들에게도 도움이 되고 있어요.',
      achievement: '협찬 계약 10건',
      monthlyIncome: '월 80만원',
      avatar: '👩',
      beforeAfter: {
        before: '평범한 주부',
        after: '육아 인플루언서'
      }
    },
    {
      id: 4,
      name: '이정호',
      age: 55,
      channel: '원예',
      rating: 5,
      content: '베란다 텃밭 가꾸는 영상이 이렇게 인기를 끌 줄 몰랐어요. 시니어들에게도 충분히 기회가 있다는 걸 증명하고 싶었는데 성공했네요!',
      achievement: '구독자 8만명 달성',
      monthlyIncome: '월 150만원',
      avatar: '👨‍🌾',
      beforeAfter: {
        before: '취미 원예',
        after: '원예 전문가'
      }
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, currentSlide]);

  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(true);

  return (
    <section id="testimonials" className="testimonials section">
      <div className="container">
        <div className="testimonials__header">
          <h2 className="section-title animate-fadeInUp">
            <span className="highlight">실제 성공사례</span>를 확인해보세요
          </h2>
          <p className="testimonials__subtitle animate-fadeInUp">
            시돈띵과 함께 꿈을 현실로 만든 시니어 유튜버들의 이야기
          </p>
        </div>

        <div
          className="testimonials__carousel"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className="carousel__container">
            <button
              className="carousel__btn carousel__btn--prev"
              onClick={prevSlide}
              aria-label="이전 후기"
            >
              ‹
            </button>

            <div className="carousel__track">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className={`testimonial-card ${
                    index === currentSlide ? 'testimonial-card--active' : ''
                  }`}
                  style={{
                    transform: `translateX(-${currentSlide * 100}%)`,
                    opacity: index === currentSlide ? 1 : 0.7
                  }}
                >
                  <div className="testimonial-card__content">
                    {/* 별점 */}
                    <div className="testimonial-card__rating">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <span key={i} className="star">⭐</span>
                      ))}
                    </div>

                    {/* 후기 내용 */}
                    <blockquote className="testimonial-card__quote">
                      "{testimonial.content}"
                    </blockquote>

                    {/* 프로필 정보 */}
                    <div className="testimonial-card__profile">
                      <div className="profile__avatar">
                        {testimonial.avatar}
                      </div>
                      <div className="profile__info">
                        <h4 className="profile__name">
                          {testimonial.name}님 ({testimonial.age}세)
                        </h4>
                        <p className="profile__channel">
                          {testimonial.channel} 채널 운영
                        </p>
                      </div>
                    </div>

                    {/* 성과 지표 */}
                    <div className="testimonial-card__achievements">
                      <div className="achievement">
                        <span className="achievement__icon">🎯</span>
                        <span className="achievement__text">{testimonial.achievement}</span>
                      </div>
                      <div className="achievement">
                        <span className="achievement__icon">💰</span>
                        <span className="achievement__text">{testimonial.monthlyIncome}</span>
                      </div>
                    </div>

                    {/* Before & After */}
                    <div className="testimonial-card__transformation">
                      <div className="transformation__item">
                        <span className="transformation__label">Before</span>
                        <span className="transformation__value">{testimonial.beforeAfter.before}</span>
                      </div>
                      <div className="transformation__arrow">→</div>
                      <div className="transformation__item">
                        <span className="transformation__label">After</span>
                        <span className="transformation__value">{testimonial.beforeAfter.after}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              className="carousel__btn carousel__btn--next"
              onClick={nextSlide}
              aria-label="다음 후기"
            >
              ›
            </button>
          </div>

          {/* 인디케이터 */}
          <div className="carousel__indicators">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`indicator ${index === currentSlide ? 'indicator--active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`${index + 1}번째 후기 보기`}
              />
            ))}
          </div>
        </div>

        {/* 통계 요약 */}
        <div className="testimonials__stats">
          <div className="stat">
            <span className="stat__number">1,200+</span>
            <span className="stat__label">성공한 시니어</span>
          </div>
          <div className="stat">
            <span className="stat__number">평균 월 100만원</span>
            <span className="stat__label">수익 달성</span>
          </div>
          <div className="stat">
            <span className="stat__number">98%</span>
            <span className="stat__label">만족도</span>
          </div>
          <div className="stat">
            <span className="stat__number">6개월</span>
            <span className="stat__label">평균 성공 기간</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;