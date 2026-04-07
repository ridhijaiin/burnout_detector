document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // Setup Trend Chart
    const chartCanvas = document.getElementById('burnoutChart');
    if (chartCanvas) {
        const ctx = chartCanvas.getContext('2d');

        // Create Gradient for the line chart
        const gradient = ctx.createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, 'rgba(167, 139, 250, 0.4)');
        gradient.addColorStop(1, 'rgba(167, 139, 250, 0)');

        // Custom plugin to draw the vertical line on hover
        const verticalLinePlugin = {
            id: 'verticalLine',
            afterDraw: (chart) => {
                if (chart.tooltip?._active?.length) {
                    const x = chart.tooltip._active[0].element.x;
                    const yAxis = chart.scales.y;
                    const ctx = chart.ctx;
                    ctx.save();
                    ctx.beginPath();
                    ctx.moveTo(x, yAxis.top);
                    ctx.lineTo(x, yAxis.bottom);
                    ctx.lineWidth = 1;
                    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)'; // Light vertical line
                    ctx.stroke();
                    ctx.restore();
                }
            }
        };

        const burnoutChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Burnout Level',
                    data: [4.2, 4.8, 5.1, 5.4, 5.8, 5.3, 3.6],
                    borderColor: '#a78bfa',
                    borderWidth: 3,
                    fill: true,
                    backgroundColor: gradient,
                    tension: 0.4, 
                    pointRadius: 0, 
                    pointHoverRadius: 6,
                    pointHoverBackgroundColor: '#fff', // White dot on hover
                    pointHoverBorderWidth: 3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                // Interaction settings to trigger hover even if not touching the line
                interaction: {
                    mode: 'index',
                    intersect: false,
                },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        enabled: true,
                        backgroundColor: '#1e293b', // Match your dashboard theme
                        padding: 12,
                        displayColors: false,
                        callbacks: {
                            label: (context) => `Burnout Score : ${context.parsed.y}`
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 10,
                        grid: { color: '#334155', drawBorder: false },
                        ticks: { color: '#94a3b8' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: '#94a3b8' }
                    }
                }
            },
            plugins: [verticalLinePlugin] // Register the vertical line plugin
        });
    }

    // Slider updates
    document.querySelectorAll('.slider').forEach(slider => {
        slider.addEventListener('input', (e) => {
            const valDisplay = e.target.parentElement.querySelector('.input-val');
            if (valDisplay) {
                valDisplay.innerText = e.target.value + (e.target.max == 12 ? ' hrs' : '/10');
            }
        });
    });
});