"use client";

import React, { useState } from 'react';
import RepresentativeStepForm from './RepresentativeStepForm';
import CorporateInfoStepForm from './CorporateInfoStepForm';
import FacilityInfoStepForm from './FacilityInfoStepForm';
import MemberInfoStepForm from './MemberInfoStepForm';
interface MultiStepFormProps {
  initialStep?: number;
}
const MultiStepForm: React.FC<MultiStepFormProps> = ({
  initialStep = 1
}) => {
  const [currentStep, setCurrentStep] = useState(initialStep);
  const [selectedOperationType, setSelectedOperationType] = useState<string>('');
  const handleStepChange = (step: number) => {
    setCurrentStep(step);
  };
  const handleFacilityDataChange = (operationType: string) => {
    setSelectedOperationType(operationType);
  };
  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return <RepresentativeStepForm onPreviousStep={() => handleStepChange(currentStep - 1)} onNextStep={() => handleStepChange(2)} onTemporarySave={() => console.log('1단계 임시저장')} data-magicpath-id="0" data-magicpath-path="MultiStepForm.tsx" />;
      case 2:
        return <CorporateInfoStepForm onPreviousStep={() => handleStepChange(1)} onNextStep={() => handleStepChange(3)} onTemporarySave={() => console.log('2단계 임시저장')} data-magicpath-id="1" data-magicpath-path="MultiStepForm.tsx" />;
      case 3:
        return <FacilityInfoStepForm onPreviousStep={() => handleStepChange(2)} onNextStep={() => handleStepChange(4)} onTemporarySave={() => console.log('3단계 임시저장')} onOperationTypeChange={handleFacilityDataChange} data-magicpath-id="2" data-magicpath-path="MultiStepForm.tsx" />;
      case 4:
        return <MemberInfoStepForm onPreviousStep={() => handleStepChange(3)} onNextStep={() => handleStepChange(currentStep + 1)} onTemporarySave={() => console.log('4단계 임시저장')} selectedOperationType={selectedOperationType} data-magicpath-id="3" data-magicpath-path="MultiStepForm.tsx" />;
      default:
        return <RepresentativeStepForm onPreviousStep={() => handleStepChange(currentStep - 1)} onNextStep={() => handleStepChange(2)} onTemporarySave={() => console.log('1단계 임시저장')} data-magicpath-id="4" data-magicpath-path="MultiStepForm.tsx" />;
    }
  };
  return <div className="min-h-screen" data-magicpath-id="5" data-magicpath-path="MultiStepForm.tsx">
      {renderCurrentStep()}
    </div>;
};
export default MultiStepForm;