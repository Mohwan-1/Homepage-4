import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    phone: '',
    interest: '',
    experience: '',
    time: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // 실제로는 서버로 데이터 전송
    setTimeout(() => {
      setSubmitMessage('상담 신청이 완료되었습니다! 24시간 내에 연락드리겠습니다.');
      setIsSubmitting(false);
      setFormData({
        name: '',
        age: '',
        phone: '',
        interest: '',
        experience: '',
        time: '',
        message: ''
      });
    }, 1000);
  };

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <div className="contact__header">
          <h2 className="section-title animate-fadeInUp">
            <span className="highlight">무료 상담</span> 신청하기
          </h2>
          <p className="contact__subtitle animate-fadeInUp">
            궁금한 점이 있으시면 언제든 연락주세요. 친절하게 상담해드립니다.
          </p>
        </div>

        <div className="contact__content">
          {/* 좌측: 연락처 정보 & 오프라인 모임 */}
          <div className="contact__info">
            <div className="info-card">
              <h3 className="info-card__title">
                <span className="info-card__icon">💬</span>
                카카오톡 상담
              </h3>
              <div className="info-card__content">
                <p className="info-item">
                  <span className="info-label">카카오톡 채널:</span>
                  <span className="info-value">@시돈띵코칭</span>
                </p>
                <a 
                  href="#" 
                  className="btn btn-secondary info-btn"
                  onClick={(e) => e.preventDefault()}
                >
                  💬 카톡으로 상담하기
                </a>
              </div>
            </div>

            <div className="info-card">
              <h3 className="info-card__title">
                <span className="info-card__icon">📍</span>
                오프라인 모임
              </h3>
              <div className="info-card__content">
                <p className="info-item">
                  <span className="info-label">일정:</span>
                  <span className="info-value">매월 둘째 주 토요일</span>
                </p>
                <p className="info-item">
                  <span className="info-label">장소:</span>
                  <span className="info-value">강남구 코워킹스페이스</span>
                </p>
                <p className="info-item">
                  <span className="info-label">주소:</span>
                  <span className="info-value">서울 강남구 테헤란로 123</span>
                </p>
                <a 
                  href="#" 
                  className="btn btn-secondary info-btn"
                  onClick={(e) => e.preventDefault()}
                >
                  🗺️ 네이버 지도 보기
                </a>
              </div>
            </div>

            <div className="info-card">
              <h3 className="info-card__title">
                <span className="info-card__icon">📞</span>
                전화 상담
              </h3>
              <div className="info-card__content">
                <p className="info-item">
                  <span className="info-label">전화번호:</span>
                  <span className="info-value phone-number">02-1234-5678</span>
                </p>
                <p className="info-item">
                  <span className="info-label">상담시간:</span>
                  <span className="info-value">평일 9:00-18:00</span>
                </p>
                <a 
                  href="tel:02-1234-5678" 
                  className="btn btn-secondary info-btn"
                >
                  📞 전화로 상담하기
                </a>
              </div>
            </div>
          </div>

          {/* 우측: 상담 신청 폼 */}
          <div className="contact__form">
            <div className="form-card">
              <h3 className="form-card__title">
                <span className="form-card__icon">📝</span>
                무료 상담 신청
              </h3>
              
              {submitMessage && (
                <div className="form-message form-message--success">
                  ✅ {submitMessage}
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">이름 *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="성함을 입력해주세요"
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="age" className="form-label">나이대</label>
                    <select
                      id="age"
                      name="age"
                      value={formData.age}
                      onChange={handleInputChange}
                      className="form-input form-select"
                    >
                      <option value="">선택해주세요</option>
                      <option value="40대">40대</option>
                      <option value="50대">50대</option>
                      <option value="60대 이상">60대 이상</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="phone" className="form-label">연락처 *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="010-1234-5678"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="interest" className="form-label">관심 분야</label>
                  <select
                    id="interest"
                    name="interest"
                    value={formData.interest}
                    onChange={handleInputChange}
                    className="form-input form-select"
                  >
                    <option value="">선택해주세요</option>
                    <option value="요리">요리</option>
                    <option value="취미">취미</option>
                    <option value="여행">여행</option>
                    <option value="육아">육아</option>
                    <option value="원예">원예</option>
                    <option value="기타">기타</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="experience" className="form-label">유튜브 경험</label>
                  <select
                    id="experience"
                    name="experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                    className="form-input form-select"
                  >
                    <option value="">선택해주세요</option>
                    <option value="완전 초보">완전 초보</option>
                    <option value="조금 해봄">조금 해봄</option>
                    <option value="어느정도 함">어느정도 함</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="time" className="form-label">상담 희망 시간대</label>
                  <input
                    type="text"
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="예: 평일 오후 2-5시"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">궁금한 점</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="form-input form-textarea"
                    placeholder="궁금한 점이나 하고 싶은 말씀을 자유롭게 적어주세요"
                    rows="4"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || !formData.name || !formData.phone}
                  className={`btn btn-primary btn-large form-submit ${
                    isSubmitting ? 'form-submit--loading' : ''
                  }`}
                >
                  {isSubmitting ? '📤 신청 중...' : '📩 무료 상담 신청하기'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;