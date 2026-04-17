# Setting Up a Local Server for Testing

## Why You Need a Local Server

When you open HTML files directly in your browser using `file://` protocol, Formspree and other online services cannot send data. This is a browser security restriction called CORS (Cross-Origin Resource Sharing).

**Solution**: Run a simple local web server to test the booking feature properly.

## Option 1: Using Python (Easiest)

If you have Python installed on your computer:

### Python 3.x
```bash
# Navigate to your project folder
cd /path/to/mrd_permites_fixed

# Start a local server
python -m http.server 8000
```

Then open your browser and go to:
```
http://localhost:8000/contact.html
```

### Python 2.x
```bash
cd /path/to/mrd_permites_fixed
python -m SimpleHTTPServer 8000
```

Then open your browser and go to:
```
http://localhost:8000/contact.html
```

## Option 2: Using Node.js

If you have Node.js installed:

```bash
# Install http-server globally (one-time)
npm install -g http-server

# Navigate to your project folder
cd /path/to/mrd_permites_fixed

# Start the server
http-server -p 8000
```

Then open your browser and go to:
```
http://localhost:8000/contact.html
```

## Option 3: Using Live Server (VS Code)

If you use Visual Studio Code:

1. Install the "Live Server" extension by Ritwick Dey
2. Right-click on `contact.html`
3. Select "Open with Live Server"
4. Your browser will automatically open with the correct URL

## Option 4: Using PHP

If you have PHP installed:

```bash
cd /path/to/mrd_permites_fixed
php -S localhost:8000
```

Then open your browser and go to:
```
http://localhost:8000/contact.html
```

## Testing the Booking Feature

Once your local server is running:

1. Navigate to the Contact page
2. Select a date (Tuesday-Friday only)
3. Select a time (10:00 AM or 2:00 PM)
4. Fill in your details
5. Submit the form

**Expected Results:**
- ✅ Success message appears
- ✅ Confirmation note displays
- ✅ Form resets
- ✅ Booking is saved to localStorage (visible in admin dashboard)
- ✅ Email is sent to amoresj631@gmail.com (if online)

## Checking Bookings Locally

To view saved bookings without uploading to a server:

1. Open `admin-bookings.html` in your browser (via the local server)
2. All bookings are stored in your browser's localStorage
3. You can view, search, export, and manage bookings

## Important Notes

- **Bookings are stored locally** on your computer in browser localStorage
- Each browser has its own separate localStorage
- Clearing browser data will delete all bookings
- When you upload to a real web server, use the same local server method or implement server-side storage

## Troubleshooting

### "Port 8000 is already in use"
Use a different port:
```bash
python -m http.server 8001
# Then visit http://localhost:8001/contact.html
```

### "Command not found"
- Python not installed? Download from https://www.python.org/
- Node.js not installed? Download from https://nodejs.org/
- PHP not installed? Download from https://www.php.net/

### Form still shows error
1. Make sure you're using `http://localhost:8000` (not `file://`)
2. Check browser console (F12) for error messages
3. Verify all form fields are filled in
4. Make sure you selected both date and time

### Email not received
- Check your spam/junk folder
- Verify internet connection is active
- Formspree may take a few seconds to send
- Check amoresj631@gmail.com inbox

## For Production Deployment

When you're ready to deploy to a real web server:

1. Upload all files to your hosting provider
2. The booking feature will work automatically
3. Emails will be sent to amoresj631@gmail.com
4. Bookings will be saved in localStorage (client-side)

For production, consider implementing server-side storage for better data persistence.

---

**Version**: 1.0  
**Last Updated**: April 2026
