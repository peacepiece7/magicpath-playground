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
  return <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex flex-col" data-magicpath-id="0" data-magicpath-path="CorporateInfoStepForm.tsx">
      <main className="flex-1 px-4 py-8 pb-32" data-magicpath-id="1" data-magicpath-path="CorporateInfoStepForm.tsx">
        <div className="max-w-2xl mx-auto" data-magicpath-id="2" data-magicpath-path="CorporateInfoStepForm.tsx">
          <header className="mb-8" data-magicpath-id="3" data-magicpath-path="CorporateInfoStepForm.tsx">
            <h1 className="text-3xl font-bold text-slate-900 mb-2" data-magicpath-id="4" data-magicpath-path="CorporateInfoStepForm.tsx">법인 정보 입력</h1>
            <p className="text-slate-600" data-magicpath-id="5" data-magicpath-path="CorporateInfoStepForm.tsx">법인 단체의 기본 정보를 입력해주세요.</p>
          </header>

          {/* Corporate Information Section */}
          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6" data-magicpath-id="6" data-magicpath-path="CorporateInfoStepForm.tsx">
            <h2 className="text-xl font-semibold text-slate-900 mb-6 flex items-center gap-2" data-magicpath-id="7" data-magicpath-path="CorporateInfoStepForm.tsx">
              <Building2 className="w-5 h-5 text-blue-600" data-magicpath-id="8" data-magicpath-path="CorporateInfoStepForm.tsx" />
              법인 단체 정보
            </h2>
            
            <div className="space-y-6" data-magicpath-id="9" data-magicpath-path="CorporateInfoStepForm.tsx">
              {/* Corporate Name */}
              <div className="space-y-2" data-magicpath-id="10" data-magicpath-path="CorporateInfoStepForm.tsx">
                <label htmlFor="corporateName" className="text-sm font-medium text-slate-700" data-magicpath-id="11" data-magicpath-path="CorporateInfoStepForm.tsx">
                  법인 단체명 <span className="text-red-500" data-magicpath-id="12" data-magicpath-path="CorporateInfoStepForm.tsx">*</span>
                </label>
                <div className="relative" data-magicpath-id="13" data-magicpath-path="CorporateInfoStepForm.tsx">
                  <input id="corporateName" type="text" value={formData.corporateName} onChange={e => handleInputChange('corporateName', e.target.value)} onBlur={() => handleBlur('corporateName')} className={`w-full px-4 py-3 pr-12 rounded-lg border transition-colors ${errors.corporateName ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-slate-300 focus:border-blue-500 focus:ring-blue-200'} focus:outline-none focus:ring-2`} placeholder="법인 단체명을 입력해주세요" data-magicpath-id="14" data-magicpath-path="CorporateInfoStepForm.tsx" />
                  <Building2 className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" data-magicpath-id="15" data-magicpath-path="CorporateInfoStepForm.tsx" />
                </div>
                {errors.corporateName && <div className="flex items-center gap-2 text-red-600 text-sm" data-magicpath-id="16" data-magicpath-path="CorporateInfoStepForm.tsx">
                    <AlertCircle className="w-4 h-4" data-magicpath-id="17" data-magicpath-path="CorporateInfoStepForm.tsx" />
                    <span data-magicpath-id="18" data-magicpath-path="CorporateInfoStepForm.tsx">{errors.corporateName}</span>
                  </div>}
              </div>

              {/* Establishment Date */}
              <div className="space-y-2" data-magicpath-id="19" data-magicpath-path="CorporateInfoStepForm.tsx">
                <label htmlFor="establishmentDate" className="text-sm font-medium text-slate-700" data-magicpath-id="20" data-magicpath-path="CorporateInfoStepForm.tsx">
                  설립 연월일 <span className="text-red-500" data-magicpath-id="21" data-magicpath-path="CorporateInfoStepForm.tsx">*</span>
                </label>
                <div className="relative" data-magicpath-id="22" data-magicpath-path="CorporateInfoStepForm.tsx">
                  <input id="establishmentDate" type="date" value={formData.establishmentDate} onChange={e => handleInputChange('establishmentDate', e.target.value)} onBlur={() => handleBlur('establishmentDate')} className={`w-full px-4 py-3 pr-12 rounded-lg border transition-colors ${errors.establishmentDate ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-slate-300 focus:border-blue-500 focus:ring-blue-200'} focus:outline-none focus:ring-2`} data-magicpath-id="23" data-magicpath-path="CorporateInfoStepForm.tsx" />
                  <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" data-magicpath-id="24" data-magicpath-path="CorporateInfoStepForm.tsx" />
                </div>
                {errors.establishmentDate && <div className="flex items-center gap-2 text-red-600 text-sm" data-magicpath-id="25" data-magicpath-path="CorporateInfoStepForm.tsx">
                    <AlertCircle className="w-4 h-4" data-magicpath-id="26" data-magicpath-path="CorporateInfoStepForm.tsx" />
                    <span data-magicpath-id="27" data-magicpath-path="CorporateInfoStepForm.tsx">{errors.establishmentDate}</span>
                  </div>}
              </div>

              {/* Main Contact */}
              <div className="space-y-2" data-magicpath-id="28" data-magicpath-path="CorporateInfoStepForm.tsx">
                <label htmlFor="mainContact" className="text-sm font-medium text-slate-700" data-magicpath-id="29" data-magicpath-path="CorporateInfoStepForm.tsx">
                  대표연락처 <span className="text-red-500" data-magicpath-id="30" data-magicpath-path="CorporateInfoStepForm.tsx">*</span>
                </label>
                <div className="relative" data-magicpath-id="31" data-magicpath-path="CorporateInfoStepForm.tsx">
                  <input id="mainContact" type="tel" value={formData.mainContact} onChange={e => handleInputChange('mainContact', e.target.value)} onBlur={() => handleBlur('mainContact')} className={`w-full px-4 py-3 pr-12 rounded-lg border transition-colors ${errors.mainContact ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-slate-300 focus:border-blue-500 focus:ring-blue-200'} focus:outline-none focus:ring-2`} placeholder="02-1234-5678 또는 010-1234-5678" data-magicpath-id="32" data-magicpath-path="CorporateInfoStepForm.tsx" />
                  <Phone className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" data-magicpath-id="33" data-magicpath-path="CorporateInfoStepForm.tsx" />
                </div>
                {errors.mainContact && <div className="flex items-center gap-2 text-red-600 text-sm" data-magicpath-id="34" data-magicpath-path="CorporateInfoStepForm.tsx">
                    <AlertCircle className="w-4 h-4" data-magicpath-id="35" data-magicpath-path="CorporateInfoStepForm.tsx" />
                    <span data-magicpath-id="36" data-magicpath-path="CorporateInfoStepForm.tsx">{errors.mainContact}</span>
                  </div>}
              </div>

              {/* Address */}
              <div className="space-y-2" data-magicpath-id="37" data-magicpath-path="CorporateInfoStepForm.tsx">
                <label htmlFor="address" className="text-sm font-medium text-slate-700" data-magicpath-id="38" data-magicpath-path="CorporateInfoStepForm.tsx">
                  소재지 주소 <span className="text-red-500" data-magicpath-id="39" data-magicpath-path="CorporateInfoStepForm.tsx">*</span>
                </label>
                <div className="relative" data-magicpath-id="40" data-magicpath-path="CorporateInfoStepForm.tsx">
                  <textarea id="address" value={formData.address} onChange={e => handleInputChange('address', e.target.value)} onBlur={() => handleBlur('address')} rows={3} className={`w-full px-4 py-3 pr-12 rounded-lg border transition-colors resize-none ${errors.address ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-slate-300 focus:border-blue-500 focus:ring-blue-200'} focus:outline-none focus:ring-2`} placeholder="법인 단체의 소재지 주소를 입력해주세요&#10;예: 서울특별시 강남구 테헤란로 123, 456호" data-magicpath-id="41" data-magicpath-path="CorporateInfoStepForm.tsx" />
                  <MapPin className="absolute right-3 top-3 w-5 h-5 text-slate-400 pointer-events-none" data-magicpath-id="42" data-magicpath-path="CorporateInfoStepForm.tsx" />
                </div>
                {errors.address && <div className="flex items-center gap-2 text-red-600 text-sm" data-magicpath-id="43" data-magicpath-path="CorporateInfoStepForm.tsx">
                    <AlertCircle className="w-4 h-4" data-magicpath-id="44" data-magicpath-path="CorporateInfoStepForm.tsx" />
                    <span data-magicpath-id="45" data-magicpath-path="CorporateInfoStepForm.tsx">{errors.address}</span>
                  </div>}
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Fixed Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-lg" data-magicpath-id="46" data-magicpath-path="CorporateInfoStepForm.tsx">
        <div className="max-w-2xl mx-auto px-4 py-4" data-magicpath-id="47" data-magicpath-path="CorporateInfoStepForm.tsx">
          <div className="flex gap-3" data-magicpath-id="48" data-magicpath-path="CorporateInfoStepForm.tsx">
            <button onClick={handlePreviousStep} className="flex-1 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg transition-colors" data-magicpath-id="49" data-magicpath-path="CorporateInfoStepForm.tsx">
              이전단계
            </button>
            <button onClick={handleTemporarySave} className="flex-1 px-6 py-3 bg-amber-100 hover:bg-amber-200 text-amber-800 font-medium rounded-lg transition-colors" data-magicpath-id="50" data-magicpath-path="CorporateInfoStepForm.tsx">
              임시저장
            </button>
            <button onClick={handleNextStep} className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed" data-magicpath-id="51" data-magicpath-path="CorporateInfoStepForm.tsx">
              다음단계
            </button>
          </div>
        </div>
      </nav>
    </div>;
};
export default CorporateInfoStepForm;