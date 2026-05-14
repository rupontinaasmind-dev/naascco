document.addEventListener('DOMContentLoaded', () => {
    // Chart Toggle Logic
    const toggleBtns = document.querySelectorAll('.toggle-btn');
    toggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            toggleBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // In a real app, you would update the chart data here
            console.log(`Switched to ${btn.textContent}`);
        });
    });

    // Sidebar Mobile Toggle (if needed)
    // This could be expanded to handle a hamburger menu on small screens
    const sidebar = document.querySelector('.sidebar');

    // Smooth transitions for chart bars on load
    const bars = document.querySelectorAll('.chart-bar');
    bars.forEach((bar, index) => {
        const targetHeight = bar.style.height;
        bar.style.height = '0';
        bar.style.transition = `height 1s cubic-bezier(0.16, 1, 0.3, 1) ${0.5 + (index * 0.1)}s`;
        setTimeout(() => {
            bar.style.height = targetHeight;
        }, 100);
    });

    // Count Up Animation for Stats
    const animateValue = (obj, start, end, duration) => {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);

            // Handle currency or percentage symbols if needed
            if (obj.innerText.includes('$')) {
                obj.innerText = `$${value.toLocaleString()}`;
            } else if (obj.innerText.includes('%')) {
                obj.innerText = `${value}%`;
            } else {
                obj.innerText = value.toLocaleString();
            }

            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    };

    const statValues = document.querySelectorAll('.stat-value');
    statValues.forEach(val => {
        const target = parseInt(val.innerText.replace(/[^0-9]/g, ''));
        animateValue(val, 0, target, 2000);
    });

    // Sidebar Scrollbar Enhancement
    const navMenu = document.querySelector('.nav-menu');
    let scrollTimeout;

    if (navMenu) {
        navMenu.addEventListener('scroll', () => {
            navMenu.classList.add('is-scrolling');

            // Clear the timeout if it exists
            clearTimeout(scrollTimeout);

            // Remove the class after a short delay of no scrolling
            scrollTimeout = setTimeout(() => {
                navMenu.classList.remove('is-scrolling');
            }, 1000);
        });
    }

    // Sidebar Toggle Logic
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const mainContent = document.querySelector('.main-content');

    if (sidebarToggle && sidebar && mainContent) {
        sidebarToggle.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
            mainContent.classList.toggle('sidebar-collapsed');

            // Update toggle icon
            const icon = sidebarToggle.querySelector('i');
            if (sidebar.classList.contains('collapsed')) {
                icon.classList.remove('fa-chevron-left');
                icon.classList.add('fa-chevron-right');
            } else {
                icon.classList.remove('fa-chevron-right');
                icon.classList.add('fa-chevron-left');
            }
        });
    }

    // Mobile Sidebar Toggle
    const mobileSidebarToggle = document.getElementById('mobile-sidebar-toggle');
    const sidebarClose = document.getElementById('sidebar-close');
    const body = document.querySelector('body');

    // Create overlay if it doesn't exist
    let overlay = document.querySelector('.sidebar-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'sidebar-overlay';
        document.querySelector('.body-wrap').appendChild(overlay);
    }

    if (mobileSidebarToggle && sidebar) {
        mobileSidebarToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
            overlay.classList.toggle('active');
            body.style.overflow = sidebar.classList.contains('open') ? 'hidden' : '';
        });

        const closeSidebar = () => {
            sidebar.classList.remove('open');
            overlay.classList.remove('active');
            body.style.overflow = '';
        };

        overlay.addEventListener('click', closeSidebar);
        if (sidebarClose) {
            sidebarClose.addEventListener('click', closeSidebar);
        }
    }

    // Header Sticky Enhancement
    const topBar = document.querySelector('.top-bar');
    if (topBar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 24) {
                topBar.classList.add('is-stuck');
            } else {
                topBar.classList.remove('is-stuck');
            }
        });
    }

    // jQuery for Parcels Page
    $(document).ready(function () {
        if ($('.parcels-details-wrap').length) {
            const totalPages = 10;
            let currentPage = 1;

            const renderPagination = (activePage) => {
                const $container = $('.pagination-controls .flex.items-center.gap-2');
                $container.empty();
                const totalPages = 10;
                const isMobile = window.innerWidth < 475;

                // Show current page
                $container.append(`<button class="pagination-circle-btn active">${activePage}</button>`);

                // Show next page ONLY if not mobile and not the last page
                if (activePage < totalPages) {
                    const nextP = activePage + 1;

                    if (!isMobile && nextP < totalPages) {
                        $container.append(`<button class="pagination-circle-btn">${nextP}</button>`);
                    }

                    // Show dots if there is a gap before the last page
                    // On mobile, always show dots if not on last page
                    if (isMobile || nextP < totalPages - 1) {
                        $container.append('<span class="text-[#94A3B8] px-1">...</span>');
                    }

                    // Always show the last page
                    const activeClassLast = activePage === totalPages ? 'active' : '';
                    $container.append(`<button class="pagination-circle-btn ${activeClassLast}">${totalPages}</button>`);
                }

                // Update Prev/Next button states
                const $prevBtn = $('.pagination-circle-btn').first();
                const $nextBtn = $('.pagination-circle-btn.next');

                if (activePage === 1) {
                    $prevBtn.removeClass('active').attr('disabled', true).css('opacity', '0.5');
                } else {
                    $prevBtn.addClass('active').removeAttr('disabled').css('opacity', '1');
                }

                if (activePage === totalPages) {
                    $nextBtn.removeClass('active').attr('disabled', true).css('opacity', '0.5');
                } else {
                    $nextBtn.addClass('active').removeAttr('disabled').css('opacity', '1');
                }
            };

            // Dynamic Table Data Simulation
            const updateTableData = (page, filterStatus = 'All') => {
                currentPage = page;
                const $rows = $('.table-responsive tbody tr');
                const startResult = (page - 1) * 25 + 1;
                const endResult = Math.min(page * 25, 1248);

                // Update "Showing X-Y of Z" text
                $('.results-count').text(`Showing ${startResult}–${endResult} of 1,248 results`);

                renderPagination(page);

                // Simulate data change
                $rows.each(function (index) {
                    const randomId = Math.floor(100000 + Math.random() * 900000);
                    const merchants = ['TrendyBD', 'ShajGoj', 'Daraz', 'Aarong', 'Chaldal'];
                    const randomMerchant = merchants[Math.floor(Math.random() * merchants.length)];

                    $(this).find('td:nth-child(2) span:first-child').text(`SC-2026-${randomId.toString().substring(0, 3)}`);
                    $(this).find('td:nth-child(2) span:last-child').text(randomId.toString().substring(3));
                    $(this).find('td:nth-child(3)').text(randomMerchant);

                    // Update Status Badge
                    const $statusTd = $(this).find('td:nth-child(8)');
                    const cleanStatus = filterStatus.split(' (')[0].trim();
                    let statusText = '';
                    let statusClass = '';

                    const statusMap = {
                        'Pending': 'status-pending',
                        'In Transit': 'status-transit',
                        'Out for Delivery': 'status-out-delivery',
                        'Returned': 'status-returned',
                        'Delivered': 'status-delivered'
                    };

                    if (cleanStatus === 'All' || cleanStatus === '') {
                        const statuses = Object.keys(statusMap);
                        statusText = statuses[Math.floor(Math.random() * statuses.length)];
                        statusClass = statusMap[statusText];
                    } else {
                        statusText = cleanStatus;
                        statusClass = statusMap[cleanStatus] || 'status-pending';
                    }

                    $statusTd.html(`<span class="badge-status ${statusClass}">${statusText}</span>`);

                    // Animation
                    $(this).css('opacity', '0');
                    setTimeout(() => {
                        $(this).css({
                            'opacity': '1',
                            'transition': 'opacity 0.3s ease'
                        });
                    }, index * 20);
                });
            };

            // Initialize
            updateTableData(1);

            // Tab switching
            $('.tab-pill').on('click', function () {
                $('.tab-pill').removeClass('active');
                $(this).addClass('active');

                const selectedStatus = $(this).find('button').text();
                updateTableData(1, selectedStatus);
            });

            // Page Numbers (delegated)
            $('.pagination-controls').on('click', '.pagination-circle-btn:not(.next)', function () {
                const pageNum = parseInt($(this).text());
                if (!isNaN(pageNum)) {
                    const activeStatus = $('.tab-pill.active button').text();
                    updateTableData(pageNum, activeStatus);
                }
            });

            // Prev Button
            $('.pagination-controls .pagination-circle-btn').first().on('click', function () {
                if (currentPage > 1) {
                    const activeStatus = $('.tab-pill.active button').text();
                    updateTableData(currentPage - 1, activeStatus);
                }
            });

            // Next Button
            $('.pagination-circle-btn.next').on('click', function () {
                if (currentPage < totalPages) {
                    const activeStatus = $('.tab-pill.active button').text();
                    updateTableData(currentPage + 1, activeStatus);
                }
            });

            // Select all checkboxes
            $('.table-responsive thead input[type="checkbox"]').on('change', function () {
                const isChecked = $(this).is(':checked');
                $('.table-responsive tbody input[type="checkbox"]').prop('checked', isChecked);
            });

            // Handle window resize for responsive pagination
            $(window).on('resize', function () {
                renderPagination(currentPage);
            });
        }

        // Shipment Page Interactions
        $('.btn-preview-label').on('click', function () {
            console.log('Previewing Label...');
        });

        $('.btn-create-shipment').on('click', function () {
            console.log('Creating Shipment...');
        });

        // Pickup Assignment Interactions
        $('.btn-assign').on('click', function () {
            const $aiCard = $('.ai-assignment-card');
            if ($aiCard.length) {
                // Scroll to AI Assignment section
                $('html, body').animate({
                    scrollTop: $aiCard.offset().top - 120
                }, 500);

                // Add highlight effect
                $aiCard.css({
                    'transition': 'all 0.5s',
                    'box-shadow': '0 0 20px rgba(0, 62, 183, 0.2)',
                    'border': '1px solid rgba(0, 62, 183, 0.3)'
                });

                setTimeout(() => {
                    $aiCard.css({
                        'box-shadow': '0 4px 20px rgba(0, 0, 0, 0.03)',
                        'border': 'none'
                    });
                }, 2000);
            }
        });

        // ==========================================
        // All Parcel Page Logic
        // ==========================================
        if (document.querySelector('.consignments-table')) {
            // Large Sample Dataset (50 entries)
            const allParcels = [];
            const statuses = ['Pending', 'Delivered', 'Cancelled', 'Approval Pending', 'Partly Delivered', 'In Review', 'Exceptional'];
            const names = ['Imran Hossain', 'Karim Sheikh', 'Sadia Islam', 'A. Karim', 'Rahat Ali', 'Mousumi Akter', 'John Doe', 'Jane Smith', 'Rafiqul Islam', 'Nusrat Jahan'];

            for (let i = 1; i <= 50; i++) {
                allParcels.push({
                    sl: i.toString().padStart(2, '0'),
                    date: `${(Math.floor(Math.random() * 28) + 1).toString().padStart(2, '0')}-0${Math.floor(Math.random() * 3) + 1}-2026`,
                    id: `ID:${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
                    name: names[Math.floor(Math.random() * names.length)],
                    payment: Math.random() > 0.5 ? 'COD' : 'Prepaid',
                    charge: `${Math.floor(Math.random() * 150) + 50} $`,
                    status: statuses[Math.floor(Math.random() * statuses.length)]
                });
            }

            let filteredParcels = [...allParcels];
            let currentPage = 1;
            const rowsPerPage = 15;
            let isDateSorted = false;

            const renderTable = () => {
                const tbody = document.querySelector('.consignments-table tbody');
                if (!tbody) {
                    console.error('Parcel table tbody not found');
                    return;
                }

                const startIndex = (currentPage - 1) * rowsPerPage;
                const endIndex = startIndex + rowsPerPage;
                const paginatedItems = filteredParcels.slice(startIndex, endIndex);

                tbody.innerHTML = '';

                paginatedItems.forEach(item => {
                    const row = `
                        <tr>
                            <td>${item.sl}</td>
                            <td>${item.date}</td>
                            <td class="font-bold">${item.id}</td>
                            <td>${item.name}</td>
                            <td>${item.payment}</td>
                            <td>${item.charge}</td>
                            <td>
                                <span class="badge badge-${item.status.toLowerCase().replace(/ /g, '-')}">${item.status}</span>
                            </td>
                            <td>
                                <a href="#" class="view-link">View details</a>
                            </td>
                        </tr>
                    `;
                    tbody.innerHTML += row;
                });

                updatePaginationInfo();
                renderPaginationButtons();
            };

            const updatePaginationInfo = () => {
                const startIndex = (currentPage - 1) * rowsPerPage + 1;
                const endIndex = Math.min(currentPage * rowsPerPage, filteredParcels.length);
                const total = filteredParcels.length;

                const infoElement = document.getElementById('pagination-info');
                if (infoElement) {
                    infoElement.innerHTML = total > 0 ? `Showing <span class="font-medium">${startIndex}</span> to <span class="font-medium">${endIndex}</span> of <span class="font-medium">${total}</span> entries` : 'No entries found';
                }
            };

            const renderPaginationButtons = () => {
                const totalPages = Math.ceil(filteredParcels.length / rowsPerPage);
                const paginationContainer = document.getElementById('pagination-container');
                if (!paginationContainer) return;

                paginationContainer.innerHTML = '';

                if (totalPages <= 1) return;

                // Previous Button
                const prevBtn = document.createElement('button');
                prevBtn.className = `pagination-btn ${currentPage === 1 ? 'disabled' : ''}`;
                prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
                prevBtn.onclick = () => { if (currentPage > 1) { currentPage--; renderTable(); } };
                paginationContainer.appendChild(prevBtn);

                // Sliding Window Pagination (1 2 ... Last)
                const range = 1;
                for (let i = 1; i <= totalPages; i++) {
                    if (i === 1 || i === totalPages || (i >= currentPage - range && i <= currentPage + range)) {
                        const pageBtn = document.createElement('button');
                        pageBtn.className = `pagination-btn ${currentPage === i ? 'active' : ''}`;
                        pageBtn.innerText = i;
                        pageBtn.onclick = () => { currentPage = i; renderTable(); };
                        paginationContainer.appendChild(pageBtn);
                    } else if (i === currentPage - range - 1 || i === currentPage + range + 1) {
                        const dots = document.createElement('span');
                        dots.className = 'px-2 self-center text-gray-400';
                        dots.innerText = '...';
                        paginationContainer.appendChild(dots);
                    }
                }

                // Next Button
                const nextBtn = document.createElement('button');
                nextBtn.className = `pagination-btn ${currentPage === totalPages ? 'disabled' : ''}`;
                nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
                nextBtn.onclick = () => { if (currentPage < totalPages) { currentPage++; renderTable(); } };
                paginationContainer.appendChild(nextBtn);
            };

            // Filter & Sort Events
            const renderSummaryView = () => {
                const dashboardBody = document.querySelector('.dashboard-container');
                if (!dashboardBody) return;

                // Store original content
                if (!window.originalDashboardContent) {
                    window.originalDashboardContent = dashboardBody.innerHTML;
                }

                // Group parcels by date dynamically from the table data
                const grouped = {};
                allParcels.forEach(p => {
                    grouped[p.date] = (grouped[p.date] || 0) + 1;
                });

                // Sort dates descending
                const sortedDates = Object.keys(grouped).sort((a, b) => {
                    const [d1, m1, y1] = a.split('-');
                    const [d2, m2, y2] = b.split('-');
                    return new Date(y2, m2 - 1, d2) - new Date(y1, m1 - 1, d1);
                });

                let tableRows = '';
                sortedDates.forEach(date => {
                    tableRows += `
                        <tr>
                            <td>${date}</td>
                            <td>${grouped[date]}</td>
                            <td><a href="#" class="view-link" onclick="event.preventDefault(); window.restoreDashboard();">View</a></td>
                        </tr>
                    `;
                });

                dashboardBody.innerHTML = `
                    <div class="summary-view-header">
                        <h2>List By Date</h2>
                        <button class="btn-all-consignments" onclick="window.restoreDashboard()">All Consignments</button>
                    </div>
                    <div class="summary-table-container">
                        <div class="summary-table-inner">
                            <table class="summary-table">
                                <thead>
                                    <tr>
                                        <th>Date</th>
                                        <th>Total</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${tableRows}
                                </tbody>
                            </table>
                        </div>
                    </div>
                `;
            };

            window.restoreDashboard = () => {
                const dashboardBody = document.querySelector('.dashboard-container');
                if (window.originalDashboardContent) {
                    dashboardBody.innerHTML = window.originalDashboardContent;
                    initParcelTable();
                }
            };

            const initParcelTable = () => {
                const filterContainer = document.querySelector('.filter-tabs');
                if (filterContainer && !filterContainer.dataset.listenerAdded) {
                    filterContainer.addEventListener('click', (e) => {
                        const tab = e.target.closest('.filter-tab');
                        if (!tab) return;

                        const filter = tab.innerText.trim();

                        if (filter === 'List by Date') {
                            renderSummaryView();
                            return;
                        }

                        // Update active state
                        document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
                        tab.classList.add('active');

                        // Filter data
                        if (filter === 'All') {
                            filteredParcels = [...allParcels];
                        } else {
                            filteredParcels = allParcels.filter(p => p.status === filter);
                        }

                        isDateSorted = false;
                        currentPage = 1;
                        renderTable();
                    });
                    filterContainer.dataset.listenerAdded = 'true';
                }

                renderTable();
            };

            console.log('Initializing Parcel Table Render');
            initParcelTable();
        }

        // ==========================================
        // Create Parcel Form Logic
        // ==========================================
        const serviceTabs = document.querySelectorAll('.dashboard-container .bg-white.rounded-2xl button');
        if (serviceTabs.length > 0) {
            serviceTabs.forEach(tab => {
                tab.addEventListener('click', () => {
                    serviceTabs.forEach(t => {
                        t.classList.remove('bg-[#003EB7]', 'text-white', 'shadow-lg', 'shadow-blue-100');
                        t.classList.add('text-[#64748B]', 'hover:bg-slate-50');
                    });
                    tab.classList.add('bg-[#003EB7]', 'text-white', 'shadow-lg', 'shadow-blue-100');
                    tab.classList.remove('text-[#64748B]', 'hover:bg-slate-50');
                });
            });
        }

        // ==========================================
        // Pickup Request Page Logic
        // ==========================================
        const pickupTable = document.querySelector('.pickup-table');
        if (pickupTable) {
            const pickupData = [
                { sl: '01', date: '05-03-2026', address: 'Dhanmondi 27, Dhaka', status: 'Pending', rider: 'Not Assigned' },
                { sl: '02', date: '05-01-2026', address: 'Uttara Sector 10, Dhaka', status: 'Assigned', rider: 'Rakib Hasan' },
                { sl: '03', date: '05-01-2026', address: 'Uttara Sector 10, Dhaka', status: 'Assigned', rider: 'Arif Hossain' },
                { sl: '04', date: '05-01-2026', address: 'Uttara Sector 10, Dhaka', status: 'Pending', rider: 'S.M. Kamrul' },
                { sl: '05', date: '04-12-2026', address: 'Gulshan 1, Dhaka', status: 'Assigned', rider: 'M. Ali' },
                { sl: '06', date: '04-10-2026', address: 'Banani 11, Dhaka', status: 'Pending', rider: 'Not Assigned' },
                { sl: '07', date: '04-08-2026', address: 'Mirpur 10, Dhaka', status: 'Assigned', rider: 'Sohail Rana' },
                { sl: '08', date: '04-05-2026', address: 'Bashundhara R/A, Dhaka', status: 'Pending', rider: 'Not Assigned' },
            ];

            // Generating dummy data to fill 45 entries as per UI
            for (let i = 9; i <= 45; i++) {
                pickupData.push({
                    sl: i.toString().padStart(2, '0'),
                    date: `03-${(i % 28 + 1).toString().padStart(2, '0')}-2026`,
                    address: i % 2 === 0 ? 'Mohakhali DOHS, Dhaka' : 'Malibagh, Dhaka',
                    status: i % 3 === 0 ? 'Pending' : 'Assigned',
                    rider: i % 3 === 0 ? 'Not Assigned' : 'Hossain Khan'
                });
            }

            let currentPickupPage = 1;
            const pickupRowsPerPage = 10;

            const renderPickupTable = () => {
                const tbody = pickupTable.querySelector('tbody');
                tbody.innerHTML = '';

                const start = (currentPickupPage - 1) * pickupRowsPerPage;
                const end = start + pickupRowsPerPage;
                const paginatedData = pickupData.slice(start, end);

                paginatedData.forEach((item, index) => {
                    const tr = document.createElement('tr');
                    if (index < paginatedData.length - 1) tr.className = 'border-b border-[#F1F5F9]';

                    tr.innerHTML = `
                        <td class="px-6 py-6 text-gray-medium">${item.sl}</td>
                        <td class="px-6 py-6 text-gray-medium">${item.date}</td>
                        <td class="px-6 py-6 text-dark-contrast">${item.address}</td>
                        <td class="px-6 py-6">
                            <span class="badge badge-${item.status.toLowerCase()}">${item.status}</span>
                        </td>
                        <td class="px-6 py-6 ${item.rider === 'Not Assigned' ? 'text-gray-medium' : 'text-dark-contrast'}">${item.rider}</td>
                    `;
                    tbody.appendChild(tr);
                });

                // Update Info
                const info = document.getElementById('track-pagination-info');
                if (info) {
                    info.innerHTML = `Showing <span class="font-medium">${start + 1}</span> to <span class="font-medium">${Math.min(end, pickupData.length)}</span> of <span class="font-medium">${pickupData.length}</span> entries`;
                }

                renderPickupPagination();
            };

            const renderPickupPagination = () => {
                const container = document.getElementById('track-pagination-container');
                if (!container) return;
                container.innerHTML = '';

                const totalPages = Math.ceil(pickupData.length / pickupRowsPerPage);
                if (totalPages <= 1) return;

                // Prev
                const prevBtn = document.createElement('button');
                prevBtn.className = `pagination-btn ${currentPickupPage === 1 ? 'disabled' : ''}`;
                prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
                prevBtn.onclick = () => { if (currentPickupPage > 1) { currentPickupPage--; renderPickupTable(); } };
                container.appendChild(prevBtn);

                // Pages
                for (let i = 1; i <= totalPages; i++) {
                    if (i === 1 || i === totalPages || (i >= currentPickupPage - 1 && i <= currentPickupPage + 1)) {
                        const btn = document.createElement('button');
                        btn.className = `pagination-btn ${currentPickupPage === i ? 'active' : ''}`;
                        btn.innerText = i;
                        btn.onclick = () => { currentPickupPage = i; renderPickupTable(); };
                        container.appendChild(btn);
                    } else if (i === currentPickupPage - 2 || i === currentPickupPage + 2) {
                        const dots = document.createElement('span');
                        dots.className = 'px-2 self-center text-gray-400';
                        dots.innerText = '...';
                        container.appendChild(dots);
                    }
                }

                // Next
                const nextBtn = document.createElement('button');
                nextBtn.className = `pagination-btn ${currentPickupPage === totalPages ? 'disabled' : ''}`;
                nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
                nextBtn.onclick = () => { if (currentPickupPage < totalPages) { currentPickupPage++; renderPickupTable(); } };
                container.appendChild(nextBtn);
            };

            renderPickupTable();
        }

        // ==========================================
        // Moderator Page Logic
        // ==========================================
        const moderatorTable = document.querySelector('.moderator-table');
        if (moderatorTable) {
            const moderatorData = [
                { id: 'MOD1001', name: 'Rahim Uddin', email: 'rahim@comp...', phone: '01711123456', date: '2026-04-20', status: 'Active', permission: 'Full Access' },
                { id: 'MOD1002', name: 'Nusrat Jahan', email: 'nusrat@comp...', phone: '01822234567', date: '2026-04-22', status: 'Inactive', permission: 'Order Management' },
                { id: 'MOD1003', name: 'Tanvir Hasan', email: 'tanvir@comp...', phone: '01933345678', date: '2026-04-25', status: 'Active', permission: 'Viewer' },
                { id: 'MOD1004', name: 'Sadia Islam', email: 'sadia@comp...', phone: '01644456789', date: '2026-04-28', status: 'Active', permission: 'Finance' },
            ];

            // Generating dummy data for pagination demonstration
            const names = ['Ariful Islam', 'Kamrun Nahar', 'Mehedi Hasan', 'Sumaiya Akter', 'Rakibul Islam'];
            const permissions = ['Full Access', 'Order Management', 'Viewer', 'Finance'];

            for (let i = 5; i <= 25; i++) {
                moderatorData.push({
                    id: `MOD${1000 + i}`,
                    name: names[i % names.length],
                    email: `${names[i % names.length].toLowerCase().replace(' ', '')}@comp...`,
                    phone: `017${Math.floor(Math.random() * 90000000 + 10000000)}`,
                    date: `2026-05-${(i % 28 + 1).toString().padStart(2, '0')}`,
                    status: i % 5 === 0 ? 'Inactive' : 'Active',
                    permission: permissions[i % permissions.length]
                });
            }

            let currentModPage = 1;
            const modRowsPerPage = 8;

            const renderModeratorTable = () => {
                const tbody = moderatorTable.querySelector('tbody');
                tbody.innerHTML = '';

                const start = (currentModPage - 1) * modRowsPerPage;
                const end = start + modRowsPerPage;
                const paginatedData = moderatorData.slice(start, end);

                paginatedData.forEach((item, index) => {
                    const tr = document.createElement('tr');
                    if (index < paginatedData.length - 1) tr.className = 'border-b border-[#F1F5F9]';

                    tr.innerHTML = `
                        <td class="px-6 py-6 text-gray-medium">${item.id}</td>
                        <td class="px-6 py-6 text-dark-contrast font-medium">${item.name}</td>
                        <td class="px-6 py-6 text-gray-medium">${item.email}</td>
                        <td class="px-6 py-6 text-gray-medium">${item.phone}</td>
                        <td class="px-6 py-6 text-gray-medium">${item.date}</td>
                        <td class="px-6 py-6 text-center">
                            <span class="badge badge-${item.status.toLowerCase()}">${item.status}</span>
                        </td>
                        <td class="px-6 py-6 text-gray-medium">${item.permission}</td>
                        <td class="px-6 py-6 text-center">
                            <button class="edit-moderator-btn text-[#64748B] hover:text-[#003EB7] transition-all">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M13.26 3.59997L5.04997 12.29C4.73997 12.62 4.43997 13.27 4.37997 13.72L4.00997 16.96C3.87997 18.13 4.71997 18.93 5.87997 18.73L9.09997 18.18C9.54997 18.1 10.18 17.77 10.49 17.43L18.7 8.73997C20.12 7.23997 20.76 5.52997 18.55 3.43997C16.35 1.36997 14.68 2.09997 13.26 3.59997Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                    <path d="M11.89 5.05005C12.32 7.81005 14.56 9.92005 17.34 10.2" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                    <path d="M3 22H21" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                            </button>
                        </td>
                    `;
                    tbody.appendChild(tr);

                    // Add Event Listener to Edit Button
                    const editBtn = tr.querySelector('.edit-moderator-btn');
                    editBtn.addEventListener('click', () => {
                        listView.style.display = 'none';
                        addView.style.display = 'block';
                    });
                });

                // Update Info
                const info = document.getElementById('pagination-info');
                if (info) {
                    info.innerHTML = `Showing <span class="font-medium">${start + 1}</span> to <span class="font-medium">${Math.min(end, moderatorData.length)}</span> of <span class="font-medium">${moderatorData.length}</span> entries`;
                }

                renderModPagination();
            };

            const renderModPagination = () => {
                const container = document.getElementById('pagination-container');
                if (!container) return;
                container.innerHTML = '';

                const totalPages = Math.ceil(moderatorData.length / modRowsPerPage);
                if (totalPages <= 1) return;

                // Prev
                const prevBtn = document.createElement('button');
                prevBtn.className = `pagination-btn ${currentModPage === 1 ? 'disabled' : ''}`;
                prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
                prevBtn.onclick = () => { if (currentModPage > 1) { currentModPage--; renderModeratorTable(); } };
                container.appendChild(prevBtn);

                // Pages
                for (let i = 1; i <= totalPages; i++) {
                    if (i === 1 || i === totalPages || (i >= currentModPage - 1 && i <= currentModPage + 1)) {
                        const btn = document.createElement('button');
                        btn.className = `pagination-btn ${currentModPage === i ? 'active' : ''}`;
                        btn.innerText = i;
                        btn.onclick = () => { currentModPage = i; renderModeratorTable(); };
                        container.appendChild(btn);
                    } else if (i === currentModPage - 2 || i === currentModPage + 2) {
                        const dots = document.createElement('span');
                        dots.className = 'px-2 self-center text-gray-400';
                        dots.innerText = '...';
                        container.appendChild(dots);
                    }
                }

                // Next
                const nextBtn = document.createElement('button');
                nextBtn.className = `pagination-btn ${currentModPage === totalPages ? 'disabled' : ''}`;
                nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
                nextBtn.onclick = () => { if (currentModPage < totalPages) { currentModPage++; renderModeratorTable(); } };
                container.appendChild(nextBtn);
            };

            // View Switching Logic
            const listView = document.getElementById('moderator-list');
            const addView = document.getElementById('add-moderator');
            const showAddBtn = document.getElementById('show-add-moderator');

            if (showAddBtn) {
                showAddBtn.addEventListener('click', () => {
                    listView.style.display = 'none';
                    addView.style.display = 'block';
                });
            }

            // Add Moderator Form Mock Logic
            const addModForm = document.getElementById('add-moderator-form');
            if (addModForm) {
                addModForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    alert('Moderator added successfully!');
                    addView.style.display = 'none';
                    listView.style.display = 'block';
                });
            }

            renderModeratorTable();
        }

        // ==========================================
        // Modal Logic (General)
        // ==========================================
        const registerModal = document.getElementById('register-modal');
        const openModalBtn = document.getElementById('open-register-modal');
        const closeModalBtn = document.getElementById('close-register-modal');

        if (registerModal && openModalBtn) {
            openModalBtn.addEventListener('click', () => {
                registerModal.style.display = 'flex';
                registerModal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Prevent scroll
            });

            const closeModal = () => {
                registerModal.style.display = 'none';
                registerModal.classList.remove('active');
                document.body.style.overflow = '';
            };

            if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);

            // Close on click outside
            registerModal.addEventListener('click', (e) => {
                if (e.target === registerModal) closeModal();
            });

            // Form Submit (Mock)
            const registerForm = document.getElementById('moderator-register-form');
            if (registerForm) {
                registerForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    alert('Moderator registered successfully!');
                    closeModal();
                });
            }
        }

        // ==========================================
        // Track Parcel Logic
        // ==========================================
        // Track Parcel Logic
        // ==========================================
        const trackTable = document.getElementById('track-parcel-table');
        const trackData = [
            { date: '2026-04-21', code: 'TRK5821A9', name: 'Rahim Uddin', cod: 1200, status: 'Active', charge: 75, rider: 'Delivered' },
            { date: '2026-04-21', code: 'TRK5821A9', name: 'Nusrat Jahan', cod: 1300, status: 'Inactive', charge: 80, rider: 'Delivered' },
            { date: '2026-04-21', code: 'TRK5821A9', name: 'Tanvir Hasan', cod: 1200, status: 'Active', charge: 75, rider: 'Delivered' },
            { date: '2026-04-21', code: 'TRK5821A9', name: 'Sadia Islam', cod: 1200, status: 'Inactive', charge: 75, rider: 'Delivered' },
            { date: '2026-04-22', code: 'TRK5821B2', name: 'Abdur Rahman', cod: 1500, status: 'Active', charge: 90, rider: 'Delivered' },
            { date: '2026-04-22', code: 'TRK5821C5', name: 'Farzana Akter', cod: 1100, status: 'Active', charge: 70, rider: 'Delivered' },
            { date: '2026-04-23', code: 'TRK5821D8', name: 'Jasim Uddin', cod: 1400, status: 'Inactive', charge: 85, rider: 'Delivered' },
            { date: '2026-04-23', code: 'TRK5821E1', name: 'Mehedi Hasan', cod: 1250, status: 'Active', charge: 75, rider: 'Delivered' },
            { date: '2026-04-24', code: 'TRK5821F4', name: 'Sultana Begum', cod: 1350, status: 'Inactive', charge: 80, rider: 'Delivered' },
            { date: '2026-04-24', code: 'TRK5821G7', name: 'Kamrul Islam', cod: 1200, status: 'Active', charge: 75, rider: 'Delivered' }
        ];

        if (trackTable) {
            let filteredTrackData = [...trackData];
            let currentTrackPage = 1;
            const trackRowsPerPage = 8;

            const renderTrackTable = () => {
                const tbody = trackTable.querySelector('tbody');
                if (!tbody) return;
                tbody.innerHTML = '';

                const start = (currentTrackPage - 1) * trackRowsPerPage;
                const end = start + trackRowsPerPage;
                const paginatedData = filteredTrackData.slice(start, end);

                paginatedData.forEach((item, index) => {
                    const tr = document.createElement('tr');
                    if (index < paginatedData.length - 1) tr.className = 'border-b border-[#F1F5F9]';

                    const statusClass = item.status === 'Active' ? 'bg-[#E8F5E9] text-[#2E7D32]' : 'bg-[#FFF3E0] text-[#EF6C00]';

                    // Format date for display
                    const displayDate = new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

                    tr.innerHTML = `
                        <td class="px-6 py-6 text-[#64748B] font-medium text-sm">${displayDate}</td>
                        <td class="px-6 py-6 text-[#64748B] font-medium text-sm">${item.code}</td>
                        <td class="px-6 py-6 text-[#1E293B] font-bold text-sm">${item.name}</td>
                        <td class="px-6 py-6 text-[#64748B] font-medium text-sm">${item.cod} $</td>
                        <td class="px-6 py-6">
                            <span class="px-4 py-1.5 rounded-full text-xs font-bold ${statusClass}">${item.status}</span>
                        </td>
                        <td class="px-6 py-6">
                            <a href="#" class="text-[#003EB7] font-bold text-sm underline hover:text-[#002D87] transition-all">Track</a>
                        </td>
                    `;
                    tbody.appendChild(tr);
                });

                // Update Info
                const info = document.getElementById('track-pagination-info');
                if (info) {
                    info.innerHTML = `Showing <span class="font-medium">${start + 1}</span> to <span class="font-medium">${Math.min(end, filteredTrackData.length)}</span> of <span class="font-medium">${filteredTrackData.length}</span> entries`;
                }

                renderTrackPagination();
            };

            const renderTrackPagination = () => {
                const container = document.getElementById('track-pagination-container');
                if (!container) return;
                container.innerHTML = '';

                const totalPages = Math.ceil(filteredTrackData.length / trackRowsPerPage);
                if (totalPages <= 1) return;

                // Prev
                const prevBtn = document.createElement('button');
                prevBtn.className = `pagination-btn ${currentTrackPage === 1 ? 'disabled' : ''}`;
                prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
                prevBtn.onclick = () => { if (currentTrackPage > 1) { currentTrackPage--; renderTrackTable(); } };
                container.appendChild(prevBtn);

                // Pages
                for (let i = 1; i <= totalPages; i++) {
                    const btn = document.createElement('button');
                    btn.className = `pagination-btn ${currentTrackPage === i ? 'active' : ''}`;
                    btn.innerText = i;
                    btn.onclick = () => { currentTrackPage = i; renderTrackTable(); };
                    container.appendChild(btn);
                }

                // Next
                const nextBtn = document.createElement('button');
                nextBtn.className = `pagination-btn ${currentTrackPage === totalPages ? 'disabled' : ''}`;
                nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
                nextBtn.onclick = () => { if (currentTrackPage < totalPages) { currentTrackPage++; renderTrackTable(); } };
                container.appendChild(nextBtn);
            };

            // Search Logic
            const searchInput = document.getElementById('track-search-input');
            if (searchInput) {
                searchInput.addEventListener('input', (e) => {
                    const term = e.target.value.toLowerCase();
                    filteredTrackData = trackData.filter(item =>
                        item.code.toLowerCase().includes(term) ||
                        item.name.toLowerCase().includes(term)
                    );
                    currentTrackPage = 1;
                    renderTrackTable();
                });
            }

            renderTrackTable();
        }

        // ==========================================
        // Pick Date Modal Logic
        // ==========================================
        const dateModal = document.getElementById('date-modal');
        const openDateModalBtn = document.getElementById('open-date-modal');
        const closeDateModalBtn = document.getElementById('close-date-modal');
        const cancelDateModalBtn = document.getElementById('cancel-date-modal');
        const dateTimeForm = document.getElementById('date-time-form');

        if (dateModal && openDateModalBtn) {
            const openModal = () => {
                dateModal.style.display = 'flex';
                setTimeout(() => dateModal.classList.add('active'), 10);
                document.body.style.overflow = 'hidden';

                const now = new Date();
                const today = now.toISOString().split('T')[0];
                const startTime = "00:00";
                const endTime = now.toTimeString().split(' ')[0].substring(0, 5);

                document.getElementById('selected-from-date').value = today;
                document.getElementById('selected-from-time').value = startTime;
                document.getElementById('selected-to-date').value = today;
                document.getElementById('selected-to-time').value = endTime;
            };

            const closeModal = () => {
                dateModal.classList.remove('active');
                setTimeout(() => {
                    dateModal.style.display = 'none';
                }, 300);
                document.body.style.overflow = '';
            };

            openDateModalBtn.addEventListener('click', openModal);
            if (closeDateModalBtn) closeDateModalBtn.addEventListener('click', closeModal);
            if (cancelDateModalBtn) cancelDateModalBtn.addEventListener('click', closeModal);

            // Close on click outside
            dateModal.addEventListener('click', (e) => {
                if (e.target === dateModal) closeModal();
            });

            // Form Submit
            if (dateTimeForm) {
                dateTimeForm.addEventListener('submit', (e) => {
                    e.preventDefault();

                    const fromDateStr = document.getElementById('selected-from-date').value;
                    const fromTimeStr = document.getElementById('selected-from-time').value;
                    const toDateStr = document.getElementById('selected-to-date').value;
                    const toTimeStr = document.getElementById('selected-to-time').value;

                    const fromDT = new Date(`${fromDateStr}T${fromTimeStr}`);
                    const toDT = new Date(`${toDateStr}T${toTimeStr}`);

                    const formatDT = (dt) => {
                        const dateStr = dt.toLocaleDateString('en-CA').replace(/-/g, '/');
                        const timeStr = dt.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }).toLowerCase();
                        return `${dateStr} , ${timeStr}`;
                    };

                    // Update display labels
                    document.getElementById('display-from-date').innerText = formatDT(fromDT);
                    document.getElementById('display-to-date').innerText = formatDT(toDT);

                    // Switch views
                    document.getElementById('track-summary-view').style.display = 'none';
                    document.getElementById('track-filtered-view').style.display = 'block';

                    // FILTER THE DATA DYNAMICALLY
                    const filteredData = trackData.filter(item => {
                        const itemDT = new Date(item.date);
                        // For this demo, we'll just compare dates since time isn't fully supported in trackData yet
                        // but we treat the range as inclusive
                        return itemDT >= new Date(fromDateStr) && itemDT <= new Date(toDateStr);
                    });

                    // Populate Table
                    const filteredTbody = document.querySelector('#filtered-track-table tbody');
                    filteredTbody.innerHTML = '';

                    let totalCOD = 0;

                    filteredData.forEach((item, index) => {
                        const tr = document.createElement('tr');
                        if (index < filteredData.length - 1) tr.className = 'border-b border-[#F1F5F9]';

                        const displayDate = new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                        totalCOD += item.cod;

                        tr.innerHTML = `
                            <td class="px-6 py-6 text-[#64748B] font-medium text-sm">${displayDate}</td>
                            <td class="px-6 py-6 text-[#64748B] font-medium text-sm">${item.code}</td>
                            <td class="px-6 py-6 text-[#1E293B] font-bold text-sm">${item.name}</td>
                            <td class="px-6 py-6 text-[#64748B] font-medium text-sm">${item.cod} $</td>
                            <td class="px-6 py-6 text-[#64748B] font-medium text-sm">${item.charge} $</td>
                            <td class="px-6 py-6">
                                <span class="bg-[#E8F5E9] text-[#2E7D32] px-4 py-1.5 rounded-full text-xs font-bold">${item.rider}</span>
                            </td>
                            <td class="px-6 py-6 text-center">
                                <a href="#" class="text-[#003EB7] font-bold text-sm underline hover:text-[#002D87] transition-all">Track</a>
                            </td>
                        `;
                        filteredTbody.appendChild(tr);
                    });

                    // Update stats
                    document.getElementById('total-parcels-count').innerText = filteredData.length;
                    document.getElementById('total-cod-amount').innerText = `${totalCOD} TK`;

                    closeModal();
                });
            }




            // Back to summary logic
            const backBtn = document.getElementById('back-to-summary');
            if (backBtn) {
                backBtn.addEventListener('click', () => {
                    document.getElementById('track-filtered-view').style.display = 'none';
                    document.getElementById('track-summary-view').style.display = 'block';
                });
            }
        }
    });

    // ==========================================
    // Cancellation Request Page Logic
    // ==========================================
    const cancellationTable = document.querySelector('.cancellation-table');
    if (cancellationTable) {
        const cancellationData = [];
        // First few rows match the image exactly
        for (let i = 1; i <= 4; i++) {
            cancellationData.push({
                date: `Apr 21, 2026`,
                id: `MOD1001`,
                name: `Rahim Uddin`,
                payment: `$ 12,000`,
                charge: `$ 80`,
                details: 'View',
                action: 'Accept'
            });
        }
        // Fill rest with dummy data (Total 45 entries)
        const names = ['Karim Sheikh', 'Sadia Islam', 'A. Karim', 'Rafiqul Islam', 'Nusrat Jahan'];
        for (let i = 5; i <= 45; i++) {
            cancellationData.push({
                date: `Apr 22, 2026`,
                id: `MOD${1000 + i}`,
                name: names[i % names.length],
                payment: `$ ${Math.floor(Math.random() * 10000) + 1000}`,
                charge: `$ ${Math.floor(Math.random() * 100) + 20}`,
                details: 'View',
                action: 'Accept'
            });
        }

        let currentCancelPage = 1;
        const cancelRowsPerPage = 10;

        const renderCancellationTable = () => {
            const tbody = document.getElementById('cancellation-table-body');
            if (!tbody) return;
            tbody.innerHTML = '';

            const start = (currentCancelPage - 1) * cancelRowsPerPage;
            const end = start + cancelRowsPerPage;
            const paginatedData = cancellationData.slice(start, end);

            paginatedData.forEach(item => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td class="text-[#64748B] font-medium">${item.date}</td>
                    <td class="font-bold text-[#111827]">${item.id}</td>
                    <td class="text-[#1E293B] font-bold text-sm">${item.name}</td>
                    <td class="text-[#64748B] font-medium">${item.payment}</td>
                    <td class="text-[#64748B] font-medium">${item.charge}</td>
                    <td>
                        <a href="#" class="details-view-link">${item.details}</a>
                    </td>
                    <td class="text-center">
                        <button class="btn-action-accept">${item.action}</button>
                    </td>
                `;
                tbody.appendChild(tr);
            });

            // Update Info
            const info = document.getElementById('cancellation-pagination-info');
            if (info) {
                info.innerHTML = `Showing <span class="font-bold text-[#111827]">${start + 1}</span> to <span class="font-bold text-[#111827]">${Math.min(end, cancellationData.length)}</span> of <span class="font-bold text-[#111827]">${cancellationData.length}</span> entries`;
            }

            renderCancellationPagination();
        };

        const renderCancellationPagination = () => {
            const container = document.getElementById('cancellation-pagination-container');
            if (!container) return;
            container.innerHTML = '';

            const totalPages = Math.ceil(cancellationData.length / cancelRowsPerPage);
            if (totalPages <= 1) return;

            // Previous Button
            const prevBtn = document.createElement('button');
            prevBtn.className = `pagination-btn ${currentCancelPage === 1 ? 'disabled' : ''}`;
            prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
            prevBtn.onclick = () => { if (currentCancelPage > 1) { currentCancelPage--; renderCancellationTable(); } };
            container.appendChild(prevBtn);

            // Sliding Window Pagination (1 2 ... Last)
            const range = 1;
            for (let i = 1; i <= totalPages; i++) {
                if (i === 1 || i === totalPages || (i >= currentCancelPage - range && i <= currentCancelPage + range)) {
                    const pageBtn = document.createElement('button');
                    pageBtn.className = `pagination-btn ${currentCancelPage === i ? 'active' : ''}`;
                    pageBtn.innerText = i;
                    pageBtn.onclick = () => { currentCancelPage = i; renderCancellationTable(); };
                    container.appendChild(pageBtn);
                } else if (i === currentCancelPage - range - 1 || i === currentCancelPage + range + 1) {
                    const dots = document.createElement('span');
                    dots.className = 'px-2 self-center text-[#94A3B8]';
                    dots.innerText = '...';
                    container.appendChild(dots);
                }
            }

            // Next Button
            const nextBtn = document.createElement('button');
            nextBtn.className = `pagination-btn ${currentCancelPage === totalPages ? 'disabled' : ''}`;
            nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
            nextBtn.onclick = () => { if (currentCancelPage < totalPages) { currentCancelPage++; renderCancellationTable(); } };
            container.appendChild(nextBtn);
        };

        // Filter switching
        document.querySelectorAll('.cancellation-filter-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('.cancellation-filter-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                currentCancelPage = 1;
                renderCancellationTable();
            });
        });

        renderCancellationTable();
    }

    // ==========================================
    // Settings Page Edit Logic
    // ==========================================
    const $mainCard = $('#settings-main-card');
    const $editCard = $('#settings-edit-card');
    const $editTitle = $('#edit-card-title');
    const $labelCurrent = $('#label-current');
    const $labelNew = $('#label-new');
    const $inputCurrent = $('#input-current');
    const $inputNew = $('#input-new');

    $('.edit-trigger').on('click', function() {
        const field = $(this).data('field');
        const value = $(this).data('value');

        // Update Edit Card Content based on field
        if ($editTitle.length) $editTitle.text('Change ' + field);
        
        if (field.includes('Phone') || field.includes('Number')) {
            $labelCurrent.text('Prime Phone Number');
            $labelNew.text('Add New Primary Phone');
            $inputNew.attr('placeholder', '01XXXXXXXXX');
            $('#btn-submit').text('Send OTP to current phone');
        } else if (field === 'Email') {
            $labelCurrent.text('Current Email');
            $labelNew.text('New Email Address');
            $inputNew.attr('placeholder', 'example@gmail.com');
            $('#btn-submit').text('Update Email');
        } else if (field === 'Company Name' || field === 'Owner Name') {
            $labelCurrent.text('Current ' + field);
            $labelNew.text('New ' + field);
            $inputNew.attr('placeholder', 'Enter new ' + field.toLowerCase());
            $('#btn-submit').text('Update ' + field);
        } else if (field === 'Address') {
            $labelCurrent.text('Current Address');
            $labelNew.text('New Address');
            $inputNew.attr('placeholder', 'Enter new address');
            $('#btn-submit').text('Update Address');
        }

        $inputCurrent.val(value);
        $inputNew.val('');

        // Show Edit Card with Animation
        $mainCard.css({
            'transition': 'all 0.3s ease',
            'opacity': '0',
            'transform': 'translateY(-10px)'
        });
        
        setTimeout(() => {
            $mainCard.hide();
            $editCard.show().css({
                'display': 'block',
                'opacity': '0',
                'transform': 'translateY(10px)'
            });
            
            // Trigger reflow
            if ($editCard.length) $editCard[0].offsetHeight;
            
            $editCard.css({
                'transition': 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                'opacity': '1',
                'transform': 'translateY(0)'
            });
        }, 300);
    });

    $('#btn-back, #btn-cancel').on('click', function() {
        if ($(this).attr('id') === 'btn-cancel' && $(this).text() === 'View Change History') {
            // Placeholder for change history
            return;
        }
        
        $editCard.css({
            'transition': 'all 0.3s ease',
            'opacity': '0',
            'transform': 'translateY(10px)'
        });

        setTimeout(() => {
            $editCard.hide();
            $mainCard.show().css({
                'opacity': '0',
                'transform': 'translateY(-10px)'
            });
            
            if ($mainCard.length) $mainCard[0].offsetHeight;
            
            $mainCard.css({
                'opacity': '1',
                'transform': 'translateY(0)'
            });
        }, 300);
    });
});


