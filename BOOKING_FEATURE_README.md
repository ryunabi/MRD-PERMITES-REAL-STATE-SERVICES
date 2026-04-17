# Tour Day Calendar Booking Feature

## Overview

This document describes the new calendar booking feature integrated into the MRD-Permites Real Estate Services website. The feature allows users to schedule property tours by selecting a preferred date from an interactive calendar and submitting their contact information.

## Features

### 1. **Interactive Calendar Widget**
- Located on the `contact.html` page in the "Get In Touch" form
- Displays a full month calendar with navigation controls
- Users can navigate between months using "Prev" and "Next" buttons
- Past dates are disabled and grayed out
- Today's date is highlighted with a border
- Selected dates are highlighted in gold (primary color)

### 2. **Form Integration**
The calendar is seamlessly integrated with the contact form. Users must:
1. Select a tour date from the calendar
2. Enter their full name
3. Enter their email address
4. Enter their phone number
5. Enter a subject (optional)
6. Enter a message describing their property needs
7. Click "Schedule Tour & Send Message" to submit

### 3. **Email Notifications**
When a user submits the booking form:
- The form data is sent to your Gmail via EmailJS
- A confirmation message is displayed to the user
- The booking details are automatically saved for admin tracking

### 4. **Admin Booking Tracker**
A dedicated admin dashboard is available at `admin-bookings.html` with:
- **Statistics Dashboard**: Shows total bookings, bookings this month, this week, and upcoming tours
- **Bookings Table**: Displays all tour bookings with sortable columns
- **Search Functionality**: Search bookings by name, email, or phone
- **View Details**: Click "View" to see full booking details in a modal
- **Export to CSV**: Download all bookings as a CSV file for record-keeping
- **Delete Bookings**: Remove individual bookings or clear all at once
- **Send Confirmation**: Generate confirmation emails to send to customers

## File Structure

### New/Modified Files

```
mrd_permites_fixed/
├── contact.html                          # Enhanced with calendar booking feature
├── admin-bookings.html                   # New admin dashboard for tracking bookings
├── assets/
│   └── js/
│       ├── calendar.js                   # New - Calendar functionality
│       └── admin-bookings.js             # New - Admin dashboard logic
└── BOOKING_FEATURE_README.md             # This file
```

## Technical Implementation

### HTML Structure
- Calendar widget with navigation controls
- Calendar days grid (7 columns for days of week)
- Selected date display area
- Hidden input field to store selected date in YYYY-MM-DD format

### CSS Styling
- Matches existing MRD-Permites design system
- Uses primary color (#d4af37 - Gold) for highlights
- Responsive design for mobile devices
- Smooth transitions and hover effects

### JavaScript Functionality

#### `calendar.js`
- **Calendar Rendering**: Generates calendar for current month
- **Date Selection**: Handles user date selection with validation
- **Month Navigation**: Allows navigation between months
- **Past Date Validation**: Disables dates in the past
- **Form Submission**: Handles form submission with date validation
- **LocalStorage**: Saves bookings to browser localStorage for admin access
- **Email Integration**: Sends form data to EmailJS for email delivery

#### `admin-bookings.js`
- **Data Management**: Retrieves bookings from localStorage
- **Table Rendering**: Displays bookings in a sortable table
- **Statistics**: Calculates and displays booking statistics
- **Search**: Filters bookings by name, email, or phone
- **Export**: Generates CSV file for data export
- **Modal**: Shows detailed booking information
- **Email Confirmation**: Generates confirmation emails

## How It Works

### User Flow

1. **User Visits Contact Page**
   - User navigates to `contact.html`
   - Calendar widget is displayed with current month

2. **User Selects Date**
   - User clicks on a date in the calendar
   - Selected date is highlighted in gold
   - Date appears in "Selected Date Display" field
   - Hidden input field is populated with date value

3. **User Fills Form**
   - User enters name, email, phone, subject, and message
   - All fields are required except subject

4. **User Submits Form**
   - User clicks "Schedule Tour & Send Message" button
   - Form validates that a date is selected
   - Booking data is saved to localStorage
   - Form is sent to EmailJS (which forwards to your Gmail)
   - Success message is displayed
   - Form is reset

5. **Admin Reviews Bookings**
   - Admin opens `admin-bookings.html`
   - Admin can view all bookings with details
   - Admin can search, filter, and export bookings
   - Admin can send confirmation emails to customers

### Data Storage

**Browser LocalStorage**
- Key: `tour_bookings`
- Value: JSON array of booking objects
- Each booking contains:
  - `name`: Customer name
  - `email`: Customer email
  - `phone`: Customer phone
  - `subject`: Inquiry subject
  - `message`: Customer message
  - `tour_date`: Selected tour date (YYYY-MM-DD format)
  - `timestamp`: Submission timestamp (ISO 8601 format)

### Email Delivery

**EmailJS Integration**
- **Service ID:** `service_m0ncktt`
- **Template ID:** `template_3wksoxf`
- Automatically forwards form submissions to your Gmail account via EmailJS

## Customization Guide

### EmailJS Configuration
To ensure the form works correctly:

1. Open `contact.html`
2. Find the `emailjs.init("PzfZP_65ZOCshol2a")` line
3. Your Public Key is already configured. If you need to change it, update this line.

### Modify Calendar Colors
To change the calendar styling:

1. Open `contact.html`
2. Look for the `<style>` section
3. Modify CSS variables:
   - `--primary-color`: Gold (#d4af37)
   - `--secondary-color`: Dark gray (#1a1a1a)
   - `--white`: White (#ffffff)

### Add More Form Fields
To add additional fields to the booking form:

1. Open `contact.html`
2. Add new `<div class="form-group">` before the submit button
3. Update `calendar.js` to include the new field in `bookingData` object
4. Update `admin-bookings.js` to display the new field in the modal

## Browser Compatibility

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Mobile browsers: ✅ Responsive design

## Security Notes

- Bookings are stored in browser localStorage (client-side only)
- Email delivery relies on Formspree service
- No sensitive data is stored permanently on the server
- For production, consider implementing server-side storage and authentication

## Troubleshooting

### Bookings Not Saving
- Check browser console for JavaScript errors
- Verify localStorage is enabled in browser settings
- Clear browser cache and reload

### Emails Not Received
- Verify Service ID and Template ID in `assets/js/calendar.js`
- Verify Public Key in `contact.html`
- Check EmailJS dashboard for usage limits or errors
- Check spam/junk folder

### Calendar Not Displaying
- Ensure `calendar.js` is loaded after `main.js`
- Check that Lucide icons are loaded
- Verify CSS file is properly linked

### Admin Dashboard Empty
- Ensure bookings have been submitted through the contact form
- Check browser localStorage for `tour_bookings` key
- Try opening admin-bookings.html in the same browser where bookings were made

## Future Enhancements

Potential improvements for future versions:

1. **Backend Integration**: Store bookings in a database instead of localStorage
2. **Email Notifications**: Send automated confirmation emails to customers
3. **Calendar Sync**: Integrate with Google Calendar or Outlook
4. **Availability Management**: Admin can set available tour times
5. **Automated Reminders**: Send reminder emails before scheduled tours
6. **SMS Notifications**: Send SMS confirmations to customers
7. **Multi-language Support**: Support multiple languages
8. **Timezone Support**: Handle different timezones for international customers

## Support

For issues or questions about the booking feature:
- Contact: amoresj631@gmail.com
- Phone: +63-927-422-3645
- Office: Bible Baptist Church of Antipolo City Inc., Santana Rd., Brgy. San Luis, Antipolo City

---

**Last Updated**: April 2026
**Version**: 1.0
