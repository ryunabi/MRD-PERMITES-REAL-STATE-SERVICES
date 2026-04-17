// Admin Bookings Dashboard
document.addEventListener('DOMContentLoaded', () => {
    const bookingsContent = document.getElementById('bookings-content');
    const searchInput = document.getElementById('search-input');
    const exportBtn = document.getElementById('export-btn');
    const clearBtn = document.getElementById('clear-btn');
    const bookingModal = document.getElementById('booking-modal');
    const modalClose = document.getElementById('modal-close');
    const modalBody = document.getElementById('modal-body');

    let allBookings = [];

    // Load bookings on page load
    function loadBookings() {
        allBookings = JSON.parse(localStorage.getItem('tour_bookings')) || [];
        renderBookings(allBookings);
        updateStatistics();
    }

    // Render bookings table
    function renderBookings(bookings) {
        if (bookings.length === 0) {
            bookingsContent.innerHTML = `
                <div class="empty-state">
                    <i data-lucide="calendar"></i>
                    <p>No tour bookings yet.</p>
                    <p style="font-size: 0.9rem; margin-top: 10px;">Bookings will appear here when users schedule tours.</p>
                </div>
            `;
            lucide.createIcons();
            return;
        }

        let html = `
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Tour Date</th>
                        <th>Tour Time</th>
                        <th>Subject</th>
                        <th>Submitted</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
        `;

        bookings.forEach((booking, index) => {
            const tourDate = formatDate(booking.tour_date);
            const submittedDate = formatDateTime(booking.timestamp);
            
            html += `
                <tr>
                    <td><strong>${escapeHtml(booking.name)}</strong></td>
                    <td>${escapeHtml(booking.email)}</td>
                    <td>${escapeHtml(booking.phone)}</td>
                    <td class="booking-date">${tourDate}</td>
                    <td style="font-weight: 600; color: var(--primary-color);">${escapeHtml(booking.tour_time || 'N/A')}</td>
                    <td>${escapeHtml(booking.subject || 'N/A')}</td>
                    <td style="font-size: 0.85rem; color: var(--text-light);">${submittedDate}</td>
                    <td>
                        <div class="action-buttons">
                            <button class="action-btn btn-view" onclick="viewBooking(${index})">View</button>
                            <button class="action-btn btn-delete" onclick="deleteBooking(${index})">Delete</button>
                        </div>
                    </td>
                </tr>
            `;
        });

        html += `
                </tbody>
            </table>
        `;

        bookingsContent.innerHTML = html;
        lucide.createIcons();
    }

    // Update statistics
    function updateStatistics() {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const thisWeekStart = new Date(today);
        thisWeekStart.setDate(today.getDate() - today.getDay());

        const thisMonthStart = new Date(today.getFullYear(), today.getMonth(), 1);

        let monthCount = 0;
        let weekCount = 0;
        let upcomingCount = 0;

        allBookings.forEach(booking => {
            const bookingDate = new Date(booking.tour_date);
            bookingDate.setHours(0, 0, 0, 0);

            // Count upcoming tours
            if (bookingDate >= today) {
                upcomingCount++;
            }

            // Count this month
            if (bookingDate >= thisMonthStart && bookingDate.getMonth() === today.getMonth()) {
                monthCount++;
            }

            // Count this week
            if (bookingDate >= thisWeekStart && bookingDate <= today) {
                weekCount++;
            }
        });

        document.getElementById('total-bookings').textContent = allBookings.length;
        document.getElementById('month-bookings').textContent = monthCount;
        document.getElementById('week-bookings').textContent = weekCount;
        document.getElementById('upcoming-bookings').textContent = upcomingCount;
    }

    // View booking details
    window.viewBooking = function(index) {
        const booking = allBookings[index];
        const tourDate = formatDate(booking.tour_date);
        const submittedDate = formatDateTime(booking.timestamp);

        modalBody.innerHTML = `
            <div class="booking-detail">
                <label>Full Name</label>
                <p>${escapeHtml(booking.name)}</p>
            </div>
            <div class="booking-detail">
                <label>Email Address</label>
                <p><a href="mailto:${escapeHtml(booking.email)}" style="color: var(--primary-color);">${escapeHtml(booking.email)}</a></p>
            </div>
            <div class="booking-detail">
                <label>Phone Number</label>
                <p><a href="tel:${escapeHtml(booking.phone)}" style="color: var(--primary-color);">${escapeHtml(booking.phone)}</a></p>
            </div>
            <div class="booking-detail">
                <label>Subject</label>
                <p>${escapeHtml(booking.subject || 'N/A')}</p>
            </div>
            <div class="booking-detail">
                <label>Preferred Tour Date</label>
                <p style="font-size: 1.1rem; color: var(--primary-color); font-weight: 600;">${tourDate}</p>
            </div>
            <div class="booking-detail">
                <label>Tour Time</label>
                <p style="font-size: 1.1rem; color: var(--primary-color); font-weight: 600;">${escapeHtml(booking.tour_time || 'N/A')}</p>
            </div>
            <div class="booking-detail">
                <label>Message</label>
                <p style="white-space: pre-wrap; line-height: 1.6;">${escapeHtml(booking.message)}</p>
            </div>
            <div class="booking-detail">
                <label>Submitted On</label>
                <p style="font-size: 0.9rem; color: var(--text-light);">${submittedDate}</p>
            </div>
            <div class="export-section">
                <button onclick="sendConfirmationEmail(${index})" class="btn btn-primary" style="width: 100%;">Send Confirmation Email</button>
            </div>
        `;

        bookingModal.classList.add('show');
    };

    // Delete booking
    window.deleteBooking = function(index) {
        if (confirm('Are you sure you want to delete this booking?')) {
            allBookings.splice(index, 1);
            localStorage.setItem('tour_bookings', JSON.stringify(allBookings));
            renderBookings(allBookings);
            updateStatistics();
        }
    };

    // Send confirmation email
    window.sendConfirmationEmail = function(index) {
        const booking = allBookings[index];
        const tourDate = formatDate(booking.tour_date);
        
        // Create email body
        const emailBody = `
Hello ${booking.name},

Thank you for scheduling a tour with MRD-Permites Real Estate Services!

We have confirmed your tour appointment for:
📅 Date: ${tourDate}
⏰ Time: ${booking.tour_time || 'TBD'}

Your Booking Details:
- Name: ${booking.name}
- Email: ${booking.email}
- Phone: ${booking.phone}
- Subject: ${booking.subject}
- Message: ${booking.message}

Our team will contact you via email or Facebook to confirm all details of your tour.

If you have any questions or need to reschedule, please don't hesitate to contact us:
📞 Phone: +63-927-422-3645
📧 Email: amoresj631@gmail.com
📍 Location: Bible Baptist Church of Antipolo City Inc., Santana Rd., Brgy. San Luis, Antipolo City

We look forward to showing you our premium properties!

Best regards,
Mary Rose Permites
MRD-Permites Real Estate Services
Licensed Real Estate Broker
        `;

        // Create mailto link
        const mailtoLink = `mailto:${booking.email}?subject=Tour Booking Confirmation - MRD-Permites&body=${encodeURIComponent(emailBody)}`;
        
        // Open email client
        window.location.href = mailtoLink;
        
        alert('Your default email client will open. Please send the confirmation email to ' + booking.email);
    };

    // Search functionality
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filtered = allBookings.filter(booking => 
            booking.name.toLowerCase().includes(searchTerm) ||
            booking.email.toLowerCase().includes(searchTerm) ||
            booking.phone.includes(searchTerm)
        );
        renderBookings(filtered);
    });

    // Export as CSV
    exportBtn.addEventListener('click', () => {
        if (allBookings.length === 0) {
            alert('No bookings to export.');
            return;
        }

        let csv = 'Name,Email,Phone,Tour Date,Tour Time,Subject,Submitted\n';
        
        allBookings.forEach(booking => {
            const row = [
                `"${booking.name}"`,
                `"${booking.email}"`,
                `"${booking.phone}"`,
                `"${formatDate(booking.tour_date)}"`,
                `"${booking.tour_time || ''}"`,
                `"${booking.subject || ''}"`,
                `"${formatDateTime(booking.timestamp)}"`
            ].join(',');
            csv += row + '\n';
        });

        // Create blob and download
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `tour-bookings-${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
    });

    // Clear all bookings
    clearBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to delete ALL bookings? This cannot be undone.')) {
            allBookings = [];
            localStorage.setItem('tour_bookings', JSON.stringify(allBookings));
            renderBookings(allBookings);
            updateStatistics();
        }
    });

    // Close modal
    modalClose.addEventListener('click', () => {
        bookingModal.classList.remove('show');
    });

    bookingModal.addEventListener('click', (e) => {
        if (e.target === bookingModal) {
            bookingModal.classList.remove('show');
        }
    });

    // Utility functions
    function formatDate(dateString) {
        const date = new Date(dateString);
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        return date.toLocaleDateString('en-US', options);
    }

    function formatDateTime(dateString) {
        const date = new Date(dateString);
        const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
        return date.toLocaleDateString('en-US', options);
    }

    function escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, m => map[m]);
    }

    // Initial load
    loadBookings();
});
