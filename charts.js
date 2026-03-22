/* ═══════════════════════════════════════════════════════════
   CHARTS — Chart.js rendering for all dashboard visualizations
   ═══════════════════════════════════════════════════════════ */

Chart.register(ChartDataLabels);

// ──── Defaults ────
Chart.defaults.font.family = "'DM Sans', sans-serif";
Chart.defaults.font.size = 12;
Chart.defaults.color = '#6B5E56';
Chart.defaults.plugins.legend.labels.usePointStyle = true;
Chart.defaults.plugins.legend.labels.padding = 16;
Chart.defaults.plugins.datalabels.display = false;   // off by default

const NO_LABEL = { plugins: { datalabels: { display: false } } };

function pctLabel(ctx) {
  const v = ctx.dataset.data[ctx.dataIndex];
  return v >= 4 ? v + '%' : '';
}

// ──── Color helpers ────
function palSlice(n) { return PAL.slice(0, n); }
function alpha(hex, a) {
  const r = parseInt(hex.slice(1,3),16);
  const g = parseInt(hex.slice(3,5),16);
  const b = parseInt(hex.slice(5,7),16);
  return `rgba(${r},${g},${b},${a})`;
}

// ═══════════════════════════════════════════════════════════
//   SECTION: PERFIL
// ═══════════════════════════════════════════════════════════

// Perfil de agentes
new Chart('chartPerfil', {
  type: 'doughnut',
  data: {
    labels: DATA_PERFIL.labels,
    datasets: [{
      data: DATA_PERFIL.values,
      backgroundColor: palSlice(5),
      borderWidth: 2,
      borderColor: '#fff'
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    layout: { padding: { bottom: 10 } },
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          font: { size: 11 },
          boxWidth: 12,
          padding: 10,
          generateLabels: function(chart) {
            const data = chart.data;
            return data.labels.map((label, i) => ({
              text: label.length > 35 ? label.substring(0, 35) + '…' : label,
              fillStyle: data.datasets[0].backgroundColor[i],
              strokeStyle: '#fff',
              lineWidth: 1,
              index: i,
              hidden: false
            }));
          }
        }
      },
      datalabels: {
        display: true,
        color: '#fff',
        font: { weight: 600, size: 12 },
        formatter: (v, ctx) => {
          const pct = DATA_PERFIL.pct[ctx.dataIndex];
          return pct >= 10 ? pct + '%' : '';
        }
      }
    }
  }
});

// Faixa Etária
new Chart('chartIdade', {
  type: 'bar',
  data: {
    labels: DATA_IDADE.labels,
    datasets: [{
      label: 'Respondentes',
      data: DATA_IDADE.values,
      backgroundColor: COLORS.terracota,
      borderRadius: 6,
      maxBarThickness: 48
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false },
      datalabels: {
        display: true,
        anchor: 'end',
        align: 'top',
        color: COLORS.terracota,
        font: { weight: 600, size: 11 },
        formatter: (v, ctx) => DATA_IDADE.pct[ctx.dataIndex] + '%'
      }
    },
    scales: {
      y: { beginAtZero: true, grid: { color: '#E8DFD4' } },
      x: { grid: { display: false } }
    }
  }
});

// Gênero
new Chart('chartGenero', {
  type: 'doughnut',
  data: {
    labels: DATA_GENERO.labels,
    datasets: [{
      data: DATA_GENERO.values,
      backgroundColor: [COLORS.azul, COLORS.rosa, '#ccc'],
      borderWidth: 2,
      borderColor: '#fff'
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' },
      datalabels: {
        display: true,
        color: '#fff',
        font: { weight: 600, size: 13 },
        formatter: (v, ctx) => DATA_GENERO.pct[ctx.dataIndex] + '%'
      }
    }
  }
});

// Cor / Raça
new Chart('chartRaca', {
  type: 'doughnut',
  data: {
    labels: DATA_RACA.labels,
    datasets: [{
      data: DATA_RACA.values,
      backgroundColor: [COLORS.cafe, COLORS.ocre, COLORS.azulClaro, COLORS.verde, '#ccc'],
      borderWidth: 2,
      borderColor: '#fff'
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' },
      datalabels: {
        display: true,
        color: '#fff',
        font: { weight: 600, size: 12 },
        formatter: (v, ctx) => {
          const p = DATA_RACA.pct[ctx.dataIndex];
          return p >= 5 ? p + '%' : '';
        }
      }
    }
  }
});

// Tempo de atuação
new Chart('chartTempo', {
  type: 'bar',
  data: {
    labels: DATA_TEMPO.labels,
    datasets: [{
      label: 'Respondentes',
      data: DATA_TEMPO.values,
      backgroundColor: COLORS.verde,
      borderRadius: 6,
      maxBarThickness: 48
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false },
      datalabels: {
        display: true, anchor: 'end', align: 'top',
        color: COLORS.verde, font: { weight: 600, size: 11 },
        formatter: (v, ctx) => DATA_TEMPO.pct[ctx.dataIndex] + '%'
      }
    },
    scales: {
      y: { beginAtZero: true, grid: { color: '#E8DFD4' } },
      x: { grid: { display: false }, ticks: { font: { size: 10 }, maxRotation: 45, minRotation: 25 } }
    }
  }
});

// Faixa de renda
new Chart('chartRenda', {
  type: 'bar',
  data: {
    labels: DATA_RENDA.labels,
    datasets: [{
      label: 'Respondentes',
      data: DATA_RENDA.values,
      backgroundColor: COLORS.ocre,
      borderRadius: 6,
      maxBarThickness: 48
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false },
      datalabels: {
        display: true, anchor: 'end', align: 'top',
        color: COLORS.cafe, font: { weight: 600, size: 11 },
        formatter: (v, ctx) => DATA_RENDA.pct[ctx.dataIndex] + '%'
      }
    },
    scales: {
      y: { beginAtZero: true, grid: { color: '#E8DFD4' } },
      x: { grid: { display: false }, ticks: { font: { size: 10 } } }
    }
  }
});

// Recompensa
new Chart('chartRecompensa', {
  type: 'bar',
  data: {
    labels: DATA_RECOMPENSA.labels,
    datasets: [{
      label: 'N respondentes',
      data: DATA_RECOMPENSA.values,
      backgroundColor: palSlice(5).map(c => alpha(c, 0.8)),
      borderColor: palSlice(5),
      borderWidth: 1,
      borderRadius: 6,
      maxBarThickness: 40
    }]
  },
  options: {
    indexAxis: 'y',
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      datalabels: {
        display: true, anchor: 'end', align: 'right',
        color: '#2D2420', font: { weight: 600, size: 12 },
        formatter: (v, ctx) => DATA_RECOMPENSA.pct[ctx.dataIndex] + '%'
      }
    },
    scales: {
      x: { beginAtZero: true, grid: { color: '#E8DFD4' } },
      y: { grid: { display: false }, ticks: { font: { size: 11 }, callback: function(value) {
        const label = this.getLabelForValue(value);
        if (label.length > 30) return label.substring(0, 30) + '…';
        return label;
      } } }
    }
  }
});

// ═══════════════════════════════════════════════════════════
//   SECTION: TRABALHO
// ═══════════════════════════════════════════════════════════

new Chart('chartGeraRenda', {
  type: 'doughnut',
  data: {
    labels: DATA_GERA_RENDA.labels,
    datasets: [{
      data: DATA_GERA_RENDA.values,
      backgroundColor: [COLORS.verde, '#ddd'],
      borderWidth: 2, borderColor: '#fff'
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' },
      datalabels: {
        display: true, color: '#fff',
        font: { weight: 700, size: 16 },
        formatter: (v, ctx) => DATA_GERA_RENDA.pct[ctx.dataIndex] + '%'
      }
    }
  }
});

new Chart('chartPropRenda', {
  type: 'bar',
  data: {
    labels: DATA_PROP_RENDA.labels,
    datasets: [{
      data: DATA_PROP_RENDA.values,
      backgroundColor: COLORS.azul,
      borderRadius: 6, maxBarThickness: 48
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false },
      datalabels: {
        display: true, anchor: 'end', align: 'top',
        color: COLORS.azul, font: { weight: 600, size: 11 },
        formatter: (v, ctx) => DATA_PROP_RENDA.pct[ctx.dataIndex] + '%'
      }
    },
    scales: {
      y: { beginAtZero: true, grid: { color: '#E8DFD4' } },
      x: { grid: { display: false } }
    }
  }
});

new Chart('chartHoras', {
  type: 'bar',
  data: {
    labels: DATA_HORAS.labels,
    datasets: [{
      data: DATA_HORAS.values,
      backgroundColor: COLORS.roxo,
      borderRadius: 6, maxBarThickness: 48
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false },
      datalabels: {
        display: true, anchor: 'end', align: 'top',
        color: COLORS.roxo, font: { weight: 600, size: 11 },
        formatter: (v, ctx) => DATA_HORAS.pct[ctx.dataIndex] + '%'
      }
    },
    scales: {
      y: { beginAtZero: true, grid: { color: '#E8DFD4' } },
      x: { grid: { display: false } }
    }
  }
});

new Chart('chartVinculo', {
  type: 'doughnut',
  data: {
    labels: DATA_VINCULO.labels,
    datasets: [{
      data: DATA_VINCULO.values,
      backgroundColor: [COLORS.azul, COLORS.ocre, COLORS.rosa, '#ccc'],
      borderWidth: 2, borderColor: '#fff'
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { position: 'bottom', labels: { font: { size: 11 } } },
      datalabels: {
        display: true, color: '#fff',
        font: { weight: 600, size: 12 },
        formatter: (v, ctx) => {
          const p = DATA_VINCULO.pct[ctx.dataIndex];
          return p >= 5 ? p + '%' : '';
        }
      }
    }
  }
});

new Chart('chartPrevidencia', {
  type: 'doughnut',
  data: {
    labels: DATA_PREVIDENCIA.labels,
    datasets: [{
      data: DATA_PREVIDENCIA.values,
      backgroundColor: [COLORS.verde, alpha(COLORS.terracota, 0.5)],
      borderWidth: 2, borderColor: '#fff'
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' },
      datalabels: {
        display: true, color: '#fff',
        font: { weight: 700, size: 15 },
        formatter: (v, ctx) => DATA_PREVIDENCIA.pct[ctx.dataIndex] + '%'
      }
    }
  }
});

new Chart('chartOrganizacao', {
  type: 'doughnut',
  data: {
    labels: DATA_ORGANIZACAO.labels,
    datasets: [{
      data: DATA_ORGANIZACAO.values,
      backgroundColor: palSlice(5),
      borderWidth: 2, borderColor: '#fff'
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { position: 'bottom', labels: { font: { size: 11 } } },
      datalabels: {
        display: true, color: '#fff',
        font: { weight: 600, size: 12 },
        formatter: (v, ctx) => {
          const p = DATA_ORGANIZACAO.pct[ctx.dataIndex];
          return p >= 5 ? p + '%' : '';
        }
      }
    }
  }
});

// ═══════════════════════════════════════════════════════════
//   SECTION: PRODUTIVA
// ═══════════════════════════════════════════════════════════

new Chart('chartProdutos', {
  type: 'bar',
  data: {
    labels: DATA_PRODUTOS.labels,
    datasets: [{
      data: DATA_PRODUTOS.pct,
      backgroundColor: DATA_PRODUTOS.labels.map((_, i) => alpha(PAL[i % PAL.length], 0.8)),
      borderColor: DATA_PRODUTOS.labels.map((_, i) => PAL[i % PAL.length]),
      borderWidth: 1,
      borderRadius: 4,
      maxBarThickness: 40
    }]
  },
  options: {
    indexAxis: 'y',
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      datalabels: {
        display: true, anchor: 'end', align: 'right',
        color: '#2D2420', font: { weight: 600, size: 11 },
        formatter: v => v + '%'
      }
    },
    scales: {
      x: { beginAtZero: true, max: 60, grid: { color: '#E8DFD4' }, ticks: { callback: v => v + '%' } },
      y: { grid: { display: false }, ticks: { font: { size: 11 } } }
    }
  }
});

new Chart('chartGastos', {
  type: 'bar',
  data: {
    labels: DATA_GASTOS.labels,
    datasets: [{
      label: '% Alto / Muito alto',
      data: DATA_GASTOS.altoMuitoAlto,
      backgroundColor: COLORS.terracota,
      borderRadius: 6, maxBarThickness: 48
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: true },
      datalabels: {
        display: true, anchor: 'end', align: 'top',
        color: COLORS.terracota, font: { weight: 600, size: 12 },
        formatter: v => v + '%'
      }
    },
    scales: {
      y: { beginAtZero: true, max: 65, grid: { color: '#E8DFD4' }, ticks: { callback: v => v + '%' } },
      x: { grid: { display: false }, ticks: { font: { size: 10 } } }
    }
  }
});

new Chart('chartCanais', {
  type: 'bar',
  data: {
    labels: DATA_CANAIS.labels,
    datasets: [
      {
        label: 'Comercialização (%)',
        data: DATA_CANAIS.comercializacao,
        backgroundColor: COLORS.azul,
        borderRadius: 4, maxBarThickness: 32
      },
      {
        label: 'Divulgação (%)',
        data: DATA_CANAIS.divulgacao,
        backgroundColor: COLORS.ocre,
        borderRadius: 4, maxBarThickness: 32
      }
    ]
  },
  options: {
    indexAxis: 'y',
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      datalabels: {
        display: true, anchor: 'end', align: 'right',
        color: '#2D2420', font: { weight: 500, size: 10 },
        formatter: v => v > 0 ? v + '%' : ''
      }
    },
    scales: {
      x: { beginAtZero: true, max: 90, grid: { color: '#E8DFD4' }, ticks: { callback: v => v + '%' } },
      y: { grid: { display: false }, ticks: { font: { size: 11 } } }
    }
  }
});

new Chart('chartResultado', {
  type: 'doughnut',
  data: {
    labels: DATA_RESULTADO.labels,
    datasets: [{
      data: DATA_RESULTADO.values,
      backgroundColor: [COLORS.verde, COLORS.ocre, COLORS.terracota, '#ccc'],
      borderWidth: 2, borderColor: '#fff'
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' },
      datalabels: {
        display: true, color: '#fff',
        font: { weight: 600, size: 13 },
        formatter: (v, ctx) => {
          const p = DATA_RESULTADO.pct[ctx.dataIndex];
          return p >= 5 ? p + '%' : '';
        }
      }
    }
  }
});

new Chart('chartPrejuizo', {
  type: 'doughnut',
  data: {
    labels: DATA_PREJUIZO.labels,
    datasets: [{
      data: DATA_PREJUIZO.values,
      backgroundColor: [COLORS.verde, COLORS.terracota, '#ccc'],
      borderWidth: 2, borderColor: '#fff'
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' },
      datalabels: {
        display: true, color: '#fff',
        font: { weight: 600, size: 13 },
        formatter: (v, ctx) => {
          const p = DATA_PREJUIZO.pct[ctx.dataIndex];
          return p >= 5 ? p + '%' : '';
        }
      }
    }
  }
});

new Chart('chartDesafios', {
  type: 'bar',
  data: {
    labels: DATA_DESAFIOS.labels,
    datasets: [{
      data: DATA_DESAFIOS.pct,
      backgroundColor: DATA_DESAFIOS.labels.map((_, i) => alpha(PAL[i % PAL.length], 0.75)),
      borderColor: DATA_DESAFIOS.labels.map((_, i) => PAL[i % PAL.length]),
      borderWidth: 1, borderRadius: 4, maxBarThickness: 36
    }]
  },
  options: {
    indexAxis: 'y',
    responsive: true,
    plugins: {
      legend: { display: false },
      datalabels: {
        display: true, anchor: 'end', align: 'right',
        color: '#2D2420', font: { weight: 600, size: 11 },
        formatter: v => v + '%'
      }
    },
    scales: {
      x: { beginAtZero: true, max: 70, grid: { color: '#E8DFD4' }, ticks: { callback: v => v + '%' } },
      y: { grid: { display: false }, ticks: { font: { size: 11 } } }
    }
  }
});

// ═══════════════════════════════════════════════════════════
//   SECTION: FOMENTO
// ═══════════════════════════════════════════════════════════

new Chart('chartFontes', {
  type: 'bar',
  data: {
    labels: DATA_FONTES.labels,
    datasets: [{
      data: DATA_FONTES.pct,
      backgroundColor: DATA_FONTES.labels.map((_, i) => alpha(PAL[i % PAL.length], 0.8)),
      borderColor: DATA_FONTES.labels.map((_, i) => PAL[i % PAL.length]),
      borderWidth: 1, borderRadius: 4, maxBarThickness: 40
    }]
  },
  options: {
    indexAxis: 'y',
    responsive: true,
    plugins: {
      legend: { display: false },
      datalabels: {
        display: true, anchor: 'end', align: 'right',
        color: '#2D2420', font: { weight: 600, size: 11 },
        formatter: v => v + '%'
      }
    },
    scales: {
      x: { beginAtZero: true, max: 90, grid: { color: '#E8DFD4' }, ticks: { callback: v => v + '%' } },
      y: { grid: { display: false }, ticks: { font: { size: 11 } } }
    }
  }
});

new Chart('chartEditais', {
  type: 'doughnut',
  data: {
    labels: DATA_EDITAIS.labels,
    datasets: [{
      data: DATA_EDITAIS.values,
      backgroundColor: [COLORS.verde, COLORS.ocre, COLORS.terracota, COLORS.roxo, COLORS.rosa, '#ccc'],
      borderWidth: 2, borderColor: '#fff'
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { position: 'bottom', labels: { font: { size: 10 } } },
      datalabels: {
        display: true, color: '#fff',
        font: { weight: 600, size: 11 },
        formatter: (v, ctx) => {
          const p = DATA_EDITAIS.pct[ctx.dataIndex];
          return p >= 5 ? p + '%' : '';
        }
      }
    }
  }
});

new Chart('chartDireitos', {
  type: 'doughnut',
  data: {
    labels: DATA_DIREITOS.labels,
    datasets: [{
      data: DATA_DIREITOS.values,
      backgroundColor: [COLORS.verde, COLORS.terracota, COLORS.ocre, '#ccc'],
      borderWidth: 2, borderColor: '#fff'
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { position: 'bottom', labels: { font: { size: 11 } } },
      datalabels: {
        display: true, color: '#fff',
        font: { weight: 600, size: 12 },
        formatter: (v, ctx) => {
          const p = DATA_DIREITOS.pct[ctx.dataIndex];
          return p >= 8 ? p + '%' : '';
        }
      }
    }
  }
});

new Chart('chartFreqFomento', {
  type: 'bar',
  data: {
    labels: DATA_FREQ_FOMENTO.labels,
    datasets: [
      {
        label: 'Recorrente (%)',
        data: DATA_FREQ_FOMENTO.recorrente,
        backgroundColor: COLORS.verde,
        borderRadius: 4, maxBarThickness: 32
      },
      {
        label: 'Esporádico (%)',
        data: DATA_FREQ_FOMENTO.esporadico,
        backgroundColor: COLORS.ocre,
        borderRadius: 4, maxBarThickness: 32
      },
      {
        label: 'Nunca (%)',
        data: DATA_FREQ_FOMENTO.nunca,
        backgroundColor: COLORS.terracota,
        borderRadius: 4, maxBarThickness: 32
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      datalabels: {
        display: true, anchor: 'end', align: 'top',
        color: '#2D2420', font: { weight: 500, size: 10 },
        formatter: v => v + '%'
      }
    },
    scales: {
      y: { beginAtZero: true, max: 75, grid: { color: '#E8DFD4' }, ticks: { callback: v => v + '%' } },
      x: { grid: { display: false }, ticks: { font: { size: 10 } } }
    }
  }
});

new Chart('chartOrigemFomento', {
  type: 'bar',
  data: {
    labels: DATA_ORIGEM_FOMENTO.labels,
    datasets: [{
      data: DATA_ORIGEM_FOMENTO.pct,
      backgroundColor: DATA_ORIGEM_FOMENTO.labels.map((_, i) => alpha(PAL[i % PAL.length], 0.8)),
      borderColor: DATA_ORIGEM_FOMENTO.labels.map((_, i) => PAL[i % PAL.length]),
      borderWidth: 1, borderRadius: 4, maxBarThickness: 36
    }]
  },
  options: {
    indexAxis: 'y',
    responsive: true,
    plugins: {
      legend: { display: false },
      datalabels: {
        display: true, anchor: 'end', align: 'right',
        color: '#2D2420', font: { weight: 600, size: 11 },
        formatter: v => v + '%'
      }
    },
    scales: {
      x: { beginAtZero: true, max: 55, grid: { color: '#E8DFD4' }, ticks: { callback: v => v + '%' } },
      y: { grid: { display: false }, ticks: { font: { size: 11 } } }
    }
  }
});

new Chart('chartApoio', {
  type: 'bar',
  data: {
    labels: DATA_APOIO.labels,
    datasets: [{
      data: DATA_APOIO.pct,
      backgroundColor: palSlice(5).map(c => alpha(c, 0.8)),
      borderColor: palSlice(5),
      borderWidth: 1, borderRadius: 6, maxBarThickness: 56
    }]
  },
  options: {
    indexAxis: 'y',
    responsive: true,
    plugins: {
      legend: { display: false },
      datalabels: {
        display: true, anchor: 'end', align: 'right',
        color: '#2D2420', font: { weight: 600, size: 12 },
        formatter: v => v + '%'
      }
    },
    scales: {
      x: { beginAtZero: true, max: 55, grid: { color: '#E8DFD4' }, ticks: { callback: v => v + '%' } },
      y: { grid: { display: false }, ticks: { font: { size: 11 } } }
    }
  }
});

// ═══════════════════════════════════════════════════════════
//   SECTION: RISCOS
// ═══════════════════════════════════════════════════════════

new Chart('chartRiscos', {
  type: 'bar',
  data: {
    labels: DATA_RISCOS.labels,
    datasets: [{
      data: DATA_RISCOS.pct,
      backgroundColor: DATA_RISCOS.labels.map((_, i) => {
        const intensity = 1 - (i * 0.08);
        return alpha(COLORS.terracota, intensity);
      }),
      borderColor: COLORS.terracota,
      borderWidth: 1, borderRadius: 4, maxBarThickness: 44
    }]
  },
  options: {
    indexAxis: 'y',
    responsive: true,
    plugins: {
      legend: { display: false },
      datalabels: {
        display: true, anchor: 'end', align: 'right',
        color: '#2D2420', font: { weight: 600, size: 12 },
        formatter: v => v + '%'
      }
    },
    scales: {
      x: { beginAtZero: true, max: 75, grid: { color: '#E8DFD4' }, ticks: { callback: v => v + '%' } },
      y: { grid: { display: false }, ticks: { font: { size: 11 } } }
    }
  }
});

// ═══════════════════════════════════════════════════════════
//   NAV TABS logic
// ═══════════════════════════════════════════════════════════

document.getElementById('navTabs').addEventListener('click', e => {
  const btn = e.target.closest('.tab');
  if (!btn) return;

  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');

  const section = btn.dataset.section;
  document.querySelectorAll('.dashboard-section').forEach(s => {
    s.classList.toggle('hidden', s.id !== 'sec-' + section);
  });

  // Trigger compare chart update on section show
  if (section === 'comparar') updateCompare();
});

// ═══════════════════════════════════════════════════════════
//   COMPARE logic
// ═══════════════════════════════════════════════════════════

let compareChartA = null, compareChartB = null;

function makeCompareChart(canvasId, key) {
  const info = COMPARE_MAP[key];
  if (!info) return null;
  const canvas = document.getElementById(canvasId);
  return new Chart(canvas, {
    type: 'bar',
    data: {
      labels: info.data.labels,
      datasets: [{
        data: info.data.pct || info.data.values,
        backgroundColor: info.data.labels.map((_, i) => alpha(PAL[i % PAL.length], 0.8)),
        borderColor: info.data.labels.map((_, i) => PAL[i % PAL.length]),
        borderWidth: 1, borderRadius: 6, maxBarThickness: 48
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        datalabels: {
          display: true, anchor: 'end', align: 'top',
          color: '#2D2420', font: { weight: 600, size: 11 },
          formatter: v => (info.data.pct ? v + '%' : v)
        }
      },
      scales: {
        y: { beginAtZero: true, grid: { color: '#E8DFD4' } },
        x: { grid: { display: false }, ticks: { font: { size: 10 } } }
      }
    }
  });
}

function updateCompare() {
  const keyA = document.getElementById('compareA').value;
  const keyB = document.getElementById('compareB').value;

  document.getElementById('compareATitle').textContent = COMPARE_MAP[keyA]?.title || '—';
  document.getElementById('compareBTitle').textContent = COMPARE_MAP[keyB]?.title || '—';

  if (compareChartA) compareChartA.destroy();
  if (compareChartB) compareChartB.destroy();

  compareChartA = makeCompareChart('chartCompareA', keyA);
  compareChartB = makeCompareChart('chartCompareB', keyB);
}

document.getElementById('compareA').addEventListener('change', updateCompare);
document.getElementById('compareB').addEventListener('change', updateCompare);
