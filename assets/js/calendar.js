// Calendar Booking System with Day and Time Restrictions
document.addEventListener('DOMContentLoaded', () => {
    let currentDate = new Date();
    let selectedDate = null;
    let selectedTime = null;

    const calendarDaysContainer = document.getElementById('calendar-days');
    const calendarMonthYear = document.getElementById('calendar-month-year');
    const prevMonthBtn = document.getElementById('prev-month');
    const nextMonthBtn = document.getElementById('next-month');
    const selectedDateDisplay = document.getElementById('selected-date-display');
    const tourDateInput = document.getElementById('tour_date');
    const tourTimeInput = document.getElementById('tour_time');
    const contactForm = document.getElementById('contact-form');
    const timeSlotContainer = document.getElementById('time-slot-container');
    const confirmationNote = document.getElementById('confirmation-note');
    const successMessage = document.getElementById('success-message');

    // Available time slots
    const TIME_SLOTS = ['10:00 AM', '2:00 PM'];

    // Calendar initialization
    function initCalendar() {
        renderCalendar();
        setupEventListeners();
    }

    // Render calendar for current month
    function renderCalendar() {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        // Update header
        const monthNames = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ];
        calendarMonthYear.textContent = `${monthNames[month]} ${year}`;

        // Clear previous days
        calendarDaysContainer.innerHTML = '';

        // Get first day of month and number of days
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const daysInPrevMonth = new Date(year, month, 0).getDate();

        // Add previous month's days (grayed out)
        for (let i = firstDay - 1; i >= 0; i--) {
            const dayElement = createDayElement(daysInPrevMonth - i, true, null);
            calendarDaysContainer.appendChild(dayElement);
        }

        // Add current month's days
        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(year, month, day);
            const isToday = isDateToday(date);
            const isAvailable = isAvailableDay(date);
            const isDisabled = isPastDate(date) || !isAvailable;
            const dayElement = createDayElement(day, false, date, isToday, isDisabled, isAvailable);
            calendarDaysContainer.appendChild(dayElement);
        }

        // Add next month's days (grayed out)
        const totalCells = calendarDaysContainer.children.length;
        const remainingCells = 42 - totalCells; // 6 rows × 7 days
        for (let day = 1; day <= remainingCells; day++) {
            const dayElement = createDayElement(day, true, null);
            calendarDaysContainer.appendChild(dayElement);
        }
    }

    // Check if day is available (Tuesday to Friday)
    function isAvailableDay(date) {
        const dayOfWeek = date.getDay();
        // 0 = Sunday, 1 = Monday, 2 = Tuesday, 3 = Wednesday, 4 = Thursday, 5 = Friday, 6 = Saturday
        return dayOfWeek >= 2 && dayOfWeek <= 5; // Tuesday (2) to Friday (5)
    }

    // Create day element
    function createDayElement(day, isOtherMonth, date, isToday = false, isDisabled = false, isAvailable = false) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = day;

        if (isOtherMonth) {
            dayElement.classList.add('other-month');
        } else {
            if (isToday) {
                dayElement.classList.add('today');
            }
            if (isDisabled) {
                dayElement.classList.add('disabled');
            } else {
                // Add available class for styling
                if (isAvailable) {
                    dayElement.classList.add('available');
                }
                dayElement.addEventListener('click', () => selectDate(date, dayElement));
            }

            // Check if this date is already selected
            if (selectedDate && isSameDate(date, selectedDate)) {
                dayElement.classList.add('selected');
            }
        }

        return dayElement;
    }

    // Select a date
    function selectDate(date, dayElement) {
        // Remove previous selection
        document.querySelectorAll('.calendar-day.selected').forEach(el => {
            el.classList.remove('selected');
        });

        // Add selection to clicked element
        dayElement.classList.add('selected');
        selectedDate = date;
        selectedTime = null; // Reset time when date changes

        // Update display and hidden input
        updateSelectedDateDisplay();
        renderTimeSlots();
    }

    // Render time slot buttons
    function renderTimeSlots() {
        if (!timeSlotContainer) return;

        timeSlotContainer.innerHTML = '';

        if (!selectedDate) {
            timeSlotContainer.style.display = 'none';
            return;
        }

        timeSlotContainer.style.display = 'block';

        const label = document.createElement('label');
        label.textContent = 'Select Tour Time';
        label.style.display = 'block';
        label.style.marginBottom = '10px';
        label.style.fontSize = '0.9rem';
        label.style.color = 'var(--text-light)';
        label.style.fontWeight = '600';
        timeSlotContainer.appendChild(label);

        const slotButtonsContainer = document.createElement('div');
        slotButtonsContainer.style.display = 'grid';
        slotButtonsContainer.style.gridTemplateColumns = 'repeat(2, 1fr)';
        slotButtonsContainer.style.gap = '10px';

        TIME_SLOTS.forEach(time => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.textContent = time;
            btn.className = 'time-slot-btn';
            btn.style.padding = '12px';
            btn.style.border = '1px solid #ddd';
            btn.style.borderRadius = '3px';
            btn.style.background = 'var(--white)';
            btn.style.color = 'var(--text-color)';
            btn.style.cursor = 'pointer';
            btn.style.fontWeight = '600';
            btn.style.transition = 'var(--transition)';

            if (selectedTime === time) {
                btn.classList.add('selected');
                btn.style.background = 'var(--primary-color)';
                btn.style.color = 'var(--secondary-color)';
                btn.style.borderColor = 'var(--primary-color)';
            }

            btn.addEventListener('click', (e) => {
                e.preventDefault();
                selectTime(time);
            });

            btn.addEventListener('mouseover', () => {
                if (selectedTime !== time) {
                    btn.style.background = 'rgba(212, 175, 55, 0.1)';
                    btn.style.borderColor = 'var(--primary-color)';
                }
            });

            btn.addEventListener('mouseout', () => {
                if (selectedTime !== time) {
                    btn.style.background = 'var(--white)';
                    btn.style.borderColor = '#ddd';
                }
            });

            slotButtonsContainer.appendChild(btn);
        });

        timeSlotContainer.appendChild(slotButtonsContainer);
    }

    // Select time slot
    function selectTime(time) {
        selectedTime = time;
        tourTimeInput.value = time;
        renderTimeSlots(); // Re-render to update button states
        updateSelectedDateDisplay();
    }

    // Update selected date display
    function updateSelectedDateDisplay() {
        if (selectedDate) {
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            const formattedDate = selectedDate.toLocaleDateString('en-US', options);
            let displayText = `📅 Tour scheduled for: ${formattedDate}`;
            
            if (selectedTime) {
                displayText += ` at ${selectedTime}`;
            }

            selectedDateDisplay.textContent = displayText;
            selectedDateDisplay.classList.add('active');
            
            // Store date in hidden input (YYYY-MM-DD format)
            const year = selectedDate.getFullYear();
            const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
            const day = String(selectedDate.getDate()).padStart(2, '0');
            tourDateInput.value = `${year}-${month}-${day}`;
        } else {
            selectedDateDisplay.textContent = 'No date selected';
            selectedDateDisplay.classList.remove('active');
            tourDateInput.value = '';
            tourTimeInput.value = '';
        }
    }

    // Check if date is today
    function isDateToday(date) {
        const today = new Date();
        return date.getDate() === today.getDate() &&
               date.getMonth() === today.getMonth() &&
               date.getFullYear() === today.getFullYear();
    }

    // Check if date is in the past
    function isPastDate(date) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const checkDate = new Date(date);
        checkDate.setHours(0, 0, 0, 0);
        return checkDate < today;
    }

    // Check if two dates are the same
    function isSameDate(date1, date2) {
        return date1.getDate() === date2.getDate() &&
               date1.getMonth() === date2.getMonth() &&
               date1.getFullYear() === date2.getFullYear();
    }

    // Setup event listeners
    function setupEventListeners() {
        prevMonthBtn.addEventListener('click', (e) => {
            e.preventDefault();
            currentDate.setMonth(currentDate.getMonth() - 1);
            renderCalendar();
        });

        nextMonthBtn.addEventListener('click', (e) => {
            e.preventDefault();
            currentDate.setMonth(currentDate.getMonth() + 1);
            renderCalendar();
        });
    }

    // Handle form submission
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Validate that a date and time are selected
            if (!selectedDate) {
                alert('Please select a tour date from the calendar.');
                return;
            }

            if (!selectedTime) {
                alert('Please select a tour time.');
                return;
            }

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;

            // Show loading state
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            try {
                // Collect form data
                const formData = {
                    name: contactForm.querySelector('input[name="name"]').value,
                    email: contactForm.querySelector('input[name="email"]').value,
                    phone: contactForm.querySelector('input[name="phone"]').value,
                    subject: contactForm.querySelector('input[name="subject"]').value || 'Tour Booking',
                    message: contactForm.querySelector('textarea[name="message"]').value,
                    tour_date: tourDateInput.value,
                    tour_time: tourTimeInput.value,
                    timestamp: new Date().toISOString()
                };

                // Validate required fields
                if (!formData.name || !formData.email || !formData.phone || !formData.message) {
                    alert('Please fill in all required fields.');
                    submitBtn.textContent = originalBtnText;
                    submitBtn.disabled = false;
                    return;
                }

                // Save booking to localStorage
                saveBookingToLocalStorage(formData);

                // Send email via EmailJS
                sendEmailViaEmailJS(formData, submitBtn, originalBtnText);

            } catch (error) {
                console.error('Error:', error);
                alert('There was an error processing your booking. Please try again.');
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    }

    // Send email via EmailJS
    function sendEmailViaEmailJS(formData, submitBtn, originalBtnText) {
        // EmailJS Service and Template IDs
        const serviceID = 'service_m0ncktt';
        const templateID = 'template_3wksoxf';

        // Map form data to EmailJS template variables
        const templateParams = {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            subject: formData.subject,
            message: formData.message,
            date: formData.tour_date,
            time: formData.tour_time
        };

        emailjs.send(serviceID, templateID, templateParams)
            .then(function(response) {
                console.log('EmailJS SUCCESS!', response.status, response.text);
                showSuccessMessage(submitBtn, originalBtnText);
            }, function(error) {
                console.error('EmailJS FAILED...', error);
                alert('Failed to send email. Error: ' + (error.text || error.message || 'Unknown error'));
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
            });
    }

    // Show success message and reset form
    function showSuccessMessage(submitBtn, originalBtnText) {
        // Show success message
        if (successMessage) {
            successMessage.classList.add('show');
        }
        
        // Show confirmation note
        if (confirmationNote) {
            confirmationNote.classList.add('show');
        }

        // Scroll to success message
        if (successMessage) {
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        // Reset form and calendar
        contactForm.reset();
        selectedDate = null;
        selectedTime = null;
        updateSelectedDateDisplay();
        renderTimeSlots();
        renderCalendar();

        // Hide success message after 8 seconds
        setTimeout(() => {
            if (successMessage) {
                successMessage.classList.remove('show');
            }
        }, 8000);

        // Reset button state
        submitBtn.textContent = originalBtnText;
        submitBtn.disabled = false;
    }

    // Save booking to localStorage for admin tracking
    function saveBookingToLocalStorage(bookingData) {
        try {
            let bookings = JSON.parse(localStorage.getItem('tour_bookings')) || [];
            bookings.push(bookingData);
            localStorage.setItem('tour_bookings', JSON.stringify(bookings));
            console.log('Booking saved to localStorage:', bookingData);
        } catch (error) {
            console.error('Error saving to localStorage:', error);
        }
    }

    // Initialize calendar on page load
    initCalendar();
});
