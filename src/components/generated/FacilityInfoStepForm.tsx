"use client";

import React, { useState } from 'react';
import { MapPin, Building, ChevronDown, AlertCircle } from 'lucide-react';
interface FormData {
  city: string;
  district: string;
  operationType: string;
  facilityAddress: string;
}
interface ValidationErrors {
  city?: string;
  district?: string;
  operationType?: string;
  facilityAddress?: string;
}
interface FacilityInfoStepFormProps {
  onPreviousStep?: () => void;
  onNextStep?: () => void;
  onTemporarySave?: () => void;
  onOperationTypeChange?: (operationType: string) => void;
}

// Mock data for cities and districts
const cityData = {
  '서울특별시': ['강남구', '강동구', '강북구', '강서구', '관악구', '광진구', '구로구', '금천구', '노원구', '도봉구', '동대문구', '동작구', '마포구', '서대문구', '서초구', '성동구', '성북구', '송파구', '양천구', '영등포구', '용산구', '은평구', '종로구', '중구', '중랑구'],
  '부산광역시': ['강서구', '금정구', '기장군', '남구', '동구', '동래구', '부산진구', '북구', '사상구', '사하구', '서구', '수영구', '연제구', '영도구', '중구', '해운대구'],
  '대구광역시': ['남구', '달서구', '달성군', '동구', '북구', '서구', '수성구', '중구'],
  '인천광역시': ['강화군', '계양구', '남동구', '동구', '미추홀구', '부평구', '서구', '연수구', '옹진군', '중구'],
  '광주광역시': ['광산구', '남구', '동구', '북구', '서구'],
  '대전광역시': ['대덕구', '동구', '서구', '유성구', '중구'],
  '울산광역시': ['남구', '동구', '북구', '울주군', '중구'],
  '세종특별자치시': ['세종시'],
  '경기도': ['가평군', '고양시', '과천시', '광명시', '광주시', '구리시', '군포시', '김포시', '남양주시', '동두천시', '부천시', '성남시', '수원시', '시흥시', '안산시', '안성시', '안양시', '양주시', '양평군', '여주시', '연천군', '오산시', '용인시', '의왕시', '의정부시', '이천시', '파주시', '평택시', '포천시', '하남시', '화성시']
};

// Mock operation types by district (simplified example)
const operationTypesByDistrict: Record<string, string[]> = {
  '강남구': ['IT서비스업', '금융업', '부동산업', '전문서비스업', '교육서비스업'],
  '강동구': ['제조업', '도소매업', '운수업', '숙박음식점업', '교육서비스업'],
  '강북구': ['제조업', '건설업', '도소매업', '운수업', '보건업'],
  '강서구': ['제조업', '운수업', '창고업', '도소매업', '숙박음식점업'],
  '관악구': ['교육서비스업', '전문서비스업', '정보통신업', '도소매업', '숙박음식점업'],
  // Add more districts as needed
  'default': ['제조업', '건설업', '도소매업', '운수업', '숙박음식점업', '정보통신업', '금융업', '부동산업', '전문서비스업', '교육서비스업', '보건업', '예술스포츠여가업']
};
const FacilityInfoStepForm: React.FC<FacilityInfoStepFormProps> = ({
  onPreviousStep,
  onNextStep,
  onTemporarySave,
  onOperationTypeChange
}) => {
  const [formData, setFormData] = useState<FormData>({
    city: '',
    district: '',
    operationType: '',
    facilityAddress: ''
  });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const validateField = (name: string, value: string): string | undefined => {
    switch (name) {
      case 'city':
        if (!value) return '등록 시도를 선택해주세요.';
        break;
      case 'district':
        if (!value) return '시군구를 선택해주세요.';
        break;
      case 'operationType':
        if (!value) return '운영종목을 선택해주세요.';
        break;
      case 'facilityAddress':
        if (!value.trim()) return '사용시설 주소를 입력해주세요.';
        if (value.trim().length < 10) return '상세한 주소를 입력해주세요.';
        break;
    }
    return undefined;
  };
  const handleInputChange = (name: string, value: string) => {
    setFormData(prev => {
      const newData = {
        ...prev,
        [name]: value
      };

      // Reset dependent fields when city changes
      if (name === 'city') {
        newData.district = '';
        newData.operationType = '';
      }

      // Reset operation type when district changes
      if (name === 'district') {
        newData.operationType = '';
      }

      // Notify parent component when operation type changes
      if (name === 'operationType' && value) {
        onOperationTypeChange?.(value);
      }
      return newData;
    });
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors(prev => ({
        ...prev,
        [name]: error
      }));
    }
  };
  const handleBlur = (name: string) => {
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));
    const error = validateField(name, formData[name as keyof FormData]);
    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
  };
  const validateForm = (): boolean => {
    const newErrors: ValidationErrors = {};
    let isValid = true;
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key as keyof FormData]);
      if (error) {
        newErrors[key as keyof ValidationErrors] = error;
        isValid = false;
      }
    });
    setErrors(newErrors);
    setTouched({
      city: true,
      district: true,
      operationType: true,
      facilityAddress: true
    });
    return isValid;
  };
  const handlePreviousStep = () => {
    onPreviousStep?.();
  };
  const handleTemporarySave = () => {
    localStorage.setItem('facilityFormData', JSON.stringify(formData));
    onTemporarySave?.();
  };
  const handleNextStep = () => {
    if (validateForm()) {
      onNextStep?.();
    }
  };
  const availableDistricts = formData.city ? cityData[formData.city as keyof typeof cityData] || [] : [];
  const availableOperationTypes = formData.district ? operationTypesByDistrict[formData.district] || operationTypesByDistrict.default : [];
  return <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex flex-col" data-magicpath-id="0" data-magicpath-path="FacilityInfoStepForm.tsx">
      <main className="flex-1 px-4 py-8 pb-32" data-magicpath-id="1" data-magicpath-path="FacilityInfoStepForm.tsx">
        <div className="max-w-2xl mx-auto" data-magicpath-id="2" data-magicpath-path="FacilityInfoStepForm.tsx">
          <header className="mb-8" data-magicpath-id="3" data-magicpath-path="FacilityInfoStepForm.tsx">
            <h1 className="text-3xl font-bold text-slate-900 mb-2" data-magicpath-id="4" data-magicpath-path="FacilityInfoStepForm.tsx">시설 정보 입력</h1>
            <p className="text-slate-600" data-magicpath-id="5" data-magicpath-path="FacilityInfoStepForm.tsx">등록 지역과 운영종목, 사용시설 정보를 입력해주세요.</p>
          </header>

          {/* Location Selection Section */}
          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-6" data-magicpath-id="6" data-magicpath-path="FacilityInfoStepForm.tsx">
            <h2 className="text-xl font-semibold text-slate-900 mb-6 flex items-center gap-2" data-magicpath-id="7" data-magicpath-path="FacilityInfoStepForm.tsx">
              <MapPin className="w-5 h-5 text-blue-600" data-magicpath-id="8" data-magicpath-path="FacilityInfoStepForm.tsx" />
              등록 지역 선택
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-magicpath-id="9" data-magicpath-path="FacilityInfoStepForm.tsx">
              {/* City Selection */}
              <div className="space-y-2" data-magicpath-id="10" data-magicpath-path="FacilityInfoStepForm.tsx">
                <label htmlFor="city" className="text-sm font-medium text-slate-700" data-magicpath-id="11" data-magicpath-path="FacilityInfoStepForm.tsx">
                  등록 시도 <span className="text-red-500" data-magicpath-id="12" data-magicpath-path="FacilityInfoStepForm.tsx">*</span>
                </label>
                <div className="relative" data-magicpath-id="13" data-magicpath-path="FacilityInfoStepForm.tsx">
                  <select id="city" value={formData.city} onChange={e => handleInputChange('city', e.target.value)} onBlur={() => handleBlur('city')} className={`w-full px-4 py-3 pr-10 rounded-lg border transition-colors appearance-none ${errors.city ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-slate-300 focus:border-blue-500 focus:ring-blue-200'} focus:outline-none focus:ring-2`} data-magicpath-id="14" data-magicpath-path="FacilityInfoStepForm.tsx">
                    <option value="" data-magicpath-id="15" data-magicpath-path="FacilityInfoStepForm.tsx">시도를 선택해주세요</option>
                    {Object.keys(cityData).map(city => <option key={city} value={city} data-magicpath-id="16" data-magicpath-path="FacilityInfoStepForm.tsx">{city}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" data-magicpath-id="17" data-magicpath-path="FacilityInfoStepForm.tsx" />
                </div>
                {errors.city && <div className="flex items-center gap-2 text-red-600 text-sm" data-magicpath-id="18" data-magicpath-path="FacilityInfoStepForm.tsx">
                    <AlertCircle className="w-4 h-4" data-magicpath-id="19" data-magicpath-path="FacilityInfoStepForm.tsx" />
                    <span data-magicpath-id="20" data-magicpath-path="FacilityInfoStepForm.tsx">{errors.city}</span>
                  </div>}
              </div>

              {/* District Selection */}
              <div className="space-y-2" data-magicpath-id="21" data-magicpath-path="FacilityInfoStepForm.tsx">
                <label htmlFor="district" className="text-sm font-medium text-slate-700" data-magicpath-id="22" data-magicpath-path="FacilityInfoStepForm.tsx">
                  시군구 <span className="text-red-500" data-magicpath-id="23" data-magicpath-path="FacilityInfoStepForm.tsx">*</span>
                </label>
                <div className="relative" data-magicpath-id="24" data-magicpath-path="FacilityInfoStepForm.tsx">
                  <select id="district" value={formData.district} onChange={e => handleInputChange('district', e.target.value)} onBlur={() => handleBlur('district')} disabled={!formData.city} className={`w-full px-4 py-3 pr-10 rounded-lg border transition-colors appearance-none ${errors.district ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-slate-300 focus:border-blue-500 focus:ring-blue-200'} focus:outline-none focus:ring-2 disabled:bg-slate-100 disabled:text-slate-500`} data-magicpath-id="25" data-magicpath-path="FacilityInfoStepForm.tsx">
                    <option value="" data-magicpath-id="26" data-magicpath-path="FacilityInfoStepForm.tsx">
                      {formData.city ? '시군구를 선택해주세요' : '먼저 시도를 선택해주세요'}
                    </option>
                    {availableDistricts.map(district => <option key={district} value={district} data-magicpath-id="27" data-magicpath-path="FacilityInfoStepForm.tsx">{district}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" data-magicpath-id="28" data-magicpath-path="FacilityInfoStepForm.tsx" />
                </div>
                {errors.district && <div className="flex items-center gap-2 text-red-600 text-sm" data-magicpath-id="29" data-magicpath-path="FacilityInfoStepForm.tsx">
                    <AlertCircle className="w-4 h-4" data-magicpath-id="30" data-magicpath-path="FacilityInfoStepForm.tsx" />
                    <span data-magicpath-id="31" data-magicpath-path="FacilityInfoStepForm.tsx">{errors.district}</span>
                  </div>}
              </div>
            </div>
          </section>

          {/* Operation Type Section */}
          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-6" data-magicpath-id="32" data-magicpath-path="FacilityInfoStepForm.tsx">
            <h2 className="text-xl font-semibold text-slate-900 mb-6 flex items-center gap-2" data-magicpath-id="33" data-magicpath-path="FacilityInfoStepForm.tsx">
              <Building className="w-5 h-5 text-emerald-600" data-magicpath-id="34" data-magicpath-path="FacilityInfoStepForm.tsx" />
              운영종목 선택
            </h2>
            
            <div className="space-y-2" data-magicpath-id="35" data-magicpath-path="FacilityInfoStepForm.tsx">
              <label htmlFor="operationType" className="text-sm font-medium text-slate-700" data-magicpath-id="36" data-magicpath-path="FacilityInfoStepForm.tsx">
                시군구별 운영종목 <span className="text-red-500" data-magicpath-id="37" data-magicpath-path="FacilityInfoStepForm.tsx">*</span>
              </label>
              <div className="relative" data-magicpath-id="38" data-magicpath-path="FacilityInfoStepForm.tsx">
                <select id="operationType" value={formData.operationType} onChange={e => handleInputChange('operationType', e.target.value)} onBlur={() => handleBlur('operationType')} disabled={!formData.district} className={`w-full px-4 py-3 pr-10 rounded-lg border transition-colors appearance-none ${errors.operationType ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-slate-300 focus:border-blue-500 focus:ring-blue-200'} focus:outline-none focus:ring-2 disabled:bg-slate-100 disabled:text-slate-500`} data-magicpath-id="39" data-magicpath-path="FacilityInfoStepForm.tsx">
                  <option value="" data-magicpath-id="40" data-magicpath-path="FacilityInfoStepForm.tsx">
                    {formData.district ? '운영종목을 선택해주세요' : '먼저 시군구를 선택해주세요'}
                  </option>
                  {availableOperationTypes.map(type => <option key={type} value={type} data-magicpath-id="41" data-magicpath-path="FacilityInfoStepForm.tsx">{type}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" data-magicpath-id="42" data-magicpath-path="FacilityInfoStepForm.tsx" />
              </div>
              {errors.operationType && <div className="flex items-center gap-2 text-red-600 text-sm" data-magicpath-id="43" data-magicpath-path="FacilityInfoStepForm.tsx">
                  <AlertCircle className="w-4 h-4" data-magicpath-id="44" data-magicpath-path="FacilityInfoStepForm.tsx" />
                  <span data-magicpath-id="45" data-magicpath-path="FacilityInfoStepForm.tsx">{errors.operationType}</span>
                </div>}
              {formData.district && <p className="text-sm text-slate-600 mt-2" data-magicpath-id="46" data-magicpath-path="FacilityInfoStepForm.tsx">
                  {formData.district}에서 운영 가능한 종목들입니다.
                </p>}
            </div>
          </section>

          {/* Facility Address Section */}
          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6" data-magicpath-id="47" data-magicpath-path="FacilityInfoStepForm.tsx">
            <h2 className="text-xl font-semibold text-slate-900 mb-6 flex items-center gap-2" data-magicpath-id="48" data-magicpath-path="FacilityInfoStepForm.tsx">
              <MapPin className="w-5 h-5 text-purple-600" data-magicpath-id="49" data-magicpath-path="FacilityInfoStepForm.tsx" />
              사용시설 주소
            </h2>
            
            <div className="space-y-2" data-magicpath-id="50" data-magicpath-path="FacilityInfoStepForm.tsx">
              <label htmlFor="facilityAddress" className="text-sm font-medium text-slate-700" data-magicpath-id="51" data-magicpath-path="FacilityInfoStepForm.tsx">
                사용시설 주소 <span className="text-red-500" data-magicpath-id="52" data-magicpath-path="FacilityInfoStepForm.tsx">*</span>
              </label>
              <div className="relative" data-magicpath-id="53" data-magicpath-path="FacilityInfoStepForm.tsx">
                <textarea id="facilityAddress" value={formData.facilityAddress} onChange={e => handleInputChange('facilityAddress', e.target.value)} onBlur={() => handleBlur('facilityAddress')} rows={3} className={`w-full px-4 py-3 pr-12 rounded-lg border transition-colors resize-none ${errors.facilityAddress ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-slate-300 focus:border-blue-500 focus:ring-blue-200'} focus:outline-none focus:ring-2`} placeholder="사용할 시설의 상세 주소를 입력해주세요&#10;예: 서울특별시 강남구 테헤란로 123, 456호" data-magicpath-id="54" data-magicpath-path="FacilityInfoStepForm.tsx" />
                <MapPin className="absolute right-3 top-3 w-5 h-5 text-slate-400 pointer-events-none" data-magicpath-id="55" data-magicpath-path="FacilityInfoStepForm.tsx" />
              </div>
              {errors.facilityAddress && <div className="flex items-center gap-2 text-red-600 text-sm" data-magicpath-id="56" data-magicpath-path="FacilityInfoStepForm.tsx">
                  <AlertCircle className="w-4 h-4" data-magicpath-id="57" data-magicpath-path="FacilityInfoStepForm.tsx" />
                  <span data-magicpath-id="58" data-magicpath-path="FacilityInfoStepForm.tsx">{errors.facilityAddress}</span>
                </div>}
              <p className="text-sm text-slate-600" data-magicpath-id="59" data-magicpath-path="FacilityInfoStepForm.tsx">
                실제 사업을 운영할 시설의 주소를 정확히 입력해주세요.
              </p>
            </div>
          </section>
        </div>
      </main>

      {/* Fixed Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-lg" data-magicpath-id="60" data-magicpath-path="FacilityInfoStepForm.tsx">
        <div className="max-w-2xl mx-auto px-4 py-4" data-magicpath-id="61" data-magicpath-path="FacilityInfoStepForm.tsx">
          <div className="flex gap-3" data-magicpath-id="62" data-magicpath-path="FacilityInfoStepForm.tsx">
            <button onClick={handlePreviousStep} className="flex-1 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg transition-colors" data-magicpath-id="63" data-magicpath-path="FacilityInfoStepForm.tsx">
              이전단계
            </button>
            <button onClick={handleTemporarySave} className="flex-1 px-6 py-3 bg-amber-100 hover:bg-amber-200 text-amber-800 font-medium rounded-lg transition-colors" data-magicpath-id="64" data-magicpath-path="FacilityInfoStepForm.tsx">
              임시저장
            </button>
            <button onClick={handleNextStep} className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed" data-magicpath-id="65" data-magicpath-path="FacilityInfoStepForm.tsx">
              다음단계
            </button>
          </div>
        </div>
      </nav>
    </div>;
};
export default FacilityInfoStepForm;