# Quick Start Guide - Calendar Booking Feature

## Installation

1. **Extract the project files** from `mrd_permites_with_booking.zip`
2. **No additional dependencies** are required - the feature uses vanilla JavaScript and CSS
3. **Open `contact.html`** in your browser to see the calendar booking feature in action

## Key Files Added/Modified

| File | Type | Purpose |
|------|------|---------|
| `contact.html` | Modified | Enhanced with calendar booking widget and form |
| `admin-bookings.html` | New | Admin dashboard to view and manage bookings |
| `assets/js/calendar.js` | New | Calendar functionality and form handling |
| `assets/js/admin-bookings.js` | New | Admin dashboard logic |
| `BOOKING_FEATURE_README.md` | New | Comprehensive documentation |

## How to Use

### For Users (Customers)

1. Navigate to the **Contact** page
2. You'll see an interactive calendar in the contact form
3. **Select your preferred tour date** by clicking on a date in the calendar
4. The selected date will be highlighted in gold
5. **Fill in your details**: Name, Email, Phone, Subject (optional), and Message
6. Click **"Schedule Tour & Send Message"** to submit
7. You'll see a success confirmation message
8. Your booking details will be automatically sent to `amoresj631@gmail.com`

### For Admin (Property Manager)

1. Open `admin-bookings.html` in your browser
2. You'll see a dashboard with:
   - **Statistics**: Total bookings, this month, this week, upcoming tours
   - **Bookings Table**: All customer tour requests
   - **Search**: Find bookings by name, email, or phone
   - **View Details**: Click "View" to see full booking information
   - **Export**: Download bookings as CSV file
   - **Send Confirmation**: Generate confirmation emails

## Features Overview

### Calendar Features
- Navigate between months with Prev/Next buttons
- Past dates are automatically disabled (grayed out)
- Today's date is highlighted with a border
- Selected date is highlighted in gold
- Responsive design works on mobile devices

### Form Features
- Calendar date selection is required
- All customer information is validated
- Success message confirms submission
- Form automatically resets after submission
- Selected date persists in the form until submission

### Admin Features
- View all tour bookings in one place
- Search bookings by customer name, email, or phone
- Export bookings to CSV for spreadsheet analysis
- View detailed booking information in a modal
- Send confirmation emails to customers
- Delete individual bookings or clear all at once
- Statistics dashboard shows booking trends

## Email Configuration

The booking form sends data to your Gmail via **Formspree** service.

**Current Email**: `amoresj631@gmail.com`

### To Change the Email Address:

1. Open `assets/js/calendar.js`
2. Find this line (around line 120):
   ```javascript
   fetch("https://formspree.io/f/amoresj631@gmail.com", {
   ```
3. Replace `amoresj631@gmail.com` with your email address
4. Save the file

**Note**: The first time you receive an email from Formspree, you may need to confirm the email address in your inbox.

## Data Storage

All bookings are stored in your browser's **localStorage** under the key `tour_bookings`. This means:

- Bookings persist even after closing the browser
- Bookings are stored locally on the device
- Each browser/device has its own separate bookings
- Clearing browser data will delete all bookings
- **For production use**, consider implementing server-side storage

## Testing the Feature

### Test Booking Submission:

1. Open `contact.html`
2. Select a date from the calendar
3. Fill in the form with test data
4. Submit the form
5. You should see a success message
6. Check your email for the booking notification

### Test Admin Dashboard:

1. After submitting a booking, open `admin-bookings.html`
2. You should see your booking in the table
3. Click "View" to see full details
4. Try searching, exporting, and other features

## Customization

### Change Colors

Open `contact.html` and modify the CSS variables in the `<style>` section:

```css
:root {
    --primary-color: #d4af37;      /* Gold - main accent */
    --secondary-color: #1a1a1a;    /* Dark gray/black */
    --white: #ffffff;              /* White */
}
```

### Add More Form Fields

1. Add a new form group in `contact.html`:
   ```html
   <div class="form-group">
       <label>Your New Field</label>
       <input type="text" name="new_field" placeholder="...">
   </div>
   ```

2. Update `calendar.js` to include the field in the booking data (around line 90):
   ```javascript
   const bookingData = {
       // ... existing fields ...
       new_field: formData.get('new_field'),
   };
   ```

3. Update `admin-bookings.js` to display the field in the modal (around line 90)

## Troubleshooting

### Calendar Not Showing
- Ensure `calendar.js` is loaded in `contact.html`
- Check browser console for JavaScript errors (F12)
- Verify all CSS is properly linked

### Bookings Not Saving
- Check that localStorage is enabled in browser
- Open browser DevTools (F12) → Application → LocalStorage
- Look for `tour_bookings` key

### Emails Not Received
- Check spam/junk folder
- Verify the email address in `calendar.js`
- Test by visiting https://formspree.io/ directly

### Admin Dashboard Shows No Bookings
- Make sure you submitted a booking from the same browser
- Check browser localStorage for `tour_bookings` data
- Try opening admin-bookings.html in the same browser

## Browser Support

- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Next Steps

1. **Deploy your website** with the new booking feature
2. **Share the contact page link** with potential customers
3. **Monitor the admin dashboard** for incoming bookings
4. **Send confirmation emails** to customers after they book
5. **Consider upgrading** to server-side storage for production use

## Support & Documentation

For detailed information, see `BOOKING_FEATURE_README.md` in the project folder.

For questions or issues:
- Email: amoresj631@gmail.com
- Phone: +63-927-422-3645

---

**Version**: 1.0  
**Last Updated**: April 2026
