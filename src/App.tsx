import { useMemo } from 'react';
import { Theme } from './settings/types';
import MultiStepForm from './components/generated/MultiStepForm';

let theme: Theme = 'light';

function App() {
  function setTheme(theme: Theme) {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  setTheme(theme);

  // THIS IS WHERE THE TOP LEVEL GENRATED COMPONENT WILL BE RETURNED!
  return <MultiStepForm />;
}

export default App;
