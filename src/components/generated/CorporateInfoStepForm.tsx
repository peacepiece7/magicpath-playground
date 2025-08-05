"use client";

import React, { useState } from 'react';
import { Building2, Calendar, Phone, MapPin, AlertCircle } from 'lucide-react';
interface FormData {
  corporateName: string;
  establishmentDate: string;
  mainContact: string;
  address: string;
}
interface ValidationErrors {
  corporateName?: string;
  establishmentDate?: string;
  mainContact?: string;
  address?: string;
}
interface CorporateInfoStepFormProps {
  onPreviousStep?: () => void;
  onNextStep?: () => void;
  onTemporarySave?: () => void;
}
const CorporateInfoStepForm: React.FC<CorporateInfoStepFormProps> = ({
  onPreviousStep,
  onNextStep,
  onTemporarySave
}) => {
  const [formData, setFormData] = useState<FormData>({
    corporateName: '',
    establishmentDate: '',
    mainContact: '',
    address: ''
  });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const validateField = (name: string, value: string): string | undefined => {
    switch (name) {
      case 'corporateName':
        if (!value.trim()) return '법인 단체명을 입력해주세요.';
        if (value.trim().length < 2) return '법인 단체명은 2글자 이상 입력해주세요.';
        break;
      case 'establishmentDate':
        if (!value) return '설립 연월일을 입력해주세요.';
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
        if (!dateRegex.test(value)) return '올바른 날짜 형식을 입력해주세요. (YYYY-MM-DD)';
        const date = new Date(value);
        if (isNaN(date.getTime())) return '유효한 날짜를 입력해주세요.';
        if (date > new Date()) return '미래 날짜는 입력할 수 없습니다.';
        break;
      case 'mainContact':
        if (!value.trim()) return '대표연락처를 입력해주세요.';
        const phoneRegex = /^0\d{1,2}-\d{3,4}-\d{4}$/;
        if (!phoneRegex.test(value)) return '올바른 연락처 형식을 입력해주세요. (예: 02-1234-5678, 010-1234-5678)';
        break;
      case 'address':
        if (!value.trim()) return '소재지 주소를 입력해주세요.';
        if (value.trim().length < 10) return '상세한 주소를 입력해주세요.';
        break;
    }
    return undefined;
  };
  const handleInputChange = (name: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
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
      corporateName: true,
      establishmentDate: true,
      mainContact: true,
      address: true
    });
    return isValid;
  };
  const handlePreviousStep = () => {
    onPreviousStep?.();
  };
  const handleTemporarySave = () => {
    localStorage.setItem('corporateFormData', JSON.stringify(formData));
    onTemporarySave?.();
  };
  const handleNextStep = () => {
    if (validateForm()) {
      onNextStep?.();
    }
  };
  return <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex flex-col">
      <main className="flex-1 px-4 py-8 pb-32">
        <div className="max-w-2xl mx-auto">
          <header className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">법인 정보 입력</h1>
            <p className="text-slate-600">법인 단체의 기본 정보를 입력해주세요.</p>
          </header>

          {/* Corporate Information Section */}
          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-6 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-blue-600" />
              법인 단체 정보
            </h2>
            
            <div className="space-y-6">
              {/* Corporate Name */}
              <div className="space-y-2">
                <label htmlFor="corporateName" className="text-sm font-medium text-slate-700">
                  법인 단체명 <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input id="corporateName" type="text" value={formData.corporateName} onChange={e => handleInputChange('corporateName', e.target.value)} onBlur={() => handleBlur('corporateName')} className={`w-full px-4 py-3 pr-12 rounded-lg border transition-colors ${errors.corporateName ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-slate-300 focus:border-blue-500 focus:ring-blue-200'} focus:outline-none focus:ring-2`} placeholder="법인 단체명을 입력해주세요" />
                  <Building2 className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                </div>
                {errors.corporateName && <div className="flex items-center gap-2 text-red-600 text-sm">
                    <AlertCircle className="w-4 h-4" />
                    <span>{errors.corporateName}</span>
                  </div>}
              </div>

              {/* Establishment Date */}
              <div className="space-y-2">
                <label htmlFor="establishmentDate" className="text-sm font-medium text-slate-700">
                  설립 연월일 <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input id="establishmentDate" type="date" value={formData.establishmentDate} onChange={e => handleInputChange('establishmentDate', e.target.value)} onBlur={() => handleBlur('establishmentDate')} className={`w-full px-4 py-3 pr-12 rounded-lg border transition-colors ${errors.establishmentDate ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-slate-300 focus:border-blue-500 focus:ring-blue-200'} focus:outline-none focus:ring-2`} />
                  <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                </div>
                {errors.establishmentDate && <div className="flex items-center gap-2 text-red-600 text-sm">
                    <AlertCircle className="w-4 h-4" />
                    <span>{errors.establishmentDate}</span>
                  </div>}
              </div>

              {/* Main Contact */}
              <div className="space-y-2">
                <label htmlFor="mainContact" className="text-sm font-medium text-slate-700">
                  대표연락처 <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input id="mainContact" type="tel" value={formData.mainContact} onChange={e => handleInputChange('mainContact', e.target.value)} onBlur={() => handleBlur('mainContact')} className={`w-full px-4 py-3 pr-12 rounded-lg border transition-colors ${errors.mainContact ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-slate-300 focus:border-blue-500 focus:ring-blue-200'} focus:outline-none focus:ring-2`} placeholder="02-1234-5678 또는 010-1234-5678" />
                  <Phone className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                </div>
                {errors.mainContact && <div className="flex items-center gap-2 text-red-600 text-sm">
                    <AlertCircle className="w-4 h-4" />
                    <span>{errors.mainContact}</span>
                  </div>}
              </div>

              {/* Address */}
              <div className="space-y-2">
                <label htmlFor="address" className="text-sm font-medium text-slate-700">
                  소재지 주소 <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <textarea id="address" value={formData.address} onChange={e => handleInputChange('address', e.target.value)} onBlur={() => handleBlur('address')} rows={3} className={`w-full px-4 py-3 pr-12 rounded-lg border transition-colors resize-none ${errors.address ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-slate-300 focus:border-blue-500 focus:ring-blue-200'} focus:outline-none focus:ring-2`} placeholder="법인 단체의 소재지 주소를 입력해주세요&#10;예: 서울특별시 강남구 테헤란로 123, 456호" />
                  <MapPin className="absolute right-3 top-3 w-5 h-5 text-slate-400 pointer-events-none" />
                </div>
                {errors.address && <div className="flex items-center gap-2 text-red-600 text-sm">
                    <AlertCircle className="w-4 h-4" />
                    <span>{errors.address}</span>
                  </div>}
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Fixed Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-lg">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex gap-3">
            <button onClick={handlePreviousStep} className="flex-1 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg transition-colors">
              이전단계
            </button>
            <button onClick={handleTemporarySave} className="flex-1 px-6 py-3 bg-amber-100 hover:bg-amber-200 text-amber-800 font-medium rounded-lg transition-colors">
              임시저장
            </button>
            <button onClick={handleNextStep} className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              다음단계
            </button>
          </div>
        </div>
      </nav>
    </div>;
};
export default CorporateInfoStepForm;