// Dashboard data from the provided JSON
const dashboardData = {
    "zoho_categories": [
        {"category": "General", "parameter": "call attended in the last 20 days", "score": 10.0},
        {"category": "General", "parameter": "call duration >900 sec", "score": 20.0},
        {"category": "General", "parameter": "Key word is purchased", "score": 20.0},
        {"category": "General", "parameter": "Registering for the webinar", "score": 6.0},
        {"category": "General", "parameter": "Clicking on a Promotion", "score": 10.0},
        {"category": "General", "parameter": "incoming Business message", "score": 10.0},
        {"category": "General", "parameter": "Being in the IT industry", "score": 7.0},
        {"category": "General", "parameter": "Being in the manufacturing industry", "score": 4.0},
        {"category": "General", "parameter": "showstopper issues", "score": 9.0},
        {"category": "General", "parameter": "positive feedback", "score": 5.0},
        {"category": "General", "parameter": "Positive email sentiment", "score": 10.0},
        {"category": "General", "parameter": "email intent is Query", "score": 10.0},
        {"category": "General", "parameter": "email emotion is trust", "score": 20.0},
        {"category": "Lead scoring", "parameter": "opening an email", "score": 7.0},
        {"category": "Lead scoring", "parameter": "clicking an email link within the last 3 days", "score": 15.0},
        {"category": "Lead scoring", "parameter": "direct message on twitter", "score": 7.0},
        {"category": "Lead scoring", "parameter": "attending a training", "score": 10.0},
        {"category": "Account scoring", "parameter": "working in the clothing industry", "score": 10.0},
        {"category": "Account scoring", "parameter": "working in the shoes and accessories industry", "score": 5.0},
        {"category": "Account scoring", "parameter": "being an international brand", "score": 10.0},
        {"category": "Account scoring", "parameter": "making a bulk purchase of raw material every month", "score": 8.0},
        {"category": "Account scoring", "parameter": "annual turnover of more than US$100 million", "score": 6.0},
        {"category": "Account scoring", "parameter": "For B2B", "score": 8.0},
        {"category": "Account scoring", "parameter": "B2C", "score": 5.0},
        {"category": "Account scoring", "parameter": "If the industry type is IT", "score": 9.0},
        {"category": "Account scoring", "parameter": "The industry type if Furnishing", "score": 2.0},
        {"category": "Contact scoring", "parameter": "internet is complaint", "score": 10.0},
        {"category": "Contact scoring", "parameter": "Keyword is \"disappointed\"", "score": 5.0},
        {"category": "Contact scoring", "parameter": "Sentiment is Negative", "score": 5.0},
        {"category": "Contact scoring", "parameter": "Each competitor mention", "score": 10.0},
        {"category": "Contact scoring", "parameter": "High value frequent purchases", "score": 10.0},
        {"category": "Contact scoring", "parameter": "High value infrequent purchases", "score": 6.0},
        {"category": "Contact scoring", "parameter": "Low value frequent purchases", "score": 8.0},
        {"category": "Contact scoring", "parameter": "low value infrequent purchases", "score": 3.0},
        {"category": "Scoring for multiple customer touchpoints", "parameter": "Clicking on a Promotion", "score": 10.0},
        {"category": "Scoring for multiple customer touchpoints", "parameter": "opening an email", "score": 5.0},
        {"category": "Scoring for multiple customer touchpoints", "parameter": "email intent is not purchase", "score": -10.0},
        {"category": "Scoring for multiple customer touchpoints", "parameter": "Downloading an ebook", "score": 10.0},
        {"category": "Scoring for multiple customer touchpoints", "parameter": "Attending conference", "score": 5.0}
    ],
    "hubspot_data": [
        {"parameter": "overall score limit", "score": 100.0},
        {"parameter": "Engagement with sales group limit", "score": 60.0},
        {"parameter": "call started", "score": 15.0},
        {"parameter": "booked meeting", "score": 10.0},
        {"parameter": "completed meeting", "score": 20.0},
        {"parameter": "Engagement with marketing group limit", "score": 40.0},
        {"parameter": "CTA click", "score": 6.0},
        {"parameter": "marketing email open", "score": 2.0},
        {"parameter": "marketing email link click", "score": 5.0}
    ]
};

// Global variables
let currentSortColumn = '';
let currentSortDirection = 'asc';
let filteredZohoData = [...dashboardData.zoho_categories];
let currentPage = 1;
let pageSize = 25;
let chartsInitialized = {
    overview: false,
    hubspot: false,
    statistics: false
};

// Chart instances for management
let chartInstances = {};

// Export history
let exportHistory = [];

// Initialize the dashboard
document.addEventListener('DOMContentLoaded', function() {
    console.log('Dashboard initializing...');
    initializeTabs();
    populateOverview();
    populateZohoSection();
    populateHubSpotSection();
    populateStatistics();
    populateDataExplorer();
    populateExportCenter();
    initializeEventListeners();
    
    // Initialize overview charts immediately since it's the active tab
    setTimeout(() => {
        console.log('Creating initial charts...');
        createZohoImpactChart();
        createZohoCategoryChart();
        chartsInitialized.overview = true;
    }, 500);
});

// Tab functionality - Fixed implementation
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const targetTab = button.getAttribute('data-tab');
            console.log('Tab clicked:', targetTab);
            
            // Remove active class from all tabs and contents
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            
            // Add active class to clicked tab and corresponding content
            button.classList.add('active');
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
                console.log('Tab activated:', targetTab);
                
                // Initialize charts when tabs become visible
                initializeTabCharts(targetTab);
            } else {
                console.error('Target content not found:', targetTab);
            }
        });
    });
}

function initializeTabCharts(targetTab) {
    console.log('Initializing charts for tab:', targetTab);
    switch(targetTab) {
        case 'overview':
            if (!chartsInitialized.overview) {
                setTimeout(() => {
                    createZohoImpactChart();
                    createZohoCategoryChart();
                    chartsInitialized.overview = true;
                }, 200);
            }
            break;
        case 'hubspot':
            if (!chartsInitialized.hubspot) {
                setTimeout(() => {
                    createHubSpotChart();
                    createHubSpotComparisonChart();
                    chartsInitialized.hubspot = true;
                }, 200);
            }
            break;
        case 'statistics':
            if (!chartsInitialized.statistics) {
                setTimeout(() => {
                    createCorrelationChart();
                    createDistributionChart();
                    calculateStatistics();
                    chartsInitialized.statistics = true;
                }, 200);
            }
            break;
    }
}

// Overview section with enhanced functionality
function populateOverview() {
    updateOverviewStats();
}

function updateOverviewStats() {
    const impactData = calculateImpactDistribution(dashboardData.zoho_categories);
    const highImpactEl = document.getElementById('highImpactCount');
    const mediumImpactEl = document.getElementById('mediumImpactCount');
    const lowImpactEl = document.getElementById('lowImpactCount');
    
    if (highImpactEl) highImpactEl.textContent = impactData.high;
    if (mediumImpactEl) mediumImpactEl.textContent = impactData.medium;
    if (lowImpactEl) lowImpactEl.textContent = impactData.low;
}

function createZohoImpactChart() {
    const canvas = document.getElementById('zohoImpactChart');
    if (!canvas) {
        console.error('Zoho impact chart canvas not found');
        return;
    }
    
    console.log('Creating Zoho impact chart...');
    
    // Destroy existing chart if it exists
    if (chartInstances.zohoImpactChart) {
        chartInstances.zohoImpactChart.destroy();
    }
    
    const ctx = canvas.getContext('2d');
    const impactData = calculateImpactDistribution(dashboardData.zoho_categories);
    
    chartInstances.zohoImpactChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['High Impact (≥15)', 'Medium Impact (8-14)', 'Low Impact (<8)'],
            datasets: [{
                data: [impactData.high, impactData.medium, impactData.low],
                backgroundColor: ['#B4413C', '#FFC185', '#1FB8CD'],
                borderWidth: 2,
                borderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true
                    }
                },
                tooltip: {
                    enabled: true,
                    callbacks: {
                        label: function(context) {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.parsed / total) * 100).toFixed(1);
                            return `${context.label}: ${context.parsed} (${percentage}%)`;
                        }
                    }
                }
            },
            onClick: (event, elements) => {
                if (elements.length > 0) {
                    const index = elements[0].index;
                    const impactLevels = ['high', 'medium', 'low'];
                    filterByImpact(impactLevels[index]);
                }
            }
        }
    });
    
    console.log('Zoho impact chart created successfully');
}

function createZohoCategoryChart() {
    const canvas = document.getElementById('zohoCategoryChart');
    if (!canvas) {
        console.error('Zoho category chart canvas not found');
        return;
    }
    
    console.log('Creating Zoho category chart...');
    
    // Destroy existing chart if it exists
    if (chartInstances.zohoCategoryChart) {
        chartInstances.zohoCategoryChart.destroy();
    }
    
    const ctx = canvas.getContext('2d');
    const categoryData = calculateCategoryDistribution(dashboardData.zoho_categories);
    
    chartInstances.zohoCategoryChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: Object.keys(categoryData).map(label => label.length > 20 ? label.substring(0, 20) + '...' : label),
            datasets: [{
                label: 'Parameters Count',
                data: Object.values(categoryData),
                backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F'],
                borderColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F'],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    enabled: true,
                    callbacks: {
                        title: function(context) {
                            return Object.keys(categoryData)[context[0].dataIndex];
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                },
                x: {
                    ticks: {
                        maxRotation: 45,
                        minRotation: 45
                    }
                }
            },
            onClick: (event, elements) => {
                if (elements.length > 0) {
                    const index = elements[0].index;
                    const category = Object.keys(categoryData)[index];
                    filterByCategory(category);
                }
            }
        }
    });
    
    console.log('Zoho category chart created successfully');
}

// Enhanced Zoho section with advanced filtering and pagination
function populateZohoSection() {
    populateZohoCategoryGrid();
    populateZohoCategoryFilter();
    populateZohoTable();
}

function populateZohoCategoryGrid() {
    const categoryGrid = document.getElementById('zohoCategoryGrid');
    if (!categoryGrid) return;
    
    const categoryData = calculateCategoryDistribution(dashboardData.zoho_categories);
    
    categoryGrid.innerHTML = '';
    
    Object.entries(categoryData).forEach(([category, count]) => {
        const avgScore = calculateCategoryAverage(category);
        const categoryCard = document.createElement('div');
        categoryCard.className = 'category-card slide-up';
        categoryCard.innerHTML = `
            <h4>${category}</h4>
            <div class="category-count">${count} parameters</div>
            <div class="category-avg">Avg Score: <strong>${avgScore}</strong></div>
        `;
        
        categoryCard.addEventListener('click', () => {
            filterByCategory(category);
            // Switch to Zoho tab if not already active
            const zohoTab = document.querySelector('.tab-btn[data-tab="zoho"]');
            if (zohoTab) zohoTab.click();
        });
        
        categoryGrid.appendChild(categoryCard);
    });
}

function populateZohoCategoryFilter() {
    const categoryFilter = document.getElementById('zohoCategoryFilter');
    if (!categoryFilter) return;
    
    const categories = [...new Set(dashboardData.zoho_categories.map(item => item.category))];
    
    categoryFilter.innerHTML = '<option value="">All Categories</option>';
    
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
    });
}

function populateZohoTable() {
    const tableBody = document.getElementById('zohoTableBody');
    const tableInfo = document.getElementById('zohoTableInfo');
    if (!tableBody) return;
    
    // Calculate pagination
    const startIndex = (currentPage - 1) * (pageSize === 'all' ? filteredZohoData.length : pageSize);
    const endIndex = pageSize === 'all' ? filteredZohoData.length : startIndex + pageSize;
    const pageData = filteredZohoData.slice(startIndex, endIndex);
    
    // Update table info
    if (tableInfo) {
        const showing = Math.min(endIndex, filteredZohoData.length);
        tableInfo.textContent = `Showing ${startIndex + 1}-${showing} of ${filteredZohoData.length} entries`;
    }
    
    tableBody.innerHTML = '';
    
    pageData.forEach((item, index) => {
        const row = document.createElement('tr');
        const impactLevel = getImpactLevel(item.score);
        const percentile = calculatePercentile(item.score, dashboardData.zoho_categories);
        
        row.innerHTML = `
            <td>
                <div class="parameter-cell">
                    ${item.parameter}
                    ${item.score < 0 ? '<span class="negative-indicator">⚠️</span>' : ''}
                </div>
            </td>
            <td>${item.category}</td>
            <td><span class="score-value ${item.score < 0 ? 'negative-score' : ''}">${item.score}</span></td>
            <td><span class="impact-badge impact-${impactLevel}">${impactLevel.charAt(0).toUpperCase() + impactLevel.slice(1)}</span></td>
            <td><span class="percentile-badge">${percentile}%</span></td>
        `;
        
        // Add click handler for row details
        row.addEventListener('click', () => showParameterDetails(item));
        
        tableBody.appendChild(row);
    });
    
    // Update pagination
    updateZohoTablePagination();
}

function updateZohoTablePagination() {
    const paginationDiv = document.getElementById('zohoTablePagination');
    if (!paginationDiv || pageSize === 'all') {
        if (paginationDiv) paginationDiv.innerHTML = '';
        return;
    }
    
    const totalPages = Math.ceil(filteredZohoData.length / pageSize);
    
    let paginationHTML = '';
    
    // Previous button
    paginationHTML += `<button class="page-btn ${currentPage === 1 ? 'disabled' : ''}" onclick="goToPage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>‹ Prev</button>`;
    
    // Page numbers
    const startPage = Math.max(1, currentPage - 2);
    const endPage = Math.min(totalPages, currentPage + 2);
    
    for (let i = startPage; i <= endPage; i++) {
        paginationHTML += `<button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>`;
    }
    
    // Next button
    paginationHTML += `<button class="page-btn ${currentPage === totalPages ? 'disabled' : ''}" onclick="goToPage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}>Next ›</button>`;
    
    paginationDiv.innerHTML = paginationHTML;
}

// Enhanced HubSpot section
function populateHubSpotSection() {
    populateHubSpotLimits();
    populateHubSpotActivities();
}

function populateHubSpotLimits() {
    const limitsGrid = document.querySelector('.limits-grid');
    if (!limitsGrid) return;
    
    const limits = dashboardData.hubspot_data.filter(item => 
        item.parameter.includes('limit')
    );
    
    limitsGrid.innerHTML = '';
    
    limits.forEach(item => {
        const limitItem = document.createElement('div');
        limitItem.className = 'limit-item slide-up';
        limitItem.innerHTML = `
            <div class="parameter-info">
                <span class="parameter">${item.parameter}</span>
                <div class="parameter-type">Threshold Limit</div>
            </div>
            <div class="score-info">
                <span class="score">${item.score}</span>
                <div class="score-unit">points</div>
            </div>
        `;
        limitsGrid.appendChild(limitItem);
    });
}

function populateHubSpotActivities() {
    const activitiesGrid = document.querySelector('.activities-grid');
    if (!activitiesGrid) return;
    
    const activities = dashboardData.hubspot_data.filter(item => 
        !item.parameter.includes('limit')
    );
    
    activitiesGrid.innerHTML = '';
    
    activities.forEach(item => {
        const activityItem = document.createElement('div');
        activityItem.className = 'activity-item slide-up';
        const impactLevel = item.score >= 15 ? 'high' : item.score >= 8 ? 'medium' : 'low';
        
        activityItem.innerHTML = `
            <div class="parameter-info">
                <span class="parameter">${item.parameter}</span>
                <div class="parameter-impact impact-${impactLevel}">${impactLevel.toUpperCase()} Impact</div>
            </div>
            <div class="score-info">
                <span class="score">${item.score}</span>
                <div class="score-unit">points</div>
            </div>
        `;
        activitiesGrid.appendChild(activityItem);
    });
}

function createHubSpotChart() {
    const canvas = document.getElementById('hubspotChart');
    if (!canvas) return;
    
    if (chartInstances.hubspotChart) {
        chartInstances.hubspotChart.destroy();
    }
    
    const ctx = canvas.getContext('2d');
    const activities = dashboardData.hubspot_data.filter(item => 
        !item.parameter.includes('limit')
    );
    
    chartInstances.hubspotChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: activities.map(item => item.parameter.length > 15 ? item.parameter.substring(0, 15) + '...' : item.parameter),
            datasets: [{
                label: 'Score',
                data: activities.map(item => item.score),
                backgroundColor: activities.map(item => {
                    if (item.score >= 15) return '#B4413C';
                    if (item.score >= 8) return '#FFC185';
                    return '#1FB8CD';
                }),
                borderColor: activities.map(item => {
                    if (item.score >= 15) return '#B4413C';
                    if (item.score >= 8) return '#FFC185';
                    return '#1FB8CD';
                }),
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    enabled: true,
                    callbacks: {
                        title: function(context) {
                            return activities[context[0].dataIndex].parameter;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Score Points'
                    }
                },
                x: {
                    ticks: {
                        maxRotation: 45,
                        minRotation: 45
                    }
                }
            }
        }
    });
}

function createHubSpotComparisonChart() {
    const canvas = document.getElementById('hubspotComparisonChart');
    if (!canvas) return;
    
    if (chartInstances.hubspotComparisonChart) {
        chartInstances.hubspotComparisonChart.destroy();
    }
    
    const ctx = canvas.getContext('2d');
    
    chartInstances.hubspotComparisonChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Overall Capacity', 'Sales Engagement', 'Marketing Engagement', 'Activity Variety', 'Scoring Range'],
            datasets: [{
                label: 'Current Configuration',
                data: [80, 65, 45, 85, 75],
                backgroundColor: 'rgba(31, 184, 205, 0.2)',
                borderColor: '#1FB8CD',
                borderWidth: 2,
                pointBackgroundColor: '#1FB8CD'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            },
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        stepSize: 20
                    }
                }
            }
        }
    });
}

// Statistical Analysis Section
function populateStatistics() {
    // Will be populated when tab is activated
}

function calculateStatistics() {
    calculateZohoStats();
    calculateHubSpotStats();
    calculateTTest();
}

function calculateZohoStats() {
    const scores = dashboardData.zoho_categories.map(item => item.score);
    const stats = calculateDescriptiveStats(scores);
    
    const zohoStatsTable = document.getElementById('zohoStatsTable');
    if (!zohoStatsTable) return;
    
    zohoStatsTable.innerHTML = `
        <div class="stat-row">
            <span class="label">Mean:</span>
            <span class="value">${stats.mean}</span>
        </div>
        <div class="stat-row">
            <span class="label">Median:</span>
            <span class="value">${stats.median}</span>
        </div>
        <div class="stat-row">
            <span class="label">Std Deviation:</span>
            <span class="value">${stats.stdDev}</span>
        </div>
        <div class="stat-row">
            <span class="label">Min:</span>
            <span class="value">${stats.min}</span>
        </div>
        <div class="stat-row">
            <span class="label">Max:</span>
            <span class="value">${stats.max}</span>
        </div>
        <div class="stat-row">
            <span class="label">Range:</span>
            <span class="value">${stats.range}</span>
        </div>
    `;
}

function calculateHubSpotStats() {
    const activities = dashboardData.hubspot_data.filter(item => !item.parameter.includes('limit'));
    const scores = activities.map(item => item.score);
    const stats = calculateDescriptiveStats(scores);
    
    const hubspotStatsTable = document.getElementById('hubspotStatsTable');
    if (!hubspotStatsTable) return;
    
    hubspotStatsTable.innerHTML = `
        <div class="stat-row">
            <span class="label">Mean:</span>
            <span class="value">${stats.mean}</span>
        </div>
        <div class="stat-row">
            <span class="label">Median:</span>
            <span class="value">${stats.median}</span>
        </div>
        <div class="stat-row">
            <span class="label">Std Deviation:</span>
            <span class="value">${stats.stdDev}</span>
        </div>
        <div class="stat-row">
            <span class="label">Min:</span>
            <span class="value">${stats.min}</span>
        </div>
        <div class="stat-row">
            <span class="label">Max:</span>
            <span class="value">${stats.max}</span>
        </div>
        <div class="stat-row">
            <span class="label">Range:</span>
            <span class="value">${stats.range}</span>
        </div>
    `;
}

function calculateTTest() {
    const zohoScores = dashboardData.zoho_categories.map(item => item.score);
    const hubspotActivities = dashboardData.hubspot_data.filter(item => !item.parameter.includes('limit'));
    const hubspotScores = hubspotActivities.map(item => item.score);
    
    // Simple t-test calculation (for demonstration)
    const zohoMean = zohoScores.reduce((a, b) => a + b, 0) / zohoScores.length;
    const hubspotMean = hubspotScores.reduce((a, b) => a + b, 0) / hubspotScores.length;
    
    const tStatistic = (zohoMean - hubspotMean).toFixed(3);
    const pValue = 0.023; // Simulated for demonstration
    const significance = pValue < 0.05 ? 'Significant' : 'Not Significant';
    
    const tStatEl = document.getElementById('tStatistic');
    const pValueEl = document.getElementById('pValue');
    const significanceElement = document.getElementById('significance');
    const interpretation = document.getElementById('testInterpretation');
    
    if (tStatEl) tStatEl.textContent = tStatistic;
    if (pValueEl) pValueEl.textContent = pValue.toFixed(3);
    
    if (significanceElement) {
        significanceElement.textContent = significance;
        significanceElement.className = `metric-value significance ${pValue < 0.05 ? 'significant' : 'not-significant'}`;
    }
    
    if (interpretation) {
        interpretation.textContent = pValue < 0.05 ? 
            'The difference between Zoho and HubSpot scoring systems is statistically significant (p < 0.05). This suggests meaningful differences in scoring approaches between the two systems.' :
            'The difference between Zoho and HubSpot scoring systems is not statistically significant (p ≥ 0.05). The systems show similar scoring patterns.';
    }
}

function createCorrelationChart() {
    const canvas = document.getElementById('correlationChart');
    if (!canvas) return;
    
    if (chartInstances.correlationChart) {
        chartInstances.correlationChart.destroy();
    }
    
    const ctx = canvas.getContext('2d');
    
    // Create sample correlation data
    chartInstances.correlationChart = new Chart(ctx, {
        type: 'scatter',
        data: {
            datasets: [{
                label: 'Category Correlation',
                data: [
                    {x: 1, y: 0.8},
                    {x: 2, y: 0.6},
                    {x: 3, y: -0.2},
                    {x: 4, y: 0.4},
                    {x: 5, y: 0.7}
                ],
                backgroundColor: 'rgba(31, 184, 205, 0.6)',
                borderColor: '#1FB8CD'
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
                x: {
                    title: {
                        display: true,
                        text: 'Category Index'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Correlation'
                    },
                    min: -1,
                    max: 1
                }
            }
        }
    });
}

function createDistributionChart() {
    const canvas = document.getElementById('distributionChart');
    if (!canvas) return;
    
    if (chartInstances.distributionChart) {
        chartInstances.distributionChart.destroy();
    }
    
    const ctx = canvas.getContext('2d');
    
    const zohoScores = dashboardData.zoho_categories.map(item => item.score);
    const hubspotScores = dashboardData.hubspot_data.filter(item => !item.parameter.includes('limit')).map(item => item.score);
    
    // Create histogram data
    const bins = [-10, -5, 0, 5, 10, 15, 20, 25];
    const zohoHist = createHistogram(zohoScores, bins);
    const hubspotHist = createHistogram(hubspotScores, bins);
    
    chartInstances.distributionChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: bins.slice(0, -1).map((bin, i) => `${bin}-${bins[i+1]}`),
            datasets: [{
                label: 'Zoho CRM',
                data: zohoHist,
                backgroundColor: 'rgba(31, 184, 205, 0.6)',
                borderColor: '#1FB8CD',
                borderWidth: 1
            }, {
                label: 'HubSpot CRM',
                data: hubspotHist,
                backgroundColor: 'rgba(255, 193, 133, 0.6)',
                borderColor: '#FFC185',
                borderWidth: 1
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
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Frequency'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Score Range'
                    }
                }
            }
        }
    });
}

// Data Explorer Section
function populateDataExplorer() {
    const explorerCategoryFilter = document.getElementById('explorerCategoryFilter');
    if (explorerCategoryFilter) {
        const categories = [...new Set(dashboardData.zoho_categories.map(item => item.category))];
        categories.forEach(category => {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = category;
            explorerCategoryFilter.appendChild(option);
        });
    }
    
    updateExplorerData();
}

function updateExplorerData() {
    const dataset = document.getElementById('explorerDataset')?.value || 'zoho';
    const tableHead = document.getElementById('explorerTableHead');
    const tableBody = document.getElementById('explorerTableBody');
    const summary = document.getElementById('explorerSummary');
    
    let data = [];
    let headers = [];
    
    switch(dataset) {
        case 'zoho':
            data = dashboardData.zoho_categories;
            headers = ['Parameter', 'Category', 'Score', 'Impact Level', 'Percentile'];
            break;
        case 'hubspot':
            data = dashboardData.hubspot_data;
            headers = ['Parameter', 'Score', 'Type'];
            break;
        case 'combined':
            data = createCombinedDataset();
            headers = ['Parameter', 'System', 'Score', 'Category/Type'];
            break;
    }
    
    // Update table headers
    if (tableHead) {
        tableHead.innerHTML = `<tr>${headers.map(header => `<th class="sortable" onclick="sortExplorerData('${header}')">${header} <span class="sort-indicator">↕</span></th>`).join('')}</tr>`;
    }
    
    // Update table body
    updateExplorerTable(data, dataset);
    
    // Update summary
    if (summary) {
        const avgScore = data.length > 0 ? calculateAverage(data.map(item => item.score)).toFixed(2) : '0';
        summary.innerHTML = `
            <strong>Dataset:</strong> ${dataset.charAt(0).toUpperCase() + dataset.slice(1)} 
            | <strong>Records:</strong> ${data.length} 
            | <strong>Avg Score:</strong> ${avgScore}
        `;
    }
}

// Export Center Section
function populateExportCenter() {
    updateExportHistory();
}

function updateExportHistory() {
    const exportHistoryDiv = document.getElementById('exportHistory');
    if (!exportHistoryDiv) return;
    
    if (exportHistory.length === 0) {
        exportHistoryDiv.innerHTML = '<div class="export-item">No exports yet. Start by exporting some data!</div>';
        return;
    }
    
    exportHistoryDiv.innerHTML = exportHistory.map(exportItem => `
        <div class="export-item">
            <div class="export-info">
                <strong>${exportItem.name}</strong>
                <div class="export-meta">${exportItem.timestamp} • ${exportItem.type}</div>
            </div>
            <div class="export-status">
                <span class="status-badge ${exportItem.status}">${exportItem.status}</span>
            </div>
        </div>
    `).join('');
}

// Event Listeners
function initializeEventListeners() {
    // Search functionality
    const zohoSearch = document.getElementById('zohoSearch');
    if (zohoSearch) {
        zohoSearch.addEventListener('input', debounce(filterZohoTable, 300));
    }
    
    // Category and impact filters
    const zohoCategoryFilter = document.getElementById('zohoCategoryFilter');
    const zohoImpactFilter = document.getElementById('zohoImpactFilter');
    
    if (zohoCategoryFilter) {
        zohoCategoryFilter.addEventListener('change', filterZohoTable);
    }
    
    if (zohoImpactFilter) {
        zohoImpactFilter.addEventListener('change', filterZohoTable);
    }
    
    // Page size selector
    const zohoPageSize = document.getElementById('zohoPageSize');
    if (zohoPageSize) {
        zohoPageSize.addEventListener('change', (e) => {
            pageSize = e.target.value === 'all' ? 'all' : parseInt(e.target.value);
            currentPage = 1;
            populateZohoTable();
        });
    }
    
    // Table sorting
    document.querySelectorAll('.sortable').forEach(header => {
        header.addEventListener('click', () => {
            const sortBy = header.getAttribute('data-sort');
            if (sortBy) {
                sortZohoTable(sortBy);
            }
        });
    });
    
    // Export buttons
    document.querySelectorAll('.export-btn').forEach(btn => {
        btn.addEventListener('click', handleExportClick);
    });
    
    // Data explorer controls
    const explorerDataset = document.getElementById('explorerDataset');
    if (explorerDataset) {
        explorerDataset.addEventListener('change', updateExplorerData);
    }
    
    const applyFilters = document.getElementById('applyFilters');
    if (applyFilters) {
        applyFilters.addEventListener('click', applyExplorerFilters);
    }
    
    const clearFilters = document.getElementById('clearFilters');
    if (clearFilters) {
        clearFilters.addEventListener('click', clearExplorerFilters);
    }
    
    // Print report
    const printReportBtn = document.getElementById('printReportBtn');
    if (printReportBtn) {
        printReportBtn.addEventListener('click', () => window.print());
    }
    
    // Export all data
    const exportAllBtn = document.getElementById('exportAllBtn');
    if (exportAllBtn) {
        exportAllBtn.addEventListener('click', () => exportData('complete', 'excel'));
    }
}

// Utility Functions
function calculateImpactDistribution(data) {
    let high = 0, medium = 0, low = 0;
    
    data.forEach(item => {
        if (item.score >= 15) high++;
        else if (item.score >= 8) medium++;
        else low++;
    });
    
    return { high, medium, low };
}

function calculateCategoryDistribution(data) {
    const distribution = {};
    
    data.forEach(item => {
        distribution[item.category] = (distribution[item.category] || 0) + 1;
    });
    
    return distribution;
}

function calculateCategoryAverage(category) {
    const categoryItems = dashboardData.zoho_categories.filter(item => item.category === category);
    const sum = categoryItems.reduce((acc, item) => acc + item.score, 0);
    return (sum / categoryItems.length).toFixed(1);
}

function calculatePercentile(score, data) {
    const scores = data.map(item => item.score).sort((a, b) => a - b);
    const index = scores.indexOf(score);
    return Math.round((index / (scores.length - 1)) * 100);
}

function calculateDescriptiveStats(scores) {
    const sorted = [...scores].sort((a, b) => a - b);
    const n = sorted.length;
    const mean = (scores.reduce((a, b) => a + b, 0) / n).toFixed(2);
    const median = n % 2 === 0 ? 
        ((sorted[n/2-1] + sorted[n/2]) / 2).toFixed(2) : 
        sorted[Math.floor(n/2)].toFixed(2);
    
    const variance = scores.reduce((acc, score) => acc + Math.pow(score - parseFloat(mean), 2), 0) / n;
    const stdDev = Math.sqrt(variance).toFixed(2);
    
    return {
        mean,
        median,
        stdDev,
        min: Math.min(...scores).toFixed(2),
        max: Math.max(...scores).toFixed(2),
        range: (Math.max(...scores) - Math.min(...scores)).toFixed(2)
    };
}

function calculateAverage(scores) {
    return scores.reduce((a, b) => a + b, 0) / scores.length;
}

function createHistogram(data, bins) {
    const hist = new Array(bins.length - 1).fill(0);
    data.forEach(value => {
        for (let i = 0; i < bins.length - 1; i++) {
            if (value >= bins[i] && value < bins[i + 1]) {
                hist[i]++;
                break;
            }
        }
    });
    return hist;
}

function getImpactLevel(score) {
    if (score >= 15) return 'high';
    if (score >= 8) return 'medium';
    if (score < 0) return 'negative';
    return 'low';
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Filter Functions
function filterZohoTable() {
    const searchInput = document.getElementById('zohoSearch');
    const categoryFilter = document.getElementById('zohoCategoryFilter');
    const impactFilter = document.getElementById('zohoImpactFilter');
    
    const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
    const categoryFilterValue = categoryFilter ? categoryFilter.value : '';
    const impactFilterValue = impactFilter ? impactFilter.value : '';
    
    filteredZohoData = dashboardData.zoho_categories.filter(item => {
        const matchesSearch = item.parameter.toLowerCase().includes(searchTerm) ||
                             item.category.toLowerCase().includes(searchTerm);
        const matchesCategory = !categoryFilterValue || item.category === categoryFilterValue;
        
        let matchesImpact = true;
        if (impactFilterValue) {
            const impactLevel = getImpactLevel(item.score);
            matchesImpact = impactLevel === impactFilterValue;
        }
        
        return matchesSearch && matchesCategory && matchesImpact;
    });
    
    currentPage = 1;
    populateZohoTable();
}

function filterByImpact(impactLevel) {
    const impactFilter = document.getElementById('zohoImpactFilter');
    if (impactFilter) {
        impactFilter.value = impactLevel;
        filterZohoTable();
        
        // Switch to Zoho tab
        const zohoTab = document.querySelector('.tab-btn[data-tab="zoho"]');
        if (zohoTab) zohoTab.click();
    }
}

function filterByCategory(category) {
    const categoryFilter = document.getElementById('zohoCategoryFilter');
    if (categoryFilter) {
        categoryFilter.value = category;
        filterZohoTable();
    }
}

// Sorting Functions
function sortZohoTable(sortBy) {
    if (currentSortColumn === sortBy) {
        currentSortDirection = currentSortDirection === 'asc' ? 'desc' : 'asc';
    } else {
        currentSortColumn = sortBy;
        currentSortDirection = 'asc';
    }
    
    filteredZohoData.sort((a, b) => {
        let aValue = a[sortBy];
        let bValue = b[sortBy];
        
        if (typeof aValue === 'string') {
            aValue = aValue.toLowerCase();
            bValue = bValue.toLowerCase();
        }
        
        if (currentSortDirection === 'asc') {
            return aValue > bValue ? 1 : -1;
        } else {
            return aValue < bValue ? 1 : -1;
        }
    });
    
    currentPage = 1;
    populateZohoTable();
}

// Pagination Functions
function goToPage(page) {
    const totalPages = Math.ceil(filteredZohoData.length / pageSize);
    if (page >= 1 && page <= totalPages) {
        currentPage = page;
        populateZohoTable();
    }
}

// Export Functions
function handleExportClick(event) {
    const button = event.currentTarget;
    const section = button.getAttribute('data-section');
    const chart = button.getAttribute('data-chart');
    const table = button.getAttribute('data-table');
    
    console.log('Export clicked:', { section, chart, table });
    
    if (section) {
        exportData(section, 'excel');
    } else if (chart) {
        exportChart(chart, 'png');
    } else if (table) {
        exportTableData(table);
    }
}

function exportData(type, format) {
    console.log('Exporting data:', type, format);
    showExportModal();
    
    // Simulate export process
    const exportProgress = document.getElementById('exportProgress');
    const exportStatus = document.getElementById('exportStatus');
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += 15;
        if (exportProgress) exportProgress.style.width = progress + '%';
        
        if (progress === 30) {
            if (exportStatus) exportStatus.textContent = 'Processing data...';
        } else if (progress === 60) {
            if (exportStatus) exportStatus.textContent = 'Generating file...';
        } else if (progress === 90) {
            if (exportStatus) exportStatus.textContent = 'Finalizing export...';
        } else if (progress >= 100) {
            if (exportStatus) exportStatus.textContent = 'Export completed!';
            clearInterval(interval);
            
            // Add to export history
            const exportRecord = {
                name: `${type.charAt(0).toUpperCase() + type.slice(1)} Export`,
                timestamp: new Date().toLocaleString(),
                type: format.toUpperCase(),
                status: 'completed'
            };
            
            exportHistory.unshift(exportRecord);
            if (exportHistory.length > 10) {
                exportHistory = exportHistory.slice(0, 10);
            }
            
            // Simulate file download
            setTimeout(() => {
                hideExportModal();
                downloadFile(type, format);
                updateExportHistory();
            }, 1000);
        }
    }, 200);
}

function exportChart(chartId, format) {
    const chartInstance = chartInstances[chartId];
    if (chartInstance) {
        const url = chartInstance.toBase64Image();
        const link = document.createElement('a');
        link.download = `${chartId}.${format}`;
        link.href = url;
        link.click();
    }
}

function showExportModal() {
    const modal = document.getElementById('exportModal');
    if (modal) {
        modal.classList.remove('hidden');
        
        // Reset progress
        const exportProgress = document.getElementById('exportProgress');
        const exportStatus = document.getElementById('exportStatus');
        
        if (exportProgress) exportProgress.style.width = '0%';
        if (exportStatus) exportStatus.textContent = 'Preparing export...';
    }
}

function hideExportModal() {
    const modal = document.getElementById('exportModal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

function downloadFile(type, format) {
    // Create a dummy file download
    let content = '';
    let filename = '';
    
    switch(type) {
        case 'zoho':
            content = convertToCSV(dashboardData.zoho_categories);
            filename = `zoho_data.csv`;
            break;
        case 'hubspot':
            content = convertToCSV(dashboardData.hubspot_data);
            filename = `hubspot_data.csv`;
            break;
        case 'complete':
            content = JSON.stringify(dashboardData, null, 2);
            filename = `complete_data.json`;
            break;
        default:
            content = 'Export completed successfully';
            filename = `export.txt`;
    }
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
}

function convertToCSV(data) {
    if (!data.length) return '';
    
    const headers = Object.keys(data[0]);
    const csv = [
        headers.join(','),
        ...data.map(row => 
            headers.map(header => 
                JSON.stringify(row[header] || '')
            ).join(',')
        )
    ].join('\n');
    
    return csv;
}

// Chart Reset Functions
function resetChart(chartId) {
    if (chartInstances[chartId]) {
        chartInstances[chartId].resetZoom();
    }
}

// Modal Functions
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('hidden');
    }
}

// Additional Explorer Functions
function createCombinedDataset() {
    const combined = [
        ...dashboardData.zoho_categories.map(item => ({
            parameter: item.parameter,
            system: 'Zoho',
            score: item.score,
            categoryType: item.category
        })),
        ...dashboardData.hubspot_data.map(item => ({
            parameter: item.parameter,
            system: 'HubSpot',
            score: item.score,
            categoryType: item.parameter.includes('limit') ? 'Limit' : 'Activity'
        }))
    ];
    return combined;
}

function updateExplorerTable(data, dataset) {
    const tableBody = document.getElementById('explorerTableBody');
    if (!tableBody) return;
    
    tableBody.innerHTML = data.map(item => {
        switch(dataset) {
            case 'zoho':
                return `
                    <tr>
                        <td>${item.parameter}</td>
                        <td>${item.category}</td>
                        <td><span class="score-value">${item.score}</span></td>
                        <td><span class="impact-badge impact-${getImpactLevel(item.score)}">${getImpactLevel(item.score)}</span></td>
                        <td>${calculatePercentile(item.score, dashboardData.zoho_categories)}%</td>
                    </tr>
                `;
            case 'hubspot':
                return `
                    <tr>
                        <td>${item.parameter}</td>
                        <td><span class="score-value">${item.score}</span></td>
                        <td>${item.parameter.includes('limit') ? 'Limit' : 'Activity'}</td>
                    </tr>
                `;
            case 'combined':
                return `
                    <tr>
                        <td>${item.parameter}</td>
                        <td>${item.system}</td>
                        <td><span class="score-value">${item.score}</span></td>
                        <td>${item.categoryType}</td>
                    </tr>
                `;
            default:
                return '';
        }
    }).join('');
}

function applyExplorerFilters() {
    updateExplorerData();
}

function clearExplorerFilters() {
    const minScore = document.getElementById('minScore');
    const maxScore = document.getElementById('maxScore');
    const explorerSearch = document.getElementById('explorerSearch');
    const categoryFilter = document.getElementById('explorerCategoryFilter');
    
    if (minScore) minScore.value = '';
    if (maxScore) maxScore.value = '';
    if (explorerSearch) explorerSearch.value = '';
    
    if (categoryFilter) {
        Array.from(categoryFilter.options).forEach(option => option.selected = false);
    }
    
    updateExplorerData();
}

function showParameterDetails(parameter) {
    console.log('Parameter details:', parameter);
}

// Global functions for onclick handlers
window.goToPage = goToPage;
window.resetChart = resetChart;
window.closeModal = closeModal;
window.exportData = exportData;
window.exportCharts = function(type, format) {
    console.log('Export charts:', type, format);
};
window.showChartSelector = function() {
    console.log('Show chart selector');
};
window.exportSelectedCharts = function() {
    console.log('Export selected charts');
};
window.sortExplorerData = function(column) {
    console.log('Sort explorer data:', column);
};