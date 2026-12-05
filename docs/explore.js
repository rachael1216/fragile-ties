(() => {
  const list = document.querySelector('#scores');
  const validation = document.querySelector('#validation');
  const composition = document.querySelector('#composition');
  const validationValue = document.querySelector('#validation-value');
  const compositionValue = document.querySelector('#composition-value');
  const ranking = document.querySelector('#ranking');
  const presets = document.querySelectorAll('[data-composition]');
  const entries = Array.from(list.children, row => ({
    row,
    arm: row.dataset.arm,
    name: row.querySelector('.regime-name').textContent,
    value: row.querySelector('.score-value'),
    bar: row.querySelector('.score-track span'),
  }));
  const percent = new Intl.NumberFormat('en', { maximumFractionDigits: 2 });
  const tolerance = 1e-9;

  function score(arm, weight, mix) {
    const { validation: [originalValidation, commonValidation],
            futureContact: [originalContact, commonContact] } = focalRates[arm];
    const validationRate = (1 - mix) * originalValidation + mix * commonValidation;
    const contactRate = (1 - mix) * originalContact + mix * commonContact;
    return 100 * (weight * validationRate + (1 - weight) * contactRate);
  }

  function update() {
    const weight = Number(validation.value) / 100;
    const mix = Number(composition.value) / 100;
    validationValue.value = `${percent.format(weight * 100)}%`;
    compositionValue.value = `${percent.format(mix * 100)}%`;
    const ranked = entries.map(entry => ({ ...entry, score: score(entry.arm, weight, mix) }));
    ranked.sort((first, second) => second.score - first.score);

    for (const entry of ranked) {
      entry.value.textContent = entry.score.toFixed(3);
      entry.bar.style.setProperty('--score', `${entry.score}%`);
      list.append(entry.row);
    }

    const [first, second] = ranked;
    const leaders = ranked.filter(entry => first.score - entry.score < tolerance);
    const margin = first.score - second.score;
    let description;
    if (leaders.length > 1) {
      const names = new Intl.ListFormat('en', { type: 'conjunction' });
      description = `${names.format(leaders.map(entry => entry.name))} tie for first.`;
    } else {
      const amount = margin < .0005 ? 'less than 0.001' : margin.toFixed(3);
      description = `${first.name} leads by ${amount} points over ${second.name}.`;
    }
    if (ranking.textContent !== description) ranking.textContent = description;
    for (const preset of presets) {
      preset.setAttribute('aria-pressed', weight === .5 && mix === Number(preset.dataset.composition) / 100);
    }
  }

  validation.addEventListener('input', update);
  composition.addEventListener('input', update);
  for (const preset of presets) {
    preset.addEventListener('click', () => {
      validation.value = '50';
      composition.value = preset.dataset.composition;
      update();
    });
  }
  update();
})();
