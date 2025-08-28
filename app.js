// Application Data
const appData = {
  platforms: [
    {"id": "meta", "name": "Meta Ads", "color": "#1877f2"},
    {"id": "google", "name": "Google Ads", "color": "#4285f4"},
    {"id": "linkedin", "name": "LinkedIn Ads", "color": "#0077b5"},
    {"id": "tiktok", "name": "TikTok Ads", "color": "#000000"}
  ],
  kpis: {
    totalSpend: 45678.90,
    totalRevenue: 156789.45,
    roas: 3.43,
    cpa: 23.45,
    impressions: 2456789,
    clicks: 89567,
    ctr: 3.65,
    conversions: 1947
  },
  campaigns: [
    {
      id: "c1",
      name: "Holiday Sale Campaign",
      platform: "meta",
      status: "active",
      spend: 12450.00,
      revenue: 42680.50,
      roas: 3.43,
      cpa: 18.25,
      impressions: 456789,
      clicks: 12456,
      conversions: 682,
      objective: "conversions",
      startDate: "2025-08-01",
      endDate: "2025-08-31"
    },
    {
      id: "c2",
      name: "Brand Awareness Drive",
      platform: "google",
      status: "active",
      spend: 8900.00,
      revenue: 31250.75,
      roas: 3.51,
      cpa: 21.30,
      impressions: 678901,
      clicks: 15678,
      conversions: 418,
      objective: "brand_awareness",
      startDate: "2025-08-05",
      endDate: "2025-09-05"
    },
    {
      id: "c3",
      name: "LinkedIn B2B Lead Gen",
      platform: "linkedin",
      status: "active",
      spend: 15670.00,
      revenue: 78900.25,
      roas: 5.04,
      cpa: 45.67,
      impressions: 234567,
      clicks: 8901,
      conversions: 343,
      objective: "lead_generation",
      startDate: "2025-08-10",
      endDate: "2025-09-10"
    },
    {
      id: "c4",
      name: "TikTok Gen Z Targeting",
      platform: "tiktok",
      status: "paused",
      spend: 5660.90,
      revenue: 9870.45,
      roas: 1.74,
      cpa: 67.89,
      impressions: 987654,
      clicks: 23456,
      conversions: 83,
      objective: "conversions",
      startDate: "2025-08-15",
      endDate: "2025-08-25"
    },
    {
      id: "c5",
      name: "Google Shopping Campaign",
      platform: "google",
      status: "active",
      spend: 3400.00,
      revenue: 18900.00,
      roas: 5.56,
      cpa: 15.67,
      impressions: 345678,
      clicks: 7890,
      conversions: 217,
      objective: "sales",
      startDate: "2025-08-20",
      endDate: "2025-09-20"
    }
  ],
  timeSeriesData: [
    {date: "2025-08-21", spend: 1234, revenue: 4567, conversions: 45, clicks: 890},
    {date: "2025-08-22", spend: 1456, revenue: 5234, conversions: 52, clicks: 1045},
    {date: "2025-08-23", spend: 1678, revenue: 6789, conversions: 67, clicks: 1234},
    {date: "2025-08-24", spend: 1890, revenue: 7456, conversions: 78, clicks: 1456},
    {date: "2025-08-25", spend: 2123, revenue: 8901, conversions: 89, clicks: 1678},
    {date: "2025-08-26", spend: 1998, revenue: 8234, conversions: 81, clicks: 1567},
    {date: "2025-08-27", spend: 2234, revenue: 9567, conversions: 95, clicks: 1789}
  ],
  recommendations: [
    {
      id: "r1",
      type: "scale",
      title: "Scale LinkedIn B2B Lead Gen Campaign",
      description: "This campaign shows strong ROAS of 5.04 with consistent performance. Consider increasing budget by 25%.",
      confidence: 92,
      expectedImpact: "+$15,000 revenue",
      reasoning: "High ROAS, low CPA, and growing conversion trend over 14 days",
      campaignId: "c3",
      priority: "high"
    },
    {
      id: "r2",
      type: "pause",
      title: "Pause TikTok Gen Z Campaign",
      description: "Performance below target with ROAS of 1.74. Recommend pausing and reallocating budget.",
      confidence: 87,
      expectedImpact: "-$2,800 waste",
      reasoning: "ROAS below 2.0 threshold, high CPA, declining CTR",
      campaignId: "c4",
      priority: "high"
    },
    {
      id: "r3",
      type: "optimize",
      title: "Creative Refresh for Holiday Sale",
      description: "CTR declining by 15% over past 7 days. New creative angles recommended.",
      confidence: 78,
      expectedImpact: "+12% CTR improvement",
      reasoning: "Creative fatigue detected, frequency at 4.2",
      campaignId: "c1",
      priority: "medium"
    },
    {
      id: "r4",
      type: "budget",
      title: "Reallocate Budget to Google Shopping",
      description: "Move $1,000 from underperforming campaigns to Google Shopping with 5.56 ROAS.",
      confidence: 85,
      expectedImpact: "+$3,560 revenue",
      reasoning: "Highest performing campaign with room for scale",
      campaignId: "c5",
      priority: "medium"
    }
  ],
  conversationSuggestions: [
    "Which campaigns performed best this week?",
    "Show me creative fatigue alerts",
    "What's driving the CPA increase?",
    "Compare Meta vs Google performance",
    "Which audiences have the highest ROAS?",
    "What budget changes should I make?"
  ],
  audienceData: [
    {name: "25-34 Professionals", platform: "linkedin", conversions: 145, cpa: 32.50, roas: 4.2},
    {name: "35-44 Parents", platform: "meta", conversions: 298, cpa: 18.75, roas: 5.1},
    {name: "18-24 Students", platform: "tiktok", conversions: 67, cpa: 45.30, roas: 2.1},
    {name: "Shopping Intent", platform: "google", conversions: 234, cpa: 15.25, roas: 6.2}
  ]
};

// Application State
let currentFilters = {
  platform: 'all',
  period: 7,
  status: 'all'
};

let charts = {};
let currentSort = {column: null, direction: 'asc'};

// Utility Functions
const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value);
};

const formatNumber = (value) => {
  if (value >= 1000000) {
    return (value / 1000000).toFixed(1) + 'M';
  } else if (value >= 1000) {
    return (value / 1000).toFixed(1) + 'K';
  }
  return value.toLocaleString();
};

const formatPercentage = (value) => {
  return value.toFixed(2) + '%';
};

const getPlatformColor = (platformId) => {
  const platform = appData.platforms.find(p => p.id === platformId);
  return platform ? platform.color : '#666666';
};

const getPlatformName = (platformId) => {
  const platform = appData.platforms.find(p => p.id === platformId);
  return platform ? platform.name : platformId;
};

const showLoading = () => {
  const overlay = document.getElementById('loadingOverlay');
  if (overlay) {
    overlay.classList.remove('hidden');
  }
};

const hideLoading = () => {
  const overlay = document.getElementById('loadingOverlay');
  if (overlay) {
    overlay.classList.add('hidden');
  }
};

// Tab Navigation
const initTabNavigation = () => {
  const navItems = document.querySelectorAll('.nav-item');
  const tabContents = document.querySelectorAll('.tab-content');

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const tabId = item.dataset.tab;
      
      // Update nav items
      navItems.forEach(nav => nav.classList.remove('active'));
      item.classList.add('active');
      
      // Update tab content
      tabContents.forEach(content => content.classList.remove('active'));
      const targetTab = document.getElementById(tabId);
      if (targetTab) {
        targetTab.classList.add('active');
      }
      
      // Initialize tab-specific content
      setTimeout(() => {
        initializeTab(tabId);
      }, 100);
    });
  });
};

const initializeTab = (tabId) => {
  switch(tabId) {
    case 'overview':
      initOverviewTab();
      break;
    case 'analytics':
      initAnalyticsTab();
      break;
    case 'reports':
      initReportsTab();
      break;
    case 'recommendations':
      initRecommendationsTab();
      break;
    case 'conversation':
      initConversationTab();
      break;
  }
};

// Overview Tab
const initOverviewTab = () => {
  updateKPICards();
  setTimeout(() => {
    initPerformanceChart();
    initPlatformChart();
  }, 200);
  updateCampaignsTable();
  initFilters();
};

const updateKPICards = () => {
  const filteredData = getFilteredData();
  
  const elements = {
    totalSpend: document.getElementById('totalSpend'),
    totalRevenue: document.getElementById('totalRevenue'),
    roas: document.getElementById('roas'),
    cpa: document.getElementById('cpa'),
    impressions: document.getElementById('impressions'),
    clicks: document.getElementById('clicks'),
    ctr: document.getElementById('ctr'),
    conversions: document.getElementById('conversions')
  };

  if (elements.totalSpend) elements.totalSpend.textContent = formatCurrency(filteredData.totalSpend);
  if (elements.totalRevenue) elements.totalRevenue.textContent = formatCurrency(filteredData.totalRevenue);
  if (elements.roas) elements.roas.textContent = filteredData.roas.toFixed(2);
  if (elements.cpa) elements.cpa.textContent = formatCurrency(filteredData.cpa);
  if (elements.impressions) elements.impressions.textContent = formatNumber(filteredData.impressions);
  if (elements.clicks) elements.clicks.textContent = formatNumber(filteredData.clicks);
  if (elements.ctr) elements.ctr.textContent = formatPercentage(filteredData.ctr);
  if (elements.conversions) elements.conversions.textContent = formatNumber(filteredData.conversions);
  
  // Add click handlers for drill down
  Object.keys(elements).forEach(key => {
    if (elements[key]) {
      elements[key].parentElement.style.cursor = 'pointer';
      elements[key].parentElement.onclick = () => {
        showDrillDownModal(`${key.charAt(0).toUpperCase() + key.slice(1)} Details`, 
          `Detailed breakdown of ${key}`, 
          {[key]: filteredData[key], trend: '+12.5% vs last period'});
      };
    }
  });
};

const getFilteredData = () => {
  let campaigns = appData.campaigns;
  
  if (currentFilters.platform !== 'all') {
    campaigns = campaigns.filter(c => c.platform === currentFilters.platform);
  }
  
  if (currentFilters.status !== 'all') {
    campaigns = campaigns.filter(c => c.status === currentFilters.status);
  }
  
  const totals = campaigns.reduce((acc, campaign) => {
    acc.totalSpend += campaign.spend;
    acc.totalRevenue += campaign.revenue;
    acc.impressions += campaign.impressions;
    acc.clicks += campaign.clicks;
    acc.conversions += campaign.conversions;
    return acc;
  }, {
    totalSpend: 0,
    totalRevenue: 0,
    impressions: 0,
    clicks: 0,
    conversions: 0
  });
  
  return {
    ...totals,
    roas: totals.totalRevenue / totals.totalSpend || 0,
    cpa: totals.totalSpend / totals.conversions || 0,
    ctr: (totals.clicks / totals.impressions) * 100 || 0
  };
};

const initPerformanceChart = () => {
  const canvas = document.getElementById('performanceChart');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  
  if (charts.performanceChart) {
    charts.performanceChart.destroy();
  }
  
  charts.performanceChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: appData.timeSeriesData.map(d => new Date(d.date).toLocaleDateString()),
      datasets: [
        {
          label: 'Spend',
          data: appData.timeSeriesData.map(d => d.spend),
          borderColor: '#1FB8CD',
          backgroundColor: 'rgba(31, 184, 205, 0.1)',
          tension: 0.4,
          yAxisID: 'y'
        },
        {
          label: 'Revenue',
          data: appData.timeSeriesData.map(d => d.revenue),
          borderColor: '#FFC185',
          backgroundColor: 'rgba(255, 193, 133, 0.1)',
          tension: 0.4,
          yAxisID: 'y'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top'
        }
      },
      scales: {
        y: {
          type: 'linear',
          display: true,
          position: 'left',
          beginAtZero: true
        }
      },
      onClick: (event, elements) => {
        if (elements.length > 0) {
          const dataIndex = elements[0].index;
          const date = appData.timeSeriesData[dataIndex].date;
          showDrillDownModal('Performance Details', `Data for ${new Date(date).toLocaleDateString()}`, appData.timeSeriesData[dataIndex]);
        }
      }
    }
  });
};

const initPlatformChart = () => {
  const canvas = document.getElementById('platformChart');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  
  if (charts.platformChart) {
    charts.platformChart.destroy();
  }
  
  const platformData = appData.platforms.map(platform => {
    const campaigns = appData.campaigns.filter(c => c.platform === platform.id);
    const totalRevenue = campaigns.reduce((sum, c) => sum + c.revenue, 0);
    return {
      platform: platform.name,
      revenue: totalRevenue,
      color: platform.color,
      campaigns: campaigns
    };
  });
  
  charts.platformChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: platformData.map(d => d.platform),
      datasets: [{
        label: 'Revenue by Platform',
        data: platformData.map(d => d.revenue),
        backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5'],
        borderColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5'],
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: function(value) {
              return formatCurrency(value);
            }
          }
        }
      },
      onClick: (event, elements) => {
        if (elements.length > 0) {
          const dataIndex = elements[0].index;
          const platform = platformData[dataIndex];
          showDrillDownModal(`${platform.platform} Performance`, 'Campaign breakdown', platform.campaigns);
        }
      }
    }
  });
};

const updateCampaignsTable = () => {
  const tbody = document.getElementById('campaignsTableBody');
  if (!tbody) return;
  
  let campaigns = [...appData.campaigns];
  
  // Apply filters
  if (currentFilters.platform !== 'all') {
    campaigns = campaigns.filter(c => c.platform === currentFilters.platform);
  }
  
  if (currentFilters.status !== 'all') {
    campaigns = campaigns.filter(c => c.status === currentFilters.status);
  }
  
  // Apply sorting
  if (currentSort.column) {
    campaigns.sort((a, b) => {
      let valueA = a[currentSort.column];
      let valueB = b[currentSort.column];
      
      if (typeof valueA === 'string') {
        valueA = valueA.toLowerCase();
        valueB = valueB.toLowerCase();
      }
      
      if (currentSort.direction === 'asc') {
        return valueA > valueB ? 1 : -1;
      } else {
        return valueA < valueB ? 1 : -1;
      }
    });
  }
  
  tbody.innerHTML = campaigns.map(campaign => `
    <tr onclick="showCampaignDetails('${campaign.id}')" style="cursor: pointer;">
      <td>${campaign.name}</td>
      <td><span class="platform-badge">${getPlatformName(campaign.platform)}</span></td>
      <td>${formatCurrency(campaign.spend)}</td>
      <td>${formatCurrency(campaign.revenue)}</td>
      <td>${campaign.roas.toFixed(2)}</td>
      <td>${formatCurrency(campaign.cpa)}</td>
      <td><span class="status-badge ${campaign.status}">${campaign.status}</span></td>
      <td><button class="action-btn" onclick="event.stopPropagation(); editCampaign('${campaign.id}')">View</button></td>
    </tr>
  `).join('');
};

const showCampaignDetails = (campaignId) => {
  const campaign = appData.campaigns.find(c => c.id === campaignId);
  if (campaign) {
    showDrillDownModal(campaign.name, 'Campaign Performance Details', campaign);
  }
};

const editCampaign = (campaignId) => {
  const campaign = appData.campaigns.find(c => c.id === campaignId);
  if (campaign) {
    showDrillDownModal(`Edit ${campaign.name}`, 'Campaign Configuration', {
      ...campaign,
      note: 'In a real application, this would open an edit form'
    });
  }
};

const initFilters = () => {
  // Time period filters
  document.querySelectorAll('[data-period]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-period]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilters.period = parseInt(btn.dataset.period);
      updateOverviewData();
    });
  });
  
  // Platform filters
  document.querySelectorAll('[data-platform]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-platform]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilters.platform = btn.dataset.platform;
      updateOverviewData();
    });
  });
  
  // Table sorting
  document.querySelectorAll('.sortable').forEach(th => {
    th.addEventListener('click', () => {
      const column = th.dataset.sort;
      if (currentSort.column === column) {
        currentSort.direction = currentSort.direction === 'asc' ? 'desc' : 'asc';
      } else {
        currentSort.column = column;
        currentSort.direction = 'asc';
      }
      updateCampaignsTable();
    });
  });
};

const updateOverviewData = () => {
  showLoading();
  setTimeout(() => {
    updateKPICards();
    updateCampaignsTable();
    hideLoading();
  }, 300);
};

// Analytics Tab
const initAnalyticsTab = () => {
  setTimeout(() => {
    initAnalyticsChart();
  }, 200);
  updateAnalyticsTable();
  initAnalyticsControls();
};

const initAnalyticsChart = () => {
  const canvas = document.getElementById('analyticsChart');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  
  if (charts.analyticsChart) {
    charts.analyticsChart.destroy();
  }
  
  charts.analyticsChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: appData.timeSeriesData.map(d => new Date(d.date).toLocaleDateString()),
      datasets: [{
        label: 'Spend',
        data: appData.timeSeriesData.map(d => d.spend),
        borderColor: '#1FB8CD',
        backgroundColor: 'rgba(31, 184, 205, 0.1)',
        tension: 0.4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top'
        }
      },
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
};

const updateAnalyticsTable = () => {
  const tbody = document.getElementById('analyticsTableBody');
  if (!tbody) return;
  
  tbody.innerHTML = appData.campaigns.map(campaign => `
    <tr>
      <td>${campaign.name}</td>
      <td>${getPlatformName(campaign.platform)}</td>
      <td>${formatCurrency(campaign.spend)}</td>
      <td>${formatCurrency(campaign.revenue)}</td>
      <td>${campaign.roas.toFixed(2)}</td>
      <td>${campaign.conversions}</td>
    </tr>
  `).join('');
};

const initAnalyticsControls = () => {
  const metricSelector = document.querySelector('.metric-selector');
  const chartTypeSelector = document.querySelector('.chart-type-selector');
  
  if (metricSelector) {
    metricSelector.addEventListener('change', updateAnalyticsChart);
  }
  if (chartTypeSelector) {
    chartTypeSelector.addEventListener('change', updateAnalyticsChart);
  }
};

const updateAnalyticsChart = () => {
  const metricSelector = document.querySelector('.metric-selector');
  const chartTypeSelector = document.querySelector('.chart-type-selector');
  
  if (!metricSelector || !chartTypeSelector) return;
  
  const metric = metricSelector.value;
  const chartType = chartTypeSelector.value;
  
  const canvas = document.getElementById('analyticsChart');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  
  if (charts.analyticsChart) {
    charts.analyticsChart.destroy();
  }
  
  let data, label;
  switch(metric) {
    case 'spend':
      data = appData.timeSeriesData.map(d => d.spend);
      label = 'Spend';
      break;
    case 'revenue':
      data = appData.timeSeriesData.map(d => d.revenue);
      label = 'Revenue';
      break;
    case 'conversions':
      data = appData.timeSeriesData.map(d => d.conversions);
      label = 'Conversions';
      break;
    default:
      data = appData.timeSeriesData.map(d => d.spend);
      label = 'Spend';
  }
  
  charts.analyticsChart = new Chart(ctx, {
    type: chartType,
    data: {
      labels: appData.timeSeriesData.map(d => new Date(d.date).toLocaleDateString()),
      datasets: [{
        label: label,
        data: data,
        backgroundColor: chartType === 'pie' ? ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C'] : 'rgba(31, 184, 205, 0.1)',
        borderColor: '#1FB8CD',
        borderWidth: 1,
        tension: 0.4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: chartType === 'pie' ? 'right' : 'top'
        }
      },
      scales: chartType === 'pie' ? {} : {
        y: {
          beginAtZero: true
        }
      }
    }
  });
};

// Reports Tab
const initReportsTab = () => {
  initReportTemplates();
  initReportBuilder();
};

const initReportTemplates = () => {
  document.querySelectorAll('.report-template').forEach(template => {
    template.addEventListener('click', () => {
      const templateType = template.dataset.template;
      generateReport(templateType);
    });
  });
};

const initReportBuilder = () => {
  const generateBtn = document.querySelector('.report-builder .btn--primary');
  const exportBtns = document.querySelectorAll('.report-builder .btn--secondary');
  
  if (generateBtn) {
    generateBtn.addEventListener('click', () => {
      generateCustomReport();
    });
  }
  
  exportBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      const format = index === 0 ? 'pdf' : 'csv';
      exportReport(format);
    });
  });
};

const generateReport = (templateType) => {
  showLoading();
  
  setTimeout(() => {
    const reportContent = document.getElementById('reportContent');
    if (!reportContent) return;
    
    switch(templateType) {
      case 'daily':
        reportContent.innerHTML = generateDailyReport();
        break;
      case 'weekly':
        reportContent.innerHTML = generateWeeklyReport();
        break;
      case 'monthly':
        reportContent.innerHTML = generateMonthlyReport();
        break;
      case 'creative':
        reportContent.innerHTML = generateCreativeReport();
        break;
      case 'audience':
        reportContent.innerHTML = generateAudienceReport();
        break;
      default:
        reportContent.innerHTML = '<p>Report template not found</p>';
    }
    
    hideLoading();
  }, 800);
};

const generateDailyReport = () => {
  const latestData = appData.timeSeriesData[appData.timeSeriesData.length - 1];
  return `
    <div class="report-section">
      <h4>Daily Performance Summary - ${new Date(latestData.date).toLocaleDateString()}</h4>
      <div class="report-metrics">
        <div class="metric">
          <span class="metric-label">Spend:</span>
          <span class="metric-value">${formatCurrency(latestData.spend)}</span>
        </div>
        <div class="metric">
          <span class="metric-label">Revenue:</span>
          <span class="metric-value">${formatCurrency(latestData.revenue)}</span>
        </div>
        <div class="metric">
          <span class="metric-label">Conversions:</span>
          <span class="metric-value">${latestData.conversions}</span>
        </div>
        <div class="metric">
          <span class="metric-label">ROAS:</span>
          <span class="metric-value">${(latestData.revenue / latestData.spend).toFixed(2)}</span>
        </div>
      </div>
    </div>
  `;
};

const generateWeeklyReport = () => {
  const weeklyTotal = appData.timeSeriesData.reduce((acc, day) => {
    acc.spend += day.spend;
    acc.revenue += day.revenue;
    acc.conversions += day.conversions;
    return acc;
  }, {spend: 0, revenue: 0, conversions: 0});
  
  return `
    <div class="report-section">
      <h4>Weekly Campaign Review</h4>
      <div class="report-metrics">
        <div class="metric">
          <span class="metric-label">Total Spend:</span>
          <span class="metric-value">${formatCurrency(weeklyTotal.spend)}</span>
        </div>
        <div class="metric">
          <span class="metric-label">Total Revenue:</span>
          <span class="metric-value">${formatCurrency(weeklyTotal.revenue)}</span>
        </div>
        <div class="metric">
          <span class="metric-label">Total Conversions:</span>
          <span class="metric-value">${weeklyTotal.conversions}</span>
        </div>
        <div class="metric">
          <span class="metric-label">Weekly ROAS:</span>
          <span class="metric-value">${(weeklyTotal.revenue / weeklyTotal.spend).toFixed(2)}</span>
        </div>
      </div>
      <h5>Top Performing Campaigns</h5>
      <ul>
        ${appData.campaigns
          .sort((a, b) => b.roas - a.roas)
          .slice(0, 3)
          .map(c => `<li>${c.name} - ROAS: ${c.roas.toFixed(2)}</li>`)
          .join('')}
      </ul>
    </div>
  `;
};

const generateMonthlyReport = () => {
  return `
    <div class="report-section">
      <h4>Monthly ROI Analysis</h4>
      <div class="report-metrics">
        <div class="metric">
          <span class="metric-label">Total Investment:</span>
          <span class="metric-value">${formatCurrency(appData.kpis.totalSpend)}</span>
        </div>
        <div class="metric">
          <span class="metric-label">Total Returns:</span>
          <span class="metric-value">${formatCurrency(appData.kpis.totalRevenue)}</span>
        </div>
        <div class="metric">
          <span class="metric-label">Overall ROAS:</span>
          <span class="metric-value">${appData.kpis.roas.toFixed(2)}</span>
        </div>
        <div class="metric">
          <span class="metric-label">Profit:</span>
          <span class="metric-value">${formatCurrency(appData.kpis.totalRevenue - appData.kpis.totalSpend)}</span>
        </div>
      </div>
    </div>
  `;
};

const generateCreativeReport = () => {
  return `
    <div class="report-section">
      <h4>Creative Performance Analysis</h4>
      <p>Analysis of creative assets and their performance metrics...</p>
      <div class="creative-insights">
        <h5>Key Insights:</h5>
        <ul>
          <li>Video ads perform 23% better than static images</li>
          <li>Holiday-themed creatives show highest engagement</li>
          <li>Creative fatigue detected in 2 campaigns</li>
        </ul>
      </div>
    </div>
  `;
};

const generateAudienceReport = () => {
  return `
    <div class="report-section">
      <h4>Audience Insights Report</h4>
      <div class="audience-performance">
        ${appData.audienceData.map(audience => `
          <div class="audience-item">
            <h5>${audience.name} (${getPlatformName(audience.platform)})</h5>
            <div class="audience-metrics">
              <span>Conversions: ${audience.conversions}</span>
              <span>CPA: ${formatCurrency(audience.cpa)}</span>
              <span>ROAS: ${audience.roas.toFixed(2)}</span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
};

const generateCustomReport = () => {
  const reportName = document.querySelector('.report-builder input[type="text"]').value || 'Custom Report';
  const reportContent = document.getElementById('reportContent');
  if (!reportContent) return;
  
  showLoading();
  
  setTimeout(() => {
    reportContent.innerHTML = `
      <div class="report-section">
        <h4>${reportName}</h4>
        <p>Custom report generated with selected metrics...</p>
        <div class="custom-report-data">
          <h5>Selected Metrics:</h5>
          <ul>
            <li>Total Spend: ${formatCurrency(appData.kpis.totalSpend)}</li>
            <li>Total Revenue: ${formatCurrency(appData.kpis.totalRevenue)}</li>
            <li>Overall ROAS: ${appData.kpis.roas.toFixed(2)}</li>
          </ul>
        </div>
      </div>
    `;
    hideLoading();
  }, 500);
};

const exportReport = (format) => {
  showLoading();
  setTimeout(() => {
    alert(`Exporting report as ${format.toUpperCase()}... (This would trigger an actual download in a real application)`);
    hideLoading();
  }, 1000);
};

// Recommendations Tab
const initRecommendationsTab = () => {
  renderRecommendations();
};

const renderRecommendations = () => {
  const grid = document.getElementById('recommendationsGrid');
  if (!grid) return;
  
  grid.innerHTML = appData.recommendations.map(rec => `
    <div class="recommendation-card">
      <div class="recommendation-header">
        <span class="recommendation-type ${rec.type}">${rec.type}</span>
        <span class="priority-badge ${rec.priority}">${rec.priority}</span>
      </div>
      <h4 class="recommendation-title">${rec.title}</h4>
      <p class="recommendation-description">${rec.description}</p>
      <div class="recommendation-metrics">
        <div class="metric">
          <div class="metric-value">${rec.confidence}%</div>
          <div class="metric-label">Confidence</div>
        </div>
        <div class="metric">
          <div class="metric-value">${rec.expectedImpact}</div>
          <div class="metric-label">Expected Impact</div>
        </div>
      </div>
      <div class="recommendation-reasoning">
        <strong>Reasoning:</strong> ${rec.reasoning}
      </div>
      <div class="recommendation-actions">
        <button class="btn btn--primary btn--sm" onclick="applyRecommendation('${rec.id}')">Apply</button>
        <button class="btn btn--secondary btn--sm" onclick="dismissRecommendation('${rec.id}')">Dismiss</button>
        <button class="btn btn--outline btn--sm" onclick="learnMore('${rec.id}')">Learn More</button>
      </div>
    </div>
  `).join('');
};

window.applyRecommendation = (recId) => {
  const rec = appData.recommendations.find(r => r.id === recId);
  if (rec) {
    showLoading();
    setTimeout(() => {
      alert(`Applying recommendation: ${rec.title}\n\nThis would implement the suggested changes in a real application.`);
      hideLoading();
    }, 1000);
  }
};

window.dismissRecommendation = (recId) => {
  const rec = appData.recommendations.find(r => r.id === recId);
  if (rec && confirm(`Are you sure you want to dismiss this recommendation?\n\n${rec.title}`)) {
    appData.recommendations = appData.recommendations.filter(r => r.id !== recId);
    renderRecommendations();
  }
};

window.learnMore = (recId) => {
  const rec = appData.recommendations.find(r => r.id === recId);
  if (rec) {
    showDrillDownModal(`Recommendation Details`, rec.title, {
      description: rec.description,
      reasoning: rec.reasoning,
      confidence: `${rec.confidence}%`,
      expectedImpact: rec.expectedImpact,
      campaignId: rec.campaignId
    });
  }
};

// Conversation Tab
const initConversationTab = () => {
  initChatInterface();
};

const initChatInterface = () => {
  const sendButton = document.getElementById('sendMessage');
  const chatInput = document.getElementById('chatInput');
  
  if (sendButton) {
    sendButton.addEventListener('click', sendMessage);
  }
  
  if (chatInput) {
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        sendMessage();
      }
    });
  }
  
  // Add suggestion chip listeners
  document.querySelectorAll('.suggestion-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      if (chatInput) {
        chatInput.value = chip.textContent;
        sendMessage();
      }
    });
  });
};

const sendMessage = () => {
  const chatInput = document.getElementById('chatInput');
  if (!chatInput) return;
  
  const message = chatInput.value.trim();
  
  if (!message) return;
  
  addMessageToChat(message, 'user');
  chatInput.value = '';
  
  // Simulate AI response
  setTimeout(() => {
    const response = generateAIResponse(message);
    addMessageToChat(response, 'ai');
  }, 1000);
};

const addMessageToChat = (message, sender) => {
  const chatMessages = document.getElementById('chatMessages');
  if (!chatMessages) return;
  
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${sender}-message`;
  
  messageDiv.innerHTML = `
    <div class="message-content">
      <p>${message}</p>
    </div>
  `;
  
  chatMessages.appendChild(messageDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
};

const generateAIResponse = (userMessage) => {
  const message = userMessage.toLowerCase();
  
  if (message.includes('best') && message.includes('campaign')) {
    const bestCampaign = appData.campaigns.reduce((best, current) => 
      current.roas > best.roas ? current : best
    );
    return `Based on ROAS performance, your best performing campaign is "${bestCampaign.name}" with a ROAS of ${bestCampaign.roas.toFixed(2)}. It generated ${formatCurrency(bestCampaign.revenue)} in revenue from ${formatCurrency(bestCampaign.spend)} in spend.`;
  }
  
  if (message.includes('creative fatigue')) {
    return `I've detected creative fatigue in your "Holiday Sale Campaign" with a frequency of 4.2 and declining CTR. I recommend refreshing the creative assets to improve performance.`;
  }
  
  if (message.includes('cpa increase')) {
    return `Your CPA increase is primarily driven by increased competition in your target audiences and creative fatigue in 2 campaigns. I recommend budget reallocation to better-performing campaigns and creative refresh.`;
  }
  
  if (message.includes('meta') && message.includes('google')) {
    const metaCampaigns = appData.campaigns.filter(c => c.platform === 'meta');
    const googleCampaigns = appData.campaigns.filter(c => c.platform === 'google');
    
    const metaRevenue = metaCampaigns.reduce((sum, c) => sum + c.revenue, 0);
    const googleRevenue = googleCampaigns.reduce((sum, c) => sum + c.revenue, 0);
    
    return `Comparing Meta vs Google Ads: Meta generated ${formatCurrency(metaRevenue)} in revenue, while Google generated ${formatCurrency(googleRevenue)}. Google Ads is currently outperforming Meta by ${((googleRevenue / metaRevenue - 1) * 100).toFixed(1)}%.`;
  }
  
  if (message.includes('audience') && message.includes('roas')) {
    const bestAudience = appData.audienceData.reduce((best, current) => 
      current.roas > best.roas ? current : best
    );
    return `Your highest ROAS audience is "${bestAudience.name}" on ${getPlatformName(bestAudience.platform)} with a ROAS of ${bestAudience.roas.toFixed(2)} and CPA of ${formatCurrency(bestAudience.cpa)}.`;
  }
  
  if (message.includes('budget')) {
    return `Based on current performance, I recommend: 1) Increase budget for LinkedIn B2B Lead Gen (+25%) with 5.04 ROAS, 2) Pause TikTok Gen Z campaign (1.74 ROAS), 3) Reallocate $1,000 to Google Shopping campaign (5.56 ROAS).`;
  }
  
  return `I understand you're asking about "${userMessage}". Based on your current data, here are the key insights: Your overall ROAS is ${appData.kpis.roas.toFixed(2)}, with ${appData.campaigns.filter(c => c.status === 'active').length} active campaigns generating ${formatCurrency(appData.kpis.totalRevenue)} in revenue. Would you like me to analyze any specific aspect in more detail?`;
};

// Modal Functions
const showDrillDownModal = (title, subtitle, data) => {
  const modal = document.getElementById('drillDownModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  
  if (!modal || !modalTitle || !modalBody) return;
  
  modalTitle.textContent = title;
  
  let content = `<h4>${subtitle}</h4>`;
  
  if (Array.isArray(data)) {
    // Display campaign list
    content += `
      <div class="modal-campaigns">
        ${data.map(campaign => `
          <div class="modal-campaign-item">
            <h5>${campaign.name}</h5>
            <div class="campaign-metrics">
              <span>Spend: ${formatCurrency(campaign.spend)}</span>
              <span>Revenue: ${formatCurrency(campaign.revenue)}</span>
              <span>ROAS: ${campaign.roas.toFixed(2)}</span>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  } else if (typeof data === 'object') {
    // Display object data
    content += `
      <div class="modal-data">
        ${Object.entries(data).map(([key, value]) => `
          <div class="data-row">
            <span class="data-label">${key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}:</span>
            <span class="data-value">${typeof value === 'number' && (key.includes('spend') || key.includes('revenue') || key.includes('cpa')) ? formatCurrency(value) : value}</span>
          </div>
        `).join('')}
      </div>
    `;
  }
  
  modalBody.innerHTML = content;
  modal.classList.remove('hidden');
};

const initModalHandlers = () => {
  const modal = document.getElementById('drillDownModal');
  const closeBtn = document.getElementById('closeModal');
  
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      if (modal) {
        modal.classList.add('hidden');
      }
    });
  }
  
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.add('hidden');
      }
    });
  }
};

// Initialize Application
const initApp = () => {
  // Hide loading overlay immediately
  hideLoading();
  
  initTabNavigation();
  initModalHandlers();
  
  // Initialize overview tab by default
  setTimeout(() => {
    initOverviewTab();
  }, 100);
  
  console.log('Ads Analytics Hub initialized successfully!');
};

// Start the application when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);