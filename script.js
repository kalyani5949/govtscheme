 
  const steps = document.querySelectorAll('.reg-form-step');
  const underlines = document.querySelectorAll('.reg-form-underline');
  const sections = document.querySelectorAll('.reg-form-step-section');

  let currentStep = 1;

  // Show the correct step
  function showStep(stepNumber) {
    sections.forEach(section => {
      section.style.display = section.dataset.step == stepNumber ? 'block' : 'none';
    });

    steps.forEach((stepEl, index) => {
      const stepIdx = index + 1;
      if (stepIdx === stepNumber) {
        stepEl.classList.add('active');
        stepEl.classList.remove('inactive');
        underlines[index].classList.add('active');
        underlines[index].classList.remove('inactive');
      } else {
        stepEl.classList.remove('active');
        stepEl.classList.add('inactive');
        underlines[index].classList.remove('active');
        underlines[index].classList.add('inactive');
      }
    });

    currentStep = stepNumber;
  }

  // Navigation buttons
  document.getElementById('nextToStep2').addEventListener('click', () => {
    // Optionally validate step 1 fields
    const step1Fields = document.querySelectorAll('[data-step="1"] input, [data-step="1"] select, [data-step="1"] textarea');
    for (let field of step1Fields) {
      if (!field.checkValidity()) {
        field.reportValidity();
        return;
      }
    }
    showStep(2);
  });

  document.getElementById('backToStep1').addEventListener('click', () => {
    showStep(1);
  });

  document.getElementById('nextToStep3').addEventListener('click', () => {
    // Optionally validate step 2 fields here
    showStep(3);
  });

  document.getElementById('backToStep2').addEventListener('click', () => {
    showStep(2);
  });

  // Initialize the form to start at Step 1
  showStep(1);

