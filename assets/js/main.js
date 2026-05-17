$(function () {
    // Chart Toggle Logic
    const $toggleBtns = $('.toggle-btn');
    $toggleBtns.on('click', function () {
        $toggleBtns.removeClass('active');
        $(this).addClass('active');

        // In a real app, you would update the chart data here
        console.log(`Switched to ${$(this).text()}`);
    });

    // Sidebar Mobile Toggle (if needed)
    const $sidebar = $('.sidebar');

    // Smooth transitions for chart bars on load
    const $bars = $('.chart-bar');
    $bars.each(function (index) {
        const $bar = $(this);
        const targetHeight = $bar.css('height');
        $bar.css({
            'height': '0',
            'transition': `height 1s cubic-bezier(0.16, 1, 0.3, 1) ${0.5 + (index * 0.1)}s`
        });

        setTimeout(() => {
            $bar.css('height', targetHeight);
        }, 100);
    });

    // Count Up Animation for Stats
    $('.stat-value').each(function () {
        const $this = $(this);
        const text = $this.text();
        const target = parseInt(text.replace(/[^0-9]/g, ''));
        const prefix = text.includes('$') ? '$' : '';
        const suffix = text.includes('%') ? '%' : '';

        $({ countNum: 0 }).animate({ countNum: target }, {
            duration: 2000,
            easing: 'swing',
            step: function () {
                $this.text(prefix + Math.floor(this.countNum).toLocaleString() + suffix);
            },
            complete: function () {
                $this.text(prefix + target.toLocaleString() + suffix);
            }
        });
    });

    // Sidebar Scrollbar Enhancement
    const $navMenu = $('.nav-menu');
    let scrollTimeout;

    if ($navMenu.length) {
        $navMenu.on('scroll', () => {
            $navMenu.addClass('is-scrolling');

            // Clear the timeout if it exists
            clearTimeout(scrollTimeout);

            // Remove the class after a short delay of no scrolling
            scrollTimeout = setTimeout(() => {
                $navMenu.removeClass('is-scrolling');
            }, 1000);
        });
    }

    // Sidebar Toggle Logic
    const $sidebarToggle = $('#sidebar-toggle');
    const $mainContent = $('.main-content');

    if ($sidebarToggle.length && $sidebar.length && $mainContent.length) {
        $sidebarToggle.on('click', () => {
            $sidebar.toggleClass('collapsed');
            $mainContent.toggleClass('sidebar-collapsed');

            // Update toggle icon
            const $icon = $sidebarToggle.find('i');
            if ($sidebar.hasClass('collapsed')) {
                $icon.removeClass('fa-chevron-left').addClass('fa-chevron-right');
            } else {
                $icon.removeClass('fa-chevron-right').addClass('fa-chevron-left');
            }
        });
    }

    // Mobile Sidebar Toggle
    const $mobileSidebarToggle = $('#mobile-sidebar-toggle');
    const $sidebarClose = $('#sidebar-close');
    const $body = $('body');

    // Create overlay if it doesn't exist
    let $overlay = $('.sidebar-overlay');
    if (!$overlay.length) {
        $overlay = $('<div class="sidebar-overlay"></div>');
        $('.body-wrap').append($overlay);
    }

    if ($mobileSidebarToggle.length && $sidebar.length) {
        $mobileSidebarToggle.on('click', () => {
            $sidebar.toggleClass('open');
            $overlay.toggleClass('active');
            $body.css('overflow', $sidebar.hasClass('open') ? 'hidden' : '');
        });

        const closeSidebar = () => {
            $sidebar.removeClass('open');
            $overlay.removeClass('active');
            $body.css('overflow', '');
        };

        $overlay.on('click', closeSidebar);
        if ($sidebarClose.length) {
            $sidebarClose.on('click', closeSidebar);
        }
    }

    // Header Sticky Enhancement
    const $topBar = $('.top-bar');
    if ($topBar.length) {
        $(window).on('scroll', () => {
            if ($(window).scrollTop() > 24) {
                $topBar.addClass('is-stuck');
            } else {
                $topBar.removeClass('is-stuck');
            }
        });
    }

    // jQuery for Parcels Page
        if ($('.parcels-details-wrap').length) {
            const totalPages = 10;
            let currentPage = 1;

            const renderPagination = (activePage) => {
                const $container = $('.pagination-controls .flex.items-center.gap-2');
                $container.empty();
                const totalPages = 10;
                const isMobile = $(window).width() < 475;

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
        if ($('.consignments-table').length) {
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
                const $tbody = $('.consignments-table tbody');
                if (!$tbody.length) {
                    console.error('Parcel table tbody not found');
                    return;
                }

                const startIndex = (currentPage - 1) * rowsPerPage;
                const endIndex = startIndex + rowsPerPage;
                const paginatedItems = filteredParcels.slice(startIndex, endIndex);

                $tbody.empty();

                $.each(paginatedItems, function(index, item) {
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
                    $tbody.append(row);
                });

                updatePaginationInfo();
                renderPaginationButtons();
            };

            const updatePaginationInfo = () => {
                const startIndex = (currentPage - 1) * rowsPerPage + 1;
                const endIndex = Math.min(currentPage * rowsPerPage, filteredParcels.length);
                const total = filteredParcels.length;

                const $infoElement = $('#pagination-info');
                if ($infoElement.length) {
                    $infoElement.html(total > 0 ? `Showing <span class="font-medium">${startIndex}</span> to <span class="font-medium">${endIndex}</span> of <span class="font-medium">${total}</span> entries` : 'No entries found');
                }
            };

            const renderPaginationButtons = () => {
                const totalPages = Math.ceil(filteredParcels.length / rowsPerPage);
                const $paginationContainer = $('#pagination-container');
                if (!$paginationContainer.length) return;

                $paginationContainer.empty();

                if (totalPages <= 1) return;

                // Previous Button
                const $prevBtn = $('<button></button>');
                $prevBtn.addClass(`pagination-btn ${currentPage === 1 ? 'disabled' : ''}`);
                $prevBtn.html('<i class="fas fa-chevron-left"></i>');
                $prevBtn.on('click', () => { if (currentPage > 1) { currentPage--; renderTable(); } });
                $paginationContainer.append($prevBtn);

                // Sliding Window Pagination (1 2 ... Last)
                const range = 1;
                for (let i = 1; i <= totalPages; i++) {
                    if (i === 1 || i === totalPages || (i >= currentPage - range && i <= currentPage + range)) {
                        const $pageBtn = $('<button></button>');
                        $pageBtn.addClass(`pagination-btn ${currentPage === i ? 'active' : ''}`);
                        $pageBtn.text(i);
                        $pageBtn.on('click', () => { currentPage = i; renderTable(); });
                        $paginationContainer.append($pageBtn);
                    } else if (i === currentPage - range - 1 || i === currentPage + range + 1) {
                        const $dots = $('<span></span>');
                        $dots.addClass('px-2 self-center text-gray-400');
                        $dots.text('...');
                        $paginationContainer.append($dots);
                    }
                }

                // Next Button
                const $nextBtn = $('<button></button>');
                $nextBtn.addClass(`pagination-btn ${currentPage === totalPages ? 'disabled' : ''}`);
                $nextBtn.html('<i class="fas fa-chevron-right"></i>');
                $nextBtn.on('click', () => { if (currentPage < totalPages) { currentPage++; renderTable(); } });
                $paginationContainer.append($nextBtn);
            };

            // Filter & Sort Events
            const renderSummaryView = () => {
                const $dashboardBody = $('.dashboard-container');
                if (!$dashboardBody.length) return;

                // Store original content
                if (!window.originalDashboardContent) {
                    window.originalDashboardContent = $dashboardBody.html();
                }

                // Group parcels by date dynamically from the table data
                const grouped = {};
                $.each(allParcels, function(index, p) {
                    grouped[p.date] = (grouped[p.date] || 0) + 1;
                });

                // Sort dates descending
                const sortedDates = Object.keys(grouped).sort((a, b) => {
                    const [d1, m1, y1] = a.split('-');
                    const [d2, m2, y2] = b.split('-');
                    return new Date(y2, m2 - 1, d2) - new Date(y1, m1 - 1, d1);
                });

                let tableRows = '';
                $.each(sortedDates, function(index, date) {
                    tableRows += `
                        <tr>
                            <td>${date}</td>
                            <td>${grouped[date]}</td>
                            <td><a href="#" class="view-link" onclick="event.preventDefault(); window.restoreDashboard();">View</a></td>
                        </tr>
                    `;
                });

                $dashboardBody.html(`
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
                `);
            };

            window.restoreDashboard = () => {
                const $dashboardBody = $('.dashboard-container');
                if (window.originalDashboardContent) {
                    $dashboardBody.html(window.originalDashboardContent);
                    initParcelTable();
                }
            };

            const initParcelTable = () => {
                const $filterContainer = $('.filter-tabs');
                if ($filterContainer.length && !$filterContainer.data('listenerAdded')) {
                    $filterContainer.on('click', '.filter-tab', function() {
                        const $tab = $(this);
                        const filter = $tab.text().trim();

                        if (filter === 'List by Date') {
                            renderSummaryView();
                            return;
                        }

                        // Update active state
                        $('.filter-tab').removeClass('active');
                        $tab.addClass('active');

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
                    $filterContainer.data('listenerAdded', 'true');
                }

                renderTable();
            };

            console.log('Initializing Parcel Table Render');
            initParcelTable();
        }

        // ==========================================
        // Clearable Consignments Pagination Logic
        // ==========================================
        const $clearableTable = $('#clearable-consignments-table');
        if ($clearableTable.length) {
            // Sample Data based on UI
            const clearableData = [];
            const statuses = [
                { text: 'Delivered', class: 'bg-[#D1FAE5] text-[#059669]' },
                { text: 'Pending', class: 'bg-[#FFEDD5] text-[#D97706]' },
                { text: 'Returned', class: 'bg-[#FEE2E2] text-[#DC2626]' }
            ];

            // Generating 45 dummy items to simulate pagination
            for (let i = 1; i <= 45; i++) {
                const statusObj = statuses[i % 3];
                const isDelivered = statusObj.text === 'Delivered';
                clearableData.push({
                    date: `May ${(Math.floor(Math.random() * 28) + 1).toString().padStart(2, '0')}, 2026`,
                    id: `#${Math.floor(1000 + Math.random() * 9000)}`,
                    invoice: `INV-${9000 + i}`,
                    customer: i % 2 === 0 ? 'Ariful Islam' : 'Sadia Akter',
                    amount: '$ 3,500',
                    charge: '$ 60',
                    lot: `L-${(80 + (i % 5)).toString().padStart(3, '0')}`,
                    status: statusObj.text,
                    statusClass: statusObj.class,
                    notes: isDelivered ? 'No issues' : (statusObj.text === 'Pending' ? 'Call before d...' : 'Refused by c...')
                });
            }

            let clearableCurrentPage = 1;
            const clearableRowsPerPage = 15;

            const renderClearableTable = () => {
                const $tbody = $clearableTable.find('tbody');
                $tbody.empty();

                const startIndex = (clearableCurrentPage - 1) * clearableRowsPerPage;
                const endIndex = startIndex + clearableRowsPerPage;
                const paginatedItems = clearableData.slice(startIndex, endIndex);

                $.each(paginatedItems, function(index, item) {
                    const row = `
                        <tr class="border-b border-[#F1F5F9] hover:bg-slate-50 transition-colors">
                            <td class="px-6 py-5 text-[14px] font-medium text-[#64748B] whitespace-nowrap">${item.date}</td>
                            <td class="px-6 py-5 text-[14px] font-medium text-[#64748B] whitespace-nowrap">${item.id}</td>
                            <td class="px-6 py-5 text-[14px] font-medium text-[#64748B] whitespace-nowrap">${item.invoice}</td>
                            <td class="px-6 py-5 text-[14px] font-medium text-[#64748B] whitespace-nowrap">${item.customer}</td>
                            <td class="px-6 py-5 text-[14px] font-medium text-[#64748B] whitespace-nowrap">${item.amount}</td>
                            <td class="px-6 py-5 text-[14px] font-medium text-[#64748B] whitespace-nowrap">${item.charge}</td>
                            <td class="px-6 py-5 text-[14px] font-medium text-[#64748B] whitespace-nowrap">${item.lot}</td>
                            <td class="px-6 py-5 whitespace-nowrap">
                                <span class="inline-flex items-center justify-center px-4 py-1.5 rounded-full ${item.statusClass} text-[13px] font-medium min-w-[86px]">${item.status}</span>
                            </td>
                            <td class="px-6 py-5 text-[14px] font-medium text-[#64748B] whitespace-nowrap">${item.notes}</td>
                        </tr>
                    `;
                    $tbody.append(row);
                });

                // Update Info
                const $infoElement = $('#clearable-pagination-info');
                if ($infoElement.length) {
                    $infoElement.html(`Showing <span class="font-medium">${startIndex + 1}</span> to <span class="font-medium">${Math.min(endIndex, clearableData.length)}</span> of <span class="font-medium">${clearableData.length}</span> entries`);
                }

                renderClearablePaginationButtons();
            };

            const renderClearablePaginationButtons = () => {
                const totalPages = Math.ceil(clearableData.length / clearableRowsPerPage);
                const $paginationContainer = $('#clearable-pagination-container');
                if (!$paginationContainer.length) return;

                $paginationContainer.empty();

                if (totalPages <= 1) return;

                // Previous Button
                const $prevBtn = $('<button></button>');
                $prevBtn.addClass(`pagination-btn ${clearableCurrentPage === 1 ? 'disabled' : ''}`);
                $prevBtn.html('<i class="fas fa-chevron-left"></i>');
                $prevBtn.on('click', () => { if (clearableCurrentPage > 1) { clearableCurrentPage--; renderClearableTable(); } });
                $paginationContainer.append($prevBtn);

                // Sliding Window Pagination
                const range = 1;
                for (let i = 1; i <= totalPages; i++) {
                    if (i === 1 || i === totalPages || (i >= clearableCurrentPage - range && i <= clearableCurrentPage + range)) {
                        const $pageBtn = $('<button></button>');
                        $pageBtn.addClass(`pagination-btn ${clearableCurrentPage === i ? 'active' : ''}`);
                        $pageBtn.text(i);
                        $pageBtn.on('click', () => { clearableCurrentPage = i; renderClearableTable(); });
                        $paginationContainer.append($pageBtn);
                    } else if (i === clearableCurrentPage - range - 1 || i === clearableCurrentPage + range + 1) {
                        const $dots = $('<span></span>');
                        $dots.addClass('px-2 self-center text-gray-400');
                        $dots.text('...');
                        $paginationContainer.append($dots);
                    }
                }

                // Next Button
                const $nextBtn = $('<button></button>');
                $nextBtn.addClass(`pagination-btn ${clearableCurrentPage === totalPages ? 'disabled' : ''}`);
                $nextBtn.html('<i class="fas fa-chevron-right"></i>');
                $nextBtn.on('click', () => { if (clearableCurrentPage < totalPages) { clearableCurrentPage++; renderClearableTable(); } });
                $paginationContainer.append($nextBtn);
            };

            // Initialize
            renderClearableTable();
        }

        // ==========================================
        // Create Parcel Form Logic
        // ==========================================
        const $serviceTabs = $('.dashboard-container .bg-white.rounded-2xl button');
        if ($serviceTabs.length > 0) {
            $serviceTabs.on('click', function () {
                $serviceTabs.removeClass('bg-[#003EB7] text-white shadow-lg shadow-blue-100').addClass('text-[#64748B] hover:bg-slate-50');
                $(this).addClass('bg-[#003EB7] text-white shadow-lg shadow-blue-100').removeClass('text-[#64748B] hover:bg-slate-50');
            });
        }

        // ==========================================
        // Pickup Request Page Logic
        // ==========================================
        const $pickupTable = $('.pickup-table');
        if ($pickupTable.length) {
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
                const $tbody = $pickupTable.find('tbody');
                $tbody.empty();

                const start = (currentPickupPage - 1) * pickupRowsPerPage;
                const end = start + pickupRowsPerPage;
                const paginatedData = pickupData.slice(start, end);

                $.each(paginatedData, function(index, item) {
                    const $tr = $('<tr></tr>');
                    if (index < paginatedData.length - 1) $tr.addClass('border-b border-[#F1F5F9]');

                    $tr.html(`
                        <td class="px-6 py-6 text-gray-medium">${item.sl}</td>
                        <td class="px-6 py-6 text-gray-medium">${item.date}</td>
                        <td class="px-6 py-6 text-dark-contrast">${item.address}</td>
                        <td class="px-6 py-6">
                            <span class="badge badge-${item.status.toLowerCase()}">${item.status}</span>
                        </td>
                        <td class="px-6 py-6 ${item.rider === 'Not Assigned' ? 'text-gray-medium' : 'text-dark-contrast'}">${item.rider}</td>
                    `);
                    $tbody.append($tr);
                });

                // Update Info
                const $info = $('#track-pagination-info');
                if ($info.length) {
                    $info.html(`Showing <span class="font-medium">${start + 1}</span> to <span class="font-medium">${Math.min(end, pickupData.length)}</span> of <span class="font-medium">${pickupData.length}</span> entries`);
                }

                renderPickupPagination();
            };

            const renderPickupPagination = () => {
                const $container = $('#track-pagination-container');
                if (!$container.length) return;
                $container.empty();

                const totalPages = Math.ceil(pickupData.length / pickupRowsPerPage);
                if (totalPages <= 1) return;

                // Prev
                const $prevBtn = $('<button></button>');
                $prevBtn.addClass(`pagination-btn ${currentPickupPage === 1 ? 'disabled' : ''}`);
                $prevBtn.html('<i class="fas fa-chevron-left"></i>');
                $prevBtn.on('click', () => { if (currentPickupPage > 1) { currentPickupPage--; renderPickupTable(); } });
                $container.append($prevBtn);

                // Pages
                for (let i = 1; i <= totalPages; i++) {
                    if (i === 1 || i === totalPages || (i >= currentPickupPage - 1 && i <= currentPickupPage + 1)) {
                        const $btn = $('<button></button>');
                        $btn.addClass(`pagination-btn ${currentPickupPage === i ? 'active' : ''}`);
                        $btn.text(i);
                        $btn.on('click', () => { currentPickupPage = i; renderPickupTable(); });
                        $container.append($btn);
                    } else if (i === currentPickupPage - 2 || i === currentPickupPage + 2) {
                        const $dots = $('<span></span>');
                        $dots.addClass('px-2 self-center text-gray-400');
                        $dots.text('...');
                        $container.append($dots);
                    }
                }

                // Next
                const $nextBtn = $('<button></button>');
                $nextBtn.addClass(`pagination-btn ${currentPickupPage === totalPages ? 'disabled' : ''}`);
                $nextBtn.html('<i class="fas fa-chevron-right"></i>');
                $nextBtn.on('click', () => { if (currentPickupPage < totalPages) { currentPickupPage++; renderPickupTable(); } });
                $container.append($nextBtn);
            };

            renderPickupTable();
        }

        // ==========================================
        // Moderator Page Logic
        // ==========================================
        const $moderatorTable = $('.moderator-table');
        if ($moderatorTable.length) {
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
                const $tbody = $moderatorTable.find('tbody');
                $tbody.empty();

                const start = (currentModPage - 1) * modRowsPerPage;
                const end = start + modRowsPerPage;
                const paginatedData = moderatorData.slice(start, end);

                $.each(paginatedData, function(index, item) {
                    const $tr = $('<tr></tr>');
                    if (index < paginatedData.length - 1) $tr.addClass('border-b border-[#F1F5F9]');

                    $tr.html(`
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
                    `);
                    $tbody.append($tr);

                    // Add Event Listener to Edit Button
                    $tr.find('.edit-moderator-btn').on('click', () => {
                        $listView.hide();
                        $addView.show();
                    });
                });

                // Update Info
                const $info = $('#pagination-info');
                if ($info.length) {
                    $info.html(`Showing <span class="font-medium">${start + 1}</span> to <span class="font-medium">${Math.min(end, moderatorData.length)}</span> of <span class="font-medium">${moderatorData.length}</span> entries`);
                }

                renderModPagination();
            };

            const renderModPagination = () => {
                const $container = $('#pagination-container');
                if (!$container.length) return;
                $container.empty();

                const totalPages = Math.ceil(moderatorData.length / modRowsPerPage);
                if (totalPages <= 1) return;

                // Prev
                const $prevBtn = $('<button></button>');
                $prevBtn.addClass(`pagination-btn ${currentModPage === 1 ? 'disabled' : ''}`);
                $prevBtn.html('<i class="fas fa-chevron-left"></i>');
                $prevBtn.on('click', () => { if (currentModPage > 1) { currentModPage--; renderModeratorTable(); } });
                $container.append($prevBtn);

                // Pages
                for (let i = 1; i <= totalPages; i++) {
                    if (i === 1 || i === totalPages || (i >= currentModPage - 1 && i <= currentModPage + 1)) {
                        const $btn = $('<button></button>');
                        $btn.addClass(`pagination-btn ${currentModPage === i ? 'active' : ''}`);
                        $btn.text(i);
                        $btn.on('click', () => { currentModPage = i; renderModeratorTable(); });
                        $container.append($btn);
                    } else if (i === currentModPage - 2 || i === currentModPage + 2) {
                        const $dots = $('<span></span>');
                        $dots.addClass('px-2 self-center text-gray-400');
                        $dots.text('...');
                        $container.append($dots);
                    }
                }

                // Next
                const $nextBtn = $('<button></button>');
                $nextBtn.addClass(`pagination-btn ${currentModPage === totalPages ? 'disabled' : ''}`);
                $nextBtn.html('<i class="fas fa-chevron-right"></i>');
                $nextBtn.on('click', () => { if (currentModPage < totalPages) { currentModPage++; renderModeratorTable(); } });
                $container.append($nextBtn);
            };

            // View Switching Logic
            const $listView = $('#moderator-list');
            const $addView = $('#add-moderator');
            const $showAddBtn = $('#show-add-moderator');

            if ($showAddBtn.length) {
                $showAddBtn.on('click', () => {
                    $listView.hide();
                    $addView.show();
                });
            }

            // Add Moderator Form Mock Logic
            const $addModForm = $('#add-moderator-form');
            if ($addModForm.length) {
                $addModForm.on('submit', (e) => {
                    e.preventDefault();
                    alert('Moderator added successfully!');
                    $addView.hide();
                    $listView.show();
                });
            }

            renderModeratorTable();
        }

        // ==========================================
        // Modal Logic (General)
        // ==========================================
        const $registerModal = $('#register-modal');
        const $openModalBtn = $('#open-register-modal');
        const $closeModalBtn = $('#close-register-modal');

        if ($registerModal.length && $openModalBtn.length) {
            $openModalBtn.on('click', () => {
                $registerModal.css('display', 'flex').addClass('active');
                $('body').css('overflow', 'hidden'); // Prevent scroll
            });

            const closeModal = () => {
                $registerModal.hide().removeClass('active');
                $('body').css('overflow', '');
            };

            if ($closeModalBtn.length) $closeModalBtn.on('click', closeModal);

            // Close on click outside
            $registerModal.on('click', (e) => {
                if (e.target === $registerModal[0]) closeModal();
            });

            // Form Submit (Mock)
            const $registerForm = $('#moderator-register-form');
            if ($registerForm.length) {
                $registerForm.on('submit', (e) => {
                    e.preventDefault();
                    alert('Moderator registered successfully!');
                    closeModal();
                });
            }
        }
        // Track Parcel Logic
        // ==========================================
        const $trackTable = $('#track-parcel-table');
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

        if ($trackTable.length) {
            let filteredTrackData = [...trackData];
            let currentTrackPage = 1;
            const trackRowsPerPage = 8;

            const renderTrackTable = () => {
                const $tbody = $trackTable.find('tbody');
                if (!$tbody.length) return;
                $tbody.empty();

                const start = (currentTrackPage - 1) * trackRowsPerPage;
                const end = start + trackRowsPerPage;
                const paginatedData = filteredTrackData.slice(start, end);

                $.each(paginatedData, function(index, item) {
                    const $tr = $('<tr></tr>');
                    if (index < paginatedData.length - 1) $tr.addClass('border-b border-[#F1F5F9]');

                    const statusClass = item.status === 'Active' ? 'bg-[#E8F5E9] text-[#2E7D32]' : 'bg-[#FFF3E0] text-[#EF6C00]';

                    // Format date for display
                    const displayDate = new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

                    $tr.html(`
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
                    `);
                    $tbody.append($tr);
                });

                // Update Info
                const $info = $('#track-pagination-info');
                if ($info.length) {
                    $info.html(`Showing <span class="font-medium">${start + 1}</span> to <span class="font-medium">${Math.min(end, filteredTrackData.length)}</span> of <span class="font-medium">${filteredTrackData.length}</span> entries`);
                }

                renderTrackPagination();
            };

            const renderTrackPagination = () => {
                const $container = $('#track-pagination-container');
                if (!$container.length) return;
                $container.empty();

                const totalPages = Math.ceil(filteredTrackData.length / trackRowsPerPage);
                if (totalPages <= 1) return;

                // Prev
                const $prevBtn = $('<button></button>');
                $prevBtn.addClass(`pagination-btn ${currentTrackPage === 1 ? 'disabled' : ''}`);
                $prevBtn.html('<i class="fas fa-chevron-left"></i>');
                $prevBtn.on('click', () => { if (currentTrackPage > 1) { currentTrackPage--; renderTrackTable(); } });
                $container.append($prevBtn);

                // Pages
                for (let i = 1; i <= totalPages; i++) {
                    const $btn = $('<button></button>');
                    $btn.addClass(`pagination-btn ${currentTrackPage === i ? 'active' : ''}`);
                    $btn.text(i);
                    $btn.on('click', () => { currentTrackPage = i; renderTrackTable(); });
                    $container.append($btn);
                }

                // Next
                const $nextBtn = $('<button></button>');
                $nextBtn.addClass(`pagination-btn ${currentTrackPage === totalPages ? 'disabled' : ''}`);
                $nextBtn.html('<i class="fas fa-chevron-right"></i>');
                $nextBtn.on('click', () => { if (currentTrackPage < totalPages) { currentTrackPage++; renderTrackTable(); } });
                $container.append($nextBtn);
            };

            // Search Logic
            const $searchInput = $('#track-search-input');
            if ($searchInput.length) {
                $searchInput.on('input', (e) => {
                    const term = $(e.target).val().toLowerCase();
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
        const $dateModal = $('#date-modal');
        const $openDateModalBtn = $('#open-date-modal');
        const $closeDateModalBtn = $('#close-date-modal');
        const $cancelDateModalBtn = $('#cancel-date-modal');
        const $dateTimeForm = $('#date-time-form');

        if ($dateModal.length && $openDateModalBtn.length) {
            const openModal = () => {
                $dateModal.css('display', 'flex');
                setTimeout(() => $dateModal.addClass('active'), 10);
                $('body').css('overflow', 'hidden');

                const now = new Date();
                const today = now.toISOString().split('T')[0];
                const startTime = "00:00";
                const endTime = now.toTimeString().split(' ')[0].substring(0, 5);

                $('#selected-from-date').val(today);
                $('#selected-from-time').val(startTime);
                $('#selected-to-date').val(today);
                $('#selected-to-time').val(endTime);
            };

            const closeModal = () => {
                $dateModal.removeClass('active');
                setTimeout(() => {
                    $dateModal.hide();
                }, 300);
                $('body').css('overflow', '');
            };

            $openDateModalBtn.on('click', openModal);
            if ($closeDateModalBtn.length) $closeDateModalBtn.on('click', closeModal);
            if ($cancelDateModalBtn.length) $cancelDateModalBtn.on('click', closeModal);

            // Close on click outside
            $dateModal.on('click', (e) => {
                if (e.target === $dateModal[0]) closeModal();
            });

            // Form Submit
            if ($dateTimeForm.length) {
                $dateTimeForm.on('submit', (e) => {
                    e.preventDefault();

                    const fromDateStr = $('#selected-from-date').val();
                    const fromTimeStr = $('#selected-from-time').val();
                    const toDateStr = $('#selected-to-date').val();
                    const toTimeStr = $('#selected-to-time').val();

                    const fromDT = new Date(`${fromDateStr}T${fromTimeStr}`);
                    const toDT = new Date(`${toDateStr}T${toTimeStr}`);

                    const formatDT = (dt) => {
                        const dateStr = dt.toLocaleDateString('en-CA').replace(/-/g, '/');
                        const timeStr = dt.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }).toLowerCase();
                        return `${dateStr} , ${timeStr}`;
                    };

                    // Update display labels
                    $('#display-from-date').text(formatDT(fromDT));
                    $('#display-to-date').text(formatDT(toDT));

                    // Switch views
                    $('#track-summary-view').hide();
                    $('#track-filtered-view').show();

                    // FILTER THE DATA DYNAMICALLY
                    const filteredData = trackData.filter(item => {
                        const itemDT = new Date(item.date);
                        return itemDT >= new Date(fromDateStr) && itemDT <= new Date(toDateStr);
                    });

                    // Populate Table
                    const $filteredTbody = $('#filtered-track-table tbody');
                    $filteredTbody.empty();

                    let totalCOD = 0;

                    $.each(filteredData, function(index, item) {
                        const $tr = $('<tr></tr>');
                        if (index < filteredData.length - 1) $tr.addClass('border-b border-[#F1F5F9]');

                        const displayDate = new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                        totalCOD += item.cod;

                        $tr.html(`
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
                        `);
                        $filteredTbody.append($tr);
                    });

                    // Update stats
                    $('#total-parcels-count').text(filteredData.length);
                    $('#total-cod-amount').text(`${totalCOD} TK`);

                    closeModal();
                });
            }

            // Back to summary logic
            const $backBtn = $('#back-to-summary');
            if ($backBtn.length) {
                $backBtn.on('click', () => {
                    $('#track-filtered-view').hide();
                    $('#track-summary-view').show();
                });
            }
        }

    // ==========================================
    // Cancellation Request Page Logic
    // ==========================================
    const $cancellationTable = $('.cancellation-table');
    if ($cancellationTable.length) {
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
            const $tbody = $('#cancellation-table-body');
            if (!$tbody.length) return;
            $tbody.empty();

            const start = (currentCancelPage - 1) * cancelRowsPerPage;
            const end = start + cancelRowsPerPage;
            const paginatedData = cancellationData.slice(start, end);

            $.each(paginatedData, function(index, item) {
                const $tr = $('<tr></tr>');
                $tr.html(`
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
                `);
                $tbody.append($tr);
            });

            // Update Info
            const $info = $('#cancellation-pagination-info');
            if ($info.length) {
                $info.html(`Showing <span class="font-bold text-[#111827]">${start + 1}</span> to <span class="font-bold text-[#111827]">${Math.min(end, cancellationData.length)}</span> of <span class="font-bold text-[#111827]">${cancellationData.length}</span> entries`);
            }

            renderCancellationPagination();
        };

        const renderCancellationPagination = () => {
            const $container = $('#cancellation-pagination-container');
            if (!$container.length) return;
            $container.empty();

            const totalPages = Math.ceil(cancellationData.length / cancelRowsPerPage);
            if (totalPages <= 1) return;

            // Previous Button
            const $prevBtn = $('<button></button>');
            $prevBtn.addClass(`pagination-btn ${currentCancelPage === 1 ? 'disabled' : ''}`);
            $prevBtn.html('<i class="fas fa-chevron-left"></i>');
            $prevBtn.on('click', () => { if (currentCancelPage > 1) { currentCancelPage--; renderCancellationTable(); } });
            $container.append($prevBtn);

            // Sliding Window Pagination (1 2 ... Last)
            const range = 1;
            for (let i = 1; i <= totalPages; i++) {
                if (i === 1 || i === totalPages || (i >= currentCancelPage - range && i <= currentCancelPage + range)) {
                    const $pageBtn = $('<button></button>');
                    $pageBtn.addClass(`pagination-btn ${currentCancelPage === i ? 'active' : ''}`);
                    $pageBtn.text(i);
                    $pageBtn.on('click', () => { currentCancelPage = i; renderCancellationTable(); });
                    $container.append($pageBtn);
                } else if (i === currentCancelPage - range - 1 || i === currentCancelPage + range + 1) {
                    const $dots = $('<span></span>');
                    $dots.addClass('px-2 self-center text-[#94A3B8]');
                    $dots.text('...');
                    $container.append($dots);
                }
            }

            // Next Button
            const $nextBtn = $('<button></button>');
            $nextBtn.addClass(`pagination-btn ${currentCancelPage === totalPages ? 'disabled' : ''}`);
            $nextBtn.html('<i class="fas fa-chevron-right"></i>');
            $nextBtn.on('click', () => { if (currentCancelPage < totalPages) { currentCancelPage++; renderCancellationTable(); } });
            $container.append($nextBtn);
        };

        // Filter switching
        $('.cancellation-filter-tab').on('click', function () {
            $('.cancellation-filter-tab').removeClass('active');
            $(this).addClass('active');
            currentCancelPage = 1;
            renderCancellationTable();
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
            // Trigger reflow using jQuery
            $editCard.height();
            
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
            
            // Trigger reflow using jQuery
            $mainCard.height();
            
            $mainCard.css({
                'opacity': '1',
                'transform': 'translateY(0)'
            });
        }, 300);
    });

    // ==========================================
    // My Orders Page Logic
    // ==========================================
    const $myOrderTableBody = $('#my-order-table-body');
    if ($myOrderTableBody.length) {
        const myOrdersData = [];
        const statuses = ['Delivered', 'Pending', 'Cancelled'];
        const badges = {
            'Delivered': 'bg-[#DCFCE7] text-[#16A34A]',
            'Pending': 'bg-[#FFEDD5] text-[#EA580C]',
            'Cancelled': 'bg-[#FEE2E2] text-[#EF4444]'
        };
        const merchants = ['ShopEase', 'QuickBuy', 'BD Mart', 'EasyShop', 'TrendyBD'];
        const names = ['Rahim Uddin', 'Karim Hasan', 'Nusrat Jahan', 'Tanvir Ahmed', 'Imran Hossain'];
        const addresses = ['Dhaka, Bangladesh', 'Chittagong', 'Sylhet, Bangladesh', 'Khulna, Bangladesh', 'Rajshahi'];

        // Generate 45 dummy orders
        for (let i = 1; i <= 45; i++) {
            const status = statuses[Math.floor(Math.random() * statuses.length)];
            myOrdersData.push({
                sl: i.toString().padStart(2, '0'),
                date: `Apr ${Math.floor(Math.random() * 30) + 1}, 2026`,
                time: `${Math.floor(Math.random() * 59) + 1} min ago`,
                code: `TRK5821${Math.random().toString(36).substring(2, 4).toUpperCase()}`,
                name: names[Math.floor(Math.random() * names.length)],
                address: addresses[Math.floor(Math.random() * addresses.length)],
                cod: `${Math.floor(Math.random() * 1500) + 500} $`,
                merchant: merchants[Math.floor(Math.random() * merchants.length)],
                status: status,
                badgeClass: badges[status]
            });
        }

        // Override the first 4 to match the static design perfectly
        myOrdersData[0] = { sl: '01', date: 'Apr 21, 2026', time: '30 min ago', code: 'TRK5821A9', name: 'Rahim Uddin', address: 'Dhaka, Bangladesh', cod: '1200 $', merchant: 'ShopEase', status: 'Delivered', badgeClass: 'bg-[#DCFCE7] text-[#16A34A]' };
        myOrdersData[1] = { sl: '02', date: 'Apr 21, 2026', time: '30 min ago', code: 'TRK5821B1', name: 'Karim Hasan', address: 'Chittagong', cod: '850 $', merchant: 'QuickBuy', status: 'Pending', badgeClass: 'bg-[#FFEDD5] text-[#EA580C]' };
        myOrdersData[2] = { sl: '03', date: 'Apr 21, 2026', time: '30 min ago', code: 'TRK5821C3', name: 'Nusrat Jahan', address: 'Sylhet, Bangladesh', cod: '1000 $', merchant: 'BD Mart', status: 'Delivered', badgeClass: 'bg-[#DCFCE7] text-[#16A34A]' };
        myOrdersData[3] = { sl: '04', date: 'Apr 21, 2026', time: '30 min ago', code: 'TRK5821D7', name: 'Tanvir Ahmed', address: 'Khulna, Bangladesh', cod: '1500 $', merchant: 'EasyShop', status: 'Cancelled', badgeClass: 'bg-[#FEE2E2] text-[#EF4444]' };

        let currentOrderPage = 1;
        const ordersPerPage = 15;

        const renderMyOrdersTable = () => {
            $myOrderTableBody.empty();
            
            const start = (currentOrderPage - 1) * ordersPerPage;
            const end = start + ordersPerPage;
            const paginatedData = myOrdersData.slice(start, end);

            $.each(paginatedData, function(index, item) {
                const rowHtml = `
                    <tr class="border-b border-[#F1F5F9] last:border-none hover:bg-slate-50/50 transition-colors">
                        <td class="px-6 py-5 text-[14px] font-medium text-[#64748B]">${item.sl}</td>
                        <td class="px-6 py-5">
                            <div class="text-[14px] font-medium text-[#64748B]">${item.date}</div>
                            <div class="text-[13px] text-[#94A3B8] mt-1">${item.time}</div>
                        </td>
                        <td class="px-6 py-5 text-[14px] font-medium text-[#64748B]">${item.code}</td>
                        <td class="px-6 py-5 text-[14px] font-medium text-[#64748B]">${item.name}</td>
                        <td class="px-6 py-5 text-[14px] font-medium text-[#64748B]">${item.address}</td>
                        <td class="px-6 py-5 text-[14px] font-medium text-[#475569]">${item.cod}</td>
                        <td class="px-6 py-5 text-[14px] font-medium text-[#64748B]">${item.merchant}</td>
                        <td class="px-6 py-5 text-center">
                            <span class="inline-flex items-center justify-center px-4 py-1.5 rounded-full text-[13px] font-medium ${item.badgeClass}">${item.status}</span>
                        </td>
                        <td class="px-6 py-5 text-center">
                            <a href="#" class="track-btn text-[14px] font-medium text-[#2563EB] hover:text-[#1D4ED8] underline decoration-1 underline-offset-2">Track</a>
                        </td>
                    </tr>
                `;
                $myOrderTableBody.append(rowHtml);
            });

            // Update Info
            const $info = $('#my-order-pagination-info');
            if ($info.length) {
                $info.html(`Showing <span class="font-medium text-[#475569]">${start + 1}</span> to <span class="font-medium text-[#475569]">${Math.min(end, myOrdersData.length)}</span> of <span class="font-medium text-[#475569]">${myOrdersData.length}</span> entries`);
            }

            renderMyOrdersPagination();
        };

        const renderMyOrdersPagination = () => {
            const $container = $('#my-order-pagination-container');
            if (!$container.length) return;
            $container.empty();

            const totalPages = Math.ceil(myOrdersData.length / ordersPerPage);
            if (totalPages <= 1) return;

            // Prev Button
            const $prevBtn = $('<button></button>');
            $prevBtn.addClass(`pagination-btn ${currentOrderPage === 1 ? 'disabled' : ''}`);
            $prevBtn.html('<i class="fas fa-chevron-left"></i>');
            $prevBtn.on('click', () => { if (currentOrderPage > 1) { currentOrderPage--; renderMyOrdersTable(); } });
            $container.append($prevBtn);

            // Pages
            for (let i = 1; i <= totalPages; i++) {
                if (i === 1 || i === totalPages || (i >= currentOrderPage - 1 && i <= currentOrderPage + 1)) {
                    const $btn = $('<button></button>');
                    $btn.addClass(`pagination-btn ${currentOrderPage === i ? 'active' : ''}`);
                    $btn.text(i);
                    $btn.on('click', () => { currentOrderPage = i; renderMyOrdersTable(); });
                    $container.append($btn);
                } else if (i === currentOrderPage - 2 || i === currentOrderPage + 2) {
                    const $dots = $('<span></span>');
                    $dots.addClass('px-2 self-center text-gray-400');
                    $dots.text('...');
                    $container.append($dots);
                }
            }

            // Next Button
            const $nextBtn = $('<button></button>');
            $nextBtn.addClass(`pagination-btn ${currentOrderPage === totalPages ? 'disabled' : ''}`);
            $nextBtn.html('<i class="fas fa-chevron-right"></i>');
            $nextBtn.on('click', () => { if (currentOrderPage < totalPages) { currentOrderPage++; renderMyOrdersTable(); } });
            $container.append($nextBtn);
        };

        renderMyOrdersTable();

        // Track View Toggle Logic
        $myOrderTableBody.on('click', '.track-btn', function(e) {
            e.preventDefault();
            $('#my-orders-list-view').hide();
            $('#my-orders-track-view').show();
            // Scroll to top of the dashboard
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        $('#btn-back-to-orders').on('click', function(e) {
            e.preventDefault();
            $('#my-orders-track-view').hide();
            $('#my-orders-list-view').show();
        });
    }
});


