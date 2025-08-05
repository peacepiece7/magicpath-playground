import React, { useState } from 'react';
import { Calendar, User, Phone, AlertCircle } from 'lucide-react';
interface FormData {
  representativeName: string;
  representativeBirthDate: string;
  representativeContact: string;
}
interface ValidationErrors {
  representativeName?: string;
  representativeBirthDate?: string;
  representativeContact?: string;
}
interface RepresentativeStepFormProps {
  onPreviousStep?: () => void;
  onNextStep?: () => void;
  onTemporarySave?: () => void;
}
const RepresentativeStepForm: React.FC<RepresentativeStepFormProps> = ({
  onPreviousStep,
  onNextStep,
  onTemporarySave
}) => {
  const [formData, setFormData] = useState<FormData>({
    representativeName: '',
    representativeBirthDate: '',
    representativeContact: ''
  });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // Mock applicant data (would come from props or context in real app)
  const applicantData = {
    name: '김철수',
    contact: '010-1234-5678'
  };
  const validateField = (name: string, value: string): string | undefined => {
    switch (name) {
      case 'representativeName':
        if (!value.trim()) return '대표자 성명을 입력해주세요.';
        if (value.trim().length < 2) return '성명은 2글자 이상 입력해주세요.';
        break;
      case 'representativeBirthDate':
        if (!value) return '생년월일을 입력해주세요.';
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
        if (!dateRegex.test(value)) return '올바른 날짜 형식을 입력해주세요. (YYYY-MM-DD)';
        const date = new Date(value);
        if (isNaN(date.getTime())) return '유효한 날짜를 입력해주세요.';
        if (date > new Date()) return '미래 날짜는 입력할 수 없습니다.';
        break;
      case 'representativeContact':
        if (!value.trim()) return '연락처를 입력해주세요.';
        const phoneRegex = /^010-\d{4}-\d{4}$/;
        if (!phoneRegex.test(value)) return '올바른 연락처 형식을 입력해주세요. (010-0000-0000)';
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
      representativeName: true,
      representativeBirthDate: true,
      representativeContact: true
    });
    return isValid;
  };
  const handlePreviousStep = () => {
    onPreviousStep?.();
  };
  const handleTemporarySave = () => {
    localStorage.setItem('representativeFormData', JSON.stringify(formData));
    onTemporarySave?.();
  };
  const handleNextStep = () => {
    if (validateForm()) {
      onNextStep?.();
    }
  };
  return <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex flex-col" data-magicpath-id="0" data-magicpath-path="RepresentativeStepForm.tsx">
      <main className="flex-1 px-4 py-8 pb-32" data-magicpath-id="1" data-magicpath-path="RepresentativeStepForm.tsx">
        <div className="max-w-2xl mx-auto" data-magicpath-id="2" data-magicpath-path="RepresentativeStepForm.tsx">
          <header className="mb-8" data-magicpath-id="3" data-magicpath-path="RepresentativeStepForm.tsx">
            <h1 className="text-3xl font-bold text-slate-900 mb-2" data-magicpath-id="4" data-magicpath-path="RepresentativeStepForm.tsx">대표자 정보 입력</h1>
            <p className="text-slate-600" data-magicpath-id="5" data-magicpath-path="RepresentativeStepForm.tsx">신청인 정보를 확인하고 대표자 정보를 입력해주세요.</p>
          </header>

          {/* Applicant Information Section */}
          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-6" data-magicpath-id="6" data-magicpath-path="RepresentativeStepForm.tsx">
            <h2 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2" data-magicpath-id="7" data-magicpath-path="RepresentativeStepForm.tsx">
              <User className="w-5 h-5 text-blue-600" data-magicpath-id="8" data-magicpath-path="RepresentativeStepForm.tsx" />
              신청인 정보
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4" data-magicpath-id="9" data-magicpath-path="RepresentativeStepForm.tsx">
              <div className="space-y-2" data-magicpath-id="10" data-magicpath-path="RepresentativeStepForm.tsx">
                <label className="text-sm font-medium text-slate-700" data-magicpath-id="11" data-magicpath-path="RepresentativeStepForm.tsx">신청인 성명</label>
                <div className="px-4 py-3 bg-slate-50 rounded-lg border border-slate-200" data-magicpath-id="12" data-magicpath-path="RepresentativeStepForm.tsx">
                  <span className="text-slate-900 font-medium" data-magicpath-id="13" data-magicpath-path="RepresentativeStepForm.tsx">{applicantData.name}</span>
                </div>
              </div>
              <div className="space-y-2" data-magicpath-id="14" data-magicpath-path="RepresentativeStepForm.tsx">
                <label className="text-sm font-medium text-slate-700" data-magicpath-id="15" data-magicpath-path="RepresentativeStepForm.tsx">연락처</label>
                <div className="px-4 py-3 bg-slate-50 rounded-lg border border-slate-200" data-magicpath-id="16" data-magicpath-path="RepresentativeStepForm.tsx">
                  <span className="text-slate-900 font-medium" data-magicpath-id="17" data-magicpath-path="RepresentativeStepForm.tsx">{applicantData.contact}</span>
                </div>
              </div>
            </div>
          </section>

          {/* Representative Information Section */}
          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6" data-magicpath-id="18" data-magicpath-path="RepresentativeStepForm.tsx">
            <h2 className="text-xl font-semibold text-slate-900 mb-6 flex items-center gap-2" data-magicpath-id="19" data-magicpath-path="RepresentativeStepForm.tsx">
              <User className="w-5 h-5 text-emerald-600" data-magicpath-id="20" data-magicpath-path="RepresentativeStepForm.tsx" />
              대표자 정보
            </h2>
            
            <div className="space-y-6" data-magicpath-id="21" data-magicpath-path="RepresentativeStepForm.tsx">
              {/* Representative Name */}
              <div className="space-y-2" data-magicpath-id="22" data-magicpath-path="RepresentativeStepForm.tsx">
                <label htmlFor="representativeName" className="text-sm font-medium text-slate-700" data-magicpath-id="23" data-magicpath-path="RepresentativeStepForm.tsx">
                  대표자 성명 <span className="text-red-500" data-magicpath-id="24" data-magicpath-path="RepresentativeStepForm.tsx">*</span>
                </label>
                <input id="representativeName" type="text" value={formData.representativeName} onChange={e => handleInputChange('representativeName', e.target.value)} onBlur={() => handleBlur('representativeName')} className={`w-full px-4 py-3 rounded-lg border transition-colors ${errors.representativeName ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-slate-300 focus:border-blue-500 focus:ring-blue-200'} focus:outline-none focus:ring-2`} placeholder="대표자 성명을 입력해주세요" data-magicpath-id="25" data-magicpath-path="RepresentativeStepForm.tsx" />
                {errors.representativeName && <div className="flex items-center gap-2 text-red-600 text-sm" data-magicpath-id="26" data-magicpath-path="RepresentativeStepForm.tsx">
                    <AlertCircle className="w-4 h-4" data-magicpath-id="27" data-magicpath-path="RepresentativeStepForm.tsx" />
                    <span data-magicpath-id="28" data-magicpath-path="RepresentativeStepForm.tsx">{errors.representativeName}</span>
                  </div>}
              </div>

              {/* Representative Birth Date */}
              <div className="space-y-2" data-magicpath-id="29" data-magicpath-path="RepresentativeStepForm.tsx">
                <label htmlFor="representativeBirthDate" className="text-sm font-medium text-slate-700" data-magicpath-id="30" data-magicpath-path="RepresentativeStepForm.tsx">
                  대표자 생년월일 <span className="text-red-500" data-magicpath-id="31" data-magicpath-path="RepresentativeStepForm.tsx">*</span>
                </label>
                <div className="relative" data-magicpath-id="32" data-magicpath-path="RepresentativeStepForm.tsx">
                  <input id="representativeBirthDate" type="date" value={formData.representativeBirthDate} onChange={e => handleInputChange('representativeBirthDate', e.target.value)} onBlur={() => handleBlur('representativeBirthDate')} className={`w-full px-4 py-3 pr-12 rounded-lg border transition-colors ${errors.representativeBirthDate ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-slate-300 focus:border-blue-500 focus:ring-blue-200'} focus:outline-none focus:ring-2`} data-magicpath-id="33" data-magicpath-path="RepresentativeStepForm.tsx" />
                  <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" data-magicpath-id="34" data-magicpath-path="RepresentativeStepForm.tsx" />
                </div>
                {errors.representativeBirthDate && <div className="flex items-center gap-2 text-red-600 text-sm" data-magicpath-id="35" data-magicpath-path="RepresentativeStepForm.tsx">
                    <AlertCircle className="w-4 h-4" data-magicpath-id="36" data-magicpath-path="RepresentativeStepForm.tsx" />
                    <span data-magicpath-id="37" data-magicpath-path="RepresentativeStepForm.tsx">{errors.representativeBirthDate}</span>
                  </div>}
              </div>

              {/* Representative Contact */}
              <div className="space-y-2" data-magicpath-id="38" data-magicpath-path="RepresentativeStepForm.tsx">
                <label htmlFor="representativeContact" className="text-sm font-medium text-slate-700" data-magicpath-id="39" data-magicpath-path="RepresentativeStepForm.tsx">
                  대표자 연락처 <span className="text-red-500" data-magicpath-id="40" data-magicpath-path="RepresentativeStepForm.tsx">*</span>
                </label>
                <div className="relative" data-magicpath-id="41" data-magicpath-path="RepresentativeStepForm.tsx">
                  <input id="representativeContact" type="tel" value={formData.representativeContact} onChange={e => handleInputChange('representativeContact', e.target.value)} onBlur={() => handleBlur('representativeContact')} className={`w-full px-4 py-3 pr-12 rounded-lg border transition-colors ${errors.representativeContact ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-slate-300 focus:border-blue-500 focus:ring-blue-200'} focus:outline-none focus:ring-2`} placeholder="010-0000-0000" data-magicpath-id="42" data-magicpath-path="RepresentativeStepForm.tsx" />
                  <Phone className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" data-magicpath-id="43" data-magicpath-path="RepresentativeStepForm.tsx" />
                </div>
                {errors.representativeContact && <div className="flex items-center gap-2 text-red-600 text-sm" data-magicpath-id="44" data-magicpath-path="RepresentativeStepForm.tsx">
                    <AlertCircle className="w-4 h-4" data-magicpath-id="45" data-magicpath-path="RepresentativeStepForm.tsx" />
                    <span data-magicpath-id="46" data-magicpath-path="RepresentativeStepForm.tsx">{errors.representativeContact}</span>
                  </div>}
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Fixed Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-lg" data-magicpath-id="47" data-magicpath-path="RepresentativeStepForm.tsx">
        <div className="max-w-2xl mx-auto px-4 py-4" data-magicpath-id="48" data-magicpath-path="RepresentativeStepForm.tsx">
          <div className="flex gap-3" data-magicpath-id="49" data-magicpath-path="RepresentativeStepForm.tsx">
            <button onClick={handlePreviousStep} className="flex-1 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg transition-colors" data-magicpath-id="50" data-magicpath-path="RepresentativeStepForm.tsx">
              이전단계
            </button>
            <button onClick={handleTemporarySave} className="flex-1 px-6 py-3 bg-amber-100 hover:bg-amber-200 text-amber-800 font-medium rounded-lg transition-colors" data-magicpath-id="51" data-magicpath-path="RepresentativeStepForm.tsx">
              임시저장
            </button>
            <button onClick={handleNextStep} className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed" data-magicpath-id="52" data-magicpath-path="RepresentativeStepForm.tsx">
              다음단계
            </button>
          </div>
        </div>
      </nav>
    </div>;
};
export default RepresentativeStepForm;