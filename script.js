document.addEventListener('DOMContentLoaded', function () {
    // Sidebar toggle logic
    const sidebarToggle = document.body.querySelector('#sidebarToggle');
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', event => {
            event.preventDefault();
            document.body.classList.toggle('sb-sidenav-toggled');
            localStorage.setItem('sb|sidebar-toggle', document.body.classList.contains('sb-sidenav-toggled'));
            // Trigger resize to fix charts
            window.dispatchEvent(new Event('resize'));
        });
    }

    // --- Interactive Map (Leaflet) ---
    const map = L.map('map-container', {
        center: [22.5, 78.9], // Slightly adjusted center for better framing
        zoom: 5, // Full India view
        zoomControl: false,
        attributionControl: false
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        subdomains: 'abcd',
        maxZoom: 20
    }).addTo(map);

    // Hubs in India
    const indiaHubs = [
        { name: "Mumbai Hub", coords: [19.0760, 72.8777] },
        { name: "Delhi Core", coords: [28.6139, 77.2090] },
        { name: "Bangalore Cluster", coords: [12.9716, 77.5946] },
        { name: "Hyderabad Node", coords: [17.3850, 78.4867] },
        { name: "Chennai Hub", coords: [13.0827, 80.2707] },
        { name: "Kolkata Point", coords: [22.5726, 88.3639] },
        { name: "Pune Cluster", coords: [18.5204, 73.8567] },
        { name: "Ahmedabad Node", coords: [23.0225, 72.5714] },
        { name: "Jaipur Hub", coords: [26.9124, 75.7873] },
        { name: "Lucknow Point", coords: [26.8467, 80.9462] },
        { name: "Guwahati Hub", coords: [26.1445, 91.7362] },
        { name: "Chandigarh Node", coords: [30.7333, 76.7794] },
        { name: "Indore Cluster", coords: [22.7196, 75.8577] },
        { name: "Patna Point", coords: [25.5941, 85.1376] },
        { name: "Bhopal Hub", coords: [23.2599, 77.4126] },
        { name: "Raipur Node", coords: [21.2514, 81.6296] },
        { name: "Srinagar Core", coords: [34.0837, 74.7973] }
    ];

    indiaHubs.forEach(hub => {
        // Create an animated div icon
        const animatedIcon = L.divIcon({
            className: 'ripple-marker',
            iconSize: [10, 10], // Slightly smaller for dense mapping
            iconAnchor: [5, 5]
        });

        const marker = L.marker(hub.coords, { icon: animatedIcon }).addTo(map);
        marker.bindPopup(`<b>${hub.name}</b><br>Status: Active<br>Traffic: ${Math.floor(Math.random() * 100)}%`);
    });

    // --- Charts Initialization ---

    // 1. Sessions by User (Horizontal Bar)
    const sessionsOptions = {
        series: [{
            name: 'Sessions',
            data: [1010, 1840, 480, 1255, 1050, 680, 800, 420, 1085, 580]
        }],
        chart: {
            type: 'bar',
            height: 350,
            toolbar: { show: false }
        },
        plotOptions: {
            bar: {
                borderRadius: 4,
                horizontal: true,
                distributed: true
            }
        },
        colors: ['#4a90e2', '#55efc4', '#81ecec', '#a2b9bc', '#dfe6e9', '#4a90e2', '#55efc4', '#81ecec', '#a2b9bc', '#dfe6e9'],
        dataLabels: { enabled: false },
        xaxis: {
            categories: ['India', 'United States', 'China', 'Indonesia', 'Russia', 'Bangladesh', 'Canada', 'Brazil', 'Vietnam', 'UK'],
        },
        legend: { show: false },
        grid: { borderColor: '#f1f1f1' }
    };
    new ApexCharts(document.querySelector("#sessions-chart"), sessionsOptions).render();

    // 2. Documents Uploaded (Bar Chart)
    const docsOptions = {
        series: [{
            name: 'Current Year',
            data: [44, 55, 41, 67, 72, 43, 21, 41, 56, 27, 43, 67]
        }, {
            name: 'Last Year',
            data: [13, 23, 20, 8, 13, 27, 33, 12, 67, 22, 43, 21]
        }],
        chart: {
            type: 'bar',
            height: 300,
            stacked: true,
            toolbar: { show: false }
        },
        plotOptions: {
            bar: { horizontal: false, borderRadius: 6, columnWidth: '35%' },
        },
        xaxis: {
            categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        },
        legend: { position: 'top', horizontalAlign: 'right' },
        colors: ['#4a90e2', '#f1f2f6']
    };
    new ApexCharts(document.querySelector("#documents-chart"), docsOptions).render();

    // 3. KPI Heatmap
    const generateHeatmapData = (name, count) => {
        let series = [];
        for (let i = 0; i < count; i++) {
            series.push({
                x: (i + 1).toString() + 'h',
                y: Math.floor(Math.random() * 100)
            });
        }
        return series;
    };

    const heatmapOptions = {
        series: [
            { name: 'Sun', data: generateHeatmapData('Sun', 18) },
            { name: 'Mon', data: generateHeatmapData('Mon', 18) },
            { name: 'Tue', data: generateHeatmapData('Tue', 18) },
            { name: 'Wed', data: generateHeatmapData('Wed', 18) },
            { name: 'Thu', data: generateHeatmapData('Thu', 18) },
            { name: 'Fri', data: generateHeatmapData('Fri', 18) },
            { name: 'Sat', data: generateHeatmapData('Sat', 18) }
        ],
        chart: { height: 350, type: 'heatmap', toolbar: { show: false } },
        dataLabels: { enabled: false },
        stroke: {
            width: 4,
            colors: ['#fff']
        },
        plotOptions: {
            heatmap: {
                shadeIntensity: 0.5,
                radius: 4,
                useFillColorAsStroke: false,
                colorScale: {
                    ranges: [
                        { from: 0, to: 50, name: 'Low', color: '#CBF3BB' },
                        { from: 51, to: 100, name: 'High', color: '#4a90e2' }
                    ]
                }
            }
        }
    };
    new ApexCharts(document.querySelector("#kpi-heatmap"), heatmapOptions).render();

    // 4. Users by Device (Donut)
    const donutOptions = {
        series: [78560, 105020, 42890],
        chart: { type: 'donut', height: 320 },
        labels: ['Desktop', 'Mobile', 'Tablet'],
        colors: ['#4a90e2', '#a2b9bc', '#55efc4'],
        legend: { show: false },
        plotOptions: {
            pie: {
                donut: {
                    size: '72%',
                    labels: {
                        show: true,
                        total: {
                            show: true,
                            label: 'Total Users',
                            formatter: () => '226.4k'
                        }
                    }
                }
            }
        },
        dataLabels: { enabled: false }
    };
    new ApexCharts(document.querySelector("#devices-chart"), donutOptions).render();

    // Resize charts on window resize
    window.addEventListener('resize', () => {
        // ApexCharts handle resize automatically, but manually triggering helps during transitions
        setTimeout(() => {
            window.dispatchEvent(new Event('resize'));
        }, 300);
    });
});
