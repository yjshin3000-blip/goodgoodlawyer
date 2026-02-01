import React, { useState } from 'react';

const LawFirmWebsite = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', content: '' });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // 백엔드 API 호출 로직
    alert('상담 신청이 완료되었습니다. 곧 연락드리겠습니다.');
  };

  return (
    <div className="font-sans text-gray-900">
      {/* Navigation */}
      <nav className="fixed w-full bg-white shadow-md z-50 flex justify-between items-center px-10 py-4">
        <div className="text-2xl font-bold text-blue-900">법무법인 조율</div>
        <div className="space-x-6 font-semibold">
          <a href="#intro" className="hover:text-blue-600">변호사 소개</a>
          <a href="#services" className="hover:text-blue-600">업무분야</a>
          <a href="#cases" className="hover:text-blue-600">승소사례</a>
          <a href="#consult" className="hover:text-blue-600 text-red-600">상담신청</a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center text-white">
        <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
        <img src="/api/placeholder/1200/800" alt="Main Background" className="absolute inset-0 w-full h-full object-cover" />
        <div className="relative z-20 text-center">
          <h1 className="text-5xl font-extrabold mb-4">부동산전문 변호사팀이<br/>당신의 재산을 회복시켜드립니다</h1>
          <button className="mt-8 bg-blue-700 hover:bg-blue-800 px-10 py-4 rounded-full text-xl font-bold transition">
            <a href="#consult">무료 상담 신청하기</a>
          </button>
        </div>
      </header>

      {/* Lawyer Introduction */}
      <section id="intro" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-10 flex flex-col md:flex-row items-center">
          <img src="사진2.jpg" alt="신용진 변호사" className="w-80 rounded-lg shadow-xl mb-10 md:mb-0 md:mr-20" />
          <div>
            <h2 className="text-3xl font-bold mb-6">대표변호사 신용진</h2>
            <p className="text-lg leading-relaxed mb-4">
              서울대학교 법과대학 졸업 | 사법시험 42회 | 사법연수원 33기<br/>
              <strong>현) 법무법인 조율 대표변호사</strong>
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-gray-700">
              <li>• 삼성전자 고문</li>
              <li>• 흥국생명보험 사외이사</li>
              <li>• 용인도시공사 고문</li>
              <li>• 한국도로공사 고문</li>
              <li>• 주택재개발정비사업조합 고문 (상계, 도곡, 안양 등)</li>
            </ul>
            <p className="mt-6 font-medium">Email: shin@joyul.com</p>
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section id="consult" className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-10 bg-gray-100 p-10 rounded-2xl shadow-inner">
          <h2 className="text-3xl font-bold text-center mb-8">빠른 법률상담 신청</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input type="text" name="name" placeholder="성함 (가명 가능)" className="w-full p-4 border rounded" onChange={handleInputChange} required />
            <input type="text" name="phone" placeholder="전화번호" className="w-full p-4 border rounded" onChange={handleInputChange} required />
            <textarea name="content" placeholder="사건 내용을 간단히 적어주세요" className="w-full p-4 border rounded h-32" onChange={handleInputChange}></textarea>
            <button className="w-full bg-blue-900 text-white py-4 rounded font-bold text-xl hover:bg-gray-800">상담 신청하기</button>
          </form>
        </div>
      </section>
      
      {/* Footer / Map */}
      <footer className="bg-gray-900 text-white py-10 text-center">
        <p>서울 강남구 테헤란로 211, 10층 (역삼동, 한국고등교육재단빌딩)</p>
        <p className="text-gray-500 mt-2">© 2026 법무법인 조율. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default LawFirmWebsite;