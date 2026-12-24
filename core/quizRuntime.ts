/**
 * Автономный клиентский скрипт для собранной HTML-страницы лендинга (`assembleLanding.tsx`).
 * Обеспечивает пошаговое прохождение квиза, переключение вопросов, финальную форму и сброс без React.
 */
export const QUIZ_INLINE_SCRIPT = `
(function () {
  var sections = document.querySelectorAll('[data-block-type="quiz"]');

  sections.forEach(function (section) {
    var blockId = section.getAttribute('data-block-id') || '';
    var steps = Array.prototype.slice.call(section.querySelectorAll('[data-qz-step]'));
    var finalStep = section.querySelector('[data-qz-final]');
    var doneStep = section.querySelector('[data-qz-done]');
    var progSegs = Array.prototype.slice.call(section.querySelectorAll('[data-qz-prog]'));
    var totalQuestions = steps.length;
    var currentStep = 0;
    var answers = {};

    function updateProgress(activeIndex) {
      progSegs.forEach(function (seg, idx) {
        if (idx <= activeIndex) {
          seg.setAttribute('data-on', 'true');
        } else {
          seg.removeAttribute('data-on');
        }
      });
    }

    function showStep(idx) {
      currentStep = idx;
      steps.forEach(function (stepEl, i) {
        if (i === idx) {
          stepEl.removeAttribute('hidden');
        } else {
          stepEl.setAttribute('hidden', '');
        }
      });
      if (finalStep) {
        if (idx === totalQuestions) {
          finalStep.removeAttribute('hidden');
        } else {
          finalStep.setAttribute('hidden', '');
        }
      }
      if (doneStep) {
        if (idx > totalQuestions) {
          doneStep.removeAttribute('hidden');
        } else {
          doneStep.setAttribute('hidden', '');
        }
      }
      updateProgress(Math.min(idx, progSegs.length - 1));
    }

    steps.forEach(function (stepEl, stepIdx) {
      var opts = Array.prototype.slice.call(stepEl.querySelectorAll('[data-qz-opt]'));
      var nextBtn = stepEl.querySelector('[data-qz-next]');
      var backBtn = stepEl.querySelector('[data-qz-back]');

      opts.forEach(function (optBtn) {
        optBtn.addEventListener('click', function () {
          var val = optBtn.getAttribute('data-qz-opt') || '';
          answers[stepIdx] = val;
          opts.forEach(function (b) {
            if (b === optBtn) {
              b.setAttribute('data-selected', 'true');
              b.setAttribute('aria-pressed', 'true');
            } else {
              b.removeAttribute('data-selected');
              b.setAttribute('aria-pressed', 'false');
            }
          });
          if (nextBtn) {
            nextBtn.removeAttribute('disabled');
          }
        });
      });

      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          if (!answers[stepIdx]) return;
          showStep(stepIdx + 1);
        });
      }

      if (backBtn) {
        backBtn.addEventListener('click', function () {
          if (stepIdx > 0) showStep(stepIdx - 1);
        });
      }
    });

    if (finalStep) {
      var finalBack = finalStep.querySelector('[data-qz-back]');
      var form = finalStep.querySelector('[data-qz-form]');
      var contactInput = finalStep.querySelector('[data-qz-contact]');
      var nameInput = finalStep.querySelector('[data-qz-name]');
      var errorEl = finalStep.querySelector('[data-qz-error]');

      if (finalBack) {
        finalBack.addEventListener('click', function () {
          showStep(Math.max(0, totalQuestions - 1));
        });
      }

      if (contactInput && errorEl) {
        contactInput.addEventListener('input', function () {
          errorEl.textContent = '';
          errorEl.setAttribute('hidden', '');
        });
      }

      if (form) {
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          var contact = contactInput ? String(contactInput.value || '').trim() : '';
          var name = nameInput ? String(nameInput.value || '').trim() : '';
          if (!contact) {
            if (errorEl) {
              errorEl.textContent = 'Укажите телефон, email или Telegram для связи';
              errorEl.removeAttribute('hidden');
            }
            if (contactInput && typeof contactInput.focus === 'function') {
              contactInput.focus();
            }
            return;
          }
          if (errorEl) {
            errorEl.textContent = '';
            errorEl.setAttribute('hidden', '');
          }
          try {
            window.dispatchEvent(
              new CustomEvent('lb:quiz-submitted', {
                detail: { blockId: blockId, name: name, contact: contact, answers: answers },
              }),
            );
          } catch (_err) {}
          showStep(totalQuestions + 1);
        });
      }
    }

    if (doneStep) {
      var resetBtn = doneStep.querySelector('[data-qz-reset]');
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          answers = {};
          steps.forEach(function (stepEl) {
            var opts = stepEl.querySelectorAll('[data-qz-opt]');
            opts.forEach(function (b) {
              b.removeAttribute('data-selected');
              b.setAttribute('aria-pressed', 'false');
            });
            var nextBtn = stepEl.querySelector('[data-qz-next]');
            if (nextBtn) nextBtn.setAttribute('disabled', '');
          });
          var form = finalStep && finalStep.querySelector('[data-qz-form]');
          if (form) form.reset();
          showStep(0);
        });
      }
    }

    showStep(0);
  });
})();
`;
