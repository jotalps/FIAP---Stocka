/*
 * Stocka — Dashboard Financeiro
 * Interações demonstrativas em JavaScript puro. Todos os dados são fictícios
 * e ficam neste arquivo: nada é enviado ou salvo.
 */
(function () {
  'use strict';

  /* ---------------------------------------------------------------
   * Dados demonstrativos (ano de 2026, valores em reais)
   * ------------------------------------------------------------- */
  var MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  var MONTHS_FULL = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];

  var REVENUE = [19800, 18600, 21400, 22900, 24300, 23700, 25100, 26800, 25900, 27300, 26900, 28450];
  var EXPENSES = [14900, 14200, 15300, 16100, 16800, 17200, 17600, 18400, 18100, 18900, 18650, 19180];
  var STOCK = [27400, 27900, 28600, 29300, 30100, 30800, 31500, 32200, 32900, 33400, 33950, 34820];
  var PREVIOUS_YEAR = { revenue: 248300, expenses: 181900, stock: 26700 };

  var PERIODS = {
    mes: { months: 1, label: 'Dezembro de 2026', compare: 'vs. novembro', phrase: 'neste mês', chart: 'Evolução mensal, com dezembro em destaque.' },
    tri: { months: 3, label: 'Outubro a dezembro de 2026', compare: 'vs. julho a setembro', phrase: 'nos últimos 3 meses', chart: 'Evolução mensal, com o último trimestre em destaque.' },
    sem: { months: 6, label: 'Julho a dezembro de 2026', compare: 'vs. janeiro a junho', phrase: 'nos últimos 6 meses', chart: 'Evolução mensal de julho a dezembro.' },
    ano: { months: 12, label: 'Janeiro a dezembro de 2026', compare: 'vs. 2025', phrase: 'neste ano', chart: 'Evolução mensal ao longo de 2026.' }
  };

  /* Participação de cada origem e destino no fluxo financeiro */
  var INFLOW_SHARES = [
    { name: 'Vendas na loja', share: 0.58 },
    { name: 'Pedidos pelo WhatsApp', share: 0.27 },
    { name: 'Vendas no atacado', share: 0.15 }
  ];
  var OUTFLOW_SHARES = [
    { name: 'Fornecedores', share: 0.42 },
    { name: 'Pessoal', share: 0.29 },
    { name: 'Estrutura', share: 0.16 },
    { name: 'Impostos e taxas', share: 0.08 },
    { name: 'Marketing', share: 0.05 }
  ];

  var TRANSACTIONS = [
    { desc: 'Venda no balcão — pedido #1284', cat: 'Vendas', date: '12/12/2026', type: 'receita', value: 386.9, status: 'Recebido' },
    { desc: 'Pedido pelo WhatsApp #1283', cat: 'Vendas', date: '12/12/2026', type: 'receita', value: 742, status: 'Recebido' },
    { desc: 'Distribuidora Grão Nobre — NF 4471', cat: 'Fornecedores', date: '11/12/2026', type: 'despesa', value: 2180, status: 'Pago' },
    { desc: 'Venda online #1279', cat: 'Vendas', date: '11/12/2026', type: 'receita', value: 1254.5, status: 'Pendente' },
    { desc: 'Aluguel do ponto comercial', cat: 'Estrutura', date: '10/12/2026', type: 'despesa', value: 3200, status: 'Pago' },
    { desc: 'Energia elétrica', cat: 'Estrutura', date: '09/12/2026', type: 'despesa', value: 486.3, status: 'Pendente' },
    { desc: 'Café Aurora — atacado, parcela 1/2', cat: 'Vendas', date: '09/12/2026', type: 'receita', value: 2960, status: 'Recebido' },
    { desc: 'Anúncios no Instagram', cat: 'Marketing', date: '08/12/2026', type: 'despesa', value: 320, status: 'Pago' },
    { desc: 'Embalagens Kraft Sul', cat: 'Fornecedores', date: '07/12/2026', type: 'despesa', value: 645.8, status: 'Atrasado' },
    { desc: 'Folha de pagamento — novembro', cat: 'Pessoal', date: '05/12/2026', type: 'despesa', value: 5840, status: 'Pago' },
    { desc: 'Venda no balcão — pedido #1262', cat: 'Vendas', date: '04/12/2026', type: 'receita', value: 518.4, status: 'Recebido' },
    { desc: 'Simples Nacional — DAS', cat: 'Impostos e taxas', date: '03/12/2026', type: 'despesa', value: 1312, status: 'Pago' }
  ];

  var BILLS = {
    pagar: {
      total: 6940,
      status: [
        { label: 'Atrasado', value: 645.8, color: 'bg-coral' },
        { label: 'Em 7 dias', value: 2350, color: 'bg-sand' },
        { label: 'Depois', value: 3944.2, color: 'bg-ink-500' }
      ],
      items: [
        { day: '07', month: 'dez', desc: 'Embalagens Kraft Sul', value: 645.8, when: 'Atrasada há 5 dias', tone: 'late' },
        { day: '14', month: 'dez', desc: 'Energia elétrica', value: 486.3, when: 'Vence em 2 dias', tone: 'soon' },
        { day: '15', month: 'dez', desc: 'Internet e telefonia', value: 189.9, when: 'Vence em 3 dias', tone: 'soon' },
        { day: '16', month: 'dez', desc: 'Distribuidora Grão Nobre — NF 4502', value: 1673.8, when: 'Vence em 4 dias', tone: 'soon' },
        { day: '22', month: 'dez', desc: '13º salário — 2ª parcela', value: 2920, when: 'Vence em 10 dias', tone: 'later' },
        { day: '28', month: 'dez', desc: 'Contabilidade Prisma', value: 1024.2, when: 'Vence em 16 dias', tone: 'later' }
      ]
    },
    receber: {
      total: 9815,
      status: [
        { label: 'Atrasado', value: 1120, color: 'bg-coral' },
        { label: 'Em 7 dias', value: 4214.5, color: 'bg-sand' },
        { label: 'Depois', value: 4480.5, color: 'bg-ink-500' }
      ],
      items: [
        { day: '04', month: 'dez', desc: 'Bistrô Jardim — pedido #1241', value: 1120, when: 'Atrasada há 8 dias', tone: 'late' },
        { day: '15', month: 'dez', desc: 'Café Aurora — atacado, parcela 2/2', value: 2960, when: 'Vence em 3 dias', tone: 'soon' },
        { day: '18', month: 'dez', desc: 'Venda online #1279', value: 1254.5, when: 'Vence em 6 dias', tone: 'soon' },
        { day: '23', month: 'dez', desc: 'Padaria Trigo & Mel — atacado', value: 2730.5, when: 'Vence em 11 dias', tone: 'later' },
        { day: '30', month: 'dez', desc: 'Repasse de vendas no cartão', value: 1750, when: 'Vence em 18 dias', tone: 'later' }
      ]
    }
  };

  /* ---------------------------------------------------------------
   * Utilitários
   * ------------------------------------------------------------- */
  var state = { period: 'mes', txFilter: 'todas', txQuery: '', billsTab: 'pagar' };
  var app = document.getElementById('app');
  var desktop = window.matchMedia('(min-width: 64rem)');

  var currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  var decimal = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  function money(value) {
    return currency.format(value).replace(/\u00a0/g, ' ');
  }

  function percent(value) {
    return (value >= 0 ? '+' : '−') + decimal.format(Math.abs(value)) + '%';
  }

  function sum(list, from, to) {
    var total = 0;
    for (var i = from; i < to; i++) total += list[i];
    return total;
  }

  function byId(id) {
    return document.getElementById(id);
  }

  function icon(name, classes) {
    return '<svg class="icon ' + classes + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  }

  function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, function (char) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char];
    });
  }

  /* Remove acentos e caixa para comparar textos na pesquisa */
  function normalize(text) {
    return String(text).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  /* Totais do período selecionado e do período anterior equivalente */
  function getTotals(key) {
    var months = PERIODS[key].months;
    var start = 12 - months;
    var revenue = sum(REVENUE, start, 12);
    var expenses = sum(EXPENSES, start, 12);
    var previous = months === 12
      ? PREVIOUS_YEAR
      : { revenue: sum(REVENUE, start - months, start), expenses: sum(EXPENSES, start - months, start), stock: STOCK[start - 1] };
    return {
      revenue: revenue,
      expenses: expenses,
      profit: revenue - expenses,
      stock: STOCK[11],
      previous: {
        revenue: previous.revenue,
        expenses: previous.expenses,
        profit: previous.revenue - previous.expenses,
        stock: previous.stock
      }
    };
  }

  function change(current, previous) {
    return ((current - previous) / previous) * 100;
  }

  /* ---------------------------------------------------------------
   * Indicadores principais
   * ------------------------------------------------------------- */
  var CHIP_TONES = {
    good: 'chip bg-emerald-500/12 text-emerald-300',
    bad: 'chip bg-coral/12 text-coral',
    neutral: 'chip bg-white/6 text-mist'
  };

  function setDelta(id, value, tone) {
    var el = byId(id);
    el.className = CHIP_TONES[tone];
    el.innerHTML = icon(value >= 0 ? 'trending-up' : 'trending-down', 'size-3.5') + percent(value);
  }

  function renderKpis() {
    var period = PERIODS[state.period];
    var totals = getTotals(state.period);
    var revenueChange = change(totals.revenue, totals.previous.revenue);
    var expensesChange = change(totals.expenses, totals.previous.expenses);
    var profitChange = change(totals.profit, totals.previous.profit);

    byId('period-label').textContent = period.label;
    byId('kpi-revenue').textContent = money(totals.revenue);
    byId('kpi-expenses').textContent = money(totals.expenses);
    byId('kpi-profit').textContent = money(totals.profit);
    byId('kpi-stock').textContent = money(totals.stock);
    byId('kpi-margin').textContent = 'Margem de ' + decimal.format((totals.profit / totals.revenue) * 100) + '%';

    setDelta('kpi-revenue-delta', revenueChange, revenueChange >= 0 ? 'good' : 'bad');
    /* Despesa em alta é um sinal de atenção, não um resultado positivo */
    setDelta('kpi-expenses-delta', expensesChange, expensesChange > 0 ? 'bad' : 'good');
    setDelta('kpi-profit-delta', profitChange, profitChange >= 0 ? 'good' : 'bad');
    setDelta('kpi-stock-delta', change(totals.stock, totals.previous.stock), 'neutral');

    document.querySelectorAll('[data-compare]').forEach(function (el) {
      el.textContent = period.compare;
    });
  }

  /* ---------------------------------------------------------------
   * Gráfico de receitas e despesas (SVG gerado conforme a largura)
   * ------------------------------------------------------------- */
  var chartCanvas = byId('chart-canvas');
  var chartTooltip = byId('chart-tooltip');

  function renderChart() {
    var period = PERIODS[state.period];
    var visible = Math.max(6, period.months);
    var first = 12 - visible;
    var highlightFrom = 12 - period.months;

    var width = Math.max(240, chartCanvas.clientWidth);
    var compact = width < 420;
    var height = Math.max(200, chartCanvas.clientHeight);
    var pad = { top: 12, right: 4, bottom: 30, left: compact ? 34 : 58 };
    var innerW = width - pad.left - pad.right;
    var innerH = height - pad.top - pad.bottom;

    var peak = 0;
    for (var m = first; m < 12; m++) peak = Math.max(peak, REVENUE[m], EXPENSES[m]);
    var top = Math.ceil(peak / 10000) * 10000;
    var band = innerW / visible;
    var barW = Math.max(5, Math.min(32, band * 0.26));
    var gap = Math.max(2, barW * 0.22);

    function y(value) {
      return pad.top + innerH - (value / top) * innerH;
    }

    var svg = '<svg width="' + width + '" height="' + height + '" viewBox="0 0 ' + width + ' ' + height + '" role="group" aria-label="Receitas e despesas por mês">';

    for (var tick = 0; tick <= top; tick += 10000) {
      var ty = y(tick);
      svg += '<line x1="' + pad.left + '" x2="' + width + '" y1="' + ty + '" y2="' + ty + '" class="stroke-white/8" stroke-dasharray="' + (tick === 0 ? '0' : '3 4') + '"/>';
      svg += '<text x="' + (pad.left - 10) + '" y="' + (ty + 4) + '" text-anchor="end" class="fill-mist-dim text-[11px] tabular-nums">' + (compact ? tick / 1000 + 'k' : 'R$ ' + tick / 1000 + ' mil') + '</text>';
    }

    for (var i = first; i < 12; i++) {
      var x = pad.left + (i - first) * band;
      var center = x + band / 2;
      var revY = y(REVENUE[i]);
      var expY = y(EXPENSES[i]);
      var base = pad.top + innerH;
      svg += '<g class="chart-group" tabindex="0" data-month="' + i + '" data-dim="' + (i < highlightFrom) + '" role="img" aria-label="' +
        MONTHS_FULL[i] + ': receitas de ' + money(REVENUE[i]) + ', despesas de ' + money(EXPENSES[i]) + '">';
      svg += '<rect class="chart-band" x="' + (x + 2) + '" y="' + pad.top + '" width="' + (band - 4) + '" height="' + innerH + '" rx="6"/>';
      svg += '<rect class="chart-bar fill-emerald-400" x="' + (center - gap / 2 - barW) + '" y="' + revY + '" width="' + barW + '" height="' + (base - revY) + '" rx="3"/>';
      svg += '<rect class="chart-bar fill-ink-400" x="' + (center + gap / 2) + '" y="' + expY + '" width="' + barW + '" height="' + (base - expY) + '" rx="3"/>';
      svg += '<text x="' + center + '" y="' + (height - 8) + '" text-anchor="middle" class="text-[11px] ' + (i < highlightFrom ? 'fill-mist-dim' : 'fill-mist') + '">' + MONTHS[i] + '</text>';
      svg += '</g>';
    }
    svg += '</svg>';

    chartCanvas.innerHTML = svg;
    hideTooltip();
    byId('chart-subtitle').textContent = period.chart;
  }

  function showTooltip(group) {
    var index = Number(group.getAttribute('data-month'));
    var result = REVENUE[index] - EXPENSES[index];
    chartCanvas.querySelectorAll('.chart-group').forEach(function (el) {
      el.setAttribute('data-active', String(el === group));
    });
    chartTooltip.innerHTML =
      '<p class="font-medium text-white">' + MONTHS_FULL[index] + ' de 2026</p>' +
      '<dl class="mt-2 space-y-1.5 tabular-nums">' +
      '<div class="flex items-center justify-between gap-3"><dt class="flex items-center gap-1.5 text-mist"><span class="size-2 rounded-xs bg-emerald-400"></span>Receitas</dt><dd>' + money(REVENUE[index]) + '</dd></div>' +
      '<div class="flex items-center justify-between gap-3"><dt class="flex items-center gap-1.5 text-mist"><span class="size-2 rounded-xs bg-ink-400"></span>Despesas</dt><dd>' + money(EXPENSES[index]) + '</dd></div>' +
      '<div class="flex items-center justify-between gap-3 border-t border-white/10 pt-1.5"><dt class="text-mist">Resultado</dt><dd class="font-medium text-emerald-300">' + money(result) + '</dd></div>' +
      '</dl>';
    chartTooltip.classList.remove('hidden');

    var bandBox = group.querySelector('.chart-band').getBoundingClientRect();
    var hostBox = chartCanvas.getBoundingClientRect();
    var tipW = chartTooltip.offsetWidth;
    var left = bandBox.left - hostBox.left + bandBox.width / 2 - tipW / 2;
    left = Math.max(0, Math.min(left, hostBox.width - tipW));
    chartTooltip.style.transform = 'translate(' + left + 'px, 4px)';
  }

  function hideTooltip() {
    chartTooltip.classList.add('hidden');
    chartCanvas.querySelectorAll('.chart-group').forEach(function (el) {
      el.setAttribute('data-active', 'false');
    });
  }

  function chartGroupFrom(event) {
    return event.target.closest ? event.target.closest('.chart-group') : null;
  }

  chartCanvas.addEventListener('pointermove', function (event) {
    var group = chartGroupFrom(event);
    if (group) showTooltip(group); else hideTooltip();
  });
  chartCanvas.addEventListener('click', function (event) {
    var group = chartGroupFrom(event);
    if (group) showTooltip(group);
  });
  chartCanvas.addEventListener('focusin', function (event) {
    var group = chartGroupFrom(event);
    if (group) showTooltip(group);
  });
  chartCanvas.addEventListener('focusout', hideTooltip);
  chartCanvas.addEventListener('pointerleave', hideTooltip);

  /* ---------------------------------------------------------------
   * Fluxo financeiro
   * ------------------------------------------------------------- */
  /* Divide o total pelas participações; a última linha fecha a conta nos centavos */
  function split(total, shares) {
    var used = 0;
    return shares.map(function (item, index) {
      var value = index === shares.length - 1 ? total - used : Math.round(total * item.share * 100) / 100;
      used += value;
      return { name: item.name, share: item.share, value: Math.round(value * 100) / 100 };
    });
  }

  function flowRows(rows, barColor) {
    return rows.map(function (row) {
      return '<li>' +
        '<div class="flex items-baseline justify-between gap-3 text-[13px]">' +
        '<span class="truncate text-mist">' + row.name + '</span>' +
        '<span class="shrink-0 tabular-nums">' + money(row.value) + '</span></div>' +
        '<div class="mt-1.5 h-1 rounded-full bg-white/6"><div class="h-1 rounded-full ' + barColor + '" style="width:' + Math.round(row.share * 100) + '%"></div></div>' +
        '</li>';
    }).join('');
  }

  function renderFlow() {
    var totals = getTotals(state.period);
    byId('flow-in').textContent = money(totals.revenue);
    byId('flow-out').textContent = money(totals.expenses);
    byId('flow-in-list').innerHTML = flowRows(split(totals.revenue, INFLOW_SHARES), 'bg-emerald-400');
    byId('flow-out-list').innerHTML = flowRows(split(totals.expenses, OUTFLOW_SHARES), 'bg-ink-400');
    byId('flow-balance').textContent = '+ ' + money(totals.profit);
    byId('flow-balance-note').textContent = 'Sobraram ' + money(totals.profit / totals.revenue) + ' de cada R$ 1 recebido';
  }

  /* ---------------------------------------------------------------
   * Últimas movimentações
   * ------------------------------------------------------------- */
  var STATUS_DOTS = { Recebido: 'bg-emerald-400', Pago: 'bg-emerald-400', Pendente: 'bg-sand', Atrasado: 'bg-coral' };

  function typeBadge(type) {
    return type === 'receita'
      ? '<span class="inline-flex size-7 shrink-0 items-center justify-center rounded-md bg-emerald-500/12 text-emerald-300">' + icon('arrow-down-left', 'size-4') + '</span>'
      : '<span class="inline-flex size-7 shrink-0 items-center justify-center rounded-md bg-white/6 text-mist">' + icon('arrow-up-right', 'size-4') + '</span>';
  }

  function signedValue(tx) {
    return (tx.type === 'receita' ? '+ ' : '− ') + money(tx.value);
  }

  function statusLabel(status) {
    return '<span class="inline-flex items-center gap-2 whitespace-nowrap"><span class="status-dot ' + STATUS_DOTS[status] + '"></span>' + status + '</span>';
  }

  function renderTransactions() {
    var query = normalize(state.txQuery.trim());
    var rows = TRANSACTIONS.filter(function (tx) {
      var matchesType = state.txFilter === 'todas' || tx.type === state.txFilter;
      var matchesQuery = !query || normalize(tx.desc + ' ' + tx.cat + ' ' + tx.status).indexOf(query) !== -1;
      return matchesType && matchesQuery;
    });

    byId('tx-rows').innerHTML = rows.map(function (tx) {
      var valueColor = tx.type === 'receita' ? 'text-emerald-300' : 'text-white';
      return '<tr class="border-b border-white/6 last:border-0 hover:bg-white/3">' +
        '<td class="min-w-[180px] py-3 pr-3 pl-6 font-medium">' + escapeHtml(tx.desc) + '</td>' +
        '<td class="px-3 py-3 whitespace-nowrap text-mist">' + tx.cat + '</td>' +
        '<td class="px-3 py-3 text-mist tabular-nums">' + tx.date + '</td>' +
        '<td class="px-3 py-3"><span class="inline-flex items-center gap-2 text-mist">' + typeBadge(tx.type) + (tx.type === 'receita' ? 'Receita' : 'Despesa') + '</span></td>' +
        '<td class="px-3 py-3 text-right font-medium whitespace-nowrap tabular-nums ' + valueColor + '">' + signedValue(tx) + '</td>' +
        '<td class="py-3 pr-6 pl-3 text-mist">' + statusLabel(tx.status) + '</td>' +
        '</tr>';
    }).join('');

    byId('tx-list').innerHTML = rows.map(function (tx) {
      var valueColor = tx.type === 'receita' ? 'text-emerald-300' : 'text-white';
      return '<li class="flex items-center gap-3 border-b border-white/6 px-4 py-3 last:border-0">' +
        typeBadge(tx.type) +
        '<div class="min-w-0 flex-1">' +
        '<p class="truncate text-sm font-medium">' + escapeHtml(tx.desc) + '</p>' +
        '<p class="mt-0.5 truncate text-xs text-mist-dim">' + tx.cat + ' · ' + tx.date.slice(0, 5) + '</p>' +
        '</div>' +
        '<div class="shrink-0 text-right">' +
        '<p class="text-sm font-medium tabular-nums ' + valueColor + '">' + signedValue(tx) + '</p>' +
        '<p class="mt-0.5 text-xs text-mist">' + statusLabel(tx.status) + '</p>' +
        '</div></li>';
    }).join('');

    byId('tx-empty').classList.toggle('hidden', rows.length > 0);
    byId('tx-summary').textContent = 'Exibindo ' + rows.length + ' de ' + TRANSACTIONS.length;
  }

  byId('tx-search').addEventListener('input', function (event) {
    state.txQuery = event.target.value;
    renderTransactions();
  });

  document.querySelectorAll('[data-tx-filter]').forEach(function (button) {
    button.addEventListener('click', function () {
      state.txFilter = button.getAttribute('data-tx-filter');
      document.querySelectorAll('[data-tx-filter]').forEach(function (other) {
        other.setAttribute('aria-pressed', String(other === button));
      });
      renderTransactions();
    });
  });

  /* ---------------------------------------------------------------
   * Contas a pagar e receber
   * ------------------------------------------------------------- */
  var BILL_TONES = { late: 'text-coral', soon: 'text-sand', later: 'text-mist-dim' };

  function renderBills() {
    var group = BILLS[state.billsTab];
    byId('bills-status-title').textContent = 'Situação das contas a ' + state.billsTab;

    byId('bills-status').innerHTML = group.status.map(function (item) {
      return '<div class="rounded-lg bg-ink-900 px-3 py-2.5">' +
        '<dt class="flex items-center gap-1.5 text-mist"><span class="status-dot ' + item.color + '"></span><span class="truncate">' + item.label + '</span></dt>' +
        '<dd class="mt-1 font-medium text-white tabular-nums">' + money(item.value) + '</dd></div>';
    }).join('');

    byId('bills-list').innerHTML = group.items.map(function (item) {
      return '<li class="flex items-center gap-3 py-3">' +
        '<div class="flex w-10 shrink-0 flex-col items-center rounded-md bg-ink-900 py-1.5 leading-none">' +
        '<span class="text-sm font-semibold tabular-nums">' + item.day + '</span>' +
        '<span class="mt-1 text-[10px] text-mist-dim uppercase">' + item.month + '</span></div>' +
        '<div class="min-w-0 flex-1">' +
        '<p class="truncate text-[13px] font-medium">' + escapeHtml(item.desc) + '</p>' +
        '<p class="mt-0.5 text-xs ' + BILL_TONES[item.tone] + '">' + item.when + '</p></div>' +
        '<p class="shrink-0 text-[13px] font-medium tabular-nums">' + money(item.value) + '</p>' +
        '</li>';
    }).join('');
  }

  document.querySelectorAll('[data-bills-tab]').forEach(function (button) {
    button.addEventListener('click', function () {
      state.billsTab = button.getAttribute('data-bills-tab');
      document.querySelectorAll('[data-bills-tab]').forEach(function (other) {
        other.setAttribute('aria-selected', String(other === button));
      });
      renderBills();
    });
  });

  /* ---------------------------------------------------------------
   * Seletor de período
   * ------------------------------------------------------------- */
  function renderPeriod() {
    renderKpis();
    renderChart();
    renderFlow();
  }

  byId('period').addEventListener('change', function (event) {
    state.period = event.target.value;
    renderPeriod();
  });

  /* ---------------------------------------------------------------
   * Aviso discreto para módulos fora da demonstração
   * ------------------------------------------------------------- */
  var toast = byId('toast');
  var toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.setAttribute('data-visible', 'true');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.setAttribute('data-visible', 'false');
    }, 3200);
  }

  /* ---------------------------------------------------------------
   * Menu lateral
   * ------------------------------------------------------------- */
  var homeItem = document.querySelector('[data-home]');
  var selectionTimer;

  function closeNav() {
    app.setAttribute('data-menu', 'closed');
  }

  function selectNavItem(item) {
    document.querySelectorAll('[data-nav]').forEach(function (other) {
      if (other === item) other.setAttribute('aria-current', 'page');
      else other.removeAttribute('aria-current');
    });
  }

  byId('nav-toggle').addEventListener('click', function () {
    if (desktop.matches) {
      app.setAttribute('data-collapsed', String(app.getAttribute('data-collapsed') !== 'true'));
    } else {
      app.setAttribute('data-menu', 'open');
      byId('nav-close').focus();
    }
  });

  byId('nav-close').addEventListener('click', closeNav);

  /* Categorias que expandem e recolhem */
  document.querySelectorAll('[data-toggle]').forEach(function (button) {
    button.addEventListener('click', function () {
      var list = byId(button.getAttribute('data-toggle'));
      var collapsed = desktop.matches && app.getAttribute('data-collapsed') === 'true';
      if (collapsed) {
        /* Com o menu recolhido, o clique abre o menu e mostra a categoria */
        app.setAttribute('data-collapsed', 'false');
        list.hidden = false;
        button.setAttribute('aria-expanded', 'true');
        return;
      }
      list.hidden = !list.hidden;
      button.setAttribute('aria-expanded', String(!list.hidden));
    });
  });

  /* Itens de navegação: apenas o Dashboard financeiro existe nesta entrega */
  document.querySelectorAll('[data-nav]').forEach(function (item) {
    item.addEventListener('click', function () {
      clearTimeout(selectionTimer);
      selectNavItem(item);
      if (item === homeItem) {
        closeNav();
        return;
      }
      showToast('“' + item.getAttribute('data-nav') + '” não faz parte desta demonstração.');
      selectionTimer = setTimeout(function () {
        selectNavItem(homeItem);
      }, 1800);
    });
  });

  document.querySelectorAll('[data-nav-link]').forEach(function (link) {
    link.addEventListener('click', function () {
      showToast('“' + link.getAttribute('data-nav-link') + '” não faz parte desta demonstração.');
    });
  });

  /* ---------------------------------------------------------------
   * Fechamentos globais e redimensionamento
   * ------------------------------------------------------------- */
  byId('overlay').addEventListener('click', closeNav);

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeNav();
  });

  /* O gráfico é redesenhado sempre que a área disponível muda de tamanho */
  var chartSize = '';
  function redrawChartIfResized() {
    var size = chartCanvas.clientWidth + 'x' + chartCanvas.clientHeight;
    if (size === chartSize) return;
    chartSize = size;
    renderChart();
  }
  if ('ResizeObserver' in window) {
    new ResizeObserver(redrawChartIfResized).observe(chartCanvas);
  } else {
    window.addEventListener('resize', redrawChartIfResized);
  }
  desktop.addEventListener('change', closeNav);

  /* ---------------------------------------------------------------
   * Primeira renderização
   * ------------------------------------------------------------- */
  renderPeriod();
  renderTransactions();
  renderBills();
})();
