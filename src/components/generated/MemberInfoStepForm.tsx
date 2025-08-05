"use client";

import React, { useState } from 'react';
import { Users, Plus, Trash2, Upload, AlertCircle, FileText } from 'lucide-react';
interface MemberData {
  id: string;
  name: string;
  birthDate: string;
  gender: string;
  disabilityGrade: string;
  disabilityType: string;
}
interface FormData {
  members: MemberData[];
  membershipFeeDocument: File | null;
}
interface ValidationErrors {
  members?: string;
  membershipFeeDocument?: string;
}
interface MemberInfoStepFormProps {
  onPreviousStep?: () => void;
  onNextStep?: () => void;
  onTemporarySave?: () => void;
  selectedOperationType?: string;
}
const disabilityTypes = ['지체장애', '뇌병변장애', '시각장애', '청각장애', '언어장애', '지적장애', '자폐성장애', '정신장애', '신장장애', '심장장애', '호흡기장애', '간장애', '안면장애', '장루·요루장애', '뇌전증장애'];
const MemberInfoStepForm: React.FC<MemberInfoStepFormProps> = ({
  onPreviousStep,
  onNextStep,
  onTemporarySave,
  selectedOperationType = "선택된 종목"
}) => {
  const [formData, setFormData] = useState<FormData>({
    members: [{
      id: '1',
      name: '',
      birthDate: '',
      gender: '',
      disabilityGrade: '',
      disabilityType: ''
    }],
    membershipFeeDocument: null
  });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const validateMember = (member: MemberData): boolean => {
    return !!(member.name.trim() && member.birthDate && member.gender && member.disabilityGrade && member.disabilityType);
  };
  const validateForm = (): boolean => {
    const newErrors: ValidationErrors = {};
    let isValid = true;

    // Validate minimum 10 members
    if (formData.members.length < 10) {
      newErrors.members = '최소 10명의 회원 정보를 입력해주세요.';
      isValid = false;
    } else {
      // Validate each member
      const invalidMembers = formData.members.filter(member => !validateMember(member));
      if (invalidMembers.length > 0) {
        newErrors.members = '모든 회원의 정보를 완전히 입력해주세요.';
        isValid = false;
      }
    }

    // Validate membership fee document
    if (!formData.membershipFeeDocument) {
      newErrors.membershipFeeDocument = '회비납부내역 파일을 첨부해주세요.';
      isValid = false;
    }
    setErrors(newErrors);
    return isValid;
  };
  const addMember = () => {
    const newMember: MemberData = {
      id: Date.now().toString(),
      name: '',
      birthDate: '',
      gender: '',
      disabilityGrade: '',
      disabilityType: ''
    };
    setFormData(prev => ({
      ...prev,
      members: [...prev.members, newMember]
    }));
  };
  const removeMember = (id: string) => {
    if (formData.members.length > 1) {
      setFormData(prev => ({
        ...prev,
        members: prev.members.filter(member => member.id !== id)
      }));
    }
  };
  const updateMember = (id: string, field: keyof MemberData, value: string) => {
    setFormData(prev => ({
      ...prev,
      members: prev.members.map(member => member.id === id ? {
        ...member,
        [field]: value
      } : member)
    }));
  };
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
      if (allowedTypes.includes(file.type)) {
        setFormData(prev => ({
          ...prev,
          membershipFeeDocument: file
        }));
        setErrors(prev => ({
          ...prev,
          membershipFeeDocument: undefined
        }));
      } else {
        setErrors(prev => ({
          ...prev,
          membershipFeeDocument: 'JPG, PNG, PDF 파일만 업로드 가능합니다.'
        }));
      }
    }
  };
  const handlePreviousStep = () => {
    onPreviousStep?.();
  };
  const handleTemporarySave = () => {
    localStorage.setItem('memberFormData', JSON.stringify(formData));
    onTemporarySave?.();
  };
  const handleNextStep = () => {
    if (validateForm()) {
      onNextStep?.();
    }
  };
  return <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex flex-col" data-magicpath-id="0" data-magicpath-path="MemberInfoStepForm.tsx">
      <main className="flex-1 px-4 py-8 pb-32" data-magicpath-id="1" data-magicpath-path="MemberInfoStepForm.tsx">
        <div className="max-w-4xl mx-auto" data-magicpath-id="2" data-magicpath-path="MemberInfoStepForm.tsx">
          <header className="mb-8" data-magicpath-id="3" data-magicpath-path="MemberInfoStepForm.tsx">
            <h1 className="text-3xl font-bold text-slate-900 mb-2" data-magicpath-id="4" data-magicpath-path="MemberInfoStepForm.tsx">회원 정보 입력</h1>
            <p className="text-slate-600" data-magicpath-id="5" data-magicpath-path="MemberInfoStepForm.tsx">
              <span className="font-medium text-blue-600" data-magicpath-id="6" data-magicpath-path="MemberInfoStepForm.tsx">{selectedOperationType}</span> 종목의 회원 정보를 입력해주세요.
            </p>
          </header>

          {/* Members Section */}
          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-6" data-magicpath-id="7" data-magicpath-path="MemberInfoStepForm.tsx">
            <div className="flex items-center justify-between mb-6" data-magicpath-id="8" data-magicpath-path="MemberInfoStepForm.tsx">
              <h2 className="text-xl font-semibold text-slate-900 flex items-center gap-2" data-magicpath-id="9" data-magicpath-path="MemberInfoStepForm.tsx">
                <Users className="w-5 h-5 text-blue-600" data-magicpath-id="10" data-magicpath-path="MemberInfoStepForm.tsx" />
                회원 정보 ({formData.members.length}명)
              </h2>
              <button onClick={addMember} className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors" data-magicpath-id="11" data-magicpath-path="MemberInfoStepForm.tsx">
                <Plus className="w-4 h-4" data-magicpath-id="12" data-magicpath-path="MemberInfoStepForm.tsx" />
                회원 추가
              </button>
            </div>

            {formData.members.length < 10 && <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg" data-magicpath-id="13" data-magicpath-path="MemberInfoStepForm.tsx">
                <div className="flex items-center gap-2 text-amber-800" data-magicpath-id="14" data-magicpath-path="MemberInfoStepForm.tsx">
                  <AlertCircle className="w-4 h-4" data-magicpath-id="15" data-magicpath-path="MemberInfoStepForm.tsx" />
                  <span className="text-sm font-medium" data-magicpath-id="16" data-magicpath-path="MemberInfoStepForm.tsx">
                    최소 10명의 회원 정보가 필요합니다. (현재 {formData.members.length}명)
                  </span>
                </div>
              </div>}

            <div className="space-y-6" data-magicpath-id="17" data-magicpath-path="MemberInfoStepForm.tsx">
              {formData.members.map((member, index) => <div key={member.id} className="p-6 border border-slate-200 rounded-xl bg-slate-50" data-magicpath-id="18" data-magicpath-path="MemberInfoStepForm.tsx">
                  <div className="flex items-center justify-between mb-4" data-magicpath-id="19" data-magicpath-path="MemberInfoStepForm.tsx">
                    <h3 className="text-lg font-medium text-slate-900" data-magicpath-id="20" data-magicpath-path="MemberInfoStepForm.tsx">
                      회원 {index + 1}
                    </h3>
                    {formData.members.length > 1 && <button onClick={() => removeMember(member.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" data-magicpath-id="21" data-magicpath-path="MemberInfoStepForm.tsx">
                        <Trash2 className="w-4 h-4" data-magicpath-id="22" data-magicpath-path="MemberInfoStepForm.tsx" />
                      </button>}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" data-magicpath-id="23" data-magicpath-path="MemberInfoStepForm.tsx">
                    {/* Name */}
                    <div className="space-y-2" data-magicpath-id="24" data-magicpath-path="MemberInfoStepForm.tsx">
                      <label className="text-sm font-medium text-slate-700" data-magicpath-id="25" data-magicpath-path="MemberInfoStepForm.tsx">
                        성명 <span className="text-red-500" data-magicpath-id="26" data-magicpath-path="MemberInfoStepForm.tsx">*</span>
                      </label>
                      <input type="text" value={member.name} onChange={e => updateMember(member.id, 'name', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-colors" placeholder="회원 성명" data-magicpath-id="27" data-magicpath-path="MemberInfoStepForm.tsx" />
                    </div>

                    {/* Birth Date */}
                    <div className="space-y-2" data-magicpath-id="28" data-magicpath-path="MemberInfoStepForm.tsx">
                      <label className="text-sm font-medium text-slate-700" data-magicpath-id="29" data-magicpath-path="MemberInfoStepForm.tsx">
                        생년월일 <span className="text-red-500" data-magicpath-id="30" data-magicpath-path="MemberInfoStepForm.tsx">*</span>
                      </label>
                      <input type="date" value={member.birthDate} onChange={e => updateMember(member.id, 'birthDate', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-colors" data-magicpath-id="31" data-magicpath-path="MemberInfoStepForm.tsx" />
                    </div>

                    {/* Gender */}
                    <div className="space-y-2" data-magicpath-id="32" data-magicpath-path="MemberInfoStepForm.tsx">
                      <label className="text-sm font-medium text-slate-700" data-magicpath-id="33" data-magicpath-path="MemberInfoStepForm.tsx">
                        성별 <span className="text-red-500" data-magicpath-id="34" data-magicpath-path="MemberInfoStepForm.tsx">*</span>
                      </label>
                      <select value={member.gender} onChange={e => updateMember(member.id, 'gender', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-colors appearance-none" data-magicpath-id="35" data-magicpath-path="MemberInfoStepForm.tsx">
                        <option value="" data-magicpath-id="36" data-magicpath-path="MemberInfoStepForm.tsx">성별 선택</option>
                        <option value="male" data-magicpath-id="37" data-magicpath-path="MemberInfoStepForm.tsx">남성</option>
                        <option value="female" data-magicpath-id="38" data-magicpath-path="MemberInfoStepForm.tsx">여성</option>
                      </select>
                    </div>

                    {/* Disability Grade */}
                    <div className="space-y-2" data-magicpath-id="39" data-magicpath-path="MemberInfoStepForm.tsx">
                      <label className="text-sm font-medium text-slate-700" data-magicpath-id="40" data-magicpath-path="MemberInfoStepForm.tsx">
                        장애등급 <span className="text-red-500" data-magicpath-id="41" data-magicpath-path="MemberInfoStepForm.tsx">*</span>
                      </label>
                      <select value={member.disabilityGrade} onChange={e => updateMember(member.id, 'disabilityGrade', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-colors appearance-none" data-magicpath-id="42" data-magicpath-path="MemberInfoStepForm.tsx">
                        <option value="" data-magicpath-id="43" data-magicpath-path="MemberInfoStepForm.tsx">장애등급 선택</option>
                        <option value="severe" data-magicpath-id="44" data-magicpath-path="MemberInfoStepForm.tsx">중증</option>
                        <option value="mild" data-magicpath-id="45" data-magicpath-path="MemberInfoStepForm.tsx">경증</option>
                      </select>
                    </div>

                    {/* Disability Type */}
                    <div className="space-y-2 md:col-span-2" data-magicpath-id="46" data-magicpath-path="MemberInfoStepForm.tsx">
                      <label className="text-sm font-medium text-slate-700" data-magicpath-id="47" data-magicpath-path="MemberInfoStepForm.tsx">
                        장애유형 <span className="text-red-500" data-magicpath-id="48" data-magicpath-path="MemberInfoStepForm.tsx">*</span>
                      </label>
                      <select value={member.disabilityType} onChange={e => updateMember(member.id, 'disabilityType', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-colors appearance-none" data-magicpath-id="49" data-magicpath-path="MemberInfoStepForm.tsx">
                        <option value="" data-magicpath-id="50" data-magicpath-path="MemberInfoStepForm.tsx">장애유형 선택</option>
                        {disabilityTypes.map(type => <option key={type} value={type} data-magicpath-id="51" data-magicpath-path="MemberInfoStepForm.tsx">{type}</option>)}
                      </select>
                    </div>
                  </div>
                </div>)}
            </div>

            {errors.members && <div className="mt-4 flex items-center gap-2 text-red-600 text-sm" data-magicpath-id="52" data-magicpath-path="MemberInfoStepForm.tsx">
                <AlertCircle className="w-4 h-4" data-magicpath-id="53" data-magicpath-path="MemberInfoStepForm.tsx" />
                <span data-magicpath-id="54" data-magicpath-path="MemberInfoStepForm.tsx">{errors.members}</span>
              </div>}
          </section>

          {/* Membership Fee Document Section */}
          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6" data-magicpath-id="55" data-magicpath-path="MemberInfoStepForm.tsx">
            <h2 className="text-xl font-semibold text-slate-900 mb-6 flex items-center gap-2" data-magicpath-id="56" data-magicpath-path="MemberInfoStepForm.tsx">
              <FileText className="w-5 h-5 text-emerald-600" data-magicpath-id="57" data-magicpath-path="MemberInfoStepForm.tsx" />
              회비납부내역
            </h2>

            <div className="space-y-4" data-magicpath-id="58" data-magicpath-path="MemberInfoStepForm.tsx">
              <div className="space-y-2" data-magicpath-id="59" data-magicpath-path="MemberInfoStepForm.tsx">
                <label className="text-sm font-medium text-slate-700" data-magicpath-id="60" data-magicpath-path="MemberInfoStepForm.tsx">
                  회비납부내역 첨부 <span className="text-red-500" data-magicpath-id="61" data-magicpath-path="MemberInfoStepForm.tsx">*</span>
                </label>
                <div className="relative" data-magicpath-id="62" data-magicpath-path="MemberInfoStepForm.tsx">
                  <input type="file" accept=".jpg,.jpeg,.png,.pdf" onChange={handleFileUpload} className="hidden" id="membershipFeeDocument" data-magicpath-id="63" data-magicpath-path="MemberInfoStepForm.tsx" />
                  <label htmlFor="membershipFeeDocument" className={`flex items-center justify-center gap-3 w-full px-6 py-8 border-2 border-dashed rounded-xl cursor-pointer transition-colors ${errors.membershipFeeDocument ? 'border-red-300 bg-red-50 hover:bg-red-100' : 'border-slate-300 bg-slate-50 hover:bg-slate-100'}`} data-magicpath-id="64" data-magicpath-path="MemberInfoStepForm.tsx">
                    <Upload className="w-6 h-6 text-slate-400" data-magicpath-id="65" data-magicpath-path="MemberInfoStepForm.tsx" />
                    <div className="text-center" data-magicpath-id="66" data-magicpath-path="MemberInfoStepForm.tsx">
                      <p className="text-sm font-medium text-slate-700" data-magicpath-id="67" data-magicpath-path="MemberInfoStepForm.tsx">
                        파일을 선택하거나 여기로 드래그하세요
                      </p>
                      <p className="text-xs text-slate-500 mt-1" data-magicpath-id="68" data-magicpath-path="MemberInfoStepForm.tsx">
                        JPG, PNG, PDF 파일만 업로드 가능 (최대 10MB)
                      </p>
                    </div>
                  </label>
                </div>

                {formData.membershipFeeDocument && <div className="flex items-center gap-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg" data-magicpath-id="69" data-magicpath-path="MemberInfoStepForm.tsx">
                    <FileText className="w-5 h-5 text-emerald-600" data-magicpath-id="70" data-magicpath-path="MemberInfoStepForm.tsx" />
                    <div className="flex-1" data-magicpath-id="71" data-magicpath-path="MemberInfoStepForm.tsx">
                      <p className="text-sm font-medium text-emerald-800" data-magicpath-id="72" data-magicpath-path="MemberInfoStepForm.tsx">
                        {formData.membershipFeeDocument.name}
                      </p>
                      <p className="text-xs text-emerald-600" data-magicpath-id="73" data-magicpath-path="MemberInfoStepForm.tsx">
                        {(formData.membershipFeeDocument.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                    <button onClick={() => setFormData(prev => ({
                  ...prev,
                  membershipFeeDocument: null
                }))} className="p-1 text-emerald-600 hover:bg-emerald-100 rounded" data-magicpath-id="74" data-magicpath-path="MemberInfoStepForm.tsx">
                      <Trash2 className="w-4 h-4" data-magicpath-id="75" data-magicpath-path="MemberInfoStepForm.tsx" />
                    </button>
                  </div>}

                {errors.membershipFeeDocument && <div className="flex items-center gap-2 text-red-600 text-sm" data-magicpath-id="76" data-magicpath-path="MemberInfoStepForm.tsx">
                    <AlertCircle className="w-4 h-4" data-magicpath-id="77" data-magicpath-path="MemberInfoStepForm.tsx" />
                    <span data-magicpath-id="78" data-magicpath-path="MemberInfoStepForm.tsx">{errors.membershipFeeDocument}</span>
                  </div>}
              </div>

              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg" data-magicpath-id="79" data-magicpath-path="MemberInfoStepForm.tsx">
                <h4 className="text-sm font-medium text-blue-800 mb-2" data-magicpath-id="80" data-magicpath-path="MemberInfoStepForm.tsx">첨부 파일 안내</h4>
                <ul className="text-xs text-blue-700 space-y-1" data-magicpath-id="81" data-magicpath-path="MemberInfoStepForm.tsx">
                  <li data-magicpath-id="82" data-magicpath-path="MemberInfoStepForm.tsx">• 회원들의 회비납부내역을 확인할 수 있는 문서를 첨부해주세요</li>
                  <li data-magicpath-id="83" data-magicpath-path="MemberInfoStepForm.tsx">• 은행 입금내역서, 계좌이체 확인서 등이 가능합니다</li>
                  <li data-magicpath-id="84" data-magicpath-path="MemberInfoStepForm.tsx">• JPG, PNG, PDF 형식만 업로드 가능합니다</li>
                  <li data-magicpath-id="85" data-magicpath-path="MemberInfoStepForm.tsx">• 파일 크기는 최대 10MB까지 가능합니다</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Fixed Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-lg" data-magicpath-id="86" data-magicpath-path="MemberInfoStepForm.tsx">
        <div className="max-w-4xl mx-auto px-4 py-4" data-magicpath-id="87" data-magicpath-path="MemberInfoStepForm.tsx">
          <div className="flex gap-3" data-magicpath-id="88" data-magicpath-path="MemberInfoStepForm.tsx">
            <button onClick={handlePreviousStep} className="flex-1 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg transition-colors" data-magicpath-id="89" data-magicpath-path="MemberInfoStepForm.tsx">
              이전단계
            </button>
            <button onClick={handleTemporarySave} className="flex-1 px-6 py-3 bg-amber-100 hover:bg-amber-200 text-amber-800 font-medium rounded-lg transition-colors" data-magicpath-id="90" data-magicpath-path="MemberInfoStepForm.tsx">
              임시저장
            </button>
            <button onClick={handleNextStep} className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed" data-magicpath-id="91" data-magicpath-path="MemberInfoStepForm.tsx">
              다음단계
            </button>
          </div>
        </div>
      </nav>
    </div>;
};
export default MemberInfoStepForm;