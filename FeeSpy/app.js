async function loadRules() {
  const res = await fetch('fees-rules.json');
  return res.json();
}

async function analyzeText(text, rules) {
  const lines = text.split(/\r?\n/);
  const hits = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    rules.forEach(rule => {
      rule.patterns.forEach(pattern => {
        if (line.toLowerCase().includes(pattern.toLowerCase())) {
          hits.push({
            line,
            rule: rule.key,
            severity: rule.severity,
            tips: rule.tips
          });
        }
      });
    });
  }
  return hits;
}

function displayResults(hits) {
  const list = document.getElementById('results-list');
  list.innerHTML = '';
  hits.forEach(hit => {
    const li = document.createElement('li');
    li.textContent = `${hit.rule.toUpperCase()}: ${hit.line} — Tips: ${hit.tips.join('; ')}`;
    li.className = hit.severity === 'high' ? 'fee-high' : 'fee-medium';
    list.appendChild(li);
  });
}

function copyDisputeMessage() {
  const template = `Subject: Request to waive fee

Hello,
I noticed a fee on my recent bill and would like clarification or a waiver if possible.
Could you please assist?
Thank you.`;
  navigator.clipboard.writeText(template).then(() => alert('Dispute message copied!'));
}

document.getElementById('analyze-btn').addEventListener('click', async () => {
  const text = document.getElementById('text-input').value;
  const rules = await loadRules();
  const hits = await analyzeText(text, rules);
  displayResults(hits);
});

document.getElementById('copy-dispute-btn').addEventListener('click', copyDisputeMessage);
